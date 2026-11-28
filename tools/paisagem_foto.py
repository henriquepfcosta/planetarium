# Gera ceu/paisagem-campo.webp a partir de spruit_sunrise_4k.hdr.jpg (Poly Haven, CC0; cópia no repositório three.js)
import numpy as np
from PIL import Image
from scipy import ndimage as nd
im=np.asarray(Image.open('/tmp/dl/threejs/examples/textures/equirectangular/spruit_sunrise_4k.hdr.jpg').convert('RGB'),dtype=np.float32)
H,W,_=im.shape; R,G,B=im[...,0],im[...,1],im[...,2]; L=0.3*R+0.59*G+0.11*B
hz=H//2
sat=im.max(-1)-im.min(-1)
sky=((B>R+6)&(B>=G-4)&(L>60))|(L>205)|((L>105)&(sat<42))
sky[hz+6:]=False
# só o céu ligado ao topo (evita buracos no chão)
lab,n=nd.label(sky); top=set(np.unique(lab[0]))-{0}; sky=np.isin(lab,list(top))
sky=nd.binary_closing(sky,iterations=2); sky=nd.binary_opening(sky,iterations=1)
gnd=~sky
up=gnd[:hz-4].copy();up=nd.binary_opening(up,structure=np.ones((1,13)));up=nd.binary_opening(up,structure=np.ones((5,1)))
c0,c1=int(0.79*W),int(0.935*W);seg=up[:,c0:c1];seg=nd.binary_opening(seg,structure=np.ones((1,41)));up[:,c0:c1]=seg
gnd[:hz-4]=up
# remove pedaços soltos de "chão" no céu (torres, fios): só fica o que encosta no horizonte
lab,n=nd.label(gnd);keep=set(np.unique(lab[hz+2]))-{0};gnd=np.isin(lab,list(keep))
sky=~gnd
a=1.0-nd.gaussian_filter(sky.astype(np.float32),0.8)
# trecho com névoa e torres: usa a linha de árvores de outro trecho da mesma foto, acima do horizonte,
# com a altura crescendo e diminuindo suavemente nas pontas (sem paredes)
c0,c1=int(0.62*W),int(0.975*W);sh=int(0.6*W);ramp=int(0.07*W);yb=hz+3
rows=np.arange(yb).astype(np.float32)
for x in range(c0,c1):
    e=min(1.0,(x-c0)/ramp,(c1-x)/ramp);e=e*e*(3-2*e)
    sx=x-sh
    if e<1e-3:
        a[:yb,x]=0;continue
    srcr=hz-(hz-rows)/e
    ok=srcr>=0
    sr=np.clip(srcr,0,yb-1)
    r0=np.floor(sr).astype(int);f=(sr-r0)[:,None];r1=np.minimum(r0+1,yb-1)
    col=im[r0,sx]*(1-f)+im[r1,sx]*f
    al=a[r0,sx]*(1-f[:,0])+a[r1,sx]*f[:,0]
    al[~ok]=0
    a[:yb,x]=al;im[:yb,x]=col
a[hz:]=1
k=np.minimum(1.0,(150.0/np.maximum(L,1.0)))**0.6
im=im*k[...,None]
y0=int((0.5-35/180)*H)
rgba=np.dstack([im,a[...,None]*255])[y0:]
out=Image.fromarray(np.clip(rgba,0,255).astype(np.uint8),'RGBA')
pass
out.save('/home/claude/planetarium/ceu/paisagem-campo.webp',quality=78,method=6)
print(out.size,'y0',y0,'alt top 35')
prev=Image.new('RGB',out.size,(255,0,255));prev.paste(out,(0,0),out);prev.resize((1536,round(1536*out.height/out.width))).save('/tmp/mw/land_prev.png')
