// Geometri: tüm ölçüler mm, plaka merkezi (0,0), y aşağı doğru. Çokgen = [[x,y],...]
const Geo=(()=>{
const K=1000,C=ClipperLib,NZ=C.PolyFillType.pftNonZero;
const to=ps=>ps.map(p=>p.map(([x,y])=>({X:Math.round(x*K),Y:Math.round(y*K)})));
const from=ps=>ps.map(p=>p.map(q=>[q.X/K,q.Y/K]));
const op=(a,b,t)=>{const c=new C.Clipper(),o=new C.Paths();if(a.length)c.AddPaths(to(a),C.PolyType.ptSubject,true);if(b.length)c.AddPaths(to(b),C.PolyType.ptClip,true);c.Execute(t,o,NZ,NZ);return from(C.Clipper.CleanPolygons(o,5)).filter(p=>p.length>2)};
// Birbirini ters yönde çizen parçalar da birleşsin diye b önce kendi içinde düzenlenir
const uni=(a,b=[])=>op(a,b,C.ClipType.ctUnion),diff=(a,b)=>op(a,b,C.ClipType.ctDifference);
const off=(a,d)=>{if(!a.length||Math.abs(d)<1e-6)return a;const c=new C.ClipperOffset(2,20),o=new C.Paths();c.AddPaths(to(a),C.JoinType.jtRound,C.EndType.etClosedPolygon);c.Execute(o,d*K);return from(C.Clipper.CleanPolygons(o,5)).filter(p=>p.length>2)};
const sArea=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2};
const area=ps=>Math.abs(ps.reduce((s,p)=>s+sArea(p),0));
const outers=ps=>ps.filter(p=>sArea(p)>0);
const orient=p=>sArea(p)<0?[...p].reverse():p;
const box=ps=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ps)for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return{x:a,y:b,w:c-a,h:d-b}};
const move=(ps,x,y)=>ps.map(p=>p.map(q=>[q[0]+x,q[1]+y]));
const fit=(ps,w,h)=>{const b=box(ps);return ps.map(p=>p.map(([x,y])=>[(x-b.x-b.w/2)*w/b.w,(y-b.y-b.h/2)*h/b.h]))};
const circ=(x,y,r,n=120)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]);
const len=ps=>ps.reduce((s,p)=>s+p.reduce((t,q,i)=>{const r=p[(i+1)%p.length];return t+Math.hypot(q[0]-r[0],q[1]-r[1])},0),0);
const heart=()=>[Array.from({length:160},(_,i)=>{const t=i*Math.PI/80;return[16*Math.sin(t)**3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]})];
const star=(n,r)=>[Array.from({length:2*n},(_,i)=>{const a=i*Math.PI/n-Math.PI/2,q=i%2?r:1;return[q*Math.cos(a),q*Math.sin(a)]})];
const cloud=()=>uni([circ(-5,1,4),circ(5,1.4,3.6),circ(-1.5,-2,5),circ(3,-.8,4),[[-5,0],[5,0],[5,5],[-5,5]]].map(orient));
const selcuk=()=>star(8,Math.SQRT1_2/Math.cos(Math.PI/8));
const flower=()=>uni([circ(0,0,10),...Array.from({length:16},(_,i)=>circ(10*Math.cos(i*Math.PI/8),10*Math.sin(i*Math.PI/8),2.1,60))]);
const rrect=(w,h)=>{const r=Math.min(w,h)*.1;return off([[[-w/2+r,-h/2+r],[w/2-r,-h/2+r],[w/2-r,h/2-r],[-w/2+r,h/2-r]]],r)};
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const ell=(x,y,a,b,r=0)=>circ(0,0,1,72).map(([p,q])=>[x+a*p*Math.cos(r)-b*q*Math.sin(r),y+a*p*Math.sin(r)+b*q*Math.cos(r)]);
const join=(...p)=>uni(p.map(orient)),rnd=(ps,r)=>off(off(ps,-r),r);
const poly=(n,a=0)=>[Array.from({length:n},(_,i)=>[Math.cos(a+i*2*Math.PI/n),Math.sin(a+i*2*Math.PI/n)])];
const nrm=ps=>{const b=box(ps),m=Math.max(b.w,b.h);return fit(ps,b.w/m,b.h/m)};
const F={ // hem plaka şekli hem süs olarak kullanılan figürler
 ev:()=>join([[0,-10],[10,-2],[8.2,-2],[8.2,10],[-8.2,10],[-8.2,-2],[-10,-2]]),
 kemik:()=>join(circ(-8,-3,3.7),circ(-8,3,3.7),circ(8,-3,3.7),circ(8,3,3.7),rect(-8,-4.4,16,8.8)),
 ayi:()=>join(ell(0,0,10.5,9.5),circ(-7.4,-7.2,4),circ(7.4,-7.2,4)),
 tavsan:()=>join(ell(0,4,10,8.6),ell(-4.4,-8.5,2.9,8,-.16),ell(4.4,-8.5,2.9,8,.16)),
 kedi:()=>rnd(join(ell(0,1,10.5,8.8),[[-10,-1],[-9.4,-11.5],[-2,-6.5]],[[10,-1],[9.4,-11.5],[2,-6.5]]),.5),
 balon:()=>join(ell(0,-1.5,8.6,10),[[0,7],[2,11],[-2,11]]),
 cam:()=>rnd(join([[0,-12],[5.5,-4],[-5.5,-4]],[[0,-8],[7.8,2],[-7.8,2]],[[0,-3],[10,9],[-10,9]],rect(-1.8,8,3.6,4)),.25),
 kelebek:()=>join(ell(-5.4,-3.6,6,4.6,.5),ell(5.4,-3.6,6,4.6,-.5),ell(-4.3,4.3,4.4,3.6,-.6),ell(4.3,4.3,4.4,3.6,.6),ell(0,0,1.3,7.5)),
 araba:()=>join(...rnd([rect(-11,-1,22,7)],1.5),...rnd([[[-7,0],[-4.5,-6],[4,-6],[7.5,0]]],.8),circ(-6,6,2.7),circ(6,6,2.7)),
 fincan:()=>uni([...rnd([[[-8,-7],[7,-7],[6,4],[3.5,7],[-4.5,7],[-7,4]]].map(orient),1.2),...diff([ell(7.5,-1,4,4)],[ell(7.5,-1,2.2,2.2)])]),
 elma:()=>join(ell(-3.4,1,6,7.8,.1),ell(3.4,1,6,7.8,-.1),line([0,-5],[.8,-9.5],1.2),ell(3.4,-8.6,2.8,1.4,-.4))};
