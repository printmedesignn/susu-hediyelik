{ // 3 boyutlu ürün ekranı: döndürülebilir önizleme, kesim levhaları, maliyet, montaj
const $=i=>document.getElementById(i),A=window.App,B=window.Bulk,{tl,dk,nf,COL}=A;
const PN={cicek:'Hayat çiçeği',mandala:'Mandala',gul:'Gül pencere',baklava:'Baklava',petek:'Petek',selcuk:'Selçuklu',pul:'Balık pulu',cizgi:'Çizgi',yaprak:'Yaprak',kalpler:'Kalpler',papatya:'Papatya',dalga:'Dalga',ucgen:'Üçgen mozaik',gunes:'Güneş ışını',cam:'Kırık cam',kar:'Kar tanesi',yildizlar:'Yıldızlar',damla:'Damla',halkalar:'Halkalar',girdap:'Girdap'},
FN={gul:'Gül',papatya:'Papatya',kelebek:'Kelebek',yaprak:'Yaprak',deniz:'Deniz',yildiz:'Yıldız ve ay',kalp:'Kalp',kis:'Kış',orman:'Orman',halka:'Halkalı çiçek'},
WN={daire:'Daire',kare:'Kare',kalp:'Kalp',altigen:'Altıgen',yildiz:'Yıldız',cicek:'Çiçek kenarlı',oval:'Oval',kelebek:'Kelebek',bulut:'Bulut',baklava:'Baklava'},
MD={daire:'Daire',kalkan:'Kalkan',cicek:'Çiçek kenarlı',selcuk:'Selçuklu yıldızı',altigen:'Altıgen',sekizgen:'Sekizgen'},
LB={kutu:['Genişlik','Yükseklik','Derinlik'],kitap:['Kitap eni','Kitap kalınlığı','Kitap boyu'],dekor:['Genişlik','Yükseklik','Derinlik'],isim:['En fazla genişlik','En fazla harf boyu',''],pecete:['Genişlik','Panel yüksekliği','Taban derinliği'],agac:['Genişlik','Yükseklik',''],tablo:['Genişlik','',''],altlik:['Kutu genişliği','Kutu yüksekliği','']},EX={kutu:[25,10],kitap:[45,20],dekor:[90,120],isim:[40,20],fener:[30,35],kalemlik:[25,10],kumbara:[30,10],pecete:[12,8],agac:[8,6],tablo:[35,15],altlik:[35,20]};
let S=null,K=null,tm,sheets=[],mins={};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const opt=(id,o)=>$(id).replaceChildren(...Object.entries(o).map(([k,v])=>{const e=el('option','',Array.isArray(v)?v[0]:v);e.value=k;return e}));
for(const i of[1,2,3])opt('d_c'+i,COL);opt('d_font',A.fontList);opt('d_med',MD);opt('d_scene',Object.fromEntries(Object.entries(Kit.SC).map(([k,v])=>[k,v.ad])));opt('d_motif',Object.fromEntries(Object.entries(Geo.MOTIFS).filter(([k])=>k!=='yok'&&!k.startsWith('kadran')).map(([k,v])=>[k,v[0]]).concat(Object.entries(Kit.BN))));
const save=()=>A.store.set('lazer.kutu',{s:S,mins});
function form(){$('d3').dataset.k=S.kind;const L=LB[S.kind]||LB.kutu,m=Kit.LIM[S.kind];$('dtitle').textContent=Kit.KIND[S.kind][0];opt('d_pat',S.kind==='isim'?FN:S.kind==='tablo'?Kit.LAY:PN);opt('d_win',S.kind==='agac'?Object.fromEntries(Object.entries(Kit.FIG).map(([k,v])=>[k,v[0]])):Object.fromEntries(Object.keys(Kit.wins(S.kind)).map(k=>[k,k==='kemer'?'Kemer':S.kind==='fener'&&k==='kare'?'Düz':WN[k]])));$('dlwin').textContent={agac:'Figür',tablo:'Dış şekil',pecete:'Panel şekli',fener:'Pencere şekli'}[S.kind]||'Oyma çerçevesi';$('dlmot').textContent={kitap:'Kapak süsü',tablo:'Orta süs (yazı boşsa)'}[S.kind]||'Süs';
 document.querySelectorAll('.dk').forEach(e=>e.hidden=!e.classList.contains('dk-'+S.kind));$('dc2').hidden=S.kind==='kutu';$('dc3').hidden=['kutu','fener','pecete','agac'].includes(S.kind);$('ddw').hidden=!m.D[1];$('d_H').parentElement.hidden=!m.H[1];$('dopw').hidden=!['kutu','kitap'].includes(S.kind);
 for(const[i,k]of[[0,'W'],[1,'H'],[2,'D']]){$('dl'+k).textContent=L[i]+' (mm)';$('d_'+k).min=m[k][0];$('d_'+k).max=m[k][1]}
 for(const k of['name','font','pat','win','scene','motif','med','c1','c2','c3','W','H','D','t','kerf'])$('d_'+k).value=S[k];const e=mins[S.kind]||EX[S.kind];$('d_min').value=e[0];$('d_ext').value=e[1]}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let V=null,noGL=false,glp=null,shown='';
const lib=()=>glp??=new Promise((r,x)=>{if(window.View3)return r();const e=document.createElement('script');e.src='gl.js';e.onload=r;e.onerror=x;document.head.append(e)});
// İşçi: son istenen tasarım kazanır, işçi açılamazsa hesap sayfada yapılır
let gr,grok;const grain=new Promise(r=>grok=r);let W=null,wok=false,wdead=false,wid=0,wait=null;const memo=new Map(),keep=(k,v)=>{memo.delete(k);memo.set(k,v);if(memo.size>12)memo.delete(memo.keys().next().value);return v};
const local=s=>{const k=Kit.build(s,A.fonts);k.pcs=Kit.cuts(k);return k};
function boot(){if(W||wdead)return;const die=()=>{if(wdead)return;wdead=true;grok();W?.terminate();W=null;if(wait){const w=wait;wait=null;w.done(local(w.s))}};try{W=new Worker('kw.js');W.onerror=e=>{e.preventDefault?.();die()};W.onmessage=e=>{const d=e.data;if(d.ready){wok=true;return}if(d.grain){gr=d.grain;grok();return}if(wait&&d.id===wait.id){const w=wait;wait=null;w.done(d.k||local(w.s))}};setTimeout(()=>{if(!wok)die()},8000)}catch{die()}}
const ask=s=>{const key=JSON.stringify(s);if(memo.has(key)){wait=null;return Promise.resolve(keep(key,memo.get(key)))}boot();return new Promise(r=>{const done=k=>r(keep(key,k));if(wdead)return setTimeout(()=>done(local(s)),30);wait={id:++wid,s,done};W.postMessage({id:wid,s})})};
const pose=()=>{if(!V)return;V.want.o=$('dop').value/100;V.want.e=$('dex').value/100;V.kick()};
const zoomed=()=>$('dfit').disabled=!V;
async function paint(fresh){ // ilk çizim hazır olana kadar yer tutucu resim görünür
 const k=K;if(noGL)return flat();try{await lib();if(!V){boot();await grain;if(k!==K)return;V??=View3.make($('dw'),{grain:gr});gr=null;V.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();V=null;noGL=true;flat()})}if(k!==K)return;
  const w={...V.want},old=shown===S.kind+'|'+turn;V.set(k,(p,i)=>Kit.paint(k,p,COL,-1),Kit.LOOK[k.s.kind]);await V.ready();if(k!==K)return;if(old)Object.assign(V.want,{p:w.p,y:w.y,z:w.z,x:w.x,q:w.q});
  pose();if(!old||calm.matches)Object.assign(V.cur,V.want);if(!old&&!calm.matches)V.show((u,c,w)=>{const s=1-(1-u)**3;c.y=w.y-2*Math.PI*(1-s);c.e=Math.max(w.e,.62*Math.sin(Math.PI*Math.min(1,u*1.15))**2)},1900);V.kick();shown=S.kind+'|'+turn;$('dart').classList.add('on');zoomed()}catch(e){noGL=true;flat()}}
