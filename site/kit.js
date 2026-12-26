// Çok parçalı ürünler. Kutu koordinatı: X sağ, Y yukarı, Z öne. Her parça: yüzü dışa bakan 2B çizim + uzaydaki yeri.
const Kit=(()=>{
const G=Geo,{inter,circ,rect,ell,fit,move,star,poly,rrect,orient,line,heart,diff,off,uni,box,area,outers}=G,TAU=2*Math.PI;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sc=(ps,k)=>ps.map(p=>p.map(q=>[q[0]*k,q[1]*k])),turn=(ps,a)=>{const c=Math.cos(a),s=Math.sin(a);return ps.map(p=>p.map(([x,y])=>[x*c-y*s,x*s+y*c]))};
const mot=(k,w,h=w)=>{const p=G.lib(k)[1](),b=box(p),z=Math.min(w/b.w,h/b.h);return fit(p,b.w*z,b.h*z)};
const txt=(F,f,s,w,h,bold=0)=>{s=s.trim();if(!s)return[];let p=G.raw({k:'yazi',font:f,text:s},F);const b=box(p);if(!(b.w>0))return[];const z=Math.min(w/b.w,h/b.h);p=fit(p,b.w*z,b.h*z);return bold?off(p,bold):p};
const segs=(a,b,len)=>{let n=Math.max(3,Math.round((b-a)/len));if(n%2===0)n++;return Array.from({length:n},(_,i)=>[a+(b-a)*i/n,a+(b-a)*(i+1)/n])};
const P=(n,cut,o,u,v,x={})=>({n,cut,eng:[],col:'c1',o,u,v,ex:[0,0,0],...x});
// --- Geçmeli gövde. ov: alt ve üst kapağın üç yandan taşması; lid: menteşeli kapak ---
function body({W,D,H,t,ov=0,lid}){
 const fl=Math.max(9,t*4),bx=segs(0,W,fl),bz=segs(0,D,fl),vy=segs(t,H,Math.max(8,t*3)),odd=a=>a.filter((_,i)=>i%2),even=a=>a.filter((_,i)=>i%2===0);
 const notch=[...odd(bx).flatMap(([a,b])=>[rect(a,0,b-a,t),rect(a,D-t,b-a,t)]),...odd(bz).flatMap(([a,b])=>[rect(0,a,t,b-a),rect(W-t,a,t,b-a)])];
 const plate=diff([rect(-ov,0,W+2*ov,D+ov)],notch);
 const r=t*.75+.15,R=r+3,pz=Math.max(R,t*1.71+.7),top=lid?t/2+R:0,yb=H+(lid?t:0); // menteşe
 // ön ve arka duvar: yükseklik ekseni aşağı doğru çizilir (y = üst - Y)
 const wall=(up,back)=>{const T=H+up;let p=[rect(t,up,W-2*t,H-t),...even(vy).flatMap(([a,b])=>[rect(0,T-b,t+.01,b-a),rect(W-t-.01,T-b,t+.01,b-a)]),...odd(bx).map(([a,b])=>back?rect(W-b,T-t-.01,b-a,t+.01):rect(a,T-t-.01,b-a,t+.01))];if(up)p.push(rect(t,0,W-2*t,up+.01));return uni(p)};
 const side=right=>{const T=H+top,m=(a,b)=>right?D-b:a;let p=[rect(t,top,D-2*t,H-t),...odd(vy).flatMap(([a,b])=>[rect(0,T-b,t+.01,b-a),rect(D-t-.01,T-b,t+.01,b-a)]),...odd(bz).map(([a,b])=>rect(m(a,b),T-t-.01,b-a,t+.01))];
  if(lid){const c=right?D-pz:pz;p.push(circ(c,R,R),rect(right?D-pz-R:0,R-.01,pz+R,t/2+.02));return diff(uni(p),[circ(c,R,r,60),...even(vy).map(([a,b])=>rect(right?D-t:-1,T-b,t+1,b-a))])}return uni(p)};
 const parts=[P('Alt taban',plate,[0,t,0],[1,0,0],[0,0,1],{ex:[0,-1,0]}),P('Arka duvar',wall(yb-H,1),[W,yb,0],[-1,0,0],[0,-1,0],{ex:[0,0,-1]}),P('Sol duvar',side(0),[0,H+top,0],[0,0,1],[0,-1,0],{ex:[-1,0,0]}),P('Sağ duvar',side(1),[W,H+top,D],[0,0,-1],[0,-1,0],{ex:[1,0,0]}),P('Ön duvar',wall(0,0),[0,H,D],[1,0,0],[0,-1,0],{ex:[0,0,1]})];
 if(lid){const e=Math.sqrt(Math.max(0,(pz-t-.3)**2-(t/2)**2)),z1=pz+R+.6;
  const l=uni([rect(-ov,z1,W+2*ov,D+ov-z1),rect(t+.4,pz-e,W-2*t-.8,z1-pz+e+.01),rect(.2,pz-t/2,W-.4,t)]);
  parts.push(P('Kapak',l,[0,H+t,0],[1,0,0],[0,0,1],{g:'lid',ex:[0,1.1,0]}))}
 return{parts,piv:[H+t/2,pz],top}
 }
// --- Kapak oymaları: birbirine değmeyen hücreler; araları en az 2 mm kalır ---
const grid=(s,f)=>{const o=[];for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){const r=f(i*s,j*s,i,j);if(r)o.push(...r)}return o};
const tri=(s,f)=>{const o=[];for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++)o.push(...f((i+(j&1?.5:0))*s,j*s*.866,i,j));return o};
const lens=(a,b,k)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),c=[(a[0]+b[0])/2,(a[1]+b[1])/2],w=Math.atan2(b[1]-a[1],b[0]-a[0]),n=14,q=[];for(let i=0;i<=n;i++)q.push([-d/2+d*i/n,-k*d*Math.sin(Math.PI*i/n)]);for(let i=n-1;i>0;i--)q.push([-d/2+d*i/n,k*d*Math.sin(Math.PI*i/n)]);return orient(q.map(([x,y])=>[c[0]+x*Math.cos(w)-y*Math.sin(w),c[1]+x*Math.sin(w)+y*Math.cos(w)]))};
const pol=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const sector=(r0,r1,a0,a1)=>{const q=[],n=12;for(let i=0;i<=n;i++)q.push(pol(r1,a0+(a1-a0)*i/n));for(let i=n;i>=0;i--)q.push(pol(r0,a0+(a1-a0)*i/n));return orient(q)};
function voronoi(s,z,seed){const r=rng(seed),p=[];for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)p.push([(i+.8*(r()-.5))*z,(j+.8*(r()-.5))*z]);return p.map((a,i)=>{let q=rect(a[0]-2*z,a[1]-2*z,4*z,4*z);p.forEach((b,j)=>{if(i===j||Math.hypot(a[0]-b[0],a[1]-b[1])>4*z)return;const n=[b[0]-a[0],b[1]-a[1]],m=(n[0]*(a[0]+b[0])+n[1]*(a[1]+b[1]))/2,o=[];q.forEach((c,k)=>{const e=q[(k+1)%q.length],d0=c[0]*n[0]+c[1]*n[1]-m,d1=e[0]*n[0]+e[1]*n[1]-m;if(d0<=0)o.push(c);if(d0*d1<0){const f=d0/(d0-d1);o.push([c[0]+(e[0]-c[0])*f,c[1]+(e[1]-c[1])*f])}});q=o});return orient(q)}).filter(q=>q.length>2)}
const PAT={ // s: pencere yarı genişliği
 cicek:s=>{const d=s/2.6;return tri(d,(x,y)=>[0,1,2].map(k=>lens([x,y],[x+d*Math.cos(k*Math.PI/3),y+d*Math.sin(k*Math.PI/3)],.24)))},
 mandala:s=>[[.13,.36,8,.3],[.4,.68,12,.24],[.72,1.02,16,.22]].flatMap(([a,b,n,k],j)=>Array.from({length:n},(_,i)=>{const w=(i+j*.5)*TAU/n;return lens(pol(a*s,w),pol(b*s,w),k)})).concat(Array.from({length:12},(_,i)=>circ(...pol(.74*s,i*TAU/12),s*.05,24)),[circ(0,0,s*.08,40)]),
 gul:s=>[circ(0,0,s*.17,60),...Array.from({length:12},(_,i)=>{const w=i*TAU/12;return uni([sector(s*.24,s*.6,w+.03,w+TAU/12-.03)],[circ(...pol(s*.6,w+TAU/24),s*.145,40)])[0]}),...Array.from({length:12},(_,i)=>circ(...pol(s*.87,i*TAU/12),s*.1,40))],
 baklava:s=>{const d=s/3.4;return grid(d,(x,y,i,j)=>(i+j)%2?null:[orient([[x-d,y],[x,y-d],[x+d,y],[x,y+d]])])},
 petek:s=>{const d=s/3.2;return tri(d,(x,y)=>[Array.from({length:6},(_,k)=>[x+d/1.732*Math.cos((k+.5)*Math.PI/3),y+d/1.732*Math.sin((k+.5)*Math.PI/3)])])},
 selcuk:s=>{const d=s/1.55,q=d/2/1.4142,st=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)st.push(...move(uni([rect(-q,-q,2*q,2*q)],turn([rect(-q,-q,2*q,2*q)],Math.PI/4)),i*d,j*d));return[...st,...diff([rect(-2*d,-2*d,4*d,4*d)],off(st,.05))]},
 pul:s=>{const d=s/2.8,o=[];for(let j=9;j>=-9;j--)for(let i=-8;i<=8;i++){const x=(i+(j&1?.5:0))*d,y=j*d*.5;o.push(...diff([circ(x,y,d*.5,40)],[circ(x-d/2,y+d*.5,d*.5,40),circ(x+d/2,y+d*.5,d*.5,40)]).slice(0,1))}return o},
 cizgi:s=>Array.from({length:15},(_,i)=>rect((i-7.5)*s/6+.1,-s*1.2,s/6-.2,s*2.4)),
 yaprak:s=>{const d=s/2.6;return grid(d,(x,y)=>[lens([x-d*.12,y+d*.42],[x-d*.44,y-d*.2],.26),lens([x+d*.12,y+d*.42],[x+d*.44,y-d*.2],.26),lens([x,y+d*.12],[x,y-d*.5],.22)])},
 kalpler:s=>{const d=s/2.6;return tri(d,(x,y)=>move(fit(heart(),d*.8,d*.72),x,y))},
 papatya:s=>{const d=s/1.55;return tri(d,(x,y)=>[circ(x,y,d*.11,30),...Array.from({length:8},(_,k)=>{const w=k*TAU/8,a=pol(d*.17,w),b=pol(d*.49,w);return lens([x+a[0],y+a[1]],[x+b[0],y+b[1]],.3)})])},
 dalga:s=>{const h=s/4.2,o=[];for(let j=-6;j<=6;j++)for(let i=-3;i<3;i++){const x0=i*s/2.2+(j&1?s/4.4:0),w=s/2.2,q=[],f=x=>Math.sin(x/s*TAU*1.1)*h*.55;for(let k=0;k<=12;k++){const x=x0+w*k/12;q.push([x,j*h+f(x)])}for(let k=12;k>=0;k--){const x=x0+w*k/12;q.push([x,j*h+h*.98+f(x)])}o.push(orient(q))}return o},
 ucgen:s=>{const d=s/2.6;return tri(d,(x,y)=>[orient([[x,y],[x+d,y],[x+d/2,y+d*.866]]),orient([[x,y],[x+d,y],[x+d/2,y-d*.866]])])},
 gunes:s=>[circ(0,0,s*.2,60),...Array.from({length:18},(_,i)=>{const w=i*TAU/18,h=TAU/36*.98;return orient([pol(s*.26,w-h*.5),pol(s*1.25,w-h),pol(s*1.25,w+h),pol(s*.26,w+h*.5)])})],
 cam:s=>voronoi(s,s/2.6,7),
 kar:s=>[...Array.from({length:6},(_,i)=>{const w=i*TAU/6;return[lens(pol(.12*s,w),pol(.62*s,w),.16),...[-1,1].flatMap(e=>[lens(pol(.42*s,w+e*.24),pol(.72*s,w+e*.42),.22),lens(pol(.72*s,w+e*.12),pol(.98*s,w+e*.24),.26)]),lens(pol(.7*s,w),pol(.97*s,w),.2)]}).flat(),circ(0,0,s*.075,30)],
 yildizlar:s=>{const d=s/2.3;return tri(d,(x,y,i,j)=>(i+j)%2?move(sc(star(5,.45),d*.46),x,y):[circ(x,y,d*.2,40)])},
 damla:s=>{const d=s/2.7;return tri(d,(x,y,i,j)=>{const e=j&1?-1:1;return[orient([[x,y-e*d*.48],...Array.from({length:13},(_,k)=>{const w=-.25+k*(Math.PI+.5)/12;return[x+d*.32*Math.cos(w),y+e*(d*.12+d*.32*Math.sin(w))]})])]})},
 halkalar:s=>{const o=[];for(const[r,n]of[[0,1],[.33,6],[.66,12],[.97,18]])for(let i=0;i<n;i++)o.push(circ(...pol(r*s,i*TAU/n),s*(.105+.03*(r<.5)),40));return o},
 girdap:s=>Array.from({length:14},(_,i)=>{const q=[],w=i*TAU/14;for(let k=0;k<=16;k++)q.push(pol(s*(.16+k/16*1.05),w+k/16*1.2));for(let k=16;k>=0;k--)q.push(pol(s*(.16+k/16*1.05),w+k/16*1.2+TAU/14*.98));return orient(q)})
};
const WIN={daire:s=>[circ(0,0,s,160)],kare:s=>rrect(2*s,2*s),kalp:s=>fit(heart(),2.1*s,1.95*s),altigen:s=>sc(poly(6),s*1.08),yildiz:s=>sc(star(6,.68),s*1.12),cicek:s=>[Array.from({length:200},(_,i)=>{const a=i*TAU/200;return pol(s*(1+.07*Math.cos(10*a)),a)})],oval:s=>[ell(0,0,s*1.1,s*.82)],kelebek:s=>outers(mot('kelebek',2.2*s,2*s)),bulut:s=>outers(mot('bulut',2.2*s,2*s)),baklava:s=>[[[0,-1.15*s],[1.15*s,0],[0,1.15*s],[-1.15*s,0]]]};
const AIR=new Set(['mandala','gul','yaprak','kalpler','papatya','kar','yildizlar','damla','halkalar']); // hücreleri zaten aralıklı desenler
const fret=(pat,win,s)=>off(off(outers(inter(uni(PAT[pat](s).flatMap(p=>off([orient(p)],AIR.has(pat)?-.45:-1))),WIN[win](s))),-.6),.6).filter(p=>Math.abs(G.sArea(p))>3);
const hatch=(w,h,m,z,r)=>{const o=[];for(let y=m+z/2;y<h-m;y+=z)o.push(rect(m+r()*3,y,w-2*m-r()*6,.35));return o};
const ringOf=(p,a,b)=>diff(off(p,-a),off(p,-b));
const D={};
D.kutu=(s,F)=>{const{W,D:dp,H,t}=s,b=body({W,D:dp,H,t,lid:1}),L=b.parts.at(-1),B=b.parts[4],z0=2*(t*.75+.15+3)+6,cy=(z0+dp-6)/2,q=Math.min((dp-z0-8)/2,(W-20)/2)*(s.win==='kalp'||s.win==='oval'||s.win==='baklava'||s.win==='yildiz'||s.win==='altigen'?.9:s.win==='kelebek'||s.win==='bulut'?.9:.96);
 const cells=move(fret(s.pat,s.win,q),W/2,cy);L.cut=diff(L.cut,cells);L.n='Oymalı kapak';
 B.eng=move(txt(F,s.font,s.name,W*.62,(H-t)*.5,.15),W/2,(H-t)/2);
 b.steps=['Alt tabanı masaya koyup arka duvarı yapıştırın.','Sol duvarı takın. Kapağın sol kulağını yuvarlak deliğe geçirin.','Kapağı tutarak sağ duvarı takın, sağ kulak da deliğe girsin. Kapak yapıştırılmaz, serbest dönmelidir.','Ön duvarı kapatın. Lastik bantla sarıp kurumasını bekleyin.'];return b};
