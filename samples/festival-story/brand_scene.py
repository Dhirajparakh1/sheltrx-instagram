"""Give a festival photo the SheltrX stamp: brand purple-navy night + the S mark glowing as the scene's main light.
python3 brand_scene.py scene.jpg scene_brand.jpg CX CY HEIGHT   (CX, CY = centre of the light to replace)"""
import sys, cv2, numpy as np
b=cv2.imread(sys.argv[1]); cx,cy,h=map(int,sys.argv[3:6]); H,W=b.shape[:2]
m=np.zeros((H,W),np.uint8); cv2.ellipse(m,(cx,cy-2),(40,40),0,0,360,255,-1)
b=cv2.inpaint(b,m,9,cv2.INPAINT_TELEA).astype(np.float32)/255
# cool areas move to the brand's purple-navy, warm light stays
cool=np.clip((b[...,0]-b[...,2])*4.5,0,1); cool=cv2.GaussianBlur(cool,(0,0),3)[...,None]; lum=b.mean(2,keepdims=True)
b=b*(1-.62*cool)+(lum*np.array((1.72,.74,.90),np.float32)*1.04)*.62*cool
l=cv2.imread('logo_cream.png',cv2.IMREAD_UNCHANGED)[...,3].astype(np.float32)/255; w=int(h*l.shape[1]/l.shape[0]); l=cv2.resize(l,(w,h),interpolation=cv2.INTER_AREA)
k=np.zeros((H,W),np.float32); y0,x0=cy-h//2,cx-w//2; k[y0:y0+h,x0:x0+w]=l
def bl(s): return cv2.GaussianBlur(k,(0,0),s)[...,None]
gold=np.array((.36,.72,1.0),np.float32)
gl=bl(4)*gold*.20+bl(16)*gold*.34+bl(46)*gold*.80+bl(120)*gold*1.5
hull=cv2.morphologyEx((k>.4).astype(np.uint8)*255,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19)))   # only the narrow cuts
gap=(cv2.GaussianBlur(hull.astype(np.float32)/255,(0,0),1.0)*(1-np.clip(cv2.GaussianBlur(k,(0,0),.6),0,1)))[...,None]
b=b*(1-gap*.12)+gl*(1-gap*.72)   # night shows through the cuts, so the S stays readable
v=np.clip((np.mgrid[0:H,0:W][0]-(cy-h/2))/h,0,1).astype(np.float32)[...,None]
gc=np.array((.74,.95,1.0),np.float32)*(1-v)+np.array((.34,.74,1.0),np.float32)*v  # pale to warm gold
a=cv2.GaussianBlur(k,(0,0),.6)[...,None]; b=b*(1-a)+gc*a
cv2.imwrite(sys.argv[2],np.clip(b*255,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,96])
