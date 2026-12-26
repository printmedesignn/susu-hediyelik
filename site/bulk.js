{ // Toplu sipariş: isim listesi -> parçalar -> levhalar -> dosya, maliyet ve teklif fiyatı
const $=i=>document.getElementById(i),A=window.App,{tl,dk,nf}=A,LIM=500,GAP=3,EDGE=5;
let B=null,gone=null,res=null,run=0,tm;const cache=new Map();
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const num=(v,d,a,b)=>v!==''&&v!=null&&Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
const area=()=>({w:Math.min(A.S.bw,A.M.sw),h:Math.min(A.S.bh,A.M.sh)});
function load(o){const z=area();return{title:String(o?.title??'').slice(0,60),margin:num(o?.margin,50,0,1000),w:num(o?.w,z.w,50,3000),h:num(o?.h,z.h,50,3000),split:o?.split!==false,sample:o?!!o.sample:true,
 blocks:Array.isArray(o?.blocks)?o.blocks.slice(0,20).map(b=>({s:A.clean(b?.s),text:String(b?.text??'').slice(0,20000)})):[{s:A.clean(A.S),text:'Defne\nAslı\nMert x2\nZeynep\nEmir'}]}}
const save=()=>A.store.set('lazer.siparis',B);
const label=s=>`${Geo.SHAPES[s.shape][0]}, ${nf(s.w)}${Geo.SHAPES[s.shape][2]?'':' × '+nf(s.h)} mm`;
// "Defne x3", "Defne; alt satır 1; alt satır 2", Excel'den sekmeli satır
function parse(text,s){return text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>{let q=1;const tab=l.includes('\t');let c=l.split(tab?'\t':';').map(x=>x.trim());
 if(tab&&c.length>1&&/^\d{1,3}$/.test(c.at(-1)))q=+c.pop();else{const m=c.join(';').match(/^(.*\S)\s+(?:[x×]\s*(\d{1,3})|(\d{1,3})\s*adet)$/i);if(m){q=+(m[2]||m[3]);c=m[1].split(';').map(x=>x.trim())}}
 return{typed:!!(c[1]||c[2]),name:c[0].slice(0,30),l2:(c[1]??s.l2).slice(0,50),l3:(c[2]??s.l3).slice(0,50),q:Math.max(1,q)}})}
function make(s){ // bir ürünün tek tek parçaları; her parça sol üst köşesi 0,0
 const k=JSON.stringify([s,0]);if(cache.has(k))return cache.get(k);if(cache.size>600)cache.clear();
 const g=Geo.build(s,A.fonts),parts=Geo.sheet(g,s).parts.map((p,i)=>{const b=Geo.box(p.eng.length?p.cut.concat(p.eng):p.cut),m=q=>q.map(r=>r.map(([x,y])=>[x-b.x,y-b.y]));return{cut:m(p.cut),eng:m(p.eng),score:m(p.score),w:b.w,h:b.h,col:i===1&&g.raised.length?s.c2:s.c1}});
 const r={parts,warn:g.warn.filter(w=>!/^(Yuvalar|Pasta süsünde)/.test(w)),svg:A.product(g,s)};cache.set(k,r);return r}
function pack(list,W,H){ // MaxRects: en küçük kısa kenar artığı, 90° dönüş serbest
 const sheets=[],bad=[];list=[...list].sort((a,b)=>Math.max(b.p.w,b.p.h)-Math.max(a.p.w,a.p.h)||b.p.w*b.p.h-a.p.w*a.p.h);
 const iw=W-2*EDGE+GAP,ih=H-2*EDGE+GAP;
 const find=(f,w,h)=>{let o=null;for(const r of f)for(const t of[0,1]){const a=t?h:w,b=t?w:h;if(a<=r.w+1e-6&&b<=r.h+1e-6){const z=Math.min(r.w-a,r.h-b);if(!o||z<o.z-1e-6||Math.abs(z-o.z)<1e-6&&r.y<o.y)o={z,x:r.x,y:r.y,w:a,h:b,t}}}return o};
 for(const it of list){const w=it.p.w+GAP,h=it.p.h+GAP;if(!((w<=iw&&h<=ih)||(h<=iw&&w<=ih))){bad.push(it);continue}
  let o,s;for(s of sheets){o=find(s.free,w,h);if(o)break}if(!o){s={free:[{x:0,y:0,w:iw,h:ih}],at:[]};sheets.push(s);o=find(s.free,w,h)}
  const nf=[];for(const r of s.free){if(o.x>=r.x+r.w||o.x+o.w<=r.x||o.y>=r.y+r.h||o.y+o.h<=r.y){nf.push(r);continue}
   if(o.x>r.x)nf.push({x:r.x,y:r.y,w:o.x-r.x,h:r.h});if(o.x+o.w<r.x+r.w)nf.push({x:o.x+o.w,y:r.y,w:r.x+r.w-o.x-o.w,h:r.h});if(o.y>r.y)nf.push({x:r.x,y:r.y,w:r.w,h:o.y-r.y});if(o.y+o.h<r.y+r.h)nf.push({x:r.x,y:o.y+o.h,w:r.w,h:r.y+r.h-o.y-o.h})}
  s.free=nf.filter((a,i)=>!nf.some((b,j)=>i!==j&&a.x>=b.x&&a.y>=b.y&&a.x+a.w<=b.x+b.w&&a.y+a.h<=b.y+b.h&&(j<i||a.w!==b.w||a.h!==b.h||a.x!==b.x||a.y!==b.y)));
  s.at.push({it,x:o.x+EDGE,y:o.y+EDGE,t:o.t})}
 return{sheets,bad}}
