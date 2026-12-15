(function(){
"use strict";
const DATA = window.AC2M_DATA;
const LOGO = "assets/logo-wearit.png"; // visuel d’exemple du configurateur
const CALAGE = new URLSearchParams(location.search).has("calage");
const S = 0.6; // px par mm (poitrine ~55 cm = 330 px)
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s,r=document)=>r.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- couleurs ---------- */
function rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function hex(a){return'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
function mix(a,b,t){const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))}
function shade(c,t){return t<0?mix(c,'#000000',-t):mix(c,'#ffffff',t)}
function lum(c){const[r,g,b]=rgb(c).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b}

/* ---------- vêtements ---------- */
const MIR = 'transform="matrix(-1 0 0 1 600 0)"';
const G = {
  longSleeve:"M152 176 C 124 184 106 214 99 262 L 80 548 C 94 556 112 559 128 558 L 150 318 C 152 290 153 262 152 240 Z",
  longCuff:"M80 548 C 94 556 112 559 128 558 L 126 604 C 110 606 92 603 77 596 Z",
  shortSleeve:"M152 176 C 128 184 108 204 94 236 L 76 300 C 96 312 116 318 132 320 L 150 262 Z",
  shortBand:"M76 300 C 96 312 116 318 132 320 L 129 333 C 112 331 92 325 71 313 Z",
  sweatBody:"M152 176 C 178 162 204 152 230 144 C 252 158 348 158 370 144 C 396 152 422 162 448 176 C 450 230 452 300 453 360 C 455 450 457 530 458 598 L 142 598 C 143 530 145 450 147 360 C 148 300 150 230 152 176 Z",
  sweatHem:"M142 598 L458 598 L456 648 C 352 654 248 654 144 648 Z",
  teeBody:"M152 176 C 178 162 204 152 232 144 C 252 158 348 158 368 144 C 396 152 422 162 448 176 C 450 240 450 300 451 360 C 453 450 455 540 456 628 C 352 636 248 636 144 628 C 145 540 147 450 149 360 C 150 300 150 240 152 176 Z"
};
function isLong(t){return t!=='tee'&&t!=='polo'}
function garment(p, view, color, opt={}){
  const t=p.type, long=isLong(t), c=color;
  const dk=shade(c,-.14), dk2=shade(c,-.28), lt=shade(c,.12);
  const seam=`stroke="${shade(c,-.34)}" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="3 2.6" fill="none"`;
  const body = long?G.sweatBody:G.teeBody;
  const sl = long?G.longSleeve:G.shortSleeve, cuff = long?G.longCuff:G.shortBand;
  let back='', front='', det='', clip='', cords='';
  // capuche (arrière-plan)
  if(t==='hoodie'){
    if(view==='front'){
      back+=`<path d="M222 152 C 200 100 220 46 300 36 C 380 46 400 100 378 152 Z" fill="${shade(c,-.07)}"/><path d="M222 152 C 200 100 220 46 300 36 C 380 46 400 100 378 152 Z" fill="url(#gBody)"/>`;
      clip+=`<path d="M222 152 C 200 100 220 46 300 36 C 380 46 400 100 378 152 Z"/>`;
    }
  }
  // manches
  front+=`<path d="${sl}" fill="${c}"/><path d="${sl}" fill="url(#gSleeve)"/>`;
  front+=`<g ${MIR}><path d="${sl}" fill="${c}"/><path d="${sl}" fill="url(#gSleeve)"/></g>`;
  front+=`<path d="${cuff}" fill="${dk}"/><path d="${cuff}" fill="url(#pRib)"/><g ${MIR}><path d="${cuff}" fill="${dk}"/><path d="${cuff}" fill="url(#pRib)"/></g>`;
  clip+=`<path d="${sl}"/><path d="${cuff}"/><g ${MIR}><path d="${sl}"/><path d="${cuff}"/></g>`;
  // corps
  front+=`<path d="${body}" fill="${c}"/>`;
  clip+=`<path d="${body}"/>`;
  if(long){front+=`<path d="${G.sweatHem}" fill="${dk}"/><path d="${G.sweatHem}" fill="url(#pRib)"/>`;clip+=`<path d="${G.sweatHem}"/>`}
  // plis doux
  det+=`<g filter="url(#fFold)" opacity=".5"><path d="M168 320 C 196 352 204 408 196 462" stroke="#000" stroke-opacity=".16" stroke-width="12" fill="none"/><path d="M432 320 C 404 352 396 408 404 462" stroke="#000" stroke-opacity=".16" stroke-width="12" fill="none"/><path d="M250 560 C 280 548 320 548 350 560" stroke="#fff" stroke-opacity=".12" stroke-width="10" fill="none"/></g>`;
  // coutures
  const arm = long?"M152 176 C 155 212 154 246 150 318":"M152 176 C 154 206 153 236 150 262";
  det+=`<path d="${arm}" ${seam}/><path d="${arm}" ${seam} ${MIR}/>`;
  det+=`<path d="M232 144 L152 176" ${seam}/><path d="M368 144 L448 176" ${seam}/>`;
  if(!long){det+=`<path d="M146 618 C 250 626 350 626 454 618" ${seam}/><path d="M146 622 C 250 630 350 630 454 622" ${seam}/>`}
  // encolures & détails
  if(view==='front'){
    if(t==='hoodie'){
      const rim="M300 202 C 282 192 260 172 250 148 C 244 104 266 70 300 66 C 334 70 356 104 350 148 C 340 172 318 192 300 202";
      det+=`<path d="${rim} Z" fill="${dk2}"/><path d="${rim} Z" fill="url(#gHoodIn)"/>`;
      det+=`<path d="${rim}" stroke="${c}" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="${rim}" stroke="url(#gBody)" stroke-width="13" fill="none" opacity=".6"/><path d="${rim}" ${seam} transform="translate(0 0)"/>`;
      det+=`<path d="M300 202 L300 214" stroke="${shade(c,-.25)}" stroke-width="1.4"/>`;
      const cord=shade(c,lum(c)<.08?.35:-.2);
      cords+=`<path d="M283 182 C 282 214 281 240 278 272" stroke="${cord}" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M317 182 C 318 214 319 240 322 272" stroke="${cord}" stroke-width="4.5" stroke-linecap="round" fill="none"/><rect x="274.5" y="268" width="7" height="14" rx="2" fill="${shade(cord,-.3)}" transform="rotate(4 278 275)"/><rect x="318.5" y="268" width="7" height="14" rx="2" fill="${shade(cord,-.3)}" transform="rotate(-4 322 275)"/>`;
      det+=`<path d="M196 440 C 250 434 350 434 404 440 C 414 482 426 532 438 576 L 162 576 C 174 532 186 482 196 440 Z" fill="${shade(c,-.03)}"/><path d="M196 440 C 250 434 350 434 404 440 C 414 482 426 532 438 576 L 162 576 C 174 532 186 482 196 440 Z" fill="url(#gBody)"/><path d="M196 440 C 250 434 350 434 404 440 C 414 482 426 532 438 576 L 162 576 C 174 532 186 482 196 440 Z" fill="url(#gVert)"/><path d="M196 440 C 250 434 350 434 404 440 C 414 482 426 532 438 576 L 162 576 C 174 532 186 482 196 440 Z" ${seam}/><path d="M196 440 C 188 482 176 530 162 576" stroke="${dk2}" stroke-opacity=".5" stroke-width="2.2" fill="none"/><path d="M404 440 C 412 482 424 530 438 576" stroke="${dk2}" stroke-opacity=".5" stroke-width="2.2" fill="none"/>`;
    } else if(t==='zip'){
      det+=`<path d="M232 142 C 250 128 350 128 368 142 L 366 172 C 346 184 254 184 234 172 Z" fill="${dk}"/><path d="M232 142 C 250 128 350 128 368 142 L 366 172 C 346 184 254 184 234 172 Z" fill="url(#pRib)"/>`;
      det+=`<path d="M300 132 L300 300" stroke="#7b7c76" stroke-width="3.2"/><path d="M300 132 L300 300" stroke="#b9bab3" stroke-width="1.2" stroke-dasharray="1.6 1.6"/><rect x="295.5" y="176" width="9" height="20" rx="3" fill="#8a8b85"/><path d="M296 150 L296 300 M304 150 L304 300" ${seam}/>`;
    } else if(t==='polo'){
      det+=`<path d="M288 186 L312 186 L312 292 L288 292 Z" fill="${shade(c,-.03)}"/><path d="M288 186 L288 292 L312 292 L312 186" ${seam}/><circle cx="300" cy="222" r="3.6" fill="${shade(c,-.2)}"/><circle cx="300" cy="262" r="3.6" fill="${shade(c,-.2)}"/>`;
      det+=`<path d="M232 140 C 256 128 344 128 368 140 L 382 164 C 352 176 322 186 304 198 L 296 198 C 278 186 248 176 218 164 Z" fill="${lt}"/><path d="M232 140 C 256 128 344 128 368 140 L 382 164 C 352 176 322 186 304 198 L 296 198 C 278 186 248 176 218 164 Z" ${seam}/><path d="M300 150 L300 198" stroke="${dk}" stroke-width="1.4"/>`;
    } else {
      const w = long?16:10;
      det+=`<path d="M232 144 C 250 196 350 196 368 144 C 346 136 254 136 232 144 Z" fill="${dk2}"/>`;
      det+=`<path d="M232 144 C 250 196 350 196 368 144" stroke="${dk}" stroke-width="${w}" fill="none"/><path d="M232 144 C 250 196 350 196 368 144" stroke="url(#pRib)" stroke-width="${w}" fill="none"/>`;
      if(t==='capri') det+=`<path d="M290 190 L310 190 L300 210 Z" fill="none" stroke="${shade(c,-.3)}" stroke-width="1.6"/>`;
    }
  } else {
    if(t==='hoodie'){
      det+=`<path d="M226 150 C 204 98 226 44 300 36 C 374 44 396 98 374 150 C 350 176 250 176 226 150 Z" fill="${shade(c,-.03)}"/><path d="M226 150 C 204 98 226 44 300 36 C 374 44 396 98 374 150 C 350 176 250 176 226 150 Z" fill="url(#gVert)"/><path d="M300 38 C 303 90 303 130 300 172" ${seam}/><path d="M226 150 C 250 176 350 176 374 150" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>`;
      clip+=`<path d="M226 150 C 204 98 226 44 300 36 C 374 44 396 98 374 150 C 350 176 250 176 226 150 Z"/>`;
    } else if(t==='polo'){
      det+=`<path d="M232 140 C 256 128 344 128 368 140 L 372 158 C 346 150 254 150 228 158 Z" fill="${lt}"/><path d="M232 140 C 256 128 344 128 368 140 L 372 158 C 346 150 254 150 228 158 Z" ${seam}/>`;
    } else if(t==='zip'){
      det+=`<path d="M232 142 C 250 128 350 128 368 142 L 366 166 C 346 158 254 158 234 166 Z" fill="${dk}"/><path d="M232 142 C 250 128 350 128 368 142 L 366 166 C 346 158 254 158 234 166 Z" fill="url(#pRib)"/>`;
    } else {
      const w = long?14:9;
      det+=`<path d="M232 144 C 256 156 344 156 368 144" stroke="${dk}" stroke-width="${w}" fill="none"/><path d="M232 144 C 256 156 344 156 368 144" stroke="url(#pRib)" stroke-width="${w}" fill="none"/>`;
    }
  }
  const shading=`<path d="${body}" fill="url(#gBody)"/><path d="${body}" fill="url(#gVert)"/>`;
  return {back, front, shading, det, clip, cords};
}
function photoOf(p,ci){const code=p.colors[ci][0];return p.photos&&(p.photos[code]||p.photos.default)}
function cardVisual(p,ci){
  const alt=esc(p.model+', '+p.colors[ci][1]);
  const g=galOf(p,ci); if(g) return `<img class="photo" src="${g.card}" alt="${alt}" loading="lazy"><span class="inset"><img src="${g.inset}" alt="" loading="lazy"></span>`;
  const ph=photoOf(p,ci)||autoPhoto(p,ci); if(ph) return `<img class="photo" src="${esc(ph)}" alt="${alt}" loading="lazy">`;
  const mk=autoMock(p,ci,'front'); if(mk) return `<img class="photo mock" src="${esc(mk)}" alt="${alt}" loading="lazy">`;
  return garmentSVG(p,p.colors[ci][2]);
}
// Photos de maquette : champ "mockups" dans data.js, ou détection automatique
// des fichiers préparés avec outils/preparer-photo.html :
// assets/maquettes/<réf>-<code couleur>-face.webp (ou -dos, ou .png)
const MOCKS={};
function autoMock(p,ci,view){
  const base=`assets/maquettes/${p.sku.toLowerCase()}-${p.colors[ci][0]}-${view==='back'?'dos':'face'}`;
  if(base in MOCKS) return MOCKS[base];
  MOCKS[base]=null;
  const tryExt=list=>{if(!list.length)return;const url=base+'.'+list[0];const im=new Image();
    im.onload=()=>{MOCKS[base]=url;
      if(state.p===p&&$('#pv').classList.contains('open'))renderStage();
      // la carte de la collection affiche aussi la photo si elle montre ce coloris
      if(view!=='back'){
        if(p._photoCi==null){p._photoCi=ci;p._photoCiMock=true}
        const shot=document.querySelector(`[data-shot="${p.sku}"]`);
        // la carte montre la vraie photo : soit pour son coloris, soit en basculant sur le premier coloris photographié
        if(shot&&+shot.dataset.ci===ci&&!galOf(p,ci)&&!shot.querySelector('img.photo'))swapCard(shot,p,ci);
      }};
    im.onerror=()=>tryExt(list.slice(1));im.src=url};
  tryExt(['webp']);
  return null;
}
// Photos vitrine de la collection, détectées automatiquement :
// assets/photos/<réf>-<code couleur>.jpg (par exemple asw001-134.jpg)
const PHOTOS={};
function autoPhoto(p,ci){
  const url=`assets/photos/${p.sku.toLowerCase()}-${p.colors[ci][0]}.jpg`;
  if(url in PHOTOS) return PHOTOS[url];
  PHOTOS[url]=null;
  const im=new Image();
  im.onload=()=>{PHOTOS[url]=url;if(p._photoCi==null||p._photoCiMock)p._photoCi=ci,p._photoCiMock=false;const shot=document.querySelector(`[data-shot="${p.sku}"]`);if(shot&&+shot.dataset.ci===ci&&!galOf(p,ci))swapCard(shot,p,ci)};
  im.src=url;
  return null;
}
function mockupOf(p,ci,view){const code=p.colors[ci][0];const m=p.mockups&&(p.mockups[code]||p.mockups.default);return (m&&m[view])||autoMock(p,ci,view)}
function garmentSVG(p,color,view='front'){
  const g=garment(p,view,color);
  return `<svg viewBox="40 20 520 650" aria-hidden="true"><g>${g.back}${g.front}${g.shading}${g.det}</g></svg>`;
}

