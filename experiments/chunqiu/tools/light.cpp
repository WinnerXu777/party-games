// g++ -O3 -march=native -fopenmp light.cpp -o light && ./light TRIS.bin LAMPS.txt OUTDIR [x0 y0 x1 y1] : light.bin and light.json. With four numbers only that part of the town is worked out
// (for a new street); light that comes from walls outside it is then taken as middling bright.
// The city is cut into cubes of 10 cm. From the middle of each 40 cm cell rays look around: how much sky, how much sunlit ground and wall, and each fire is asked for if it can be seen.
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <string>
#include <algorithm>
using namespace std; typedef unsigned char u8; struct V { float x, y, z; }; static V operator+(V a, V b) { return {a.x+b.x,a.y+b.y,a.z+b.z}; } static V operator-(V a, V b) { return {a.x-b.x,a.y-b.y,a.z-b.z}; } static V operator*(V a, float k) { return {a.x*k,a.y*k,a.z*k}; } static float dot(V a, V b) { return a.x*b.x+a.y*b.y+a.z*b.z; } static V cross(V a, V b) { return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x}; }
#ifndef CS_
#define CS_ .4f
#endif
#ifndef RAYS
#define RAYS 56
#endif
const float X0=-124,Y0=-74,Z0=-1.4,VS=.1,CS=CS_; const int NX=2496,NY=2080,NZ=168,CX=int(248/CS+.01),CY=int(208/CS+.01),CZ=int(16.8/CS+.01); vector<u8> vox((size_t)NX*NY*NZ), big((NX/8)*(NY/8)*(NZ/8)); static size_t at(int x,int y,int z){return ((size_t)z*NY+y)*NX+x;}
static u8 pack(V n) { int a=lroundf(n.x*1.49f),b=lroundf(n.y*1.49f),c=lroundf(n.z*1.49f); if(!a&&!b&&!c)c=1; return 1+(a+1)+3*(b+1)+9*(c+1); } static V unpack(u8 k) { k--; V n={float(k%3)-1,float(k/3%3)-1,float(k/9)-1}; float l=sqrtf(dot(n,n)); return l>0?n*(1/l):V{0,0,1}; }
// blocks of 8 x 8 x 8 cubes: which are full, kept close together so that looking is quick; and blocks of blocks
#include <cstdint>
const int BX=NX/8,BY=NY/8,BZ=NZ/8,HX=(BX+3)/4,HY=(BY+3)/4,HZ=(BZ+3)/4; struct Block { uint64_t row[8]; }; vector<int> where(BX*BY*BZ,-1); vector<Block> blocks; vector<u8> huge_(HX*HY*HZ);
static void gather() { for(int z=0;z<BZ;z++)for(int y=0;y<BY;y++)for(int x=0;x<BX;x++) if(big[(z*BY+y)*BX+x]) { Block b; memset(&b,0,sizeof b); for(int k=0;k<8;k++)for(int j=0;j<8;j++)for(int i=0;i<8;i++) if(vox[at(x*8+i,y*8+j,z*8+k)]) b.row[k]|=1ull<<(j*8+i); where[(z*BY+y)*BX+x]=blocks.size(); blocks.push_back(b); huge_[((z>>2)*HY+(y>>2))*HX+(x>>2)]=1; } }
// walks through the cubes; gives the way to the hit (or -1) and its direction
// (a ray that runs exactly along one of the three directions once crept forward in steps of .4 mm; it took most of the time of the whole work)
static float march(V o, V d, float far, u8* hit=nullptr) { const double px=(o.x-X0)/(double)VS,py=(o.y-Y0)/(double)VS,pz=(o.z-Z0)/(double)VS,dx=d.x,dy=d.y,dz=d.z; double t=0,T=far/VS; auto I=[](double a){return 1/(fabs(a)<1e-6?(a<0?-1e-6:1e-6):a);}; const double ix=I(dx),iy=I(dy),iz=I(dz);
  while(t<T){ double qx=px+dx*t,qy=py+dy*t,qz=pz+dz*t; if(qx<0||qy<0||qx>=NX||qy>=NY||qz>=NZ) return -1; if(qz<0){ if(hit)*hit=pack({0,0,1}); return t*VS; } int x=qx,y=qy,z=qz,s; int bx=x>>3,by=y>>3,bz=z>>3;
    if(!huge_[((bz>>2)*HY+(by>>2))*HX+(bx>>2)]) s=32; else { int w=where[(bz*BY+by)*BX+bx]; if(w<0) s=8; else { if(blocks[w].row[z&7]>>((y&7)*8+(x&7))&1){ if(hit)*hit=vox[at(x,y,z)]; return t*VS; } s=1; } }
    x&=-s;y&=-s;z&=-s; double tx=((dx>=0?x+s:x)-px)*ix,ty=((dy>=0?y+s:y)-py)*iy,tz=((dz>=0?z+s:z)-pz)*iz; t=max(t,min(tx,min(ty,tz)))+.004; } return -1; }
