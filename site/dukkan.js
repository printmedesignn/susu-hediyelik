{ // Sipariş verme (müşteri), sipariş takibi, 3D kayıtlar ve dükkan ayarları (atölye)
const $=i=>document.getElementById(i),A=window.App,B=window.Bulk,{store,tl,COL,EN}=A,D=DUKKAN;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},T=(tr,en)=>EN?en:tr,cev=x=>EN?EN.cev(x):x;
const kisa=v=>String(v??'').trim();
// --- Tasarım kodu: yalnız varsayılandan farklı ayarlar taşınır, bozulmaya karşı denetim harfleri var ---
const fark=(s,b)=>Object.fromEntries(Object.entries(s).filter(([k,v])=>JSON.stringify(v)!==JSON.stringify(b[k])&&!['bw','bh','kerf','view','t'].includes(k)));
const ozet=x=>{let h=2166136261;for(const c of x)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36).padStart(7,'0').slice(-4)};
const kodla=o=>{const x=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,',').replace(/=+$/,'');return`SUSU1.${ozet(x)}.${x}`};
const coz=m=>{const r=String(m).match(/SUSU1\.([a-z0-9]{4})\.([A-Za-z0-9,-]+)/);if(!r)return null;try{if(ozet(r[2])!==r[1])return{bozuk:1};const b=atob(r[2].replace(/-/g,'+').replace(/,/g,'/'));return JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}catch{return{bozuk:1}}};
const temiz=s=>{const r=B.temiz(s);if(r.kind&&!A.fontList[r.font])r.font='pacifico';if(r.kind)for(const c of['c1','c2','c3'])if(!Object.hasOwn(COL,r[c]))r[c]='hus';return r};
const resim=s=>{try{return s.kind?Kit.pic(s,A.fonts,COL):A.product(Geo.build(s,A.fonts),s)}catch{return''}};
const hazir=f=>A.fonts.pacifico?f():setTimeout(()=>hazir(f),120);

// ================= Müşteri: sipariş =================
let foto=null;
const simdiki=()=>{const t=store.get('lazer.yer')==='kutu'&&A.S3?'kutu':'tasarim',s=t==='kutu'?A.S3:A.S,u=store.get('lazer.urun')?.[t];
 return{t,s,urun:t==='kutu'&&!(u&&A.CAT.some(p=>p[1]===u[0]&&p[2][0][1].d3?.kind===s.kind))?[Kit.KIND[s.kind][0],'']:u||['Boş plaka','']}};
