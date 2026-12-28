import ctypes,numpy as np,oidn
_L=[getattr(oidn,k) for k in dir(oidn) if k.endswith('lib_oidn')][0]; _L.oidnSetFilter1b.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_bool]
_d=oidn.NewDevice(); oidn.CommitDevice(_d)
def den(c,alb=None,nrm=None):
    h,w=c.shape[:2]; c=np.ascontiguousarray(c[...,:3],np.float32); o=np.zeros_like(c); f=oidn.NewFilter(_d,'RT'); keep=[]
    oidn.SetSharedFilterImage(f,'color',c,oidn.FORMAT_FLOAT3,w,h)
    if alb is not None:
        a=np.ascontiguousarray(np.clip(alb[...,:3],0,1),np.float32); n=np.ascontiguousarray(nrm[...,:3],np.float32); keep=[a,n]; oidn.SetSharedFilterImage(f,'albedo',a,oidn.FORMAT_FLOAT3,w,h); oidn.SetSharedFilterImage(f,'normal',n,oidn.FORMAT_FLOAT3,w,h)
    oidn.SetSharedFilterImage(f,'output',o,oidn.FORMAT_FLOAT3,w,h); _L.oidnSetFilter1b(f,b'hdr',True); oidn.CommitFilter(f); oidn.ExecuteFilter(f); oidn.ReleaseFilter(f); return o