const put=a=>{const p=a.it.p,m=q=>q.map(r=>r.map(([x,y])=>a.t?[a.x+p.h-y,a.y+x]:[a.x+x,a.y+y]));return{cut:m(p.cut),eng:m(p.eng),score:m(p.score),...(p.line&&{line:m(p.line)})}};
async function calc(){
 const my=++run;if(!A.fonts.pacifico){setTimeout(()=>my===run&&calc(),150);return}
 const items=[],warn=[],rows=[];let units=0,over=false,t0=performance.now();$('bzip').disabled=$('bquote').disabled=true;
 for(const[bi,b]of B.blocks.entries())for(const r of parse(b.text,b.s)){
  if(units+r.q>LIM){over=true;continue}units+=r.q;const m=make({...b.s,name:r.name,l2:r.l2,l3:r.l3,bw:B.w,bh:B.h,view:0});rows.push({...r,bi,m});
  if(r.typed&&(b.s.shape==='kontur'||Geo.CUT.includes(b.s.shape)))warn.push(`${r.name}: bu ürün şeklinde alt satır yok, yazılmadı.`);
  for(const w of m.warn)warn.push(`${r.name}: ${w}`);for(let i=0;i<r.q;i++)for(const p of m.parts)items.push({p,name:r.name});
  if(performance.now()-t0>40){$('bmsg').textContent=`${rows.length} isim hazırlanıyor…`;await new Promise(f=>setTimeout(f));if(my!==run)return;t0=performance.now()}}
 const groups=new Map();for(const i of items){const k=B.split?i.p.col:'';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)}
 const M=A.M,sheets=[];let mat=0,sec=0;
 for(const[k,l]of groups){const r=pack(l,B.w,B.h);for(const n of new Set(r.bad.map(b=>b.name)))warn.unshift(`${n}: ${nf(B.w)} × ${nf(B.h)} mm kesim alanına sığmıyor, dosyalara ve fiyata eksik giriyor.`);
  r.sheets.forEach(s=>{const parts=s.at.map(put),used=Math.min(B.h,Math.max(...s.at.map(a=>a.y+(a.t?a.it.p.w:a.it.p.h)))+EDGE);
   mat+=B.w*used/(M.sw*M.sh)*M.price*(1+M.waste/100);let t=0;for(const p of parts){t+=Geo.len(p.cut)/M.cut+Geo.len(p.score)/Math.max(M.cut,M.eng/3);if(p.eng.length){const q=Geo.box(p.eng),lines=q.h/M.step;t+=Math.ceil(lines)*q.w/M.eng}}
   sec+=t;sheets.push({W:B.w,H:B.h,parts,sec:t,col:k,n:s.at.length})})}
 if(over)warn.unshift(`Bir seferde en fazla ${LIM} ürün hesaplanır. Kalanı ayrı sipariş yapın.`);
 const c=[['Malzeme',mat],['Lazer çalışması',sec/3600*M.mach],['El işçiliği',units*M.min/60*M.wage],['Boya, yapıştırıcı, halka',units*M.extra],['Paket ve etiket',units*M.pack]],cost=c.reduce((s,r)=>s+r[1],0);
 res={rows,units,sheets,warn,c,cost,sec,price:cost*(1+B.margin/100),bad:over||warn.some(w=>w.includes('sığmıyor'))};paint()}
