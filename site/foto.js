// Müşterinin fotoğrafı: yalnızca bu cihazda durur, hiçbir yere yüklenmez. Kırpma ayarı tasarımla birlikte saklanır (fz, fx, fy, fr, ff)
window.Foto=(()=>{let im=null,ad='';const c1=()=>document.createElement('canvas');
// Fotoğrafı çerçeveye (W×H piksel) doldurur; fx, fy = -1…1 kaydırma, fz büyütme, fr çeyrek dönüş
function ciz(s,W,H){const c=c1();c.width=Math.max(1,Math.round(W));c.height=Math.max(1,Math.round(H));if(!im)return c;const g=c.getContext('2d'),r=((s.fr|0)%4+4)%4,y=r%2,iw=y?im.height:im.width,ih=y?im.width:im.height,k=Math.max(c.width/iw,c.height/ih)*Math.max(1,s.fz||1),dx=(iw*k-c.width)/2*(s.fx||0),dy=(ih*k-c.height)/2*(s.fy||0);
 g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.translate(c.width/2+dx,c.height/2+dy);g.rotate(r*Math.PI/2);g.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k);
 if(s.ff==='sb'||s.ff==='sepya'){const d=g.getImageData(0,0,c.width,c.height),a=d.data,p=s.ff==='sepya';for(let i=0;i<a.length;i+=4){const l=.299*a[i]+.587*a[i+1]+.114*a[i+2];if(p){a[i]=l*.86+38;a[i+1]=l*.8+22;a[i+2]=l*.68+10}else a[i]=a[i+1]=a[i+2]=l}g.putImageData(d,0,0)}return c}
const kat=(s,W,H)=>{if(!im)return 0;const y=(s.fr|0)%2,iw=y?im.height:im.width,ih=y?im.width:im.height;return 1/(Math.max(W/iw,H/ih)*Math.max(1,s.fz||1))}; // ürünün 1 mm'sine düşen fotoğraf pikseli
// Fotoğrafın çerçeveden taşan yarısı, çerçeve boyuna oranla
const pay=(s,W,H)=>{const y=(s.fr|0)%2,iw=y?im.height:im.width,ih=y?im.width:im.height,k=Math.max(W/iw,H/ih)*Math.max(1,s.fz||1);return{x:(iw*k-W)/2/W,y:(ih*k-H)/2/H}};
const cerceve=K=>{for(const p of K.parts)for(const l of p.uv||[])if(l[2]){const[[a,b],[c],[,f]]=l[2];return{w:Math.abs(c-a),h:Math.abs(f-b)}}return null};
async function yukle(f){const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const M=innerWidth<900?3600:5000,k=Math.min(1,M/Math.max(i.naturalWidth,i.naturalHeight)),c=c1();c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);if(!c.width||!c.height)throw 0;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);if(im)im.width=0;im=c;ad=f.name||''}finally{URL.revokeObjectURL(u)}}
// Baskı dosyasına gömülecek resim, en fazla 300 dpi
let on='',od='';const url=(s,W,H,dpi=300)=>{const k=Math.min(dpi/25.4,Math.max(dpi<200?1:6,kat(s,W,H)),Math.sqrt((innerWidth<900?12e6:3e7)/(W*H))),a=[W,H,k,s.fz,s.fx,s.fy,s.fr,s.ff,ad,im?.width].join();if(a!==on){const c=ciz(s,W*k,H*k);od=c.toDataURL('image/jpeg',.93);on=a;c.width=0}return od};
return{ciz,kat,pay,cerceve,yukle,url,sil(){im=null;ad='';on=od=''},get var(){return!!im},get ad(){return ad}}})();