D.kitap=(s,F)=>{const{W,D:dp,H,t}=s,ov=4,b=body({W:dp,D:W,H,t,ov,lid:1}),[pl,back,l,r,fr,lid]=b.parts,rn=rng(5);pl.n='Arka kapak';back.n='Kitap sırtı';l.n='Alt kenar';r.n='Üst kenar';fr.n='Sayfa kenarı';lid.n='Ön kapak';
 // sayfa çizgileri
 for(const[p,w,up]of[[l,W,b.top],[r,W,b.top],[fr,dp,0]])p.eng=inter(uni(move(hatch(w,H-t,1.5,2.4,rn),0,up)),off(p.cut,-1.5));
 // sırt: başlık ve iki yanda bantlar
 back.eng=uni(move(txt(F,s.font,s.name,dp*.56,(H-t)*.42,.15),dp/2,t+(H-t)/2),[.1,.16,.84,.9].map(k=>rect(dp*k-1,t+5,2,H-t-8)));
 // kapak çizimi: a sırttan dışa, b yukarıdan aşağı; kutuda (X,Z)=(dp-b,a)
 const map=ps=>ps.map(p=>p.map(([a,b])=>[dp-b,a])),a0=2*(t*.75+3.15)+6,a1=W+ov,b0=-ov,b1=dp+ov,cw=a1-a0,ch=b1-b0,cx=(a0+a1)/2,cy=(b0+b1)/2,R=move(rrect(cw,ch),cx,cy);
 const cor=[-1,1].flatMap(i=>[-1,1].map(j=>[cx+i*(cw/2-15),cy+j*(ch/2-15)]));let frame=ringOf(R,3,8);for(const[x,y]of cor)frame=uni(frame,s.corner==='daire'?[circ(x,y,9)]:s.corner==='yildiz'?move(sc(star(8,.7),10.5),x,y):s.corner==='kare'?turn([rect(-8,-8,16,16)],Math.PI/4).map(p=>p.map(q=>[q[0]+x,q[1]+y])):move(mot('papatya',19),x,y).slice(0,0).concat([circ(x,y,9.5,8)]));
 frame=inter(frame,off(R,-3));frame=diff(frame,cor.map(([x,y])=>circ(x,y,2.6,40)));
 const bw=cw*.74,bh=ch*.15,by=b0+ch*.215,ban=move(diff(fit(s.banner==='kurdele'?G.BASIC.kurdele[1]():s.banner==='oval'?[ell(0,0,1,.5)]:rrect(bw,bh),bw,bh*(s.banner==='kurdele'?1.25:1)),[]),cx,by);
 const mr=Math.min(cw*.33,ch*.245)*(s.med==='kalkan'?.88:1),my=b0+ch*(s.med==='kalkan'?.63:.61),M=move(fit(s.med==='daire'?[circ(0,0,1)]:G.SHAPES[s.med][1](100,s.med==='kalkan'?116:100),2*mr,2*mr*(s.med==='kalkan'?1.16:1)),cx,my),mk=mot(s.motif,mr*1.12);
 const k2=(n,ps,eng,col,lv)=>b.parts.push(P(n,map(ps),[0,H+t+t*lv,0],[1,0,0],[0,0,1],{g:'lid',col,eng:map(eng),ex:[0,1.1+.5*lv,0]}));
 lid.eng=map(uni(diff(inter(uni(Array.from({length:22},(_,i)=>{const w=i*TAU/22,p=pol(mr*1.2*(s.med==='kalkan'?1.12:1),w),e=pol(mr*1.43*(s.med==='kalkan'?1.1:1),w+.12);return lens([cx+p[0],my+p[1]],[cx+e[0],my+e[1]],.26)})),off(R,-10)),off(uni(ban,M),2)),ringOf(R,10,10.6)));
 k2('Kapak çerçevesi',frame,[],'c2',1);k2('Başlık şeridi',ban,inter(move(txt(F,s.font,s.name,bw*(s.banner==='kurdele'?.56:.8),bh*.56,.15),cx,by-(s.banner==='kurdele'?bh*.1:0)),off(ban,-1)),'c2',1);
 k2('Madalyon',M,ringOf(M,2.5,3.3),'c2',1);k2('Süs',move(mk,cx,my),[],'c3',2);
 b.steps=['Arka kapağı masaya koyup kitap sırtını ve alt kenarı yapıştırın.','Ön kapağın kulağını deliğe geçirin, üst kenarı takarak kapağı araya alın. Kapak yapıştırılmaz.','Sayfa kenarını kapatın ve kurumasını bekleyin.','Çerçeve, başlık şeridi ve madalyonu ön kapağa, süsü de madalyonun üstüne yapıştırın.'];return b};
