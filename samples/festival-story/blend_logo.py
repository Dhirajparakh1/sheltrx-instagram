"""Blend the SheltrX logo into a festival story: python3 blend_logo.py nologo.png mask.png out.jpg"""
import sys, cv2, numpy as np
b=cv2.imread(sys.argv[1]).astype(np.float32)/255; m=cv2.imread(sys.argv[2],0).astype(np.float32)/255
m=cv2.GaussianBlur(m,(0,0),.55)
glow=cv2.GaussianBlur(m,(0,0),16); shade=np.clip(cv2.GaussianBlur((m>.2).astype(np.float32),(0,0),34)*1.5,0,1)
lum=b.mean(2); tex=np.clip(1+(lum-cv2.GaussianBlur(lum,(0,0),14))*3.2,.72,1.2)      # the snow's own light and grain show in the letters
b=b*(1-.30*shade[...,None])                                                       # soft darkening so it reads on a phone
col=np.array((.80,.91,1.0),np.float32)                                            # warm cream, BGR
a=(m*.93)[...,None]; b=b*(1-a)+col*tex[...,None]*.97*a+glow[...,None]*np.array((.30,.52,.80),np.float32)*.20
cv2.imwrite(sys.argv[3],np.clip(b*255,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
