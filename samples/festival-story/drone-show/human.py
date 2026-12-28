import numpy as np, json, struct, gzip, os
AS='/tmp/claude-0/-home-claude-sheltrx-instagram/2407f863-0a00-5646-8106-228414d3fb97/scratchpad/pk/ara3d-data/package/assets/'
DT={'Uint32Array':'<u4','Uint16Array':'<u2','Uint8Array':'u1','Float32Array':'<f4','Int16Array':'<i2'}
def pack(p):
    b=gzip.open(AS+p).read(); n=struct.unpack('<I',b[4:8])[0]; h=json.loads(b[8:8+n]); o=8+n; o+=(-o)%4
    return h['meta'],{a['name']:np.frombuffer(b,DT[a['type']],a['length'],o+a['offset']) for a in h['arrays']}
BM,BA=pack('base.pack'); TM,TA=pack('targets.pack'); CAT=json.load(open(AS+'catalog.json'))
def target(name):
    o,c,s=TM['targets'][name]; d=np.zeros((BM['vertexCount'],3))
    v=[(np.cumsum(TA[k+'lo'][o:o+c].astype(np.uint16)|(TA[k+'hi'][o:o+c].astype(np.uint16)<<8),dtype=np.uint16)).astype(np.int16)*s for k in 'xyz']
    d[TA['idx'][o:o+c]]=np.stack(v,1); return d
BASE=BA['positions'].reshape(-1,3).astype(float)
W=np.zeros((BM['vertexCount'],len(BM['bones'])),np.float32)
cnt=np.diff(BA['wOff']); W[np.repeat(np.arange(len(cnt)),cnt),BA['wBone']]=BA['wVal']; W/=np.maximum(W.sum(1,keepdims=True),1e-6)
BN=[b['name'] for b in BM['bones']]; IX={n:i for i,n in enumerate(BN)}; PAR=[IX[b['parent']] if b['parent'] else -1 for b in BM['bones']]
order=[]; 
def visit(i): 
    order.append(i); [visit(j) for j in range(len(BN)) if PAR[j]==i]
visit(IX['root'])
def polys(sizes,verts,uvs):
    o=np.r_[0,np.cumsum(sizes)]; return o
def rodr(ax,a):
    ax=np.asarray(ax,float); ax=ax/np.linalg.norm(ax); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def aim(a,b):
    a=a/np.linalg.norm(a);b=np.asarray(b,float);b=b/np.linalg.norm(b); c=np.cross(a,b);s=np.linalg.norm(c)
    return np.eye(3) if s<1e-6 else rodr(c,np.arctan2(s,a@b))