function flat(){$('dw').innerHTML=Kit.pic(S,A.fonts,COL);$('dart').classList.add('on');$('dhint').textContent='Bu cihaz 3 boyutlu görünümü açamadı, düz resim gösteriliyor.';document.querySelector('.dsl').hidden=$('dzoom').hidden=$('dplay').hidden=$('dfilm').hidden=true}
let turn=0;
// --- Kaydırdıkça oynayan sahneler. y ve p ilk bakışa eklenir; o kapak, e ayrılma, z yakınlık ---
const TAU=2*Math.PI,SCENE={
 kutu:[{},{p:-.42,y:.75,o:1},{p:-.3,y:-.5,e:1},{p:-.72,y:.3,z:1.45},{p:0,y:TAU}],
 kitap:[{},{p:.06,y:-.1,o:1},{p:.2,y:-.95,e:1},{p:0,y:.72,z:1.35},{p:0,y:TAU}],
 dekor:[{},{p:-.05,y:-.27,z:1.75},{p:.18,y:.35,e:1},{p:.12,y:Math.PI*.86,z:1.1},{p:0,y:TAU}],
 isim:[{},{p:.1,y:.85,z:1.25},{p:.3,y:-.55,e:1},{p:-.12,y:.2,z:2.1},{p:0,y:0}]};Object.assign(SCENE,{fener:[{},{p:-.05,y:.35,z:1.7},{p:.12,y:-.4,e:1},{p:.5,y:.6,z:1.15},{p:0,y:TAU}],kalemlik:[{},{p:-.2,y:.45,z:1.5},{p:.1,y:-.35,e:1},{p:.62,y:.5,z:1.2},{p:0,y:TAU}],kumbara:[{},{p:-.18,y:.4,z:1.55},{p:.1,y:-.4,e:1},{p:.6,y:.3,z:1.4},{p:0,y:TAU}],pecete:[{},{p:-.15,y:.5,z:1.35},{p:.15,y:-.3,e:1},{p:.45,y:1.1,z:1.1},{p:0,y:TAU}],agac:[{},{p:-.1,y:.8,z:1.4},{p:.1,y:-.2,e:1},{p:.9,y:.3,z:1.15},{p:0,y:TAU}],tablo:[{},{p:0,y:.24,z:1.9},{p:.25,y:-.6,e:1},{p:-.1,y:.9,z:1.4},{p:0,y:0}],altlik:[{},{p:.35,y:.5,z:1.35},{p:-.2,y:.2,e:1},{p:-.35,y:.5,z:1.4},{p:0,y:TAU}]});
