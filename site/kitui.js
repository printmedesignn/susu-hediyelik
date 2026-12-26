{ // 3 boyutlu ürün ekranı: döndürülebilir önizleme, kesim levhaları, maliyet, montaj
const $=i=>document.getElementById(i),A=window.App,B=window.Bulk,{tl,dk,nf,COL}=A;
const PN={cicek:'Hayat çiçeği',mandala:'Mandala',gul:'Gül pencere',baklava:'Baklava',petek:'Petek',selcuk:'Selçuklu',pul:'Balık pulu',cizgi:'Çizgi',yaprak:'Yaprak',kalpler:'Kalpler',papatya:'Papatya',dalga:'Dalga',ucgen:'Üçgen mozaik',gunes:'Güneş ışını',cam:'Kırık cam',kar:'Kar tanesi',yildizlar:'Yıldızlar',damla:'Damla',halkalar:'Halkalar',girdap:'Girdap'},
FN={gul:'Gül',papatya:'Papatya',kelebek:'Kelebek',yaprak:'Yaprak',deniz:'Deniz',yildiz:'Yıldız ve ay',kalp:'Kalp',kis:'Kış',orman:'Orman',halka:'Halkalı çiçek'},
WN={daire:'Daire',kare:'Kare',kalp:'Kalp',altigen:'Altıgen',yildiz:'Yıldız',cicek:'Çiçek kenarlı',oval:'Oval',kelebek:'Kelebek',bulut:'Bulut',baklava:'Baklava'},
MD={daire:'Daire',kalkan:'Kalkan',cicek:'Çiçek kenarlı',selcuk:'Selçuklu yıldızı',altigen:'Altıgen',sekizgen:'Sekizgen'},
LB={kutu:['Genişlik','Yükseklik','Derinlik'],kitap:['Kitap eni','Kitap kalınlığı','Kitap boyu'],dekor:['Genişlik','Yükseklik','Derinlik'],isim:['En fazla genişlik','En fazla harf boyu','']},EX={kutu:[25,10],kitap:[45,20],dekor:[90,120],isim:[40,20]};
let S=null,K=null,R=null,look=[0,0],px=1,tm,sheets=[],mins={};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const opt=(id,o)=>$(id).replaceChildren(...Object.entries(o).map(([k,v])=>{const e=el('option','',Array.isArray(v)?v[0]:v);e.value=k;return e}));
for(const i of[1,2,3])opt('d_c'+i,COL);opt('d_font',A.fontList);opt('d_win',WN);opt('d_med',MD);opt('d_scene',Object.fromEntries(Object.entries(Kit.SC).map(([k,v])=>[k,v.ad])));opt('d_motif',Object.fromEntries(Object.entries(Geo.MOTIFS).filter(([k])=>k!=='yok'&&!k.startsWith('kadran')).map(([k,v])=>[k,v[0]])));
const save=()=>A.store.set('lazer.kutu',{s:S,mins});
function form(){const L=LB[S.kind],m=Kit.LIM[S.kind];$('dtitle').textContent=Kit.KIND[S.kind][0];opt('d_pat',S.kind==='isim'?FN:PN);
 document.querySelectorAll('.dk').forEach(e=>e.hidden=!e.classList.contains('dk-'+S.kind));$('dc2').hidden=S.kind==='kutu';$('dc3').hidden=S.kind==='kutu';$('ddw').hidden=S.kind==='isim';$('dopw').hidden=!['kutu','kitap'].includes(S.kind);
 for(const[i,k]of[[0,'W'],[1,'H'],[2,'D']]){$('dl'+k).textContent=L[i]+' (mm)';$('d_'+k).min=m[k][0];$('d_'+k).max=m[k][1]}
 for(const k of['name','font','pat','win','scene','motif','med','c1','c2','c3','W','H','D','t','kerf'])$('d_'+k).value=S[k];const e=mins[S.kind]||EX[S.kind];$('d_min').value=e[0];$('d_ext').value=e[1]}
const css=m=>[m[0][0],-m[1][0],m[2][0],0,-m[0][1],m[1][1],-m[2][1],0,m[0][2],-m[1][2],m[2][2],0,0,0,0,1].map(v=>+v.toFixed(5)).join();
function pose(){const w=$('dw');if(!K)return;const op=K.piv&&!K.nook?$('dop').value/100:0,z=1-.3*op-.34*$('dex').value/100;w.style.transform=`perspective(1500px) scale3d(${z},${z},${z}) matrix3d(${css(Kit.view(S.kind,look[0],look[1]-(S.kind==='kitap'?1.15*op:0)))})`;const lid=w.querySelector('.lid');if(lid&&K.piv){const a=$('dop').value,[y,z]=K.piv;lid.style.transform=`translate3d(0,${-y*px}px,${z*px}px) rotateX(${a}deg) translate3d(0,${y*px}px,${-z*px}px)`}w.style.setProperty('--e',$('dex').value/100)}
function paint(){ // parçalar birkaç dilimle kalınlık kazanır, derinliği tarayıcı çözer
 const w=$('dw'),r=$('dart').getBoundingClientRect(),s=S,ov=s.kind==='kitap'?4:0,dim=s.kind==='kutu'?[s.W,s.H,s.D]:s.kind==='kitap'?[s.D,s.H,s.W]:s.kind==='dekor'?[s.W,s.D,s.H]:null,bx=dim?null:K.parts[0].w,c=dim?dim.map(v=>v/2):[bx.x+bx.w/2,-(bx.y+bx.h/2),s.t*2],size=dim?s.kind==='kutu'?[Math.hypot(dim[0],dim[2])*1.02,Math.hypot(dim[1],dim[2])]:s.kind==='kitap'?[Math.hypot(dim[2],dim[1]),dim[0]+30]:[Math.hypot(dim[0],dim[1])*.86,dim[2]+20]:[bx.w,bx.h];
 px=Math.max(.2,Math.min((r.width||400)*.86/size[0],(r.height||400)*.86/size[1]));
 const root=el('div'),lid=el('div','lid');root.style.transform=`translate3d(${-c[0]*px}px,${c[1]*px}px,${-c[2]*px}px)`;
 K.parts.forEach((p,i)=>{const n=Kit.norm(p),b=p.w,C=Kit.paint(K,p,COL,i),D=Geo.d(p.cut),E=p.eng.length?Geo.d(p.eng):'',N=s.t*px>9?6:4,f=v=>[v[0],-v[1],v[2]],q=el('div'),x=f(p.ex).map(v=>v*60*px);q.style.transform=`translate3d(calc(var(--e,0)*${x[0]}px),calc(var(--e,0)*${x[1]}px),calc(var(--e,0)*${x[2]}px))`;
  const sh=p.g||s.kind==='isim'||K.nook&&i>4?1:s.kind==='kutu'&&i===0?.8:[1,.93,.9,.86,.97][i]??1;
  for(let j=N-1;j>=0;j--){const o=p.o.map((v,z)=>v+p.u[z]*b.x+p.v[z]*b.y-n[z]*(s.t-.12)*j/(N-1)),m=[...f(p.u),0,...f(p.v),0,...f(n),0,...f(o).map(v=>v*px),1].map(v=>+v.toFixed(3)),t=document.createElement('template');
   t.innerHTML=`<svg width="${b.w*px}" height="${b.h*px}" viewBox="${b.x} ${b.y} ${b.w} ${b.h}" style="transform:matrix3d(${m})"><path d="${D}" fill-rule="evenodd" fill="${j===0||j===N-1?Kit.mix(C[0],sh*(j?.9:1)):C[1]}"/>${j||!E?'':`<path d="${E}" fill-rule="evenodd" fill="${C[2]}"/>`}</svg>`;q.append(t.content)}
  (p.g==='lid'?lid:root).append(q)});
 root.append(lid);w.replaceChildren(root);pose()}
function files(){const list=Kit.cuts(K).map(p=>({p})),W=Math.min(A.S.bw,A.M.sw),H=Math.min(A.S.bh,A.M.sh),g=new Map();for(const i of list){if(!g.has(i.p.col))g.set(i.p.col,[]);g.get(i.p.col).push(i)}sheets=[];const warn=[...K.warn];
 for(const[c,l]of g){const r=B.pack(l,W,H);for(const n of new Set(r.bad.map(b=>b.p.n)))warn.unshift(`${n}, ${nf(W)} × ${nf(H)} mm kesim alanına sığmıyor. Ürünü küçültün.`);r.sheets.forEach(s=>{const parts=s.at.map(B.put),used=Math.min(H,Math.max(...parts.map(p=>{const b=Geo.box(p.cut);return b.y+b.h}))+5);sheets.push({W,H:used,parts,at:s.at,col:c})})}
 return warn}
const name=i=>`${B.slug(Kit.KIND[S.kind][0]+' '+S.name)}-${i+1}-${B.slug(COL[sheets[i].col][0])}.svg`;
const map=s=>Geo.svg(s).replace('</svg>',s.parts.map((p,i)=>{const b=Geo.box(p.cut);return`<text x="${b.x+b.w/2}" y="${b.y+b.h/2+5}" font-size="16" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#0050d8" stroke="#fff" stroke-width="3" paint-order="stroke">${s.at[i].it.p.no}</text>`}).join('')+'</svg>');
let cost=[];
function rest(){
 const warn=files(),M=A.M;$('dwarn').replaceChildren(...warn.map(t=>el('li','',t)));$('dzip').disabled=warn.some(w=>w.includes('sığmıyor'));let mat=0,sec=0;
 for(const s of sheets){mat+=s.W*s.H/(M.sw*M.sh)*M.price*(1+M.waste/100);for(const p of s.parts){sec+=Geo.len(p.cut)/M.cut;if(p.eng.length){const b=Geo.box(p.eng);sec+=Math.ceil(b.h/M.step)*b.w/M.eng}}}
 const e=mins[S.kind]||EX[S.kind];cost=[['Malzeme',mat],['Lazer çalışması',sec/3600*M.mach],['El işçiliği',e[0]/60*M.wage],['Işık, yapıştırıcı, boya',e[1]],['Paket ve etiket',M.pack]];cost.push(['Bir adet maliyeti',cost.reduce((a,r)=>a+r[1],0)]);
 $('dcost').replaceChildren(...cost.map(([a,b],i)=>{const d=el('div',i===5?'t':'');d.append(el('span','',a),el('span','',tl(b)));return d}));
 $('dinfo').textContent=`${sheets.reduce((a,s)=>a+s.parts.length,0)} parça, ${sheets.length} dosya, lazer süresi yaklaşık ${dk(sec)}. Numaralar yalnızca bu resimlerde görünür, ürüne kazınmaz.`;
 $('dsheets').replaceChildren(...sheets.map((s,i)=>{const f=el('figure'),g=el('div','pg'),b=el('button','needdl','SVG indir');g.innerHTML=map(s).replace(/<\?xml.*?\?>/,'').replaceAll('stroke-width="0.1"','stroke-width="0.8"');b.onclick=()=>give(name(i),new Blob([Geo.svg(s)],{type:'image/svg+xml'}),b);f.append(g,el('figcaption','',`${COL[s.col][0]}: ${s.at.map(a=>a.it.p.no+' '+a.it.p.n).filter((v,j,l)=>l.indexOf(v)===j).join(', ')}`),b);return f}));
 $('dsteps').replaceChildren(...K.steps.map(t=>el('li','',t)))}
async function give(filename,data,b){try{await A.dls.save({filename,data});$('dmsg').textContent=filename+' hazırlandı.';A.party(b)}catch{$('dmsg').textContent='Dosya kaydedilmedi, tekrar deneyin.'}}
$('dzip').onclick=()=>give(B.slug(Kit.KIND[S.kind][0]+' '+S.name)+'.zip',B.zip([...sheets.map((s,i)=>[name(i),Geo.svg(s)]),...sheets.map((s,i)=>['parca-numaralari-'+(i+1)+'-kesmeyin.svg',map(s)]),['montaj.txt','\ufeff'+[Kit.KIND[S.kind][0]+': '+S.name,`Malzeme kalınlığı ${S.t.toLocaleString('tr-TR')} mm, ışın payı ${S.kerf.toLocaleString('tr-TR')} mm`,'',...K.parts.map((p,i)=>`${i+1}. ${p.n} (${COL[S[p.col]][0]})`),'',...K.steps.map((t,i)=>`Adım ${i+1}: ${t}`),'',...cost.map(r=>`${r[0]}: ${tl(r[1])}`),'','Kırmızı çizgi kesim, siyah dolgu kazıma. Önce küçük bir geçme denemesi kesin.'].join('\r\n')]]),$('dzip'));
function calc(){K=Kit.build(S,A.fonts);S=K.s;paint();rest();save()}
const soon=()=>{clearTimeout(tm);tm=setTimeout(calc,S.kind==='isim'?350:120)};
for(const k of['name','font','pat','win','scene','motif','med','c1','c2','c3'])$('d_'+k).oninput=e=>{S[k]=e.target.value;soon()};
for(const k of['W','H','D','t','kerf']){const e=$('d_'+k);e.oninput=()=>{if(e.value!==''&&+e.value>=+e.min&&+e.value<=+e.max){S[k]=+e.value;soon()}};e.onchange=()=>{S=Kit.clean({...S,[k]:e.value===''?S[k]:+e.value});e.value=S[k];soon()}}
for(const[i,k]of[[0,'d_min'],[1,'d_ext']]){const e=$(k);e.oninput=()=>{if(e.value===''||!(+e.value>=0))return;const v=[...(mins[S.kind]||EX[S.kind])];v[i]=Math.min(+e.max,+e.value);mins[S.kind]=v;rest();save()};e.onchange=()=>{e.value=(mins[S.kind]||EX[S.kind])[i]}}
$('dop').oninput=$('dex').oninput=pose;
let g=null;const da=$('dart');da.onpointerdown=e=>{if(e.button)return;g=[e.clientX,e.clientY,...look];da.setPointerCapture(e.pointerId)};
da.onpointermove=e=>{if(!g)return;look=[Math.max(-1.5,Math.min(1.5,g[2]+(e.clientY-g[1])*.008)),g[3]+(e.clientX-g[0])*.01];pose()};da.onpointerup=da.onpointercancel=()=>g=null;
da.onkeydown=e=>{const m={ArrowLeft:[0,-.15],ArrowRight:[0,.15],ArrowUp:[-.15,0],ArrowDown:[.15,0]}[e.key];if(m){e.preventDefault();look=[Math.max(-1.5,Math.min(1.5,look[0]+m[0])),look[1]+m[1]];pose()}};
$('dback').onclick=()=>B.go('tasarim');
let rz;addEventListener('resize',()=>{if(!$('d3').hidden&&K){clearTimeout(rz);rz=setTimeout(paint,150)}});
B.kit=()=>{if(!A.fonts.pacifico)return setTimeout(B.kit,100);if(!S){const o=A.store.get('lazer.kutu');S=Kit.clean(o?.s||KITS[0][2][0][1].d3);for(const k in EX)if(Array.isArray(o?.mins?.[k])&&o.mins[k].length===2&&o.mins[k].every(v=>Number.isFinite(v)&&v>=0))mins[k]=o.mins[k]}
 look=[...Kit.LOOK[S.kind]];$('dop').value=0;$('dex').value=0;form();calc();const w=da;if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const t0=performance.now(),to=[...look],f=t=>{if(g||$('d3').hidden)return;const k=Math.min(1,(t-t0)/900),e=1-(1-k)**3;look=[to[0],to[1]-1.6*(1-e)];pose();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}};
A.open3=o=>{if(!S)A.store.get('lazer.kutu')?.mins&&(mins=A.store.get('lazer.kutu').mins);S=Kit.clean({kerf:A.S.kerf,...(S?{t:S.t,kerf:S.kerf}:{}),...o});if(location.hash==='#kutu')B.kit();else B.go('kutu')};
if(location.hash==='#kutu')B.go('kutu');
}
