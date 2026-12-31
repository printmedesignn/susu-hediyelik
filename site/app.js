const MUS=document.documentElement.dataset.mod==="musteri",EN=window.EN_;
{
const $=i=>document.getElementById(i),FONTS={pacifico:'Pacifico (el yazısı)',lobster:'Lobster (kalın el yazısı)',dancing:'Dancing Script (ince el yazısı)',baloo:'Baloo (yuvarlak)',playfair:'Playfair (klasik)',courgette:'Courgette (yumuşak el yazısı)',kaushan:'Kaushan (fırça)',comfortaa:'Comfortaa (modern yuvarlak)',bebas:'Bebas Neue (dar büyük harf)',cinzel:'Cinzel (zarif büyük harf)'};
const COL={kraft:['Kraft karton','#cfa678','#a97f52'],hus:['Huş','#ecd0a0','#c79e63'],ceviz:['Ceviz','#8f5c3a','#5c371f'],beyaz:['Beyaz','#fdfaf5','#c9beb1'],pembe:['Pudra pembe','#f3bfc0','#c58688'],mavi:['Bebek mavisi','#abcfe4','#6f9cb7'],lacivert:['Lacivert','#2c4163','#17253d'],siyah:['Siyah','#35302e','#100d0c'],adacayi:['Adaçayı','#a9b99a','#74866a'],hardal:['Hardal','#dfae45','#a3761b'],altin:['Altın','#d9b45f','#987426'],kirmizi:['Kırmızı','#bd3238','#7b1a20'],sari:['Sarı','#f6cf4a','#b88f1c'],turuncu:['Turuncu','#ec8a35','#a9561a'],turkuaz:['Turkuaz','#3fbdbd','#1f7f80'],yesil:['Yeşil','#6cb860','#3d7a35'],mor:['Mor','#8f6bc4','#5a3f86'],gri:['Gri','#a9b1b8','#737b82']};
const MODES={eng:'Kazınsın',cut:'Kesilip boşalsın',raised:'Ayrı parça, üstüne yapışsın',add:'Plakaya eklensin'};
const BASE={shape:'daire',w:220,h:160,name:'Şuşu',l2:'',l3:'',font:'pacifico',font2:'baloo',mode:'raised',size:86,size2:8,y:0,thick:.6,bridge:true,border:true,holes:0,hd:4,motif:'yok',kerf:0,bw:400,bh:400,guide:true,c1:'hus',c2:'beyaz',view:0,place:'ust',mcut:false,msize:13,t:3,x:0,items:[]};
// Şablonlar: [kategori, ad, ayarlar]. "name" verilen şablon kendi örnek yazısıyla açılır.
const E={mode:'engrave',thick:0},R={thick:.6};
const T=[
['Bebek','Boş plaka',{name:'',border:false}],['Bebek','İsim tabelası',{}],['Bebek','Doğum plakası',{...E,shape:'kutu',w:200,h:150,l2:'14 Mart 2026, 09.25',l3:'3.250 g, 50 cm',size:70,size2:9,motif:'kalp'}],
['Bebek','Ayıcık tabela',{shape:'ayi',w:220,h:205,size:76,y:18,border:false,c1:'ceviz'}],['Bebek','Tavşan tabela',{shape:'tavsan',w:190,h:260,size:80,y:48,border:false,c1:'pembe'}],
['Bebek','Bulut tabela',{shape:'bulut',w:260,h:165,size:66,y:14,border:false,c1:'mavi',motif:'yildiz',msize:10}],['Bebek','Balon tabela',{shape:'balon',w:170,h:215,size:78,y:-12,c1:'pembe',border:false}],
['Bebek','Gökkuşağı plaka',{shape:'kemer',w:190,h:230,size:78,motif:'gokkusagi',msize:38,l2:'Hoş geldin bebek',size2:9,c2:'hardal'}],['Bebek','Papatya çelenk',{motif:'papatya',place:'cevre',msize:12,size:62,border:false,c2:'pembe'}],
['Bebek','Araba tabela',{shape:'araba',w:260,h:150,size:58,y:14,border:false,c1:'mavi',c2:'lacivert',font:'baloo'}],
['Ev','Aile tabelası',{shape:'ev',w:230,h:230,name:'Yılmaz',l2:'Ailesi',l3:'2019’dan beri',size:66,size2:13,y:24,motif:'kalp',border:false,c2:'siyah'}],['Ev','Kapı numarası',{shape:'konsol',w:180,h:130,name:'12',font:'cinzel',size:60,l2:'Yılmaz Ailesi',size2:9,c1:'ceviz',c2:'altin'}],
['Ev','Selçuklu duvar süsü',{shape:'selcuk',w:240,size:56,motif:'selcuk',c1:'ceviz',c2:'hus',holes:1,font:'playfair',thick:.8}],['Ev','Çini çerçeveli plaka',{shape:'altigen',w:250,h:220,motif:'rozet',place:'cevre',msize:12,size:48,font:'playfair',c2:'lacivert'}],
['Ev','Laleli plaka',{shape:'kutu',w:260,h:130,motif:'lale',place:'yan',msize:52,size:80,c2:'kirmizi'}],['Ev','Mutfak plakası',{...E,shape:'fincan',w:210,h:170,name:'Kahve',l2:'Her zaman taze',size:50,size2:9,y:-4,x:-28,border:false,font:'lobster'}],
['Ev','Duvar ismi',{shape:'yalniz',w:350,c1:'siyah',thick:1}],['Ev','Masa ismi',{shape:'ayakli',w:200,c1:'ceviz',thick:1,font:'lobster'}],
['Düğün','Pasta süsü',{shape:'topper',w:150,name:'Elif & Can',c1:'altin',thick:1}],['Düğün','Masa numarası',{shape:'ayakli',w:90,name:'7',font:'playfair',c1:'altin',thick:.5}],
['Düğün','Nikâh hediyeliği',{...E,shape:'kalp',w:75,h:70,name:'Elif & Can',l2:'20.06.2027',size:66,size2:5,y:-3,holes:0,border:true,font:'courgette'}],['Düğün','Nişan plakası',{shape:'oval',w:260,h:180,name:'Elif & Can',l2:'20 Haziran 2027',size:74,size2:10,motif:'yuzuk',msize:18,c1:'beyaz',c2:'altin'}],
['Düğün','Yapraklı davet plakası',{...E,shape:'kemer',w:150,h:210,name:'Elif & Can',l2:'Evleniyoruz',l3:'20 Haziran 2027',size:74,size2:8,motif:'dal',msize:30,font:'courgette'}],
['Hediye','Anahtarlık',{...E,shape:'kontur',w:75,holes:1,font:'lobster',border:false}],['Hediye','Kitap ayracı',{...E,shape:'etiket',w:42,h:150,l2:'okuyor',size:80,size2:6,motif:'kelebek',msize:52,holes:1,border:true,font:'courgette'}],
['Hediye','Bardak altlığı',{...E,w:95,motif:'rozet',place:'cevre',msize:13,size:56,border:false}],['Hediye','Öğretmene hediye',{...E,shape:'elma',w:170,h:180,l2:'En iyi öğretmen',size:64,size2:9,y:14,border:false,c1:'kirmizi'}],
['Hediye','Valiz etiketi',{...E,shape:'etiket',w:62,h:105,l2:'0555 555 01 23',size:76,size2:5,motif:'araba',msize:34,holes:1,hd:5}],['Hediye','Mezuniyet plakası',{...E,shape:'konsol',w:200,h:140,l2:'2027 mezunu',motif:'kep',msize:26,size:62,size2:11,font:'playfair'}],
['Hediye','Müzik plakası',{...E,shape:'kapsul',w:220,h:90,motif:'nota',place:'yan',msize:38,size:76,c1:'siyah'}],['Hediye','Nazarlık',{...E,w:90,motif:'nazar',msize:36,size:56,holes:1,c1:'mavi'}],
['Evcil','Kemik künye',{...E,shape:'kemik',w:60,h:32,name:'Karamel',l2:'0555 555 01 23',size:62,size2:4,border:false,font:'baloo'}],['Evcil','Kedi tabela',{shape:'kedi',w:190,h:180,name:'Pamuk',size:72,y:16,border:false,c1:'siyah',font:'baloo'}],
['Evcil','Patili plaka',{shape:'kutu',w:220,h:130,name:'Karamel',motif:'pati',place:'cevre',msize:12,size:60,border:false,c2:'ceviz'}],['Evcil','Mama köşesi',{...E,shape:'kapsul',w:240,h:85,name:'Karamel',motif:'pati',place:'yan',msize:48,size:80,font:'lobster'}],
['Özel gün','Yılbaşı süsü',{...E,w:85,h:85,l2:'2027',size:68,size2:7,motif:'kar',holes:1,hd:3}],['Özel gün','Çam ağacı süsü',{...E,shape:'cam',w:85,h:105,size:46,y:20,holes:1,hd:3,border:false,c1:'adacayi'}],
['Özel gün','Kar taneli süs',{...E,shape:'cicek',w:95,motif:'kar',place:'cevre',msize:14,mcut:true,size:44,holes:1,hd:3,border:false,c1:'beyaz'}],['Özel gün','Ramazan süsü',{shape:'daire',w:180,name:'Hoş geldin',l2:'Ramazan',size:70,size2:20,motif:'hilal',msize:26,c1:'lacivert',c2:'altin',holes:1}],
['Özel gün','Sevgililer günü',{shape:'kalp',w:190,h:175,name:'Elif & Can',size:70,y:-14,border:true,c1:'kirmizi',c2:'beyaz'}],['Özel gün','Anneler Günü',{...E,shape:'oval',w:220,h:160,name:'Canım Annem',l2:'Seni çok seviyoruz',motif:'papatya',place:'cevre',msize:11,size:58,size2:8,border:false,font:'courgette'}]];
// Örneklerin hepsinde isim yerine Şuşu yazar; ürünün kendi sözü (Mutfak, Tuz, Doktor…) alt satıra iner
{const kisi=['Yılmaz','Karamel','Pamuk','Elif & Can'],aile=t=>t?.replace('Yılmaz','Şuşu');
 for(const k of KITS)for(const[,v]of k[2])if(v.d3.name)v.d3.name===v.d3.name.toLocaleUpperCase('tr')?v.d3.name='ŞUŞU':delete v.d3.name;
 for(const v of[...(typeof CATALOG==='undefined'?[]:CATALOG).flatMap(p=>p[2].map(x=>x[1])),...T.map(t=>t[2])]){const n=v.name;if(v.l2)v.l2=aile(v.l2);if(!n)continue;delete v.name;if(kisi.includes(n))continue;const w=aile(n),no=/^\d+$/.test(n);
  if(v.shape==='kontur'||Geo.CUT.includes(v.shape)){v.name='Şuşu '+({Bir:1,Otuz:30,Kırk:40,Elli:50}[w]||w);continue}
  if(v.l2==='aylık')v.l2=n+' aylık';else if(n==='Wi-Fi')v.l2='Wi-Fi: '+v.l2;else if(v.l2==='Ramazan')v.l2=n+' Ramazan';else{if(v.l2)v.l3=v.l2;v.l2=no?'No: '+n:w;const h=Geo.SHAPES[v.shape||'daire'][2]?v.w||220:v.h||160;v.size2=Math.round(Math.max(v.size2||8,h*.1)*10)/10}}
 // Sığmayanların önceden bulunmuş boyu ve yeri
 if(typeof SIGAR!=='undefined')for(const[k,o]of Object.entries(SIGAR)){const[a,b]=k.split('/');Object.assign(a==='s'?T[b][2]:CATALOG[a][2][b][1],o)}}
// Katalog: elle hazırlanan örnekler + catalog.js içindeki ürünler. [kategori, ürün, [[çeşit, ayarlar], ...]]
const BLANK=T[0][2],HAND=[...new Set(T.map(t=>t[0]))].map(c=>[c,'Seçme '+c.toLocaleLowerCase('tr')+' ürünleri',T.filter(t=>t[0]===c&&t[2]!==BLANK).map(t=>[t[1],t[2]])]);
const CAT=[...KITS,...(typeof CATALOG==='undefined'?[]:CATALOG),...HAND,...YENI],CATS=[...new Set(CAT.map(p=>p[0]))];
EN?.katalog(CAT);
const NAMES=new Set(CAT.flatMap(p=>p[2].map(v=>v[1].name)).filter(Boolean));let person='Şuşu',yolG='hediyelik',yolN=null,query='';
const KEEP=['name','bw','bh','kerf','view'];
const opts=(id,o)=>$(id).innerHTML=Object.entries(o).map(([k,v])=>`<option value="${k}">${Array.isArray(v)?v[0]:v}</option>`).join('');
opts('font',FONTS);opts('font2',FONTS);opts('shape',Geo.SHAPES);opts('motif',Geo.MOTIFS);const{kraft:_kr,...AHS}=COL;opts('c1',AHS);opts('c2',AHS);
const ids=['name','l2','l3','font','font2','mode','size','size2','y','thick','bridge','shape','motif','w','h','holes','hd','border','c1','c2','place','mcut','msize','t','x','bw','bh','kerf','guide'];
// Kaydedilmiş veya eski bir kaydı güvenli değerlere çevirir
const clean=o=>{const s={...BASE};for(const i of ids){const v=o?.[i],e=$(i);if(v==null)continue;if(e.type==='checkbox')s[i]=!!v;else if(e.type==='text')s[i]=String(v).slice(0,e.maxLength);else if(e.tagName==='SELECT'){if([...e.options].some(x=>x.value===String(v)))s[i]=i==='holes'?+v:v}else if(v!==''&&isFinite(v))s[i]=Math.min(+e.max,Math.max(+e.min,+v))}s.view=o?.view?1:0;s.items=(Array.isArray(o?.items)?o.items:[]).slice(0,80).filter(i=>i&&(i.k==='yazi'||(Geo.lib(i.k)&&i.k!=='yok'))).map((i,n)=>{const q=(v,d,a,b)=>{v=Number.isFinite(+v)?+v:d;return Math.min(b,Math.max(a,v))};return{id:n+1,k:i.k,x:q(i.x,0,-900,900),y:q(i.y,0,-900,900),w:q(i.w,30,1,900),h:q(i.h,30,.4,900),r:q(i.r,0,-360,360),f:i.f?1:0,m:MODES[i.m]?i.m:'eng',...(i.k==='yazi'?{text:String(i.text??'').slice(0,50),font:FONTS[i.font]?i.font:'baloo'}:{})}});return s};
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
let stp='yazi',sel=null,drag=null,VB=null,S={...BASE},hist=[],pos=-1,fonts={},cur=null,saved=[],tm;
const nf=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:0});
function show(){for(const i of ids){const e=$(i);if(e.type==='checkbox')e.checked=S[i];else if(e!==document.activeElement||e.value!=S[i])e.value=S[i]}ui()}
function ui(){
 for(const e of document.querySelectorAll('#design input[type=range]'))e.previousElementSibling.querySelector('output').textContent=(+e.value).toLocaleString('tr-TR')+e.dataset.u;
 const solo=Geo.CUT.includes(S.shape),k=S.shape==='kontur'||solo;document.querySelectorAll('.nk').forEach(e=>e.hidden=k);
 $('hw').hidden=!!Geo.SHAPES[S.shape][2];$('holes').parentElement.hidden=$('mode').parentElement.hidden=solo;$('hd').parentElement.hidden=!S.holes||solo;$('tw').hidden=S.shape!=='ayakli';document.querySelectorAll('.mo').forEach(e=>e.hidden=k||S.motif==='yok');$('bl').hidden=S.mode!=='raised'&&!solo;$('gl').hidden=$('c2').parentElement.hidden=S.mode!=='raised'||solo;
 $('v0').setAttribute('aria-pressed',!S.view);$('v1').setAttribute('aria-pressed',!!S.view);$('undo').disabled=pos<1;$('redo').disabled=pos>=hist.length-1}
