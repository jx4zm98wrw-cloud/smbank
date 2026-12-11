import os
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt, numpy as np
def save(f,name): f.savefig(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','img',f'{name}.png'),dpi=200,bbox_inches='tight',pad_inches=0.05); plt.close(f)
def ax_(w,h):
    f,a=plt.subplots(figsize=(w,h)); a.set_aspect('equal'); a.axis('off'); return f,a
# circle
f,a=ax_(2.4,2.4); t=np.linspace(0,2*np.pi,300); a.plot(np.cos(t),np.sin(t),'k',lw=1.4)
pts={'O':(0,0),'A':(-1,0),'B':(1,0),'C':(np.cos(1.15),np.sin(1.15))}
a.plot([-1,1],[0,0],'k',lw=1.2); a.plot([0,pts['C'][0]],[0,pts['C'][1]],'k',lw=1.2)
for k,(x,y) in pts.items():
    a.plot(x,y,'ko',ms=3.5); off={'O':(0.02,-0.16),'A':(-0.16,-0.04),'B':(0.06,-0.04),'C':(0.04,0.06)}[k]
    a.text(x+off[0],y+off[1],k,fontsize=13,family='serif')
save(f,'circle')
# triangle with cevian -> 3 triangles
f,a=ax_(3,2.2); A=(1.2,2);B=(0,0);C=(3,0);D=(1.9,0)
a.plot([A[0],B[0],C[0],A[0]],[A[1],B[1],C[1],A[1]],'k',lw=1.4); a.plot([A[0],D[0]],[A[1],D[1]],'k',lw=1.4)
save(f,'tri3')
# points
f,a=ax_(3.6,1.4)
P={'A':(0,0),'B':(1.6,0),'C':(3.2,0),'D':(1.9,0.9)}
for k,(x,y) in P.items(): a.plot(x,y,'ko',ms=4); a.text(x-0.05,y-0.32 if y==0 else y+0.12,k,fontsize=13,family='serif')
a.set_xlim(-0.3,3.5); a.set_ylim(-0.5,1.2)
save(f,'points')
# angles
f,axs=plt.subplots(1,4,figsize=(7,1.9))
specs=[(0,90),(10,55),(30,120),(0,130)]
for i,(a0,da) in enumerate(specs):
    a=axs[i]; a.set_aspect('equal'); a.axis('off')
    for ang in (a0,a0+da):
        r=np.radians(ang); a.plot([0,np.cos(r)],[0,np.sin(r)],'k',lw=1.4)
    a.plot(0,0,'ko',ms=3)
    a.set_xlim(-1.1,1.1); a.set_ylim(-0.45,1.1)
    a.text(0,-0.4,f'Góc {i+1}',ha='center',fontsize=12,family='serif')
save(f,'angles')
# rectangle with 2 lines
f,a=ax_(3.2,1.4); a.plot([0,3,3,0,0],[0,0,1.2,1.2,0],'k',lw=1.4)
for x in (1,2): a.plot([x,x],[0,1.2],'k',lw=1.4)
save(f,'rect3')
