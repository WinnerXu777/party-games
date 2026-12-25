"""Which mix of the ICT identity shapes comes nearest to a face of the MakeHuman base. Writes fit.npz (kept in the repo).   python fit.py"""
import os
import numpy as np
from scipy.spatial import cKDTree
from human import Human,both,macro; from who import *
d=np.load(os.environ.get('ICT_CACHE','/home/user/w/ict.npz')); v=d['v'].astype(float); names=list(d['names']); g=d['g']; f=d['f']; idn=[i for i,n in enumerate(names) if n.startswith('identity')]; D=d['d'][idn].astype(float)
to=lambda p: np.stack([p[...,0],-p[...,2],p[...,1]],-1)*.01        # cm, y up -> m, z up, face to -y
V=to(v); B=to(D)
print('eyes',V[21451:23020].mean(0),V[23021:24590].mean(0))
def fit(shape,lam=.6,it=25):
    h=Human(shape); t=h.v[h.verts('body')]; e=(h.head('eye.L')+h.head('eye.R'))/2; t=t-e; el=h.head('eye.L')-e
    k=(t[:,2]>-.115)&(t[:,1]<.02)&(np.abs(t[:,0])<.075); t=t[k]
    nf=9409; F=V[:nf]; use=np.arange(6706); ez=(V[21451:23020].mean(0)+V[23021:24590].mean(0))/2; 
    w=np.zeros(len(idn)); s=1.; T=-ez; tree=cKDTree(t)
    # source points: narrow face, not in the ears
    P0=V[use]-ez; keep=use[(np.abs(P0[:,0])<.068)&(P0[:,1]<.0)&(P0[:,2]>-.105)]
    A0=B[:,keep].transpose(1,2,0).reshape(-1,len(idn))
    for i in range(it):
        P=(V[keep]+np.einsum('k,kvj->vj',w,B[:,keep]))*s+T; dd,j=tree.query(P,k=3); q=t[j].mean(1); ok=dd[:,0]<.012
        # similarity (scale, shift) + coefs
        R=np.repeat(ok,3); X=(V[keep]).reshape(-1); M=np.concatenate([A0,X[:,None]*0],1)
        # shift, scale from P->q
        a=P[ok]; b=q[ok]; ca,cb=a.mean(0),b.mean(0); ss=((a-ca)*(b-cb)).sum()/((a-ca)**2).sum(); s*=ss; T=ss*(T-ca)+cb
        tgt=((q-T)/s-V[keep]).reshape(-1); A=A0[R]; y=tgt[R]; w=np.linalg.solve(A.T@A+lam*1e-6*len(y)/3*np.eye(len(idn)),A.T@y)
    print('scale',s,'rms mm',1000*np.sqrt((dd[ok]**2).mean()),'w',np.abs(w).max(),w.std()); return w
if __name__=='__main__':
    np.savez('fit.npz',player=fit(PLAYER),stand_in=fit(STAND_IN),young=fit(blend(macro("male","asian",.15,.25,-.3),macro("female","asian",.15,.25,-.3),.5)))