// --- Kitap arası dekor: önü açık kutu, içine tırnaklı sahne katmanları ---
const SC={
 orman:{ad:'Sihirli orman',arc:'agac',back:'ay',s:[['cam',.62,.2],['cam',.5,.82],['mantar',.2,.5],['tavsan',.24,.74],['mantar',.16,.2]],asili:['yildiz','kelebek']},
 sokak:{ad:'Taş sokak',arc:'kemer',back:'pencere',tas:1,s:[['ev',.46,.24],['ev',.38,.78],['kedi',.2,.3],['kaktus',.2,.8]],asili:['fener','kus']},
 kutuphane:{ad:'Gizli kütüphane',arc:'kemer',back:'raf',merdiven:1,tas:0,s:[['kitap',.26,.72],['kedi',.24,.24],['mum',.24,.8]],asili:['fener','anahtar']},
 uzay:{ad:'Uzay yolu',arc:'daire',back:'gezegen',s:[['roket',.5,.3],['roket',.34,.76],['yildiz',.18,.55]],asili:['yildiz','ay','yildiz']},
 kis:{ad:'Kış köyü',arc:'kemer',back:'ay',s:[['ev',.42,.28],['cam',.5,.78],['kardanadam',.3,.26],['penguen',.2,.78]],asili:['kar','can','kar']},
 istanbul:{ad:'İstanbul akşamı',arc:'sivri',back:'hilal',s:[['cami',.72,.5],['gemi',.34,.3],['gemi',.26,.76],['kedi',.2,.5]],asili:['kus','fener']},
 deniz:{ad:'Deniz altı',arc:'daire',back:'baloncuk',s:[['capa',.44,.28],['balik',.34,.72],['balik',.26,.3],['yaprak',.34,.8]],asili:['balik','balik']},
 kedi:{ad:'Kedi mahallesi',arc:'kemer',back:'ay',tas:1,merdiven:1,s:[['kedi',.34,.3],['kedi',.24,.76],['pati',.14,.5]],asili:['balik','fener']},
 bahce:{ad:'Gizli bahçe',arc:'sivri',back:'gunes',s:[['lale',.44,.24],['papatya',.36,.76],['lale',.34,.8],['mantar',.18,.3]],asili:['kelebek','kus','kelebek']},
 sato:{ad:'Masal şatosu',arc:'sivri',back:'yildizlar',kule:1,tas:1,s:[['tac',.2,.3],['cam',.4,.8],['tavsan',.24,.3]],asili:['yildiz','balon']}};
