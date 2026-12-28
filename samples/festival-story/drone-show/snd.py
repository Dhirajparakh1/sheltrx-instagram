import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=13.5;n=int(sr*D);t=np.arange(n)/sr;r=np.random.default_rng(4)
M=np.zeros((n,2));V=np.zeros((n,2))
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'low',fs=sr,output='sos'),x)
def add(x,at,g=1,pan=0,send=.3):
    i=int(at*sr); x=x[:max(0,n-i)]; s=np.c_[x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)]*g*1.3
    M[i:i+len(x)]+=s; V[i:i+len(x)]+=s*send
def sm(a,b): x=np.clip((t-a)/(b-a),0,1); return x*x*(3-2*x)
f=lambda m:440*2**((m-69)/12)
def pad(ns,a,b,g,cut):
    e=sm(a,a+.5)*(1-sm(b-.5,b+.6))
    for k,m in enumerate(ns):
        for d in(-.06,.05):
            x=sum(np.sin(2*np.pi*f(m+d)*h*t+r.random()*6)/h**1.5 for h in range(1,7)); add(lp(x,cut)*e,0,g,(-1)**k*.45*(d>0)+.1,.5)
pad([38,50,57,62,64],0,3.3,.020,900); pad([43,50,59,62,66,69],3.35,5.4,.026,2200); pad([47,54,59,62,66],5.3,6.8,.022,1500); pad([45,52,57,61,64,69],6.7,8.0,.026,2200); pad([38,50,57,62,66,69,74],7.9,13.4,.031,2800)
for k in range(5):  # clock ticks up to midnight
    x=np.exp(-np.arange(4000)/260)*np.sin(2*np.pi*(2100 if k%2 else 1650)*np.arange(4000)/sr); add(x,.35+k*.6,.13,0,.6)
nz=r.normal(size=n); q=np.clip((t-2.2)/1.15,0,1)*(t<3.35); add(bp(nz,500,6000)*q**3,0,.10,0,.4)
def boom(at,g,pan):
    m=int(1.6*sr);u=np.arange(m)/sr; x=np.sin(2*np.pi*(38*u+30*(1-np.exp(-u*14))/14*3))*np.exp(-u*3.6)+lp(r.normal(size=m),380)*np.exp(-u*5)*2.2; add(np.tanh(x*1.3),at,g,pan,.45)
    c=np.zeros(m); 
    for _ in range(110):
        i=int((.25+r.beta(1.6,3)*1.2)*sr); c[i]+=r.uniform(.2,1)
    c=fftconvolve(c,np.exp(-np.arange(300)/45)*r.normal(size=300))[:m]; add(bp(c,1800,9000),at,g*.20,pan,.3)
TB=3.35
for a,x,rr in [(3.35, 165, 225), (3.45, 925, 230), (3.69, 400, 120), (3.81, 690, 135), (4.3, 985, 215), (4.5, 70, 215), (4.85, 300, 150), (5.1, 1000, 150), (6.050000000000001, 110, 170), (6.45, 980, 170), (8.05, 95, 225), (8.2, 985, 230), (8.9, 60, 150), (9.35, 1015, 160), (10.0, 115, 215), (10.45, 975, 225), (11.2, 70, 170), (11.55, 1005, 180), (12.0, 120, 225), (12.3, 970, 220)]: boom(a+.05,(.52 if abs(a-TB)<.12 else .34)*(rr/210)**2,(x-540)/650)
w=np.exp(-((t-5.8)/.5)**2)+.9*np.exp(-((t-7.35)/.5)**2); y=bp(r.normal(size=n),300,3500); add(y*w,0,.09,-.3,.5); add(np.roll(y,900)*w,0,.09,.3,.5)
def bell(m,at,g,pan=0):
    u=np.arange(int(2.6*sr))/sr; add(sum(np.sin(2*np.pi*f(m)*h*u)*a*np.exp(-u*d) for h,a,d in((1,1,2),(2.01,.45,3),(3.9,.2,5),(5.4,.1,8))),at,g,pan,.8)
for k,m in enumerate([74,78,81,86]): bell(m,3.38+k*.13,.075,(-.4+.25*k))
for k,m in enumerate([69,74,78,81,86,90]): bell(m,7.92+k*.10,.075,(-.5+.2*k))
for a,m in[(8.9,81),(9.5,78),(10.1,86),(10.9,85),(11.5,81),(12.1,86)]: bell(m,a,.05,r.uniform(-.4,.4))
for k in range(9): bell([74,76,78,81,83,85,86,88,90][k],5.75+k*.16,.018,.7*np.sin(k))
# distant crowd: murmur, then a cheer made of many gliding voices
mur=bp(r.normal(size=n),250,1100)*(1+.5*lp(r.normal(size=n),5)*20).clip(.3,2); add(mur,0,.012,-.3,.4); add(np.roll(mur,7000),0,.012,.3,.4)
def cheer(at,L,g):
    m=int(L*sr);u=np.arange(m)/sr
    for v in range(46):
        f0=r.uniform(210,520); dl=r.uniform(0,.35); ln=r.uniform(.8,L-.4); e=np.clip((u-dl)/.12,0,1)*np.clip((dl+ln-u)/.6,0,1)
        fr=f0*(1+.22*np.exp(-((u-dl-.35)/.35)**2)-.10*u/L)*(1+.012*np.sin(2*np.pi*r.uniform(4,7)*u+r.random()*6)); p=2*np.pi*np.cumsum(fr)/sr
        s=((p/(2*np.pi))%1*2-1)+r.normal(size=m)*.35; x=bp(s,r.uniform(650,900),r.uniform(1300,1700))+.5*bp(s,2300,3300); add(x*e,at,g,r.uniform(-.8,.8),.7)
cheer(3.45,2.6,.013); cheer(7.9,2.6,.010)
L=int(2.4*sr);u=np.arange(L)/sr; ir=np.c_[r.normal(size=L),r.normal(size=L)]*np.exp(-u*2.6)[:,None]; ir/=np.sqrt((ir**2).sum(0))
wet=np.c_[fftconvolve(V[:,0],ir[:,0])[:n],fftconvolve(V[:,1],ir[:,1])[:n]]
o=M+wet*.55; o-=o.mean(0); o=np.tanh(o/np.abs(o).max()*1.9); o*=(np.clip(t/.05,0,1)*np.clip((D-t)/.9,0,1))[:,None]; o*=.84/np.abs(o).max()
wavfile.write('a.wav',sr,(o*32767).astype(np.int16)); print([round(float(np.sqrt((o[i*sr:(i+1)*sr]**2).mean())),3) for i in range(13)])