const CAP={kutu:()=>['Kapağı açılıp kapanıyor','Kapağı menteşeli','geçmeli, vidasız','İsim lazerle kazınıyor'],kitap:()=>['Kitap gibi duran kutu','Kapağını açınca içi kutu','geçmeli, vidasız','Sırtında da adı yazıyor'],dekor:()=>['Kitapların arasına giren sahne','İçinde sıcak ışık','üst üste dizilen katmanlar','Kablo arkadan çıkıyor'],isim:()=>['Üç katlı isim','Her kat ayrı renk','üst üste yapışıyor','Desen ince ince kesiliyor'],...Object.fromEntries(Object.entries({fener:['Işığı desenden süzülen fener','Dört yanı oymalı','geçmeli, vidasız','Kapağı açılıyor'],kalemlik:['Masanı toplayan kalemlik','Süsü kabartma','geçmeli, vidasız','İçi dört bölmeli'],kumbara:['Kişiye özel kumbara','Süsü iki katlı','geçmeli, vidasız','Para deliği üstte'],pecete:['Sofraya oymalı peçetelik','İki yanı da oymalı','tırnaklı, vidasız','Tabanı geniş, devrilmez'],agac:['İki parçadan üç boyutlu figür','Her yandan aynı görünür','yapıştırıcısız geçiyor','Tabanına yazı kazınır'],tablo:['Kat kat derinlik','Her katın deseni ayrı','üst üste yapışıyor','Işık vurunca gölge veriyor'],altlik:['Kutusuyla bardak altlığı','Altlıklar yanlardan alınıyor','geçmeli, vidasız','Her biri oymalı']}).map(([k,v])=>[k,()=>v]))};
const ease=t=>t*t*(3-2*t),sect=[...document.querySelectorAll('#d3 .dpn>section')];let showOn=false,sq=0,lastY=-1,cap=-1;
function at(){const y=scrollY,M=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(showOn)return Math.min(1,y/M)*4;
 const off=matchMedia('(max-width:760px)').matches?document.querySelector('.dst').offsetHeight:0;let a=sect.map((s,i)=>i?s.getBoundingClientRect().top+y-off-innerHeight*.12:0);const L=a[a.length-1];if(L>M)a=a.map(v=>v*M/L);
 let i=0;while(i<a.length-2&&y>=a[i+1])i++;return i+Math.max(0,Math.min(1,(y-a[i])/Math.max(1,a[i+1]-a[i])))}