D.dekor=(s,F)=>{const{W,H:hh,D:dp,t}=s,Q=SC[s.scene],b=body({W,D:hh,H:dp,t}),[bk,tp,l,r,bt]=b.parts,w=W-2*t,h=hh-2*t,N=4,rn=rng(11);bk.n='Arka panel';tp.n='Üst panel';bt.n='Alt panel';l.n='Sol yan';r.n='Sağ yan';
 bk.cut=diff(bk.cut,[circ(W/2,hh-t-9,4,40)]);
 const ys=Array.from({length:N},(_,i)=>t+16+(dp-t-16-t-5)*i/(N-1)),ty=[h*.18,h*.72],tl=14; // katman alt yüzleri, tırnak yerleri
 const slot=(p,f)=>p.cut=diff(p.cut,ys.flatMap(y=>ty.map(q=>f(y,t+q))));
 slot(l,(y,z)=>rect(z,dp-y-t,tl,t));slot(r,(y,z)=>rect(hh-z-tl,dp-y-t,tl,t));
 const holeOf=(k)=>{const g=[.0,.72,.8,.86][k],a=w*g,m=h*[0,.7,.78,.83][k],y=h-6-m/2;let q;if(Q.arc==='daire')q=[ell(0,0,a/2,m/2)];else if(Q.arc==='sivri')q=uni([rect(-a/2,-m/2+a*.62,a,m-a*.62)],inter([circ(-a*.25,-m/2+a*.66,a*.75)],inter([circ(a*.25,-m/2+a*.66,a*.75)],[rect(-a,-m/2-a,2*a,a*1.7)])));else if(Q.arc==='agac'){const n=90,z=rng(k+3),f=Array.from({length:5},()=>z()*TAU);q=[Array.from({length:n},(_,i)=>{const e=i*TAU/n,u=1-.05*Math.sin(3*e+f[0])-.045*Math.sin(5*e+f[1])-.03*Math.sin(9*e+f[2]);return[Math.sign(Math.cos(e))*Math.abs(Math.cos(e))**.8*a/2*u,Math.sign(Math.sin(e))*Math.abs(Math.sin(e))**.8*m/2*u]})]}else q=uni([circ(0,-m/2+a/2,a/2)],[rect(-a/2,-m/2+a/2,a,m-a/2)]);return move(q,w/2,y)};
 const bottom=h-6,put=(ps,x)=>{const c=box(ps);return move(ps,x-c.x-c.w/2,bottom+1-c.y-c.h)};
 const lay=[];for(let k=0;k<N;k++){let p=[rect(0,0,w,h)],e=[];
  if(k===0){let q=[];const c=w/2,y=h*.34;if(Q.back==='ay')q=move(mot('ay',w*.44),c,y);if(Q.back==='hilal')q=move(outers(mot('hilal',w*.5)),c,h*.28);if(Q.back==='gunes')q=move(mot('gunes',w*.62),c,y);
   if(Q.back==='pencere')q=[0,1,2].flatMap(i=>[-1,1].flatMap(j=>move(uni([rect(-w*.1,-w*.04,w*.2,w*.2)],[circ(0,-w*.04,w*.1)]),c+j*w*.2,h*(.18+i*.2))));
   if(Q.back==='raf'){for(let i=0;i<4;i++){let x=w*.12;const z=rng(i+2);while(x<w*.84){const bw=3.5+z()*3,bh=h*(.08+z()*.045);q.push(rect(x,h*(.2+i*.165)-bh,bw,bh));x+=bw+2}}}
   if(Q.back==='gezegen')q=[...move(diff([circ(0,0,w*.24)],[rect(-w,-1.2,2*w,2.4)]),c,h*.3),...[[.2,.12],[.8,.16],[.16,.5],[.84,.48],[.5,.55],[.3,.66],[.74,.68]].map(([x,z])=>move(sc(star(5,.45),3.4),w*x,h*z)[0])];
   if(Q.back==='baloncuk'){const z=rng(9);q=[];for(let i=0;i<26&&q.length<14;i++){const o=circ(w*(.14+.72*z()),h*(.1+.6*z()),2+z()*5,40);if(!inter(off([o],2.2),q).length)q.push(o)}}
   if(Q.back==='yildizlar'){q=[...move(mot('ay',w*.3),w*.64,h*.22)];for(const[x,z]of[[.25,.14],[.3,.34],[.8,.42],[.5,.46],[.2,.52],[.72,.6],[.4,.62]])q.push(...move(sc(star(5,.45),4),w*x,h*z))}
   p=diff(p,q)}
  else{const o=holeOf(k);p=diff(p,o);let add=[];
   const ss=Q.s.filter((_,i)=>[1,2,3][i%3]===k);
   for(const[m,z,x]of ss){let f=mot(m,w*z*1.02,h*z*.5);if(m==='ev')f=outers(f);f=off(f,.25);add.push(...put(uni(f,[rect(box(f).x+box(f).w*.3,box(f).y+box(f).h*.6,box(f).w*.4,box(f).h*.4+1.5)]),w*x))}
   if(Q.merdiven&&k<3)add.push(...Array.from({length:7},(_,i)=>rect(k===1?w*.12+i*w*.09:w*.2+i*w*.1,bottom-(k===1?(7-i)*h*.045:(7-i)*h*.022),w*.105,h)));
   if(Q.kule&&k===1)for(const[x,z]of[[.24,.4],[.5,.55],[.76,.44]]){const a=w*.19,y=bottom-h*z*.78;add.push(...diff(uni([rect(w*x-a/2,y,a,h)],[orient([[w*x-a*.7,y],[w*x+a*.7,y],[w*x,y-h*.13]])]),uni([rect(w*x-2,y+7,4,7)],[circ(w*x,y+7,2,30)])))}
   if(Q.scene==='')add=[];
   const as=(Q.asili||[]).filter((_,i)=>i%3===k-1);const hb=box(o);for(const m of as){const z=w*(.2+.03*k),f=off(outers(mot(m,z)),.2),c=box(f),x=w*(k===1?.36:k===2?.66:.3),y=hb.y+h*(.13+.03*k);add.push(...move(f,x,y),rect(x-.9,0,1.8,y+c.y+c.h*.45))}
   p=uni(p,inter(uni(add),[rect(0,0,w,h)]));
   // yere veya kenara bağlı olmayan kırıntılar atılır
   const os=outers(p).sort((a,c)=>Math.abs(G.sArea(c))-Math.abs(G.sArea(a)));if(os.length>1)p=diff(p,off(os.slice(1),.02));
   if(Q.tas||k===3){const z=[],bh=8;for(let j=0;j*bh<h;j++){z.push(rect(0,j*bh,w,.4));for(let i=0;i<w/14+1;i++)z.push(rect(i*14+(j&1?7:0),j*bh,.4,bh))}if(Q.tas)e=inter(uni(z),off(p,-1.2))}
  }
  p=uni(p,ty.flatMap(q=>[rect(-t,q,t+.01,tl),rect(w-.01,q,t+.01,tl)]));
  if(k===3){const nm=move(txt(F,s.font,s.name,w*.72,h*.055,.12),w/2,h*.052);const cl=rrect(w*.86,h*.082),pl=move(cl,w/2,h*.052);e=uni(diff(e,off(pl,.5)),uni(ringOf(pl,0,.6),nm))}
  lay.push(P(k===0?'Işık katmanı':k===3?'Ön çerçeve':`Sahne ${k}`,p,[t,ys[k]+t,t],[1,0,0],[0,0,1],{eng:e,col:k===0?'c3':k===3?'c1':'c2',ex:[0,.25+k*.42,0]}))}
 b.parts.push(...lay);
 // yan yüzler dış tarafta kitap sırtı gibi
 for(const p of[l,r]){const c=ringOf([rect(t,0,hh-2*t,dp-t)],5,5.7),q0=t+h*.45+tl/2,qx=p===l?q0:hh-q0,z=move(rrect(h*.36,dp*.28),qx,dp*.46);p.eng=diff(inter(uni(c,uni(ringOf(z,0,.7),move(txt(F,s.font,s.name,h*.29,dp*.13,.12),qx,dp*.46))),off(p.cut,-1)),off([...ys.flatMap(y=>ty.map(q=>p===l?rect(t+q,dp-y-t,tl,t):rect(hh-t-q-tl,dp-y-t,tl,t)))],1.5))}
 b.steps=['Arka paneli masaya koyup alt ve üst paneli yapıştırın. Kablo deliği altta kalsın.','Sol yanı takın.','Pilli sıcak beyaz LED zinciri arka boşluğa yerleştirip kabloyu delikten çıkarın.','Katmanları sırayla sol yandaki yuvalara takın: ışık katmanı, sahne 1, sahne 2, ön çerçeve.','Tırnakları hizalayıp sağ yanı kapatın. Kurumadan önce ışığı deneyin.'];b.nook=1;return b};
