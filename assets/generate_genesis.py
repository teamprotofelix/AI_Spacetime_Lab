"""Original 1280x720 procedural research card illustrations; numpy, Pillow required."""
import math, random
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
D=Path(__file__).parent
W,H=1280,720
rng=random.Random(42)
blue=(90,220,242); purple=(170,130,250); gold=(255,205,112)
def scene():
 im=Image.new('RGB',(W,H),(7,17,32)); d=ImageDraw.Draw(im)
 for i in range(650):
  x,y=rng.randrange(W),rng.randrange(H); k=rng.randrange(30,120);d.ellipse((x,y,x+(i%13==0)+1,y+(i%13==0)+1),fill=(k//2,k,int(k*1.25)))
 return im,ImageDraw.Draw(im)
def proj(p):
 x,y,z=p; a=-.62;e=.45;xx=x*math.cos(a)-z*math.sin(a);zz=x*math.sin(a)+z*math.cos(a);return (W/2+xx*83,H/2-(y*math.cos(e)-zz*math.sin(e))*83)
def line(d,ps,c,w=2):d.line([proj(p) for p in ps],fill=c,width=w)
def dot(d,p,c,r=4):
 x,y=proj(p);d.ellipse((x-r,y-r,x+r,y+r),fill=c)
def save(im,name):
 glow=im.filter(ImageFilter.GaussianBlur(8));im=Image.blend(im,glow,.18);im.save(D/('gen-'+name+'.webp'),quality=90,method=6)
for mode in ['lattice','network','causal','wave','boost','expanse']:
 im,d=scene()
 if mode in ['lattice','network']:
  pts=[(x,y,z) for x in range(-3,4) for y in range(-3,4) for z in range(-3,4)];S=set(pts)
  for p in pts:
   for k in range(3):
    q=tuple(v+(i==k) for i,v in enumerate(p));
    if q in S:line(d,[p,q],(30,77,105) if sum(map(abs,p))>3 else (53,160,183),1)
  if mode=='network':
   for i in range(15):line(d,[rng.choice(pts),rng.choice(pts)],purple,2)
  for p in pts:dot(d,p,gold if p==(0,0,0) else blue if sum(map(abs,p))<=3 else (59,91,120),7 if p==(0,0,0) else 3)
 elif mode in ['causal','boost']:
  for t in [i/3 for i in range(-10,11) if i]:
   line(d,[(abs(t)*math.cos(i*math.pi/48),t,abs(t)*math.sin(i*math.pi/48)) for i in range(97)],(68,111,148) if mode=='causal' else (150,124,82),2)
  for i in range(18):
   a=i*math.pi/9;line(d,[(3.3*math.cos(a),-3.3,3.3*math.sin(a)),(0,0,0),(3.3*math.cos(a),3.3,3.3*math.sin(a))],blue,1)
  if mode=='causal':
   pts=[]
   for i in range(70):
    t=rng.uniform(-3,3);a=rng.random()*math.tau;r=math.sqrt(rng.random())*(3-abs(t));pts.append((r*math.cos(a),t,r*math.sin(a)))
   for p in pts:
    for q in pts:
     dt=q[1]-p[1];dist=math.hypot(q[0]-p[0],q[2]-p[2]);
     if .05<dt<1.4 and dt>dist:line(d,[p,q],(77,111,146),1)
   for p in pts:dot(d,p,purple,4)
  else:
   line(d,[(-4,0,0),(4,0,0)],blue,3);line(d,[(0,-4,0),(0,4,0)],blue,3);line(d,[(-4,-2.4,0),(4,2.4,0)],purple,3);line(d,[(-2.4,-4,0),(2.4,4,0)],purple,3);dot(d,(2,0,1),gold,10)
 elif mode=='wave':
  def p(x,z):return (x,2.1*math.hypot(math.sin(x*math.pi/6),math.sin(z*math.pi/6))-1.6,z)
  for i in range(25):
   a=-3+i*.25;line(d,[p(a,-3+j*.1) for j in range(61)],blue,2);line(d,[p(-3+j*.1,a) for j in range(61)],purple,2)
  dot(d,p(1.4,1.1),gold,10)
 else:
  pts=[tuple(rng.uniform(-3.5,3.5) for j in range(3)) for i in range(85)]
  for p in pts:
   line(d,[(0,0,0),p],(36,68,99),1);dot(d,p,purple,rng.randint(3,7))
  dot(d,(0,0,0),gold,10)
 save(im,mode)
# Hero uses the newly authored causal-network art; retain original astronomical hero separately.
im=Image.open(D/'gen-network.webp');im.save(D/'gen-hero.webp',quality=91,method=6)