const fig=k=>(w,h)=>fit(F[k](),w,h),ray=(n,r1,r2,w)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return line([r1*Math.cos(a),r1*Math.sin(a)],[r2*Math.cos(a),r2*Math.sin(a)],w)});
// Yalnızca ismin kendisi kesilir, plaka yoktur
const CUT=['yalniz','topper','ayakli'];
const SHAPES={daire:['Daire',(w)=>[circ(0,0,w/2,240)],1],oval:['Oval',(w,h)=>fit([circ(0,0,1,240)],w,h)],kutu:['Dikdörtgen',rrect],kalp:['Kalp',(w,h)=>fit(heart(),w,h)],bulut:['Bulut',(w,h)=>fit(cloud(),w,h)],cicek:['Çiçek kenarlı',w=>fit(flower(),w,w),1],selcuk:['Selçuklu yıldızı',w=>fit(selcuk(),w,w),1],
 altigen:['Altıgen',(w,h)=>fit(rnd(poly(6),.06),w,h)],kemer:['Kemer',(w,h)=>h>w/2+5?join(circ(0,-h/2+w/2,w/2,240),rect(-w/2,-h/2+w/2,w,h-w/2)):fit([ell(0,0,1,1)],w,h)],kapsul:['Kapsül',(w,h)=>{const r=Math.min(w,h)/2-.01;return off([rect(-w/2+r,-h/2+r,w-2*r,h-2*r)],r)}],
 etiket:['Etiket',(w,h)=>fit([[[-.45,-1],[.45,-1],[1,-.68],[1,1],[-1,1],[-1,-.68]]],w,h)],konsol:['Oyma köşeli plaka',(w,h)=>{const r=Math.min(w,h)*.13;return diff([rect(-w/2,-h/2,w,h)],[-1,1].flatMap(a=>[-1,1].map(b=>circ(a*w/2,b*h/2,r))))}],
 yildiz:['Yıldız',(w,h)=>fit(rnd(star(5,.56),.05),w,h)],ev:['Ev',fig('ev')],ayi:['Ayıcık',fig('ayi')],tavsan:['Tavşan',fig('tavsan')],kedi:['Kedi',fig('kedi')],kemik:['Kemik',fig('kemik')],kelebek:['Kelebek',fig('kelebek')],balon:['Balon',fig('balon')],araba:['Araba',fig('araba')],fincan:['Fincan',fig('fincan')],elma:['Elma',fig('elma')],cam:['Çam ağacı',fig('cam')],
 kapiaski:['Kapı askısı',(w,h)=>{const r=w*.31,cy=-h/2+w*.46;return diff(rrect(w,h),uni([circ(0,cy,r)],pg([-r*.2,cy-r*.6],[-w*.5,cy-r*1.15],[-w*.6,cy-r*.75],[-r*.6,cy+r*.1])))}],
 cerceve:['Fotoğraf çerçevesi',(w,h)=>diff(rrect(w,h),move(rrect(w*.76,h*.58),0,-h*.12))],
 sise:['Şişe etiketi',(w,h)=>diff(fit(rnd([orient([[-55,-100],[55,-100],[100,-50],[100,100],[-100,100],[-100,-50]])],8),w,h),[circ(0,-h/2+16+w*.12,16)])],
 madalya:['Madalya',(w,h)=>{const r=w/2,t=h-w;return diff(join(circ(0,h/2-r,r,200),...rnd([rect(-w*.24,-h/2,w*.48,t+r*.4)],2)),[rect(-w*.17,-h/2+3.5,w*.34,4)])}],
 mumluk:['Mumluk',(w)=>diff([circ(0,0,w/2,240)],[circ(0,-w*.1,20)]),1],mumluk2:['Köşeli mumluk',(w,h)=>diff(rrect(w,h),[circ(0,-h*.1,20)])],
 aski:['Anahtar askılığı',(w,h)=>diff(rrect(w,h),[-2,-1,0,1,2].map(i=>circ(i*w*.19,h/2-11,3,50)))],
 bitki:['Bitki etiketi',(w,h)=>join(...fit([circ(0,0,1)],w,h*.42).map(p=>p.map(q=>[q[0],q[1]-h*.29])),[[-w*.09,-h*.12],[w*.09,-h*.12],[w*.06,h*.42],[0,h/2],[-w*.06,h*.42]])],
 bitki2:['Dikdörtgen bitki etiketi',(w,h)=>uni(move(rrect(w,h*.36),0,-h*.32),pg([-w*.09,-h*.2],[w*.09,-h*.2],[w*.06,h*.42],[0,h/2],[-w*.06,h*.42]))],
 ayyildizsiz:['Hilal',(w,h)=>fit(diff([circ(0,0,100,240)],[circ(62,-10,72,240)]),w,h)],kalkan:['Kalkan',(w,h)=>fit(op([rect(-100,-60,200,260)],op([circ(-90,-55,190,300)],[circ(90,-55,190,300)],C.ClipType.ctIntersection),C.ClipType.ctIntersection),w,h)],
 flama:['Flama',(w,h)=>fit([orient([[-1,-1],[1,-1],[1,1],[0,.68],[-1,1]])],w,h)],bilet:['Bilet',(w,h)=>{const r=h*.13;return diff(rrect(w,h),[circ(-w/2,0,r),circ(w/2,0,r)])}],
 damla:['Damla',(w,h)=>fit(BASIC.damla[1](),w,h)],sekizgen:['Sekizgen',(w,h)=>fit(rnd(scale(poly(8,Math.PI/8),100),5),w,h)],kurdele:['Kurdele',(w,h)=>fit(BASIC.kurdele[1](),w,h)],konusma:['Konuşma balonu',(w,h)=>fit(BASIC.konusma[1](),w,h)],tac:['Taç',(w,h)=>fit(join([[-9,-4],[-4.5,1],[0,-7],[4.5,1],[9,-4],[8,9],[-8,9]],circ(-9,-5,1.6),circ(0,-8,1.8),circ(9,-5,1.6)),w,h)],
 sablon:['Kahve şablonu',(w,h)=>{const r=w/2,c=-h/2+r;return diff(join(circ(0,c,r,200),...rnd([rect(-w*.13,c,w*.26,h-r)],w*.06)),[circ(0,h/2-w*.11,Math.max(2,w*.035),50)])}],
 tahta:['Sunum tahtası',(w,h)=>diff(rnd(join(...move(rrect(w,h*.76),0,h*.12),...rnd([rect(-w*.15,-h/2,w*.3,h*.4)],w*.1)),2),[circ(0,-h/2+w*.13,w*.055,60)])],
 cetvel:['Cetvel',(w,h)=>rrect(w,h)],karo:['Baklava',(w,h)=>fit(rnd([[[0,-100],[100,0],[0,100],[-100,0]]],12),w,h)],
 pena:['Gitar penası',(w,h)=>fit(off([orient([[-56,-52],[0,-58],[56,-52],[6,58],[-6,58]])],42),w,h)],
 sarici:['Kablo toplayıcı',(w,h)=>{const r=h*.2;return rnd(diff(rrect(w,h),[-1,1].flatMap(a=>[circ(a*(w/2-h*.42),0,r,60),rect(a>0?w/2-h*.42:-w/2-1,-r*.62,h*.42+1,r*1.24)])),.8)}],
 sayfa:['Sayfa tutucu',(w,h)=>diff(fit(join(ell(-5.2,-2.4,6.2,4.4,.42),ell(5.2,-2.4,6.2,4.4,-.42),ell(0,1,5.6,6.6)),w,h),[circ(0,h/2-16.5,10.5,90)])],
 elbise:['Elbise askısı',(w,h)=>{const r=Math.min(24,h*.12),y=-h/2+r+5,k=5;return uni(rnd(uni([orient([[-w*.08,-h*.26],[w*.08,-h*.26],[w*.47,h*.26],[w*.5,h*.4],[w*.47,h/2],[-w*.47,h/2],[-w*.5,h*.4],[-w*.47,h*.26]])]),6),uni([rect(-k,y+r-1,2*k,h*.3-y-r)],diff(diff([circ(0,y,r+5,90)],[circ(0,y,r-5,90)]),[rect(-r-6,y,r+6-k,r+7)])))}],
 kadeh:['Kadeh süsü',w=>diff([circ(0,0,w/2,200)],[circ(0,w*.2,5.2,60),rect(-3.6,w*.2,7.2,w)]),1],
 kontur:['İsmin kendi konturu',null,1],yalniz:['Yalnız isim (plakasız)',null,1],topper:['Pasta süsü (çubuklu isim)',null,1],ayakli:['Masa ismi (ayaklı)',null,1]};