let uid=0;
function product(g,S){const cp='cp'+uid++;
 const b=Geo.box([...g.body,...g.raised,...g.front,...(g.ui||[])]),u=Math.max(b.w,b.h),p=u*.07,A=COL[S.c1],B=COL[S.c2],D=Geo.d,x=b.x-p,y=b.y-p,w=b.w+2*p,h=b.h+2*p,t=Math.min(3,u*.014);
 let grain='';if(['hus','ceviz'].includes(S.c1))for(let i=0;i<34;i++){const q=b.y+b.h*i/33,a=Math.sin(i*2.7)*u*.012;grain+=`<path d="M${b.x} ${q}q${b.w*.25} ${a} ${b.w*.5} 0t${b.w*.5} ${-a}" stroke="${A[2]}" stroke-opacity="${.13+.12*Math.abs(Math.sin(i*5))}" stroke-width="${u*.0035}" fill="none"/>`}
 const P=(ps,a)=>ps.length?`<path fill-rule="evenodd" d="${D(ps)}" ${a}/>`:'';
 const ink=['siyah','lacivert','ceviz','kirmizi'].includes(S.c1)?(S.c1==='ceviz'?'#2e170b':'#e9e2da'):'#5d3417';
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}"><defs><clipPath id="${cp}"><path clip-rule="evenodd" d="${D(g.body)}"/></clipPath></defs>`
 +P(g.front,`fill="${A[2]}"`)+P(g.body,`fill="#3a120a" fill-opacity=".28" transform="translate(${t*1.6} ${t*2.6})"`)+P(g.body,`fill="${A[2]}" transform="translate(${t*.35} ${t*.7})"`)+P(g.body,`fill="${A[1]}"`)+`<g clip-path="url(#${cp})">${grain}</g>`
 +P(g.eng,`fill="${ink}"`)+P(g.raised,`fill="#2b1005" fill-opacity=".35" transform="translate(${t} ${t*1.6})"`)+P(g.raised,`fill="${B[2]}" transform="translate(${t*.35} ${t*.75})"`)+P(g.raised,`fill="${B[1]}"`)+'</svg>'}