// --- Katmanlı isim: zemin + kâğıt oyması desen + çerçeve ---
const gul=(x,y,r,a)=>{const O=k=>Array.from({length:70},(_,i)=>{const w=i*TAU/70;return pol(r*k*(1+.09*Math.cos(5*w+k*9)),w+a)}),lw=1.25,fill=[O(1)];let l=[];[1,.7,.42].forEach((k,j)=>{l.push(...diff(off([O(k)],j?lw/2:0),off([O(k)],-lw*(j?.6:1.1))));if(j<2)for(let i=0;i<5;i++){const w=a+(i+.5+(j*.5))*TAU/5+(j?.3:0);l.push(line(pol(r*k*.94,w),pol(r*[.68,.4][j],w+.35),lw))}});l.push(circ(...pol(r*.05,a),r*.16,24),line([0,0],pol(r*.42,a+1),lw));return{fill:move(fill,x,y),ln:move(uni(l),x,y)}};
const yap=(x,y,r,a)=>{const f=lens([0,0],pol(r,a),.2);return{fill:move([f],x,y),ln:move(uni(diff([f],off([f],-1.25)),[line([0,0],pol(r*.95,a),1.2),...[.35,.6].flatMap(k=>[-1,1].map(e=>line(pol(r*k,a),[pol(r*(k+.16),a)[0]+Math.cos(a+e*1.57)*r*.16,pol(r*(k+.16),a)[1]+Math.sin(a+e*1.57)*r*.16],1.1)))]),x,y)}};
const cic=(x,y,r,a,n=8)=>{let l=[],f=[];for(let i=0;i<n;i++){const w=a+i*TAU/n,q=lens(pol(r*.2,w),pol(r,w),.27);f.push(off([q],.3));l.push(...diff([q],off([q],-1.25)))}l=uni(l,[circ(0,0,r*.25,30)]);return{fill:move(uni(f.flat(),[circ(0,0,r*.4,30)]),x,y),ln:move(l,x,y)}};
const mt=k=>(x,y,r,a)=>{const m=turn(mot(k,2*r),(a%.7)-.35);return{fill:move(off(outers(m),1.2),x,y),ln:move(off(m,.2),x,y)}};
const halk=(x,y,r)=>({fill:[circ(x,y,r,50)],ln:uni([...diff([circ(x,y,r,50)],[circ(x,y,r-1.4,50)]),...Array.from({length:8},(_,i)=>i*TAU/8).flatMap(w=>{const q=lens(pol(r*.14,w),pol(r-.7,w),.2);return move(diff([q],off([q],-1.2)),x,y)}),circ(x,y,r*.2,24)])});
const kopuk=(x,y,r)=>({fill:[circ(x,y,r,50)],ln:diff([circ(x,y,r,50)],[circ(x+r*.12,y+r*.12,r*.72,50)])});
const FL={gul:[gul,yap,gul,yap],papatya:[cic,yap,cic],kelebek:[mt('kelebek'),yap,cic],yaprak:[yap,yap,yap],deniz:[mt('balik'),kopuk,mt('capa')],yildiz:[mt('yildiz'),mt('ay'),kopuk],kalp:[mt('kalp'),gul,mt('kalp')],kis:[mt('kar'),mt('cam'),halk],orman:[mt('mantar'),yap,mt('tavsan'),yap],halka:[halk,halk,cic]};
D.isim=(s,F)=>{const{W,H,t}=s,nm=(s.name.trim()||'A').toLocaleUpperCase('tr');let L=G.raw({k:'yazi',font:s.font,text:nm},F);const b0=box(L),z=Math.min(W/b0.w,H/b0.h);L=fit(L,b0.w*z,b0.h*z);L=off(L,.6);const m=4;let back=off(L,m);
 for(let g=1;g<30&&outers(back).length>1;g+=1.5)back=uni(back,off(off(L,m+g),-g));
 const frame=diff(back,L),B=box(L),r0=Math.min(17,B.h*.15),rn=rng(3+s.pat.length),K=FL[s.pat],pts=[];
 for(let n=0;n<1400&&pts.length<150;n++){const x=B.x+rn()*B.w,y=B.y+rn()*B.h,r=r0*(.62+.5*rn()),e=pts.length?Math.min(...pts.map(p=>Math.hypot(p[0]-x,p[1]-y)/(p[2]+r))):9;if(e>.7)pts.push([x,y,r,rn()*TAU])}
 const fs=pts.map(([x,y,r,a],i)=>K[i%K.length](x,y,f_(K[i%K.length],r),a)),bb=fs.map(f=>box(f.fill)); // sonradan konan öndedir, arkadakini örter
 const c=uni(fs.flatMap((f,i)=>{const a=bb[i],o=fs.filter((_,j)=>{const b=bb[j];return j>i&&a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h}).flatMap(q=>q.fill);return o.length?diff(f.ln,uni(o)):f.ln}));
 const rim=diff(back,off(L,-1.6));let mid=uni(inter(c,L),rim);const im=off(L,-1);
 for(const o of outers(mid))if(!inter([o],rim).length)mid=diff(mid,off([o],.05));mid=off(off(mid,.35),-.35);
 const f=(n,ps,col,i)=>P(n,ps,[0,0,t*i],[1,0,0],[0,-1,0],{col,ex:[0,0,i*.9]});
 return{parts:[f('Zemin',back,'c1',1),f('Oyma desen',mid,'c2',2),f('Harf çerçevesi',frame,'c3',3)],flat:1,steps:['Zemin levhasını düz bir yere koyun.','Oyma desen için 1,5–2 mm ince malzeme kullanabilirsiniz, bu parçada geçme olmadığı için ölçü bozulmaz. Arkasına ince bir kat yapıştırıcı sürüp zemine hizalayın. Desen narindir, bastırmadan yerleştirin.','Harf çerçevesini en üste yapıştırın. Harf içindeki küçük boşlukların çerçeveleri ayrı parçadır.','Üstüne ağırlık koyup kurutun.']}};