const MOTIFS={yok:['Yok'],kalp:['Kalp',()=>fit(heart(),1,.92)],yildiz:['Yıldız',()=>fit(star(5,.42),1,.95)],ay:['Ay',()=>fit(diff([circ(0,0,1)],[circ(.45,-.12,.82)]),.8,1)],bulut:['Bulut',()=>fit(cloud(),1.3,.85)],selcuk:['Selçuklu yıldızı',()=>fit(diff(selcuk(),off(selcuk(),-.14)).concat(fit(selcuk(),.8,.8)),1,1)],kar:['Kar tanesi',()=>{const o=[];for(let i=0;i<6;i++){const a=i*Math.PI/3,u=[Math.cos(a),Math.sin(a)],bar=(x1,y1,x2,y2)=>o.push(line([x1,y1],[x2,y2],.09));bar(0,0,u[0],u[1]);for(const s of[-1,1]){const b=a+s*Math.PI/3;bar(.55*u[0],.55*u[1],.55*u[0]+.32*Math.cos(b),.55*u[1]+.32*Math.sin(b))}}return fit(uni(o),1,1.15)}],
 ...Object.fromEntries([['ayi','Ayıcık'],['tavsan','Tavşan'],['kedi','Kedi'],['kemik','Kemik'],['kelebek','Kelebek'],['balon','Balon'],['araba','Araba'],['ev','Ev'],['fincan','Fincan'],['elma','Elma'],['cam','Çam ağacı']].map(([k,n])=>[k,[n,()=>nrm(F[k]())]])),
 pati:['Pati',()=>nrm(join(ell(0,3.4,4.6,3.7),ell(-5.6,-.8,1.8,2.5,-.4),ell(5.6,-.8,1.8,2.5,.4),ell(-2.2,-4.3,1.9,2.7,-.1),ell(2.2,-4.3,1.9,2.7,.1)))],
 lale:['Lale',()=>nrm(join(ell(0,-5,2.3,5),ell(-2.6,-4.6,2,4.8,-.28),ell(2.6,-4.6,2,4.8,.28),rect(-.45,-1,.9,11),ell(-2.7,6,1.1,4.3,-.6),ell(2.7,6,1.1,4.3,.6)))],
 papatya:['Papatya',()=>nrm(join(...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return ell(6*Math.cos(a),6*Math.sin(a),3.4,1.5,a)})).concat([circ(0,0,2)]))],
 dal:['Yapraklı dal',()=>nrm(join(line([-10,0],[9,0],.5),ell(10,0,2.6,1.1),...[-7,-3,1,5].flatMap(x=>[ell(x+1.5,-2,2.7,1.1,-.8),ell(x+1.5,2,2.7,1.1,.8)])))],
 tac:['Taç',()=>nrm(join([[-9,-4],[-4.5,1],[0,-7],[4.5,1],[9,-4],[7.5,7],[-7.5,7]],circ(-9,-5,1.4),circ(0,-8,1.5),circ(9,-5,1.4)))],
 nazar:['Nazar boncuğu',()=>nrm([...diff([circ(0,0,10)],[circ(0,0,7.4)]),...diff([circ(0,0,5)],[circ(0,0,2.2)])])],
 gunes:['Güneş',()=>nrm(join(circ(0,0,5),...ray(12,6.4,10,1.1)))],
 gokkusagi:['Gökkuşağı',()=>nrm(diff([10,7.4,4.8].flatMap(r=>diff([circ(0,0,r)],[circ(0,0,r-1.6)])),[rect(-11,0,22,11)]))],
 yuzuk:['Yüzükler',()=>nrm(uni([...diff([circ(-4,2,6)],[circ(-4,2,4.8)]),...diff([circ(4,2,6)],[circ(4,2,4.8)]),orient([[4,-3.6],[1.4,-6.6],[2.7,-8.4],[5.3,-8.4],[6.6,-6.6]])]))],
 hilal:['Hilal ve yıldız',()=>nrm(uni(diff([circ(0,0,9)],[circ(3.2,-1,7.4)]),move(scale(star(5,.4),3.2),4.6,-1.4)))],
 nota:['Nota',()=>nrm(join(ell(-5,6,2.9,2.1,-.3),ell(5,4.4,2.9,2.1,-.3),rect(-3.3,-7,1.2,13),rect(6.7,-8.6,1.2,13),[[-3.3,-7],[7.9,-8.8],[7.9,-5.6],[-3.3,-3.8]]))],
 kep:['Mezuniyet kepi',()=>nrm(join([[0,-6],[11,-1.4],[0,3.2],[-11,-1.4]]).concat(join([[-6,2],[0,4.6],[6,2],[6,6],[0,8.4],[-6,6]]),join(rect(8.6,0,.9,6),circ(9,6.6,1.2))))],
 rozet:['Çini rozet',()=>nrm(Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return diff([ell(6*c,6*s,3.8,2,a)],[ell(6.4*c,6.4*s,2.2,.9,a)])}).flat().concat([circ(0,0,1.7)],Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return circ(8.6*Math.cos(a),8.6*Math.sin(a),.7,40)})))]};