function draw(){
 ui();if(!fonts.pacifico)return;
 const g=Geo.build(S,fonts);g.ui=S.items.map(corners);const sh=Geo.sheet(g,S),b=Geo.box(g.body);cur={g,sh};
 $('art').className=S.view?'file':'';$('art').innerHTML=S.view?Geo.svg(sh).replace(/<\?xml.*?\?>/,'').replaceAll('stroke-width="0.1"','stroke-width="1.5" vector-effect="non-scaling-stroke"').replace(/<path /g,'<path vector-effect="non-scaling-stroke" '):product(g,S);overlay(g);bar();
 const L=Geo.len(sh.parts.flatMap(p=>p.cut));
 $('info').textContent=`Plaka ${nf(b.w)} × ${nf(b.h)} mm. Gereken malzeme ${nf(sh.W)} × ${nf(sh.H)} mm, kesim yolu ${(L/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})} m.`;
 costs();const w=[...g.warn];if(!sh.ok)w.unshift(`Parçalar ${nf(S.bw)} × ${nf(S.bh)} mm tablaya sığmıyor.`);else if(sh.turn)w.push('Tablaya sığması için dosyayı makine programında 90° çevirin.');
 $('mwarn').replaceChildren(...g.warn.map(t=>{const l=document.createElement('li');l.textContent=t;return l}));const ib=$('steps').lastElementChild;if(ib&&!MUS)ib.textContent=w.length?`İndir (${w.length})`:'İndir';$('warn').replaceChildren(...(w.length?w:['Sorun görünmüyor, kesim denemesine hazır.']).map(t=>{const l=document.createElement('li');l.textContent=t;return l}))}
// --- Sürükle bırak düzenleyici. sel: null | 'plate' | 'text' | sembol id ---
const item=()=>typeof sel==='number'?S.items.find(i=>i.id===sel):null;
const rot=(x,y,r)=>{const a=r*Math.PI/180;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const corners=i=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=rot(a*i.w/2,b*i.h/2,i.r);return[i.x+p[0],i.y+p[1]]});
function frame(g){ // seçili nesnenin çerçevesi
 const i=item();if(i)return i;const b=sel==='plate'?Geo.box(g.body):sel==='text'?g.tb:null;return b&&{x:b.x+b.w/2,y:b.y+b.h/2,w:b.w,h:b.h,r:0}}
const pts=p=>p.map(q=>q.join()).join(' ');
function overlay(g){
 const svg=$('art').querySelector('svg');if(!svg||S.view)return;
 if(drag&&VB)svg.setAttribute('viewBox',VB);else VB=svg.getAttribute('viewBox');
 const u=1/(svg.getScreenCTM()?.a||1),f=frame(g),b=Geo.box(g.body);
 let o=`<path data-s="plate" d="${Geo.d(Geo.outers(g.body))}" fill="transparent"/>`;
 if(g.tb)o+=`<rect data-s="text" x="${g.tb.x}" y="${g.tb.y}" width="${g.tb.w}" height="${g.tb.h}" fill="transparent" style="cursor:move"/>`;
 for(const i of S.items){const w=Math.max(i.w,18*u),h=Math.max(i.h,18*u);o+=`<polygon data-s="${i.id}" points="${pts(corners({...i,w,h}))}" fill="transparent" style="cursor:move"/>`}
 if(drag?.gx!=null)o+=`<path d="M${drag.gx} ${b.y-20}V${b.y+b.h+20}" stroke="#d4006a" stroke-width="${1.5*u}"/>`;
 if(drag?.gy!=null)o+=`<path d="M${b.x-20} ${drag.gy}H${b.x+b.w+20}" stroke="#d4006a" stroke-width="${1.5*u}"/>`;
 if(f){const q=`fill="none" stroke-width="${1.6*u}"`,c=pts(corners(f));o+=`<polygon points="${c}" ${q} stroke="#fff"/><polygon points="${c}" ${q} stroke="#0050d8" stroke-dasharray="${5*u} ${4*u}"/>`;
  const hs=[[-1,-1],[1,-1],[1,1],[-1,1]];if(sel!=='text')for(const e of[[0,-1],[1,0],[0,1],[-1,0]])if((e[0]?f.h:f.w)>34*u)hs.push(e);
  const dot=(x,y,k,cur)=>`<circle data-h="${k}" cx="${x}" cy="${y}" r="${15*u}" fill="transparent" style="cursor:${cur}"/><circle cx="${x}" cy="${y}" r="${6.5*u}" fill="${k==='rot'?'#0050d8':'#fff'}" stroke="${k==='rot'?'#fff':'#0050d8'}" stroke-width="${2*u}" pointer-events="none"/>`;
  if(item()){const e=rot(0,-f.h/2,f.r),t=rot(0,-f.h/2-28*u,f.r);o+=`<path d="M${f.x+e[0]} ${f.y+e[1]}L${f.x+t[0]} ${f.y+t[1]}" stroke="#0050d8" stroke-width="${1.6*u}"/>`+dot(f.x+t[0],f.y+t[1],'rot','grab')}
  for(const[x,y]of hs.reverse()){const p=rot(x*f.w/2,y*f.h/2,f.r);o+=dot(f.x+p[0],f.y+p[1],x+','+y,x&&y?(x*y>0?'nwse-resize':'nesw-resize'):x?'ew-resize':'ns-resize')}}
 svg.insertAdjacentHTML('beforeend','<g>'+o+'</g>')}
const at=(e,m)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
const inv=()=>$('art').querySelector('svg')?.getScreenCTM()?.inverse();
$('art').addEventListener('pointerdown',e=>{
 if(S.view||drag||e.button||!cur)return;const h=e.target.dataset?.h,s=e.target.dataset?.s;
 if(!h){sel=s?(/^\d/.test(s)?+s:s):null;if(!sel){later();return}}
 e.preventDefault();$('art').focus({preventScroll:true});$('art').setPointerCapture(e.pointerId);const m=inv();drag={id:e.pointerId,h,m,p:at(e,m),f:{...frame(cur.g)},s:JSON.parse(JSON.stringify(S)),px:[e.clientX,e.clientY],go:false};later()});
