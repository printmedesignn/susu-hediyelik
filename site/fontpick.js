{ // Yazı tipini görerek seçme: gizli seçim kutusunun üstünde, kullanıcının kendi yazısıyla örnekler
const A=window.App,$=i=>document.getElementById(i),all=[];let q=0;
const later=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>all.forEach(f=>f()))};
function pick(id,text,strip){const s=$(id),lb=document.querySelector(`label[for=${id}]`),box=document.createElement('div');let last='';
 lb.id='l_'+id;lb.removeAttribute('for');lb.onclick=()=>box.querySelector('[tabindex="0"]').focus();s.hidden=true;s.tabIndex=-1;
 box.className='fp'+(strip?' strip':'')+(s.classList.contains('nk')?' nk':'');s.classList.remove('nk');box.setAttribute('role','radiogroup');box.setAttribute('aria-labelledby',lb.id);
 const val=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');Object.defineProperty(s,'value',{configurable:true,get(){return val.get.call(s)},set(v){val.set.call(s,v);later()}});
 const B=Object.entries(A.fontList).map(([k,n])=>{const b=document.createElement('button'),t=document.createElement('b'),m=document.createElement('small');b.type='button';b.dataset.f=k;b.setAttribute('role','radio');b.setAttribute('aria-label',n);b.title=n;t.style.fontFamily=`"F-${k}",sans-serif`;m.textContent=n.replace(/ \(.*/,'');b.append(t,m);
  b.onclick=()=>set(k);return b});box.append(...B);s.after(box);
 const set=k=>{if(s.value===k)return;s.value=k;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))};
 box.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const b=B[(B.findIndex(b=>b.dataset.f===s.value)+d+B.length)%B.length];set(b.dataset.f);b.focus()};
 all.push(()=>{if(!box.offsetParent)return;const v=s.value,w=text().trim()||'Şuşu',key=v+'|'+w+'|'+box.clientWidth+'|'+document.fonts.size;if(key===last)return;const moved=last.split('|')[0]!==v;last=key;
  for(const b of B){const on=b.dataset.f===v;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1;b.firstChild.textContent=w;b.firstChild.style.fontSize='26px'}
  B.map(b=>[b.firstChild,b.firstChild.scrollWidth,b.firstChild.clientWidth]).forEach(([t,a,c])=>{if(a>c)t.style.fontSize=Math.max(12,Math.floor(26*c/a))+'px'}); // uzun yazı sığana kadar küçülür
  if(strip&&moved){const b=B.find(b=>b.dataset.f===v);if(b)box.scrollTo({left:b.offsetLeft-(box.clientWidth-b.offsetWidth)/2,behavior:'auto'})}})}
const v=i=>$(i).value;
pick('font',()=>v('name'));pick('font2',()=>v('l2')||v('l3')||'Alt satır',1);pick('ifont',()=>v('itext'),1);pick('d_font',()=>$('d3').dataset.k==='isim'?v('d_name').toLocaleUpperCase('tr'):v('d_name'));
pick('y_f',()=>v('y_t'),1);
document.addEventListener('input',later);document.addEventListener('click',later);addEventListener('resize',later);addEventListener('hashchange',later);document.fonts.addEventListener?.('loadingdone',()=>{all.length&&later()});
A.fontsReady=later;later();
}