Object.assign(MOTIFS,{
 balik:['Balık',()=>nrm(diff(join(ell(-1.5,0,8,4.6),[[5,0],[10.5,-4.6],[9,0],[10.5,4.6]]),[circ(-5.8,-1.1,.8,40)]))],
 yaprak:['Yaprak',()=>nrm(diff(op([circ(-5,0,9)],[circ(5,0,9)],C.ClipType.ctIntersection),[line([0,-4],[0,8],.6)]))],
 roket:['Roket',()=>nrm(diff(join(ell(0,-1,3.6,9.5),[[-3,2],[-7,8.5],[-2,6.5]],[[3,2],[7,8.5],[2,6.5]],[[-1.8,8],[1.8,8],[0,12.5]]),[circ(0,-3.5,1.5,60)]))],
 capa:['Çapa',()=>nrm(uni([...diff([circ(0,-8,2.4)],[circ(0,-8,1.2)]),rect(-.8,-6,1.6,15),rect(-4,-4,8,1.6),...diff(diff([circ(0,1.5,8)],[circ(0,0,7.3)]),[rect(-10,-12,20,14)]),orient([[-9.6,3.4],[-7,-.4],[-4.6,3.6]]),orient([[9.6,3.4],[7,-.4],[4.6,3.6]])]))],
 sonsuz:['Sonsuzluk',()=>nrm(uni([-1,1].flatMap(i=>diff([ell(i*4.6,0,5.2,3.6)],[ell(i*4.6,0,3.8,2.2)]))))]});
