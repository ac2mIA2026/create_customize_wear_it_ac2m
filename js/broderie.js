/*
  Rendu réaliste de broderie, calculé pixel par pixel à partir du visuel du client.
  - Points de satin : les fils traversent les traits fins (comme sur un logo brodé).
  - Remplissage « tatami » : rangées de points allongés et décalés pour les grandes surfaces.
  - Fibres du fil, relief bombé, reflets satinés du polyester, bords irréguliers et ombre portée.
  Usage : AC2M_Broderie.render(imageData, { wmm, puff }) -> { canvas, pad, W0, H0, scale }
*/
(function(){
"use strict";

function boxBlur(src,w,h,r){
  if(r<1)return src.slice();
  const tmp=new Float32Array(w*h), out=new Float32Array(w*h), d=2*r+1;
  for(let y=0;y<h;y++){
    const o=y*w; let acc=0;
    for(let x=-r;x<=r;x++) acc+=src[o+Math.min(w-1,Math.max(0,x))];
    for(let x=0;x<w;x++){ tmp[o+x]=acc/d; acc+=src[o+Math.min(w-1,x+r+1)]-src[o+Math.max(0,x-r)]; }
  }
  for(let x=0;x<w;x++){
    let acc=0;
    for(let y=-r;y<=r;y++) acc+=tmp[Math.min(h-1,Math.max(0,y))*w+x];
    for(let y=0;y<h;y++){ out[y*w+x]=acc/d; acc+=tmp[Math.min(h-1,y+r+1)*w+x]-tmp[Math.max(0,y-r)*w+x]; }
  }
  return out;
}
function blur(src,w,h,r){const q=Math.max(1,Math.round(r*.58));return boxBlur(boxBlur(boxBlur(src,w,h,q),w,h,q),w,h,q)}

// distance au bord, en pixels (chanfrein)
function distance(mask,w,h){
  const D=new Float32Array(w*h), a=1, b=1.4142;
  for(let i=0;i<w*h;i++) D[i]=mask[i]?1e9:0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!D[i])continue;let v=D[i];
    v=Math.min(v,x>0?D[i-1]+a:a);
    if(y>0){v=Math.min(v,D[i-w]+a);if(x>0)v=Math.min(v,D[i-w-1]+b);if(x<w-1)v=Math.min(v,D[i-w+1]+b)}else v=Math.min(v,a);
    D[i]=v}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;if(!D[i])continue;let v=D[i];
    v=Math.min(v,x<w-1?D[i+1]+a:a);
    if(y<h-1){v=Math.min(v,D[i+w]+a);if(x<w-1)v=Math.min(v,D[i+w+1]+b);if(x>0)v=Math.min(v,D[i+w-1]+b)}else v=Math.min(v,a);
    D[i]=v}
  return D;
}
// maximum glissant (van Herk / Gil-Werman), séparable
function maxFilter1D(src,dst,n,stride,off,r){
  const k=2*r+1, L=n+2*r, g=new Float32Array(L), hh=new Float32Array(L);
  const get=i=>{i-=r;return i<0||i>=n?0:src[off+i*stride]};
  for(let s=0;s<L;s+=k){const e=Math.min(s+k,L);
    let m=-1;for(let i=s;i<e;i++){m=Math.max(m,get(i));g[i]=m}
    m=-1;for(let i=e-1;i>=s;i--){m=Math.max(m,get(i));hh[i]=m}}
  for(let i=0;i<n;i++) dst[off+i*stride]=Math.max(hh[i],g[i+2*r]);
}
function maxFilter(src,w,h,r){
  const t=new Float32Array(w*h), o=new Float32Array(w*h);
  for(let y=0;y<h;y++) maxFilter1D(src,t,w,1,y*w,r);
  for(let x=0;x<w;x++) maxFilter1D(t,o,h,w,x,r);
  return o;
}
function hash(x,y){let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}