const colName=s=>s.col?A.COL[s.col][0]:'Karışık';
const slug=t=>t.toLocaleLowerCase('tr').replace(/[ığşçöü]/g,c=>({ı:'i',ğ:'g',ş:'s',ç:'c',ö:'o',ü:'u'}[c])).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const fname=i=>`${slug(B.title)||'siparis'}-levha-${String(i+1).padStart(2,'0')}-${slug(colName(res.sheets[i]))}.svg`;
function paint(){
 const r=res,u=r.units;$('bmsg').textContent='';$('bzip').disabled=!r.sheets.length;$('bquote').disabled=!u||r.bad;
 $('bsum').replaceChildren(...[['Teklif fiyatı',r.bad?'Eksik':tl(r.price),'big'],['Adet başına',u&&!r.bad?tl(r.price/u):'-'],['Ürün',nf(u)+' adet'],['Kesim dosyası',nf(r.sheets.length)+' levha'],['Lazer süresi',u?dk(r.sec):'-']].map(([a,b,c])=>{const d=el('div',c,a);d.append(el('b','',b));return d}));
 $('bcost').replaceChildren(...[...r.c.map(x=>[x[0],tl(x[1])]),['Toplam maliyet',tl(r.cost),'t'],[`Eklenen pay (%${B.margin.toLocaleString('tr-TR')})`,tl(r.price-r.cost)],['Teklif fiyatı',r.bad?'Eksik parça var':tl(r.price),'t']].map(([a,b,c])=>{const d=el('div',c);d.append(el('span','',a),el('span','',b));return d}));
 $('bnote').textContent='Hız ve fiyatlar Tasarım sayfasındaki Maliyet bölümünden gelir, oradaki örnek rakamları kendinize göre değiştirin. Malzemede levhanın kullanılan boyu hesaplanır, artan parça size kalır. Kargo, gümrük, Etsy kesintisi ve vergi dahil değildir.';
 $('bwarn').replaceChildren(...(r.warn.length>12?[...r.warn.slice(0,12),`${r.warn.length-12} uyarı daha var.`]:r.warn).map(t=>el('li','',t)));$('bsample').hidden=!B.sample;
 document.querySelectorAll('.blk').forEach((e,i)=>{e.querySelector('.cnt').textContent=nf(r.rows.filter(x=>x.bi===i).reduce((s,x)=>s+x.q,0))+' adet';
  const l=r.rows.filter(x=>x.bi===i),pv=e.querySelector('.pv');pv.replaceChildren(...l.slice(0,60).map(x=>{const d=el('div',x.m.warn.length?'bad':''),p=el('i');p.innerHTML=x.m.svg;d.append(p,x.name+(x.q>1?' × '+x.q:''));d.title=x.m.warn.join(' ');return d}));if(l.length>60)pv.append(el('div','',`ve ${l.length-60} isim daha`))});
 $('sheets').replaceChildren(...r.sheets.map((s,i)=>{const f=el('figure'),g=el('div','pg');if(i<24)g.innerHTML=Geo.svg(s).replace(/<\?xml.*?\?>/,'').replaceAll('stroke-width="0.1"','stroke-width="0.8"');else g.textContent='Önizleme yok, dosya hazır.';
  const b=el('button','needdl','SVG indir');b.onclick=()=>give(fname(i),new Blob([Geo.svg(s)],{type:'image/svg+xml'}));f.append(g,el('figcaption','',`Levha ${i+1}: ${colName(s)}, ${s.n} parça, ${dk(s.sec)}`),b);return f}))}