const ring=(x,y,r,q)=>diff([circ(x,y,r)],[circ(x,y,q)]),U=(...a)=>nrm(uni(a.flat())),pg=(...p)=>[orient(p)];
Object.assign(MOTIFS,{
 hediye:['Hediye paketi',()=>U([rect(-8,-1,7,10)],[rect(1,-1,7,10)],[rect(-9,-5.5,8,3.5)],[rect(1,-5.5,8,3.5)],diff([ell(-3.6,-8.3,4,2.3,.45)],[ell(-3.8,-8.4,2.2,.9,.45)]),diff([ell(3.6,-8.3,4,2.3,-.45)],[ell(3.8,-8.4,2.2,.9,-.45)]))],
 can:['Çan',()=>U(pg([-2.5,-8],[2.5,-8],[5,-4],[5.8,3],[8,5.5],[-8,5.5],[-5.8,3],[-5,-4]),[circ(0,-8,2.2)],[ell(0,7.8,2.4,1.7)])],
 mum:['Mum',()=>U([rect(-3,-2,6,11)],[ell(0,-7,1.7,3.2)],[rect(-.3,-4,.6,2.4)],[ell(0,9.6,7,1.6)])],
 kitap:['Kitap',()=>U(pg([-.5,-4],[-4,-6],[-10,-5],[-10,5.5],[-4,4.6],[-.5,6.5]),pg([.5,-4],[4,-6],[10,-5],[10,5.5],[4,4.6],[.5,6.5]))],
 kamera:['Kamera',()=>nrm(uni(diff(join(...rnd([rect(-10,-5,20,13)],1.2),pg([-4,-5],[-2.6,-8],[2.6,-8],[4,-5])[0]),[circ(0,1.4,4.6)]),ring(0,1.4,3.6,1.7)))],
 mantar:['Mantar',()=>nrm(diff(uni(diff([ell(0,0,9,8.4)],[rect(-10,.6,20,10)]),rnd([rect(-3,1.8,6,8)],.8)),[circ(-4,-3.4,1.6,50),circ(1,-5.4,1.4,50),circ(4.8,-2.4,1.5,50)]))],
 kaktus:['Kaktüs',()=>U([ell(0,-2,3,8.5)],[rect(-7,-1.4,6,2)],[ell(-6.6,-3,1.3,3.2)],[rect(1,.6,6,2)],[ell(6.6,-1.4,1.3,3.4)],pg([-5,6],[5,6],[3.8,12],[-3.8,12]))],
 civciv:['Civciv',()=>nrm(diff(join(ell(-1,3,7,5.6),circ(4,-3.5,4),pg([7.4,-4.6],[10.6,-3.2],[7.4,-2])[0],pg([-7,0],[-11,-2.6],[-7.4,4])[0],rect(-2.6,8,.9,3.2),rect(.8,8,.9,3.2)),[circ(5,-4.4,.8,30)]))],
 kus:['Kuş',()=>U(pg([-10,-4],[-2,-1],[3,-9],[4.4,-1.4],[8,-3.4],[11,-1.6],[8.6,.4],[5,5],[-2,6],[-9,3.4],[-4,2]))],
 gemi:['Yelkenli',()=>U(pg([-9,4],[9,4],[6,9],[-6,9]),pg([-.6,-10],[-.6,2.6],[-8,2.6]),pg([.8,-7],[7.4,2.6],[.8,2.6]))],
 pasta:['Doğum günü pastası',()=>U(rnd([rect(-9,2,18,7)],.8),rnd([rect(-6,-4,12,5)],.8),[rect(-3.5,-7.4,1.2,3)],[rect(-.6,-7.4,1.2,3)],[rect(2.3,-7.4,1.2,3)],[ell(-2.9,-9,.7,1.3)],[ell(0,-9,.7,1.3)],[ell(2.9,-9,.7,1.3)])],
 dondurma:['Dondurma',()=>U([circ(-3,-3,4)],[circ(3,-3,4)],[circ(0,-7,4)],pg([-5.6,1.8],[5.6,1.8],[0,13]))],
 anahtar:['Anahtar',()=>U(ring(-7,0,4.4,2.2),[rect(-3,-.9,13,1.8)],[rect(6,0,1.6,4)],[rect(8.8,0,1.6,3.2)])],
 emzik:['Emzik',()=>U([ell(0,-6,3,3.6)],[ell(0,-1.6,8,2.1)],diff([circ(0,3.6,4.6)],[circ(0,3.8,2.8)]))],
 bebekarabasi:['Bebek arabası',()=>U(diff([circ(0,0,8.4)],[rect(-9,.4,18,9),rect(0,-9,9,10)]),diff([ell(0,.6,8.4,6)],[rect(-9,-6,18,7)]),line([8,1],[11.4,-3.4],1.1)&&[line([7.6,1.6],[11,-3.4],1.2)],ring(-4.4,9,2.3,1),ring(4.4,9,2.3,1))],
 dis:['Diş',()=>U([ell(-3,-3.6,4.6,4.4)],[ell(3,-3.6,4.6,4.4)],[rect(-6.4,-3.6,12.8,5)],[ell(-4,3.4,2.5,6.4,.1)],[ell(4,3.4,2.5,6.4,-.1)],[ell(0,.6,5.4,2.6)])],
 kardanadam:['Kardan adam',()=>nrm(diff(join(circ(0,6,6),circ(0,-3,4.3),rect(-5,-7.6,10,1.4),rect(-3,-12,6,5)),[circ(-1.5,-3.6,.6,30),circ(1.5,-3.6,.6,30),circ(0,4,.8,30),circ(0,7,.8,30)]))],
 ucak:['Uçak',()=>U([ell(0,0,1.7,10)],pg([-1,-2],[1,-2],[10,4],[10,6],[0,3.4],[-10,6],[-10,4]),pg([0,6],[4,9.2],[4,10.6],[0,9.6],[-4,10.6],[-4,9.2]))],
 dag:['Dağlar',()=>nrm(diff(join(pg([-11,7],[-3,-8],[5,7])[0],pg([-1,7],[5.4,-3],[12,7])[0]),pg([-4.7,-3.6],[-3,-6.2],[-1.3,-3.6],[-2.2,-2.4],[-3,-3.6],[-3.8,-2.4])))],
 simsek:['Şimşek',()=>U(pg([2,-10],[-6,1.6],[-.6,1.6],[-2.6,10],[6,-2.6],[.6,-2.6]))],
 semsiye:['Şemsiye',()=>U(diff([circ(0,0,9)],[rect(-10,0,20,10),circ(-6,1,3),circ(0,1,3),circ(6,1,3)]),[rect(-.6,-1,1.2,9)],diff(ring(-1.9,8,2.5,1.3),[rect(-5,4,8,4)]))],
 penguen:['Penguen',()=>nrm(diff(join(ell(0,0,6.4,9),ell(-6.4,1,1.5,4.6,.3),ell(6.4,1,1.5,4.6,-.3),ell(-2.8,9.2,2.6,1),ell(2.8,9.2,2.6,1)),[ell(0,2.6,3.8,5),circ(-1.9,-4.8,.8,30),circ(1.9,-4.8,.8,30)]))],
 basket:['Basketbol topu',()=>nrm(diff([circ(0,0,9)],uni([rect(-10,-.4,20,.8),rect(-.4,-10,.8,20)],[...ring(-11,0,7.6,6.8),...ring(11,0,7.6,6.8)])))],
 fener:['Ramazan feneri',()=>nrm(uni(diff(join(pg([-4,-5],[4,-5],[6.4,0],[4.4,8],[-4.4,8],[-6.4,0])[0]),[ell(0,1.6,2.4,4.4)]),uni(join(pg([-4.6,-5.6],[0,-10],[4.6,-5.6])[0],rect(-5.4,8.4,10.8,1.6)),ring(0,-11,1.6,.8))))],
 cami:['Cami',()=>U(diff([circ(0,0,6)],[rect(-7,0,14,7)]),[rect(-7,.6,14,7)],[rect(-.3,-8.4,.6,3)],[rect(-10.6,-6,2,13.6)],pg([-10.9,-6],[-9.6,-10],[-8.3,-6]),[rect(8.6,-6,2,13.6)],pg([8.3,-6],[9.6,-10],[10.9,-6]))],
 balkabagi:['Balkabağı',()=>nrm(diff(join(ell(-4.6,1,5,6),ell(4.6,1,5,6),ell(0,1,4.6,6.6),rect(-1,-8,2,3.4)),uni(pg([-4.6,-.6],[-1.6,-.6],[-3,-3]),uni(pg([1.6,-.6],[4.6,-.6],[3,-3]),pg([-5,2],[-2,3.2],[0,2.4],[2,3.2],[5,2],[2.4,5.2],[-2.4,5.2])))))],
 yumurta:['Süslü yumurta',()=>nrm(diff([ell(0,0,6.6,9)],[rect(-8,-3.4,16,1),rect(-8,2.4,16,1),circ(-3,0,.9,30),circ(0,0,.9,30),circ(3,0,.9,30)]))],
 gozluk:['Bıyık ve gözlük',()=>U(ring(-4.6,-4,3.8,2.8),ring(4.6,-4,3.8,2.8),[rect(-1.2,-4.6,2.4,1)],[ell(-3.6,4,4.4,1.8,-.25)],[ell(3.6,4,4.4,1.8,.25)])],
 kravat:['Kravat',()=>U(pg([-2.6,-10],[2.6,-10],[1.6,-6.6],[-1.6,-6.6]),pg([-1.6,-6],[1.6,-6],[3.8,6],[0,10],[-3.8,6]))],
 kadran:['Saat çizgileri',()=>nrm(uni(Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,q=i%3?88:78;return line([q*Math.cos(a),q*Math.sin(a)],[100*Math.cos(a),100*Math.sin(a)],i%3?3:5.5)})))],
 kadran2:['Saat noktaları',()=>nrm(uni(Array.from({length:12},(_,i)=>circ(93*Math.cos(i*Math.PI/6),93*Math.sin(i*Math.PI/6),i%3?3:6.5,40))))],
 kadran3:['Saat kalpleri',()=>nrm(uni(Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return i%3?[circ(92*Math.cos(a),92*Math.sin(a),2.5,40)]:move(scale(fit(heart(),1,.92),17),90*Math.cos(a),90*Math.sin(a))}).flat()))]
});
const BASIC={daire:['Daire',()=>[circ(0,0,.5)]],kare:['Kare',()=>[rect(-.5,-.5,1,1)]],yuvarlak:['Yuvarlak köşeli',()=>rrect(1.3,.9)],ucgen:['Üçgen',()=>[orient([[0,-.5],[.55,.45],[-.55,.45]])]],altigen2:['Altıgen',()=>nrm(poly(6))],baklava:['Baklava',()=>[orient([[0,-.6],[.4,0],[0,.6],[-.4,0]])]],yarim:['Yarım daire',()=>nrm(diff([circ(0,0,1)],[rect(-2,0,4,2)]))],damla:['Damla',()=>nrm(join(circ(0,3,5),[[0,-9],[4.55,.9],[-4.55,.9]]))],
 cizgi:['Çizgi',()=>[rect(-.75,-.02,1.5,.04)]],halka:['Halka',()=>diff([circ(0,0,.5)],[circ(0,0,.42)])],cerceve:['Çerçeve',()=>diff([rect(-.65,-.45,1.3,.9)],[rect(-.59,-.39,1.18,.78)])],arti:['Artı',()=>uni([rect(-.5,-.16,1,.32),rect(-.16,-.5,.32,1)])],ok:['Ok',()=>uni([rect(-.7,-.1,.9,.2),orient([[.15,-.35],[.7,0],[.15,.35]])])],konusma:['Konuşma balonu',()=>nrm(join(ell(0,0,10,7),[[-6,3],[-1,5],[-7.5,11]]))],kurdele:['Kurdele',()=>nrm(join(rect(-7,-2.6,14,5.2),[[-7,-1],[-12,-1],[-10,1.6],[-12,4.2],[-5,4.2],[-5,-1]],[[7,-1],[12,-1],[10,1.6],[12,4.2],[5,4.2],[5,-1]]))]};