const f_=(k,r)=>k===yap?r*1.9:r;
const BASE={kind:'kutu',name:'Defne',W:130,D:130,H:40,t:3,kerf:0,font:'pacifico',c1:'hus',c2:'ceviz',c3:'hus',pat:'mandala',win:'daire',motif:'kalp',med:'daire',corner:'daire',banner:'duz',scene:'orman'};
const LIM={kutu:{W:[80,300],D:[80,300],H:[25,150]},kitap:{W:[100,260],D:[140,340],H:[25,90]},dekor:{W:[60,160],D:[90,260],H:[160,340]},isim:{W:[80,900],D:[0,0],H:[50,300]}};
const KIND={kutu:['Desenli kapaklı kutu',{W:130,D:130,H:40}],kitap:['Kitap kutu',{W:150,D:200,H:48}],dekor:['Kitap arası dekor',{W:85,D:170,H:235}],isim:['Katmanlı isim',{W:360,D:0,H:120,font:'bebas'}]};
function clean(o){const s={...BASE,...(KIND[o?.kind]?KIND[o.kind][1]:KIND.kutu[1])};for(const k in BASE){const v=o?.[k];if(v==null)continue;if(typeof BASE[k]==='number'){if(v!==''&&Number.isFinite(+v))s[k]=+v}else s[k]=String(v).slice(0,30)}
 if(!KIND[s.kind])s.kind='kutu';for(const k of['W','D','H'])s[k]=Math.min(LIM[s.kind][k][1],Math.max(LIM[s.kind][k][0],s[k]));s.t=Math.min(6,Math.max(2,s.t));s.kerf=Math.min(.5,Math.max(0,s.kerf));
 for(const[k,L,d]of[['pat',s.kind==='isim'?FL:PAT,s.kind==='isim'?'gul':'mandala'],['win',WIN,'daire'],['scene',SC,'orman'],['motif',G.MOTIFS,'kalp']])if(!Object.hasOwn(L,s[k])||k==='motif'&&s[k]==='yok')s[k]=d;if(s.med!=='daire'&&!['kalkan','cicek','selcuk','altigen','sekizgen'].includes(s.med))s.med='daire';return s}
function build(o,F){const s=clean(o),k=D[s.kind](s,F),warn=[];k.s=s;for(const p of k.parts){p.w=box(p.cut);p.t=s.t;p.pieces=outers(p.cut).length}
 const miss=[...new Set([...s.name].filter(c=>c.trim()&&F[s.font].charToGlyphIndex(c)===0))];if(miss.length)warn.push('Bu yazı tipinde olmayan harf: '+miss.join(' '));
 if(s.kind==='isim'&&k.parts[0].pieces>1)warn.push('Harfler birbirine bağlanmadı, zemin birkaç parça çıkıyor.');k.warn=warn;return k}