async function give(filename,data){try{await A.dls.save({filename,data});$('bmsg').textContent=filename+' hazırlandı.';if(document.activeElement?.tagName==='BUTTON')A.party(document.activeElement)}catch{$('bmsg').textContent='Dosya kaydedilmedi, tekrar deneyin.'}}
// Sıkıştırmasız ZIP
const tab=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),crc=d=>{let c=~0;for(const b of d)c=tab[(c^b)&255]^c>>>8;return~c>>>0};
function zip(files){const e=new TextEncoder(),out=[],dir=[];let at=0;for(const[n,t]of files){const N=e.encode(n),D=e.encode(t),c=crc(D),h=(sig,extra)=>{const b=new DataView(new ArrayBuffer(extra?46:30));let p=0;const w=(v,s)=>{s===4?b.setUint32(p,v,true):b.setUint16(p,v,true);p+=s};w(sig,4);if(extra)w(20,2);w(20,2);w(0x800,2);w(0,2);w(0,2);w(0x21,2);w(c,4);w(D.length,4);w(D.length,4);w(N.length,2);w(0,2);if(extra){w(0,2);w(0,2);w(0,2);w(0,4);w(at,4)}return b.buffer};dir.push(h(0x02014b50,1),N);out.push(h(0x04034b50,0),N,D);at+=30+N.length+D.length}
 const size=dir.reduce((s,x)=>s+x.byteLength,0),b=new DataView(new ArrayBuffer(22));b.setUint32(0,0x06054b50,true);b.setUint16(8,files.length,true);b.setUint16(10,files.length,true);b.setUint32(12,size,true);b.setUint32(16,at,true);return new Blob([...out,...dir,b.buffer],{type:'application/zip'})}
$('bzip').onclick=()=>{if(!res?.sheets.length)return;const q=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replaceAll('"','""')+'"'},r=res;
 const list='\ufeff'+[['Ürün','İsim','Alt satır 1','Alt satır 2','Adet'],...r.rows.map(x=>[label(B.blocks[x.bi].s),x.name,x.l2,x.l3,x.q])].map(l=>l.map(q).join(';')).join('\r\n');
 const sum='\ufeff'+[B.title||'Sipariş',`Ürün: ${r.units} adet`,`Levha: ${r.sheets.length} (${nf(B.w)} x ${nf(B.h)} mm)`,`Lazer süresi: ${dk(r.sec)} (tahmini)`,'',...r.c.map(x=>`${x[0]}: ${tl(x[1])}`),`Toplam maliyet: ${tl(r.cost)}`,r.bad?'Teklif fiyatı: eksik parça olduğu için hesaplanmadı':`Teklif fiyatı: ${tl(r.price)}`,'',...r.sheets.map((s,i)=>`${fname(i)}: ${s.n} parça, ${dk(s.sec)}`),...(r.warn.length?['','Uyarılar:',...r.warn]:[]),'','Kırmızı çizgi kesim, siyah dolgu kazıma, mavi çizgi hafif işaretleme.'].join('\r\n');
 give(`${slug(B.title)||'siparis'}.zip`,zip([...r.sheets.map((s,i)=>[fname(i),Geo.svg(s)]),['isim-listesi.csv',list],['maliyet-ozeti.txt',sum]]))};
$('bquote').onclick=async()=>{const r=res;if(!r||r.bad)return;const t=[`Merhaba, ${B.title?B.title+' ':''}siparişiniz için fiyat teklifimiz:`,'',...B.blocks.map((b,i)=>[label(b.s),r.rows.filter(x=>x.bi===i).reduce((s,x)=>s+x.q,0)]).filter(x=>x[1]).map(x=>`• ${x[0]}: ${x[1]} adet`),'',`Toplam: ${tl(r.price)} (adet başına ortalama ${tl(r.price/r.units)})`,'Kargo dahil değildir.','','Şuşu Hediyelik'].join('\n');
 try{await navigator.clipboard.writeText(t);$('bmsg').textContent='Mesaj kopyalandı. Göndermeden önce fiyatı kontrol edin.'}catch{$('bmsg').textContent='Tarayıcı kopyalamaya izin vermedi.'}};
const soon=()=>{save();run++;$('bzip').disabled=$('bquote').disabled=true;$('bmsg').textContent='Hesaplanıyor…';clearTimeout(tm);tm=setTimeout(calc,350)};
function blocks(){
 $('blocks').replaceChildren(...B.blocks.map((b,i)=>{const d=el('div','blk'),h=el('div','bh'),ic=el('i'),t=el('h3','',label(b.s)),c=el('span','cnt'),e=el('button','','Tasarımı aç'),x=el('button','','Sil'),a=el('textarea');
  if(A.fonts.pacifico)ic.innerHTML=make(b.s).svg;a.id='bt'+i;a.value=b.text;a.setAttribute('aria-label',label(b.s)+' için isimler');a.spellcheck=false;a.oninput=()=>{b.text=a.value;B.sample=false;soon()};
  e.onclick=()=>{A.setS({...b.s});go('tasarim')};x.onclick=()=>{gone=[i,B.blocks.splice(i,1)[0]];$('bundo').hidden=false;blocks();soon()};h.append(ic,t,c,e,x);d.append(h,a,el('div','pv'));return d}));
 $('bsel').replaceChildren(...[['Şu an çizdiğim tasarım',A.S],...A.saved.map(s=>[`${s.name||'İsimsiz'} (${label(s)})`,s])].map(([n],i)=>{const o=el('option','',n);o.value=i;return o}))}