$('art').addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;if(!drag.go&&Math.hypot(e.clientX-drag.px[0],e.clientY-drag.px[1])<4)return;drag.go=true;
 const p=at(e,drag.m),f=drag.f,u=drag.m.a,i=item(),dx=p[0]-drag.p[0],dy=p[1]-drag.p[1],cl=(v,a,b)=>Math.min(b,Math.max(a,v)),r1=v=>Math.round(v*10)/10;drag.gx=drag.gy=null;
 if(!drag.h){
  if(sel==='plate')return;let x=f.x+dx,y=f.y+dy;
  if(!e.altKey){const o=S.items.filter(q=>q!==i);for(const c of[0,...o.map(q=>q.x)])if(Math.abs(x-c)<6*u){x=drag.gx=c;break}for(const c of[0,...o.map(q=>q.y)])if(Math.abs(y-c)<6*u){y=drag.gy=c;break}}
  if(i){i.x=r1(x);i.y=r1(y)}else{S.x=cl(r1(drag.s.x+x-f.x),-150,150);S.y=cl(r1(drag.s.y+y-f.y),-150,150)}
 }else if(drag.h==='rot'){let a=Math.atan2(p[1]-f.y,p[0]-f.x)*180/Math.PI+90;const n=Math.round(a/15)*15;if(Math.abs(a-n)<3&&!e.altKey)a=n;i.r=Math.round(((a+540)%360-180)*10)/10}
 else{const[hx,hy]=drag.h.split(',').map(Number),d=rot(dx,dy,-f.r);let w=f.w+hx*d[0],h=f.h+hy*d[1];
  if(sel==='plate'){const q=Geo.SHAPES[S.shape][2],z=drag.s;let W=z.w+2*hx*d[0],H=z.h+2*hy*d[1];if(q)W=hx?W:z.w+2*hy*d[1];S.w=cl(Math.round(W),20,600);if(!q)S.h=cl(Math.round(H),20,600)}
  else{if(hx&&hy&&!e.shiftKey||sel==='text'){const k=Math.max(.02,(w/f.w+h/f.h)/2);w=f.w*k;h=f.h*k}
   if(i){w=cl(w,2,900);h=cl(h,.5,900);const c=rot(hx*(w-f.w)/2,hy*(h-f.h)/2,f.r);Object.assign(i,{w:r1(w),h:r1(h),x:r1(f.x+c[0]),y:r1(f.y+c[1])})}
   else{const k=w/f.w;S.size=cl(Math.round(drag.s.size*k),30,120);S.size2=cl(Math.round(drag.s.size2*k),3,30)}}}
 show();later()});
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;const go=drag.go;drag=null;if(e.type==='pointercancel'&&go&&hist[pos])S=clean(JSON.parse(hist[pos]));show();later();if(go)commit()};
$('art').addEventListener('pointerup',drop);$('art').addEventListener('pointercancel',drop);
$('art').addEventListener('dblclick',()=>{const t=sel==='text'?'name':item()?.k==='yazi'?'itext':'';if(t==='name')step('yazi',false);if(t){$(t).focus();$(t).select()}});
function add(k,p){
 S.view=0;if(S.items.length>=80)return;const m=Math.min(S.w,Geo.SHAPES[S.shape][2]?S.w:S.h),i={id:Math.max(0,...S.items.map(q=>q.id))+1,k,x:0,y:0,w:0,h:0,r:0,f:0,m:'eng'};if(k==='yazi'){i.text='Yazı';i.font='baloo'}
 const b=Geo.box(Geo.raw(i,fonts)),z=m*(k==='yazi'?.4:.24)/Math.max(b.w,b.h);i.w=Math.round(b.w*z*10)/10;i.h=Math.round(b.h*z*10)/10;
 if(p){i.x=Math.round(p[0]*10)/10;i.y=Math.round(p[1]*10)/10}else{const n=S.items.length%6;i.x=n*m*.05;i.y=-m*.25+n*m*.05}
 S.items.push(i);sel=i.id;show();commit();later();const c=$('art').querySelector('svg')?.getScreenCTM();if(c){const q=new DOMPoint(i.x,i.y).matrixTransform(c);ripple(q.x,q.y)}}
const dup=()=>{const i=item();if(!i||S.items.length>=80)return;const n={...i,id:Math.max(...S.items.map(q=>q.id))+1,x:i.x+8,y:i.y+8};S.items.push(n);sel=n.id;commit();later()};
const del=()=>{if(sel==='text'){S.name=S.l2=S.l3='';S.motif='yok'}else if(item())S.items=S.items.filter(i=>i.id!==sel);else return;sel=null;show();commit();later()};
const mid=()=>{const i=item();if(i)i.x=0;else S.x=0;show();commit();later()};
const flip=()=>{const i=item();if(i){i.f=i.f?0:1;commit();later()}};
$('bdup').onclick=dup;$('bdel').onclick=del;$('bmid').onclick=mid;$('bflip').onclick=flip;
$('imode').innerHTML=Object.entries(MODES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');opts('ifont',FONTS);
function bar(){const i=item();$('hint').hidden=!!sel;$('hint').textContent=S.view?'Düzenlemek için Ürün görünümüne geçin.':stp!=='susle'?'Yazıyı ve parçaları burada sürükleyebilirsiniz.':'Sembolü plakaya sürükleyin veya dokunun. Sonra köşelerinden boyutlandırın.';
 $('bdup').hidden=$('bflip').hidden=$('imode').hidden=!i;$('bdel').hidden=$('bmid').hidden=!i&&sel!=='text';$('plate').hidden=sel!=='plate';
 $('itsec').hidden=!i;if(!i)return;$('imode').value=i.m;const t=i.k==='yazi';document.querySelectorAll('.it').forEach(e=>e.hidden=!t);
 for(const[d,v]of[['iw',i.w],['ih',i.h],['ir',i.r],...(t?[['itext',i.text],['ifont',i.font]]:[])])if($(d)!==document.activeElement)$(d).value=v}
$('imode').onchange=e=>{const i=item();if(i){i.m=e.target.value;commit();later()}};
for(const[d,k]of[['iw','w'],['ih','h'],['ir','r']]){$(d).oninput=e=>{const i=item(),t=e.target;if(!i||t.value===''||!Number.isFinite(+t.value))return;i[k]=Math.min(+t.max,Math.max(+t.min,+t.value));later()};$(d).onchange=e=>{const i=item();if(i)e.target.value=i[k];commit()}}
const retext=(k,v)=>{const i=item();if(!i||i.k!=='yazi')return;const a=Geo.box(Geo.raw(i,fonts));i[k]=v;const b=Geo.box(Geo.raw(i,fonts));if(a.w>0&&b.w>0&&b.h>0){i.w=Math.round(i.w/a.w*b.w*10)/10;i.h=Math.round(i.h/a.h*b.h*10)/10}later();clearTimeout(tm);tm=setTimeout(commit,500)};
$('itext').oninput=e=>retext('text',e.target.value);$('ifont').onchange=e=>retext('font',e.target.value);
addEventListener('keydown',e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||!sel||S.view)return;const s=e.shiftKey?10:1,m={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key],i=item();
 if(m&&(i||sel==='text')){e.preventDefault();const o=i||S;o.x+=m[0];o.y+=m[1];if(!i)S=clean(S);show();later();clearTimeout(tm);tm=setTimeout(commit,400)}
 else if(/^(Delete|Backspace)$/.test(e.key)){e.preventDefault();del()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){e.preventDefault();dup()}else if(e.key==='Escape'){sel=null;later()}});
