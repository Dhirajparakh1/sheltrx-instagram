import numpy as np, cv2, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
from scipy.optimize import linear_sum_assignment
W,H,FPS,DUR=1080,1920,30,13.5
HZ=1236
rng=np.random.default_rng(7)
def sm(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ease(t): t=np.clip(t,0,1); return t*t*t*(t*(6*t-15)+10)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)

# ---------- drone formations ----------
def fill_points(mask,n,edge=True):
    m=(mask>127).astype(np.uint8)
    def pts(sp):
        out=[]
        if edge:
            e=cv2.erode(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
            cs,_=cv2.findContours(e,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
            for c in cs:
                c=c[:,0,:].astype(float); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[c,c[:1]],axis=0),axis=1))]
                if d[-1]<sp*3: continue
                k=max(3,int(round(d[-1]/(sp*.92)))); s=np.linspace(0,d[-1],k,endpoint=False)
                cc=np.r_[c,c[:1]]; out.append(np.c_[np.interp(s,d,cc[:,0]),np.interp(s,d,cc[:,1])])
        dist=cv2.distanceTransform(m,cv2.DIST_L2,5)
        ys=np.arange(0,mask.shape[0],sp*.866)
        for i,y in enumerate(ys):
            x=np.arange((i%2)*sp/2,mask.shape[1],sp); yi=np.full(len(x),int(y)); k=dist[yi,x.astype(int)]>(sp*.8+3 if edge else 1)
            out.append(np.c_[x[k],np.full(k.sum(),y)])
        return np.concatenate(out)
    lo,hi=5.,60.
    for _ in range(30):
        mid=(lo+hi)/2
        if len(pts(mid))>n: lo=mid
        else: hi=mid
    p=pts(hi); assert len(p)<=n; return np.r_[p,p[rng.choice(len(p),n-len(p),replace=False)]]