function scene(){sq=0;if(!V||!K||$('d3').hidden||calm.matches||Math.abs(scrollY-lastY)<1)return;lastY=scrollY;V.stop();
 const s=at(),i=Math.min(3,Math.floor(s)),f=s-i,k=ease(Math.max(0,Math.min(1,(f-.12)/.76))),A0=SCENE[S.kind][i],B0=SCENE[S.kind][i+1],L=Kit.LOOK[S.kind],m=(n,d)=>(A0[n]??d)*(1-k)+(B0[n]??d)*k;
 const y=L[1]+m('y',0),turns=Math.round((V.cur.y-y)/TAU)*TAU;V.cur.y-=turns;V.vel.y=V.vel.p=0;Object.assign(V.want,{p:clampP(L[0]+m('p',0)),y,z:m('z',1),x:0,q:0});
 $('dop').value=100*m('o',0);$('dex').value=100*m('e',0);pose();if(showOn)caption(Math.round(s))}
function caption(i){$('dbar').style.transform=`scaleX(${at()/4})`;if(i===cap)return;cap=i;const c=CAP[S.kind](),t=[S.name.trim()||Kit.KIND[S.kind][0],c[1],`${K.parts.length} parça, ${c[2]}`,c[3],Kit.KIND[S.kind][0]][i],s=[c[0],'','','','Yukarı kaydırınca geri sarar'][i],e=$('dcap');
 e.firstElementChild.textContent=t;e.lastElementChild.textContent=i===0?s+'. Aşağı kaydırın.':s;if(!calm.matches)e.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.3,1)'})}
addEventListener('scroll',()=>{if(!sq&&!$('d3').hidden)sq=requestAnimationFrame(scene)},{passive:true});
let backY=0;function showMode(on){if(on===showOn||on&&!V)return;const run=()=>{showOn=on;$('d3').classList.toggle('show',on);$('dcap').hidden=$('dclose').hidden=$('dbarw').hidden=!on;cap=-1;lastY=-1;scrollTo(0,on?0:backY);V?.resize();if(on)caption(0);scene();(on?$('dclose'):$('dplay')).focus({preventScroll:true})};if(on)backY=scrollY;run()}
$('dplay').onclick=()=>showMode(true);$('dfilm').onclick=()=>{if(V&&K)FilmUI.open({K,S:{...S},COL,save:o=>A.dls.save(o)})};$('dclose').onclick=()=>showMode(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&showOn)showMode(false)});
function files(){const list=K.pcs.map(p=>({p})),W=Math.min(A.S.bw,A.M.sw),H=Math.min(A.S.bh,A.M.sh),g=new Map();for(const i of list){if(!g.has(i.p.col))g.set(i.p.col,[]);g.get(i.p.col).push(i)}sheets=[];const warn=[...K.warn];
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
 $('dsheets').replaceChildren(...sheets.map((s,i)=>{const f=el('figure'),g=el('div','pg'),b=el('button','needdl','SVG indir');const im=new Image();im.decoding='async';im.width=400;im.height=Math.round(400*s.H/s.W);im.alt='Kesim levhası '+(i+1);im.src='data:image/svg+xml,'+encodeURIComponent(map(s).replaceAll('stroke-width="0.1"','stroke-width="0.8"'));g.append(im);b.onclick=()=>give(name(i),new Blob([Geo.svg(s)],{type:'image/svg+xml'}),b);f.append(g,el('figcaption','',`${COL[s.col][0]}: ${s.at.map(a=>a.it.p.no+' '+a.it.p.n).filter((v,j,l)=>l.indexOf(v)===j).join(', ')}`),b);return f}));
 $('dsteps').replaceChildren(...K.steps.map(t=>el('li','',t)))}
