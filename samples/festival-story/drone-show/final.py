import sys,os,json; ARGV=sys.argv; 
src=open('show2.py').read(); a=src.split("# ---------- crowd silhouettes")[0]
exec(a)
import OpenEXR
from oid import den
TS0,TS1=5.15,8.0
# ---------- drones: 2026 > 2027 > turning globe > the mark ----------
k_=np.arange(N)+.5; th=np.arccos(1-2*k_/N); az=np.pi*(1+5**.5)*k_
SPH=np.c_[np.sin(th)*np.cos(az),-np.cos(th),np.sin(th)*np.sin(az)]*300
i1,j1=linear_sum_assignment(((B[:,None]-[540,CY]-SPH[None,:,:2]*1.25)**2).sum(-1)); SPH=SPH[j1]
def rotY(P,a): c,s=np.cos(a),np.sin(a); return np.c_[P[:,0]*c+P[:,2]*s,P[:,1],-P[:,0]*s+P[:,2]*c]
SPIN=2*np.pi*1.0
aend=.55*(7.15-5.9)*2+.6
Send=rotY(SPH,aend); i2,j2=linear_sum_assignment(((Send[:,None,:2]*1.1-(C0-[540,CY])[None])**2).sum(-1)+0); Cc=C0[j2]-[540,CY]; purC=pur[j2]
colS=np.where(purC[:,None],VIO*1.05,np.array([1.10,1.15,1.28])); GLB=np.where((SPH[:,1]<0)[:,None],np.array([.62,.48,1.]),np.array([.75,.88,1.]))
def drones(t):
    k=ease((t-T67-dl*.3)/.75); k[:3*NP]=0
    P2=A+(B-A)*k[:,None]; P=np.c_[P2-[540,CY],np.sin(k*np.pi)*160*(dl-.5)*2]; br=np.ones(N); col=colYear.copy()
    col[3*NP:]=ICE+(GOLD-ICE)*sm(T67+.2,TB,t); fl=sm(TB-.05,TB+.05,t); col=col+(GOLD-col)*fl
    yaw=.10*np.sin(t*.8+.3)*(1-sm(TS0,TS0+.6,t)); P=rotY(P,yaw)
    if t>TS0:
        q=ease((t-TS0-dl*.35)/1.0)[:,None]; w=np.sin(q*np.pi); sp=.55*max(0,t-TS0-.3)*2*sm(TS0,TS0+1.2,t)
        G=rotY(SPH*(1+.03*np.sin(t*5)),min(sp,1e9)); P=P*(1-q)+G*q; P[:,1]-=(w[:,0]*70*(ph[:,1]/3.14-1)); P[:,0]+=w[:,0]*60*np.sin(ph[:,2])
        col=col+(GLB-col)*q
        q2=ease((t-6.75-dl*.25)/.95)[:,None]
        if t>6.7:
            u=np.clip((t-6.75)/1.35,0,1); a=-2*np.pi*.5*(1-(1-(1-u)**3))   # half a turn, slows down as it lands
            S3=rotY(np.c_[Cc,np.zeros(N)],a); P=P*(1-q2)+S3*q2; col=col+(colS-col)*q2
    sway=(.13*np.sin((t-TS1)*.95)*(1-sm(10.4,12.2,t)) if t>TS1 else 0); P=rotY(P,sway)
    P=P+np.c_[np.sin(t*1.7+ph[:,0]),np.cos(t*1.5+ph[:,1]),0*dl]*1.0
    f=1500/(1500+P[:,2]); br=(.86+.14*np.sin(t*9+ph[:,2]))*np.clip(f,.6,1.4)**2.2
    if t>TS1-.1:
        s=((t-TS1+.05)/1.0)*1300-250; dd=(P[:,0]+P[:,1]+560)-s; br=br+1.6*np.exp(-(dd/75)**2)
    return np.c_[P[:,0]*f+540,P[:,1]*f+CY],col*br[:,None],f