FONT=os.environ.get('DFONT','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
def digit(ch,n,cx,cy,h):
    f=ImageFont.truetype(FONT,int(h*1.35)); im=Image.new('L',(700,700),0); d=ImageDraw.Draw(im)
    b=d.textbbox((0,0),ch,font=f); d.text((350-(b[0]+b[2])/2,350-(b[1]+b[3])/2),ch,font=f,fill=255)
    return fill_points(np.array(im),n)-350+[cx,cy]
NP=270; N=NP*4
CY=735
xs=[540-330,540-110,540+110,540+330]
A=np.concatenate([digit(c,NP,x,CY,300) for c,x in zip('2026',xs)])
B=A.copy(); seven=digit('7',NP,xs[3],CY,300)
i,j=linear_sum_assignment(((A[3*NP:,None]-seven[None])**2).sum(-1)); B[3*NP:]=seven[j]
L=np.array(Image.open('logo_ref.png').convert('RGB')).astype(int)
fg=(L.sum(-1)<600).astype(np.uint8); nl,lab,st,_=cv2.connectedComponentsWithStats(fg)
ys_,xs_=np.nonzero(fg); x0,x1,y0,y1=xs_.min(),xs_.max(),ys_.min(),ys_.max()
SC=600/(y1-y0); m=cv2.resize(fg[y0:y1+1,x0:x1+1]*255,None,fx=SC,fy=SC,interpolation=cv2.INTER_AREA)
Lr=cv2.resize(L[y0:y1+1,x0:x1+1].astype(np.float32),(m.shape[1],m.shape[0]))
Sp=fill_points(np.pad(m,20),N)-20
ci=Sp.round().astype(int); ci[:,0]=ci[:,0].clip(0,m.shape[1]-1); ci[:,1]=ci[:,1].clip(0,m.shape[0]-1)
lab2=cv2.connectedComponents((m>127).astype(np.uint8))[1]
# colour by piece: median blue of the piece
pur=np.zeros(N,bool)
near=cv2.dilate(lab2.astype(np.uint8),np.ones((9,9)))
for k in range(1,lab2.max()+1):
    b=np.median(Lr[lab2==k][:,2]); 
    if (lab2==k).sum()>500: pur[near[ci[:,1],ci[:,0]]==k]=b>150
C0=Sp-[m.shape[1]/2,m.shape[0]/2]+[540,CY]
i,j=linear_sum_assignment(((B[:,None]-C0[None])**2).sum(-1)*.0+np.abs(np.arctan2(B[:,1]-CY,B[:,0]-540)[:,None]-np.arctan2(C0[:,1]-CY,C0[:,0]-540)[None])*3e4+((B[:,None]-C0[None])**2).sum(-1))
C=C0[j]; purC=pur[j]
print('N',N,'S pts',len(Sp),'purple',purC.sum())
ICE=np.array([.80,.90,1.0]); VIO=np.array([.46,.33,1.0]); GOLD=np.array([1.,.72,.30])
colYear=np.tile(ICE,(N,1)); colS=np.where(purC[:,None],VIO,np.array([1.12,1.16,1.28]))
dl=rng.random(N); ph=rng.random((N,3))*6.283
T67,TB,TS0,TS1=2.3,3.35,5.2,7.4
def drones(t):
    # 2D formation + depth z, rotates softly in 3D
    P=A.copy(); z=np.zeros(N); br=np.ones(N); col=colYear.copy()
    k=ease((t-T67-dl*.3)/.75); 
    k[:3*NP]=0
    P=A+(B-A)*k[:,None]; z+=np.sin(k*np.pi)*120*(dl-.5)*2
    g=sm(T67,TB,t)-sm(TB+.9,TS0,t)*.0
    col[3*NP:]=ICE+(GOLD-ICE)*sm(T67+.2,TB,t)
    fl=sm(TB-.05,TB+.05,t); col=col+(GOLD-col)*fl
    if t>TS0-.01:
        q=ease((t-TS0-dl*.45)/(TS1-TS0-.45)); mid=np.sin(q*np.pi)
        c=np.array([540,CY]); a=(1-q)*0+q*0
        base=B+(C-B)*q[:,None]; r=base-c
        ang=mid*1.15; ca,sa=np.cos(ang),np.sin(ang); ex=1+mid*(.18+.3*dl)
        P=np.c_[r[:,0]*ca-r[:,1]*sa,r[:,0]*sa+r[:,1]*ca]*ex[:,None]+c
        z=mid*260*(ph[:,0]/3.14-1)
        col=col+(colS-col)*sm(.45,1,q)[:,None]; br=1-.35*mid
    # soft hover
    P=P+np.c_[np.sin(t*1.7+ph[:,0]),np.cos(t*1.5+ph[:,1])]*1.1
    yaw=.10*np.sin(t*.8+.3)*(1-sm(10.2,12,t))+(.14*np.sin((t-TS1)*.9)*(1-sm(10.2,12,t)) if t>TS1 else 0)
    X=(P[:,0]-540); Y=P[:,1]-CY; X2=X*np.cos(yaw)+z*np.sin(yaw); Z=-X*np.sin(yaw)+z*np.cos(yaw)
    f=1500/(1500+Z); 
    br=br*(.86+.14*np.sin(t*9+ph[:,2]))
    if t>TS1:   # glint sweeping across the mark
        s=((t-TS1-.1)/1.1)*1500-300; dd=(P[:,0]+P[:,1]-(CY-300)-250)-s; br=br+1.3*np.exp(-(dd/80)**2)
    return np.c_[X2*f+540,Y*f+CY],col*br[:,None],f

# ---------- fireworks ----------
class Burst:
    def __init__(s,t,x,y,r,col,col2=None,n=150):
        s.t,s.x,s.y=t,x,y; u=rng.random(n)*6.283; v=np.arccos(rng.uniform(-1,1,n)); sp=r*(.86+.2*rng.random(n))
        s.vx=np.sin(v)*np.cos(u)*sp; s.vy=np.cos(v)*sp; s.c=np.array(col); s.c2=np.array(col2 if col2 is not None else col); s.p=rng.random(n)*6.28
        s.life=1.9+rng.random(n)*.6
    def draw(s,t,buf):
        a=t-s.t
        if a<-.55 or a>2.7: return
        if a<0:  # rising trail
            for k in range(14):
                q=a-k*.018; 
                if q<-.55: continue
                e=1-(q/-.55)**2; splat(buf,np.array([[s.x+4*np.sin(k),s.y+(HZ-40-s.y)*(1-e)]]),np.array([[1,.75,.4]])*.5*(1-k/14))
            return
        for k in range(16):  # trails
            q=a-k*.022
            if q<=0: break
            d=(1-np.exp(-2.6*q))/1.0; g=38*q*q
            pts=np.c_[s.x+s.vx*d,s.y+s.vy*d+g]
            f=np.clip(1-a/s.life,0,1)**1.1*(1-k/16)**1.6
            tw=np.where(a>1.0,.45+.55*(np.sin(t*38+s.p)>0),1)
            mix=np.clip(a/1.2,0,1); c=(s.c*(1-mix)+s.c2*mix)
            splat(buf,pts,c[None]*(f*tw)[:,None]*.85)
        if a<.18: splat(buf,np.array([[s.x,s.y]]),np.array([[1,1,1]])*14*(1-a/.18))
def splat(buf,p,c):
    h,w=buf.shape[:2]; x=p[:,0]-.5; y=p[:,1]-.5; xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); fx=x-xi; fy=y-yi
    for dx,wx in((0,1-fx),(1,fx)):
        for dy,wy in((0,1-fy),(1,fy)):
            X=xi+dx;Y=yi+dy;k=(X>=0)&(X<w)&(Y>=0)&(Y<h)
            np.add.at(buf,(Y[k],X[k]),(c*(wx*wy)[:,None])[k])