async function give(filename,data,b){try{await A.dls.save({filename,data});$('dmsg').textContent=filename+' hazırlandı.';A.party(b)}catch{$('dmsg').textContent='Dosya kaydedilmedi, tekrar deneyin.'}}
$('dzip').onclick=()=>give(B.slug(Kit.KIND[S.kind][0]+' '+S.name)+'.zip',B.zip([...sheets.map((s,i)=>[name(i),Geo.svg(s)]),...sheets.map((s,i)=>['parca-numaralari-'+(i+1)+'-kesmeyin.svg',map(s)]),['montaj.txt','\ufeff'+[Kit.KIND[S.kind][0]+': '+S.name,`Malzeme kalınlığı ${S.t.toLocaleString('tr-TR')} mm, ışın payı ${S.kerf.toLocaleString('tr-TR')} mm`,'',...K.parts.map((p,i)=>`${i+1}. ${p.n} (${COL[S[p.col]][0]})`),'',...K.steps.map((t,i)=>`Adım ${i+1}: ${t}`),'',...cost.map(r=>`${r[0]}: ${tl(r[1])}`),'','Kırmızı çizgi kesim, siyah dolgu kazıma. Önce küçük bir geçme denemesi kesin.'].join('\r\n')]]),$('dzip'));
let run=0;const busy=b=>{$('dart').classList.toggle('busy',b);$('dart').setAttribute('aria-busy',b);if(b)document.querySelectorAll('#dzip,#dsheets button').forEach(e=>e.disabled=true)};
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:400}):setTimeout(f,60);
async function calc(){const my=++run;S=Kit.clean(S);save();busy(true);const k=await ask({...S});if(my!==run)return;K=k;await moving;if(my!==run)return;await paint();if(my!==run)return;idle(()=>{if(my!==run)return;busy(false);rest()})}
let moving=Promise.resolve();
const soon=()=>{run++;busy(true);clearTimeout(tm);tm=setTimeout(calc,S.kind==='isim'?350:140)};
for(const k of['name','font','pat','win','scene','motif','med','c1','c2','c3'])$('d_'+k).oninput=e=>{S[k]=e.target.value;soon()};
for(const k of['W','H','D','t','kerf']){const e=$('d_'+k);e.oninput=()=>{if(e.value!==''&&+e.value>=+e.min&&+e.value<=+e.max){S[k]=+e.value;soon()}};e.onchange=()=>{S=Kit.clean({...S,[k]:e.value===''?S[k]:+e.value});e.value=S[k];soon()}}
for(const[i,k]of[[0,'d_min'],[1,'d_ext']]){const e=$(k);e.oninput=()=>{if(e.value===''||!(+e.value>=0))return;const v=[...(mins[S.kind]||EX[S.kind])];v[i]=Math.min(+e.max,+e.value);mins[S.kind]=v;if(K&&!$('dart').classList.contains('busy'))rest();save()};e.onchange=()=>{e.value=(mins[S.kind]||EX[S.kind])[i]}}
$('dop').oninput=$('dex').oninput=()=>{V?.stop();pose()};
// --- Döndürme, yakınlaştırma ---
const da=$('dart'),pt=new Map(),clampP=v=>Math.max(-1.5,Math.min(1.5,v));let lt=0,tap=null,pin=null;
const mid=()=>{const[a,b]=[...pt.values()],r=da.getBoundingClientRect();return{x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top,d:Math.hypot(a.x-b.x,a.y-b.y)||1}};
da.onpointerdown=e=>{if(e.button||!V||e.target.closest('#dzoom'))return;da.setPointerCapture(e.pointerId);pt.set(e.pointerId,{x:e.clientX,y:e.clientY});V.vel.y=V.vel.p=0;V.drag=true;lt=e.timeStamp;pin=pt.size===2?mid():null;if(pt.size===1)tap=[e.clientX,e.clientY,e.timeStamp,tap];else tap=null};
da.onpointermove=e=>{const q=pt.get(e.pointerId);if(!q||!V)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
 if(pt.size===2&&pin){const m=mid();V.zoom(m.d/pin.d,m.x,m.y);V.pan(m.x-pin.x,m.y-pin.y);pin=m;return}if(pt.size>1)return;
 const k=.0085/Math.sqrt(V.want.z),dt=Math.max(.008,(e.timeStamp-lt)/1000);lt=e.timeStamp;V.want.y+=dx*k;if(!showOn)V.want.p=clampP(V.want.p+dy*k);V.vel.y=V.vel.y*.6+dx*k/dt*.4;V.vel.p=showOn?0:V.vel.p*.6+dy*k/dt*.4;V.kick()};