const satirlar=()=>{const{t,s,urun}=simdiki(),r=[[T('Ürün','Product'),cev(urun[0])]],renk=k=>cev(COL[s[k]][0]);if(urun[1])r.push([T('Çeşit','Style'),cev(urun[1])]);const kd=A.kodu(...urun);if(kd)r.unshift([T('Kod','Code'),kd]);
 if(s.kind==='esle')r.push([T('Oyun','Game'),(Kit.HARFLI.includes(s.win)?'':cev(Kit.ESM[s.pat])+', ')+cev(Resim.SET[s.win][0])]);
 if(s.kind==='karton')r.push([T('Kapak deseni','Lid pattern'),cev(Kit.wins('karton')[s.win][0])]);
 if(Kit.FK.includes(s.kind)){const et={fotoyapboz:T('Parça sayısı','Pieces'),sarki:T('Zemin rengi','Background colour'),fototablo:T('Desen','Pattern')}[s.kind]||T('Şekil','Shape');r.push([et,cev(Kit.wins(s.kind)[s.win][0])]);if(s.kind==='fototablo')r.push([T('Fotoğrafın yönü','Photo direction'),cev(Kit.pats(s.kind)[s.pat][0])]);r.push([T('Fotoğraf','Photo'),T('Bu sohbete ayrıca göndereceğim','I will send it in this chat')])}
 else if(Kit.UVK.includes(s.kind)){r.push([Kit.TEKLI.includes(s.kind)?T('Resim','Picture'):Kit.STILLI.includes(s.kind)?T('Desen','Pattern'):T('Konu','Theme'),cev(Kit.wins(s.kind)[s.win][0])]);if(s.kind==='uvay')r.push([T('Kartın dili','Card language'),cev(Kit.pats('uvay')[s.pat])])}
 const y=t==='kutu'?[s.name,...s.yazi.map(y=>y.t)]:[s.name,s.l2,s.l3,...s.items.filter(i=>i.k==='yazi').map(i=>i.text)];const yz=y.map(kisa).filter(Boolean);if(yz.length)r.push([T('Yazı','Text'),yz.join(' / ')]);
 const f=A.fontList[s.font];if(f&&yz.length)r.push([T('Yazı tipi','Font'),String(f).replace(/ \(.*/,'')]);
 const c=t==='kutu'?['c1',...($('dc2').hidden?[]:['c2']),...($('dc3').hidden?[]:['c3'])]:['c1',...(s.mode==='raised'&&!Geo.CUT.includes(s.shape)?['c2']:[])];r.push([T('Renk','Colour'),c.map(renk).join(', ')]);
 r.push([T('Ölçü','Size'),t==='kutu'?(s.kind==='karton'?`${s.W} × ${s.D} × ${s.H} mm`:`${s.W} mm`):Geo.SHAPES[s.shape][2]?`${s.w} mm`:`${s.w} × ${s.h} mm`]);return r};
A.kodyaz=()=>{const k=A.S&&store.get('lazer.yer')?A.kodu(...simdiki().urun):'';document.querySelectorAll('.ukod').forEach(e=>e.textContent=k?T('Ürün kodu ','Product code ')+k:'')};
A.siparis=()=>{foto=store.get('lazer.yer')==='kutu'?A.foto3():null;B.go('siparis')};
document.querySelectorAll('.sv').forEach(b=>b.onclick=A.siparis);
const mesaj=()=>{const{s,t,urun}=simdiki(),q=Math.max(1,Math.min(500,Math.round(+$('sp_q').value)||1)),ad=kisa($('sp_ad').value),n=kisa($('sp_not').value),b=t==='kutu'?Kit.clean({kind:s.kind}):A.BASE;
 return[T('Merhaba Şuşu Hediyelik, sipariş vermek istiyorum.','Hello Şuşu Hediyelik, I would like to place an order.'),'',...satirlar().map(r=>r.join(': ')),`${T('Adet','Quantity')}: ${q}`,...(n?[`${T('Not','Note')}: ${n}`]:[]),...(ad?[`${T('Adım','My name')}: ${ad}`]:[]),'',T('Tasarım kodu (lütfen silmeyin):','Design code (please keep it):'),kodla({u:urun,q,a:ad,n,...(EN&&{e:1}),d:{...fark(s,b),...(s.kind&&{kind:s.kind})}})].join('\n')};
function siparisSayfa(){const{s,urun}=simdiki(),r=$('sp_res');r.replaceChildren();if(foto){const m=new Image();m.alt='';m.src=foto;r.append(m)}else r.innerHTML=resim(s);
 $('sp_oz').replaceChildren(...satirlar().flatMap(([a,b])=>[el('dt','',a),((d)=>(d.translate=false,d))(el('dd','',b))]));const f=D.fiyat[urun[0]];$('sp_fiyat').textContent=f?T(`${A.tl0(f)} ve üstü`,`${A.tl0(f)} and up`):T('Fiyatı mesajınıza cevap verirken yazarız.','We will reply to your message with the price.');
 $('sp_git').textContent=D.wa?T('WhatsApp’tan gönder','Send on WhatsApp'):T('Sipariş mesajını kopyala','Copy order message');$('sp_msg').textContent=D.wa?Kit.FK.includes(simdiki().s.kind)?T('WhatsApp açılır, mesaj hazır gelir. Mesajı gönderdikten sonra fotoğrafınızı da aynı sohbete ekleyin. Belge olarak gönderirseniz fotoğraf net kalır.','WhatsApp opens with the message ready. After sending it, add your photo to the same chat. Send it as a document to keep it sharp.'):T('WhatsApp açılır, mesaj hazır gelir. Göndere basmanız yeterli.','WhatsApp opens with the message ready. Just press send.'):D.ig?T('Mesajı kopyalayıp Instagram’dan bize gönderin.','Copy the message and send it to us on Instagram.'):T('Sipariş hattımız yakında açılıyor.','Our order line is opening soon.')}
$('sp_git').onclick=async()=>{const m=mesaj();if(D.wa){const u=encodeURIComponent(m),uzun=u.length>5000;if(uzun){let ok=1;try{await navigator.clipboard.writeText(m)}catch{ok=0}$('sp_msg').textContent=ok?T('Mesaj uzun olduğu için kopyalandı. Açılan WhatsApp sohbetine yapıştırıp gönderin.','The message is long, so it was copied. Paste it into the WhatsApp chat that opens and send it.'):T('Tarayıcı kopyalamaya izin vermedi.','Your browser did not allow copying.');if(!ok)return}window.open(`https://wa.me/${D.wa}${uzun?'':'?text='+u}`,'_blank','noopener');return}try{await navigator.clipboard.writeText(m);$('sp_msg').textContent=T('Mesaj kopyalandı.','Message copied.')+(D.ig?T(' Instagram’dan bize gönderin.',' Send it to us on Instagram.'):T(' Sipariş hattımız yakında açılıyor.',' Our order line is opening soon.'))}catch{$('sp_msg').textContent=T('Tarayıcı kopyalamaya izin vermedi.','Your browser did not allow copying.')}};
$('sp_geri').onclick=()=>B.go(store.get('lazer.yer')==='kutu'?'kutu':'tasarim');
{const L=[];if(D.wa)L.push([`https://wa.me/${D.wa}`,'WhatsApp']);if(D.ig)L.push([`https://www.instagram.com/${D.ig}/`,'Instagram']);if(D.etsy)L.push([D.etsy,'Etsy']);$('alt').append(...L.map(([h,n])=>{const a=el('a','',n);a.href=h;a.target='_blank';a.rel='noopener';return a}));$('alt').hidden=!L.length}
if(EN){$('dil').href='index.html';$('dil').lang='tr';$('dil').textContent='Türkçe'}

// ================= Atölye: sipariş takibi =================
const DUR={yeni:'Yeni',onay:'Onaylandı',kesildi:'Kesildi',hazir:'Hazır',kargo:'Kargoda',teslim:'Teslim edildi'};let L=[],suz='';
const sipTemiz=o=>({id:kisa(o?.id).slice(0,40)||crypto.randomUUID?.()||String(Date.now()+Math.random()),ad:kisa(o?.ad).slice(0,60),urun:kisa(o?.urun).slice(0,80),cesit:kisa(o?.cesit).slice(0,80),q:Math.max(1,Math.min(500,Math.round(+o?.q)||1)),n:String(o?.n??'').slice(0,2000),tel:kisa(o?.tel).slice(0,30),d:Object.hasOwn(DUR,o?.d)?o.d:'yeni',son:/^\d{4}-\d\d-\d\d$/.test(o?.son)?o.son:'',f:kisa(o?.f).slice(0,12),tar:+o?.tar||Date.now(),s:o?.s?temiz(o.s):null});
const oku=(k,f)=>{const v=store.get(k);return Array.isArray(v)?v.map(x=>{try{return f(x)}catch{return null}}).filter(Boolean):[]};
L=oku('lazer.takip',sipTemiz);let S3=oku('lazer.kayit3',s=>s?.kind?temiz(s):null);
Object.defineProperty(A,'saved3',{get:()=>S3});
const kay=()=>{if(!store.set('lazer.takip',L))$('tk_msg').textContent='Tarayıcı kalıcı kayda izin vermiyor, sayfa kapanınca silinir.'};
const sor=(x,f)=>x.onclick=()=>{if(!x.dataset.y){x.dataset.y=1;x.textContent='Silinsin mi?';setTimeout(()=>{delete x.dataset.y;x.textContent='Sil'},3000);return}f()};
function takip(){
 $('tk_f').replaceChildren(...[['','Hepsi'],...Object.entries(DUR)].map(([k,n])=>{const c=k?L.filter(o=>o.d===k).length:L.length,b=el('button','',`${n} (${c})`);b.setAttribute('aria-pressed',suz===k);b.onclick=()=>{suz=k;takip()};return b}));
 const G=L.filter(o=>!suz||o.d===suz);$('tk_l').replaceChildren(...(G.length?G.map(o=>{const d=el('div','tk'),i=el('i'),g=el('div'),u=el('div','ust'),a=el('div','alt'),f=el('div','g'),r=el('div','row');if(o.s)hazir(()=>i.innerHTML=resim(o.s));
  u.append(el('h3','',`${o.ad||'İsimsiz müşteri'}${o.s?.name?' için “'+o.s.name+'”':''}`),el('p','',[`${o.urun||'Ürün yazılmadı'}${o.cesit?', '+o.cesit:''}, ${o.q} adet${A.kodu(o.urun,o.cesit)?', kod '+A.kodu(o.urun,o.cesit):''}`,new Date(o.tar).toLocaleDateString('tr-TR')+' tarihinde geldi'].join('\n')));
  const alan=(n,e)=>{const w=el('div'),l=el('label','',n);e.id='tk'+Math.random().toString(36).slice(2);l.htmlFor=e.id;w.append(l,e);f.append(w);return e},gir=(n,k,t,m)=>{const e=alan(n,el('input'));e.type=t;if(m)e.maxLength=m;e.value=o[k];e.onchange=()=>{o[k]=e.value.trim();kay();if(['ad','urun'].includes(k))takip()};return e};
  const s=alan('Durum',el('select'));for(const[k,n]of Object.entries(DUR)){const p=el('option','',n);p.value=k;s.append(p)}s.value=o.d;s.onchange=()=>{o.d=s.value;kay();takip()};
  gir('Teslim günü','son','date');gir('Fiyat (TL)','f','text',12).inputMode='decimal';gir('Müşteri','ad','text',60);gir('Telefon','tel','text',30).inputMode='tel';gir('Ürün','urun','text',80);
  const nl=el('label','','Not'),nt=el('textarea');nt.id='n'+Math.random().toString(36).slice(2);nl.htmlFor=nt.id;nt.value=o.n;nt.maxLength=2000;nt.style.minHeight='70px';nt.style.marginBottom='10px';nt.onchange=()=>{o.n=nt.value;kay()};
  if(o.s){const b=el('button','main','Tasarımı aç');b.onclick=()=>{if(o.s.kind){Foto.sil();A.saklaKirp=1;A.open3({...o.s})}else{A.setS({...o.s,bw:A.S.bw,bh:A.S.bh,kerf:A.S.kerf});A.step('yazi');B.go('tasarim')}};const t=el('button','','Toplu siparişe ekle');t.onclick=()=>A.topluya(o.s);r.append(b,...(Kit.FK.includes(o.s.kind)?[]:[t]))}
  const x=el('button','x','Sil');sor(x,()=>{L=L.filter(z=>z!==o);kay();takip()});r.append(x);a.append(f,nl,nt,r);g.append(u,a);d.append(i,g);return d}):[el('p','',L.length?'Bu durumda sipariş yok.':'Henüz sipariş yok. Müşterinin gönderdiği mesajı yukarıya yapıştırın.')]))}
const ekle=o=>{L.unshift(sipTemiz(o));suz='';kay();takip()};
$('tk_ekle').onclick=()=>{const m=$('tk_in').value.trim(),c=coz(m);if(!m){$('tk_msg').textContent='Önce mesajı yapıştırın.';return}
 if(!c||c.bozuk){ekle({n:m.slice(0,2000)});$('tk_msg').textContent=c?'Tasarım kodu eksik veya bozuk. Mesaj not olarak eklendi, müşteriden tekrar isteyin.':'Mesajda tasarım kodu yok. Mesaj not olarak eklendi.'}
 else{try{const u=Array.isArray(c.u)?c.u:[];ekle({ad:c.a,urun:u[0],cesit:u[1],q:c.q,n:(c.e?'Müşteri İngilizce yazıyor. ':'')+(c.n||''),s:c.d});$('tk_msg').textContent='Sipariş eklendi.'}catch{$('tk_msg').textContent='Bu mesajdaki tasarım okunamadı.';return}}$('tk_in').value=''};
$('tk_elle').onclick=()=>{ekle({});$('tk_msg').textContent='Boş sipariş eklendi, bilgileri doldurun.';$('tk_l').querySelector('input[type=text]')?.focus()};

// ================= Atölye: 3D kayıtlar ve yedek =================
$('dsave').onclick=()=>{S3.unshift(temiz(A.S3));$('dkmsg').textContent=store.set('lazer.kayit3',S3)?'Kaydedildi. Ana menüde, Kayıtlı tasarımlarım sayfasında bulabilirsiniz.':'Tarayıcı kalıcı kayda izin vermiyor, tasarım sayfa kapanınca silinir.';A.list();A.party($('dsave'),8)};
$('dbulk').onclick=()=>A.topluya(A.S3);
A.list3=()=>{$('kbos').hidden=!!(A.saved.length+S3.length);if(!A.fonts.pacifico)return;$('saved').append(...S3.map(s=>{const w=el('div'),a=el('button'),p=el('i'),x=el('button','x','Sil');p.innerHTML=resim(s);a.append(p,`${s.name||'İsimsiz'}, ${Kit.KIND[s.kind][0].toLocaleLowerCase('tr')}`);a.onclick=()=>A.open3({...s});x.setAttribute('aria-label',(s.name||'İsimsiz')+' tasarımını sil');sor(x,()=>{S3=S3.filter(z=>z!==s);store.set('lazer.kayit3',S3);A.list()});w.append(a,x);return w}))};
A.yedek=()=>({designs3:S3,orders:L,shop:taslak});
A.yedekAl=o=>{const v=new Set(S3.map(s=>JSON.stringify(s)));let n=0,m=0;for(const s of(Array.isArray(o.designs3)?o.designs3:[]).slice(0,500))try{if(!s?.kind)continue;const t=temiz(s);if(!v.has(JSON.stringify(t))){S3.push(t);n++}}catch{}
 for(const q of(Array.isArray(o.orders)?o.orders:[]).slice(0,2000))try{const t=sipTemiz(q);if(!L.some(z=>z.id===t.id)){L.push(t);m++}}catch{}L.sort((a,b)=>b.tar-a.tar);store.set('lazer.kayit3',S3);store.set('lazer.takip',L);if(o.shop){taslak=ayarTemiz(o.shop);store.set('lazer.dukkan',taslak)}return` ${n} 3D tasarım, ${m} sipariş eklendi.`};

// ================= Atölye: dükkan ayarları =================
const ayarTemiz=o=>({wa:kisa(o?.wa).slice(0,24),ig:kisa(o?.ig).slice(0,40),etsy:kisa(o?.etsy).slice(0,120),fiyat:Object.fromEntries(A.CAT.map(p=>[p[1],Math.round(+o?.fiyat?.[p[1]]||0)]).filter(x=>x[1]>0&&x[1]<1e6))});
let taslak=ayarTemiz(store.get('lazer.dukkan')||D),oneri={};const dkay=()=>store.set('lazer.dukkan',taslak);
const num=v=>{let n=v.replace(/\D/g,'');if(n.startsWith('00'))n=n.slice(2);if(n.length===11&&n[0]==='0')n='90'+n.slice(1);else if(n.length===10&&n[0]==='5')n='90'+n;return n.length>=11&&n.length<=15?n:''};
for(const[i,k]of[['dk_wa','wa'],['dk_ig','ig'],['dk_et','etsy']])$(i).oninput=e=>{taslak[k]=e.target.value.trim();dkay()};
function dukkanSayfa(){$('dk_wa').value=taslak.wa;$('dk_ig').value=taslak.ig;$('dk_et').value=taslak.etsy;$('dk_dol').hidden=!Object.keys(oneri).length;
 let son='';$('dk_t').replaceChildren(...A.CAT.flatMap((p,i)=>{const d=el('div','fy'),l=el('label','',p[1]),s=el('span','',oneri[p[1]]?'öneri '+oneri[p[1]]:''),e=el('input');e.type='number';e.min=0;e.max=999999;e.id='fy'+i;l.htmlFor=e.id;e.inputMode='numeric';e.placeholder='TL';e.value=taslak.fiyat[p[1]]||'';e.oninput=()=>{const v=Math.round(+e.value);if(v>0)taslak.fiyat[p[1]]=v;else delete taslak.fiyat[p[1]];dkay()};d.append(l,s,e);const h=p[0]!==son?[el('h3','',son=p[0])]:[];return[...h,d]}))}
$('dk_hes').onclick=async()=>{const pay=Math.max(0,+$('dk_pay').value||0);$('dk_hes').disabled=true;oneri={};let k=0,z=0;for(const p of A.CAT){$('dk_h').textContent=`Hesaplanıyor: ${++k} / ${A.CAT.length}`;await new Promise(r=>setTimeout(r));try{const v=p[2][0][1],m=B.tek(v.d3?Kit.clean(v.d3):A.clean({...A.BASE,...v}));if(m)oneri[p[1]]=Math.ceil(m*(1+pay/100)/10)*10;else z++}catch{z++}}$('dk_hes').disabled=false;$('dk_h').textContent='Öneriler hazır. Beğenmediğinizi değiştirin.'+(z?` ${z} ürün tablaya sığmadığı için hesaplanmadı.`:'');dukkanSayfa()};
$('dk_dol').onclick=()=>{for(const k in oneri)taslak.fiyat[k]??=oneri[k];dkay();dukkanSayfa()};
$('dk_kop').onclick=async()=>{const wa=num(taslak.wa),ig=taslak.ig.replace(/^.*instagram\.com\//,'').replace(/[@/?].*$/,m=>m[0]==='@'?m.slice(1):''),et=/^https:\/\/([\w-]+\.)*etsy\.com\//.test(taslak.etsy)?taslak.etsy:'';if(taslak.wa&&!wa){$('dk_msg').textContent='WhatsApp numarası eksik görünüyor, kontrol edin.';return}
 try{await navigator.clipboard.writeText('Şuşu Hediyelik dükkan ayarları, müşteri sitesine koy:\n'+JSON.stringify({wa,ig,etsy:et,fiyat:taslak.fiyat}));$('dk_msg').textContent=`Kopyalandı: ${Object.keys(taslak.fiyat).length} fiyat${wa?', WhatsApp':''}${ig?', Instagram':''}${et?', Etsy':''}. Claude’a yapıştırıp gönderin.`}catch{$('dk_msg').textContent='Tarayıcı kopyalamaya izin vermedi.'}};

A.sayfa=h=>{if(h==='siparis')hazir(siparisSayfa);else if(h==='siparisler')takip();else dukkanSayfa()};
{const h=location.hash.slice(1);if($(({siparis:'siparis',siparisler:'takip',dukkan:'dukkan'})[h]||'x')?.hidden===false)A.sayfa(h)}
A.kod={kodla,coz};hazir(()=>A.kodyaz());
}