SIL=[.85,.92,1.];VI=[.62,.42,1.];GO=[1.,.70,.32];BL=[.35,.55,1.]
FW=[Burst(TB+.3,420,1075,120,SIL,GO),Burst(TB+.42,650,1040,135,VI,SIL),Burst(TB+1.0,960,860,170,GO,SIL),Burst(TB,150,960,185,GO,SIL),Burst(TB+.12,935,930,205,SIL,VI),Burst(TB+.55,330,1050,130,VI,BL),Burst(TB+.75,760,1060,135,GO),
    Burst(TB+1.25,90,860,190,VI,SIL),Burst(TB+1.5,1000,1030,150,GO,GO),Burst(TB+2.1,240,1060,120,SIL),
    Burst(TB+4.15,110,940,190,GO,SIL),Burst(TB+4.35,980,950,200,VI,SIL),Burst(TB+5.1,70,1080,130,SIL),Burst(TB+5.5,1010,1085,140,GO),
    Burst(TB+6.3,120,900,195,VI,BL),Burst(TB+6.7,965,900,195,SIL,GO),Burst(TB+7.7,130,1040,160,GO),Burst(TB+8.1,960,1040,165,VI,SIL),Burst(TB+8.9,90,900,190,SIL,VI),Burst(TB+9.1,1000,930,190,GO,SIL)]

# ---------- static plate ----------
def fbm(h,w,s,seed):
    r=np.random.default_rng(seed); o=np.zeros((h,w),np.float32); a=1
    for k in range(5):
        g=r.random((max(2,int(h/s))+2,max(2,int(w/s))+2)).astype(np.float32); o+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); a*=.5; s/=2
    return o/1.94