function render(src,opt){
  opt=opt||{};
  const cw=src.width, ch=src.height;
  const k=Math.min(2.6,Math.max(1,(opt.res||1500)/cw));
  const W0=Math.round(cw*k), H0=Math.round(ch*k);
  const wmm=opt.wmm||120, pxmm=W0/wmm, mm=v=>v*pxmm;
  const puff=opt.puff||1;
  // épaisseur d'un fil : réaliste, avec un minimum pour rester visible à l'écran
  const tw=Math.max(2.6,mm(.4));
  const pad=Math.ceil(mm(1.2))+8, W=W0+2*pad, H=H0+2*pad, N=W*H;

  const sc=document.createElement('canvas');sc.width=cw;sc.height=ch;sc.getContext('2d').putImageData(src,0,0);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});
  cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(sc,pad,pad,W0,H0);
  const P=cx.getImageData(0,0,W,H).data;

  const A=new Float32Array(N), mask=new Uint8Array(N);
  for(let i=0;i<N;i++){A[i]=P[i*4+3]/255;mask[i]=A[i]>.5?1:0}

  let D=distance(mask,W,H);
  if(opt.ring){ // broderie contour : on ne garde qu'une bande le long du bord
    const rw=Math.max(3,mm(opt.ring));
    for(let i=0;i<N;i++){ if(mask[i]&&D[i]>rw){mask[i]=0;A[i]=0} else if(mask[i]&&D[i]>rw-1){A[i]*=rw-D[i]+0} }
    D=distance(mask,W,H);
  }
  const Ds=blur(D,W,H,2);
  // champ d'orientation des fils
  const C2=new Float32Array(N),S2=new Float32Array(N);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!mask[i])continue;
    const gx=(Ds[i+1]-Ds[i-1])*.5, gy=(Ds[i+W]-Ds[i-W])*.5;C2[i]=gx*gx-gy*gy;S2[i]=2*gx*gy}
  const C2b=blur(C2,W,H,Math.max(3,mm(.7))), S2b=blur(S2,W,H,Math.max(3,mm(.7)));
  const thr=mm(opt.satinMax||3.4);
  const Mx=maxFilter(D,W,H,Math.ceil(thr)+2);
  const fillAng=-.13, fcos=Math.cos(fillAng), fsin=Math.sin(fillAng);
  const DX=new Float32Array(N), DY=new Float32Array(N), FILL=new Uint8Array(N), ROW=new Int32Array(N), FU=new Float32Array(N);
  const rowH=Math.max(3,mm(.55)), stitch=mm(2.8);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!mask[i])continue;
    if(Mx[i]>thr){
      FILL[i]=1; DX[i]=fcos; DY[i]=fsin;
      // rangée de points, avec une couture légèrement irrégulière
      const yr=-x*fsin+y*fcos+Math.sin(x/stitch*2.1)*rowH*.18;
      const r=Math.floor(yr/rowH), xr=(x*fcos+y*fsin)*(.85+.3*hash(r,3))+hash(r,1)*stitch, sg=Math.floor(xr/stitch);
      ROW[i]=r*8192+sg+1; FU[i]=xr/stitch-sg;
    } else {
      const th=Math.atan2(S2b[i],C2b[i])/2; DX[i]=Math.cos(th); DY[i]=Math.sin(th); ROW[i]=-1;
    }
  }
  // bruit de base : petites cellules nettes, une par brin de fil
  const NZ=new Float32Array(N);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!mask[i])continue;
    const cell=FILL[i]?Math.max(1.5,tw*.42):Math.max(1.8,tw*.62);
    const fx=x/cell, fy=y/cell, xi=Math.floor(fx), yi=Math.floor(fy), u=fx-xi, v=fy-yi;
    const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);
    NZ[i]=(a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)*.85+hash(x,y*3+7)*.15}
  // convolution le long des fils (LIC) : donne l'aspect fibreux
  const F=new Float32Array(N);
  const lenSatin=Math.round(mm(1.1)), lenFill=Math.round(stitch*.55);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!mask[i])continue;
    const L=FILL[i]?lenFill:lenSatin, row=ROW[i];
    let sum=NZ[i], wsum=1;
    for(let dir=-1;dir<=1;dir+=2){
      let px=x+.5, py=y+.5, vx=DX[i]*dir, vy=DY[i]*dir;
      for(let s=1;s<=L;s++){
        px+=vx; py+=vy; const qx=px|0, qy=py|0;
        if(qx<0||qy<0||qx>=W||qy>=H) break;
        const j=qy*W+qx; if(!mask[j]||ROW[j]!==row) break;
        let nx=DX[j], ny=DY[j]; if(nx*vx+ny*vy<0){nx=-nx;ny=-ny} vx=nx; vy=ny;
        const wgt=1-s/(L+1); sum+=NZ[j]*wgt; wsum+=wgt;
      }
    }
    F[i]=sum/wsum;
  }
  // torsion du fil : petits reflets en biais le long de chaque brin
  const pitch=Math.max(2.4,mm(.4));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!mask[i])continue;
    if(FILL[i]){
      const yr=-x*fsin+y*fcos+Math.sin(x/stitch*2.1)*rowH*.18, fv=yr/rowH-Math.floor(yr/rowH), xr=x*fcos+y*fsin;
      const t=.5+.5*Math.cos(2*Math.PI*(xr+fv*rowH*1.9)/pitch);
      F[i]=F[i]*.25+Math.pow(t,1.4)*.3+.24;
    } else F[i]+=.03*Math.sin(2*Math.PI*(x*DX[i]+y*DY[i])/(tw*1.7)+F[i]*14)}
  // contraste des fibres
  let mean=0,cnt=0; for(let i=0;i<N;i++) if(mask[i]){mean+=F[i];cnt++} mean/=cnt||1;
  let vr=0; for(let i=0;i<N;i++) if(mask[i]) vr+=(F[i]-mean)**2; const sd=Math.sqrt(vr/(cnt||1))||1;
  for(let i=0;i<N;i++) if(mask[i]) F[i]=Math.max(0,Math.min(1,.5+(F[i]-mean)/sd*.2));

  // hauteur : bombé + fibres + creux entre les rangées
  const RAO=new Float32Array(N).fill(1), Hgt=new Float32Array(N), edgeW=mm(1.05)*(.8+.4*puff), dome=mm(.95)*puff, fib=mm(.09);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!mask[i])continue;
    let h=dome*Math.sin(Math.min(1,D[i]/edgeW)*Math.PI/2)+fib*F[i];
    if(FILL[i]){const yr=-x*fsin+y*fcos+Math.sin(x/stitch*2.1)*rowH*.18, fv=yr/rowH-Math.floor(yr/rowH);
      const cyl=Math.sqrt(Math.max(0,1-(2*fv-1)**2));
      h+=fib*1.3*cyl-fib*1.1*Math.exp(-Math.pow(Math.min(fv,1-fv)/.14,2));
      RAO[i]=.6+.4*Math.pow(cyl,.7);
      const fu=FU[i]; h-=fib*.8*Math.exp(-Math.pow(Math.min(fu,1-fu)*stitch/Math.max(1,mm(.12)),2))}
    Hgt[i]=h}
  const Hb=blur(Hgt,W,H,1);

  // bords irréguliers : extrémités des fils
  for(let i=0;i<N;i++){ if(A[i]>0&&D[i]<2.5){ const n=hash(i,91), j=(F[i]||.5)*.7+n*.3; A[i]*=Math.min(1,Math.max(0,(D[i]+ (j-.55)*2.2)/1.4)) } }

  let Lx=-.34,Ly=-.62,Lz=.71; {const n=Math.hypot(Lx,Ly,Lz);Lx/=n;Ly/=n;Lz/=n}
  let Hx=Lx,Hy=Ly,Hz=Lz+1; {const n=Math.hypot(Hx,Hy,Hz);Hx/=n;Hy/=n;Hz/=n}
  const out=cx.createImageData(W,H), O=out.data;
  const sh=blur(A,W,H,Math.max(2,mm(.4)));
  const sdx=Math.round(mm(.1)), sdy=Math.round(mm(.28));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;
    const sx=x-sdx, sy=y-sdy, s=(sx>=0&&sy>=0&&sx<W&&sy<H)?sh[sy*W+sx]:0, sa=Math.min(1,s*.7);
    const a=A[i]; let r=0,g=0,b=0;
    if(a>0){
      const gx=(x>0&&x<W-1)?(Hb[i+1]-Hb[i-1])*.5:0, gy=(y>0&&y<H-1)?(Hb[i+W]-Hb[i-W])*.5:0;
      let nx=-gx,ny=-gy,nz=1;{const n=Math.hypot(nx,ny,nz);nx/=n;ny/=n;nz/=n}
      const dif=Math.max(0,nx*Lx+ny*Ly+nz*Lz);
      let tx=DX[i],ty=DY[i],tz=0; const tn=tx*nx+ty*ny; tx-=tn*nx;ty-=tn*ny;tz-=tn*nz;{const n=Math.hypot(tx,ty,tz)||1;tx/=n;ty/=n;tz/=n}
      const th=tx*Hx+ty*Hy+tz*Hz, st=Math.sqrt(Math.max(0,1-th*th));
      const f=F[i];
      const spec=(Math.pow(st,9)*.16+Math.pow(st,70)*.12)*(.4+1.2*f);
      const shade=(.31+.86*dif)*(.74+.4*f)*RAO[i];
      const R=P[i*4],G=P[i*4+1],B=P[i*4+2];
      r=R*shade+spec*(150+R*.4); g=G*shade+spec*(150+G*.4); b=B*shade+spec*(150+B*.4);
    }
    const oa=a+sa*(1-a);
    if(oa>0){const t=a/oa;O[i*4]=Math.min(255,r*t);O[i*4+1]=Math.min(255,g*t);O[i*4+2]=Math.min(255,b*t)}
    O[i*4+3]=Math.round(oa*255);
  }
  cx.putImageData(out,0,0);
  return {canvas:cv,pad:pad/k,W0,H0,scale:k};
}
window.AC2M_Broderie={render};
})();