def nrm(v): v=np.asarray(v,float); return v/np.linalg.norm(v)
def frame(f,n): f=nrm(f); n=np.asarray(n,float); n=nrm(n-f*(n@f)); return np.stack([f,n,np.cross(f,n)],1)
class Human:
    """MakeHuman space: x = the person's left, y up, z forward, decimetres."""
    def __init__(s,sex='male',age='young',race='asian',fat=.0,height=.0,muscle='averagemuscle',outfit=None,hair=None,shoes='shoes01',hat=None,extra=()):
        v=BASE.copy(); v+=target(f'macrodetails/{race}-{sex}-{age}')
        def mac(pre,suf=''):
            for w,n in((1-abs(fat),'averageweight'),(max(fat,0),'maxweight'),(max(-fat,0),'minweight')):
                if w>0:
                    k=f'{pre}{muscle}-{n}{suf}'
                    if k in TM['targets']: v[:]+=w*target(k)
        mac(f'macrodetails/universal-{sex}-{age}-')
        if height: 
            for w,n in((1-abs(fat),'averageweight'),(max(fat,0),'maxweight'),(max(-fat,0),'minweight')):
                k=f"macrodetails/height/{sex}-{age}-{muscle}-{n}-{'max' if height>0 else 'min'}height"
                if w>0 and k in TM['targets']: v+=w*abs(height)*target(k)
        F4=BA['faceVerts'].reshape(-1,4); nb=np.setdiff1d(F4[(F4==0).any(1)],[0]); v[0]=v[nb].mean(0)
        s.v=v; s.J={k:v[i].mean(0) for k,i in BM['joints'].items()}
        s.H=np.array([s.J[b['head']] for b in BM['bones']]); s.T=np.array([s.J[b['tail']] for b in BM['bones']])
        s.parts=[]; hide=np.zeros(len(v),bool)
        def cat(c,i): return next(o for o in CAT[c] if o['id']==i)
        items=[('outfits',outfit),('shoes',shoes),('hair',hair),('hats',hat)]+[('eyebrows','eyebrow001')]
        for c,i in items:
            if not i: continue
            it=cat(c,i); s.proxy(it['file'],it['material'],c); 
            if c in('outfits','shoes'): 
                dv=s.parts[-1]['del']; hide[dv]=True
        eye=cat('eyes','darkbrown'); s.proxy(CAT['eyeMesh'],eye['material'],'eyes')
        # body: only the skin, without what the clothes cover
        fs=BA['faceVerts'].reshape(-1,4); uv=BA['faceUVs'].reshape(-1,4); reg=BA['regions']; body=fs.max(1)<13380
        k=body&~hide[fs].all(1); r2='old' if age=='old' else 'young'
        s.parts.insert(0,dict(kind='skin',v=v,W=W,f=fs[k],uv=uv[k],sizes=np.full(k.sum(),4),uvs=BA['uvs'].reshape(-1,2),mat=dict(cat('skins',f'{r2}_asian_{sex}')['material'])))
        s.minY=min(p['v'][np.unique(p['f'])][:,1].min() for p in s.parts)
    def proxy(s,file,mat,kind):
        m,a=pack(file); r=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); o=a['offsets'].reshape(-1,3).astype(float).copy()
        for ax,sc in enumerate(m['scale']):
            if sc: o[:,ax]*=abs(s.v[sc[0],ax]-s.v[sc[1],ax])/sc[2]
        v=(s.v[r]*w[...,None]).sum(1)+o; pw=(W[r]*w[...,None]).sum(1); pw=np.maximum(pw,0); pw/=np.maximum(pw.sum(1,keepdims=True),1e-6)
        s.parts.append({'kind':kind,'v':v,'W':pw,'f':a['faceVerts'],'uv':a['faceUVs'],'sizes':a['faceSizes'],'uvs':a['uvs'].reshape(-1,2),'mat':mat,'del':a['deleteVerts']})
    def dirn(s,b): return nrm(s.T[IX[b]]-s.H[IX[b]])
    def pose(s,loc={},glo={},root=np.eye(3),shift=(0,0,0)):
        """loc: bone -> rotation added on top of the parent's; glo: bone -> absolute rotation"""
        n=len(BN); R=np.zeros((n,3,3)); P=np.zeros((n,3))
        for i in order:
            p=PAR[i]; b=BN[i]
            if p<0: R[i]=root; P[i]=s.H[i]+shift; continue
            R[i]=glo[b] if b in glo else R[p]@loc.get(b,np.eye(3)); P[i]=P[p]+R[p]@(s.H[i]-s.H[p])
        s.R,s.P=R,P; out=[]
        off=P-np.einsum('nij,nj->ni',R,s.H)
        for q in s.parts:
            M=np.tensordot(q['W'],R,1); t=q['W']@off; out.append(np.einsum('nij,nj->ni',M,q['v'])+t)
        return out
    def handframe(s,S):
        f=s.H[IX['metacarpal2.'+S]]*.5+s.H[IX['finger3-1.'+S]]*.5-s.H[IX['wrist.'+S]]; ac=s.H[IX['finger2-1.'+S]]-s.H[IX['finger5-1.'+S]]
        f=nrm(s.H[IX['finger3-1.'+S]]-s.H[IX['wrist.'+S]]); n=np.cross(f,ac) if S=='L' else -np.cross(f,ac); return f,nrm(n),nrm(ac)  # n = out of the palm (checked in a render)