const addB=s=>{if(B.blocks.length>=20)return;B.blocks.push({s:A.clean(s),text:s.name||''});blocks();soon()};
$('badd').onclick=()=>addB(+$('bsel').value?A.saved[+$('bsel').value-1]:A.S);
$('bundo').onclick=()=>{if(gone)B.blocks.splice(gone[0],0,gone[1]);gone=null;$('bundo').hidden=true;blocks();soon()};
$('btitle').oninput=e=>{B.title=e.target.value;save()};$('bsplit').onchange=e=>{B.split=e.target.checked;soon()};
for(const[i,k]of[['bmargin','margin'],['baw','w'],['bah','h']]){const e=$(i);e.oninput=()=>{if(e.value!==''&&+e.value>=+e.min&&+e.value<=+e.max){B[k]=+e.value;soon()}};e.onchange=()=>{e.value=B[k]}}
$('bset').onclick=()=>go('ayarlar');
const init=()=>{if(!B)B=load(A.store.get('lazer.siparis'));$('btitle').value=B.title;$('bmargin').value=B.margin;$('baw').value=B.w;$('bah').value=B.h;$('bsplit').checked=B.split};
// Her adresin bir sayfası var; bilinmeyen adres ana menüyü açar
const PG={menu:'home',tasarim:'design',kutu:'d3',toplu:'bulk',kayitlar:'kayit',ayarlar:'ayar'};let galeri='hediyelik',once='menu',simdi='menu';
function view(){let[h,n]=location.hash.slice(1).split('/');const g=Object.hasOwn(A.GR,h),p=g?'shop':PG[h]||'home';if(p==='home')h='menu';const adr=h+(n&&g?'/'+n:'');if(adr!==simdi){if(h==='ayarlar')once=simdi;simdi=adr}if(g)galeri=adr;if(h==='tasarim'||h==='kutu')A.store.set('lazer.yer',h);
 for(const i of['home','shop','design','d3','bulk','kayit','ayar'])$(i).hidden=i!==p;
 if(g)A.gal(h,n||null);else if(h==='kutu')window.Bulk.kit?.();else if(h==='toplu'){const f=()=>{if(!A.fonts.pacifico)return setTimeout(f,100);init();blocks();calc()};f()}else if(h==='menu')A.home();else if(h==='tasarim'&&A.S)A.redraw()}
const odak=()=>[...document.querySelectorAll('main:not([hidden]) .bas')][0]?.focus({preventScroll:true});
$('atamam').onclick=()=>go(once);document.querySelector('#design .geri').onclick=()=>go(galeri.startsWith('hediyelik')?galeri:'hediyelik');
window.Bulk={pack,put,zip,slug,go,get galeri(){return galeri}};
let at=location.hash; // aynı sayfa iki kez kurulmasın
const calm=matchMedia('(prefers-reduced-motion:reduce)');
// Sayfa geçişi: dokunulan resim büyüyerek ürün ekranına oturur
function go(h,img){const run=()=>{if(location.hash!=='#'+h)location.hash=h;at='#'+h;view();scrollTo(0,0);odak()};
 if(Object.hasOwn(A.GR,h.split('/')[0])&&!$('shop').hidden||!document.startViewTransition||calm.matches||document.hidden){window.Bulk.moving=null;return run()}
 const root=document.documentElement,dart=$(h==='tasarim'?'art':'dart');if(img)img.style.viewTransitionName='urun';root.classList.add('vt');
 const t=document.startViewTransition(()=>{if(img){img.style.viewTransitionName='';dart.style.viewTransitionName='urun'}run()});t.ready.catch(()=>{});t.updateCallbackDone.catch(()=>{});
 window.Bulk.moving=t.finished.catch(()=>{}).then(()=>{dart.style.viewTransitionName='';if(img)img.style.viewTransitionName='';root.classList.remove('vt')})}
addEventListener('hashchange',()=>{if(location.hash!==at){at=location.hash;view();scrollTo(0,0);odak()}});document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('tobulk').onclick=()=>{init();if(B.sample){B.blocks=[];B.sample=false}addB(A.S);go('toplu')};
if(location.hash!=='#kutu')view();
}