// --- Hareketler: cihazda "hareketi azalt" açıksa hiçbiri çalışmaz ---
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const wob=(el,k,ms=420)=>{if(!calm.matches)el.animate(k,{duration:ms,easing:'cubic-bezier(.3,1.4,.5,1)'})};
const fly=(cls,html,size,frames,opt)=>{const e=document.createElement('div');e.className='fx '+cls;e.setAttribute('aria-hidden','true');e.style.width=e.style.height=size+'px';e.innerHTML=html;document.body.append(e);e.animate(frames,{fill:'both',...opt}).onfinish=()=>e.remove()};
const PT=['kalp','yildiz','papatya'],PC=['#c9151f','#dfae45','#f3bfc0','#ecd0a0','#8f0d16'];
function party(el,n=18){ // düğmeden çıkan kalp ve yıldızlar
 if(calm.matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 for(let i=0;i<n;i++){const s=14+Math.random()*14,a=-Math.PI*(.12+.76*Math.random()),v=90+Math.random()*130,dx=Math.cos(a)*v,dy=Math.sin(a)*v,t=Math.random()*360-180,at=(p,q,k,w)=>`translate(${p-s/2}px,${q-s/2}px) scale(${k}) rotate(${w}deg)`;
  fly('',`<svg viewBox="-.6 -.6 1.2 1.2"><path fill="${PC[i%5]}" fill-rule="evenodd" d="${Geo.d(Geo.MOTIFS[PT[i%3]][1]())}"/></svg>`,s,[{transform:at(x,y,.3,0),opacity:1},{transform:at(x+dx,y+dy,1,t*.6),opacity:1,offset:.45,easing:'ease-in'},{transform:at(x+dx*1.25,y+dy+130,.8,t),opacity:0}],{duration:900+Math.random()*400,easing:'ease-out'})}}
const ripple=(x,y)=>{if(!calm.matches)fly('ringfx','',60,[{transform:`translate(${x-30}px,${y-30}px) scale(.3)`,opacity:.9},{transform:`translate(${x-30}px,${y-30}px) scale(1.7)`,opacity:0}],{duration:450,easing:'ease-out'})};
$('art').addEventListener('pointerdown',()=>$('art').getAnimations().forEach(x=>x.finish()),true); // sürükleme hareketsiz zeminde başlasın
let ptab='Semboller';
function palette(){
 const pic=(ps)=>{const b=Geo.box(ps),m=Math.max(b.w,b.h)*.04;return`<svg viewBox="${b.x-m} ${b.y-m} ${b.w+2*m} ${b.h+2*m}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${Geo.d(ps)}"/></svg>`};
 const word=t=>pic(Geo.raw({k:'yazi',font:'pacifico',text:t},fonts)),L={Semboller:()=>Object.entries(Geo.MOTIFS).filter(([k])=>k!=='yok').map(([k,v])=>[v[0],pic(v[1]()),p=>add(k,p)]),'Şekiller':()=>Object.entries(Geo.BASIC).map(([k,v])=>[v[0],pic(v[1]()),p=>add(k,p)]),'Yazı':()=>[['Yazı ekle',word('Yazı'),p=>add('yazi',p)]],
 Plaka:()=>Object.entries(Geo.SHAPES).map(([k,v])=>[v[0],v[1]?pic(v[1](100,/oval|kutu|bulut|kapsul|konsol|araba/.test(k)?62:k==='kemer'||k==='etiket'?130:95)):word('Ad'),()=>{S.view=0;S.shape=k;sel='plate';show();commit();later()}])};
 $('ptabs').replaceChildren(...Object.keys(L).map(n=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',n===ptab);b.onclick=()=>{ptab=n;palette()};return b}));
 $('pal').scrollLeft=0;$('pal').replaceChildren(...L[ptab]().map(([n,svg,fn])=>{const b=document.createElement('button');b.title=n;b.setAttribute('aria-label',n);b.innerHTML=svg;let d=null,skip=false;
  b.onclick=()=>{if(skip){skip=false;return}fn()};
  const end=()=>{d?.g?.remove();$('art').classList.remove('over');d=null};
  const over=e=>{const r=$('art').getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom};
  b.onpointerdown=e=>{if(e.button)return;skip=false;d={x:e.clientX,y:e.clientY};if(e.pointerType==='mouse')b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(!d)return;if(!d.g){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;if(S.view){S.view=0;draw()}b.setPointerCapture(e.pointerId);d.g=document.createElement('div');d.g.className='ghost';d.g.innerHTML=svg;document.body.append(d.g)}d.g.style.transform=`translate(${e.clientX-32}px,${e.clientY-32}px)`;$('art').classList.toggle('over',over(e))};
  b.onpointerup=e=>{if(d?.g){skip=true;setTimeout(()=>skip=false,60);const m=inv();if(over(e)&&m)fn(at(e,m))}end()};b.onpointercancel=end;return b}))}
$('pal').addEventListener('wheel',e=>{if(!e.deltaX&&e.deltaY){e.preventDefault();$('pal').scrollLeft+=e.deltaY}},{passive:false});
addEventListener('resize',()=>later());
// --- Birim maliyet (satış, kâr ve vergi hesabı bilerek yok) ---
const MB={price:300,qty:1,sw:600,sh:400,waste:15,cut:10,eng:250,step:.1,mach:60,min:10,wage:200,extra:10,pack:20};let M={...MB};
const cleanM=o=>{const r={...MB};for(const k in MB){const e=$('m_'+k),v=o?.[k];if(v!=null&&v!==''&&Number.isFinite(+v))r[k]=Math.min(+e.max,Math.max(+e.min,+v))}r.qty=Math.round(r.qty);return r};
function costOf(sh,m){
 const cut=Geo.len(sh.parts.flatMap(p=>p.cut))/m.cut,score=Geo.len(sh.parts.flatMap(p=>p.score))/Math.max(m.cut,m.eng/3);
 let eng=0;for(const p of sh.parts)if(p.eng.length){const b=Geo.box(p.eng);eng+=Math.ceil(b.h/m.step)*b.w/m.eng}
 const sec=cut+score+eng,fit=(w,h)=>Math.floor(m.sw/w)*Math.floor(m.sh/h);
 const rows=[['Malzeme',sh.W*sh.H/(m.sw*m.sh)*m.price*(1+m.waste/100)],['Lazer çalışması',sec/3600*m.mach],['El işçiliği',m.min/60*m.wage],['Boya, yapıştırıcı, halka',m.extra],['Paket ve etiket',m.pack]];
 return{rows,sec,cut,eng,total:rows.reduce((s,r)=>s+r[1],0),fit:Math.max(fit(sh.W,sh.H),fit(sh.H,sh.W))}}
const tl=v=>v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL',dk=s=>s>=7200?Math.floor(s/3600)+' saat '+Math.round(s%3600/60)+' dk':s<60?Math.max(1,Math.round(s))+' sn':(s/60).toLocaleString('tr-TR',{maximumFractionDigits:s<600?1:0})+' dk';
function costs(){if(!cur)return;const c=costOf(cur.sh,M),mx=Math.max(...c.rows.map(r=>r[1]),1e-9),q=M.qty;
 $('ctot').innerHTML=`${tl(c.total)} <small>bir adet için</small>`;
 $('cbars').innerHTML=c.rows.map(([n,v])=>`<section style="padding:0;border:0"><div><span>${n}</span><b>${tl(v)}</b></div><i style="width:${(v/mx*100).toFixed(1)}%"></i></section>`).join('');
 $('cinfo').textContent=`Lazer süresi yaklaşık ${dk(c.sec)} (kesim ${dk(c.cut)}${c.eng?', kazıma '+dk(c.eng):''}). `+(c.fit?`Bir levhadan ${nf(c.fit)} adet çıkar.`:'Bu tasarım girilen levhaya sığmıyor.')+(q>1?` ${nf(q)} adet toplam ${tl(c.total*q)}, lazer süresi ${dk(c.sec*q)}${c.fit?', '+nf(Math.ceil(q/c.fit))+' levha gerekir':''}.`:'');
 $('csample').hidden=!Object.keys(MB).filter(k=>!/qty|min|waste|step/.test(k)).some(k=>M[k]===MB[k])}
const showM=()=>{for(const k in MB)if($('m_'+k)!==document.activeElement)$('m_'+k).value=M[k]};
for(const k in MB){$('m_'+k).oninput=e=>{const t=e.target;if(t.value===''||!Number.isFinite(+t.value)||+t.value<+t.min||+t.value>+t.max)return;M[k]=k==='qty'?Math.round(+t.value):+t.value;store.set('lazer.maliyet',M);costs()};$('m_'+k).onchange=e=>{M=cleanM({...M,[k]:e.target.value===''?MB[k]:e.target.value});e.target.value=M[k];store.set('lazer.maliyet',M);costs()}}
let raf;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)};
function commit(){clearTimeout(tm);const j=JSON.stringify(S);if(hist[pos]!==j){hist=hist.slice(Math.max(0,pos-80),pos+1);hist.push(j);pos=hist.length-1}store.set('lazer.son',S);ui()}
const setS=(o,c=true)=>{S=clean(o);show();if(c)commit();later()};
for(const i of ids){$(i).addEventListener('input',e=>{const el=e.target;if(el.type==='number'&&(el.value===''||!el.validity.valid&&!el.validity.stepMismatch))return;S[i]=el.type==='checkbox'?el.checked:/number|range/.test(el.type)||i==='holes'?+el.value:el.value;later();clearTimeout(tm);tm=setTimeout(commit,500)});
 $(i).addEventListener('change',e=>{if(e.target.type==='number'){S=clean({...S,[i]:e.target.value});e.target.value=S[i];later()}commit()})}
const apply=(o,el)=>{if(o.d3){if(!NAMES.has(S.name)&&S.name.trim())person=S.name;return App.open3({...o.d3,name:o.d3.name??person},el?.querySelector('img'))}if(!NAMES.has(S.name)&&S.name.trim())person=S.name;const k={};for(const i of KEEP)k[i]=S[i];k.name=o.name??person;sel=null;setS({...BASE,...o,...k});wob($('art'),[{transform:'scale(.86) rotate(-2.5deg)',opacity:.35},{transform:'none',opacity:1}]);step('yazi',false);git('tasarim',el?.querySelector('img'))};
let job=0;const low=t=>t.toLocaleLowerCase('tr'),HARF={ı:'i',ğ:'g',ş:'s',ç:'c',ö:'o',ü:'u',â:'a',î:'i',û:'u'},ara0=t=>low(String(t)).replace(/[ığşçöüâîû]/g,c=>HARF[c]).replace(/\u0307/g,'').replace(/[^a-z0-9]+/g,' ').trim();
// Ürün kodu: #B0001. Numaralar kod.js içinde sabit durur
const kodu=(u,v)=>{const n=KODLAR[u]?.[v];return n?'#B'+String(n).padStart(4,'0'):''},adi=(u,v)=>u+', '+v;
let dizin=null,araQ='',aradan=false,kac=60;
const dizinle=()=>dizin??=CAT.map(p=>{const e=x=>EN?' '+EN.cev(x):'',u=ara0(p[0]+e(p[0])+' '+p[1]+e(p[1])).replace('wi fi','wi fi wifi');return{p,u:' '+u,v:p[2].map(([n,o])=>{const d=o.d3||o,a=ara0(n+e(n));return{p,n,o,k:KODLAR[p[1]]?.[n],a:' '+u+' '+a,h:' '+u+' '+a+' '+ara0([d.name,d.l2,d.l3,COL[d.c1]?.[0],COL[d.c2]?.[0],COL[d.c3]?.[0],...[COL[d.c1]?.[0],COL[d.c2]?.[0]].filter(Boolean).map(e)].filter(Boolean).join(' '))}})}});
// Aranan kelime, kelime başından eşleşir; çoğul eki ve k/ğ değişimi sorun olmaz
const kalip=w=>{let x=w.length>5?w.replace(/l[ae]r$/,''):w;x=x.length>4&&x.endsWith('k')?x.slice(0,-1)+'[kg]':x;return new RegExp(' '+x)};
function bul(q){const D=dizinle(),t=ara0(q),V=D.flatMap(d=>d.v),m=t.replace(/ /g,'').match(/^(b?)0*(\d{1,4})$/),kod=m&&(m[1]||t.length>2)?V.find(v=>v.k===+m[2]):null;if(kod&&m[1])return{u:[],v:[kod]};if(m?.[1]||/^b0*$/.test(t))return{u:[],v:[],kod:1};
 const w=t.split(' ').filter(Boolean).map(kalip),hep=s=>w.every(r=>r.test(s));if(!w.length)return{u:CAT,v:[]};const U=D.filter(d=>hep(d.u)),u=new Set(U.map(d=>d.p)),L=V.filter(v=>!u.has(v.p)&&v!==kod&&hep(v.h));return{u:U.map(d=>d.p),v:[...(kod?[kod]:[]),...L.filter(v=>hep(v.a)),...L.filter(v=>!hep(v.a))]}}
// Ürün sayfaları: adres #3d, #yapboz, #hediyelik; sonra /c2 kategori, /57 ürün
// Vitrin rafları: ürün asıl yerinde de durur
const RAF={resimli:['Doğum haritası','Çocuk boy cetveli','Ahşap masa takvimi','Burç plakası','Özel gün plakası','Şehir magneti','Renkli mutfak tabelası','Tarif tablosu'],foto:['Fotoğraflı tablo','Şarkımız plakası','Fotoğraflı magnet','Fotoğraflı anahtarlık','Fotoğraflı yapboz','Evcil hayvan hatırası'],yeni:['Doğum haritası','Çocuk boy cetveli','Ahşap masa takvimi','Burç plakası','Özel gün plakası','Şehir magneti','Renkli mutfak tabelası','Tarif tablosu','Fotoğraflı tablo','Şarkımız plakası','Fotoğraflı magnet','Fotoğraflı anahtarlık','Fotoğraflı yapboz','Evcil hayvan hatırası','Desenli duvar tablosu','Desenli aile tabelası','Desenli duvar saati','Düğün ve nişan magneti','Desenli bardak altlığı','Desenli hediye etiketi','Renkli anahtarlık','Renkli magnet','Renkli kapı isimliği','Renkli manzara yapbozu','Çocuk odası saati','Renkli bardak altlığı','Renkli kitap ayracı','Aylık bebek kartları','Hafıza oyunu','Gölge eşleştirme','Yarısını bul oyunu','İsimli gece lambası','Işıklı ev','Telefon standı','Masa düzenleyici','Yüzük kutusu','Şişe kutusu','Bölmeli şekerlik','Ramazan sayacı'],renkli:['Desenli duvar tablosu','Desenli aile tabelası','Desenli duvar saati','Düğün ve nişan magneti','Desenli bardak altlığı','Desenli hediye etiketi','Renkli anahtarlık','Renkli magnet','Renkli kapı isimliği','Renkli manzara yapbozu','Çocuk odası saati','Renkli bardak altlığı','Renkli kitap ayracı','Aylık bebek kartları','Hafıza oyunu','Gölge eşleştirme','Yarısını bul oyunu'],ramazan:['Ramazan sayacı','Bölmeli şekerlik','Işıklı ev','İsimli gece lambası','Fener','Ramazan tabelası','Bayram şekeri etiketi','Kandil ve bayram süsü'],sevgili:['Şarkımız plakası','Fotoğraflı tablo','Fotoğraflı anahtarlık','Yüzük kutusu','İsimli gece lambası','Şişe kutusu','Sevgililer Günü plakası','Çift anahtarlığı','Kolye ucu','Takı kutusu','Yıldönümü plakası']},icinde=(p,g)=>RAF[g]?RAF[g].includes(p[1]):grOf(p)===g,sirala=(L,g)=>RAF[g]?RAF[g].map(n=>L.find(p=>p[1]===n)).filter(Boolean):L;
const GR={yeni:'Yeni gelenler',foto:'Fotoğraflı hediyeler',resimli:'Ev ve özel gün hediyeleri',renkli:'Renkli baskılı ürünler',ramazan:'Ramazan ve bayram',sevgili:'Sevgililer Günü','3d':'3D ürünler',yapboz:'Yapboz ve oyunlar',hediyelik:'Tabela ve hediyelik',hepsi:'Bütün ürünler',ara:'Arama'},DCATS=CATS.filter(c=>c!=='3 boyutlu'),grOf=p=>{const d=p[2][0][1].d3;return!d?'hediyelik':['puzzle','bultak','isimyap','xox','tangram','esle','uvyapboz','fotoyapboz'].includes(d.kind)?'yapboz':'3d'};
const vary=n=>/^\d+$/.test(n||'')?CAT[+n]:null,git=h=>window.Bulk.go(h);
let geriH='menu';
function gallery(){const my=++job,prod=vary(yolN),c=!prod&&/^c\d+$/.test(yolN||'')?DCATS[+yolN.slice(1)]:null,G=prod?(RAF[yolG]?yolG:grOf(prod)):yolG,ust=!prod&&!c,ara=ust&&(G==='hediyelik'||G==='hepsi'||G==='ara'),w=ara?ara0(query).split(' ').filter(Boolean):[],R=w.length?bul(query):null;
 geriH=prod&&aradan?'ara':prod?(G==='hediyelik'?G+'/c'+DCATS.indexOf(prod[0]):G):c?G:'menu';$('back').hidden=geriH==='menu';$('back').textContent='‹ '+(prod&&aradan?GR.ara:prod&&G==='hediyelik'?prod[0]:GR[G]);$('arab').hidden=ara;$('find').parentElement.hidden=!ara;
 const L=prod?[]:sirala(CAT.filter(p=>R?R.u.includes(p):c?p[0]===c:G==='hepsi'||G==='ara'||icinde(p,G)),R?'':G);
 $('tplh').textContent=prod?prod[1]:c||GR[G];$('tpln').textContent=prod?'Beğendiğiniz çeşide dokunun.'+(MUS&&DUKKAN.fiyat[prod[1]]?' '+App.tl0(DUKKAN.fiyat[prod[1]])+(EN?' and up.':' ve üstü.'):''):R?(L.length||R.v.length?[L.length&&L.length+' ürün',R.v.length&&R.v.length.toLocaleString('tr-TR')+' çeşit'].filter(Boolean).join(', ')+' bulundu.':R.kod?'Bu kodda ürün yok. Kodu kontrol edin, örneğin #B0001.':'Bu aramada ürün bulunamadı. Daha kısa bir kelime deneyin.'):G==='ara'?'Ürün adı, konu, renk veya kod yazın.':c||G!=='hediyelik'?'Bir ürün seçin.':'Önce bir konu seçin.';
 const fiyat=p=>{const f=MUS&&DUKKAN.fiyat[p[1]];return f?App.tl0(f)+(EN?' and up':' ve üstü'):''};const card=(n,sub,o,fn)=>{const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span');s.textContent=n;b.append(i,s);if(sub){const m=document.createElement('small');m.textContent=sub;b.append(m)}b.onclick=fn;return[b,i,o]};
 const urun=p=>card(p[1],fiyat(p)||p[2].length+' çeşit',p[2][0][1],()=>git((RAF[G]?G:grOf(p))+'/'+CAT.indexOf(p)));
 const cesit=(p,n,o,ad)=>{const c=card(ad,kodu(p[1],n),o,()=>{store.set('lazer.urun',{...store.get('lazer.urun'),[o.d3?'kutu':'tasarim']:[p[1],n]});apply(o,c[0])});return c};
 const q=prod?prod[2].map(([n,o])=>{return cesit(prod,n,o,n)})
  :!w.length&&!c&&G==='hediyelik'?DCATS.map((k,i)=>{const l=CAT.filter(p=>p[0]===k);return card(k,l.length+' ürün',(l.find(p=>!p[2][0][1].d3)||l[0])[2][0][1],()=>git('hediyelik/c'+i))}):[...L.map(urun),...(R?R.v.slice(0,kac).map(v=>cesit(v.p,v.n,v.o,adi(v.p[1],v.n))):[])];$('dahac').hidden=!R||R.v.length<=kac;
 q.forEach((x,i)=>x[0].style.setProperty('--i',Math.min(i,14)));$('tpl').replaceChildren(...q.map(x=>x[0]));if(!fonts.pacifico)return;
 // Hazır resimler hemen, kalanlar ekran boşta kaldıkça çizilir; çizilen saklanır
 const put=(x,src)=>{const m=new Image();m.alt='';m.decoding='async';m.draggable=false;m.src=src;m.onerror=()=>{if(x[2].d3&&!m.dataset.y){m.dataset.y=1;m.src=svgUrl(Kit.pic({name:'Şuşu',...x[2].d3},fonts,COL))}};x[1].replaceChildren(m)};
 const slow=q.filter(x=>{const u=x[2].d3?thumb3(x[2]):pics.get(x[2]);if(u)put(x,u);return!u});
 const next=()=>{const t0=performance.now();while(slow.length&&my===job&&performance.now()-t0<6){const x=slow.shift(),s=clean({...BASE,...x[2]}),u=svgUrl(product(Geo.build(s,fonts),s));pics.set(x[2],u);put(x,u)}if(slow.length&&my===job)rest(next)};if(slow.length)rest(next);if(G!=='hediyelik')App.warm?.()}
// Ana sayfa: resimler, kısa yollar
const URET=['Kitap kutu','Fener','Kumbara','İsim yapbozu','Katmanlı isim','Bebek odası tabelası','Pasta süsü','İsim anahtarlığı'].map(n=>CAT.find(p=>p[1]===n)).filter(Boolean);
$('uret').append(...URET.map(p=>{const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span');s.textContent=p[1];b.append(i,s);b.onclick=()=>git(grOf(p)+'/'+CAT.indexOf(p));return b}));
document.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{const e=$(b.dataset.to);e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});(e.id==='hak'?e.querySelector('h1'):e).focus({preventScroll:true})});
const KART=[...Object.keys(RAF).map(g=>[g,GR[g]]),['3d','3D ürünler'],['yapboz','Yapboz ve oyunlar'],...DCATS.map((c,i)=>['hediyelik/c'+i,c])].map(([g,n])=>{const b=document.createElement('button'),i=document.createElement('i'),t=document.createElement('b'),s=document.createElement('span'),L=sirala(CAT.filter(p=>g.includes('/')?p[0]===n:icinde(p,g)),g);b.dataset.go=g;t.textContent=n;s.textContent=L.length+' ürün, '+L.reduce((a,p)=>a+p[2].length,0)+' çeşit';b.append(i,t,s);return[b,(L.find(p=>!g.includes('/')||!p[2][0][1].d3)||L[0])[2]]});
$('bos').before(...KART.map(k=>k[0]));$('katn').textContent=`${CAT.length} ürün, ${CAT.reduce((a,p)=>a+p[2].length,0).toLocaleString('tr-TR')} çeşit. Birine dokunun, içindekiler açılsın.`;
function home(){const I=document.querySelectorAll('#grup i,#uret i'),im=(i,s)=>{const m=new Image();m.alt='';m.src=s;I[i].replaceChildren(m)};const l=[...KART.map(([b,v],i)=>b.dataset.go==='3d'?KITS.find(k=>k[1]==='Fener')[2][1][1]:v[0][1]),BLANK,...URET.map(p=>p[2][0][1])];
 l.forEach((o,i)=>{if(I[i].firstChild)return;if(o.d3)im(i,thumb3(o));else if(fonts.pacifico){const s=clean({...BASE,...o});im(i,svgUrl(product(Geo.build(s,fonts),s)))}});
 const y=store.get('lazer.yer'),k=store.get('lazer.kutu')?.s;$('devam').hidden=!y;if(y)$('devam').lastElementChild.textContent=y==='kutu'&&k?Kit.KIND[k.kind][0]+(k.name?', “'+k.name+'”':''):S.name?'“'+S.name+'” tasarımı':'Son tasarımınız'}
$('devam').onclick=()=>git(store.get('lazer.yer')==='kutu'?'kutu':'tasarim');$('bos').onclick=()=>{store.set('lazer.urun',{...store.get('lazer.urun'),tasarim:['Boş plaka','']});apply(BLANK);step('sekil',false)};$('mvideo').onclick=()=>{git('kutu');App.dstep('video')};
const pics=new Map(),svgUrl=s=>'data:image/svg+xml,'+encodeURIComponent(s),rest=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:150}):setTimeout(f,16);
const TH=new Map([...KITS,...YENI.filter(p=>p[2][0][1].d3)].flatMap(k=>k[2].map((v,i)=>[v[1],`img/${k[3]||v[1].d3.kind}-${i}${EN&&['dogum','takvim','burc','ozel','mutfak','tarif'].includes(v[1].d3.kind)?'-en':''}.webp`]))),thumb3=o=>TH.get(o);
$('back').onclick=()=>git(geriH);
let ft;$('find').oninput=e=>{query=e.target.value.trim();if(yolG==='ara')araQ=query;kac=60;clearTimeout(ft);ft=setTimeout(gallery,200)};$('dahac').onclick=()=>{kac+=120;gallery()};
$('arab').onclick=()=>{araQ='';git('ara');$('find').focus()};$('araf').onsubmit=e=>{e.preventDefault();araQ=$('ara0').value.trim();$('ara0').blur();git('ara')};
for(const v of[0,1])$('v'+v).onclick=()=>{S.view=v;if(v)sel=null;later()};
const go=n=>{commit();if(!hist[pos+n])return;pos+=n;S={...JSON.parse(hist[pos]),view:S.view};if(typeof sel==='number'&&!S.items.some(i=>i.id===sel))sel=null;show();later();store.set('lazer.son',S)};
$('undo').onclick=()=>go(-1);$('redo').onclick=()=>go(1);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)&&!/text|number/.test(e.target.type||'')){e.preventDefault();go(e.shiftKey||/y/i.test(e.key)?1:-1)}});
const say=t=>$('msg').textContent=t;
const fname=x=>{const m={ı:'i',ğ:'g',ş:'s',ç:'c',ö:'o',ü:'u'};return'lazer-'+(S.name.toLocaleLowerCase('tr').replace(/[ığşçöü]/g,c=>m[c]).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'tasarim')+'.'+x};
const fresh=()=>{draw();return Geo.svg(cur.sh)};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(fresh());say('Kod kopyalandı. Bir metin dosyasına yapıştırıp .svg uzantısıyla kaydedin.')}catch{say('Tarayıcı kopyalamaya izin vermedi.')}};
let dls=null;
const save=async(x,data)=>{try{await dls.save({filename:fname(x),data});say(fname(x)+' hazırlandı.');party($(x==='svg'?'dl':'png'))}catch(e){say('Dosya kaydedilmedi. Tekrar deneyin veya SVG kodunu kopyalayın.')}};
$('dl').onclick=()=>save('svg',new Blob([fresh()],{type:'image/svg+xml'}));
$('png').onclick=()=>{draw();const b=Geo.box([...cur.g.body,...cur.g.raised,...cur.g.front]),r=(b.w)/(b.h),im=new Image(),N=1600,src=product({...cur.g,ui:null},S).replace('<svg ',`<svg width="${r>1?N:Math.round(N*r)}" height="${r>1?Math.round(N/r):N}" `);
 im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=2000;const q=c.getContext('2d');q.fillStyle='#f4ddd3';q.fillRect(0,0,2000,2000);const k=1800/Math.max(im.width,im.height);q.drawImage(im,1000-im.width*k/2,1000-im.height*k/2,im.width*k,im.height*k);c.toBlob(o=>o?save('png',o):say('Görsel oluşturulamadı.'),'image/png')};
 im.onerror=()=>say('Görsel oluşturulamadı.');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)};
