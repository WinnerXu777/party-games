import numpy as np,glob,os
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
tot=0
for f in sorted(glob.glob("liveout/raw/*.npz")):
    d=np.load(f,allow_pickle=True); P,T,N=d["pos"].astype(float),d["tri"],d["nor"]; _,w=np.unique(P.round(5),axis=0,return_inverse=True); w=w.ravel(); W=w[T]; m=w.max()+1
    n,c=connected_components(coo_matrix((np.ones(len(T)*2),(np.r_[W[:,0],W[:,1]],np.r_[W[:,1],W[:,2]])),shape=(m,m)),directed=False); q=c[W[:,0]]
    g=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); g*=np.sign((g*N[T].sum(1)).sum(1))[:,None]; add=lambda x: np.bincount(q,x,n); ar=add(np.linalg.norm(g,axis=1))+1e-12; mid=P[T].mean(1); ce=np.stack([add(mid[:,i]) for i in range(3)],1)/np.maximum(add(np.ones(len(q))),1)[:,None]
    gap=np.linalg.norm(np.stack([add(g[:,i]) for i in range(3)],1),axis=1); vol=add(((mid-ce[q])*g).sum(1))/6; bad=(gap<.02*ar)&(vol<-1e-3*(ar/2)**1.5)
    if bad.any(): tot+=bad.sum(); print(os.path.basename(f)[:-4],bad.sum(),"of",n,"area",round(ar[bad].sum()/2,3), sorted({str(d["mats"][k]) for k in np.unique(d["mat"][bad[q]])}))
print(tot)