v=(yy/HZ).clip(0,1)[...,None]
top=np.array([.0012,.0022,.0100]);midc=np.array([.0035,.0045,.0210]);low=np.array([.0200,.0120,.0480])
v=np.maximum(v,1e-6)
sky=np.where(v<.6,top+(midc-top)*(v/.6),midc+(low-midc)*((v-.6).clip(0)/.4)**1.7).astype(np.float32)
cl=fbm(H,W,420,3); cl=cv2.resize(cl,(W*2,H))[:,300:300+W]; sky*=(.72+.6*sm(.3,.75,cl))[...,None]
sky+=np.exp(-((yy-HZ)/75)**2)[...,None]*np.array([.050,.026,.022],np.float32)
stars=np.zeros((H,W,3),np.float32); n=190; splat(stars,np.c_[rng.random(n)*W,rng.random(n)**1.3*900],np.array([[.8,.88,1.]])*(rng.random(n)**4*.45+.03)[:,None])
sky+=cv2.GaussianBlur(stars,(0,0),.8)*2
# skyline
sl=sky.copy(); lights=np.zeros((H,W,3),np.float32)
for depth,(cnt,hmin,hmax,shade) in enumerate([(46,50,175,np.array([.0110,.0085,.0230])),(34,24,120,np.array([.0040,.0036,.0100]))]):
    x=-20
    while x<W+20:
        w=int(rng.uniform(20,54)); h=rng.uniform(hmin,hmax)*(.55+.75*np.exp(-((x-250)/210)**2)+.55*np.exp(-((x-860)/170)**2))
        occ=rng.uniform(.3,1.5); yb=int(HZ-h); X0,X1=max(0,x),min(W,x+w)
        if X1>X0:
            sl[yb:HZ,X0:X1]=shade
            if rng.random()<.35 and x>4: sl[yb-int(rng.uniform(8,26)):yb,max(0,(x+w//2)-1):x+w//2+1]=shade
            for wy in range(yb+5,HZ-4,6):
                for wx in range(X0+3,X1-3,5):
                    if rng.random()<(.13 if depth else .10)*occ:
                        c=np.array([1,.74,.42]) if rng.random()<.75 else np.array([.7,.82,1.]); lights[wy:wy+2,wx:wx+2]=c*rng.uniform(.04,1)**2*.62
            if rng.random()<.10: lights[yb-1:yb+1,X0:X1]=np.array([VI,GO,BL][rng.integers(3)])*.35
        x+=w+int(rng.integers(-6,10))
sl[HZ-20:HZ]=np.minimum(sl[HZ-20:HZ],[.0045,.004,.011]); sl[HZ:]=[.002,.002,.006]
# the curved sea road, a string of lamps along the bay
tt=np.linspace(0,1,64); lx=-20+1120*tt; ly=HZ+3+16*np.sin(tt*np.pi)**2*0+ (1-tt)**3*34
splat(lights,np.c_[lx,ly],np.array([[1,.70,.34]])*3.2*np.ones((64,1)))
sl+=lights*.9+cv2.GaussianBlur(lights,(0,0),3)*1.3+cv2.GaussianBlur(lights,(0,0),14)*.9
plate=cv2.GaussianBlur(sl.astype(np.float32),(0,0),1.1)

# ---------- crowd silhouettes via smooth signed distance shapes ----------
def cap(px,py,a,b,ra,rb):
    ax,ay=a;bx,by=b; dx,dy=bx-ax,by-ay; h=(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)).clip(0,1); return np.hypot(px-ax-dx*h,py-ay-dy*h)-(ra+(rb-ra)*h)
def ell(px,py,c,rx,ry): 
    k=np.hypot((px-c[0])/rx,(py-c[1])/ry); return (k-1)*min(rx,ry)
def su(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
class Person:
    """x, y = centre of head, s = head half-height in px"""
    def __init__(p,x,y,s,kind='short',phone=None,arms=None,lean=0,seed=0,cloth=(.030,.028,.060),blur=.8):
        p.pad=30; w=int(s*7.6);h=int(s*12); p.ox=int(x-w/2); p.oy=int(y-s*4.6); gy,gx=np.mgrid[0:h,0:w].astype(np.float32); X=(gx-w/2)/s; Y=(gy-s*4.6)/s
        X=X-lean*np.clip(-Y+3,0,5)*.10
        d=ell(X,Y,(0,0),.76,1.0); d=su(d,cap(X,Y,(0,.6),(0,1.5),.40,.44),.25)
        body=su(cap(X,Y,(-1.25,2.15),(1.25,2.15),.50,.50),cap(X,Y,(0,2.4),(0,9),1.45,1.55),.7); 
        neck=cap(X,Y,(0,1.35),(0,2.0),.55,.95); body=su(body,neck,.6)
        body=su(body,cap(X,Y,(-1.5,2.4),(-1.85,5.4),.46,.40),.3) if not(arms and 'L' in arms) else body
        body=su(body,cap(X,Y,(1.5,2.4),(1.85,5.4),.46,.40),.3) if not(arms and 'R' in arms) else body
        r=np.random.default_rng(seed)
        if kind=='long': 
            hr=su(ell(X,Y,(0,-.10),.90,1.05),cap(X,Y,(0,.3),(.05,2.7),.82,.62),.5); hr=hr+.035*np.sin(X*16+Y*1.5); d=np.minimum(d,hr)
        elif kind=='bun': d=su(d,ell(X,Y,(0,-.05),.84,1.02),.1); d=su(d,ell(X,Y,(.05,-1.12),.40,.36),.12)
        elif kind=='pony': d=su(d,ell(X,Y,(0,-.06),.82,1.02),.1); d=su(d,cap(X,Y,(.0,-.35),(.12,1.7),.30,.16),.2)
        elif kind=='cap': d=su(d,ell(X,Y,(0,-.22),.84,.92),.05)
        elif kind=='curly': d=np.minimum(d,ell(X,Y,(0,-.22),.93,.98)+.05*np.sin(X*11)*np.sin(Y*11+1))
        else: d=np.minimum(d,ell(X,Y,(0,-.14),.80,.98)+.018*np.sin(X*23)); d=np.minimum(d,np.minimum(ell(X,Y,(-.80,.12),.13,.24),ell(X,Y,(.80,.12),.13,.24)))
        full=su(d,body,.18)
        p.hands={}
        for side,(ex,ey,hx,hy) in (arms or {}).items():
            sg=-1 if side=='L' else 1
            arm=su(cap(X,Y,(sg*1.38,2.2),(ex,ey),.46,.36),cap(X,Y,(ex,ey),(hx,hy),.35,.22),.15)
            arm=su(arm,ell(X,Y,(hx,hy-.12),.27,.34),.15); full=su(full,arm,.3); p.hands[side]=(p.ox+w/2+hx*s,p.oy+s*4.6+hy*s)
        dp=full*s; al=(1-sm(-1.,1.,dp)).astype(np.float32); p.a=cv2.GaussianBlur(al,(0,0),blur)
        gxn=cv2.Sobel(cv2.GaussianBlur(dp,(0,0),s*.05),cv2.CV_32F,1,0);gyn=cv2.Sobel(cv2.GaussianBlur(dp,(0,0),s*.05),cv2.CV_32F,0,1);nn=np.hypot(gxn,gyn)+1e-3
        up=(-gyn/nn).clip(0,1); p.rim=(np.exp(-(np.abs(dp+s*.018)/(s*.030))**2)*(.05+.95*up**1.8)+.10*np.exp(-(np.abs(dp)/(s*.22)))*up**1.5).astype(np.float32)*p.a
        tex=fbm(h,w,max(8,s*.5),seed+20); p.c=np.array(cloth,np.float32)*.085*(.75+.5*tex)[...,None]*(1.15-.5*(Y/8).clip(0,1))[...,None]
        p.phone=phone; p.s=s; p.f=.35+r.random()*.35; p.ph=r.random()*6; p.amp=s*.035
    def off(p,t,jump): return p.amp*np.sin(t*p.f*2+p.ph), -jump*p.s*.10*abs(np.sin(t*5.2+p.ph))
    def draw(p,img,t,light,jump,screen):
        dx,dy=p.off(t,jump); h,w=p.a.shape; M=np.float32([[1,0,dx],[0,1,dy]])
        a=cv2.warpAffine(p.a,M,(w,h),borderMode=cv2.BORDER_REPLICATE); rim=cv2.warpAffine(p.rim,M,(w,h),borderMode=cv2.BORDER_REPLICATE)
        if p.phone: p.drawphone(img,t,dx,dy,screen)
        X0,X1=max(0,p.ox),min(W,p.ox+w);Y0,Y1=max(0,p.oy),min(H,p.oy+h); sx,sy=X0-p.ox,Y0-p.oy; S=np.s_[sy:sy+Y1-Y0,sx:sx+X1-X0]
        A_=a[S][...,None]; reg=img[Y0:Y1,X0:X1]; reg*=1-A_; reg+=A_*p.c[S]*(.5+light.mean()*3)+rim[S][...,None]*light*.95
        if p.phone: p.fingers(img,dx,dy)
    def drawphone(p,img,t,dx,dy,screen):
        side,sw=p.phone; hx,hy=p.hands[side]; sh=int(sw*2.05); cx=hx+dx; cy=hy+dy-sh*.36; an=np.sin(t*.9+p.ph)*1.2+(3 if side=='R' else -3)
        k=2; pw,phh=sw+10,sh+10; can=np.zeros((phh*k,pw*k,3),np.float32)+.004; scr=cv2.resize(screen,(sw*k,sh*k),interpolation=cv2.INTER_AREA)
        can[5*k:5*k+sh*k,5*k:5*k+sw*k]=scr*.95+.004; al=np.zeros((phh*k,pw*k),np.uint8); r=9*k
        cv2.rectangle(al,(r,0),(pw*k-r,phh*k),255,-1);cv2.rectangle(al,(0,r),(pw*k,phh*k-r),255,-1)
        for a_,b_ in((r,r),(pw*k-r,r),(r,phh*k-r),(pw*k-r,phh*k-r)): cv2.circle(al,(a_,b_),r,255,-1)
        cv2.circle(can,(pw*k//2,phh*k-14*k),5*k,(.9,.12,.12),-1)
        M=cv2.getRotationMatrix2D((pw*k/2,phh*k/2),an,1/k); M[0,2]+=cx-pw*k/2; M[1,2]+=cy-phh*k/2
        x0,x1=int(max(0,cx-sh)),int(min(W,cx+sh)); y0,y1=int(max(0,cy-sh)),int(min(H,cy+sh)); M[0,2]-=x0;M[1,2]-=y0
        ca=cv2.warpAffine(can,M,(x1-x0,y1-y0),flags=cv2.INTER_AREA); aa=cv2.warpAffine(al.astype(np.float32)/255,M,(x1-x0,y1-y0))[...,None]
        img[y0:y1,x0:x1]=img[y0:y1,x0:x1]*(1-aa)+ca*aa
    def fingers(p,img,dx,dy):
        side,sw=p.phone; hx,hy=p.hands[side]; hx+=dx;hy+=dy; g=1 if side=='R' else -1
        for q in range(3): cv2.line(img,(int(hx-g*sw*.32),int(hy-10-q*13)),(int(hx-g*sw*.55),int(hy-13-q*13)),(.010,.008,.018),9,cv2.LINE_AA)
back=[]
r2=np.random.default_rng(11); kinds=['short','long','curly','bun','short','pony','cap']
for q in range(12):
    x=20+q*95+r2.uniform(-18,18); s=r2.uniform(25,30); a=None;pf=None
    if q in(4,9): a={'R':(1.9,.9,1.35,-1.7)}; pf=('R',38)
    if q in(5,): a={'L':(-1.95,.6,-1.5,-1.9),'R':(1.95,.6,1.6,-2.0)}
    back.append(Person(x,1505+r2.uniform(-12,14),s,kinds[q%7],pf,a,seed=q,cloth=(.020,.018,.044),blur=1.5))
front=[Person(128,1545,56,'curly',('R',78),{'R':(1.95,.8,1.25,-1.85)},seed=31,cloth=(.028,.034,.075)),
       Person(395,1615,51,'long',None,None,lean=.35,seed=32,cloth=(.060,.030,.090)),
       Person(560,1560,56,'short',None,None,lean=-.25,seed=33,cloth=(.030,.030,.050)),
       Person(800,1625,50,'bun',('L',74),{'L':(-1.95,.9,-1.2,-1.8)},seed=34,cloth=(.055,.034,.060)),
       Person(985,1560,57,'cap',None,{'R':(1.9,.4,1.45,-2.0)},seed=35,cloth=(.022,.032,.062))]
par=np.zeros((H,W),np.float32); par[1660:]=1
def tone(x): x=np.maximum(x,0)*1.25; return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
txt=None
def frame(t):
    fw=np.zeros((H,W,3),np.float32)
    for b in FW: b.draw(t,fw)
    dr=np.zeros((H,W,3),np.float32); P,c,f=drones(t)
    splat(dr,P,c*np.where(c.max(1)>0,7.5,0)[:,None])
    glowF=cv2.GaussianBlur(fw,(0,0),1.0)*3.4+cv2.GaussianBlur(fw,(0,0),5)*2.6
    sf=cv2.resize(fw,(W//4,H//4),interpolation=cv2.INTER_AREA); big=cv2.resize(cv2.GaussianBlur(sf,(0,0),16),(W,H))*7
    core=cv2.GaussianBlur(dr,(0,0),1.5)*2.5+cv2.GaussianBlur(dr,(0,0),4.5)*1.3
    sd=cv2.resize(dr,(W//4,H//4),interpolation=cv2.INTER_AREA); hz=cv2.resize(cv2.GaussianBlur(sd,(0,0),7)*.42+cv2.GaussianBlur(sd,(0,0),26)*.42,(W,H))
    em=glowF+big+core+hz
    fl=np.exp(-max(0,t-TB)*3.2)*(t>=TB)
    img=plate+em; img[:HZ]*=1+.55*fl; img[:HZ]+=np.array([.030,.021,.030],np.float32)*fl
    # sea: mirrored light, stretched and rippled
    hgt=440; yv=np.arange(hgt,dtype=np.float32); src=HZ-3-yv*1.75
    dep=900/(yv+60); U=(xx[:hgt]-540)*(dep/900)[:,None]
    def nz(tex,fu,fv,ou,ov): return cv2.remap(tex,((U*fu+ou)%1024).astype(np.float32),np.repeat(((dep*fv+ov)%1024)[:,None],W,1).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    s1=nz(NZ1,95,90,t*7,t*26)-.5; s2=nz(NZ2,190,170,-t*11,t*38)-.5
    sl_=(s1*1.2+s2*.9)
    mapx=xx[:hgt]+s2*(3+yv*.16)[:,None]; mapy=np.minimum(HZ-3,(HZ-3-yv*1.35)[:,None]-sl_*(14+yv*1.55)[:,None])
    small=cv2.blur(img,(3,23)); ref=cv2.remap(small,mapx.astype(np.float32),mapy.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    spec=np.clip(.55+sl_*2.6,.10,1.7)
    sea=ref*(spec*(.95-.35*yv/hgt)[:,None])[...,None]*np.array([.85,.88,1.])+np.array([.0010,.0016,.0060])
    img[HZ+3:HZ+3+hgt]=sea*ALN+img[HZ+3:HZ+3+hgt]*(1-ALN)
    img+=lampglow
    # live picture for the phones
    screen=cv2.resize(tone(img[0:1886,80:1000]),(160,328),interpolation=cv2.INTER_AREA)**1.6
    lum=(em[300:1200].mean((0,1))); light=(np.array([.05,.045,.10])+lum*2.4+np.array([.35,.27,.28])*fl).astype(np.float32)
    jump=sm(TB,TB+.2,t)*(1-sm(TB+1.4,TB+2.2,t))
    img[1560:]=img[1560:]*(1-PB)+PB*np.array([.0018,.0016,.0042],np.float32)
    for p in back: p.draw(img,t,light*.6,jump,screen)
    img=img*(1-.0)
    for p in front: p.draw(img,t,light,jump*.8,screen)
    img*=vig
    if t>TS0+3.0 or t>8.0:
        k=ease((t-8.1)/1.0); 
        if k>0: 
            wipe=sm(0,1,((k*1.35-(xx/W))/.35)); a=(TX[...,3]*wipe)[...,None]; img=img*(1-a*.0)+a*TX[...,:3]
    out=tone(img); gr=np.random.default_rng(int(t*1000)).normal(0,.008,(H//2,W//2)).astype(np.float32); out=out+cv2.resize(gr,(W,H))[...,None]
    # push in
    z=1+.045*ease(t/DUR); M=cv2.getRotationMatrix2D((540,CY+60),0,z); out=cv2.warpAffine(out.astype(np.float32),M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    return (out.clip(0,1)*255+.5).astype(np.uint8)
def tile(seed,s):
    r=np.random.default_rng(seed); o=0;a=1
    for k in range(4):
        n=max(4,int(1024/s)); g=r.random((n,n)).astype(np.float32); g=np.pad(g,2,mode='wrap'); f=1024/n
        q=cv2.resize(g,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC); p0=int(2*f); o=o+a*q[p0:p0+1024,p0:p0+1024]; a*=.5; s/=2
    o=o/1.875; return ((o-o.mean())/o.std()*.17+.5).astype(np.float32)
NZ1=tile(1,60);NZ2=tile(2,34)
PB=np.clip((np.arange(1560,H)-1600)/60,0,1)[:,None,None].astype(np.float32)
fbmw=fbm(H,W,160,9); ALN=np.clip(np.arange(440)/10,0,1)[:,None,None].astype(np.float32)
lampglow=np.zeros((H,W,3),np.float32); splat(lampglow,np.c_[lx,ly],np.array([[1,.68,.32]])*1.6*np.ones((64,1))); lampglow=cv2.GaussianBlur(lampglow,(0,0),1.6)*3+cv2.GaussianBlur(lampglow,(0,0),9)*3
vig=(1-.30*(((xx-540)/760)**2+((yy-900)/1300)**2).clip(0,1))[...,None]
t0=np.array(Image.open('text.png')).astype(np.float32)/255; al=t0[...,3]; g=cv2.GaussianBlur(al,(0,0),14)
TX=np.zeros((H,W,4),np.float32); TX[...,:3]=al[...,None]*np.array([1.5,1.38,1.2])+g[...,None]*np.array([.10,.06,.24])*.8; TX[...,3]=1
if __name__=='__main__':
    if sys.argv[1]=='still':
        for t in sys.argv[2:]: Image.fromarray(frame(float(t))).save(f'f_{t}.jpg',quality=93)
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        pr=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','tmp_'+out],stdin=subprocess.PIPE)
        for i in range(a,b): pr.stdin.write(frame(i/FPS).tobytes())
        pr.stdin.close(); assert pr.wait()==0; os.rename('tmp_'+out,out)