/* ---------- zones ---------- */
// zones calées sur la vraie photo du coloris affiché (photoZones dans data.js), sinon zones du dessin
let ZONES_BASE=false;
function zonesOf(p){
  if(!ZONES_BASE&&p.photoZones&&state.p===p){const code=p.colors[state.color][0];
    if(p.photoZones[code]&&(mockupOf(p,state.color,'front')||mockupOf(p,state.color,'back'))) return p.photoZones[code]}
  return p.zones||{};
}
function sleeveAxis(p,side){ // side 'md' (droite du porteur = gauche écran) | 'mg'
  const long=isLong(p.type), Z=zonesOf(p);
  let a=long?[148,214]:[146,196], b=long?[100,548]:[106,314];
  const ov=Z[side]; if(ov&&ov.a&&ov.b) return {a:ov.a,b:ov.b,len:Math.hypot(ov.b[0]-ov.a[0],ov.b[1]-ov.a[1]),cuffHalf:ov.cuffHalf};
  if(side==='mg'){const o=Z.md;if(o&&o.a&&o.b){a=o.a;b=o.b}a=[600-a[0],a[1]];b=[600-b[0],b[1]]}
  return {a,b,len:Math.hypot(b[0]-a[0],b[1]-a[1])};
}
const SLEEVE_SIDE={md:'md',mg:'mg',mbd:'md',mbg:'mg',pod:'md',pog:'mg'};
const BACK_PL=['dos','dd','dg','dbas','cap','nuq'];
function zoneGeom(p,pl,tech){
  const w=tech[3], h=tech[4];
  if(pl==='mbd'||pl==='mbg'||pl==='pod'||pl==='pog'){
    // bas de manche et poignet : à l'extrémité de la manche
    const ax=sleeveAxis(p,SLEEVE_SIDE[pl]), dx=ax.b[0]-ax.a[0], dy=ax.b[1]-ax.a[1], L=ax.len;
    const cuff=pl==='pod'||pl==='pog';
    const ch=ax.cuffHalf||26, hh=Math.min(h,Math.floor((cuff?ch*1.8:L*.5)/S)), along=cuff?L+ch:L-8-hh*S/2;
    return {cx:ax.a[0]+dx/L*along,cy:ax.a[1]+dy/L*along,rot:Math.atan2(-dx,dy)*180/Math.PI,wmm:w,hmm:hh,limited:hh<h,view:'front'};
  }
  if(pl==='ed'||pl==='eg'){
    // épaule : à cheval sur la couture d'épaule
    const r=pl==='ed', o=zonesOf(p)[pl], a=o&&o.a?o.a:(r?[232,144]:[368,144]), b=o&&o.b?o.b:(r?[152,176]:[448,176]);
    const ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI, rot=r?ang-180:ang;
    return {cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2+8,rot,wmm:w,hmm:h,limited:false,view:'front'};
  }
  if(pl==='md'||pl==='mg'){
    const ax=sleeveAxis(p,pl), maxmm=Math.floor((ax.len-34)/S);
    const hh=Math.min(h,maxmm), limited=hh<h;
    const dx=ax.b[0]-ax.a[0], dy=ax.b[1]-ax.a[1], L=ax.len;
    const along=16+hh*S/2;
    const cx=ax.a[0]+dx/L*along, cy=ax.a[1]+dy/L*along;
    const rot=Math.atan2(-dx,dy)*180/Math.PI;
    return {cx,cy,rot,wmm:w,hmm:hh,limited,view:'front'};
  }
  const long=isLong(p.type);
  const hoodie=p.type==='hoodie';
  const ov=zonesOf(p)[pl]||{};
  const view=BACK_PL.includes(pl)?'back':'front', hem=long?590:620;
  const top = ov.top!==undefined?ov.top:{pg:214,pd:214,face:hoodie?214:206,dos:hoodie?190:178,col:hoodie?206:190,dd:hoodie?190:178,dg:hoodie?190:178,cap:44,nuq:hoodie?168:150}[pl];
  const cx= ov.cx!==undefined?ov.cx:{pg:374,pd:226,face:300,dos:300,col:300,bas:300,dbas:300,dd:405,dg:195,cap:268,nuq:300}[pl];
  if(ov.bottom!==undefined){const hh=Math.min(h,Math.floor((ov.bottom-(ov.minTop||170))/S));return {cx,cy:ov.bottom-hh*S/2,rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  if(ov.top!==undefined){const hh=ov.maxH?Math.min(h,Math.floor(ov.maxH/S)):h;return {cx,cy:ov.top+hh*S/2,rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  // bas devant / bas du dos : posés au-dessus de l'ourlet
  if(pl==='bas'||pl==='dbas'){const hh=Math.min(h,Math.floor((hem-(hoodie?190:178))/S));return {cx,cy:hem-hh*S/2,rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  if(pl==='dd'||pl==='dg'){const hh=Math.min(h,Math.floor((hem-top)/S));return {cx,cy:top+hh*S/2,rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  if(pl==='nuq'){const hh=Math.min(h,Math.floor(60/S));return {cx,cy:top+hh*S/2,rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  if(pl==='cap'){const hh=Math.min(h,Math.floor(124/S));return {cx,cy:Math.max(top+hh*S/2,104),rot:0,wmm:w,hmm:hh,limited:hh<h,view}}
  let cy=top+h*S/2;
  if(pl==='pg'||pl==='pd') cy=Math.max(cy,top+36);
  // face des capuches : rester au-dessus de la poche
  if(pl==='face'&&hoodie){const bottom=432;if(cy+h*S/2>bottom)cy=Math.max(top+h*S/2-(cy+h*S/2-bottom),bottom-h*S/2)}
  return {cx,cy,rot:0,wmm:w,hmm:h,limited:false,view};
}

/* ---------- visuels (logo) ---------- */
let artSeq=0;
function loadArt(src,name,forceRemove){
  return new Promise((res,rej)=>{
    const im=new Image();
    im.onload=()=>{ try{
      const max=900; let w=im.naturalWidth||600, h=im.naturalHeight||600;
      const k=Math.min(1,max/Math.max(w,h)); w=Math.round(w*k); h=Math.round(h*k);
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
      const cx=cv.getContext('2d',{willReadFrequently:true}); cx.drawImage(im,0,0,w,h);
      const d=cx.getImageData(0,0,w,h); let alphaPx=0;
      for(let i=3;i<d.data.length;i+=4) if(d.data[i]<250) alphaPx++;
      const hasAlpha=alphaPx>d.data.length/4*0.01;
      const art={id:++artSeq,name,w,h,orig:d,hasAlpha,removeWhite:forceRemove!==undefined?forceRemove:!hasAlpha,cache:{}};
      buildArt(art); res(art);
    }catch(err){rej(err)} };
    im.onerror=()=>rej(new Error('image'));
    im.src=src;
  });
}
function buildArt(art){
  const {w,h}=art; const src=art.orig.data; const out=new ImageData(w,h); const o=out.data;
  for(let i=0;i<src.length;i+=4){
    let r=src[i],g=src[i+1],b=src[i+2],a=src[i+3];
    if(art.removeWhite){
      const mn=Math.min(r,g,b), mx=Math.max(r,g,b);
      if(mx-mn<28){ const t=(mn-205)/(245-205); if(t>0){ a=Math.round(a*Math.max(0,1-t)); } }
    }
    o[i]=r;o[i+1]=g;o[i+2]=b;o[i+3]=a;
  }
  // recadrage sur le contenu
  let x0=w,y0=h,x1=0,y1=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(o[(y*w+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(x1<x0){x0=0;y0=0;x1=w-1;y1=h-1}
  const cw=x1-x0+1, ch=y1-y0+1;
  const cv=document.createElement('canvas'); cv.width=cw; cv.height=ch;
  const c2=cv.getContext('2d'); const tmp=document.createElement('canvas'); tmp.width=w; tmp.height=h; tmp.getContext('2d').putImageData(out,0,0);
  c2.drawImage(tmp,x0,y0,cw,ch,0,0,cw,ch);
  art._rot=null; art.cw=cw; art.ch=ch; art.data=c2.getImageData(0,0,cw,ch); art.src=cv.toDataURL('image/png'); art.cache={};
  // couleur dominante
  let best=null; const cnt={};
  const dd=art.data.data; for(let i=0;i<dd.length;i+=16){ if(dd[i+3]<128)continue; const k=(dd[i]>>4)+','+(dd[i+1]>>4)+','+(dd[i+2]>>4); cnt[k]=(cnt[k]||0)+1; if(!best||cnt[k]>cnt[best])best=k }
  art.dominant = best? hex(best.split(',').map(v=>v*16+8)) : '#333333';
  // dégradé : beaucoup de teintes intermédiaires, aucune poignée de couleurs ne domine
  const tot=Object.values(cnt).reduce((s,v)=>s+v,0)||1, bins=Object.values(cnt).sort((a,b)=>b-a);
  const sig=bins.filter(v=>v/tot>.004).length, top4=bins.slice(0,4).reduce((s,v)=>s+v,0)/tot;
  art.gradient = sig>=14 && top4<.82;
}
function artVariant(art,kind,arg){
  const key=kind+':'+arg; if(art.cache[key])return art.cache[key];
  const {cw,ch}=art; const d=new ImageData(new Uint8ClampedArray(art.data.data),cw,ch); const p=d.data;
  if(kind==='mono'){const [r,g,b]=rgb(arg);for(let i=0;i<p.length;i+=4){p[i]=r;p[i+1]=g;p[i+2]=b}}
  if(kind==='post'){
    const k=arg; const pts=[];
    for(let i=0;i<p.length;i+=4*Math.max(1,Math.floor(p.length/4/12000))){ if(p[i+3]>100) pts.push([p[i],p[i+1],p[i+2]]) }
    if(pts.length){
      let cents=[]; for(let j=0;j<k;j++) cents.push(pts[Math.floor((j+.5)*pts.length/k)].slice());
      for(let it=0;it<8;it++){
        const acc=cents.map(()=>[0,0,0,0]);
        for(const q of pts){let bi=0,bd=1e9;for(let j=0;j<k;j++){const c=cents[j];const dd=(q[0]-c[0])**2+(q[1]-c[1])**2+(q[2]-c[2])**2;if(dd<bd){bd=dd;bi=j}}const a=acc[bi];a[0]+=q[0];a[1]+=q[1];a[2]+=q[2];a[3]++}
        cents=cents.map((c,j)=>acc[j][3]?[acc[j][0]/acc[j][3],acc[j][1]/acc[j][3],acc[j][2]/acc[j][3]]:c);
      }
      for(let i=0;i<p.length;i+=4){ if(!p[i+3])continue; let bi=0,bd=1e9; for(let j=0;j<k;j++){const c=cents[j];const dd=(p[i]-c[0])**2+(p[i+1]-c[1])**2+(p[i+2]-c[2])**2;if(dd<bd){bd=dd;bi=j}} p[i]=cents[bi][0];p[i+1]=cents[bi][1];p[i+2]=cents[bi][2]; p[i+3]=p[i+3]>110?255:0 }
    }
  }
  const cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; cv.getContext('2d').putImageData(d,0,0);
  return art.cache[key]=cv.toDataURL('image/png');
}

function rotArt(a){
  if(a._rot)return a._rot;
  const src=document.createElement('canvas');src.width=a.cw;src.height=a.ch;src.getContext('2d').putImageData(a.data,0,0);
  const cv=document.createElement('canvas');cv.width=a.ch;cv.height=a.cw;const c=cv.getContext('2d');
  c.translate(0,a.cw);c.rotate(-Math.PI/2);c.drawImage(src,0,0);
  const r={id:a.id+'r',name:a.name,cw:a.ch,ch:a.cw,data:c.getImageData(0,0,a.ch,a.cw),src:cv.toDataURL('image/png'),cache:{},dominant:a.dominant};
  return a._rot=r;
}
function artOf(m){return m.rot90?rotArt(m.art):m.art}
/* ---------- techniques ---------- */
const FAMS=[
  ['Impression',['print','dtg','dtg3d','hf']],
  ['Transfert',['transfer','flex','t3d','flock','glitter','holo']],
  ['Broderie',['emb','embq','emb3d','outline','patch','sequins']],
  ['Effets spéciaux',['emboss','embossT','strass','doming']]
];
const ESSENTIAL=['Impression textile','Transfert numérique','Broderie','Flex','Flocage velours'];
const DESC={
  flock:"Des fibres textiles floquées, posées à chaud : un toucher velours, mat et doux, en léger relief.",
  glitter:"Un film pailleté : des milliers de paillettes fines qui scintillent à la lumière.",
  holo:"Un film holographique : des reflets arc-en-ciel qui changent selon l’angle de vue.",
  print:"Encres déposées directement dans la fibre, en aplats nets. Idéal pour les grands visuels, jusqu’à 3 couleurs.",
  dtg:"Impression numérique directe sur le textile : toutes les couleurs, les dégradés et les photos passent.",
  dtg3d:"Impression directe avec un léger relief qui se sent au toucher.",
  hf:"Marquage thermo-soudé haute fréquence, rendu net avec un effet gaufré brillant.",
  transfer:"Visuel imprimé en quadrichromie puis thermocollé : couleurs vives, finition lisse et légèrement satinée.",
  flex:"Film vinyle découpé et thermocollé, une seule couleur, rendu mat satiné très net.",
  t3d:"Transfert en relief, jusqu’à 2 couleurs, pour un logo qui ressort du tissu.",
  emb:"Fils cousus point par point : rendu premium, en léger relief, jusqu’à 4 couleurs de fil.",
  embq:"Broderie en toutes couleurs, pour les logos riches en nuances.",
  emb3d:"Broderie posée sur une mousse : un relief marqué, très visible.",
  outline:"Seul le contour du motif est brodé, d’un seul fil. Discret et élégant.",
  patch:"Votre logo brodé sur un écusson, puis cousu sur le vêtement.",
  sequins:"Broderie de sequins, un effet brillant qui accroche la lumière.",
  emboss:"Motif embossé dans le tissu, pour un relief ton sur ton.",
  embossT:"Transfert couleur combiné à un embossage en relief.",
  strass:"Pierres thermocollées qui dessinent votre motif, jusqu’à 2 couleurs.",
  doming:"Visuel recouvert d’une résine bombée et brillante."
};
const INKS=[['#FFFFFF','Blanc'],['#222222','Noir'],['#E5097F','Magenta Wear IT'],['#68704B','Kaki ac2m'],['#C9B27C','Or clair']];
function colTxt(n){return n===0?'Toutes couleurs':(n===1?'1 couleur':`Jusqu’à ${n} couleurs`)}
function fmtTxt(f){return f==='XL'?'XL':(f==='Std'?'Standard':'')}
const PL_GROUPS=[['Devant',['pd','face','pg','col','bas']],['Dos',['dg','dos','dd','nuq','dbas','cap']],['Manches',['md','mg','ed','eg','mbd','mbg','pod','pog']]];
const PL_ORDER=PL_GROUPS.flatMap(g=>g[1]);
function placesFor(p){const long=isLong(p.type);if(p.placements)return PL_ORDER.filter(k=>p.placements[k]&&(k!=='cap'||p.type==='hoodie'));return PL_ORDER.filter(k=>{if(k==='nuq')return false;if(k==='cap')return p.type==='hoodie';if(['mbd','mbg','pod','pog'].includes(k))return long;return !!DATA.placements[k]})}

/* ---------- état ---------- */
const state={p:null,color:0,view:'front',pl:'face',showAll:false,marks:{},art:null,hoverTech:null,qty:{}};
let defaultArt=null;
function textArt(){ // visuel de secours si le logo ne peut pas être lu
  const cv=document.createElement('canvas');cv.width=600;cv.height=220;const c=cv.getContext('2d');
  c.fillStyle='#E5097F';c.font='800 120px Montserrat, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Wear IT',300,115);
  return loadArt(cv.toDataURL('image/png'),'Votre logo',false);
}
const artReady=loadArt(LOGO,'Logo Create Customize Wear IT',false).catch(err=>{console.warn('Logo par défaut illisible, visuel de secours utilisé.',err);return textArt()}).then(a=>{defaultArt=a;return a});

/* ---------- engagement matières ---------- */
const LEAF='<svg class="leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5C4.5 10.6 10.4 4.8 20 4c-.3 9.8-6.3 15.5-15.5 15.5z" fill="currentColor"/><path class="v" d="M4.5 19.5 14 10" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
function ecoInfo(p){let bio=0,rec=0;p.comp.split(',').forEach(s=>{const n=parseFloat(s)||0;if(/bio/i.test(s))bio+=n;else if(/recycl/i.test(s))rec+=n});return{bio,rec}}
function ecoLabel(p){const e=ecoInfo(p);return e.rec?'Bio et recyclé':(e.bio===100?'100 % coton bio':'Coton bio')}
function ecoBlock(p){
  const e=ecoInfo(p);
  const txt=e.rec
    ?`Cette pièce associe du coton issu de l’agriculture biologique, cultivé sans pesticides ni engrais de synthèse, et des fibres recyclées, qui valorisent une matière existante plutôt que d’en produire une nouvelle.`
    :`Cette pièce est taillée dans un coton issu de l’agriculture biologique, cultivé sans pesticides ni engrais de synthèse.`;
  const tags=[`${e.bio} % coton biologique`];
  if(e.rec)tags.push(`${e.rec} % fibres recyclées`);
  return `<div class="eco"><div class="ic">${LEAF}</div><div><b>Des matières choisies pour durer</b><p>${txt}</p><div class="tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div></div></div>`;
}
/* ---------- catalogue ---------- */
const TYPES=[['all','Tout'],['hoodie','Capuches'],['crew','Cols ronds'],['zip','Col zippé'],['tee','T-shirts'],['polo','Polo']];
const PREF=['Beige','Vert foncé','Marron clair','Bleu marine','Gris chiné','Taupe','Bleu pétrole','Vert armée','Blanc cassé','Terracotta','Gris clair','Bordeaux'];
function cardColor(p,i){const gc=galCi(p);if(gc>=0)return gc;for(let k=0;k<PREF.length;k++){const n=PREF[(k+i*3)%PREF.length];const j=p.colors.findIndex(c=>c[1]===n);if(j>=0)return j}return 0}
function typeOf(p){return p.type==='capri'?'crew':p.type}
function renderFilters(cur='all'){
  $('#filters').innerHTML=TYPES.map(([k,l])=>{const n=k==='all'?DATA.products.length:DATA.products.filter(p=>typeOf(p)===k).length;return `<button class="chip" type="button" data-k="${k}" aria-pressed="${k===cur}">${l}<span>${n}</span></button>`}).join('');
}
function renderGrid(cur='all'){
  const list=DATA.products.filter(p=>cur==='all'||typeOf(p)===cur);
  $('#grid').innerHTML=list.map((p,pi)=>{const ci=cardColor(p,DATA.products.indexOf(p));return `
    <article class="reveal" style="--d:${(pi%4)*.08}s">
      <button class="card" type="button" data-burst data-sku="${p.sku}" aria-label="${esc(p.model+', '+p.sub)}">
        <div class="shot" data-tilt data-shot="${p.sku}" data-ci="${ci}">${cardVisual(p,ci)}<span class="gsm">${p.gsm} g/m²</span><span class="eco-pill">${LEAF}${ecoLabel(p)}</span></div>
        <h3>${esc(p.model)}</h3>
        <p class="sub">${esc(p.sub)}</p>
      </button>
      <div class="dots" role="group" aria-label="Coloris de ${esc(p.model)}">${p.colors.map((c,i)=>`<button class="dot" type="button" style="background:${c[2]}" title="${esc(c[1])}" aria-label="${esc(c[1])}" data-sku="${p.sku}" data-i="${i}"></button>`).join('')}</div>
    </article>`}).join('');
  observeReveal();
}
function renderGauge(){
  if(!$('#gauge'))return;
  const min=120,max=360, pos=g=>(g-min)/(max-min)*100;
  const clusters=[[140,180],[240,240],[300,300],[340,340]];
  let h='<div class="axis"></div>';
  for(let g=140;g<=340;g+=40){h+=`<div class="tick" style="left:${pos(g)}%">${g} g/m²</div>`}
  DATA.products.forEach(p=>{h+=`<span style="position:absolute;bottom:40px;left:${pos(p.gsm)}%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#F6F2F4"></span>`});
  clusters.forEach(([a,b])=>{
    const list=DATA.products.filter(p=>p.gsm>=a&&p.gsm<=b).sort((x,y)=>x.gsm-y.gsm);
    const c=list.reduce((s,p)=>s+p.gsm,0)/list.length;
    h+=`<div class="stack" style="left:${pos(c)}%">${list.map(p=>`<button type="button" data-sku="${p.sku}">${esc(p.model)}${a!==b?` <span style="opacity:.6;font-weight:500">${p.gsm}</span>`:''}</button>`).join('')}</div>`;
  });
  $('#gauge').innerHTML=h;
}
/* ---------- loupe du hero ---------- */
const FAB={
  jersey:{tag:'Jersey simple, maille fine et régulière',small:9,big:4},
  fleece:{tag:'Molleton gratté, envers brossé tout doux',small:9,big:4},
  terry:{tag:'Bouclette, petites boucles qui respirent',small:9,big:4}
};
function fabricPattern(kind,id,cell){
  const k='#D1087A', l=shade(k,.22), d=shade(k,-.3);
  if(kind==='jersey'){
    return `<pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><rect width="${cell}" height="${cell}" fill="${d}"/>
      <g transform="scale(${cell/12})"><ellipse cx="3.3" cy="6" rx="2.35" ry="5.3" transform="rotate(-24 3.3 6)" fill="url(#${id}g)"/><ellipse cx="8.7" cy="6" rx="2.35" ry="5.3" transform="rotate(24 8.7 6)" fill="url(#${id}g)"/></g></pattern>
      <linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".45" stop-color="${l}"/><stop offset="1" stop-color="${k}"/></linearGradient>`;
  }
  if(kind==='terry'){
    return `<pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><rect width="${cell}" height="${cell}" fill="${d}"/>
      <g transform="scale(${cell/12})" fill="none" stroke-linecap="round"><path d="M2 9 C 1 3 6 1.6 6.2 5.6 C 6.4 9 2.6 9.6 3.6 6" stroke="${l}" stroke-width="1.5"/><path d="M8 3.4 C 7 -1.6 12.4 -2 12.2 1.6 C 12 4.8 8.8 4.8 9.6 2.2" stroke="${k}" stroke-width="1.5"/><path d="M8.4 11 C 7.4 6.6 12.2 6 12 9.6" stroke="${shade(k,.1)}" stroke-width="1.4"/></g></pattern>`;
  }
  // molleton gratté : fibres croisées
  let fib=''; let seed=5; const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(let i=0;i<34;i++){const x=rnd()*12,y=rnd()*12,a=rnd()*Math.PI,L=2+rnd()*4;fib+=`<line x1="${(x).toFixed(2)}" y1="${y.toFixed(2)}" x2="${(x+Math.cos(a)*L).toFixed(2)}" y2="${(y+Math.sin(a)*L).toFixed(2)}" stroke="${rnd()>.5?l:shade(k,.32)}" stroke-opacity="${(.35+rnd()*.5).toFixed(2)}" stroke-width=".38" stroke-linecap="round"/>`}
  return `<pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><rect width="${cell}" height="${cell}" fill="${k}"/>
    <g transform="scale(${cell/12})"><ellipse cx="3.3" cy="6" rx="2.2" ry="5.1" transform="rotate(-24 3.3 6)" fill="${shade(k,.05)}" opacity=".55"/><ellipse cx="8.7" cy="6" rx="2.2" ry="5.1" transform="rotate(24 8.7 6)" fill="${shade(k,.05)}" opacity=".55"/>${fib}</g></pattern>`;
}
const loupe={fab:'jersey',x:380,y:290,tx:380,ty:290,active:false,raf:0,t0:performance.now()};
function renderLoupe(){
  const f=FAB[loupe.fab];
  $('#loupeSvg').innerHTML=`<defs>${fabricPattern(loupe.fab,'fs',f.small)}${fabricPattern(loupe.fab,'fb',f.small)}
    <clipPath id="lc"><circle id="lcc" cx="0" cy="0" r="115"/></clipPath>
    <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
    <rect width="600" height="612" fill="url(#fs)"/><rect width="600" height="612" fill="url(#vig)"/>
    <g clip-path="url(#lc)"><g id="lzoom"><rect x="-2000" y="-2000" width="5000" height="5000" fill="url(#fb)"/></g></g>`;
  $('#loupeTag').textContent=f.tag;
  placeLoupe();
}
function placeLoupe(){
  const card=$('#loupe'), r=card.getBoundingClientRect(); if(!r.width)return;
  // conversion px -> unités svg (slice)
  const sc=Math.max(r.width/600,r.height/612), ox=(r.width-600*sc)/2, oy=(r.height-612*sc)/2;
  const sx=(loupe.x-ox)/sc, sy=(loupe.y-oy)/sc, big=FAB[loupe.fab].big;
  const c=$('#lcc'); if(!c)return; c.setAttribute('cx',sx); c.setAttribute('cy',sy); c.setAttribute('r',115/sc);
  // le motif agrandi est dessiné à la bonne taille ; on l'ancre sur le point regardé
  $('#lzoom').setAttribute('transform',`translate(${sx-sx*big} ${sy-sy*big}) scale(${big})`);
  const ring=$('#loupeRing'); ring.style.left=loupe.x+'px'; ring.style.top=loupe.y+'px';
  const tag=$('#loupeTag'); tag.style.left=loupe.x+'px'; tag.style.top=(loupe.y+128)+'px';
}
function loupeLoop(now){
  if(!loupe.active && !reduce){ // flânerie douce quand personne ne pointe
    const card=$('#loupe'); const r=card.getBoundingClientRect(); const t=(now-loupe.t0)/1000;
    loupe.tx=r.width*(.55+.18*Math.sin(t*.45)); loupe.ty=r.height*(.42+.12*Math.sin(t*.7+1));
  }
  loupe.x+=(loupe.tx-loupe.x)*.14; loupe.y+=(loupe.ty-loupe.y)*.14;
  placeLoupe(); loupe.raf=requestAnimationFrame(loupeLoop);
}
function initLoupe(){
  const card=$('#loupe');
  renderLoupe();
  card.addEventListener('pointermove',e=>{if(e.target.closest('.fabric-tabs'))return;const r=card.getBoundingClientRect();loupe.active=true;loupe.tx=e.clientX-r.left;loupe.ty=e.clientY-r.top;$('#loupeHint').style.opacity=0});
  card.addEventListener('pointerleave',()=>{loupe.active=false});
  card.querySelectorAll('.fabric-tabs button').forEach(b=>b.addEventListener('click',()=>{
    card.querySelectorAll('.fabric-tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));loupe.fab=b.dataset.fab;renderLoupe();
  }));
  const r=card.getBoundingClientRect(); loupe.x=loupe.tx=r.width*.6; loupe.y=loupe.ty=r.height*.42;
  if(reduce){placeLoupe()} else loupe.raf=requestAnimationFrame(loupeLoop);
  window.addEventListener('resize',placeLoupe);
}
function threadIntro(){
  const p=$('#threadPath'); if(!p||reduce)return;
  const L=p.getTotalLength(); const mask=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.style.strokeDasharray='14 11';
  // révélation progressive par clip
  const svg=p.ownerSVGElement; const defs=document.createElementNS(svg.namespaceURI,'defs');
  defs.innerHTML=`<mask id="thm" maskUnits="userSpaceOnUse"><path d="${p.getAttribute('d')}" stroke="#fff" stroke-width="8" fill="none" stroke-dasharray="${L}" stroke-dashoffset="${L}" id="thmp"/></mask>`;
  svg.prepend(defs); p.setAttribute('mask','url(#thm)');
  const mp=$('#thmp'); const t0=performance.now();
  (function step(now){const k=Math.min(1,(now-t0)/1800);const e=1-Math.pow(1-k,3);mp.setAttribute('stroke-dashoffset',L*(1-e));if(k<1)requestAnimationFrame(step)})(t0);
}

/* ---------- vue produit ---------- */
/* ---------- cabine d'essayage : rideau plein écran à l'ouverture d'un produit ---------- */
let cabBusy=false;
function cabin(label,done){
  if(cabBusy){done();return} cabBusy=true;
  let c=document.getElementById('cabin');
  if(!c){c=document.createElement('div');c.id='cabin';c.className='cabin';c.setAttribute('aria-hidden','true');
    c.innerHTML='<div class="cab-rod"></div><div class="cab-cur l"><i></i></div><div class="cab-cur r"><i></i></div><div class="cab-glow"></div><div class="cab-tag"><img src="assets/logo-wearit.png" alt=""><span>Cabine d’essayage</span><b></b></div><div class="cab-floor"></div>';
    document.body.appendChild(c)}
  c.querySelector('.cab-tag b').textContent=label;
  c.className='cabin on'; void c.offsetWidth; c.classList.add('closing');
  setTimeout(()=>{const pv=$('#pv');pv.classList.add('instant');done();requestAnimationFrame(()=>requestAnimationFrame(()=>pv.classList.remove('instant')))},720);
  setTimeout(()=>{c.classList.add('opening')},1050);
  setTimeout(()=>{c.className='cabin';cabBusy=false},2350);
}

/* ---------- fiche produit (photos à gauche, infos à droite) puis atelier de personnalisation ---------- */
function setBackLabel(){const pv=$('#pv'),b=$('#pvBack');if(!b)return;const lbl=(!pv.classList.contains('fiche-mode')&&!state.direct)?'Fiche produit':'Collection';b.lastChild.textContent=lbl}
function renderFiche(){
  const p=state.p, ci=state.color, col=p.colors[ci], imgs=galImages(p,ci), box=$('#fiche'); if(!box)return;
  const media=(it,cls)=>it.svg?`<div class="f-svg ${cls||''}">${it.svg}</div>`:`<img class="${it.mock?'is-mock ':''}${cls||''}" src="${it.src}" alt="${esc(it.alt)}">`;
  box.innerHTML=`<div class="f-gal">
      <div class="f-main" id="fMain">${media(imgs[0],'on')}</div>
      <div class="f-thumbs" role="group" aria-label="Photos du produit">${imgs.map((it,i)=>`<button type="button" class="f-th${i?'':' on'}" data-fi="${i}" aria-label="Photo ${i+1}">${media(it)}</button>`).join('')}</div>
    </div>
    <div class="f-info">
      <p class="f-kick">${esc(p.sub)}</p>
      <h1 class="display f-title">${esc(p.model)}</h1>
      <p class="f-ref">Réf. ${p.sku} · ${p.gsm} g/m² · ${esc(p.comp)} · Tailles ${esc(p.sizes)}</p>
      <div class="f-colors"><div class="f-colh">Coloris <b>${esc(col[1])}</b></div>
        <div class="swatches">${p.colors.map((c,i)=>`<button type="button" class="sw f-sw" data-fci="${i}" style="background:${c[2]}" aria-pressed="${i===ci}" title="${esc(c[1])}" aria-label="${esc(c[1])}">${galOf(p,i)||MOCK_CI[p.sku]===String(c[0])?'<i class="ph" aria-hidden="true"></i>':''}</button>`).join('')}</div>
        <p class="f-note">Les coloris marqués d’un point ont de vraies photos. Les autres sont dessinés, teintes indicatives.</p></div>
      <button type="button" class="perso-cta" id="persoGo" data-burst>
        <span class="pc-k">Notre outil de personnalisation&nbsp;!</span>
        <span class="pc-t" aria-label="AC2MAKE">${[...'AC2MAKE'].map((ch,i)=>`<span class="pc-l${i>2?' mk':''}" style="--i:${i}" aria-hidden="true">${ch}</span>`).join('')}</span>
        <span class="pc-s">Placez votre logo, choisissez la technique et voyez le rendu en direct.</span>
        <span class="pc-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <svg class="pc-thread" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C 80 6 140 38 220 18 S 340 8 400 22"/></svg>
      </button>
      <p class="f-devis">Tarifs, quantités et délais sur devis. <button type="button" class="u-link" data-fdevis>Demander un devis pour ce modèle</button></p>
      ${p.feat&&p.feat.length?`<details class="more f-more"><summary>Caractéristiques</summary><ul>${p.feat.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>`:''}
    </div>`;
}
function ficheShow(i){
  const imgs=galImages(state.p,state.color), it=imgs[i]; if(!it)return;
  const m=$('#fMain'); const el=document.createElement('div'); el.innerHTML=it.svg?`<div class="f-svg">${it.svg}</div>`:`<img class="${it.mock?'is-mock':''}" src="${it.src}" alt="${esc(it.alt)}">`;
  const n=el.firstElementChild; m.appendChild(n); requestAnimationFrame(()=>{n.classList.add('on');m.querySelectorAll('.on').forEach(o=>{if(o!==n){o.classList.remove('on');setTimeout(()=>o.remove(),600)}})});
  document.querySelectorAll('.f-th').forEach(t=>t.classList.toggle('on',+t.dataset.fi===i));
}
/* ---------- visionneuse plein écran des photos produit ---------- */
const VW={i:0,imgs:[],el:null};
function vwMedia(it){return it.svg?`<div class="vw-svg">${it.svg}</div>`:`<img src="${it.src}" alt="${esc(it.alt)}" draggable="false">`}
function openViewer(i){
  VW.imgs=galImages(state.p,state.color); VW.i=i;
  let el=VW.el;
  if(!el){el=VW.el=document.createElement('div');el.className='vw';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Photos du produit');
    el.innerHTML=`<div class="vw-bg"></div><div class="vw-top"><span class="vw-name"></span><span class="vw-count"></span><button type="button" class="vw-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>
      <div class="vw-stage"></div>
      <button type="button" class="vw-nav prev" aria-label="Photo précédente"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button type="button" class="vw-nav next" aria-label="Photo suivante"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="vw-strip"></div>`;
    document.body.appendChild(el);
    el.addEventListener('click',e=>{
      if(e.target.closest('.vw-x')||e.target.classList.contains('vw-bg')||e.target.classList.contains('vw-stage')){closeViewer();return}
      if(e.target.closest('.prev')){vwGo(VW.i-1,-1);return} if(e.target.closest('.next')){vwGo(VW.i+1,1);return}
      const t=e.target.closest('.vw-t'); if(t){const n=+t.dataset.i;vwGo(n,n>VW.i?1:-1)}
    });
    document.addEventListener('keydown',e=>{if(!el.classList.contains('open'))return;if(e.key==='Escape'){e.stopImmediatePropagation();closeViewer()}else if(e.key==='ArrowRight')vwGo(VW.i+1,1);else if(e.key==='ArrowLeft')vwGo(VW.i-1,-1)},true);
    let sx=0,sy=0,dx=0,dy=0,drag=false;
    const st=el.querySelector('.vw-stage');
    st.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;dx=dy=0;st.setPointerCapture(e.pointerId)});
    st.addEventListener('pointermove',e=>{if(!drag)return;dx=e.clientX-sx;dy=e.clientY-sy;const cur=st.querySelector('.vw-item.on');if(cur){cur.style.transition='none';cur.style.transform=Math.abs(dy)>Math.abs(dx)&&dy>0?`translateY(${dy}px) scale(${1-Math.min(dy,300)/1500})`:`translateX(${dx}px)`;el.style.setProperty('--vwo',Math.abs(dy)>Math.abs(dx)&&dy>0?String(1-Math.min(dy,300)/400):'1')}});
    st.addEventListener('pointerup',()=>{if(!drag)return;drag=false;const cur=st.querySelector('.vw-item.on');if(cur){cur.style.transition='';cur.style.transform=''}el.style.setProperty('--vwo','1');
      if(Math.abs(dy)>Math.abs(dx)&&dy>110)closeViewer();else if(dx<-60)vwGo(VW.i+1,1);else if(dx>60)vwGo(VW.i-1,-1);else if(Math.abs(dx)<6&&Math.abs(dy)<6){/* simple clic sur la photo : rien */}});
  }
  el.querySelector('.vw-name').textContent=`${state.p.model} · ${state.p.colors[state.color][1]}`;
  el.querySelector('.vw-strip').innerHTML=VW.imgs.map((it,k)=>`<button type="button" class="vw-t" data-i="${k}" aria-label="Photo ${k+1}">${vwMedia(it)}</button>`).join('');
  const stg=el.querySelector('.vw-stage'); stg.innerHTML=`<div class="vw-item on">${vwMedia(VW.imgs[i])}</div>`;
  // zoom depuis la photo de la fiche
  const from=document.querySelector('#fMain .on'); const r=from&&from.getBoundingClientRect();
  el.classList.add('open'); document.documentElement.style.overflow='hidden';
  if(r&&!reduce){const it=stg.firstElementChild, rr=it.getBoundingClientRect();
    it.animate([{transform:`translate(${r.left+r.width/2-(rr.left+rr.width/2)}px,${r.top+r.height/2-(rr.top+rr.height/2)}px) scale(${Math.min(r.width/rr.width,r.height/rr.height)})`,opacity:.6},{transform:'none',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)'})}
  vwSync();
}
function vwSync(){const el=VW.el;el.querySelector('.vw-count').textContent=`${VW.i+1} / ${VW.imgs.length}`;el.querySelectorAll('.vw-t').forEach(t=>t.classList.toggle('on',+t.dataset.i===VW.i));const a=el.querySelector('.vw-t.on');a&&a.scrollIntoView({block:'nearest',inline:'center',behavior:reduce?'auto':'smooth'});el.classList.toggle('single',VW.imgs.length<2)}
function vwGo(n,dir){
  const L=VW.imgs.length; if(L<2)return; n=(n+L)%L; if(n===VW.i)return; VW.i=n;
  const stg=VW.el.querySelector('.vw-stage'), old=stg.querySelector('.vw-item.on'), it=document.createElement('div');
  it.className='vw-item'; it.innerHTML=vwMedia(VW.imgs[n]); it.style.setProperty('--dir',dir); stg.appendChild(it);
  if(old){old.style.setProperty('--dir',dir);old.classList.remove('on');old.classList.add('out');setTimeout(()=>old.remove(),700)}
  requestAnimationFrame(()=>requestAnimationFrame(()=>it.classList.add('on')));
  vwSync(); ficheShow(n);
}
function closeViewer(){const el=VW.el;if(!el)return;el.classList.add('closing');setTimeout(()=>{el.classList.remove('open','closing');document.documentElement.style.overflow=''},420)}

/* ---------- validation finale : réserve de faisabilité ---------- */
function feasible(next){
  let el=document.getElementById('feas');
  if(!el){el=document.createElement('div');el.id='feas';el.className='feas';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','feasT');
    el.innerHTML=`<div class="feas-bg"></div><div class="feas-box">
      <div class="feas-ic" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="5 4"/><path d="M15 25l6 6 12-14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <p class="feas-k">AC2MAKE</p>
      <h2 id="feasT" class="display">Votre création est prête&nbsp;!</h2>
      <p>Ce rendu est une simulation. Avant toute production, nos équipes ac2m vérifient la <b>faisabilité de votre marquage</b> : technique, couleurs, dimensions et emplacement.</p>
      <p>Vous recevez ensuite un <b>BAT</b> (bon à tirer) à valider. <b>Rien n’est lancé sans votre accord.</b></p>
      <div class="feas-act"><button type="button" class="btn solid" data-feas="ok" data-burst>J’ai compris, continuer</button><button type="button" class="btn" data-feas="no">Revenir à ma création</button></div>
    </div>`;
    document.body.appendChild(el);
    el.addEventListener('click',e=>{const b=e.target.closest('[data-feas]');if(!b&&!e.target.classList.contains('feas-bg'))return;const ok=b&&b.dataset.feas==='ok';el.classList.remove('open');const cb=el._next;el._next=null;if(ok&&cb)setTimeout(cb,260)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el.classList.contains('open')){e.stopImmediatePropagation();el.classList.remove('open')}},true);
  }
  el._next=next; el.classList.add('open'); setTimeout(()=>el.querySelector('[data-feas="ok"]').focus(),80);
}

function enterAtelier(){
  const pv=$('#pv'); pv.classList.remove('fiche-mode'); pv.classList.add('atelier-in');
  renderPanel(); renderStage(true); requestAnimationFrame(()=>focusCamera(true)); setBackLabel();
  setTimeout(()=>pv.classList.remove('atelier-in'),1100);
}
function backToFiche(){const pv=$('#pv');pv.classList.add('fiche-mode');renderFiche();setBackLabel();$('#pvBody').scrollTop=0}

function openProduct(sku,opts={}){
  if(!defaultArt){artReady.then(()=>openProduct(sku,opts));return}
  if(!opts._cab&&!reduce&&!$('#pv').classList.contains('open')){const pp=DATA.products.find(x=>x.sku===sku);if(pp){cabin(pp.model,()=>openProduct(sku,Object.assign({},opts,{_cab:true})));return}}
  const p=DATA.products.find(x=>x.sku===sku); if(!p)return;
  state.p=p; state.color=opts.color!=null?opts.color:(p._photoCi!=null?p._photoCi:0); state.marks={}; state.view='front'; state.pl='face'; state.qty={}; state.showAll=false;
  state.justApplied=null;
  const P0=(opts.pl&&placesFor(p).includes(opts.pl))?opts.pl:'face'; if(P0!=='face'){state.pl=P0;if(BACK_PL.includes(P0))state.view='back'}
  if(opts.tech){const list=techList(P0);const t=list.find(x=>x[0]===opts.tech&&x[2]!=='XL')||list.find(x=>x[0]===opts.tech);if(t){state.marks[P0]=newMark(P0,p);state.marks[P0].tech=t;state.justApplied=P0;if(!ESSENTIAL.includes(t[0]))state.showAll=true}}
  $('#pvCrumb').textContent=p.model;
  state.direct=!!(opts.tech||opts.atelier);
  const pv=$('#pv'); pv.classList.toggle('fiche-mode',!state.direct);
  renderPanel(); renderStage(true); if(state.direct)focusCamera(true); else renderFiche();
  setBackLabel();
  pv.classList.add('open'); document.body.style.overflow='hidden';
  if(location.hash!=='#produit-'+sku) history.pushState(null,'','#produit-'+sku);
  setTimeout(()=>pv.focus({preventScroll:true}),60);
}
function closeProduct(push=true){
  $('#pv').classList.remove('open'); document.body.style.overflow='';
  if(push&&location.hash.startsWith('#produit-')) history.pushState(null,'','#collection');
}
function techList(pl){const own=state.p&&state.p.placements;return ((own&&own[pl])||DATA.placements[pl]).techs}
function defaultTech(pl){const t=techList(pl);return t.find(x=>x[0]==='Broderie')||t.find(x=>x[0]==='Transfert numérique')||t[0]}
function newMark(pl,p){
  const tech=defaultTech(pl);
  const g=garmentColor(p||state.p);
  return {pl,tech,art:state.art||defaultArt,ox:0,oy:0,size:.72,rot90:!!SLEEVE_SIDE[pl],ink:lum(g)<.3?'#FFFFFF':'#E5097F'};
}
function garmentColor(p){p=p||state.p;return p.colors[state.color][2]}
function markKind(m){const f=m.tech[1],n=m.tech[5];
  // la broderie ne sait pas reproduire un dégradé : couleur dominante du logo
  if(['emb','embq','emb3d','patch'].includes(f)&&m.art&&m.art.gradient) return ['mono',m.inkPicked?m.ink:m.art.dominant];
  if(f==='holo') return ['mono','#C9CED6'];
  if(['flock','glitter'].includes(f)) return ['mono',m.ink];
  if(['flex','sequins','outline'].includes(f)) return ['mono',m.ink];
  if(n>0) return ['post',n];
  return ['full',0];
}
function artHref(m){const [k,a]=markKind(m); const A=artOf(m); return k==='full'?A.src:artVariant(A,k,a)}
function artBox(m,z){
  const zw=z.wmm*S, zh=z.hmm*S, a=artOf(m);
  const k=Math.min(zw/a.cw,zh/a.ch)*m.size; const w=a.cw*k, h=a.ch*k;
  const mx=(zw-w)/2, my=(zh-h)/2;
  m.ox=Math.max(-mx,Math.min(mx,m.ox)); m.oy=Math.max(-my,Math.min(my,m.oy));
  return {x:m.ox-w/2,y:m.oy-h/2,w,h,zw,zh,wmm:w/S,hmm:h/S};
}
/* ---------- broderie réaliste (js/broderie.js) ---------- */
const EMB_KINDS=['emb','embq','emb3d','outline','patch'];
function quantizeData(d,k){
  const out=new ImageData(new Uint8ClampedArray(d.data),d.width,d.height), p=out.data, pts=[];
  for(let i=0;i<p.length;i+=4*Math.max(1,Math.floor(p.length/4/12000))) if(p[i+3]>100) pts.push([p[i],p[i+1],p[i+2]]);
  if(!pts.length) return out;
  let cents=[]; for(let j=0;j<k;j++) cents.push(pts[Math.floor((j+.5)*pts.length/k)].slice());
  for(let it=0;it<8;it++){
    const acc=cents.map(()=>[0,0,0,0]);
    for(const q of pts){let bi=0,bd=1e9;for(let j=0;j<k;j++){const c=cents[j];const dd=(q[0]-c[0])**2+(q[1]-c[1])**2+(q[2]-c[2])**2;if(dd<bd){bd=dd;bi=j}}const a=acc[bi];a[0]+=q[0];a[1]+=q[1];a[2]+=q[2];a[3]++}
    cents=cents.map((c,j)=>acc[j][3]?[acc[j][0]/acc[j][3],acc[j][1]/acc[j][3],acc[j][2]/acc[j][3]]:c);
  }
  for(let i=0;i<p.length;i+=4){ if(!p[i+3])continue; let bi=0,bd=1e9; for(let j=0;j<k;j++){const c=cents[j];const dd=(p[i]-c[0])**2+(p[i+1]-c[1])**2+(p[i+2]-c[2])**2;if(dd<bd){bd=dd;bi=j}} p[i]=cents[bi][0];p[i+1]=cents[bi][1];p[i+2]=cents[bi][2] }
  return out;
}
function monoData(d,hexc){const out=new ImageData(new Uint8ClampedArray(d.data),d.width,d.height),p=out.data,[r,g,b]=rgb(hexc);for(let i=0;i<p.length;i+=4){p[i]=r;p[i+1]=g;p[i+2]=b}return out}
function rrectData(w,h,rx,color){
  const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);const x=c.getContext('2d');
  x.fillStyle=color;x.beginPath();x.roundRect?x.roundRect(0,0,c.width,c.height,rx):x.rect(0,0,c.width,c.height);x.fill();
  return x.getImageData(0,0,c.width,c.height);
}
const embJobs=[]; let embBusy=false;
function embQueue(job){embJobs.push(job);if(!embBusy)embNext()}
function embNext(){
  const job=embJobs.shift(); if(!job){embBusy=false;return} embBusy=true;
  setTimeout(()=>{
    try{
      const layers=job.make().map(L=>{const r=AC2M_Broderie.render(L.data,L.opt);return {r,L}});
      Promise.all(layers.map(({r})=>new Promise(res=>r.canvas.toBlob(b=>res(URL.createObjectURL(b)),'image/png')))).then(urls=>{
        job.store.done=layers.map(({r,L},i)=>({url:urls[i],pad:r.pad,iw:L.data.width,ih:L.data.height,rect:L.rect}));
        job.store.pending=false; job.onDone(); embNext();
      });
    }catch(err){console.warn('Broderie : rendu impossible',err);job.store.pending=false;job.store.failed=true;embNext()}
  },40);
}
// renvoie les calques brodés prêts, ou null pendant le calcul
function embLayers(m,b){
  if(!window.AC2M_Broderie) return null;
  const A=artOf(m), f=m.tech[1], n=m.tech[5], kk=markKind(m);
  const wb=Math.max(25,Math.min(300,Math.round(b.wmm/25)*25));
  const colorKey=kk[0]==='mono'?kk[1]:n;
  const g=garmentColor(), pc=lum(g)<.25?'#EEEFE7':'#3E4330';
  const key=`emb:${f}:${colorKey}:${wb}`+(f==='patch'?':'+pc:'');
  const st=A.cache[key]||(A.cache[key]={pending:false});
  if(st.done) return st.done;
  if(!st.pending&&!st.failed){
    st.pending=true;
    const puff=f==='emb3d'?2:(f==='patch'?1.1:1);
    embQueue({store:st,onDone:()=>{if(state.p&&$('#pv').classList.contains('open')){renderStage();if(state.embAnim){const pl=state.embAnim;state.embAnim=null;requestAnimationFrame(()=>stitchIn(pl))}}},
      make:()=>{
        let data=A.data;
        if(kk[0]==='mono') data=monoData(data,kk[1]); else if(n>0) data=quantizeData(data,n);
        const logo={data,opt:{wmm:wb,puff,ring:f==='outline'?.9:0},rect:[0,0,1,1]};
        if(f!=='patch') return [logo];
        // écusson : fond brodé en tatami, bordure en satin, logo par-dessus
        const p=Math.min(A.cw,A.ch)*.16, pw=A.cw+2*p, ph=A.ch+2*p, rx=Math.min(A.cw,A.ch)*.22+p;
        const sc=Math.min(1,700/pw), base=rrectData(pw*sc,ph*sc,rx*sc,pc), rim=rrectData(pw*sc,ph*sc,rx*sc,shade(pc,lum(pc)>.5?-.22:.22));
        const rect=[-p/A.cw,-p/A.ch,pw/A.cw,ph/A.ch], pmm=wb*pw/A.cw;
        return [{data:base,opt:{wmm:pmm,puff:.6,satinMax:.5,res:1100},rect},{data:rim,opt:{wmm:pmm,puff:1.2,ring:2.2,res:1100},rect},logo];
      }});
  }
  // pendant le calcul : on garde la dernière version prête, si elle existe
  const prefix=`emb:${f}:${colorKey}:`;
  for(const k in A.cache){ if(k.startsWith(prefix)&&A.cache[k].done) return A.cache[k].done }
  return null;
}
function embSVG(layers,b){
  return layers.map(l=>{
    const X=b.x+l.rect[0]*b.w, Y=b.y+l.rect[1]*b.h, Wd=l.rect[2]*b.w, Hd=l.rect[3]*b.h;
    const px=l.pad*Wd/l.iw, py=l.pad*Hd/l.ih;
    return `<image class="emb" href="${l.url}" x="${X-px}" y="${Y-py}" width="${Wd+2*px}" height="${Hd+2*py}" preserveAspectRatio="none"/>`;
  }).join('');
}
function stitchIn(pl){
  const g=document.querySelector(`#stageSvg [data-mark="${pl}"] .mk-in`); if(!g||reduce)return;
  g.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:1100,easing:'cubic-bezier(.45,0,.2,1)'});
  g.animate([{filter:'brightness(1.6)'},{filter:'brightness(1)'}],{duration:1400,easing:'ease-out'});
  const r=g.getBoundingClientRect(); if(!r.width)return;
  const n=document.createElement('span');n.className='needle';document.body.appendChild(n);
  n.animate([{transform:`translate(${r.left}px,${r.top}px)`,opacity:1,height:r.height+'px'},{transform:`translate(${r.right}px,${r.top}px)`,opacity:1,height:r.height+'px',offset:.95},{transform:`translate(${r.right}px,${r.top}px)`,opacity:0,height:r.height+'px'}],{duration:1150,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=()=>{n.remove();burst(r.right,r.top+r.height/2,{n:18,spread:Math.min(150,r.height)})};
}
function markSVG(m,idx){
  const p=state.p, z=zoneGeom(p,m.pl,m.tech), b=artBox(m,z), f=m.tech[1];
  const href=artHref(m);
  const img=`<image href="${href}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" preserveAspectRatio="none"/>`;
  const mid=`mk${idx}`;
  const mask=`<mask id="${mid}" maskUnits="userSpaceOnUse" x="${b.x-4}" y="${b.y-4}" width="${b.w+8}" height="${b.h+8}" style="mask-type:alpha">${img}</mask>`;
  const over=(fill,op=1)=>`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${fill}" opacity="${op}" mask="url(#${mid})"/>`;
  let below='',above='';
  const T=`transform="translate(${z.cx} ${z.cy}) rotate(${z.rot})"`;
  const drag=`data-mark="${m.pl}" style="cursor:grab"`;
  const hit=`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="transparent"/>`;
  if(['print','dtg','hf'].includes(f)){
    const blend=lum(garmentColor())>.45?' style="mix-blend-mode:multiply"':'';
    below=`<g ${T} ${drag}><g class="mk-in"><g filter="url(#fInk)" opacity="${f==='dtg'?.9:.95}"${blend}>${img}</g></g>${hit}</g>`;
  } else {
    let inner='';
    if(f==='transfer') inner=`<g filter="url(#fSheen)">${img}</g>`;
    else if(f==='flex') inner=`<g filter="url(#fSatin)">${img}</g>`;
    else if(['t3d','dtg3d','emboss','embossT'].includes(f)) inner=`<g filter="url(#fRaised)">${img}</g>`;
    else if(EMB_KINDS.includes(f)){
      const layers=embLayers(m,b);
      inner=layers?embSVG(layers,b):`<g class="emb-wait" opacity=".35" filter="url(#fThread)">${img}</g>`;
    }
    else if(f==='flock') inner=`<g filter="url(#fFlock)">${img}</g>`;
    else if(f==='glitter') inner=`<defs>${mask}</defs><g filter="url(#fSheen)">${img}</g>${over('url(#pGlitter)')}`;
    else if(f==='holo') inner=`<defs>${mask}</defs><g filter="url(#fSatin)">${img}</g>${over('url(#gHolo)',.72)}${over('url(#pGlitter)',.35)}`;
    else if(f==='sequins') inner=`<defs>${mask}</defs><g filter="url(#fSheen)">${img}</g>${over('url(#pSequin)')}`;
    else if(f==='strass'){
      inner=`<defs>${mask}<mask id="${mid}d" maskUnits="userSpaceOnUse" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" style="mask-type:alpha"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="url(#pDots)"/></mask></defs><g filter="url(#fSheen)"><g mask="url(#${mid}d)">${img}</g></g><g mask="url(#${mid}d)">${over('url(#pStrassShine)')}</g>`;
    }
    else if(f==='doming') inner=`<defs>${mask}</defs><g filter="url(#fRaised)">${img}</g>${over('url(#gGloss)',.85)}`;
    else inner=`<g filter="url(#fSheen)">${img}</g>`;
    above=`<g ${T} ${drag}><g class="mk-in">${inner}</g>${hit}</g>`;
  }
  return {below,above,z,b};
}
function zoneOverlay(z,light,label){
  const w=z.wmm*S,h=z.hmm*S, x=-w/2,y=-h/2;
  const col=light?'#ffffff':'#333333';
  let lines='';
  for(let mm=10;mm<z.wmm;mm+=10){const xx=x+mm*S;lines+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y+h}" stroke-opacity="${mm%50?.16:.34}"/>`}
  for(let mm=10;mm<z.hmm;mm+=10){const yy=y+mm*S;lines+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke-opacity="${mm%50?.16:.34}"/>`}
  const fs=Math.max(4.5,Math.min(9,Math.max(w,h)*.05));
  return `<g class="zone" transform="translate(${z.cx} ${z.cy}) rotate(${z.rot})" pointer-events="none">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" fill-opacity=".06"/>
    <g stroke="${col}" stroke-width=".6">${lines}</g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${col}" stroke-opacity=".85" stroke-width="1.2" stroke-dasharray="5 3.5"/>
    ${[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,bb])=>`<circle cx="${a}" cy="${bb}" r="2.4" fill="${col}"/>`).join('')}
    <text x="${x}" y="${y-fs*.55}" font-family="Montserrat, sans-serif" font-size="${fs}" font-weight="700" fill="${col}">${label}</text>
  </g>`;
}
// cordons de capuche détourés, posés au-dessus du marquage (assets/maquettes/<réf>-<code>-cordons.png)
const CORDS={'asw007-103':1,'asw001-103':1,'asw001-129':1,'asw001-134':1,'asw001-164':1,'asw001-119':1,'asw001-123':1,'asw001-159':1,'asw001-131':1,'asw001-102':1,'asw002-103':1,'asw002-129':1,'asw002-134':1,'asw002-164':1,'asw002-119':1,'asw002-123':1,'asw002-159':1,'asw002-131':1,'asw002-102':1,'asw007-163':1,'asw007-134':1,'asw007-111':1,'asw007-115':1,'asw007-116':1,'asw007-149':1,'asw007-153':1,'asw007-143':1};
function renderStage(instant){
  const p=state.p, c=garmentColor(), view=state.view;
  const g=garment(p,view,c);
  const light=lum(c)<.32;
  let below='',above='';
  Object.values(state.marks).forEach((m,i)=>{
    const zv=zoneGeom(p,m.pl,m.tech).view; if(zv!==view)return;
    const r=markSVG(m,i); below+=r.below; above+=r.above;
  });
  // zone active (ou survolée)
  let zone='';
  const tech=state.hoverTech || (state.marks[state.pl]&&state.marks[state.pl].tech) || defaultTech(state.pl);
  const z=zoneGeom(p,state.pl,tech);
  if(z.view===view) zone=zoneOverlay(z,light,`${z.wmm} × ${z.hmm} mm`);
  const heather=/chiné/i.test(p.colors[state.color][1]);
  const L=lum(c), fabOp=({jersey:.1,double:.14,fleece:.16,terry:.15}[p.fabric]||.12)*(L>.6?.45:L>.3?.75:1);
  const svg=$('#stageSvg');
  const mk=mockupOf(p,state.color,view);
  if(mk){
    const cordUrl=view==='front'&&CORDS[`${p.sku.toLowerCase()}-${p.colors[state.color][0]}`]?`assets/maquettes/${p.sku.toLowerCase()}-${p.colors[state.color][0]}-cordons.png`:'';
    svg.innerHTML=`<g class="flip" id="flip"><g filter="url(#fDrop)"><image href="${esc(mk)}" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet"/></g>${below}${above}${cordUrl?`<image href="${cordUrl}" x="0" y="0" width="600" height="720" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`:''}${zone}${CALAGE?calageMarks():''}</g>`;
  } else
  svg.innerHTML=`<defs><clipPath id="gclip">${g.clip}</clipPath></defs>
  <g class="flip" id="flip">
    <g filter="url(#fDrop)">${g.back}${g.front}</g>
    ${below}
    <g clip-path="url(#gclip)" pointer-events="none">
      <rect x="0" y="0" width="600" height="720" filter="url(#fNoise)" opacity="${fabOp}"/>
      ${heather?`<rect x="0" y="0" width="600" height="720" filter="url(#fFleck)" opacity=".5"/>`:''}
      <rect x="0" y="0" width="600" height="720" fill="url(#pWale)" opacity="${L>.6?.5:1}"/>
    </g>
    <g pointer-events="none">${g.shading}</g>
    <g pointer-events="none">${g.det}</g>
    ${zone}
    ${above}
    <g pointer-events="none">${g.cords}</g>
    ${CALAGE?calageMarks():''}
  </g>`;
  const pz=state.marks[state.pl];
  const lbl = pz ? `<b>${DATA.placements[state.pl].name}, ${pz.tech[0].toLowerCase()}${pz.tech[2]?' '+fmtTxt(pz.tech[2]):''}</b>Zone ${z.wmm} × ${z.hmm} mm${z.limited?(SLEEVE_SIDE[state.pl]?' (réduite à la manche courte)':' (ajustée à la place disponible)'):''}` : `<b>${DATA.placements[state.pl].name}</b>Choisissez une technique pour ajouter ce marquage`;
  $('#zoneLbl').innerHTML=lbl;
  document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  if(!CALAGE){const hint=$('#zoneHint'), wait=document.querySelector('#stageSvg .emb-wait');
    hint.textContent=wait?'Préparation du rendu brodé…':'Faites glisser le visuel dans la zone quadrillée'; hint.classList.toggle('busy',!!wait)}
  if(state.justApplied){const pl=state.justApplied;state.justApplied=null;const m=state.marks[pl];
    if(m&&EMB_KINDS.includes(m.tech[1])){ if(document.querySelector(`#stageSvg [data-mark="${pl}"] .emb`)) requestAnimationFrame(()=>stitchIn(pl)); else state.embAnim=pl; }
    else requestAnimationFrame(()=>animateMark(pl))}
}
/* caméra */
const cam={vb:[0,0,600,720],raf:0};
function setVB(v){cam.vb=v;$('#stageSvg').setAttribute('viewBox',v.map(n=>n.toFixed(2)).join(' '))}
function tweenVB(to,instant){
  cancelAnimationFrame(cam.raf);
  if(instant||reduce){setVB(to);return}
  const from=cam.vb.slice(), t0=performance.now(), D=620;
  const step=now=>{const k=Math.min(1,(now-t0)/D), e=1-Math.pow(1-k,4);setVB(from.map((v,i)=>v+(to[i]-v)*e));if(k<1)cam.raf=requestAnimationFrame(step)};
  cam.raf=requestAnimationFrame(step);
}
function stageAspect(){const r=$('#stage').getBoundingClientRect();return r.width&&r.height?r.width/r.height:600/720}
function focusCamera(overview,instant){
  const asp=stageAspect();
  if(overview){let h=720,w=h*asp;if(w<600){w=600;h=w/asp}tweenVB([300-w/2,360-h/2,w,h],instant);return}
  const tech=(state.marks[state.pl]&&state.marks[state.pl].tech)||defaultTech(state.pl);
  const z=zoneGeom(state.p,state.pl,tech);
  const rad=z.rot*Math.PI/180, zw=z.wmm*S, zh=z.hmm*S;
  const bw=Math.abs(zw*Math.cos(rad))+Math.abs(zh*Math.sin(rad)), bh=Math.abs(zw*Math.sin(rad))+Math.abs(zh*Math.cos(rad));
  const mk0=state.marks[state.pl], zf=(mk0&&EMB_KINDS.includes(mk0.tech[1]))?1.45:1.9;
  let h=Math.max(bh*zf,bw*zf/asp,mk0&&zf<1.9?230:300), w=h*asp;
  if(h>720){h=720;w=h*asp}
  tweenVB([z.cx-w/2,z.cy-h/2-8,w,h],instant);
}
function switchView(v,cb){
  if(state.view===v){cb&&cb();return}
  const flip=$('#flip');
  if(reduce||!flip){state.view=v;renderStage();cb&&cb();return}
  flip.style.transition='transform .2s ease-in';flip.style.transform='scaleX(.03)';
  setTimeout(()=>{state.view=v;renderStage();const f2=$('#flip');f2.style.transform='scaleX(.03)';f2.getBoundingClientRect();f2.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';f2.style.transform='scaleX(1)';cb&&cb()},200);
}
function selectPlacement(pl){
  state.pl=pl; state.hoverTech=null;
  const tech=(state.marks[pl]&&state.marks[pl].tech)||defaultTech(pl);
  const v=zoneGeom(state.p,pl,tech).view;
  switchView(v,()=>{renderStage();focusCamera(false)});
  renderPanel();
}

/* ---------- calage (?calage) ---------- */
let calStep='a';
function calageMarks(){
  const p=state.p; if(!(state.pl==='md'||state.pl==='mg'))return '';
  const ax=sleeveAxis(p,state.pl);
  return `<g pointer-events="none"><line x1="${ax.a[0]}" y1="${ax.a[1]}" x2="${ax.b[0]}" y2="${ax.b[1]}" stroke="#E0543F" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="${ax.a[0]}" cy="${ax.a[1]}" r="5" fill="#E0543F"/><circle cx="${ax.b[0]}" cy="${ax.b[1]}" r="5" fill="#fff" stroke="#E0543F" stroke-width="2"/></g>`;
}
function calageConfig(){
  const p=state.p, out={};
  if(p.mockups){out.mockups={};for(const code in p.mockups){out.mockups[code]={};for(const v in p.mockups[code]){const src=p.mockups[code][v];out.mockups[code][v]=src.startsWith('data:')?`assets/maquettes/${(p._files&&p._files[code+v])||(p.sku.toLowerCase()+'-'+code+'-'+v+'.png')}`:src}}}
  if(p.photos) out.photos=p.photos;
  if(p.zones) out.zones=p.zones;
  const txt=JSON.stringify(out,null,2).replace(/^\{\n|\n\}$/g,'');
  return `// À coller dans js/data.js, dans le produit ${p.sku} (juste après la ligne "sku": "${p.sku}",)\n${txt},`;
}
/* ---------- panneau ---------- */
function placeIcon(pl){
  ZONES_BASE=true; try{ return placeIconInner(pl) } finally { ZONES_BASE=false }
}
function placeIconInner(pl){
  const back=BACK_PL.includes(pl);
  const p=state.p; const g=garment(p,back?'back':'front','#d9dbd0');
  const t=defaultTech(pl), z=zoneGeom(p,pl,t);
  const w=z.wmm*S,h=z.hmm*S;
  return `<svg viewBox="50 20 500 640" aria-hidden="true"><g opacity=".9">${g.back}${g.front}${back?g.det:''}</g><g transform="translate(${z.cx} ${z.cy}) rotate(${z.rot})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#68704B" fill-opacity=".85" rx="4"/></g></svg>`;
}
function sizesOf(p){const all=['XS','S','M','L','XL','XXL','3XL'];const [a,b]=p.sizes.split(' à ');return all.slice(all.indexOf(a),all.indexOf(b)+1)}
function renderPanel(){
  const p=state.p, col=p.colors[state.color], pl=state.pl, m=state.marks[pl];
  const techs=techList(pl);
  const shown=state.showAll?techs:techs.filter(t=>ESSENTIAL.includes(t[0]));
  const isRef=p.sku==='ASW001'||!!p.placements;
  let techHTML='';
  FAMS.forEach(([fn,fams])=>{
    const list=shown.filter(t=>fams.includes(t[1])); if(!list.length)return;
    techHTML+=`<div class="fam">${fn}</div>`+list.map(t=>{const i=techs.indexOf(t);const on=m&&m.tech===t;const z=zoneGeom(p,pl,t);return `<label class="tech${on?' on':''}" data-ti="${i}"><input type="radio" name="tech" value="${i}" ${on?'checked':''}><span><span class="nm">${esc(t[0])}</span>${t[2]?`<span class="fmt">${fmtTxt(t[2])}</span>`:''}</span><span class="dm">${z.wmm} × ${z.hmm} mm<br>${colTxt(t[5])}</span></label>`}).join('');
  });
  let artHTML='';
  if(m){
    const b=artBox(m,zoneGeom(p,pl,m.tech)); const [k]=markKind(m);
    artHTML=`<div class="block"><h2><span class="n">3</span>Votre visuel</h2>
      <div class="drop" id="drop" role="button" tabindex="0" aria-label="Importer votre logo"><div class="th"><img src="${m.art.src}" alt=""></div><div><b>${esc(m.art.name)}</b><small>Glissez un fichier ici ou cliquez pour importer un PNG, JPG, WEBP ou SVG</small></div></div>
      <div class="row"><label><input type="checkbox" id="rmw" ${m.art.removeWhite?'checked':''}> Retirer le fond blanc</label></div>
      ${k==='mono'&&m.tech[1]!=='holo'?`<div class="row"><span style="font-size:13.5px">Couleur du ${m.tech[1]==='flock'?'flocage':(['flex','glitter'].includes(m.tech[1])?'film':'fil')}</span><div class="inkc" role="group" aria-label="Couleur du marquage">${INKS.map(([h,n])=>`<button type="button" data-ink="${h}" style="background:${h}" title="${n}" aria-label="${n}" aria-pressed="${m.ink.toLowerCase()===h.toLowerCase()}"></button>`).join('')}</div></div>`:''}
      ${k==='post'?`<p class="note">Votre visuel est réduit à ${m.tech[5]} couleur${m.tech[5]>1?'s':''} maximum pour cette technique.</p>`:''}
      <div class="row"><label for="size">Taille</label><input type="range" id="size" min="0.15" max="1" step="0.01" value="${m.size}"><span class="mm" id="mmOut">${Math.round(b.wmm)} × ${Math.round(b.hmm)} mm</span></div>
      <div class="row"><button class="linkbtn" type="button" id="rot">${m.rot90?'Remettre à l’horizontale':'Pivoter d’un quart de tour'}</button><button class="linkbtn" type="button" id="center">Centrer dans la zone</button><button class="linkbtn" type="button" id="rmMark">Retirer ce marquage</button></div>
    </div>`;
  }
  const marks=Object.values(state.marks).sort((a,b)=>PL_ORDER.indexOf(a.pl)-PL_ORDER.indexOf(b.pl));
  const sizes=sizesOf(p);
  const total=sizes.reduce((s,z)=>s+(+state.qty[z]||0),0);
  const cal=CALAGE?`<div class="block calage" style="border-top:0;padding-top:0;margin-bottom:8px"><div class="recap" style="background:var(--kaki);color:#fff">
      <h2 style="margin-bottom:8px">Outil de calage</h2>
      <p style="margin:0 0 12px;font-size:13.5px;opacity:.9">1. Importez la photo détourée du coloris affiché. 2. Choisissez un emplacement puis faites glisser la zone quadrillée à sa place. Pour une manche, cliquez sur l’épaule puis sur le poignet. 3. Copiez la configuration et collez-la dans js/data.js.</p>
      <div class="row" style="margin-top:0">
        <label class="btn small" style="border-color:#fff;color:#fff">Photo de face<input type="file" accept="image/*" data-mock="front" class="sr"></label>
        <label class="btn small" style="border-color:#fff;color:#fff">Photo de dos<input type="file" accept="image/*" data-mock="back" class="sr"></label>
        <button class="btn small" type="button" id="calCopy" style="background:#fff;color:#333;border-color:#fff">Copier la configuration</button>
      </div></div></div>`:'';
  $('#panel').innerHTML=cal+`
    <h1 class="display" id="pvTitle">${esc(p.model)}</h1>
    <p class="sub">${esc(p.sub)}, réf. ${p.sku}</p>
    <div class="facts-row"><span class="fact">${p.gsm} g/m²</span><span class="fact">${esc(p.comp)}</span><span class="fact">Tailles ${esc(p.sizes)}</span></div>
    ${ecoBlock(p)}<details class="more"><summary>Détails de fabrication</summary><ul>${p.feat.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></details>
    <div class="block" style="margin-top:22px"><h2>Coloris<span class="aside">${esc(col[1])}, ${col[0]}</span></h2>
      <div class="swatches" role="group" aria-label="Coloris">${p.colors.map((c,i)=>`<button class="sw" type="button" data-ci="${i}" style="background:${c[2]}" title="${esc(c[1])}" aria-label="${esc(c[1])}" aria-pressed="${i===state.color}"></button>`).join('')}</div>
      <p class="note">Teintes à l’écran indicatives.</p></div>
    <div class="block"><h2><span class="n">1</span>Emplacement<span class="aside">${marks.length} marquage${marks.length>1?'s':''}</span></h2>
      ${PL_GROUPS.map(([gn,keys])=>{const ks=keys.filter(k=>placesFor(p).includes(k));return ks.length?`<div class="fam">${gn}</div><div class="places" role="group" aria-label="Emplacements ${gn.toLowerCase()}">${ks.map(k=>`<button class="place" type="button" data-pl="${k}" aria-pressed="${k===pl}">${state.marks[k]?'<span class="ok" title="Marquage ajouté"></span>':''}${placeIcon(k)}${DATA.placements[k].name}</button>`).join('')}</div>`:''}).join('')}
      ${isRef?'':'<p class="note">Emplacements et formats indicatifs, repris de la fiche du sweat Bondi. À confirmer pour ce modèle.</p>'}
    </div>
    <div class="block"><h2><span class="n">2</span>Technique<span class="aside toggle">Toutes (${techs.length})<button type="button" role="switch" id="allT" aria-checked="${state.showAll}" aria-label="Afficher toutes les techniques"></button></span></h2>
      <div id="techs" role="radiogroup" aria-label="Techniques de marquage">${techHTML}</div>
      ${m?`<div class="tdesc">${DESC[m.tech[1]]||''}</div>`:''}
      ${m&&['emb','embq','emb3d','patch'].includes(m.tech[1])&&m.art&&m.art.gradient?`<div class="grad-warn"><b>Dégradé non brodable</b> Votre logo contient un dégradé, que la broderie ne peut pas reproduire fil à fil. Nous l’avons donc brodé en couleur unie : sa couleur dominante <i style="background:${m.art.dominant}"></i>, ou celle que vous choisissez dans « Couleur du fil ». Pour garder le dégradé, choisissez une impression ou un transfert numérique.</div>`:''}
    </div>
    ${artHTML}
    <div class="block" id="recap"><h2>Récapitulatif</h2>
      <div class="recap">
        ${marks.length?`<ul>${marks.map(k=>`<li><span><b>${DATA.placements[k.pl].name}</b><br>${esc(k.tech[0])}${k.tech[2]?' '+fmtTxt(k.tech[2]):''}, ${Math.round(artBox(k,zoneGeom(p,k.pl,k.tech)).wmm)} × ${Math.round(artBox(k,zoneGeom(p,k.pl,k.tech)).hmm)} mm</span><button type="button" data-edit="${k.pl}">Modifier</button></li>`).join('')}</ul>`:'<p class="note" style="margin-top:0">Aucun marquage pour l’instant. Choisissez un emplacement puis une technique.</p>'}
        <div style="font-size:13.5px;font-weight:600">Quantités par taille</div>
        <div class="sizes">${sizes.map(z=>`<label>${z}<input type="number" min="0" step="1" inputmode="numeric" data-q="${z}" value="${state.qty[z]||''}" placeholder="0"></label>`).join('')}</div>
        <div class="total"><span><b id="tot">${total}</b> pièce${total>1?'s':''}, coloris ${esc(col[1].toLowerCase())}</span><button class="btn solid small" type="button" id="copy">Copier le récapitulatif</button></div>
        <button class="btn solid devis-go" type="button" id="devisGo">Demander un devis pour ce modèle</button>
        <p class="note">Rendu indicatif, sous réserve de validation technique par ac2m. Tarifs, quantités et délais sur devis.</p>
      </div>
    </div>`;
  const lbl=$('#pvRecapBtn'); lbl.textContent=`Récapitulatif (${marks.length})`;
}
function recapText(){
  const p=state.p, col=p.colors[state.color];
  const marks=Object.values(state.marks).sort((a,b)=>PL_ORDER.indexOf(a.pl)-PL_ORDER.indexOf(b.pl));
  const sizes=sizesOf(p); const q=sizes.filter(z=>+state.qty[z]).map(z=>`${z} : ${state.qty[z]}`).join(', ')||'à préciser';
  return [`Demande de devis Create Customize Wear IT by ac2m`,`Modèle : ${p.model}, ${p.sub} (réf. ${p.sku})`,`Coloris : ${col[1]} (${col[0]})`,`Quantités : ${q}`,`Marquages :`,...(marks.length?marks.map(m=>{const b=artBox(m,zoneGeom(p,m.pl,m.tech));const [k]=markKind(m);const gr=['emb','embq','emb3d','patch'].includes(m.tech[1])&&m.art&&m.art.gradient;return `- ${DATA.placements[m.pl].name} : ${m.tech[0]}${gr?' (dégradé non brodable : brodé en couleur unie '+(m.inkPicked?((INKS.find(i=>i[0].toLowerCase()===m.ink.toLowerCase())||['',m.ink])[1]):m.art.dominant)+')':''}${m.tech[2]?' '+fmtTxt(m.tech[2]):''}, visuel « ${m.art.name} » environ ${Math.round(b.wmm)} × ${Math.round(b.hmm)} mm${k==='mono'&&!gr?`, couleur ${(INKS.find(i=>i[0].toLowerCase()===m.ink.toLowerCase())||['',m.ink])[1]}`:''}`}):['- aucun']),'','Rendu simulé avec AC2MAKE, sous réserve de validation technique par ac2m (BAT avant production).'].join('\n');
}
/* ---------- photos portées d'un produit (assets/porte/<réf>-<code>-1.jpg, -2, -3) ---------- */
const GALLERY={
  ATS005:{'103':{card:'assets/photos/ats005-103.jpg',inset:'assets/photos/ats005-103-b.jpg',list:[1,2,3,4,5]},'174':{card:'assets/photos/ats005-174.jpg',inset:'assets/photos/ats005-174-b.jpg',list:[1,2,3,4,5]},'129':{card:'assets/photos/ats005-129.jpg',inset:'assets/photos/ats005-129-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/ats005-134.jpg',inset:'assets/photos/ats005-134-b.jpg',list:[1,2,3,4,5]},'113':{card:'assets/photos/ats005-113.jpg',inset:'assets/photos/ats005-113-b.jpg',list:[1,2,3,4,5]},'125':{card:'assets/photos/ats005-125.jpg',inset:'assets/photos/ats005-125-b.jpg',list:[1,2,3,4,5]},'141':{card:'assets/photos/ats005-141.jpg',inset:'assets/photos/ats005-141-b.jpg',list:[1,2,3,4,5]},'142':{card:'assets/photos/ats005-142.jpg',inset:'assets/photos/ats005-142-b.jpg',list:[1,2,3,4,5]},'128':{card:'assets/photos/ats005-128.jpg',inset:'assets/photos/ats005-128-b.jpg',list:[1,2,3,4,5]},'108':{card:'assets/photos/ats005-108.jpg',inset:'assets/photos/ats005-108-b.jpg',list:[1,2,3,4,5]},'106':{card:'assets/photos/ats005-106.jpg',inset:'assets/photos/ats005-106-b.jpg',list:[1,2,3,4,5]}},
  ASW008:{'103':{card:'assets/photos/asw008-103.jpg',inset:'assets/photos/asw008-103-b.jpg',list:[1,2,3,4,5]},'174':{card:'assets/photos/asw008-174.jpg',inset:'assets/photos/asw008-174-b.jpg',list:[1,2,3,4,5]},'129':{card:'assets/photos/asw008-129.jpg',inset:'assets/photos/asw008-129-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/asw008-134.jpg',inset:'assets/photos/asw008-134-b.jpg',list:[1,2,3,4,5]},'113':{card:'assets/photos/asw008-113.jpg',inset:'assets/photos/asw008-113-b.jpg',list:[1,2,3,4,5]},'125':{card:'assets/photos/asw008-125.jpg',inset:'assets/photos/asw008-125-b.jpg',list:[1,2,3,4,5]},'141':{card:'assets/photos/asw008-141.jpg',inset:'assets/photos/asw008-141-b.jpg',list:[1,2,3,4,5]},'142':{card:'assets/photos/asw008-142.jpg',inset:'assets/photos/asw008-142-b.jpg',list:[1,2,3,4,5]},'128':{card:'assets/photos/asw008-128.jpg',inset:'assets/photos/asw008-128-b.jpg',list:[1,2,3,4,5]},'108':{card:'assets/photos/asw008-108.jpg',inset:'assets/photos/asw008-108-b.jpg',list:[1,2,3,4,5]}},
  ASW001:{'103':{card:'assets/photos/asw001-103.jpg',inset:'assets/photos/asw001-103-b.jpg',list:[1,2,3,4]},'129':{card:'assets/photos/asw001-129.jpg',inset:'assets/photos/asw001-129-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/asw001-134.jpg',inset:'assets/photos/asw001-134-b.jpg',list:[1,2,3,4]},'164':{card:'assets/photos/asw001-164.jpg',inset:'assets/photos/asw001-164-b.jpg',list:[1,2,3,4]},'119':{card:'assets/photos/asw001-119.jpg',inset:'assets/photos/asw001-119-b.jpg',list:[1,2,3,4]},'123':{card:'assets/photos/asw001-123.jpg',inset:'assets/photos/asw001-123-b.jpg',list:[1,2,3,4]},'159':{card:'assets/photos/asw001-159.jpg',inset:'assets/photos/asw001-159-b.jpg',list:[1,2,3,4]},'131':{card:'assets/photos/asw001-131.jpg',inset:'assets/photos/asw001-131-b.jpg',list:[1,2,3,4]},'102':{card:'assets/photos/asw001-102.jpg',inset:'assets/photos/asw001-102-b.jpg',list:[1,2,3,4]}},
  ASW002:{'103':{card:'assets/photos/asw002-103.jpg',inset:'assets/photos/asw002-103-b.jpg',list:[1,2,3,4]},'129':{card:'assets/photos/asw002-129.jpg',inset:'assets/photos/asw002-129-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/asw002-134.jpg',inset:'assets/photos/asw002-134-b.jpg',list:[1,2,3,4]},'164':{card:'assets/photos/asw002-164.jpg',inset:'assets/photos/asw002-164-b.jpg',list:[1,2,3,4]},'119':{card:'assets/photos/asw002-119.jpg',inset:'assets/photos/asw002-119-b.jpg',list:[1,2,3,4]},'123':{card:'assets/photos/asw002-123.jpg',inset:'assets/photos/asw002-123-b.jpg',list:[1,2,3,4]},'159':{card:'assets/photos/asw002-159.jpg',inset:'assets/photos/asw002-159-b.jpg',list:[1,2,3,4]},'131':{card:'assets/photos/asw002-131.jpg',inset:'assets/photos/asw002-131-b.jpg',list:[1,2,3,4]},'102':{card:'assets/photos/asw002-102.jpg',inset:'assets/photos/asw002-102-b.jpg',list:[1,2,3,4]}},
  ASW003:{'103':{card:'assets/photos/asw003-103.jpg',inset:'assets/photos/asw003-103-b.jpg',list:[1,2,3,4,5]},'129':{card:'assets/photos/asw003-129.jpg',inset:'assets/photos/asw003-129-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/asw003-134.jpg',inset:'assets/photos/asw003-134-b.jpg',list:[1,2,3,4,5]},'164':{card:'assets/photos/asw003-164.jpg',inset:'assets/photos/asw003-164-b.jpg',list:[1,2,3,4,5]},'119':{card:'assets/photos/asw003-119.jpg',inset:'assets/photos/asw003-119-b.jpg',list:[1,2,3,4,5]},'123':{card:'assets/photos/asw003-123.jpg',inset:'assets/photos/asw003-123-b.jpg',list:[1,2,3,4,5]},'159':{card:'assets/photos/asw003-159.jpg',inset:'assets/photos/asw003-159-b.jpg',list:[1,2,3,4,5]},'131':{card:'assets/photos/asw003-131.jpg',inset:'assets/photos/asw003-131-b.jpg',list:[1,2,3,4,5]},'102':{card:'assets/photos/asw003-102.jpg',inset:'assets/photos/asw003-102-b.jpg',list:[1,2,3,4,5]}},
  ASW004:{'103':{card:'assets/photos/asw004-103.jpg',inset:'assets/photos/asw004-103-b.jpg',list:[1,2,3,4,5]},'129':{card:'assets/photos/asw004-129.jpg',inset:'assets/photos/asw004-129-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/asw004-134.jpg',inset:'assets/photos/asw004-134-b.jpg',list:[1,2,3,4,5]},'164':{card:'assets/photos/asw004-164.jpg',inset:'assets/photos/asw004-164-b.jpg',list:[1,2,3,4,5]},'119':{card:'assets/photos/asw004-119.jpg',inset:'assets/photos/asw004-119-b.jpg',list:[1,2,3,4,5]},'123':{card:'assets/photos/asw004-123.jpg',inset:'assets/photos/asw004-123-b.jpg',list:[1,2,3,4,5]},'159':{card:'assets/photos/asw004-159.jpg',inset:'assets/photos/asw004-159-b.jpg',list:[1,2,3,4,5]},'131':{card:'assets/photos/asw004-131.jpg',inset:'assets/photos/asw004-131-b.jpg',list:[1,2,3,4,5]},'102':{card:'assets/photos/asw004-102.jpg',inset:'assets/photos/asw004-102-b.jpg',list:[1,2,3,4,5]}},
  ASW009:{'103':{card:'assets/photos/asw009-103.jpg',inset:'assets/photos/asw009-103-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/asw009-134.jpg',inset:'assets/photos/asw009-134-b.jpg',list:[1,2,3,4,5]},'143':{card:'assets/photos/asw009-143.jpg',inset:'assets/photos/asw009-143-b.jpg',list:[1,2,3,4,5]},'115':{card:'assets/photos/asw009-115.jpg',inset:'assets/photos/asw009-115-b.jpg',list:[1,2,3,4,5]},'111':{card:'assets/photos/asw009-111.jpg',inset:'assets/photos/asw009-111-b.jpg',list:[1,2,3,4,5]},'153':{card:'assets/photos/asw009-153.jpg',inset:'assets/photos/asw009-153-b.jpg',list:[1,2,3,4,5]},'116':{card:'assets/photos/asw009-116.jpg',inset:'assets/photos/asw009-116-b.jpg',list:[1,2,3,4,5]}},
  ATS006:{'103':{card:'assets/photos/ats006-103.jpg',inset:'assets/photos/ats006-103-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/ats006-134.jpg',inset:'assets/photos/ats006-134-b.jpg',list:[1,2,3,4]},'143':{card:'assets/photos/ats006-143.jpg',inset:'assets/photos/ats006-143-b.jpg',list:[1,2,3,4]},'149':{card:'assets/photos/ats006-149.jpg',inset:'assets/photos/ats006-149-b.jpg',list:[1,2,3,4]},'115':{card:'assets/photos/ats006-115.jpg',inset:'assets/photos/ats006-115-b.jpg',list:[1,2,3,4]},'111':{card:'assets/photos/ats006-111.jpg',inset:'assets/photos/ats006-111-b.jpg',list:[1,2,3,4]},'163':{card:'assets/photos/ats006-163.jpg',inset:'assets/photos/ats006-163-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/ats006-116.jpg',inset:'assets/photos/ats006-116-b.jpg',list:[1,2,3,4]},'106':{card:'assets/photos/ats006-106.jpg',inset:'assets/photos/ats006-106-b.jpg',list:[1,2,3,4]}},
  ATS001:{'103':{card:'assets/photos/ats001-103.jpg',inset:'assets/photos/ats001-103-b.jpg',list:[1,2,3,4]},'129':{card:'assets/photos/ats001-129.jpg',inset:'assets/photos/ats001-129-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/ats001-134.jpg',inset:'assets/photos/ats001-134-b.jpg',list:[1,2,3,4]},'164':{card:'assets/photos/ats001-164.jpg',inset:'assets/photos/ats001-164-b.jpg',list:[1,2,3,4]},'119':{card:'assets/photos/ats001-119.jpg',inset:'assets/photos/ats001-119-b.jpg',list:[1,2,3,4]},'123':{card:'assets/photos/ats001-123.jpg',inset:'assets/photos/ats001-123-b.jpg',list:[1,2,3,4]},'159':{card:'assets/photos/ats001-159.jpg',inset:'assets/photos/ats001-159-b.jpg',list:[1,2,3,4]},'131':{card:'assets/photos/ats001-131.jpg',inset:'assets/photos/ats001-131-b.jpg',list:[1,2,3,4]},'102':{card:'assets/photos/ats001-102.jpg',inset:'assets/photos/ats001-102-b.jpg',list:[1,2,3,4]},'106':{card:'assets/photos/ats001-106.jpg',inset:'assets/photos/ats001-106-b.jpg',list:[1,2,3,4]}},
  ATS002:{'103':{card:'assets/photos/ats002-103.jpg',inset:'assets/photos/ats002-103-b.jpg',list:[1,2,3,4,5]},'129':{card:'assets/photos/ats002-129.jpg',inset:'assets/photos/ats002-129-b.jpg',list:[1,2,3,4,5]},'134':{card:'assets/photos/ats002-134.jpg',inset:'assets/photos/ats002-134-b.jpg',list:[1,2,3,4,5]},'164':{card:'assets/photos/ats002-164.jpg',inset:'assets/photos/ats002-164-b.jpg',list:[1,2,3,4,5]},'119':{card:'assets/photos/ats002-119.jpg',inset:'assets/photos/ats002-119-b.jpg',list:[1,2,3,4,5]},'123':{card:'assets/photos/ats002-123.jpg',inset:'assets/photos/ats002-123-b.jpg',list:[1,2,3,4,5]},'159':{card:'assets/photos/ats002-159.jpg',inset:'assets/photos/ats002-159-b.jpg',list:[1,2,3,4,5]},'131':{card:'assets/photos/ats002-131.jpg',inset:'assets/photos/ats002-131-b.jpg',list:[1,2,3,4,5]},'102':{card:'assets/photos/ats002-102.jpg',inset:'assets/photos/ats002-102-b.jpg',list:[1,2,3,4,5]},'106':{card:'assets/photos/ats002-106.jpg',inset:'assets/photos/ats002-106-b.jpg',list:[1,2,3,4,5]}},
  ATS003:{'103':{card:'assets/photos/ats003-103.jpg',inset:'assets/photos/ats003-103-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/ats003-134.jpg',inset:'assets/photos/ats003-134-b.jpg',list:[1,2,3,4]},'143':{card:'assets/photos/ats003-143.jpg',inset:'assets/photos/ats003-143-b.jpg',list:[1,2,3,4]},'149':{card:'assets/photos/ats003-149.jpg',inset:'assets/photos/ats003-149-b.jpg',list:[1,2,3,4]},'115':{card:'assets/photos/ats003-115.jpg',inset:'assets/photos/ats003-115-b.jpg',list:[1,2,3,4]},'111':{card:'assets/photos/ats003-111.jpg',inset:'assets/photos/ats003-111-b.jpg',list:[1,2,3,4]},'163':{card:'assets/photos/ats003-163.jpg',inset:'assets/photos/ats003-163-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/ats003-116.jpg',inset:'assets/photos/ats003-116-b.jpg',list:[1,2,3,4]},'106':{card:'assets/photos/ats003-106.jpg',inset:'assets/photos/ats003-106-b.jpg',list:[1,2,3,4]}},
  ATS004:{'103':{card:'assets/photos/ats004-103.jpg',inset:'assets/photos/ats004-103-b.jpg',list:[1,2,3,4]},'143':{card:'assets/photos/ats004-143.jpg',inset:'assets/photos/ats004-143-b.jpg',list:[1,2,3,4]},'111':{card:'assets/photos/ats004-111.jpg',inset:'assets/photos/ats004-111-b.jpg',list:[1,2,3,4]},'163':{card:'assets/photos/ats004-163.jpg',inset:'assets/photos/ats004-163-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/ats004-116.jpg',inset:'assets/photos/ats004-116-b.jpg',list:[1,2,3,4]},'106':{card:'assets/photos/ats004-106.jpg',inset:'assets/photos/ats004-106-b.jpg',list:[1,2,3,4]}},
  ASW007:{'103':{card:'assets/photos/asw007-103.jpg',inset:'assets/photos/asw007-103-b.jpg',list:[2,1,3,8,4,5,6,7]},'163':{card:'assets/photos/asw007-163.jpg',inset:'assets/photos/asw007-163-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/asw007-134.jpg',inset:'assets/photos/asw007-134-b.jpg',list:[1,2,3,4]},'111':{card:'assets/photos/asw007-111.jpg',inset:'assets/photos/asw007-111-b.jpg',list:[1,2,3,4]},'115':{card:'assets/photos/asw007-115.jpg',inset:'assets/photos/asw007-115-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/asw007-116.jpg',inset:'assets/photos/asw007-116-b.jpg',list:[1,2,3,4]},'149':{card:'assets/photos/asw007-149.jpg',inset:'assets/photos/asw007-149-b.jpg',list:[1,2,3,4]},'153':{card:'assets/photos/asw007-153.jpg',inset:'assets/photos/asw007-153-b.jpg',list:[1,2,3,4]},'143':{card:'assets/photos/asw007-143.jpg',inset:'assets/photos/asw007-143-b.jpg',list:[1,2,3,4]}},
  ASW010:{'103':{card:'assets/photos/asw010-103.jpg',inset:'assets/photos/asw010-103-b.jpg',list:[1,2,3,4]},'134':{card:'assets/photos/asw010-134.jpg',inset:'assets/photos/asw010-134-b.jpg',list:[2,3,4,5,6,7,8,9]},'143':{card:'assets/photos/asw010-143.jpg',inset:'assets/photos/asw010-143-b.jpg',list:[1,2,3,4]},'115':{card:'assets/photos/asw010-115.jpg',inset:'assets/photos/asw010-115-b.jpg',list:[1,2,3,4]},'111':{card:'assets/photos/asw010-111.jpg',inset:'assets/photos/asw010-111-b.jpg',list:[1,2,3,4]},'153':{card:'assets/photos/asw010-153.jpg',inset:'assets/photos/asw010-153-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/asw010-116.jpg',inset:'assets/photos/asw010-116-b.jpg',list:[1,2,3,4]}},
  ASW006:{'134':{card:'assets/photos/asw006-134.jpg',inset:'assets/photos/asw006-134-b.jpg',list:[1,2,3,4]},'103':{card:'assets/photos/asw006-103.jpg',inset:'assets/photos/asw006-103-b.jpg',list:[1,2,3,4]},'143':{card:'assets/photos/asw006-143.jpg',inset:'assets/photos/asw006-143-b.jpg',list:[1,2,3,4]},'149':{card:'assets/photos/asw006-149.jpg',inset:'assets/photos/asw006-149-b.jpg',list:[1,2,3]},'115':{card:'assets/photos/asw006-115.jpg',inset:'assets/photos/asw006-115-b.jpg',list:[1,2,3,4,5]},'111':{card:'assets/photos/asw006-111.jpg',inset:'assets/photos/asw006-111-b.jpg',list:[1,2,3,4]},'163':{card:'assets/photos/asw006-163.jpg',inset:'assets/photos/asw006-163-b.jpg',list:[1,2,3,4]},'153':{card:'assets/photos/asw006-153.jpg',inset:'assets/photos/asw006-153-b.jpg',list:[1,2,3,4]},'116':{card:'assets/photos/asw006-116.jpg',inset:'assets/photos/asw006-116-b.jpg',list:[1,2,3,4]}},
  ASW005:{'149':{card:'assets/photos/asw005-149.jpg',inset:'assets/photos/asw005-149-b.jpg',list:[1,2,3,4,5]},'103':{card:'assets/photos/asw005-103.jpg',inset:'assets/photos/asw005-103-b.jpg',list:[1,2,3,4,5,6]},'134':{card:'assets/photos/asw005-134.jpg',inset:'assets/photos/asw005-134-b.jpg',list:[1,2,3,4,5]},'115':{card:'assets/photos/asw005-115.jpg',inset:'assets/photos/asw005-115-b.jpg',list:[1,2,3,4,5]},'163':{card:'assets/photos/asw005-163.jpg',inset:'assets/photos/asw005-163-b.jpg',list:[1,2,3,4,5]},'116':{card:'assets/photos/asw005-116.jpg',inset:'assets/photos/asw005-116-b.jpg',list:[1,2,3,4,5]}}
};
const MOCK_CI={ASW002:'159',ASW010:'134',ASW005:'149'};
function galOf(p,ci){const g=GALLERY[p.sku];return g&&g[p.colors[ci][0]]||null}
function galCi(p){const g=GALLERY[p.sku]||{};const m=MOCK_CI[p.sku];const code=(m&&g[m])?m:(Object.keys(g)[0]||m);return code?p.colors.findIndex(c=>String(c[0])===String(code)):-1}
function galImages(p,ci){
  const g=galOf(p,ci), code=p.colors[ci][0], col=p.colors[ci];
  if(g) return g.list.map(i=>({src:`assets/porte/${p.sku.toLowerCase()}-${code}-${i}.jpg`,alt:`${p.model}, ${col[1]}`}));
  const out=[];['front','back'].forEach(v=>{const mk=mockupOf(p,ci,v);out.push(mk?{src:mk,alt:`${p.model}, ${col[1]}, ${v==='front'?'face':'dos'}`,mock:true}:{svg:garmentSVG(p,col[2],v),alt:`${p.model}, ${col[1]}, ${v==='front'?'face':'dos'}`})});
  return out;
}
function openWorn(src,alt){
  let lb=document.getElementById('wornLb');
  if(!lb){lb=document.createElement('div');lb.id='wornLb';lb.className='worn-lb';lb.innerHTML='<button type="button" class="worn-x" aria-label="Fermer">×</button><img alt="">';document.body.appendChild(lb);
    lb.addEventListener('click',e=>{if(e.target.tagName!=='IMG')lb.classList.remove('open')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('open')},true)}
  const im=lb.querySelector('img');im.src=src;im.alt=alt;lb.classList.add('open');
}

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200)}

function swapCard(shot,p,ci){shot.dataset.ci=ci;const old=shot.querySelector('svg,img.photo');const tmp=document.createElement('div');tmp.innerHTML=cardVisual(p,ci);old.replaceWith(tmp.firstElementChild)}
/* ---------- interactions ---------- */
function bind(){
  $('#filters').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;renderFilters(b.dataset.k);renderGrid(b.dataset.k)});
  $('#grid').addEventListener('click',e=>{
    const d=e.target.closest('.dot');
    if(d){openProduct(d.dataset.sku,{color:+d.dataset.i});return}
    const c=e.target.closest('.card'); if(c){const shot=c.querySelector('.shot');openProduct(c.dataset.sku,{color:+(shot.dataset.ci||0)})}
  });
  $('#gauge')&&$('#gauge').addEventListener('click',e=>{const b=e.target.closest('[data-sku]');if(b)openProduct(b.dataset.sku)});
  $('#heroConfig').addEventListener('click',()=>openProduct('ASW001',{color:2,atelier:true}));
  $('#navConfig').addEventListener('click',()=>openProduct('ASW001',{color:2,atelier:true}));
  $('#pvBack').addEventListener('click',()=>{const pv=$('#pv');if(!pv.classList.contains('fiche-mode')&&!state.direct)backToFiche();else closeProduct()});
  $('#fiche')&&$('#fiche').addEventListener('click',e=>{
    const th=e.target.closest('.f-th'); if(th){ficheShow(+th.dataset.fi);return}
    if(e.target.closest('#fMain')){const on=document.querySelector('.f-th.on');openViewer(on?+on.dataset.fi:0);return}
    const sw=e.target.closest('.f-sw'); if(sw){state.color=+sw.dataset.fci;renderFiche();return}
    if(e.target.closest('#persoGo')){enterAtelier();return}
    if(e.target.closest('[data-fdevis]')){toDevis(`Demande de devis Create Customize Wear IT by ac2m\nModèle : ${state.p.model}, ${state.p.sub} (réf. ${state.p.sku})\nColoris : ${state.p.colors[state.color][1]}`,state.p);return}
  });
  $('#zoomOut').addEventListener('click',()=>focusCamera(true));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#pv').classList.contains('open'))closeProduct()});
  window.addEventListener('popstate',()=>{const h=location.hash;if(h.startsWith('#produit-'))openProduct(h.slice(9));else if($('#pv').classList.contains('open'))closeProduct(false)});
  document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{switchView(b.dataset.view,()=>focusCamera(true))}));
  window.addEventListener('resize',()=>{if($('#pv').classList.contains('open'))focusCamera(false,true)});
  $('#pvRecapBtn').addEventListener('click',e=>{e.preventDefault();$('#recap').scrollIntoView({behavior:reduce?'auto':'smooth'})});

  const panel=$('#panel');
  panel.addEventListener('click',e=>{
    const t=e.target;
    const sw=t.closest('.sw'); if(sw){const r=sw.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,{n:8,spread:40,color:getComputedStyle(sw).backgroundColor});state.color=+sw.dataset.ci;renderStage();renderPanel();return}
    const pl=t.closest('.place'); if(pl){selectPlacement(pl.dataset.pl);return}
    if(t.closest('#allT')){state.showAll=!state.showAll;renderPanel();return}
    const ink=t.closest('[data-ink]'); if(ink){state.marks[state.pl].ink=ink.dataset.ink;state.marks[state.pl].inkPicked=true;renderStage();renderPanel();return}
    if(t.closest('#drop')){$('#file').click();return}
    if(t.closest('#rot')){const m=state.marks[state.pl];m.rot90=!m.rot90;m.ox=0;m.oy=0;renderStage();renderPanel();return}
    if(t.closest('#center')){const m=state.marks[state.pl];m.ox=0;m.oy=0;renderStage();renderPanel();return}
    if(t.closest('#rmMark')){delete state.marks[state.pl];renderStage();renderPanel();return}
    const ed=t.closest('[data-edit]'); if(ed){selectPlacement(ed.dataset.edit);panel.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
    if(t.closest('#devisGo')){feasible(()=>toDevis(recapText(),state.p));return}
    if(t.closest('#copy')&&!t.closest('#copy').dataset.ok){const cbtn=t.closest('#copy');feasible(()=>{cbtn.dataset.ok=1;cbtn.click();delete cbtn.dataset.ok});return}
    if(t.closest('#copy')){const cb=t.closest('#copy').getBoundingClientRect();burst(cb.left+cb.width/2,cb.top+cb.height/2,{n:18,spread:110});const txt=recapText();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Récapitulatif copié')).catch(()=>{prompt('Copiez le récapitulatif :',txt)});return}
  });
  panel.addEventListener('change',e=>{
    const t=e.target;
    if(t.name==='tech'){
      const tech=techList(state.pl)[+t.value];
      if(!state.marks[state.pl]) state.marks[state.pl]=newMark(state.pl);
      state.marks[state.pl].tech=tech; state.hoverTech=null; state.justApplied=state.pl;
      const lab=t.closest('.tech'); if(lab){const r=lab.getBoundingClientRect();burst(r.left+18,r.top+r.height/2,{n:10,spread:60})}
      const v=zoneGeom(state.p,state.pl,tech).view;
      switchView(v,()=>{renderStage();focusCamera(false)}); renderPanel();
      const el=panel.querySelector(`input[name=tech][value="${t.value}"]`); el&&el.focus({preventScroll:true});
    }
    if(t.id==='rmw'){const m=state.marks[state.pl];m.art.removeWhite=t.checked;buildArt(m.art);renderStage();renderPanel()}
  });
  panel.addEventListener('input',e=>{
    const t=e.target;
    if(t.id==='size'){const m=state.marks[state.pl];m.size=+t.value;renderStage();const b=artBox(m,zoneGeom(state.p,m.pl,m.tech));$('#mmOut').textContent=`${Math.round(b.wmm)} × ${Math.round(b.hmm)} mm`}
    if(t.dataset.q){state.qty[t.dataset.q]=Math.max(0,parseInt(t.value)||0);const tot=sizesOf(state.p).reduce((s,z)=>s+(+state.qty[z]||0),0);$('#tot').textContent=tot}
  });
  panel.addEventListener('keydown',e=>{if(e.target.id==='drop'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();$('#file').click()}});
  // survol d'une technique : la zone se met à jour tout de suite sur l'aperçu
  panel.addEventListener('mouseover',e=>{const r=e.target.closest('.tech');if(!r)return;const tech=techList(state.pl)[+r.dataset.ti];if(state.hoverTech===tech)return;state.hoverTech=tech;if(zoneGeom(state.p,state.pl,tech).view===state.view)renderStage()});
  panel.addEventListener('mouseleave',()=>{if(state.hoverTech){state.hoverTech=null;renderStage()}});
  panel.addEventListener('mouseout',e=>{if(e.target.closest('#techs')&&!e.relatedTarget?.closest?.('#techs')&&state.hoverTech){state.hoverTech=null;renderStage()}});
  // import de fichier
  const handleFile=f=>{if(!f)return;if(!/^image\//.test(f.type)){toast('Choisissez une image PNG, JPG, WEBP ou SVG');return}
    const r=new FileReader();r.onload=()=>loadArt(r.result,f.name).then(a=>{state.art=a;const m=state.marks[state.pl];if(m){m.art=a;m.ox=0;m.oy=0}renderStage();renderPanel();toast('Visuel importé')}).catch(()=>toast('Ce fichier ne peut pas être lu. Essayez un PNG ou un JPG.'));r.readAsDataURL(f)};
  panel.addEventListener('change',e=>{
    const inp=e.target; if(!inp.dataset||!inp.dataset.mock)return; const f=inp.files[0]; if(!f)return;
    const r=new FileReader(); r.onload=()=>{const p=state.p, code=p.colors[state.color][0], v=inp.dataset.mock;
      p.mockups=p.mockups||{}; p.mockups[code]=p.mockups[code]||{}; p.mockups[code][v]=r.result;
      p._files=p._files||{}; p._files[code+v]=f.name.replace(/\s+/g,'-').toLowerCase();
      if(state.view!==(v==='back'?'back':'front')) switchView(v==='back'?'back':'front',()=>{renderStage();focusCamera(true)}); else {renderStage();focusCamera(true)}
      toast('Photo chargée pour ce coloris');}; r.readAsDataURL(f);
  });
  panel.addEventListener('click',e=>{if(e.target.closest('#calCopy')){const t=calageConfig();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Configuration copiée')).catch(()=>prompt('Copiez la configuration :',t))}});
  $('#file').addEventListener('change',e=>{handleFile(e.target.files[0]);e.target.value=''});
  panel.addEventListener('dragover',e=>{const d=e.target.closest('#drop');if(d){e.preventDefault();d.classList.add('over')}});
  panel.addEventListener('dragleave',e=>{const d=e.target.closest('#drop');if(d)d.classList.remove('over')});
  panel.addEventListener('drop',e=>{const d=e.target.closest('#drop');if(d){e.preventDefault();d.classList.remove('over');handleFile(e.dataTransfer.files[0])}});
  // glisser le visuel sur l'aperçu
  const svg=$('#stageSvg'); let drag=null;
  const toSvg=(x,y)=>{const pt=svg.createSVGPoint();pt.x=x;pt.y=y;return pt.matrixTransform(svg.getScreenCTM().inverse())};
  let zdrag=null;
  svg.addEventListener('pointerdown',e=>{
    if(CALAGE&&!e.target.closest('[data-mark]')){
      const s=toSvg(e.clientX,e.clientY), p=state.p; p.zones=p.zones||{};
      if(state.pl==='md'||state.pl==='mg'){
        const pt=[Math.round(state.pl==='mg'?600-s.x:s.x),Math.round(s.y)];
        const cur=sleeveAxis(p,'md'); const z=p.zones.md||{a:cur.a,b:cur.b};
        z[calStep]=pt; p.zones.md={a:z.a,b:z.b}; calStep=calStep==='a'?'b':'a';
        renderStage(); toast(calStep==='b'?'Épaule placée, cliquez sur le poignet':'Poignet placé');
        return;
      }
      const tech=(state.marks[state.pl]&&state.marks[state.pl].tech)||defaultTech(state.pl);
      const z=zoneGeom(p,state.pl,tech);
      zdrag={sx:s.x,sy:s.y,cx:z.cx,top:z.cy-z.hmm*S/2}; svg.setPointerCapture(e.pointerId); e.preventDefault(); return;
    }
    const g=e.target.closest('[data-mark]'); if(!g)return;
    const m=state.marks[g.dataset.mark]; if(!m)return;
    if(state.pl!==m.pl){state.pl=m.pl;renderPanel()}
    const z=zoneGeom(state.p,m.pl,m.tech); const s=toSvg(e.clientX,e.clientY);
    drag={m,z,sx:s.x,sy:s.y,ox:m.ox,oy:m.oy}; svg.setPointerCapture(e.pointerId); e.preventDefault();
  });
  svg.addEventListener('pointermove',e=>{
    if(zdrag){const s=toSvg(e.clientX,e.clientY);state.p.zones[state.pl]={cx:Math.round(zdrag.cx+s.x-zdrag.sx),top:Math.round(zdrag.top+s.y-zdrag.sy)};if(!zdrag.pending){zdrag.pending=true;requestAnimationFrame(()=>{if(zdrag)zdrag.pending=false;renderStage()})}return}
    if(!drag)return; const s=toSvg(e.clientX,e.clientY); let dx=s.x-drag.sx, dy=s.y-drag.sy;
    const r=-drag.z.rot*Math.PI/180; const lx=dx*Math.cos(r)-dy*Math.sin(r), ly=dx*Math.sin(r)+dy*Math.cos(r);
    drag.m.ox=drag.ox+lx; drag.m.oy=drag.oy+ly;
    if(!drag.pending){drag.pending=true;requestAnimationFrame(()=>{if(drag){drag.pending=false;renderStage()}})}
  });
  const end=()=>{if(zdrag){zdrag=null;renderStage()}if(drag){drag=null;renderStage();renderPanel()}};
  svg.addEventListener('pointerup',end); svg.addEventListener('pointercancel',end);
  svg.setAttribute('tabindex','0');
  if(CALAGE){svg.addEventListener('pointermove',e=>{const s=toSvg(e.clientX,e.clientY);$('#zoneHint').textContent=`Calage : x ${Math.round(s.x)}, y ${Math.round(s.y)}`})}
  svg.addEventListener('keydown',e=>{const m=state.marks[state.pl];if(!m)return;const st=e.shiftKey?10:2;const k={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(!k)return;e.preventDefault();m.ox+=k[0];m.oy+=k[1];renderStage()});
}

/* ---------- mouvement ---------- */
function burst(x,y,o={}){
  if(reduce)return;
  const n=o.n||14, spread=o.spread||80, color=o.color||getComputedStyle(document.documentElement).getPropertyValue('--brand').trim()||'#E5097F';
  const ring=document.createElement('span');ring.className='ring';ring.style.borderColor=color;document.body.appendChild(ring);
  ring.animate([{transform:`translate(${x}px,${y}px) scale(.4)`,opacity:.9},{transform:`translate(${x}px,${y}px) scale(${spread/7})`,opacity:0}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>ring.remove();
  for(let i=0;i<n;i++){
    const el=document.createElement('span');el.className='spark'+(i%3===0?' dot':'');el.style.background=color;document.body.appendChild(el);
    const ang=Math.PI*2*i/n+Math.random()*.5, dist=spread*(.55+Math.random()*.6), deg=ang*180/Math.PI;
    el.animate([{transform:`translate(${x}px,${y}px) rotate(${deg}deg) scaleX(.3)`,opacity:1},{transform:`translate(${x+Math.cos(ang)*dist}px,${y+Math.sin(ang)*dist}px) rotate(${deg}deg) scaleX(1)`,opacity:0}],{duration:600+Math.random()*300,easing:'cubic-bezier(.15,.8,.25,1)'}).onfinish=()=>el.remove();
  }
}
function animateMark(pl){
  const g=document.querySelector(`#stageSvg [data-mark="${pl}"] .mk-in`); if(!g||reduce)return;
  g.style.transformBox='fill-box'; g.style.transformOrigin='center';
  g.animate([{transform:'scale(.55)',opacity:0,filter:'blur(6px)'},{transform:'scale(1.06)',opacity:1,filter:'blur(0)',offset:.7},{transform:'scale(1)',opacity:1}],{duration:700,easing:'cubic-bezier(.2,.85,.2,1)'});
  const r=g.getBoundingClientRect(); if(r.width) burst(r.left+r.width/2,r.top+r.height/2,{n:16,spread:Math.min(160,r.width*.9)});
}
let revealIO=null;
function observeReveal(){
  const els=document.querySelectorAll('.reveal:not(.in)');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  if(!revealIO) revealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(e=>revealIO.observe(e));
}
function initMotion(){
  if(reduce)return;
  let cur=null;
  const reset=el=>{el.classList.remove('tilting');el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const el=e.target.closest('[data-tilt]');
    if(cur&&cur!==el){reset(cur);cur=null}
    if(el){cur=el;const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      el.classList.add('tilting');el.style.setProperty('--ry',((px-.5)*9).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-py)*8).toFixed(2)+'deg');
      el.style.setProperty('--mx',(px*100).toFixed(1)+'%');el.style.setProperty('--my',(py*100).toFixed(1)+'%');
      if(el.dataset.light)lightTile(el,px,py)}
    // boutons aimantés
    const b=e.target.closest('.btn');
    document.querySelectorAll('.btn.mag').forEach(x=>{if(x!==b){x.classList.remove('mag');x.style.transform=''}});
    if(b&&!b.closest('.pv-bar')){const r=b.getBoundingClientRect();b.classList.add('mag');b.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`}
  },{passive:true});
  document.addEventListener('pointerleave',()=>{if(cur){reset(cur);cur=null}});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-burst]');if(b){const r=b.getBoundingClientRect();burst(e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)}});
}

/* ---------- finitions signature ---------- */
const SIGNATURE=[
  {id:'flex',name:'Flex',tag:'Le plus demandé',desc:'Un film découpé au millimètre puis thermocollé : des lignes nettes et une finition satinée qui accroche la lumière.',bg:'#1E1A1D',tech:'Flex'},
  {id:'gauf',name:'Gaufrage',tag:'Ton sur ton',desc:'Votre logo pressé dans la matière, en relief, sans encre. Une signature discrète et très haut de gamme.',bg:'#D8CCBE',tech:'Embossage'},
  {id:'velours',name:'Flocage velours',tag:'Toucher doux',desc:'Des fibres floquées, posées par transfert thermique : un léger relief, une texture veloutée et des couleurs mates très profondes.',bg:'#E9E5E7',tech:'Flocage velours'}
];
function tileSVG(t){
  const id='t_'+t.id, L='assets/logo-wearit.png';
  const light=`<feDistantLight class="lt" azimuth="225" elevation="45"/>`;
  let f='',logo='';
  if(t.id==='flex'){
    f=`<filter id="${id}" x="-10%" y="-10%" width="120%" height="130%"><feFlood flood-color="#fff"/><feComposite in2="SourceAlpha" operator="in" result="w"/><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".9" specularExponent="14" lighting-color="#fff" result="s">${light}</feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComponentTransfer in="w" result="w2"><feFuncR type="linear" slope=".86"/><feFuncG type="linear" slope=".86"/><feFuncB type="linear" slope=".88"/></feComponentTransfer><feOffset in="SourceAlpha" dy="2" result="o"/><feGaussianBlur in="o" stdDeviation="2" result="ob"/><feFlood flood-color="#000" flood-opacity=".5"/><feComposite in2="ob" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w2"/><feMergeNode in="s2"/></feMerge></filter>`;
  } else if(t.id==='gauf'){
    f=`<filter id="${id}" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="b"/><feDiffuseLighting in="b" surfaceScale="5" diffuseConstant="1.15" lighting-color="${t.bg}" result="d">${light}</feDiffuseLighting><feComposite in="d" in2="SourceAlpha" operator="in" result="d2"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".35" specularExponent="18" lighting-color="#fff" result="s">${light}</feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feMerge><feMergeNode in="d2"/><feMergeNode in="s2"/></feMerge></filter>`;
  } else {
    f=`<filter id="${id}" x="-10%" y="-10%" width="120%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="fz"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.6 0 0 0 1.35" result="grain"/><feComposite in="fz" in2="grain" operator="in" result="g1"/><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="2" specularConstant=".28" specularExponent="4" lighting-color="#fff" result="s">${light}</feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feOffset in="SourceAlpha" dy="1.5" result="o"/><feGaussianBlur in="o" stdDeviation="1.5" result="ob"/><feFlood flood-color="#5a0030" flood-opacity=".35"/><feComposite in2="ob" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="g1"/><feMergeNode in="s2"/></feMerge></filter>`;
  }
  return `<svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${f}
    <radialGradient id="${id}v" cx=".5" cy=".42" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>
    <rect width="600" height="480" fill="${t.bg}"/>
    <rect width="600" height="480" filter="url(#fNoise)" opacity="${lum(t.bg)>.5?.1:.22}"/>
    <rect width="600" height="480" fill="url(#pWale)"/>
    <path d="M-10 430 C 160 418 440 444 610 428" stroke="${lum(t.bg)>.5?'#00000033':'#ffffff33'}" stroke-width="2" stroke-dasharray="7 5" fill="none"/>
    <image href="${L}" x="150" y="105" width="300" height="174" preserveAspectRatio="xMidYMid meet" filter="url(#${id})"/>
    <rect width="600" height="480" fill="url(#${id}v)"/></svg>`;
}
function renderTiles(){
  const box=$('#tiles'); if(!box)return;
  box.innerHTML=SIGNATURE.map((t,i)=>`<article class="tile reveal" data-tilt data-light="1" style="--d:${i*.1}s">
    <div class="demo">${tileSVG(t)}<span class="tag">${t.tag}</span></div>
    <div class="body"><h3>${t.name}</h3><p>${t.desc}</p>
    <div class="go">${t.tech?`<button class="btn small" type="button" data-try="${t.tech}" data-burst>Essayer sur un sweat</button>`:`<span class="note">Disponible sur demande, parlez-en à votre conseiller.</span>`}</div></div></article>`).join('');
  box.addEventListener('click',e=>{const b=e.target.closest('[data-try]');if(b)setTimeout(()=>openProduct('ASW001',{color:2,tech:b.dataset.try}),220)});
  observeReveal();
}
function lightTile(el,px,py){
  const az=(Math.atan2(py-.5,px-.5)*180/Math.PI+360)%360, el2=60-Math.min(30,Math.hypot(px-.5,py-.5)*60);
  el.querySelectorAll('.lt').forEach(l=>{l.setAttribute('azimuth',az.toFixed(1));l.setAttribute('elevation',el2.toFixed(1))});
}

/* ---------- logo 3D du hero ---------- */
function initLogo(){
  const box=$('#logo3d'), tilt=$('#logoTilt'), stage=$('#logoStage'); if(!box)return;
  const N=reduce?0:14, src='assets/logo-wearit.png';
  let h='';
  for(let i=N;i>=1;i--){const b=(0.28+0.4*(1-i/N)).toFixed(2);h+=`<img class="layer" src="${src}" alt="" style="--b:${b};transform:translateZ(${-i*2.2}px)">`}
  h+=`<img class="face" src="${src}" alt="Create Customize Wear IT by ac2m">`;
  box.innerHTML=h;
  if(reduce)return;
  const hero=document.querySelector('.hero');
  let tx=0,ty=0,cx=0,cy=0,raf=0,active=false;
  const loop=()=>{cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
    tilt.style.setProperty('--ry',(cx*22).toFixed(2)+'deg');tilt.style.setProperty('--rx',(-cy*18).toFixed(2)+'deg');
    // ombre portée à l'opposé de la « lumière » (le curseur)
    stage.style.setProperty('--lx',(-cx*26).toFixed(1));stage.style.setProperty('--ly',(10-cy*22).toFixed(1));
    if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001||active)raf=requestAnimationFrame(loop);else raf=0};
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=stage.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width*.8)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height*.8)));
    const hr=hero.getBoundingClientRect();hero.style.setProperty('--hx',(e.clientX-hr.left)+'px');hero.style.setProperty('--hy',(e.clientY-hr.top)+'px');
    active=true;tilt.classList.add('live');if(!raf)raf=requestAnimationFrame(loop)});
  hero.addEventListener('pointerleave',()=>{tx=0;ty=0;active=false;tilt.classList.remove('live');if(!raf)raf=requestAnimationFrame(loop)});
  tilt.addEventListener('pointerenter',()=>stage.style.setProperty('--glow','.7'));
  tilt.addEventListener('pointerleave',()=>stage.style.setProperty('--glow','.35'));
  tilt.addEventListener('click',e=>{
    const f=tilt.querySelector('.logo3d');
    f.animate([{transform:'scale(1)'},{transform:'scale(.9) translateZ(-30px)'},{transform:'scale(1.08) translateZ(40px)'},{transform:'scale(1)'}],{duration:900,easing:'cubic-bezier(.2,.9,.25,1)'});
    f.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(360deg)'}],{duration:1100,easing:'cubic-bezier(.6,0,.2,1)',composite:'add'});
    burst(e.clientX,e.clientY,{n:26,spread:180});
  });
}
/* ---------- curseur suiveur ---------- */
function initCursor(){
  if(reduce||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const ring=document.createElement('div'),dot=document.createElement('div');ring.className='cursor-ring';dot.className='cursor-dot';document.body.append(ring,dot);
  let x=-100,y=-100,rx=-100,ry=-100;
  document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`;ring.classList.add('on');dot.classList.add('on');
    ring.classList.toggle('big',!!e.target.closest('a,button,label,[data-tilt],input,select,summary'))},{passive:true});
  document.addEventListener('pointerleave',()=>{ring.classList.remove('on');dot.classList.remove('on')});
  (function loop(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)})();
}

/* ---------- bandeau éco : feuilles, titre magique, compteurs ---------- */
/* ---------- lancement : univers, offres, devis ---------- */
const UNIVERS=[
  {name:'Broderie',img:'broderie',c:'#E5097F',desc:'Le logo est cousu fil à fil dans le textile.',for:'Un rendu premium, en léger relief, qui tient lavage après lavage.',t:['Logos et textes courts','Poitrine, manche, nuque','Variantes : 3D, contour, quadri, écusson brodé'],tryT:'Broderie',sel:'Broderie'},
  {name:'Sérigraphie',img:'serigraphie',c:'#7FB7FF',desc:'L’encre est déposée à travers un écran, une couleur après l’autre.',for:'Des couleurs franches et couvrantes, avec une excellente tenue.',t:['Aplats et logos en quelques couleurs','Grands formats, face et dos','Séries'],tryT:'Impression textile',sel:'Sérigraphie'},
  {name:'Impression numérique',img:'dtg',c:'#BED678',desc:'Le visuel est imprimé directement dans les fibres du vêtement (DTG).',for:'Couleurs illimitées, dégradés et photos, avec un toucher doux.',t:['Visuels détaillés et photos','Dégradés','Petites séries'],tryT:'Impression directe (DTG)',sel:'Impression numérique (DTG)'},
  {name:'Transfert',img:'transfert',c:'#FFC56B',desc:'Le visuel est imprimé sur un film, puis pressé à chaud sur le textile.',for:'Un rendu net et précis, même sur les petits détails.',t:['Logos multicolores','Détails fins','Variantes : flex, flex spécial, transfert 3D'],tryT:'Transfert numérique',sel:'Transfert'},
  {name:'Flocage velours',img:'flocage',c:'#C9A2FF',desc:'Des fibres floquées sont posées par transfert thermique.',for:'Un léger relief, un toucher velouté et des couleurs mates très profondes.',t:['Logos et typographies','Effet matière haut de gamme','Couleurs unies'],tryT:'Flocage velours',sel:'Flocage velours'}
];
function renderUnivers(){
  const box=$('#univers'); if(!box)return;
  box.innerHTML=UNIVERS.map((u,i)=>`<article class="uni reveal${u.ready?'':' no-img'}" style="--u:${u.c};--d:${i*.08}s;${u.ready?`--img:url(../assets/ambiance/${u.img}.jpg)`:''}" tabindex="0">
    <div class="u-bg" aria-hidden="true"></div>
    <h3 class="u-title"><span>${u.name}</span></h3>
    <div class="u-side"><p class="u-desc">${u.desc} <b>${u.for}</b></p>
    <p class="u-list"><em>Idéal pour</em> ${u.t.map(x=>esc(x)).join('<i>·</i>')}</p>
    <div class="u-go"><button class="btn small light" type="button" data-try="${u.tryT}" data-burst>Essayer</button><button class="u-link" type="button" data-univers="${u.sel}">Demander conseil</button></div></div></article>`).join('');
  box.addEventListener('pointermove',e=>{const a=e.target.closest('.uni');if(!a)return;const r=a.getBoundingClientRect();a.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');a.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')});
  box.addEventListener('click',e=>{
    const b=e.target.closest('[data-try]'); if(b){setTimeout(()=>openProduct('ASW001',{color:2,tech:b.dataset.try}),220);return}
    const u=e.target.closest('[data-univers]'); if(u){const s=$('#fUnivers'); if(s)s.value=u.dataset.univers; goForm()}
  });
  observeReveal();
}
function goForm(focusSel){
  const f=$('#devisForm'); if(!f)return;
  $('#projet').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  f.classList.remove('flash'); void f.offsetWidth; f.classList.add('flash');
  if(focusSel) setTimeout(()=>{const el=$(focusSel); el&&el.focus({preventScroll:true})},700);
}
function toDevis(txt,p){
  closeProduct();
  const m=$('#fMsg'); if(m) m.value=txt+(m.value&&!m.value.startsWith('Demande de devis')?'\n\n'+m.value:'');
  const o=$('#fOrigine'); if(o) o.value='Outil de personnalisation';
  const map={hoodie:'Hoodie',crew:'Sweat col rond',capri:'Sweat col rond',zip:'Sweat col rond',tee:'T-shirt',polo:'Polo'};
  const v=p&&map[p.cat||p.family||p.type]; if(v){const c=document.querySelector(`#fVet input[value="${v}"]`); if(c)c.checked=true}
  setTimeout(()=>{goForm('[name="Nom"]');toast('Votre configuration est ajoutée à la demande')},120);
}
const CIBLES={
  entreprises:{k:'Habillez votre entreprise à votre image.',v:'Entreprise'},
  agences:{k:'Votre créativité mérite les meilleures finitions.',v:'Agence de communication'},
  marques:{k:'Créez votre propre signature textile.',v:'Marque ou créateur'}
};
function initProjet(){
  const q=new URLSearchParams(location.search);
  const c=CIBLES[(q.get('cible')||'').toLowerCase()];
  if(c){$('#heroKicker').textContent=c.k; const r=document.querySelector(`#fCible input[value="${c.v}"]`); if(r)r.checked=true; const o=$('#fOrigine'); if(o)o.value='Site, page '+q.get('cible')}
  if(q.get('merci')){const s=$('#projet');s.classList.add('sent');$('#merci').hidden=false;setTimeout(()=>s.scrollIntoView(),50)}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-model]');if(!b)return;e.stopPropagation();const p=DATA.products.find(x=>x.sku===b.dataset.model);if(!p)return;const ci=Math.max(0,p.colors.findIndex(c=>String(c[0])===b.dataset.col));openProduct(p.sku,{color:ci})});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-offre]');if(!b)return;const s=$('#fOffre');if(s)s.value=b.dataset.offre;goForm()});
  const d=$('#fDate'); if(d){const t=new Date();t.setDate(t.getDate()+7);d.min=t.toISOString().slice(0,10)}
  const f=$('#devisForm');
  if(f){
    const file=$('#fFile');
    file&&file.addEventListener('change',()=>{const x=file.files[0];if(x&&x.size>5*1024*1024){toast('Fichier trop lourd : 5 Mo maximum');file.value=''}});
    f.addEventListener('submit',e=>{
      if(!f.checkValidity()){e.preventDefault();f.reportValidity();return}
      const b=$('#fSend'); b.textContent='Envoi en cours…'; b.disabled=true;
    });
  }
  // CTA mobile : visible après le hero, caché sur le formulaire
  const m=$('#mCta'), hero=document.querySelector('.hero'), pj=$('#projet');
  if(m&&'IntersectionObserver' in window){
    let pastHero=false,onForm=false; const upd=()=>m.classList.toggle('show',pastHero&&!onForm);
    new IntersectionObserver(es=>{es.forEach(x=>{pastHero=!x.isIntersecting});upd()}).observe(hero);
    new IntersectionObserver(es=>{es.forEach(x=>{onForm=x.isIntersecting});upd()},{threshold:.05}).observe(pj);
  }
}

function initBlimp(){
  const b=document.getElementById('blimp'); if(!b) return; if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const svg=b.querySelector('.blimp-svg'); let raf=0;
  const hero=b.closest('.hero')||document;
  hero.addEventListener('pointermove',e=>{ if(raf) return; raf=requestAnimationFrame(()=>{raf=0;
    const r=b.getBoundingClientRect(), dx=(e.clientX-(r.left+r.width/2))/r.width, dy=(e.clientY-(r.top+r.height/2))/r.height;
    const k=Math.max(-1,Math.min(1,dx)), l=Math.max(-1,Math.min(1,dy));
    svg.style.setProperty('--tx',(k*14).toFixed(1)+'px'); svg.style.setProperty('--ty',(l*8).toFixed(1)+'px'); svg.style.setProperty('--tr',(-k*2.2).toFixed(2)+'deg');
  })});
  hero.addEventListener('pointerleave',()=>{['--tx','--ty','--tr'].forEach(v=>svg.style.removeProperty(v))});
}

/* ---------- Showroom plein écran : vêtements portés (v45) ---------- */
function initShowroom(){
  const S=document.getElementById('showroom'); if(!S)return;
  const L='assets/look/';
  const DEF=[
    {sku:'ASW007',ci:'103',pl:'face',main:L+'sr-tulum-f.webp',back:L+'sr-tulum-d.webp',vars:{'134':{main:L+'sr-tulum-f-134.webp',back:L+'sr-eri-d.webp'},'143':{main:L+'sr-tulum-f-143.webp',back:L+'sr-homme-d-143.webp'},'149':{main:L+'sr-tulum-f-149.webp',back:L+'sr-homme-d-149.webp'},'115':{main:L+'sr-tulum-f-115.webp',back:L+'sr-homme-d-115.webp'},'111':{main:L+'sr-tulum-f-111.webp',back:L+'sr-homme-d-111.webp'},'163':{main:L+'sr-tulum-f-163.webp',back:L+'sr-homme-d-163.webp'},'153':{main:L+'sr-tulum-f-153.webp',back:L+'sr-homme-d-153.webp'},'116':{main:L+'sr-tulum-f-116.webp',back:L+'sr-homme-d-116.webp'}}},
    {sku:'ASW010',ci:'134',pl:'md',main:L+'sr-eri-f.webp',back:L+'sr-eri-d.webp',vars:{'103':{main:L+'sr-eri-f-103.webp',back:L+'sr-tulum-d.webp'},'143':{main:L+'sr-eri-f-143.webp',back:L+'sr-homme-d-143.webp'},'115':{main:L+'sr-eri-f-115.webp',back:L+'sr-homme-d-115.webp'},'111':{main:L+'sr-eri-f-111.webp',back:L+'sr-homme-d-111.webp'},'153':{main:L+'sr-eri-f-153.webp',back:L+'sr-homme-d-153.webp'},'116':{main:L+'sr-eri-f-116.webp',back:L+'sr-homme-d-116.webp'}}},
    {name:'Blanc',sub:'Sweat à capuche · Lookbook',hex:'#f2f0ee',main:L+'look-blanc.webp',tag:'Logo brodé côté cœur',desc:'Une broderie magenta nette et lumineuse sur un molleton blanc.',chips:['Broderie','Poitrine côté cœur','Molleton']},
    {name:'Camel',sub:'Sweat à capuche · Lookbook',hex:'#b08a5e',main:L+'look-beige.webp',tag:'Logo brodé côté cœur',desc:'Le magenta de votre logo ressort sur un camel chaud.',chips:['Broderie','Poitrine côté cœur','Molleton']}
  ];
  const TECHS=[['Broderie','Broderie',''],['Transfert numérique','Transfert DTF','dtf']];
  const PLS=[['pg','Cœur'],['face','Face'],['dos','Dos'],['md','Manche']];
  const slides=DEF.map(d=>{if(!d.sku)return Object.assign({cols:null,cur:0},d);
    const p=DATA.products.find(x=>x.sku===d.sku);if(!p)return null;
    const cols=p.colors.map((c,i)=>({ci:c[0],name:c[1],hex:c[2],i}));
    return Object.assign({p,cols,cur:Math.max(0,cols.findIndex(c=>c.ci===d.ci)),name:p.model,sub:p.sub},d)}).filter(Boolean);
  const q=s=>S.querySelector(s), bgs=[...S.querySelectorAll('.sr-bg')], word=q('.sr-word'), prod=q('.sr-prod'), flo=q('.sr-float');
  let idx=0, front=0, tech='Broderie', pl='pg', timer=null, busy=false, touched=false;
  const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
  const toHex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const lumi=a=>(a[0]*.299+a[1]*.587+a[2]*.114)/255;
  function tone(hex){const c=hx(hex),L=lumi(c);
    if(L<.06)return{a:'#3a0a26',b:'#0c0308',glow:'#E5097F',word:'rgba(229,9,127,.16)'};
    const a=mix(c,[10,5,12],.38+L*.42), b=mix(c,[6,3,8],.86);
    const glow=L>.7?toHex(mix([229,9,127],c,.55)):toHex(mix(c,[255,255,255],.22));
    return{a:toHex(a),b:toHex(b),glow,word:L>.7?'rgba(255,255,255,.08)':`rgba(${mix(c,[255,255,255],.35).map(Math.round).join(',')},.13)`}}
  const hexOf=s=>s.cols?s.cols[s.cur].hex:s.hex;
  function paintBg(t,ox,oy,instant){
    const back=bgs[front],next=bgs[1-front];
    next.style.setProperty('--a',t.a);next.style.setProperty('--b',t.b);
    S.style.setProperty('--glow',t.glow);S.style.setProperty('--wordc',t.word);
    next.style.transition='none';next.style.zIndex=2;back.style.zIndex=1;
    if(instant||reduce){next.style.clipPath='none';front=1-front;return}
    next.style.clipPath=`circle(0% at ${ox}% ${oy}%)`;next.getBoundingClientRect();
    next.style.transition='clip-path 1.05s cubic-bezier(.7,0,.2,1)';next.style.clipPath=`circle(150% at ${ox}% ${oy}%)`;
    front=1-front;
  }
  const SPOOL=c=>`<svg viewBox="0 0 100 100"><defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#7a5636"/><stop offset=".5" stop-color="#d9b48a"/><stop offset="1" stop-color="#6b4a2c"/></linearGradient><linearGradient id="st" x1="0" x2="1"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".45" stop-color="${c}"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity=".7"/></linearGradient></defs><rect x="6" y="6" width="68" height="12" rx="6" fill="url(#sw)"/><rect x="14" y="18" width="52" height="64" fill="url(#st)"/>${Array.from({length:13},(_,i)=>`<path d="M14 ${21+i*4.8} H66" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`).join('')}<rect x="6" y="82" width="68" height="12" rx="6" fill="url(#sw)"/><path d="M66 40 C 90 46, 84 80, 98 96" stroke="${c}" stroke-width="1.6" fill="none"/></svg>`;
  const BUTTON=c=>`<svg viewBox="0 0 80 80"><defs><radialGradient id="bt" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".75"/></radialGradient></defs><circle cx="40" cy="40" r="36" fill="url(#bt)"/><circle cx="40" cy="40" r="27" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="2"/><g fill="rgba(0,0,0,.45)"><circle cx="32" cy="32" r="4.5"/><circle cx="48" cy="32" r="4.5"/><circle cx="32" cy="48" r="4.5"/><circle cx="48" cy="48" r="4.5"/></g></svg>`;
  const NEEDLE=c=>`<svg viewBox="0 0 140 60"><defs><linearGradient id="nd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4f4f6"/><stop offset=".5" stop-color="#9aa0a8"/><stop offset="1" stop-color="#e6e7ea"/></linearGradient></defs><path d="M6 30 L112 26 Q122 26 124 30 Q122 34 112 34 Z" fill="url(#nd)"/><ellipse cx="114" cy="30" rx="6" ry="1.6" fill="#2a2a2e"/><path d="M114 30 C 130 10, 140 50, 120 56 S 70 40, 60 58" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
  const PATCH=c=>`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${c}"/><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/><circle cx="50" cy="50" r="39" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/><text x="50" y="58" text-anchor="middle" font-family="Montserrat,Arial" font-weight="800" font-size="22" fill="#fff">ac2m</text><text x="50" y="35" text-anchor="middle" font-family="Montserrat,Arial" font-weight="700" font-size="7.5" letter-spacing="1.6" fill="#fff" opacity=".85">WEAR IT</text></svg>`;
  let uq=0; const U=svg=>{const k='u'+(++uq)+'_';return svg.replace(/id="([^"]+)"/g,'id="'+k+'$1"').replace(/url\(#([^)]+)\)/g,'url(#'+k+'$1)')};
  const LAYOUT=[[33,26,PATCH,80,.9,-14],[69,20,SPOOL,74,.55,10],[71,84,BUTTON,50,1.1,0],[44,14,BUTTON,28,.35,0],[46,80,NEEDLE,120,.75,-18],[97,40,SPOOL,46,1.3,-8],[4,94,BUTTON,34,.6,0]];
  function floaters(t){
    [...flo.children].forEach(o=>{o.classList.add('out');setTimeout(()=>o.remove(),700)});
    const rot=idx*37;
    LAYOUT.forEach(([x,y,fn,w,d,r],k)=>{const el=document.createElement('div');el.className='sr-fl';
      const c=fn===PATCH?'#E5097F':(k%2?t.glow:'#E5097F');
      el.innerHTML=U(fn(c));el.style.cssText=`left:${x}%;top:${y}%;width:${w}px;--d:${d};--r:${r+((rot*(k+1))%30-15)}deg;--fd:${5+k*.9}s;--dl:${.15+k*.07}s`;
      flo.appendChild(el);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')))});
  }
  function opts(){
    const s=slides[idx],p=s.p; pl=s.pl||'pg';
    const pz=p&&((p.placements&&p.placements[pl])||DATA.placements[pl]); const names=pz?new Set(pz.techs.map(t=>t[0])):null;
    const okT=TECHS.filter(x=>(!x[2]||(s.tv&&s.tv[x[2]]&&Object.keys(s.tv[x[2]]).length))&&(!names||names.has(x[0])));
    if(!okT.find(x=>x[0]===tech))tech=okT[0]?okT[0][0]:''; const tg=q('.sr-p-tech'); if(tg)tg.hidden=!okT.length;
    if(q('[data-k="tech"]'))q('[data-k="tech"]').innerHTML=okT.map(([k,l])=>`<button type="button" role="radio" aria-checked="${k===tech}" data-v="${esc(k)}">${l}</button>`).join('');
    q('[data-sr-go]').innerHTML=p?'<span>Voir le rendu dans <b>AC2MAKE</b></span><i>→</i>':'<span>Choisir mon <b>modèle</b></span><i>→</i>';
  }
  function dots(){const s=slides[idx],g=q('.sr-dots').closest('.sr-p-g');
    if(!s.cols){g.hidden=true;return} g.hidden=false;
    q('.sr-dots').innerHTML=s.cols.map((c,i)=>`<button type="button" role="radio" aria-checked="${i===s.cur}" aria-label="${esc(c.name)}" title="${esc(c.name)}" style="--c:${c.hex}" data-i="${i}"></button>`).join('');
    q('.sr-p-cn').textContent=s.cols[s.cur].name;
  }
  function fig(src,cls,dir){const im=new Image();im.src=src;im.alt='';im.decoding='async';im.className=cls+(/sr-eri-f/.test(src)?' topfade':'')+' '+(dir>0?'pre-r':dir<0?'pre-l':'pre-fade');prod.appendChild(im);
    const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>im.classList.remove('pre-fade','pre-r','pre-l')));im.complete?go():im.onload=go;return im}
  const imgOf=s=>{const ci=s.cols?s.cols[s.cur].ci:null,tk=(TECHS.find(x=>x[0]===tech)||[])[2],tv=tk&&s.tv&&s.tv[tk]&&s.tv[tk][ci],v=tv||(s.vars&&ci&&s.vars[ci])||{};return{main:v.main||s.main,back:v.back!==undefined?v.back:s.back}};
  let shown={};
  function setProd(dir){const s=slides[idx],I=imgOf(s);shown=I;
    [...prod.children].forEach(o=>{o.classList.add(dir>0?'out-l':dir<0?'out-r':'fade');setTimeout(()=>o.remove(),800)});
    if(I.back)fig(I.back,'sr-im sr-back',dir);
    const m=fig(I.main,'sr-im sr-main',dir); m.alt=s.p?`${s.name} porté, coloris ${s.cols[s.cur].name}`:`Sweat à capuche ${s.name.toLowerCase()} porté, logo brodé`;
  }
  function text(){const s=slides[idx],p=s.p;
    q('.sr-num').textContent=String(idx+1).padStart(2,'0'); q('.sr-sub').textContent=s.sub;
    q('.sr-name').textContent=s.name; q('.sr-p-model').textContent=s.name;
    if(p){const f0=(p.feat&&p.feat[0])||'',s0=f0.split(',')[0];q('.sr-tag').textContent=s0.length<14?f0:s0;
      q('.sr-desc').textContent=(p.feat||[]).slice(1,3).join('. ')+'.';
      q('.sr-chips').innerHTML=[p.gsm?p.gsm+' g/m²':'',...String(p.comp).split(',').map(x=>x.trim()),p.sizes?('Tailles '+p.sizes):''].filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
      q('[data-sr-fiche]').textContent='Voir le modèle';
    } else {q('.sr-tag').textContent=s.tag;q('.sr-desc').textContent=s.desc;q('.sr-chips').innerHTML=s.chips.map(x=>`<li>${esc(x)}</li>`).join('');q('[data-sr-fiche]').textContent='Voir la collection'}
    word.innerHTML=[...s.name.toUpperCase()].map((ch,i)=>`<span style="--i:${i}">${ch===' '?'&nbsp;':esc(ch)}</span>`).join('');
    S.querySelectorAll('.sr-tabs button').forEach((b,i)=>b.setAttribute('aria-current',i===idx?'true':'false'));
    const cp=q('.sr-copy'); cp.classList.remove('swap'); void cp.offsetWidth; cp.classList.add('swap');
    word.classList.remove('swap'); void word.offsetWidth; word.classList.add('swap');
  }
  function show(i,dir){
    if(busy)return; busy=true; setTimeout(()=>busy=false,750);
    idx=(i+slides.length)%slides.length; const t=tone(hexOf(slides[idx]));
    paintBg(t,dir>0?100:dir<0?0:62,55,dir===null);
    setProd(dir||0); dots(); opts(); text(); floaters(t); restart();
  }
  function recolor(origin){const s=slides[idx],t=tone(hexOf(s));paintBg(t,origin[0],origin[1],false);
    const I=imgOf(s); if(I.main!==shown.main||I.back!==shown.back)setProd(0);
    flo.querySelectorAll('.sr-fl').forEach((el,k)=>{if(k%2)el.innerHTML=U(LAYOUT[k][2](t.glow))});dots()}
  function restart(){clearTimeout(timer);const bar=q('.sr-tabs [aria-current="true"] i');
    if(bar){bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''}
    S.classList.toggle('sr-manual',touched);
    if(reduce||touched||S.matches(':hover'))return;
    timer=setTimeout(()=>show(idx+1,1),7000)}
  q('.sr-tabs').innerHTML=slides.map((s,i)=>`<li><button type="button" data-i="${i}"><span>${String(i+1).padStart(2,'0')}</span>${esc(s.name)}<i></i></button></li>`).join('');
  S.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S.contains(b))return;
    touched=true;clearTimeout(timer);
    if(b.closest('.sr-tabs')){const i=+b.dataset.i;if(i!==idx)show(i,i>idx?1:-1)}
    else if(b.hasAttribute('data-sr-next'))show(idx+1,1);
    else if(b.hasAttribute('data-sr-prev'))show(idx-1,-1);
    else if(b.closest('.sr-dots')){const s=slides[idx],i=+b.dataset.i;if(i===s.cur)return;s.cur=i;
      const r=b.getBoundingClientRect(),R=S.getBoundingClientRect();recolor([(r.left+r.width/2-R.left)/R.width*100,(r.top+r.height/2-R.top)/R.height*100])}
    else if(b.closest('[data-k="tech"]')){tech=b.dataset.v;opts();const I=imgOf(slides[idx]);if(I.main!==shown.main||I.back!==shown.back)setProd(0)}
    else if(b.closest('[data-k="pl"]')){pl=b.dataset.v;opts()}
    else if(b.hasAttribute('data-sr-go')||b.hasAttribute('data-sr-fiche')){const s=slides[idx];
      if(!s.p){document.getElementById('collection').scrollIntoView({behavior:reduce?'auto':'smooth'});return}
      const c=s.cols[s.cur]; openProduct(s.p.sku,b.hasAttribute('data-sr-go')?(tech?{color:c.i,tech,pl}:{color:c.i,pl,atelier:true}):{color:c.i})}
  });
  S.addEventListener('mouseenter',()=>clearTimeout(timer)); S.addEventListener('mouseleave',restart);
  let x0=null,y0=0; S.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,.sr-panel'))return;x0=e.clientX;y0=e.clientY});
  S.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){touched=true;clearTimeout(timer)}if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(idx+(dx<0?1:-1),dx<0?1:-1)});
  S.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(idx+1,1);else if(e.key==='ArrowLeft')show(idx-1,-1)});
  if(!reduce){let tk=0;S.addEventListener('pointermove',e=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;const R=S.getBoundingClientRect();
    S.style.setProperty('--mx',((e.clientX-R.left)/R.width-.5).toFixed(3));S.style.setProperty('--my',((e.clientY-R.top)/R.height-.5).toFixed(3))})})}
  if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)restart();else clearTimeout(timer)}),{threshold:.3}).observe(S);
  slides.forEach(s=>{[s.main,s.back,...Object.values(s.vars||{}).flatMap(v=>[v.main,v.back])].filter(Boolean).forEach(u=>{const x=new Image();x.src=u})});
  show(0,null);
}
function initLook(){
  const s=document.getElementById('look'); if(!s)return;
  const figs=[...s.querySelectorAll('[data-depth]')], word=s.querySelector('.look-word');
  if('IntersectionObserver' in window){new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){s.classList.add('in');o.disconnect()}}),{threshold:.2}).observe(s)} else s.classList.add('in');
  const b=s.querySelector('[data-try-look]'); b&&b.addEventListener('click',()=>{const p=DATA.products.find(x=>x.sku==='ASW007')||DATA.products[0];openProduct(p.sku,{atelier:true})});
  if(reduce)return; let tk=0;
  const upd=()=>{tk=0;const r=s.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
    const p=(r.top+r.height/2-vh/2)/vh; figs.forEach(f=>f.style.transform=`translate3d(0,${(p*+f.dataset.depth).toFixed(1)}px,0)`);
    if(word)word.style.translate=`${(-p*60).toFixed(1)}px 0`;};
  addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true}); upd();
}
function initEco(){
  const band=$('#eco'); if(!band) return;
  const title=$('#ecoTitle');
  // titre découpé lettre par lettre (mots insécables)
  let i=0; const words=title.textContent.split(' ');
  title.setAttribute('aria-label',title.textContent);
  const wspan=w=>`<span class="w" aria-hidden="true">${[...w].map(ch=>`<span class="ch" style="--i:${i++}">${esc(ch)}</span>`).join('')}</span>`;
  title.innerHTML=words.map(w=>w.split(/(?<=-)/).map(wspan).join('<wbr>')).join(' ');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){title.classList.add('in');countUp();io.disconnect()}}),{threshold:.25});
  if(reduce){title.classList.add('in')} else io.observe(title);
  // compteurs
  let counted=false;
  function countUp(){ if(counted||reduce) return; counted=true;
    band.querySelectorAll('[data-count]').forEach((el,k)=>{const to=+el.dataset.count, t0=performance.now()+k*120, D=1500;
      const step=now=>{const t=Math.min(1,Math.max(0,(now-t0)/D)), e=1-Math.pow(1-t,4); el.textContent=Math.round(to*e); if(t<1) requestAnimationFrame(step)}; el.textContent='0'; requestAnimationFrame(step)})}
  if(reduce) return;
  // feuilles qui flottent, attirées par la souris
  const cv=$('#ecoCanvas'), cx=cv.getContext('2d'); let W=0,H=0,dpr=1;
  const COLS=['#BED678','#9FB65A','#D6E6A0','#7E9440','#FF7DBE'];
  const leaves=[]; const mouse={x:-1e4,y:-1e4,in:false};
  function size(){const r=band.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr}
  function leaf(x,y,burst){const a=Math.random()*Math.PI*2, sp=burst?2+Math.random()*4:.2+Math.random()*.4;
    return {x,y,vx:burst?Math.cos(a)*sp:(Math.random()-.5)*.3,vy:burst?Math.sin(a)*sp-1.5:-(.15+Math.random()*.35),r:Math.random()*6.3,vr:(Math.random()-.5)*.04,s:burst?6+Math.random()*9:5+Math.random()*11,c:COLS[Math.random()<.1?4:Math.floor(Math.random()*4)],life:burst?1:-1,o:burst?1:.25+Math.random()*.4,ph:Math.random()*6.3}}
  function seed(){leaves.length=0;const n=Math.round(W*H/26000);for(let k=0;k<n;k++)leaves.push(leaf(Math.random()*W,Math.random()*H,false))}
  function drawLeaf(l){cx.save();cx.translate(l.x,l.y);cx.rotate(l.r);cx.globalAlpha=l.o*(l.life>0?l.life:1);cx.fillStyle=l.c;
    cx.beginPath();cx.moveTo(-l.s,0);cx.bezierCurveTo(-l.s*.4,-l.s*.75,l.s*.6,-l.s*.6,l.s,0);cx.bezierCurveTo(l.s*.6,l.s*.6,-l.s*.4,l.s*.75,-l.s,0);cx.fill();
    cx.strokeStyle='rgba(27,34,20,.45)';cx.lineWidth=1;cx.beginPath();cx.moveTo(-l.s*.9,0);cx.lineTo(l.s*.8,0);cx.stroke();cx.restore()}
  let running=false, last=0;
  function frame(now){
    if(!running) return;
    const dt=Math.min(32,now-last||16)/16; last=now;
    cx.setTransform(dpr,0,0,dpr,0,0); cx.clearRect(0,0,W,H);
    for(let k=leaves.length-1;k>=0;k--){const l=leaves[k];
      l.ph+=.02*dt; l.x+=(l.vx+Math.sin(l.ph)*.25)*dt; l.y+=l.vy*dt; l.r+=l.vr*dt;
      if(mouse.in){const dx=mouse.x-l.x, dy=mouse.y-l.y, d=Math.hypot(dx,dy); if(d<220&&d>1){const f=(1-d/220)*.06; l.vx+=dx/d*f*dt; l.vy+=dy/d*f*dt; l.vr+=.002}}
      if(l.life>0){l.vy+=.05*dt; l.vx*=.985; l.life-=.012*dt; if(l.life<=0){leaves.splice(k,1);continue}}
      else{ l.vx*=.99; l.vy=l.vy*.99-.004; if(l.y<-30){l.y=H+20;l.x=Math.random()*W} if(l.x<-30)l.x=W+20; if(l.x>W+30)l.x=-20 }
      drawLeaf(l)}
    requestAnimationFrame(frame)}
  const vis=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!running){running=true;last=performance.now();requestAnimationFrame(frame)}}else running=false}));
  size(); seed(); vis.observe(band);
  window.addEventListener('resize',()=>{size();seed()});
  let lastSpawn=0;
  band.addEventListener('pointermove',e=>{const r=band.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.in=true;
    band.style.setProperty('--ex',mouse.x+'px');band.style.setProperty('--ey',mouse.y+'px');
    const now=performance.now(); if(now-lastSpawn>45&&leaves.length<260){lastSpawn=now;const l=leaf(mouse.x,mouse.y,true);l.vx*=.35;l.vy=l.vy*.35-.4;l.s*=.7;leaves.push(l)}});
  band.addEventListener('pointerleave',()=>{mouse.in=false});
  // survol du titre : vague de lettres + gerbe de feuilles
  let magicT=0;
  title.addEventListener('pointerenter',e=>{
    title.classList.remove('magic'); void title.offsetWidth; title.classList.add('magic'); clearTimeout(magicT); magicT=setTimeout(()=>title.classList.remove('magic'),2600);
    const r=band.getBoundingClientRect(), tr=title.getBoundingClientRect();
    for(let k=0;k<34;k++) leaves.push(leaf(tr.left-r.left+Math.random()*tr.width, tr.top-r.top+tr.height*(.3+Math.random()*.5), true));
  });
  band.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const r=band.getBoundingClientRect();for(let k=0;k<40;k++)leaves.push(leaf(e.clientX-r.left,e.clientY-r.top,true))});
}

/* ---------- démarrage ---------- */
renderFilters(); renderGrid(); renderGauge(); renderTiles(); renderUnivers(); initProjet(); initEco(); initLook(); initShowroom(); initBlimp(); setTimeout(()=>DATA.products.forEach(p=>p.colors.forEach((c,ci)=>{autoPhoto(p,ci);autoMock(p,ci,'front')})),400); if($('#loupe'))initLoupe(); initLogo(); initCursor(); threadIntro(); bind(); initMotion(); observeReveal();
artReady.then(()=>{const h=location.hash; if(h.startsWith('#produit-'))openProduct(h.slice(9))});
})();