const lib=k=>MOTIFS[k]||BASIC[k],raw=(i,fonts)=>i.k==='yazi'?text(fonts[i.font],i.text.trim()||'?'):lib(i.k)[1]();
// Elle yerleştirilen parça: önce ölçü, sonra ayna, dönüş ve konum
function place(i,fonts){const r=raw(i,fonts);if(!r.length)return[];const a=i.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),f=i.f?-1:1;const o=fit(r,i.w,i.h).map(p=>p.map(([x,y])=>[i.x+x*f*c-y*s,i.y+x*f*s+y*c]));return i.f?o.map(p=>p.reverse()):o}
function line(a,b,w){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d*w/2,y=(b[0]-a[0])/d*w/2;return orient([[a[0]+x,a[1]+y],[b[0]+x,b[1]+y],[b[0]-x,b[1]-y],[a[0]-x,a[1]-y]])}
const TC=new Map();
function text(font,s){let m=TC.get(font);if(!m)TC.set(font,m=new Map());if(!m.has(s)){if(m.size>300)m.clear();m.set(s,outline(font,s))}return m.get(s)}
function outline(font,s){ // 100 birim punto; sonuç birleştirilmiş çokgenler
 const o=[];let p=[],x=0,y=0;const end=()=>{if(p.length>2)o.push(p);p=[]};
 for(const c of font.getPath(s,0,0,100,{kerning:true}).commands){
  if(c.type==='M'){end();p=[[c.x,c.y]]}else if(c.type==='L')p.push([c.x,c.y]);
  else if(c.type==='Q')for(let i=1;i<=10;i++){const t=i/10,u=1-t;p.push([u*u*x+2*u*t*c.x1+t*t*c.x,u*u*y+2*u*t*c.y1+t*t*c.y])}
  else if(c.type==='C')for(let i=1;i<=16;i++){const t=i/16,u=1-t;p.push([u**3*x+3*u*u*t*c.x1+3*u*t*t*c.x2+t**3*c.x,u**3*y+3*u*u*t*c.y1+3*u*t*t*c.y2+t**3*c.y])}
  else end();
  if(c.type!=='Z'){x=c.x;y=c.y}}
 end();return uni(o)}
const scale=(ps,k)=>ps.map(p=>p.map(q=>[q[0]*k,q[1]*k]));
function bridge(ps){ // kopuk parçaları en yakın noktalarından birleştir
 for(let n=0;n<60;n++){const o=outers(ps);if(o.length<2)break;
  o.sort((a,b)=>sArea(a)-sArea(b));const a=o[0];let best=[1e9];
  for(const b of o.slice(1))for(const p of a)for(const q of b){const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<best[0])best=[d,p,q]}
  const[,p,q]=best,d=Math.sqrt(best[0])||1,e=1.2,u=[(q[0]-p[0])/d*e,(q[1]-p[1])/d*e];
  ps=uni(ps,[line([p[0]-u[0],p[1]-u[1]],[q[0]+u[0],q[1]+u[1]],2)])}
 return ps}
