// Parça çizimi ve kesim payı hesabı: ekranı kilitlememek için arka planda çalışır
self.window=self;importScripts('opentype.min.js?v=e6af4243','clipper.js?v=e6af4243','fonts.js?v=e6af4243','geometry.js?v=e6af4243','resim.js?v=e6af4243','kit.js?v=e6af4243','gl.js?v=e6af4243');
const F=new Proxy({},{get(o,k){if(typeof k!=='string'||!FONT_DATA[k])return;return o[k]??=(()=>{const b=atob(FONT_DATA[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return opentype.parse(a.buffer)})()}});
onmessage=e=>{const{id,s}=e.data;try{const k=Kit.build(s,F);k.tess=View3.tess(k);k.pcs=Kit.cuts(k);postMessage({id,k})}catch(x){postMessage({id,err:String(x)})}};
postMessage({ready:1});{const g=View3.grain();postMessage({grain:g},Object.values(g).map(a=>a.buffer))}
