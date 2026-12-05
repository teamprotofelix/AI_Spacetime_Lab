"""Original procedural illustrations. Run with Python + numpy + Pillow + matplotlib.
Hero is separately supplied AI-generated artwork; this script regenerates topic cards only.
"""
from pathlib import Path
import numpy as np
from PIL import Image
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from mpl_toolkits.mplot3d import Axes3D
from io import BytesIO
D=Path(__file__).parent
rng=np.random.default_rng(43)
C=['#62e2f2','#c0a0ff','#ffd276','#69e4b3']

def scene():
    fig=plt.figure(figsize=(12.8,7.2),dpi=100,facecolor='#081523'); ax=fig.add_axes([0,0,1,1]); ax.set_facecolor('#081523'); ax.set_xlim(-8,8);ax.set_ylim(-4.5,4.5);ax.axis('off');ax.scatter(rng.uniform(-8,8,550),rng.uniform(-4.5,4.5,550),s=rng.uniform(.15,3,550),c='#8aafce',alpha=.35);return fig,ax

def store(fig,name):
    b=BytesIO();fig.savefig(b,format='png',dpi=100,facecolor=fig.get_facecolor());plt.close(fig);b.seek(0);Image.open(b).convert('RGB').save(D/(name+'.webp'),'WEBP',quality=89,method=6)

def glow(ax,x,y,c,size=35):
    for s,a in [(size*9,.04),(size*4,.1),(size*2,.22),(size,1)]:ax.scatter(x,y,s=s,c=c,alpha=a,edgecolors='none')
fig,ax=scene()
for side,col in [(1,C[0]),(-1,C[1])]:
    for r in np.linspace(.25,3.5,11):
        t=np.linspace(0,2*np.pi,160);ax.plot(r*np.cos(t),side*r+.26*r*np.sin(t),c=col,alpha=.6,lw=1.1)
    for a in np.linspace(0,2*np.pi,18,endpoint=False):ax.plot([0,3.5*np.cos(a)],[0,side*3.5+.91*np.sin(a)],c=col,alpha=.6,lw=.8)
glow(ax,0,0,C[2],80);store(fig,'cone')
fig,ax=scene()
for x in [-3.4,2.2]:
    ax.plot([x-1,x+1],[-2,-2],c=C[0],lw=6,solid_capstyle='round');ax.plot([x-1,x+1],[2,2],c=C[0],lw=6,solid_capstyle='round')
ax.plot([-3.4,-3.4],[-2,2],c=C[2],lw=3);ax.plot([.3,2.2,4.1],[-2,2,-2],c=C[2],lw=3);glow(ax,-3.4,.35,C[2],65);glow(ax,1.5,.5,C[2],65);store(fig,'clock')
fig,ax=scene()
for a in np.arange(-7,8):ax.plot([a,a],[-4,4],c='#23445a',lw=.6);ax.plot([-7,7],[a,a],c='#23445a',lw=.6)
ax.plot([-4,4],[-4,4],c=C[2],lw=2.3);ax.plot([-4,4],[4,-4],c=C[2],lw=2.3);ax.plot([-7,7],[0,0],c=C[0],lw=1.7);ax.plot([0,0],[-4,4],c=C[0],lw=1.7);ax.plot([-6,6],[-3,3],c=C[1],lw=2);ax.plot([-2,2],[-4,4],c=C[1],lw=2);glow(ax,3,0,C[3],65);store(fig,'lorentz')
fig,ax=scene()
for i in range(28):
    y=rng.uniform(-3.5,3.5);x=rng.uniform(-8,3);ax.plot([x,x+rng.uniform(1,5)],[y,y],c=C[0],alpha=.15+rng.random()*.4,lw=rng.uniform(.5,2))
ax.fill([-2,-.6,4,-.6],[-1.1,-.4,0,.8],c='#b7d5eb');ax.fill([-2,-.6,-.6],[-1.1,-.4,.8],c='#4b779e');ax.plot([-6,-2],[0,0],c=C[2],lw=5,alpha=.8);glow(ax,-2,0,C[2],85);store(fig,'velocity')
fig,ax=scene()
for r in np.linspace(1,6,25):
    t=np.linspace(0,2*np.pi,160);z=2*np.sqrt(r-1);ax.plot(r*np.cos(t),.37*r*np.sin(t)+z-2,c=C[0] if r>1 else C[2],alpha=.7,lw=1)
for a in np.linspace(0,2*np.pi,30,endpoint=False):
    r=np.linspace(1,6,100);ax.plot(r*np.cos(a),.37*r*np.sin(a)+2*np.sqrt(r-1)-2,c=C[0],alpha=.4,lw=.8)
store(fig,'gravity')
fig,ax=scene()
for r,col in [(4.0,C[0]),(1.45,C[3]),(1.25,C[1])]:
    t=np.linspace(0,2*np.pi,240);ax.plot(r*np.cos(t),r*np.sin(t),c=col,lw=2.3);ax.fill(r*np.cos(t),r*np.sin(t),c=col,alpha=.035)
glow(ax,0,0,C[2],90);store(fig,'horizons')
fig,ax=scene()
for x in np.arange(-6,7,2):
 for y in np.arange(-3,4,2):
    ax.plot([0,x],[0,y],c=C[0],alpha=.17,lw=.8);glow(ax,x,y,C[1] if x or y else C[2],35)
    if x or y: ax.arrow(x,y,x*.17,y*.17,color=C[0],alpha=.8,head_width=.13,length_includes_head=True,width=.015)
store(fig,'expansion')
fig,ax=scene()
x=np.linspace(0,5,200);ax.plot(x-5.5,(np.exp(x)-1)/148*6-3,c=C[2],lw=3);ax.plot(x-5.5,x/5*1.2-3,c=C[0],lw=2.5);ax.plot([-5.5,-5.5],[-3,3.6],c='#8aa7c0');ax.plot([-5.5,.4],[-3,-3],c='#8aa7c0');ax.fill([2,3,6.5,3],[.5,1.3,1.0,0],c='#c0d7ea');ax.fill([1.8,3,3],[.5,1.3,0],c='#4b7899');ax.plot([-1,2],[.65,.65],c=C[0],lw=5,alpha=.6);store(fig,'rocket')
fig,ax=scene();glow(ax,-4,0,C[0],500);glow(ax,4,0,C[1],500);ax.plot([-4,-.3],[0,0],c=C[0],lw=3);ax.plot([4,.3],[0,0],c=C[1],lw=3)
for a in np.linspace(0,2*np.pi,24,endpoint=False):
 r=rng.uniform(1.2,3.8);ax.plot([0,r*np.cos(a)],[0,r*np.sin(a)],c=C[2],alpha=.45,lw=1.5)
glow(ax,0,0,C[2],450);store(fig,'energy')