const up=e=>{if(!pt.delete(e.pointerId)||!V)return;pin=null;if(pt.size)return;if(e.timeStamp-lt>70||calm.matches)V.vel.y=V.vel.p=0;V.drag=false;
 if(tap&&e.type==='pointerup'&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<8&&e.timeStamp-tap[2]<300){const o=tap[3];if(o?.up&&tap[2]-o.up<320&&Math.hypot(o[0]-tap[0],o[1]-tap[1])<30){const r=da.getBoundingClientRect();if(V.want.z>1.05)V.reset();else V.zoom(2.4,e.clientX-r.left,e.clientY-r.top);tap=null}else{tap.up=e.timeStamp;tap[3]=null}}else tap=null};
da.onpointerup=da.onpointercancel=up;
da.addEventListener('wheel',e=>{if(!V||showOn&&!e.ctrlKey)return;e.preventDefault();const r=da.getBoundingClientRect(),d=e.deltaY*(e.deltaMode===1?16:1);V.zoom(Math.exp(-Math.max(-120,Math.min(120,d))*(e.ctrlKey?.01:.0022)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
da.onkeydown=e=>{if(!V||e.ctrlKey||e.metaKey)return;const m={ArrowLeft:[0,-.2],ArrowRight:[0,.2],ArrowUp:[-.2,0],ArrowDown:[.2,0]}[e.key];if(m){e.preventDefault();V.want.p=clampP(V.want.p+m[0]);V.want.y+=m[1];V.kick()}else if(e.key==='+'||e.key==='=')V.zoom(1.35);else if(e.key==='-')V.zoom(1/1.35);else if(e.key==='0')V.reset()};
$('din').onclick=()=>V?.zoom(1.5);$('dout').onclick=()=>V?.zoom(1/1.5);$('dfit').onclick=()=>V?.reset();
$('dback').onclick=()=>B.go('tasarim');addEventListener('hashchange',()=>{if(location.hash!=='#kutu'&&showOn){backY=0;showMode(false)}});
new ResizeObserver(()=>{if(!$('d3').hidden)V?.resize()}).observe(da);
B.kit=()=>{if(!A.fonts.pacifico)return setTimeout(B.kit,100);if(!S){const o=A.store.get('lazer.kutu');S=Kit.clean(o?.s||KITS[0][2][0][1].d3);for(const k in EX)if(Array.isArray(o?.mins?.[k])&&o.mins[k].length===2&&o.mins[k].every(v=>Number.isFinite(v)&&v>=0))mins[k]=o.mins[k]}
 turn++;$('dop').value=0;$('dex').value=0;showOn&&showMode(false);lastY=0;form();da.classList.remove('on');moving=B.moving||Promise.resolve();calc()};
A.open3=(o,img)=>{if(!S)A.store.get('lazer.kutu')?.mins&&(mins=A.store.get('lazer.kutu').mins);S=Kit.clean({kerf:A.S.kerf,...(S?{t:S.t,kerf:S.kerf}:{}),...o});const src=img?.currentSrc||img?.src;$('dph').hidden=!src;if(src)$('dph').src=src;if(location.hash==='#kutu')B.kit();else B.go('kutu',img)};
A.warm=()=>{boot();lib().catch(()=>{})};
if(location.hash==='#kutu')B.go('kutu');
}
