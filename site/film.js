// Instagram için dikey video: kaydırma gösterisini kare kare çizer, MP4 olarak paketler
(()=>{'use strict';
const W=1080,H=1920,FPS=30,TAU=2*Math.PI,ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},out=t=>1-(1-Math.max(0,Math.min(1,t)))**3;
const BG={somon:['Somon','#f3bda9','#e79c86','#2b1610','#fff8f2'],krem:['Krem','#fffaf3','#f0dfcb','#2b1610','#ffffff'],gece:['Gece','#7d2532','#2c0b13','#fff3e6','#2b1610'],buz:['Buz','#6fa5cb','#1b466e','#fff','#17405f']};
const Z={dekor:.68,kitap:.8,kutu:.9,isim:.98,fener:.7,kalemlik:.85,kumbara:.8,pecete:.88,agac:.76,tablo:.92,altlik:.9},IN=2.3,SEG=2.35,END=2.4,LEN=IN+SEG*3+END;
// Videoya özel sahneler: boş arka yüz gösterilmez
const SCN={kutu:[{},{p:-.42,y:.75,o:1},{p:-.3,y:-.5,e:1},{p:-.72,y:.3,z:1.4},{p:0,y:TAU}],kitap:[{},{p:.06,y:-.1,o:1},{p:.2,y:-.95,e:1},{p:0,y:.72,z:1.25},{}],dekor:[{},{p:-.05,y:-.27,z:1.75},{p:.18,y:.35,e:1},{p:.1,y:.62,z:1.12},{}],isim:[{},{p:.1,y:.85,z:1.2},{p:.3,y:-.55,e:1},{p:-.12,y:.2,z:1.7},{}],fener:[{},{p:-.05,y:.35,z:1.5},{p:.12,y:-.4,e:1},{p:.5,y:.6,z:1.12},{p:0,y:TAU}],kalemlik:[{},{p:-.2,y:.45,z:1.35},{p:.1,y:-.35,e:1},{p:.62,y:.5,z:1.15},{}],kumbara:[{},{p:-.18,y:.4,z:1.4},{p:.1,y:-.4,e:1},{p:.6,y:.3,z:1.25},{}],pecete:[{},{p:-.15,y:.5,z:1.2},{p:.15,y:-.3,e:1},{p:.45,y:1.1},{p:0,y:TAU}],agac:[{},{p:-.1,y:.8,z:1.25},{p:.1,y:-.2,e:1},{p:.9,y:.3,z:1.1},{p:0,y:TAU}],tablo:[{},{p:0,y:.24,z:1.6},{p:.25,y:-.6,e:1},{p:-.1,y:.9,z:1.2},{}],altlik:[{},{p:.35,y:.5,z:1.2},{p:-.2,y:.2,e:1},{p:-.35,y:.5,z:1.2},{}]};
const CAPS={kutu:n=>['Kapağı açılıp kapanıyor',`${n} parça, geçmeli, vidasız`,'İsim lazerle kazınıyor'],kitap:n=>['Kapağını açınca içi kutu',`${n} parça, geçmeli, vidasız`,'Sırtında da adı yazıyor'],dekor:n=>['İçinde sıcak ışık',`${n} parça, kat kat diziliyor`,'Kitapların arasına giriyor'],isim:n=>['Her kat ayrı renk',`${n} kat üst üste`,'Desen ince ince kesiliyor'],fener:n=>['Işık desenden süzülüyor',`${n} parça, geçmeli, vidasız`,'Dört yanı oymalı'],kalemlik:n=>['Süsü kabartma',`${n} parça, geçmeli, vidasız`,'İçi dört bölmeli'],kumbara:n=>['Süsü iki katlı',`${n} parça, geçmeli, vidasız`,'Para deliği üstte'],pecete:n=>['İki yanı da oymalı',`${n} parça, vidasız`,'Tabanı geniş, devrilmez'],agac:()=>['Her yandan aynı görünür','İki yarım birbirine geçiyor','Sökülüp düz paketleniyor'],tablo:n=>['Her katın deseni ayrı',`${n} parça üst üste`,'Kat kat derinlik'],altlik:n=>['Kutusuyla birlikte',`${n-5} oymalı altlık`,'Kişiye özel kutu']};
let logo;const ready=()=>Promise.all([document.fonts.load('600 60px Gabarito','Şuşu ğıİ'),FX.fonts(),logo??=(async()=>{const i=new Image();i.src='logo.png';await i.decode();return i})().catch(()=>null)]);
const canvas=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
function back(g,bg){const b=BG[bg]||BG.somon,q=g.createRadialGradient(W/2,H*.5,80,W/2,H*.52,H*.62);q.addColorStop(0,b[1]);q.addColorStop(1,b[2]);g.fillStyle=q;g.fillRect(0,0,W,H)}
function wrap(g,t,w){const L=[''];for(const x of t.split(/\s+/)){const n=(L[L.length-1]+' '+x).trim();if(g.measureText(n).width>w&&L[L.length-1])L.push(x);else L[L.length-1]=n}return L}
// Yazı Instagram düğmelerinin kapatmadığı üst orta alanda durur
function label(g,t,y,a,{size=72,fill='#fff8f2',ink='#2b1610',up=0}={}){if(!t||a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.font=`600 ${size}px Gabarito,Figtree,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';let L=wrap(g,t,800);while(size>40&&(L.length>2||L.some(l=>g.measureText(l).width>820))){size-=4;g.font=`600 ${size}px Gabarito,Figtree,sans-serif`;L=wrap(g,t,800)}
 const lh=size*1.12,w=Math.max(...L.map(l=>g.measureText(l).width))+size*1.1,h=lh*L.length+size*.62;y+=up;g.fillStyle=fill;g.beginPath();g.roundRect(W/2-w/2,y,w,h,size*.42);g.fill();g.fillStyle=ink;L.forEach((l,i)=>g.fillText(l,W/2,y+size*.31+lh*i+size*.83));g.restore()}
function brand(g,k){if(!(k>0))return;const L=film.logo;if(L){const w=430*(.7+.3*out(k)),h=w*L.height/L.width;g.save();g.globalAlpha=Math.min(1,k*2);g.drawImage(L,W/2-w/2,390-h/2,w,h);g.restore()}}
// o: {V,L,kind,n,first,name,end,bg}
function pose(o,t){const S=SCN[o.kind],z=Z[o.kind];let p,k;
 if(t<IN){k=ease((t-.25)/(IN-.65));p={p:.16*(1-k),y:-1.15*(1-k),z:1,o:0,e:1-k}}
 else{const s=Math.min(3.999,t>LEN-END?3+(t-(LEN-END))/END:(t-IN)/SEG),i=Math.floor(s),f=s-i;k=ease(f/(i===3?.8:.66));const A=S[i],B=S[i+1],m=(n,d)=>(A[n]??d)*(1-k)+(B[n]??d)*k;p={p:m('p',0),y:m('y',0),z:m('z',1),o:m('o',0),e:m('e',0)}}
 const last=ease((t-(LEN-END))/1.1);p.y+=.07*Math.sin(t*1.5)*Math.min(1,t);p.z*=z+(.92-z)*Math.min(1,p.e)*(o.kind==='dekor'?.9:.3);p.z*=1-(o.kind==='kitap'?.3:.2)*last;return{...p,p:Math.max(-1.45,Math.min(1.45,o.L[0]+p.p)),y:o.L[1]+p.y,x:0,q:0,last}}
function frame(g,o,t){const p=pose(o,t),last=p.last,k=o.fx||'sade',dark=o.bg==='gece'||o.bg==='buz',F=window.FX;delete p.last;back(g,o.bg);F.air(g,k,t,false,dark);
 const tr=t<IN?1-ez01((t-IN+.35)/.35):t>IN+SEG*1.95&&t<IN+SEG*2.9?Math.sin((t-IN-SEG*1.95)/(SEG*.95)*Math.PI):t>LEN-END?ez01((t-LEN+END)/.5)*.9:0;F.trail(g,k,t,false,tr,1040);
 Object.assign(o.V.want,p);o.V.snap();g.drawImage(o.V.canvas,0,last*85+30,W,H);F.trail(g,k,t,true,tr,1040);F.air(g,k,t,true,dark);F.burst(g,k,t-IN+.42,W/2,1010,1);
 const at=[0,IN,IN+SEG,IN+2*SEG,LEN-END];let i=4;while(i&&t<at[i])i--;const mid=o.mid||CAPS[o.kind](o.n);
 if(k==='sade'){if(i<4){const u=t-at[i],r=at[i+1]-t;label(g,i?mid[i-1]:o.first,300,Math.min(i?out(u/.3):1,r/.2),{up:i?(1-out(u/.35))*46:0})}
  else{const u=t-at[4];brand(g,u/.5);label(g,o.name,1470,out((u-.35)/.3),{size:64,up:(1-out((u-.35)/.4))*40});label(g,o.end,1610,out((u-.6)/.3),{size:48,fill:'#c8161d',ink:'#fff',up:(1-out((u-.6)/.4))*40})}return}
 if(i<4){const u=t-at[i];if(i)F.burst(g,k,u-.02,W/2,330,.42,i*5);F.text(g,k,i?mid[i-1]:o.first,250,u+(i?0:.12),at[i+1]-t,{t})}
 else{const u=t-at[4];F.burst(g,k,u-.05,W/2,385,.75,31);F.brand(g,k,film.logo,u,t);F.text(g,k,o.name,1440,u-.35,9,{size:84,maxw:940,one:true,t});F.cta(g,k,o.end,k==='lazer'?1640:1610,u-.8,t)}}
const ez01=ease;
const mc=new MessageChannel(),Q=[];mc.port1.onmessage=()=>Q.shift()();const next=()=>new Promise(r=>{Q.push(r);mc.port2.postMessage(0)});
const LIST=['avc1.640028','avc1.4d0028','avc1.42e028','avc1.640032','avc1.42e032'];
async function codec(){if(!window.VideoEncoder||!window.VideoFrame)return null;for(const c of film.codecs||LIST){const cfg={codec:c,width:W,height:H,bitrate:9e6,framerate:FPS};if(c.startsWith('avc'))cfg.avc={format:'avc'};try{if((await VideoEncoder.isConfigSupported(cfg)).supported)return cfg}catch{}}return null}
async function make(o,{canvas:cv,onstep,stop}={}){const cfg=await codec();if(!cfg)throw Object.assign(Error('yok'),{no:1});film.logo=(await ready())[2];cv??=canvas();cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const mx=new Mp4.Muxer({target:new Mp4.ArrayBufferTarget(),fastStart:'in-memory',video:{codec:cfg.codec.startsWith('avc')?'avc':'vp9',width:W,height:H,frameRate:FPS}});let err;const en=new VideoEncoder({output:(c,m)=>mx.addVideoChunk(c,m),error:e=>err=e});en.configure(cfg);const N=Math.round((o.len||LEN)*FPS);
 try{for(let i=0;i<N;i++){if(stop?.())return null;if(err)throw err;(o.draw||frame)(g,o,i/FPS);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(f,{keyFrame:i%60===0});f.close();onstep?.((i+1)/N);await next();while(en.encodeQueueSize>4)await new Promise(r=>setTimeout(r,4))}
 await en.flush();if(err)throw err;mx.finalize();return new Blob([mx.target.buffer],{type:'video/mp4'})}finally{if(en.state!=='closed')en.close()}}
const film=window.Film={CAPS,W,H,FPS,LEN,BG,frame,back,label,brand,make,codec,ready,out,ease,canvas};
})();