function list(){$('kbos').hidden=!!saved.length;$('saved').replaceChildren(...saved.map((s,i)=>{const w=document.createElement('div'),a=document.createElement('button'),p=document.createElement('i'),x=document.createElement('button'),n=s.name||'İsimsiz';if(fonts.pacifico)p.innerHTML=product(Geo.build(s,fonts),s);
 a.append(p,`${n}, ${Geo.SHAPES[s.shape][0].toLocaleLowerCase('tr')}, ${s.w} mm`);a.onclick=()=>{sel=null;setS(s);step('yazi',false);git('tasarim')};x.className='x';x.textContent='Sil';x.setAttribute('aria-label',n+' tasarımını sil');
 x.onclick=()=>{if(!x.dataset.y){x.dataset.y=1;x.textContent='Silinsin mi?';setTimeout(()=>{delete x.dataset.y;x.textContent='Sil'},3000);return}saved.splice(i,1);store.set('lazer.kayit',saved);list()};w.append(a,x);return w}));App.list3?.()}
$('save').onclick=()=>{saved.unshift(clean(S));$('kmsg').textContent=(store.set('lazer.kayit',saved)?'Kaydedildi. Ana menüde, Kayıtlı tasarımlarım sayfasında bulabilirsiniz.':'Tarayıcı kalıcı kayda izin vermiyor, tasarım sayfa kapanınca silinir.');list();$('saved').firstElementChild?.classList.add('new');party($('save'),8)};
// --- Adımlar: panelde aynı anda tek konu görünür ---
const STEPS=[['yazi','Yazı'],['sekil','Şekil'],['susle','Süsle'],['maliyet','Maliyet'],['indir','İndir']].slice(0,MUS?3:5);$('steps').style.setProperty('--n',STEPS.length);
let et;function step(k,top=true){const o=STEPS.findIndex(s=>s[0]===stp);stp=k;const i=STEPS.findIndex(s=>s[0]===k),n=STEPS[i+1],P=$('panel');P.style.setProperty('--d',i<o?-1:1);$('steps').style.setProperty('--s',i);P.classList.add('enter');clearTimeout(et);et=setTimeout(()=>P.classList.remove('enter'),700);
 document.querySelectorAll('[data-step]').forEach(e=>e.hidden=!e.dataset.step.split(' ').includes(k));
 [...$('steps').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('next').hidden=!n&&!MUS;$('next').textContent=n?'Devam: '+n[1]:'Sipariş ver';$('stage').classList.toggle('dec',k==='susle');if(top)scrollTo(0,0);later()}
for(const[k,n]of STEPS){const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.onclick=()=>step(k);$('steps').append(b)}
$('next').onclick=()=>{const n=STEPS[STEPS.findIndex(s=>s[0]===stp)+1];n?step(n[0]):App.siparis()};
// --- Yedek ---
const smsg=t=>$('smsg').textContent=t;
$('bk').onclick=async()=>{const d=new Date(),n=`susu-yedek-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;try{await dls.save({filename:n,data:JSON.stringify({susu:1,designs:saved,cost:M,...App.yedek?.()})});smsg('Yedek alındı.')}catch{smsg('Yedek kaydedilmedi, tekrar deneyin.')}};
$('rsb').onclick=()=>$('rs').click();
$('rs').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>2e7)throw 0;const o=JSON.parse(await f.text());if(!o.susu||!Array.isArray(o.designs))throw 0;const have=new Set(saved.map(s=>JSON.stringify(s))),add=o.designs.slice(0,500).map(clean).filter(s=>!have.has(JSON.stringify(s)));saved.push(...add);const ok=store.set('lazer.kayit',saved);if(o.cost){M=cleanM(o.cost);store.set('lazer.maliyet',M);showM();costs()}const ek=App.yedekAl?.(o)||'';list();smsg(add.length+' tasarım ve maliyet ayarları yüklendi.'+ek+(ok?'':' Tarayıcı kalıcı kayda izin vermiyor.'))}catch{smsg('Bu dosya Şuşu Hediyelik yedeği değil veya bozuk.')}};
// Eski örnek isim bir kereliğine yenilenir
if(!store.get('lazer.ad')){store.set('lazer.ad',1);for(const k of['lazer.son','lazer.kutu']){const o=store.get(k),s=k==='lazer.kutu'?o?.s:o;if(s?.name==='Defne'){s.name='Şuşu';store.set(k,o)}}}
const start=d=>{step('yazi',false);M=cleanM(d?.M||store.get('lazer.maliyet'));showM();const k=store.get('lazer.kayit');saved=Array.isArray(k)?k.map(clean):[];list();gallery();setS(d?.S||store.get('lazer.son')||BASE);
 (async()=>{try{const F={};for(const k in FONTS){const b=atob(FONT_DATA[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);F[k]=opentype.parse(a.buffer);try{const y=new FontFace('F-'+k,a.buffer);document.fonts.add(y);y.load().then(()=>App.fontsReady?.(),()=>{})}catch{}await new Promise(r=>setTimeout(r))}fonts=F;later();gallery();home();palette();await new Promise(r=>setTimeout(r,60));list()}catch(e){fonts={};$('art').textContent='Yazı tipleri açılamadı. Sayfayı yenileyin.'}})()};
// bulk.js (toplu sipariş) bu nesne üzerinden çalışır
window.App={kodu,bul,CAT,MUS,EN,grOf,get list(){return list},tl0:n=>(+n).toLocaleString('tr-TR',{maximumFractionDigits:0})+' TL',get S(){return S},get M(){return M},get saved(){return saved},get fonts(){return fonts},get dls(){return dls},clean,product,setS:s=>{sel=null;setS(s)},redraw:()=>later(),fontList:FONTS,party,step:k=>step(k),home,gal:(g,n)=>{if(g!==yolG||n!==yolN||g==='ara'&&araQ!==query){aradan=!!n&&!/^c/.test(n)&&(yolG==='ara'||aradan&&/^\d/.test(yolN||''));query=$('find').value=g==='ara'?araQ:'';if(g!=='ara')kac=60}yolG=g;yolN=n;gallery();return geriH},GR,store,COL,BASE,tl,dk,nf};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,M}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
window.claude?.use?.('downloads').then(x=>{dls=x;if(x)document.body.classList.add('dl');if(x)$('dl').hidden=$('png').hidden=false}).catch(()=>{});
}