function build(s,fonts){
 const solo=CUT.includes(s.shape),kontur=s.shape==='kontur'||solo,sq=SHAPES[s.shape][2],W=s.w,H=sq?s.w:s.h,warn=[];
 let name=s.name.trim()?text(fonts[s.font],s.name.trim()):[],base,eng=[],holes=[],cuts=[],extra=[],front=[],bl=0,tb=null;
 if(name.length){const b=box(name),m=solo?0:Math.max(3,W*.045);const pair=!kontur&&s.motif!=='yok'&&s.place==='yan'?1.5:1;const k=kontur?Math.max(5,W-2*m)/b.w:Math.min(W*s.size/100/b.w/pair,H*.55*Math.max(1,s.size/85)/b.h);
  name=scale(name,k);if(s.thick)name=off(name,s.thick/2);const c=box(name);bl=-c.y-c.h/2;name=move(name,-c.x-c.w/2,-c.y-c.h/2);
  if(s.mode==='raised'&&s.bridge&&!solo)name=bridge(name)}
 if(solo){
  base=name.length?name:[rect(-W/2,-5,W,10)];const b=box(base),t=s.t;
  if(s.shape==='topper'){const e=Math.min(4,W*.03)+1;base=uni(base,[rect(b.x,bl-1,b.w,e),...[-1,1].map(i=>{const x=i*b.w*.28;return[[x-2,bl],[x+2,bl],[x+2,bl+70],[x,bl+76],[x-2,bl+70]]})])}
  if(s.shape==='ayakli'){const bot=Math.max(bl+6,b.y+b.h+2),tw=Math.max(10,b.w*.16),bw=b.w+16,bd=Math.max(40,(bot-b.y)*.55),xs=[-b.w*.27,b.w*.27];
   base=uni(base,[rect(b.x,bl-1,b.w,bot-bl+1),...xs.map(x=>rect(x-tw/2,bot-.5,tw,t+.5))]);
   extra=[diff(rrect(bw,bd),xs.map(x=>rect(x-tw/2,-t/2,tw,t)))];front=[rect(-bw/2,bot,bw,t)]}
  if(s.bridge)base=bridge(base);name=[];
 }else if(kontur){
  const m=Math.max(3,W*.045);base=name.length?off(name,m):[circ(0,0,W/2)];
  for(let g=2;g<40&&outers(base).length>1;g+=2)base=off(off(name,m+g),-g);
  base=outers(base);
  if(s.holes){let l=[1e9,0];for(const p of base)for(const q of p)if(q[0]<l[0])l=q;const r=s.hd/2,x=l[0]-r*.5;base=outers(uni(base,[circ(x,l[1],r+3)]));holes=[circ(x,l[1],r,60)]}
 }else{
  base=SHAPES[s.shape][1](W,H);base=uni(base.length>1?base:base.map(orient)); // çok yollu şekillerde iç boşluk korunur
  const stack=[],lh=t=>{const b=text(fonts[s.font2],t);const k=s.size2/70;return scale(b,k)};
  const add=(g,kind)=>{if(g.length)stack.push([g,kind,box(g)])};
  const mot=s.motif==='yok'?null:scale(MOTIFS[s.motif][1](),Math.min(W,H)*s.msize/100);
  if(mot&&s.place==='ust')add(mot,'m');
  add(name,'n');for(const t of[s.l2,s.l3])if(t.trim())add(lh(t.trim()),'l');
  if(mot&&s.place==='alt')add(mot,'m');
  const gap=H*.04,tot=stack.reduce((a,i)=>a+i[2].h,0)+gap*(stack.length-1);let y=-tot/2+s.y;const ms=[],all=[];
  name=[];for(const[g,k,b]of stack){const q=move(g,-b.x-b.w/2+s.x,y-b.y);y+=b.h+gap;all.push(...q);if(k==='n'){name=q;if(mot&&s.place==='yan'){const n=box(q),mb=box(mot);for(const i of[-1,1])ms.push(...move(mot,s.x+i*(n.w/2+mb.w/2+W*.025),n.y+n.h/2))}}else(k==='m'?ms:eng).push(...q)}
  if(all.length)tb=box(all);
  if(s.holes)for(const x of s.holes==1?[0]:[-W*.28,W*.28]){let t=1e9;for(const p of base)p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[0]<=x)!==(b[0]<=x))t=Math.min(t,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))});holes.push(circ(x,t+s.hd/2+Math.max(3,H*.025),s.hd/2,60))}
  if(mot&&s.place==='cevre'){ // süsü kenar boyunca eşit aralıkla diz
   const mz=Math.min(W,H)*s.msize/100,path=outers(off(base,-(Math.min(W,H)*(s.border?.06:.03)+mz/2)))[0]||[],T=len([path]),n=Math.max(4,Math.min(60,Math.round(T/(mz*1.35)))),busy=off(uni([...name,...eng],holes),1.5);
   let top=0,ty=1e9;path.forEach((p,i)=>{const q=path[(i+1)%path.length];if((p[0]<0)!==(q[0]<0)){const y=p[1]+(q[1]-p[1])*p[0]/(p[0]-q[0]);if(y<ty){ty=y;top=i}}});const P=[...(ty<1e9?[[0,ty]]:[]),...path.slice(top+1),...path.slice(0,top+1)]; // üst orta noktadan başla ki süsler iki yanda eşit dursun
   let i=0,acc=0;const slot=[];
   for(let j=0;j<n&&P.length;j++){const want=j*T/n;for(;;){const a=P[i%P.length],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(acc+l>=want||i>P.length*2){const f=l?(want-acc)/l:0,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,r=Math.atan2(b[1]-a[1],b[0]-a[0]),m=mot.map(p=>p.map(([u,v])=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r)]));slot[j]=op(m,busy,C.ClipType.ctIntersection).length?null:m;break}acc+=l;i++}}
   slot.forEach((m,j)=>{if(m&&slot[(n-j)%n])ms.push(...m)})} // karşılıklı süslerden biri sığmıyorsa ikisi de atlanır
  if(s.mcut)cuts=outers(uni(ms));else eng.push(...ms)
 }
 const by={eng:[],cut:[],raised:[],add:[]};for(const i of s.items)by[i.m].push(...uni(place(i,fonts)));
 if(by.add.length)base=uni(base,uni(by.add));
 const nr=s.mode==='raised'&&!solo?name:[],raised=by.raised.length?uni(nr,by.raised):nr;if(!nr.length&&name.length)eng.push(...name);
 eng.push(...by.eng);const icut=outers(uni(by.cut));
 eng=uni(eng);
 const inset=Math.min(W,H)*.035,lim=diff(off(base,s.border&&!kontur?-inset-1.5:-1.5),off(holes,1));
 if(!solo&&area(diff(uni(eng,cuts),lim))>.3)warn.push('Kazınan yazı veya süs kenara, çerçeveye ya da deliğe taşıyor. Boyunu küçültün veya yerini kaydırın.');
 if(holes.length&&raised.length&&area(diff(holes,raised))<area(holes)-.05)warn.push('İsim parçası askı deliğini kapatıyor. İsmi küçültün veya aşağı kaydırın.');
 if(area(diff(holes,off(base,-1.5)))>.05)warn.push('Askı deliği kenara 1,5 mm’den yakın, kırılabilir.');
 if(s.border&&!kontur){const ring=diff(off(base,-inset),off(base,-inset-Math.max(.6,inset*.14)));eng=uni(eng,diff(ring,off(uni(holes,uni(cuts,icut)),1.5)))}
 if(s.shape==='cetvel'){const n=Math.floor((W-10)/10),y=-H/2,x0=-n*5,q=[];for(let i=0;i<=n*10;i++)q.push(rect(x0+i-.1,y+.6,.2,i%10?i%5?3:4.4:6));for(let i=0;i<=n;i++){const g=text(fonts[s.font2],String(i)),b=box(g),k=2.8/b.h;q.push(...move(scale(g,k),x0+i*10-(b.x+b.w/2)*k,y+7.6-b.y*k))}eng=uni(eng,diff(q,off(name.length&&s.mode==='raised'?name:[],.8)))}
 if(s.shape==='tahta')warn.push('Gıdaya değecek yüzeyde gıdaya uygun malzeme ve yağ kullanın.');if(s.shape==='elbise')warn.push('Askı elbiseyi taşısın diye en az 6 mm kalın malzeme kullanın.');
 cuts=uni(cuts,icut);const body=diff(base,uni(holes,cuts)),pieces=outers(solo?body:nr).length;
 if(cuts.length&&raised.length&&op(cuts,raised,C.ClipType.ctIntersection).length)warn.push('Boşaltılan bir sembol, kabartma parçanın altında kalıyor. Birini kaydırın.');
 if(!solo&&outers(body).length>1)warn.push('Plaka tek parça değil. Boşaltılan sembolü küçültün veya eklenen şekli plakaya değdirin.');
 if(s.shape==='topper')warn.push('Pasta süsünde gıdaya temas eden çubuklar için gıdaya uygun malzeme kullanın.');
 if(/^mumluk/.test(s.shape))warn.push('Ahşap yanabilir. Gerçek alev yerine pilli LED mum kullanın.');
 if(s.shape==='ayakli')warn.push(`Yuvalar ${s.t.toLocaleString('tr-TR')} mm malzemeye göre. Levhanızı kumpasla ölçüp kalınlığı girin.`);
 if(pieces>1)warn.push(`İsim ${pieces} ayrı parçadan oluşuyor. Tek parça kesmek için köprü seçeneğini açın.`);
 const thin=solo?body:raised;if(thin.length&&area(off(off(thin,-.5),.5))<area(thin)*.93)warn.push('Harflerin ince yerleri 1 mm’den dar, kesimde kırılabilir. Kalınlaştırın veya büyütün.');
 if(!s.name.trim()&&!s.items.length&&(kontur||s.motif==='yok'&&!s.l2.trim()&&!s.l3.trim()))warn.push('Plaka boş. Bir isim yazın veya sembol ekleyin.');
 for(const t of[[s.name,s.font],...(kontur?[]:[[s.l2,s.font2],[s.l3,s.font2]]),...s.items.filter(i=>i.k==='yazi').map(i=>[i.text,i.font])]){const bad=[...new Set([...t[0]].filter(c=>fonts[t[1]].charToGlyphIndex(c)===0))];if(bad.length)warn.push(`Bu yazı tipinde olmayan karakter: ${bad.join(' ')}`)}
 return{body,eng,raised,guide:s.guide&&raised.length?off(raised,-.5):[],warn,pieces,extra,front,tb}}
