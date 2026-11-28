# Gera ceu/via-lactea.jpg a partir de stars_milky_way.jpg (Solar System Scope, CC BY 4.0): tira as estrelas e reprojeta para coordenadas equatoriais
import numpy as np, math
from PIL import Image
from scipy.ndimage import median_filter, gaussian_filter, map_coordinates
src=np.asarray(Image.open('/tmp/dl/solar-system-textures/stars_milky_way.jpg').convert('RGB'),dtype=np.float32)
H,W,_=src.shape
# tira as estrelas (pontos) e deixa o brilho difuso
c=np.stack([median_filter(median_filter(src[...,k],size=5),size=5) for k in range(3)],-1)
c=gaussian_filter(c,sigma=(2.2,2.2,0))
lum=c.mean(-1); floor=np.percentile(lum,50)
c=np.clip(c-floor,0,None); top=np.percentile(c.mean(-1),99.8); c=np.clip(c/top,0,1.4)
L=c.mean(-1,keepdims=True); ch=c/np.maximum(L,1e-4); warm=np.array([1.0,0.96,0.88]); ch=np.clip(0.75*warm+0.25*ch*np.array([1.0,1.0,0.9]),0,1.3); c=(L**0.9)*ch
# reamostra para coordenadas equatoriais (RA à direita crescendo, como u=ra/360; v=0.5-dec/180)
OW,OH=2048,1024
R=np.array([[-0.0548755604,-0.8734370902,-0.4838350155],[0.4941094279,-0.4448296300,0.7469822445],[-0.8676661490,-0.1980763734,0.4559837762]])
ra=(np.arange(OW)+0.5)/OW*2*np.pi; de=(0.5-(np.arange(OH)+0.5)/OH)*np.pi
RA,DE=np.meshgrid(ra,de)
v=np.stack([np.cos(DE)*np.cos(RA),np.cos(DE)*np.sin(RA),np.sin(DE)],-1)
g=v@R.T
l=np.degrees(np.arctan2(g[...,1],g[...,0])); b=np.degrees(np.arcsin(np.clip(g[...,2],-1,1)))
x=((0.5-l/360)%1)*W-0.5; y=(0.5+b/180)*H-0.5
out=np.stack([map_coordinates(c[...,k],[y,x],order=1,mode='wrap') for k in range(3)],-1)
out=gaussian_filter(out,sigma=(1.6,1.6,0))
img=Image.fromarray(np.clip(out/1.4*255,0,255).astype(np.uint8))
img.save('/home/claude/planetarium/ceu/via-lactea.jpg',quality=88)
img.resize((1024,512)).save('/tmp/mw/prev.png')
print(img.size)
