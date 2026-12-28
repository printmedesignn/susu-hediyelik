// Parça çizimi ve kesim payı hesabı: ekranı kilitlememek için arka planda çalışır
self.window=self;importScripts('opentype.min.js?v=f1ea048a','clipper.js?v=f1ea048a','fonts.js?v=f1ea048a','geometry.js?v=f1ea048a','resim.js?v=f1ea048a','kit.js?v=f1ea048a','gl.js?v=f1ea048a');
const F=new Proxy({},{get(o,k){if(typeof k!=='string'||!FONT_DATA[k])return;return o[k]??=(()=>{const b=atob(FONT_DATA[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return opentype.parse(a.buffer)})()}});
onmessage=e=>{const{id,s}=e.data;try{const k=Kit.build(s,F);k.tess=View3.tess(k);k.pcs=Kit.cuts(k);postMessage({id,k})}catch(x){postMessage({id,err:String(x)})}};
postMessage({ready:1});{const g=View3.grain();postMessage({grain:g},Object.values(g).map(a=>a.buffer))}