# ---------- fireworks: peony, willow, ring, crackle ----------
class Fire(Burst):
    def __init__(s,t,x,y,r,col,col2=None,kind='peony'):
        n={'peony':210,'willow':150,'ring':90,'crackle':170}[kind]; Burst.__init__(s,t,x,y,r,col,col2,n); s.kind=kind; s.r=r
        if kind=='ring': 
            u=np.linspace(0,6.283,n,endpoint=False); til=rng.uniform(.35,.8); s.vx=np.cos(u)*r; s.vy=np.sin(u)*r*til
        if kind=='willow': s.life=s.life*1.45; s.vx*=.92; s.vy*=.92
        if kind=='peony': m=rng.random(n)<.30; s.vx[m]*=.5; s.vy[m]*=.5
        s.sm=[(rng.normal(0,r*.38),rng.normal(0,r*.30),rng.uniform(.5,1.)*r*.55) for _ in range(9)]
    def env(s,t): a=t-s.t; return 0 if a<0 else (s.r/190)**2*(1.0*np.exp(-a*1.7)+1.3*np.exp(-a*11))*(1-np.exp(-a*60))
    def c_at(s,t): m=np.clip((t-s.t)/1.2,0,1); return s.c*(1-m)+s.c2*m
    def draw(s,t,buf):
        a=t-s.t; wil=s.kind=='willow'
        if a<-.75 or a>(4.2 if wil else 2.9): return
        if a<0:
            m=26; q=a-np.arange(m)*.012; ok=q>-.75; q=q[ok]; e=1-(q/-.75)**2; k=np.arange(m)[ok]
            splat(buf,np.c_[s.x+(1-e)*18*np.sign(540-s.x)+rng.normal(0,.5,len(k)),s.y+(HZ-30-s.y)*(1-e)],np.array([[1,.72,.38]])*(.55*(1-k/m))[:,None]); return
        T_=int(np.clip((75 if wil else 60)*np.exp(-a*1.3),30 if wil else 20,75)); dq=(.034*30 if wil else .020*20)/T_*min(1,.35+a)
        for k in range(T_):
            q=a-k*dq
            if q<=0: break
            d=1-np.exp(-(2.1 if wil else 2.7)*q); g=(30 if wil else 40)*q*q
            pts=np.c_[s.x+s.vx*d,s.y+s.vy*d+g]
            f=np.clip(1-a/s.life,0,1)**(1.0 if wil else 1.2)*(1-k/T_)**(1.2 if wil else 1.7)
            tw=np.ones(len(f))
            if s.kind=='crackle': tw=np.where(a>.55,(np.sin(t*61+s.p*9+k)>.55)*2.6,1)
            elif a>1.0: tw=.4+.6*(np.sin(t*38+s.p)>0)
            splat(buf,pts,(s.c_at(t)+(1-s.c_at(t))*.35*np.exp(-a*5))[None]*(f*tw)[:,None]*(.62*30 if wil else .85*20)/T_)
        if a<.16: splat(buf,np.array([[s.x,s.y]]),np.array([[1,1,1]])*22*(1-a/.16))
rng=np.random.default_rng(12); F=Fire
FW=[F(TB,165,930,225,GO,GO,'willow'),F(TB+.10,925,900,230,SIL,VI),F(TB+.34,400,1070,120,VI,BL),F(TB+.46,690,1050,135,GO,SIL,'crackle'),F(TB+.95,985,800,215,GO,GO,'willow'),F(TB+1.15,70,830,215,VI,SIL),F(TB+1.5,300,1040,150,SIL,SIL,'crackle'),F(TB+1.75,1000,1040,150,BL,VI),
    F(TB+2.7,110,1000,170,GO,SIL),F(TB+3.1,980,1000,170,VI,SIL),
    F(8.05,95,900,225,GO,GO,'willow'),F(8.2,985,880,230,SIL,VI),F(8.9,60,1060,150,VI,SIL,'crackle'),F(9.35,1015,1050,160,GO,SIL),F(10.0,115,880,215,BL,SIL),F(10.45,975,860,225,GO,GO,'willow'),F(11.2,70,1030,170,SIL,GO,'crackle'),F(11.55,1005,1010,180,VI,SIL),F(12.0,120,870,225,VI,SIL),F(12.3,970,880,220,GO,SIL,'crackle')]
# ---------- the sea link: two lit pylons with cables, far right of the skyline ----------
br_=np.zeros((H,W,3),np.float32); ln=np.zeros((H*2,W*2),np.uint8)
for px,ph_ in((610,150),(775,150)):
    for s_ in(-1,1): cv2.line(ln,(px*2,int((HZ-ph_)*2)),(px*2+s_*20,(HZ-4)*2),150,3,cv2.LINE_AA)
    for k in range(1,11):
        for s_ in(-1,1): cv2.line(ln,(px*2,int((HZ-ph_+6+k*3)*2)),(int((px+s_*k*7.8)*2),(HZ-24)*2),62,1,cv2.LINE_AA)