// Kesilecek parçalar: ayrı adalar ayrı parça olur, her biri 0,0'dan başlar
function cuts(k){const out=[];k.parts.forEach((p,i)=>{const os=outers(p.cut),z=k.s.kerf/2;os.forEach((o,j)=>{const own=os.length>1?inter(p.cut,off([o],.01)):p.cut,c=off(own,z),b=box(c),m=q=>q.map(r=>r.map(([x,y])=>[x-b.x,y-b.y]));out.push({cut:m(c),eng:m(os.length>1?inter(p.eng,[o]):p.eng),score:[],w:b.w,h:b.h,col:k.s[p.col],no:i+1,n:p.n})})});return out}
// --- Bakış ve küçük resim ---
const mul=(a,b)=>a.map((_,i)=>[0,1,2].map(j=>a[i][0]*b[0][j]+a[i][1]*b[1][j]+a[i][2]*b[2][j])),ap=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const POSE={kutu:[[1,0,0],[0,1,0],[0,0,1]],isim:[[1,0,0],[0,1,0],[0,0,1]],dekor:[[1,0,0],[0,0,-1],[0,1,0]],kitap:[[0,0,1],[1,0,0],[0,1,0]]};
const LOOK={kutu:[1.02,-.34],kitap:[.12,.5],dekor:[.08,.27],isim:[.12,-.2]};
const view=(kind,p,y)=>{const c=Math.cos,s=Math.sin;return mul(mul([[1,0,0],[0,c(p),-s(p)],[0,s(p),c(p)]],[[c(y),0,s(y)],[0,1,0],[-s(y),0,c(y)]]),POSE[kind])};
const mix=(h,k,to=0)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k+to*(1-k)).toString(16).padStart(2,'0')).join('');
const norm=p=>{const a=p.v,b=p.u;return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};
// Parçanın yüz, kenar ve kazıma rengi
const paint=(k,p,COL,i)=>{const c=COL[k.s[p.col]]||COL.hus;if(k.nook&&i===0)return['#ffd27a','#c08a35','#a8752a'];const dark=['ceviz','siyah','lacivert','kirmizi'].includes(k.s[p.col]);return[c[1],c[2],dark?(k.s[p.col]==='ceviz'?'#2e170b':'#e9e2da'):'#6b3f1d']};
function pic(o,F,COL){const k=build(o,F),kind=k.s.kind,[pp,yy]=LOOK[kind],m=view(kind,kind==='isim'?0:pp,kind==='isim'?0:yy),t=k.s.t,d=G.d,L=k.parts.map((p,i)=>({p,i,n:ap(m,norm(p))})),front=L.filter(q=>q.n[2]>.02),back=L.filter(q=>q.n[2]<=.02);let O=[...back,...front];if(k.nook)O=[L[0],...back.filter(q=>q.i<5),...L.slice(5),...front.filter(q=>q.i>0&&q.i<5)];
 let a=1e9,b=1e9,c=-1e9,e=-1e9,h='';for(const{p,i,n}of O){const f=q=>{const w=ap(m,p.o.map((v,j)=>v+p.u[j]*q[0]+p.v[j]*q[1]));return[w[0],-w[1]]},o=f([0,0]),u=f([1,0]),v=f([0,1]),w=p.w;for(const q of[[w.x,w.y],[w.x+w.w,w.y],[w.x,w.y+w.h],[w.x+w.w,w.y+w.h]]){const r=f(q);a=Math.min(a,r[0]);b=Math.min(b,r[1]);c=Math.max(c,r[0]);e=Math.max(e,r[1])}
  const C=paint(k,p,COL,i),D=d(p.cut),M=(s)=>`matrix(${[u[0]-o[0],u[1]-o[1],v[0]-o[0],v[1]-o[1],o[0]-n[0]*s,o[1]+n[1]*s].map(z=>z.toFixed(3)).join(' ')})`,sh=k.nook&&i>4?.7+.3*(i-5)/3:kind==='kutu'&&i===0?.55:1-.16*(1-Math.max(0,n[2]));
  h+=k.nook&&i>4||k.flat||p.g&&i>5?`<path transform="translate(1.4 2.2) ${M(0)}" d="${D}" fill="#2b1005" fill-opacity=".35"/>`:'';
  for(const s of n[2]>.02?[t,t*.66,t*.33]:[t])h+=`<path transform="${M(s)}" d="${D}" fill="${C[1]}" fill-rule="evenodd"/>`;
  h+=`<path transform="${M(0)}" d="${D}" fill="${mix(C[0],sh)}" fill-rule="evenodd"/>`+(p.eng.length&&n[2]>.02?`<path transform="${M(0)}" d="${d(p.eng)}" fill="${C[2]}" fill-rule="evenodd"/>`:'')}
 const g=Math.max(c-a,e-b)*.05;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a-g} ${b-g} ${c-a+2*g} ${e-b+2*g}">${h}</svg>`}