int main(int c, char** v) { FILE* f=fopen(v[1],"rb"); vector<float> t; { float b[10000]; size_t n; while((n=fread(b,4,10000,f))>0) t.insert(t.end(),b,b+n); fclose(f); } size_t nt=t.size()/10; srand(4);
  for(size_t i=0;i<nt;i++){ float*q=&t[i*10]; V a={q[0],q[1],q[2]},e={q[3]-q[0],q[4]-q[1],q[5]-q[2]},g={q[6]-q[0],q[7]-q[1],q[8]-q[2]},n=cross(e,g); float l=sqrtf(dot(n,n)); if(l<1e-9f)continue; n=n*(1/l); u8 k=pack(n); float m=max(sqrtf(dot(e,e)),max(sqrtf(dot(g,g)),sqrtf(dot(g-e,g-e)))); int s=max(1,(int)ceilf(m/.055f)); bool leaf=q[9]==2; if(leaf)s=max(1,s/2); for(int u=0;u<=s;u++)for(int w=0;w<=s-u;w++){ if(leaf&&rand()%100>22)continue; V p=a+e*(float(u)/s)+g*(float(w)/s); int x=floorf((p.x-X0)/VS),y=floorf((p.y-Y0)/VS),z=floorf((p.z-Z0)/VS); if(x<0||y<0||z<0||x>=NX||y>=NY||z>=NZ)continue; vox[at(x,y,z)]=k; big[((z>>3)*(NY/8)+(y>>3))*(NX/8)+(x>>3)]=1; } }
  gather(); printf("cut %zu, %zu blocks\n",nt,blocks.size()); fflush(stdout); vector<V> R; const int N=RAYS; for(int i=0;i<N;i++){ float z=1-2*(i+.5f)/N,r=sqrtf(1-z*z),a=i*2.399963f; R.push_back({cosf(a)*r,sinf(a)*r,z}); }
  auto sun=[](float az,float up){ az*=6.2831853f; up*=.01745329f; return V{sinf(az)*cosf(up),cosf(az)*cosf(up),sinf(up)}; }; V S[3]={sun(.20,39),sun(.10,16),sun(.88,14.5)};
  size_t M=(size_t)CX*CY*CZ; vector<float> A(M*4),B(M*3),F(M*4); vector<u8> ok(M); auto id=[](int x,int y,int z){return ((size_t)z*CY+y)*CX+x;}; auto mid=[](int x,int y,int z){return V{X0+(x+.5f)*CS,Y0+(y+.5f)*CS,Z0+(z+.5f)*CS};}; auto cell=[&](V p,size_t&i){ int x=floorf((p.x-X0)/CS),y=floorf((p.y-Y0)/CS),z=floorf((p.z-Z0)/CS); if(x<0||y<0||z<0||x>=CX||y>=CY||z>=CZ)return false; i=id(x,y,z); return true; };
  vector<V> pos(M); float reg[4]={-1e9,-1e9,1e9,1e9}; if(c>7)for(int i=0;i<4;i++)reg[i]=atof(v[4+i])+(i<2?-2.f:2.f); auto in_=[&](V p){ return p.x>reg[0]&&p.y>reg[1]&&p.x<reg[2]&&p.y<reg[3]; };
  // a place inside each cell that is not in a wall
  #pragma omp parallel for schedule(dynamic,1)
  for(int z=0;z<CZ;z++)for(int y=0;y<CY;y++)for(int x=0;x<CX;x++){ size_t i=id(x,y,z); V m=mid(x,y,z); if(!in_(m))continue; static const float o[9][3]={{0,0,0},{.1,.1,.1},{-.1,.1,.1},{.1,-.1,.1},{-.1,-.1,.1},{.1,.1,-.1},{-.1,.1,-.1},{.1,-.1,-.1},{-.1,-.1,-.1}}; for(auto&k:o){ V p={m.x+k[0],m.y+k[1],m.z+k[2]}; int a=(p.x-X0)/VS,b=(p.y-Y0)/VS,e=(p.z-Z0)/VS; if(!vox[at(a,b,e)]){ pos[i]=p; ok[i]=1; break; } } if(ok[i]){ // under the earth?
      int back=0; for(int j=0;j<10;j++){ u8 h; float l=march(pos[i],R[j*(N-1)/9],60,&h); if(l>=0&&dot(unpack(h),R[j*(N-1)/9])>.25f)back++; } if(back>=8)ok[i]=0; } }
  // the sky, straight; and fires
  vector<float> L; { FILE*g=fopen(v[2],"r"); float a; while(fscanf(g,"%f",&a)==1)L.push_back(a); fclose(g); }
  for(int pass=0;pass<2;pass++){ vector<float> A0=A,B0=B,F0=F; 
    #pragma omp parallel for schedule(dynamic,1)
    for(int z=0;z<CZ;z++)for(int y=0;y<CY;y++)for(int x=0;x<CX;x++){ size_t i=id(x,y,z); if(!ok[i])continue; float s0=0,b[3]={0,0,0},w0=0; V s1={0,0,0}; for(int j=0;j<N;j++){ u8 h; float l=march(pos[i],R[j],38,&h); float V_=0; if(l<0)V_=R[j].z>-.02f?1:.22f; else if(pass){ V n=unpack(h),p=pos[i]+R[j]*l; if(dot(n,R[j])>0)n=n*-1.f; V q=p+n*.25f; size_t k; bool far_=!in_(q); if(far_||(cell(q,k)&&(ok[k]||cell(p+n*.45f,k))&&ok[k])){ float E=far_?.45f:min(1.f,max(0.f,A0[k*4+3]+A0[k*4]*n.x+A0[k*4+1]*n.y+A0[k*4+2]*n.z)); V_=.42f*E; for(int m=0;m<3;m++){ float e=dot(n,S[m]); float d=0; if(pass==1){ if(e>0&&march(p+n*.16f,S[m],40)<0)d=e; } b[m]+=.42f*d; } if(!far_)w0+=.36f*F0[k*4+3]; } } s0+=V_; s1=s1+R[j]*V_; }
      float q=1.f/N; A[i*4]=s1.x*q*2;A[i*4+1]=s1.y*q*2;A[i*4+2]=s1.z*q*2;A[i*4+3]=s0*q; if(pass)for(int m=0;m<3;m++)B[i*3+m]=b[m]*q+0; if(pass==0){ V e={0,0,0}; float sum=0; for(size_t j=0;j<L.size();j+=4){ V o={L[j],L[j+1],L[j+2]+.12f}; V d=o-pos[i]; float r2=dot(d,d); if(r2>121)continue; float r=sqrtf(r2); d=d*(1/max(r,.01f)); int seen=0; for(int s=0;s<4;s++){ V p=pos[i]; V to=o+V{(s&1?.16f:-.16f),(s&2?.16f:-.16f),(s*.07f)}; V g=to-p; float gl=sqrtf(dot(g,g)); g=g*(1/max(gl,.01f)); if(march(p,g,max(0.f,gl-.45f))<0)seen++; } if(!seen)continue; float k=L[j+3]*3.2f*seen/4/(r2+.35f)*max(0.f,1-r2/121); sum+=k; e=e+d*k; } F[i*4]=e.x;F[i*4+1]=e.y;F[i*4+2]=e.z;F[i*4+3]=sum; } else { F[i*4+3]=F0[i*4+3]+w0*q*(pass==1?1.f:.5f); } }
    printf("round %d\n",pass); fflush(stdout); }
  // walls and earth take the light of their neighbours, so nothing dark leaks out
  for(int r=0;r<4;r++){ vector<u8> k=ok; 
    #pragma omp parallel for
    for(int z=0;z<CZ;z++)for(int y=0;y<CY;y++)for(int x=0;x<CX;x++){ size_t i=id(x,y,z); if(k[i])continue; float a[11]={0},w=0; for(int e=-1;e<2;e++)for(int d=-1;d<2;d++)for(int g=-1;g<2;g++){ int X=x+g,Y=y+d,Z=z+e; if(X<0||Y<0||Z<0||X>=CX||Y>=CY||Z>=CZ)continue; size_t j=id(X,Y,Z); if(!k[j])continue; float q=1.f/(abs(e)+abs(d)+abs(g)); w+=q; for(int m=0;m<4;m++){a[m]+=A[j*4+m]*q;a[4+m]+=F[j*4+m]*q;} for(int m=0;m<3;m++)a[8+m]+=B[j*3+m]*q; } if(w>0){ for(int m=0;m<4;m++){A[i*4+m]=a[m]/w;F[i*4+m]=a[4+m]/w;} for(int m=0;m<3;m++)B[i*3+m]=a[8+m]/w; ok[i]=2; } } }
  auto by=[](float a){return (u8)lroundf(min(1.f,max(0.f,a))*255);}; vector<u8> o(M*12); for(size_t i=0;i<M;i++){ for(int m=0;m<3;m++)o[i*4+m]=by(A[i*4+m]*.5f+.5f); o[i*4+3]=by(A[i*4+3]); for(int m=0;m<3;m++)o[M*4+i*4+m]=by(B[i*3+m]*2); o[M*4+i*4+3]=0; float s=F[i*4+3],q=s>1e-4f?.6f/s:0; for(int m=0;m<3;m++)o[M*8+i*4+m]=s>1e-3f?by(F[i*4+m]*q*.5f+.5f):128; o[M*8+i*4+3]=by(sqrtf(s/9)); }
  string d=v[3]; f=fopen((d+"/light.bin").c_str(),"wb"); fwrite(o.data(),1,o.size(),f); fclose(f); f=fopen((d+"/light.json").c_str(),"w"); fprintf(f,"{\"min\":[%g,%g,%g],\"n\":[%d,%d,%d],\"cell\":%g",X0,Y0,Z0,CX,CY,CZ,CS); if(c>7)fprintf(f,",\"part\":[%s,%s,%s,%s]",v[4],v[5],v[6],v[7]); fprintf(f,"}\n"); fclose(f); }