cv2.line(ln,(500*2,(HZ-24)*2),(890*2,(HZ-24)*2),70,3)
LN=cv2.resize(ln,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
splat(br_,np.c_[np.arange(500,892,9.),np.full(44,HZ-26.)],np.array([[1,.78,.45]])*1.6*np.ones((44,1)))
grad=np.clip((yy-(HZ-150))/130,0,1); br_+=LN[...,None]*(np.array([.30,.26,.62],np.float32)*(1-grad)[...,None]+np.array([.70,.46,.22],np.float32)*grad[...,None])*.55
plate=plate+br_+cv2.GaussianBlur(br_,(0,0),5)*.8
def tile(seed,s):
    r=np.random.default_rng(seed); o=0;a=1
    for k in range(4):
        n=max(4,int(1024/s)); g=r.random((n,n)).astype(np.float32); g=np.pad(g,2,mode='wrap'); f=1024/n
        q=cv2.resize(g,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC); p0=int(2*f); o=o+a*q[p0:p0+1024,p0:p0+1024]; a*=.5; s/=2
    o=o/1.875; return ((o-o.mean())/o.std()*.17+.5).astype(np.float32)
NZ1=tile(1,60);NZ2=tile(2,34)
ALN=np.clip(np.arange(440)/10,0,1)[:,None,None].astype(np.float32)
lampglow=np.zeros((H,W,3),np.float32); splat(lampglow,np.c_[lx,ly],np.array([[1,.68,.32]])*1.6*np.ones((64,1))); lampglow=cv2.GaussianBlur(lampglow,(0,0),1.6)*3+cv2.GaussianBlur(lampglow,(0,0),9)*3
vig=(1-.34*(((xx-540)/760)**2+((yy-900)/1300)**2).clip(0,1))[...,None]
t0=np.array(Image.open('text.png')).astype(np.float32)/255; al=t0[...,3]; g=cv2.GaussianBlur(al,(0,0),14)
TX=al[...,None]*np.array([1.5,1.38,1.2],np.float32)+g[...,None]*np.array([.08,.05,.19],np.float32)
def tone(x): x=np.maximum(x,0)*1.25; return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
# ---------- the 3D crowd ----------
from functools import lru_cache
RD=os.environ.get('CR','fr'); PASS=('amb','drone','fwl','fwr','lamp','screen')
@lru_cache(3)
def crowd(fr):
    c={k:v for p in OpenEXR.File(f'{RD}/{fr:04d}.exr').parts for k,v in p.channels.items()}; q=lambda n:c['ViewLayer.'+n].pixels.astype(np.float32)
    A_=q('Diffuse Color'); Nn=np.stack([q('Normal.'+k) for k in 'XYZ'],-1); al=q('Combined')[...,3]
    G={n:den(np.minimum(q('Combined_'+n)[...,:3],30),A_,Nn) for n in PASS[:5]}; G['screen']=q('Combined_screen')[...,:3]
    return G,cv2.GaussianBlur(al,(0,0),.5),json.load(open(f'{RD}/{fr:04d}.json'))
def quad(q):
    q=np.array(q); o=np.argsort(q[:,1]); tp=q[o[:2]]; bt=q[o[2:]]; tp=tp[np.argsort(tp[:,0])]; bt=bt[np.argsort(bt[:,0])]; return np.float32([tp[0],tp[1],bt[1],bt[0]])
def lit(fr,L,screen,avg):
    G,al,Q=crowd(fr); h,w=al.shape; k=w/W; yo=H-h/k
    I=sum(G[n]*L[n] for n in PASS[:5]); tex=np.tile(avg,(h,w,1)).astype(np.float32); sh,sw=screen.shape[:2]
    for q in Q:
        d=quad(q); d[:,1]-=yo; d*=k; cen=d.mean(0); d=cen+(d-cen)*1.04
        M=cv2.getPerspectiveTransform(np.float32([[0,0],[sw,0],[sw,sh],[0,sh]]),d); wimg=cv2.warpPerspective(screen,M,(w,h),flags=cv2.INTER_AREA); m=cv2.warpPerspective(np.ones((sh,sw),np.float32),M,(w,h))[...,None]; tex=tex*(1-m)+wimg*m
    return I+G['screen']*tex,al
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def crowdframe(fr,L,screen,avg):
    if fr%2==0 or not os.path.exists(f'{RD}/{fr+1:04d}.ok'): I,al=lit(fr-fr%2,L,screen,avg)
    else:
        I0,a0=lit(fr-1,L,screen,avg); I1,a1=lit(fr+1,L,screen,avg); gy=lambda I,a:(np.clip(I.mean(-1),0,1)**.45*170+a*60).astype(np.uint8)
        f=dis.calc(gy(I0,a0),gy(I1,a1),None); h,w=a0.shape; Y,X=np.mgrid[0:h,0:w].astype(np.float32)
        r=lambda im,s:cv2.remap(im,X+f[...,0]*s,Y+f[...,1]*s,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        I=(r(I0,-.5)+r(I1,.5))/2; al=(r(a0,-.5)+r(a1,.5))/2
    k=W/al.shape[1]; hh=int(round(al.shape[0]*k)); return cv2.resize(I,(W,hh),interpolation=cv2.INTER_CUBIC).clip(0),cv2.resize(al,(W,hh),interpolation=cv2.INTER_LINEAR).clip(0,1)
# ---------- confetti between the camera and the crowd ----------
cr=np.random.default_rng(5); CN=230
CF=dict(x=cr.uniform(-3,3,CN),y=cr.uniform(1.6,8.5,CN),z=cr.uniform(3.4,7.5,CN),v=cr.uniform(.55,1.0,CN),s=cr.uniform(.010,.020,CN),p=cr.random((CN,4))*6.28,w=cr.uniform(3,8,CN),c=np.array([GO,SIL,VI,GO])[cr.integers(0,4,CN)],t=TB+cr.uniform(0,.9,CN))
def confetti(img,t,light):
    if t<TB or t>12: return
    cx,cy_,cz=-.10+.2*(t/DUR),-.35+(t/DUR),2.6; lay=[np.zeros((H//2,W//2,3),np.float32) for _ in range(3)]
    a=t-CF['t']; z=CF['z']-CF['v']*a-.0; x=CF['x']+.25*np.sin(a*1.6+CF['p'][:,0]); dy=CF['y']-cy_
    for i in np.nonzero((a>0)&(z>.05)&(dy>.8))[0]:
        d=dy[i]; px=(540+(x[i]-cx)/d*2059)/2; py=(HZ-(z[i]-cz)/d*2059)/2
        if not(-20<px<W/2+20 and -20<py<H/2+20): continue
        s=CF['s'][i]/d*2059/2; r1=CF['w'][i]*a[i]+CF['p'][i,1]; r2=CF['p'][i,2]+a[i]*1.3; sq=np.cos(r1)
        u=np.array([np.cos(r2),np.sin(r2)])*s; v=np.array([-np.sin(r2),np.cos(r2)])*s*1.7*sq
        q=np.array([[px,py]]+0*u); pts=np.array([[px,py]+u+v,[px,py]-u+v,[px,py]-u-v,[px,py]+u-v]); g=.03+1.9*max(0,np.sin(r1+CF['p'][i,3]))**10
        col=CF['c'][i]*(g*(light*2.4+.05)); L_=lay[0 if d<3 else 1 if d<5 else 2]; cv2.fillConvexPoly(L_,np.round(pts*8).astype(np.int32),tuple(float(q) for q in col*min(1,(12-t)/1.5)),cv2.LINE_AA,3)
    for L_,b in zip(lay,(6,2.2,.7)): 
        if L_.any(): img+=cv2.resize(cv2.GaussianBlur(L_,(0,0),b)*(1.6 if b>3 else 1.2),(W,H))
def shake(t): return np.array([np.sin(t*.9)*3+np.sin(t*2.3+1)*1.4,np.sin(t*1.1+2)*2.6+np.sin(t*2.9)*1.1]),.12*np.sin(t*.7+.5)
def smoke(t):
    s=np.zeros((H//8,W//8,3),np.float32); Y,X=np.mgrid[0:H//8,0:W//8].astype(np.float32)
    for b in FW:
        a=t-b.t
        if a<.1 or a>5: continue
        gl=sum(o.env(t)*o.c_at(t)*np.exp(-(((o.x-b.x)/330)**2+((o.y-b.y)/330)**2)) for o in FW)
        if np.max(gl)<.004: continue
        for sx,sy,r in b.sm:
            R=r*(.6+.5*a**.5)/8; den_=np.exp(-(((X-(b.x+sx+14*a)/8)/R)**2+((Y-(b.y+sy+10*a)/8)/R)**2)); s+=den_[...,None]*gl*.050*min(1,a*1.5)*(1-a/5)
    m=NZ1[:H//8,:W//8]; return cv2.resize((s*(.2+1.6*np.clip(m-.2,0,1))[...,None]).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC).clip(0)
def frame(fr):
    t=fr/FPS; fw=np.zeros((H,W,3),np.float32); [b.draw(t,fw) for b in FW]
    dr=np.zeros((H,W,3),np.float32); P,c,f=drones(t); splat(dr,P,c*7.8)
    LL=sum((b.env(t)*b.c_at(t)*(1 if b.x<540 else 0) for b in FW),np.zeros(3)); LR=sum((b.env(t)*b.c_at(t)*(0 if b.x<540 else 1) for b in FW),np.zeros(3)); LT=LL+LR
    glow=cv2.GaussianBlur(fw,(0,0),1.0)*3.6+cv2.GaussianBlur(fw,(0,0),5)*2.6
    q4=lambda x:cv2.resize(x,(W//4,H//4),interpolation=cv2.INTER_AREA); sf=q4(fw); sd=q4(dr)
    big=cv2.resize(cv2.GaussianBlur(sf,(0,0),16)*6+cv2.GaussianBlur(sf,(0,0),50)*3.2,(W,H))
    core=cv2.GaussianBlur(dr,(0,0),1.45)*2.6+cv2.GaussianBlur(dr,(0,0),4.5)*1.35; hz=cv2.resize(cv2.GaussianBlur(sd,(0,0),7)*.42+cv2.GaussianBlur(sd,(0,0),28)*.45,(W,H))
    em=glow+big+core+hz; img=plate*(1+.5*LT.mean())+em+smoke(t); img[:HZ]+=(np.array([.0032,.0030,.0058])*min(LT.mean(),2.2)).astype(np.float32)
    hgt=440; yv=np.arange(hgt,dtype=np.float32); dep=900/(yv+60); U=(xx[:hgt]-540)*(dep/900)[:,None]
    nz=lambda tex,fu,fv,ou,ov: cv2.remap(tex,((U*fu+ou)%1024).astype(np.float32),np.repeat(((dep*fv+ov)%1024)[:,None],W,1).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    s1=nz(NZ1,95,90,t*7,t*26)-.5; s2=nz(NZ2,190,170,-t*11,t*38)-.5; sl_=s1*1.2+s2*.9
    mapx=xx[:hgt]+s2*(3+yv*.16)[:,None]; mapy=np.minimum(HZ-3,(HZ-3-yv*1.35)[:,None]-sl_*(14+yv*1.55)[:,None]); small=cv2.blur(img,(3,23))
    ref=cv2.remap(small,mapx.astype(np.float32),mapy.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT); spec=np.clip(.55+sl_*2.6,.10,1.7)
    sea=ref*(spec*(.95-.35*yv/hgt)[:,None])[...,None]*np.array([.85,.88,1.])+np.array([.0010,.0016,.0060]); img[HZ+3:HZ+3+hgt]=sea*ALN+img[HZ+3:HZ+3+hgt]*(1-ALN); img+=lampglow
    live=tone(img[0:1900,60:1020])**2.2; screen=cv2.resize(live,(220,474),interpolation=cv2.INTER_AREA).astype(np.float32)*(1.9/(1+.5*min(LT.mean(),2)))+.008; avg=screen.mean((0,1))
    dl_=(c.mean(0)*N/1080); L=dict(amb=np.array([.16,.15,.24]),lamp=np.array([.20,.20,.20]),drone=dl_*.095,fwl=LL*.95,fwr=LR*.95)
    I,al=crowdframe(fr,L,screen,avg); y0=H-I.shape[0]; bgb=cv2.resize(cv2.GaussianBlur(q4(img[y0:]) if 0 else cv2.resize(img[y0:],(W//4,I.shape[0]//4),interpolation=cv2.INTER_AREA),(0,0),7),(W,I.shape[0]))
    a_=al[...,None]; img[y0:]=img[y0:]*(1-a_)+I+bgb*a_*.05
    confetti(img,t,LT*.55+dl_*.35+.10)
    img*=vig; k=ease((t-8.45)/1.0)
    if k>0: img+=TX*sm(0,1,((k*1.35-(xx/W))/.35))[...,None]
    out=tone(img); gr=np.random.default_rng(fr).normal(0,.0075,(H//2,W//2)).astype(np.float32); out=out+cv2.resize(gr,(W,H))[...,None]
    (dx,dy),an=shake(t); M=cv2.getRotationMatrix2D((540,960),an,1.014); M[:,2]+=[dx,dy]; out=cv2.warpAffine(out.astype(np.float32),M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    return (out.clip(0,1)*255+.5).astype(np.uint8)
if ARGV[1]=='still':
    for a in ARGV[2:]: Image.fromarray(frame(int(a))).save(f'n_{a}.jpg',quality=93)
else:
    a,b,o=int(ARGV[2]),int(ARGV[3]),ARGV[4]
    pr=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','tmp_'+o],stdin=subprocess.PIPE)
    for i in range(a,b): pr.stdin.write(frame(i).tobytes())
    pr.stdin.close(); assert pr.wait()==0; os.rename('tmp_'+o,o)
