// "Instagram videosu" penceresi. kitui.js çağırır: FilmUI.open({K,S,COL,save})
(()=>{'use strict';const $=i=>document.getElementById(i);let X,V,on=false,halt=false,url,file,lock,seq=0;
const load=f=>new Promise((r,x)=>{const e=document.createElement('script');e.src=f;e.onload=r;e.onerror=x;document.head.append(e)});let libs;
const val=n=>document.querySelector(`[name=${n}]:checked`).value,set=(n,v)=>{const e=document.querySelector(`[name=${n}][value=${v}]`);if(e)e.checked=true};
const opt=()=>({V,L:Kit.LOOK[X.S.kind],kind:X.S.kind,n:X.K.parts.length,first:$('v_first').value.trim(),name:X.S.name.trim()||Kit.KIND[X.S.kind][0],end:$('v_end').value.trim(),mid:[1,2,3].map(i=>$('v_m'+i).value.trim()),fx:val('v_fx'),bg:val('v_bg')});
const state=s=>{$('vdlg').dataset.s=s;$('v_set').disabled=s==='run';$('vcan').hidden=s==='done';$('vvid').hidden=s!=='done'};
const say=t=>$('vmsg').textContent=t;
function drop(){$('vvid').pause();$('vvid').removeAttribute('src');$('vvid').load();if(url)URL.revokeObjectURL(url);url=file=null}
// Canlı önizleme: gerçek hızda döner. Yavaş cihazda tek kareye iner
let raf=0,t0=0,seek=0,cost=0,cnt=0;const calm=matchMedia('(prefers-reduced-motion:reduce)');
function halted(){cancelAnimationFrame(raf);raf=0}
function still(from=0){halted();if(!V||on)return;seek=from;t0=0;cost=cnt=0;const c=$('vcan'),g=c.getContext('2d');c.width=Film.W;c.height=Film.H;const one=()=>Film.frame(g,opt(),from?Film.LEN-.2:1.35);if(calm.matches)return one();
 const step=n=>{raf=0;if(!V||on||$('vcan').hidden)return;t0||=n;let t=seek+(n-t0)/1000;if(t>=Film.LEN){t0=n;t=seek}const a=performance.now();Film.frame(g,opt(),t);g.getImageData(0,0,1,1);cost+=performance.now()-a;if(++cnt===8&&cost/8>170)return one();raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
async function open(x){X=x;const my=++seq;drop();state('load');say('Hazırlanıyor.');$('v_first').value=x.S.name.trim()||Kit.KIND[x.S.kind][0];$('v_end').value=localStorage.getItem('lazer.video')||'Sipariş için mesaj atın';$('vdlg').showModal();
 try{await(libs??=Promise.all([load('mp4.js'),load('filmfx.js').then(()=>load('film.js'))]).catch(e=>{libs=null;throw e}));Film.logo=(await Film.ready())[2];const ok=await Film.codec();if(my!==seq)return;if(!ok){state('no');return say('Bu tarayıcı video hazırlayamıyor. Telefonda Chrome veya Safari’yi güncelleyip tekrar deneyin.')}
  V=View3.make(null,{size:{w:Film.W,h:Film.H},ratio:1});V.foto(App.ftuval(x.K));set('v_fx',FX.auto(x.S));set('v_bg',FX.TH[val('v_fx')].bg);Film.CAPS[x.S.kind](x.K.parts.length).forEach((c,i)=>$('v_m'+(i+1)).value=c);V.set(X.K,(p,i)=>Kit.paint(X.K,p,X.COL,-1),Kit.LOOK[X.S.kind]);await V.ready();if(my!==seq)return;state('set');still();say(`Dikey video, ${Math.round(Film.LEN)} saniye, sessiz. Müziği Instagram’da eklersiniz.`)}
 catch(e){if(my!==seq)return;state('no');say('Video hazırlığı açılamadı. Sayfayı yenileyip tekrar deneyin.')}}
function shut(){halted();seq++;halt=true;drop();const v=V;V=null;if(v&&!on)v.dispose();else if(v)old=v}let old=null;
async function go(){if(on||!V)return;halted();on=true;halt=false;const my=seq,x=X;drop();state('run');$('vbar').value=0;$('vdlg').scrollTop=0;try{localStorage.setItem('lazer.video',$('v_end').value.trim())}catch{}try{lock=await navigator.wakeLock?.request('screen')}catch{}
 try{const t0=performance.now();let lastP=-1;const b=await Film.make(opt(),{canvas:$('vcan'),stop:()=>halt,onstep:k=>{$('vbar').value=k;const p=Math.floor(k*100);if(p!==lastP&&p>3){lastP=p;const s=Math.ceil((performance.now()-t0)/k*(1-k)/1000);say(`%${p} hazır, yaklaşık ${s<60?s+' saniye':Math.ceil(s/60)+' dakika'} kaldı. Bu sayfa açık kalsın.`)}}});
  if(b&&my===seq){file=new File([b],Bulk.slug(Kit.KIND[x.S.kind][0]+' '+x.S.name)+'-instagram.mp4',{type:'video/mp4'});url=URL.createObjectURL(b);const v=$('vvid');v.src=url;state('done');v.play().catch(()=>{});let sh=false;try{sh=!!navigator.canShare?.({files:[file]})}catch{}$('vshare').hidden=!sh;say(`Video hazır, ${(b.size/1048576).toLocaleString('tr-TR',{maximumFractionDigits:1})} MB. Müziği Instagram’da ekleyin.`);$('vsave').focus()}
  else if(my===seq){state('set');say('Video hazırlama durduruldu.')}}
 catch(e){if(my===seq){state('set');say('Video tamamlanamadı. Tekrar deneyin.')}}
 finally{on=false;lock?.release?.().catch(()=>{});lock=null;if(old){old.dispose();old=null}if(my===seq&&$('vdlg').dataset.s==='set')still()}}
$('vgo').onclick=go;$('vstop').onclick=()=>halt=true;$('vagain').onclick=()=>{drop();state('set');still();say('Yazıyı veya zemini değiştirip yeniden hazırlayın.')};
$('vsave').onclick=async()=>{try{await X.save({filename:file.name,data:file});say(file.name+' kaydedildi.')}catch{say('Video kaydedilmedi. Tekrar deneyin.')}};
$('vshare').onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')say('Paylaşım açılamadı. Videoyu kaydedip Instagram’dan seçin.')}};
$('vclose').onclick=()=>$('vdlg').close();$('vdlg').addEventListener('close',shut);
let tm;const later=s=>{clearTimeout(tm);tm=setTimeout(()=>still(s()),250)};$('v_first').oninput=()=>later(()=>0);$('v_end').oninput=()=>later(()=>Film.LEN-2.4);[1,2,3].forEach(i=>$('v_m'+i).oninput=()=>later(()=>2.3+2.35*(i-1)));for(const r of document.querySelectorAll('[name=v_bg]'))r.onchange=()=>still();for(const r of document.querySelectorAll('[name=v_fx]'))r.onchange=()=>{set('v_bg',FX.TH[r.value].bg);still()};
window.FilmUI={open}})();