return{view,LOOK,norm,paint,mix,pic,build,clean,cuts,KIND,LIM,PAT,WIN,SC,FL,BASE,cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}})();
const KITS=[["3 boyutlu","Desenli kapaklı kutu",[["Hayat çiçeği",{"d3":{"kind":"kutu","pat":"cicek","win":"daire","c1":"hus"}}],["Mandala",{"d3":{"kind":"kutu","pat":"mandala","win":"daire","c1":"ceviz"}}],["Gül pencere",{"d3":{"kind":"kutu","pat":"gul","win":"daire","c1":"hus"}}],["Baklava dilimi",{"d3":{"kind":"kutu","pat":"baklava","win":"kare","c1":"adacayi"}}],["Petek",{"d3":{"kind":"kutu","pat":"petek","win":"kare","c1":"hardal"}}],["Selçuklu yıldızı",{"d3":{"kind":"kutu","pat":"selcuk","win":"kare","c1":"ceviz"}}],["Balık pulu",{"d3":{"kind":"kutu","pat":"pul","win":"kare","c1":"mavi"}}],["Çizgili kalp",{"d3":{"kind":"kutu","pat":"cizgi","win":"kalp","c1":"hus"}}],["Yapraklı kalp",{"d3":{"kind":"kutu","pat":"yaprak","win":"kalp","c1":"adacayi"}}],["Kalp içinde kalpler",{"d3":{"kind":"kutu","pat":"kalpler","win":"kalp","c1":"pembe"}}],["Papatyalı kalp",{"d3":{"kind":"kutu","pat":"papatya","win":"kalp","c1":"beyaz"}}],["Dalgalı oval",{"d3":{"kind":"kutu","pat":"dalga","win":"oval","c1":"mavi"}}],["Üçgen mozaik",{"d3":{"kind":"kutu","pat":"ucgen","win":"altigen","c1":"hus"}}],["Güneş ışını",{"d3":{"kind":"kutu","pat":"gunes","win":"daire","c1":"hardal"}}],["Kırık cam",{"d3":{"kind":"kutu","pat":"cam","win":"kare","c1":"hus"}}],["Kar tanesi",{"d3":{"kind":"kutu","pat":"kar","win":"daire","c1":"beyaz"}}],["Yıldızlı yıldız",{"d3":{"kind":"kutu","pat":"yildizlar","win":"yildiz","c1":"lacivert"}}],["Damlalı kelebek",{"d3":{"kind":"kutu","pat":"damla","win":"kelebek","c1":"pembe"}}],["Halkalı çiçek",{"d3":{"kind":"kutu","pat":"halkalar","win":"cicek","c1":"ceviz"}}],["Girdap",{"d3":{"kind":"kutu","pat":"girdap","win":"cicek","c1":"hus"}}]]],["3 boyutlu","Kitap kutu",[["Büyü kitabı",{"d3":{"kind":"kitap","motif":"ay","med":"selcuk","corner":"yildiz","banner":"kurdele","c1":"lacivert","c2":"altin","c3":"beyaz","font":"cinzel","name":"Büyü Kitabı"}}],["Aşk hikâyemiz",{"d3":{"kind":"kitap","motif":"kalp","med":"kalkan","corner":"daire","banner":"kurdele","c1":"ceviz","c2":"hus","c3":"kirmizi","font":"courgette","name":"Aşkımız"}}],["Denizci günlüğü",{"d3":{"kind":"kitap","motif":"capa","med":"daire","corner":"daire","banner":"duz","c1":"lacivert","c2":"hus","c3":"altin","font":"playfair","name":"Denizci Günlüğü"}}],["Gezi günlüğü",{"d3":{"kind":"kitap","motif":"dag","med":"altigen","corner":"kare","banner":"duz","c1":"adacayi","c2":"hus","c3":"ceviz","font":"bebas","name":"Gezi Günlüğü"}}],["Masal kitabı",{"d3":{"kind":"kitap","motif":"tac","med":"kalkan","corner":"yildiz","banner":"kurdele","c1":"kirmizi","c2":"altin","c3":"beyaz","font":"lobster","name":"Masal Kitabı"}}],["Tarif defteri",{"d3":{"kind":"kitap","motif":"mantar","med":"cicek","corner":"daire","banner":"oval","c1":"hus","c2":"ceviz","c3":"hus","font":"lobster","name":"Tarif Defteri"}}],["Bahçe günlüğü",{"d3":{"kind":"kitap","motif":"papatya","med":"cicek","corner":"cicek","banner":"oval","c1":"adacayi","c2":"beyaz","c3":"hardal","font":"courgette","name":"Bahçem"}}],["Yıldız haritası",{"d3":{"kind":"kitap","motif":"yildiz","med":"sekizgen","corner":"yildiz","banner":"duz","c1":"siyah","c2":"altin","c3":"siyah","font":"cinzel","name":"Yıldız Haritası"}}],["Aile albümü",{"d3":{"kind":"kitap","motif":"ev","med":"kalkan","corner":"kare","banner":"duz","c1":"ceviz","c2":"hus","c3":"ceviz","font":"playfair","name":"Aile Albümü"}}],["Bebek anı kutusu",{"d3":{"kind":"kitap","motif":"ayi","med":"daire","corner":"daire","banner":"kurdele","c1":"pembe","c2":"beyaz","c3":"ceviz","font":"baloo","name":"Anılarım"}}]]],["3 boyutlu","Kitap arası dekor",[["Sihirli orman",{"d3":{"kind":"dekor","scene":"orman","c1":"ceviz","c2":"hus","c3":"adacayi","font":"cinzel","name":"Sihirli Orman"}}],["Taş Sokak",{"d3":{"kind":"dekor","scene":"sokak","c1":"hus","c2":"hus","c3":"ceviz","font":"cinzel","name":"Taş Sokak"}}],["Gizli Kütüphane",{"d3":{"kind":"dekor","scene":"kutuphane","c1":"ceviz","c2":"hus","c3":"ceviz","font":"cinzel","name":"Gizli Kütüphane"}}],["Uzay Yolu",{"d3":{"kind":"dekor","scene":"uzay","c1":"lacivert","c2":"beyaz","c3":"lacivert","font":"cinzel","name":"Uzay Yolu"}}],["Kış Köyü",{"d3":{"kind":"dekor","scene":"kis","c1":"beyaz","c2":"beyaz","c3":"mavi","font":"cinzel","name":"Kış Köyü"}}],["İstanbul",{"d3":{"kind":"dekor","scene":"istanbul","c1":"ceviz","c2":"hus","c3":"lacivert","font":"cinzel","name":"İstanbul"}}],["Deniz Altı",{"d3":{"kind":"dekor","scene":"deniz","c1":"mavi","c2":"beyaz","c3":"lacivert","font":"cinzel","name":"Deniz Altı"}}],["Kedi sokağı",{"d3":{"kind":"dekor","scene":"kedi","c1":"hus","c2":"ceviz","c3":"siyah","font":"cinzel","name":"Kedi Sokağı"}}],["Gizli Bahçe",{"d3":{"kind":"dekor","scene":"bahce","c1":"adacayi","c2":"beyaz","c3":"hardal","font":"cinzel","name":"Gizli Bahçe"}}],["Masal Şatosu",{"d3":{"kind":"dekor","scene":"sato","c1":"ceviz","c2":"hus","c3":"lacivert","font":"cinzel","name":"Masal Şatosu"}}]]],["3 boyutlu","Katmanlı isim",[["Güllü",{"d3":{"kind":"isim","pat":"gul","c1":"mavi","c2":"beyaz","c3":"altin"}}],["Papatyalı",{"d3":{"kind":"isim","pat":"papatya","c1":"hardal","c2":"beyaz","c3":"hus"}}],["Kelebekli",{"d3":{"kind":"isim","pat":"kelebek","c1":"pembe","c2":"beyaz","c3":"ceviz"}}],["Yapraklı",{"d3":{"kind":"isim","pat":"yaprak","c1":"adacayi","c2":"hus","c3":"ceviz"}}],["Denizli",{"d3":{"kind":"isim","pat":"deniz","c1":"lacivert","c2":"mavi","c3":"beyaz"}}],["Yıldızlı",{"d3":{"kind":"isim","pat":"yildiz","c1":"lacivert","c2":"altin","c3":"beyaz"}}],["Kalpli",{"d3":{"kind":"isim","pat":"kalp","c1":"kirmizi","c2":"pembe","c3":"beyaz"}}],["Kışlı",{"d3":{"kind":"isim","pat":"kis","c1":"mavi","c2":"beyaz","c3":"lacivert"}}],["Ormanlı",{"d3":{"kind":"isim","pat":"orman","c1":"ceviz","c2":"hus","c3":"ceviz"}}],["Halkalı",{"d3":{"kind":"isim","pat":"halka","c1":"siyah","c2":"hus","c3":"altin"}}]]]];