function sheet(g,s){ // parçaları tablaya diz
 const k=s.kerf/2,parts=[{cut:off(g.body,k),eng:g.eng,score:g.guide}];if(g.raised.length)parts.push({cut:off(g.raised,k),eng:[],score:[]});for(const e of g.extra)parts.push({cut:off(e,k),eng:[],score:[]});
 const bs=parts.map(p=>box(p.cut)),M=5;
 const lay=v=>{let x=M,y=M,W=0,H=0;const at=bs.map(b=>{const r=[x-b.x,y-b.y];W=Math.max(W,x+b.w+M);H=Math.max(H,y+b.h+M);v?y+=b.h+M:x+=b.w+M;return r});return{at,W,H}};
 const ok=l=>(l.W<=s.bw&&l.H<=s.bh)||(l.H<=s.bw&&l.W<=s.bh),v=lay(1),h=lay(0);
 const L=ok(v)&&!ok(h)?v:ok(h)&&!ok(v)?h:v.W*v.H<=h.W*h.H?v:h;
 return{W:L.W,H:L.H,ok:ok(L),turn:ok(L)&&!(L.W<=s.bw&&L.H<=s.bh),parts:parts.map((p,i)=>({cut:move(p.cut,...L.at[i]),eng:move(p.eng,...L.at[i]),score:move(p.score,...L.at[i])}))}}
const d=ps=>ps.map(p=>'M'+p.map(q=>+q[0].toFixed(3)+' '+ +q[1].toFixed(3)).join('L')+'Z').join('');
function svg(sh){const all=k=>sh.parts.flatMap(p=>p[k]),f=n=>+n.toFixed(2),cut=all('cut');
 const g=(id,ps,a)=>ps.length?`<g id="${id}" ${a}><path d="${d(ps)}"/></g>\n`:'';
 const ara=sh.parts.flatMap(p=>p.line||[]),line=c=>`fill="none" stroke="${c}" stroke-width="0.1"`;
 return`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f(sh.W)}mm" height="${f(sh.H)}mm" viewBox="0 0 ${f(sh.W)} ${f(sh.H)}">\n`+g('kazima',all('eng'),'fill="#000000" fill-rule="evenodd" stroke="none"')+g('isaret',all('score'),line('#0000ff'))+(ara.length?`<g id="kesim-ara" ${line('#ff0000')}><path d="${ara.map(p=>d([p]).slice(0,-1)).join('')}"/></g>\n`:'')+g('kesim-ic',cut.filter(p=>sArea(p)<0),line('#ff0000'))+g('kesim-dis',outers(cut),line('#ff0000'))+'</svg>\n'}
// UV baskı dosyası: kesim levhasıyla aynı ölçü ve yer; beyaz=1 ise yalnızca alt beyaz zemin (siyah gösterilir)
function uvsvg(sh,beyaz,ft){const f=n=>+n.toFixed(2),L=sh.parts.flatMap(p=>p.uv||[]);if(!L.length)return'';
 return`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${f(sh.W)}mm" height="${f(sh.H)}mm" viewBox="0 0 ${f(sh.W)} ${f(sh.H)}"${ft?' xmlns:xlink="http://www.w3.org/1999/xlink"':''}>\n<g id="${beyaz?'uv-beyaz':'uv-baski'}" stroke="none" fill-rule="evenodd">`+(beyaz?sh.parts.filter(p=>p.uv?.length).map(p=>`<path fill="#000000" d="${d(off(uni(p.uv.flatMap(l=>l[1])),-.1))}"/>`).join('\n'):(ft?`<defs><image id="foto" width="1" height="1" preserveAspectRatio="none" href="${ft}" xlink:href="${ft}"/>${L.map(([c,q,f],i)=>f?`<clipPath id="k${i}"><path clip-rule="evenodd" d="${d(q)}"/></clipPath>`:'').join('')}</defs>`:'')+L.map(([c,q,p],i)=>p?ft?`<g clip-path="url(#k${i})"><use href="#foto" xlink:href="#foto" transform="matrix(${[p[1][0]-p[0][0],p[1][1]-p[0][1],p[2][0]-p[0][0],p[2][1]-p[0][1],...p[0]].map(v=>+v.toFixed(3)).join(' ')})"/></g>`:`<path fill="#d9d4cf" d="${d(q)}"/>`:`<path fill="${c}" d="${d(q)}"/>`).join('\n'))+'</g></svg>\n'}
return{uvsvg,inter:(a,b)=>op(a,b,C.ClipType.ctIntersection),circ,rect,ell,fit,move,star,poly,rrect,orient,line,heart,sArea,diff,off,uni,CUT,BASIC,lib,raw,place,SHAPES,MOTIFS,build,sheet,svg,box,len,d,area,outers}})();
