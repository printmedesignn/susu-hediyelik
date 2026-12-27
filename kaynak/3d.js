import{BufferGeometry,BufferAttribute,WebGLRenderer,Scene,PerspectiveCamera,DirectionalLight,PointLight,Group,Mesh,Shape,Path,ExtrudeGeometry,ShapeGeometry,PlaneGeometry,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,CanvasTexture,Matrix4,Vector3,Quaternion,Color,SRGBColorSpace,NoColorSpace,RepeatWrapping,MirroredRepeatWrapping,PCFShadowMap,NeutralToneMapping,PMREMGenerator,BackSide,FrontSide,DoubleSide,Box3,Raycaster,Vector2,LineLoop,LineBasicMaterial}from'three';
import{RoomEnvironment}from'three/examples/jsm/environments/RoomEnvironment.js';
// Ahşap damarı: uzun ekseni boyunca akan gürültü, bir kez hesaplanır
const N=512,hash=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},sm=t=>t*t*(3-2*t);
export function grain(){const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=sm(x-a),v=sm(y-b);return(hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
 const o={wood:new Uint8ClampedArray(N*N*4),paint:new Uint8ClampedArray(N*N*4),bump:new Uint8ClampedArray(N*N*4)},px=(v,k)=>255*Math.max(0,Math.min(1,1-k*(1-v)));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const w=noise(x*.006,y*.012)*26+noise(x*.02,y*.03)*4,r=noise(x*.002+9,(y+w)*.055),ring=Math.abs(((y+w*1.7)*.045+r*1.6)%1-.5)*2,fib=noise(x*.03,y*.9+w*.2),por=noise(x*.05+40,y*1.4),v=.42*ring+.33*fib+.25*r-(por>.86?.28:0),i=(y*N+x)*4;
  o.wood[i]=px(v,.3);o.wood[i+1]=px(v,.42);o.wood[i+2]=px(v,.55);o.paint[i]=o.paint[i+1]=o.paint[i+2]=px(v,.07);o.bump[i]=o.bump[i+1]=o.bump[i+2]=255*v;o.wood[i+3]=o.paint[i+3]=o.bump[i+3]=255}return o}
let tex;function textures(aniso,D=grain()){if(tex)return tex;
 const make=(a,cs)=>{const c=document.createElement('canvas');c.width=c.height=N;c.getContext('2d').putImageData(new ImageData(a,N,N),0,0);const t=new CanvasTexture(c);t.wrapS=t.wrapT=MirroredRepeatWrapping;t.colorSpace=cs;t.anisotropy=aniso;return t};
 const ply=document.createElement('canvas');ply.width=4;ply.height=64;const q=ply.getContext('2d');for(let y=0;y<64;y++){const s=Math.sin(y/64*Math.PI*3),v=Math.round(150+55*Math.abs(s)**.6+20*hash(y,3)-(y<5||y>58?70:0));q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(0,y,4,1)}
 const edge=new CanvasTexture(ply);edge.colorSpace=SRGBColorSpace;edge.wrapS=edge.wrapT=RepeatWrapping;
 return tex={wood:make(D.wood,SRGBColorSpace),paint:make(D.paint,SRGBColorSpace),bump:make(D.bump,NoColorSpace),edge}}
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2};
const inside=(q,p)=>{let c=false;for(let a=0,b=p.length-1;a<p.length;b=a++)if((p[a][1]>q[1])!==(p[b][1]>q[1])&&q[0]<(p[b][0]-p[a][0])*(q[1]-p[a][1])/(p[b][1]-p[a][1])+p[a][0])c=!c;return c};
// Çok yakın noktalar atılır, delikler kendi dış çizgisine bağlanır
const thin=(p,e)=>{const o=[];for(const q of p){const l=o[o.length-1];if(!l||Math.hypot(q[0]-l[0],q[1]-l[1])>e)o.push(q)}return o.length>2?o:p};
function shapes(ps,e=.12){const L=ps.map(p=>thin(p,e)).filter(p=>p.length>2).map(p=>({p,a:Math.abs(area(p)),xs:p.map(q=>q[0])})).filter(o=>o.a>.02).sort((a,b)=>b.a-a.a);for(const o of L){o.l=Math.min(...o.xs);o.r=Math.max(...o.xs)}
 const out=[];for(let i=0;i<L.length;i++){const o=L[i];let par=null,n=0;for(let j=0;j<i;j++)if(L[j].l<=o.l&&L[j].r>=o.r&&inside(o.p[0],L[j].p)){n++;par=L[j]}const f=c=>{o.p.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));return c};if(n%2===0){o.s=f(new Shape());out.push(o.s)}else if(par?.s)par.s.holes.push(f(new Path()))}return out}
// Üçgenlere bölme işi arka planda da çalışır: düz diziler döner
const flat=g=>({p:g.attributes.position.array,n:g.attributes.normal.array,u:g.attributes.uv.array,x:g.index?.array,g:g.groups});
export const tess=K=>K.parts.map(p=>{const e=p.cut.length>60?.22:.12;return{a:flat(new ExtrudeGeometry(shapes(p.cut,e),{depth:K.s.t,bevelEnabled:false,curveSegments:1})),b:(p.eng0||p.eng).length?flat(new ShapeGeometry(shapes(p.eng0||p.eng),1)):null,y:(p.yz||[]).map(z=>({j:z.j,g:flat(new ShapeGeometry(shapes(z.c,.05),1))}))}});
const geo=o=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(o.p,3));g.setAttribute('normal',new BufferAttribute(o.n,3));g.setAttribute('uv',new BufferAttribute(o.u,2));if(o.x)g.setIndex(new BufferAttribute(o.x,1));for(const q of o.g)g.addGroup(q.start,q.count,q.materialIndex);return g};
const POSE={kutu:[1,0,0,0,1,0,0,0,1],isim:[1,0,0,0,1,0,0,0,1],dekor:[1,0,0,0,0,-1,0,1,0],kitap:[0,0,1,1,0,0,0,1,0]};
const NAT={hus:1,ceviz:1};
let sicakT;const sicak=()=>{if(sicakT)return sicakT;const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,74,6,64,64,92);g.addColorStop(0,'#fff1c9');g.addColorStop(.5,'#ffd27c');g.addColorStop(1,'#eda047');q.fillStyle=g;q.fillRect(0,0,128,128);sicakT=new CanvasTexture(c);sicakT.colorSpace=SRGBColorSpace;return sicakT};
export function make(host,{size,ratio,grain:D}={}){
 const r=new WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!!size,powerPreference:'high-performance'});r.outputColorSpace=SRGBColorSpace;r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1.08;r.shadowMap.enabled=true;r.shadowMap.type=PCFShadowMap;r.shadowMap.autoUpdate=false;
 r.setPixelRatio(ratio||Math.min(2,devicePixelRatio||1));if(host)host.append(r.domElement);
 const sc=new Scene(),cam=new PerspectiveCamera(26,1,1,9000),pm=new PMREMGenerator(r),env=new RoomEnvironment();sc.environment=pm.fromScene(env,.04).texture;sc.environmentIntensity=.42;pm.dispose();env.dispose?.();
 const sun=new DirectionalLight('#fff3e2',2.5),fill=new DirectionalLight('#dfe9ff',.35);sun.castShadow=true;sun.shadow.mapSize.setScalar(size||matchMedia('(min-width:900px)').matches?2048:1024);sun.shadow.radius=4;sun.shadow.normalBias=.35;sun.shadow.bias=-.0004;sc.add(sun,sun.target,fill);
 const floor=new Mesh(new PlaneGeometry(1,1),new ShadowMaterial({color:'#2b0f06',opacity:.27}));floor.receiveShadow=true;sc.add(floor);
 const T=textures(Math.min(8,r.capabilities.getMaxAnisotropy()),D),mats=new Map();
 const mat=(key,face,edge)=>{const k=key+face;if(mats.has(k))return mats.get(k);const n=NAT[key],gold=key==='altin',m=new MeshStandardMaterial({color:face,map:n?T.wood:T.paint,bumpMap:T.bump,bumpScale:n?.9:.35,roughness:gold?.36:n?.68:.52,metalness:gold?.55:0});const e=new MeshStandardMaterial({color:new Color(edge).lerp(new Color('#3a1c0c'),n?.35:.18),map:T.edge,roughness:.9});mats.set(k,[m,e]);return[m,e]};
 const burn=new Map(),eng=c=>{if(!burn.has(c))burn.set(c,new MeshStandardMaterial({color:c,roughness:1,side:BackSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return burn.get(c)};
 let model,ym=[],hay=null,secim=null,sj=-1,parts=[],lid,cen=new Vector3(),rad=100,box=new Box3(),info,base0=0,glow=[],esya=[],raf=0,dead=false;
 const cur={p:0,y:0,z:1,x:0,q:0,o:0,e:0},want={...cur},vel={p:0,y:0};let drag=false,look=[0,0],need=true,poseKey='';
 const free=()=>{if(!model)return;model.traverse(o=>o.geometry?.dispose());sc.remove(model);glow.forEach(g=>{sc.remove(g);g.dispose?.()});glow=[]};
 function set(K,paint,L){free();const s=K.s,TS=K.tess||tess(K);info=K;look=L;ym=[];hay=secim=null;model=new Group();lid=new Group();parts=[];const P=POSE[s.kind]||POSE.kutu,pose=new Matrix4().set(P[0],P[1],P[2],0,P[3],P[4],P[5],0,P[6],P[7],P[8],0,0,0,0,1);
  model.applyMatrix4(pose);
  K.parts.forEach((p,i)=>{const C=paint(p,i,NAT[s[p.col]||p.col]),g=geo(TS[i].a),U=new Vector3(...p.u),V=new Vector3(...p.v),N=new Vector3().crossVectors(U,V),uv=g.attributes.uv,gr=g.groups,ox=(i*137)%400,oy=(i*211)%300,flip=s.kind!=='kutu'&&!K.flat&&p.w.h>p.w.w*1.1; // damar parçanın uzun kenarı boyunca
   for(const q of gr){for(let k=q.start;k<q.start+q.count&&!K.uved;k++){const a=uv.getX(k),b=uv.getY(k);if(q.materialIndex===0)flip?uv.setXY(k,(b+ox)/210,(a+oy)/210):uv.setXY(k,(a+ox)/210,(b+oy)/210);else uv.setXY(k,a/20,(1-b)/s.t)}}
   const m=new Mesh(g,mat(s[p.col]||p.col,C[0],C[1])),G=new Group();m.castShadow=m.receiveShadow=true;G.add(m);
   if(TS[i].b){const e=new Mesh(geo(TS[i].b),eng(C[2]));e.position.z=-.03;e.receiveShadow=true;G.add(e)}
   for(const z of TS[i].y||[]){const e=new Mesh(geo(z.g),eng(C[2]));e.position.z=-.05;e.receiveShadow=true;e.userData.j=z.j;G.add(e);ym.push(e)}
   G.applyMatrix4(new Matrix4().makeBasis(U,V,N).setPosition(...p.o));G.updateMatrix();G.userData={yc:C[2],o:G.position.clone(),x:new Vector3(...p.ex).multiplyScalar(60)};parts.push(G);(p.g==='lid'?lid:model).add(G)});
  if(K.tess)K.uved=true;
  // Kesilmeyen eşya: pencerelerin arkasındaki ışık ve örnek telefon. Parçalar ayrılınca gizlenir
  esya=[];for(const q of K.props||[]){const G=new Group();if(q.isik){const l=new Mesh(new PlaneGeometry(q.w,q.h),new MeshBasicMaterial({map:sicak(),toneMapped:false,side:DoubleSide}));l.position.set(q.w/2,q.h/2,0);G.add(l)}
   else{const m=new Mesh(new ExtrudeGeometry(shapes(q.cut),{depth:q.kal,bevelEnabled:false,curveSegments:1}),new MeshStandardMaterial({color:'#1d1f24',roughness:.32,metalness:.35}));m.castShadow=m.receiveShadow=true;G.add(m);const[x,y,w,h]=q.ekran,l=new Mesh(new PlaneGeometry(w,h),new MeshStandardMaterial({color:'#33475c',roughness:.12,metalness:.1,side:DoubleSide}));l.position.set(x+w/2,y+h/2,-.15);G.add(l)}
   const U=new Vector3(...q.u),V=new Vector3(...q.v);G.applyMatrix4(new Matrix4().makeBasis(U,V,new Vector3().crossVectors(U,V)).setPosition(...q.o));model.add(G);esya.push(G)}
  const piv=K.piv&&!K.nook?K.piv:[0,0];lid.position.set(0,piv[0],piv[1]);for(const c of lid.children){c.position.y-=piv[0];c.position.z-=piv[1];c.userData.o.copy(c.position)}model.add(lid);
  if(K.nook){const w=s.W-2*s.t,h=s.H-2*s.t,c=document.createElement('canvas');c.width=64;c.height=128;const q=c.getContext('2d'),gr=q.createRadialGradient(32,50,4,32,64,78);gr.addColorStop(0,'#fff0c4');gr.addColorStop(.45,'#ffcf72');gr.addColorStop(1,'#d8832a');q.fillStyle=gr;q.fillRect(0,0,64,128);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;const l=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:t,toneMapped:false}));l.rotation.x=-Math.PI/2;l.position.set(s.W/2,s.t+.3,-s.H/2);l.rotation.x=Math.PI/2*-1;parts[0].userData.glow=l;model.add(l);
   // yerel eksende yukarı = -z ... poz dünyada çözülür
   for(const[f,I]of[[.36,1900],[.66,1300]]){const pl=new PointLight('#ffb45a',I,s.D*1.1,1.7);pl.position.set(s.W/2,s.D*f,0);model.add(pl);pl.userData.f=f;glow.push(pl)}}
  if(K.lamp)for(const[f,I]of[[.3,15000],[.7,11000]]){const pl=new PointLight('#ffb45a',I*K.lamp,s.H*1.5,1.6);pl.position.set(s.W/2,s.H*f,s.D/2);model.add(pl);glow.push(pl)}
  sc.add(model);model.updateMatrixWorld(true);box.makeEmpty();for(const g of parts)box.expandByObject(g);for(const g of esya)box.expandByObject(g);if(K.nook){const h=new Vector3();model.children.filter(c=>c.isPointLight).forEach(c=>{const w=box.getCenter(h).clone();w.y=box.min.y+s.H*.62;w.z=box.min.z+s.D*c.userData.f;c.position.copy(model.worldToLocal(w))});const l=parts[0].userData.glow,w=box.getCenter(h).clone();w.z=box.min.z+s.t+.4;const d=new Vector3(0,0,1);l.position.copy(model.worldToLocal(w));l.quaternion.copy(model.getWorldQuaternion(new Quaternion()).invert());}
  box.getCenter(cen);rad=box.getSize(new Vector3()).length()/2;const S=new Vector3(-.55,1.15,.95).normalize();sun.target.position.copy(cen);sun.position.copy(cen).addScaledVector(S,rad*4);fill.position.set(1,.3,-1);const c=sun.shadow.camera;c.left=c.bottom=-rad*1.9;c.right=c.top=rad*1.9;c.near=rad;c.far=rad*8;c.updateProjectionMatrix();sun.shadow.radius=5;
  const wall=!!K.flat;floor.scale.setScalar(rad*30);floor.rotation.set(wall?0:-Math.PI/2,0,0);floor.position.set(cen.x,wall?cen.y:box.min.y-.2,wall?box.min.z-.2:cen.z);poseKey='';need=true;
  Object.assign(want,{p:look[0],y:look[1],z:1,x:0,q:0});resize()}
 const quat=(p,y)=>new Quaternion().setFromRotationMatrix(new Matrix4().makeRotationX(p).multiply(new Matrix4().makeRotationY(y))).invert();
 const stag=(e,i)=>{const n=Math.max(1,parts.length-1),s=.55*(info.flat||info.rev||info.s.kind==='kitap'?n-i:i)/n,t=Math.max(0,Math.min(1,e*1.55-s));return t*t*(3-2*t)};
 const place=(o,e)=>{for(const g of esya)g.visible=e<.02;parts.forEach((g,i)=>g.position.copy(g.userData.o).addScaledVector(g.userData.x,stag(e,i)));const gl=parts[0].userData.glow;if(gl){gl.userData.o??=gl.position.clone();gl.position.copy(gl.userData.o).addScaledVector(parts[0].userData.x,stag(e,0))}lid.rotation.x=-o*1.75;model.updateMatrixWorld(true);const b=new Box3();for(const g of parts)b.expandByObject(g);return b};
 let F=[];const opn=()=>info.piv&&!info.nook?1:0;
 function fit(){const ty=Math.tan(cam.fov*Math.PI/360),tx=ty*cam.aspect;F=[[0,0],[1,0],[0,1]].map(([o,e])=>{const b=place(o*opn(),e),c=b.getCenter(new Vector3()),q=quat(look[0],look[1]-(info.s.kind==='kitap'?1.15*o:0)).invert();let d=0;for(let i=0;i<8;i++){const v=new Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).sub(c).applyQuaternion(q);d=Math.max(d,v.z+Math.abs(v.x)/tx,v.z+Math.abs(v.y)/ty)}return{c,d:d*1.1}});base0=F[0].d;poseKey=''}
 let W=0,H=0;function resize(){const b=size?{width:size.w||size,height:size.h||size}:host.getBoundingClientRect(),w=Math.round(b.width),h=Math.round(b.height);if(!w||!h)return;if(w!==W||h!==H){W=w;H=h;r.setSize(w,h,!size);cam.aspect=w/h}if(info)fit();need=true;kick()}
 function draw(){const c=cur,op=info.piv&&!info.nook?c.o:0,key=c.o.toFixed(4)+c.e.toFixed(4);
  if(key!==poseKey){poseKey=key;const b=place(op,c.e);if(!info.flat)floor.position.y=Math.min(box.min.y,b.min.y)-.2;r.shadowMap.needsUpdate=true}
  const q=quat(c.p,c.y-(info.s.kind==='kitap'?1.15*op:0)),m=k=>k===0?1-op*(1-c.e)-c.e:k===1?op*(1-c.e):c.e,ce=new Vector3();let d=0;F.forEach((f,i)=>{ce.addScaledVector(f.c,m(i));d+=f.d*m(i)});d/=c.z;cam.quaternion.copy(q);cam.position.set(c.x,c.q,d).applyQuaternion(q).add(ce);cam.near=Math.max(.5,d-rad*3);cam.far=d+rad*20;cam.updateProjectionMatrix();r.render(sc,cam)}
 // Yavaş cihazda hareket ederken çözünürlük düşer, durunca netleşir
 const full=r.getPixelRatio();let slow=0,low=1,ema=16;const res=v=>{if(Math.abs(r.getPixelRatio()-v)>.01){r.setPixelRatio(v);need=true}};
 let tw=null;const show=(fn,ms)=>{tw={fn,ms,t:0};kick()};
 let last=0;function tick(t){raf=0;if(dead||!info)return;if(last&&!size){ema+=(Math.min(120,t-last)-ema)*.15;if(ema>26){if(++slow>8&&low>.5){low=Math.max(.5,low*.75);slow=0;ema=16}}else slow=0;if(low<1)res(full*low)}const dt=Math.min(.05,(t-last)/1000||.016);last=t;let mov=false;
  if(!drag&&(Math.abs(vel.y)>.02||Math.abs(vel.p)>.02)){want.y+=vel.y*dt;want.p=Math.max(-1.5,Math.min(1.5,want.p+vel.p*dt));const k=Math.exp(-4.2*dt);vel.y*=k;vel.p*=k;mov=true}
  const k=1-Math.exp(-(drag?28:13)*dt);for(const n in cur){const d=want[n]-cur[n];if(Math.abs(d)>(n==='x'||n==='q'?.05:.0006)){cur[n]+=d*k;mov=true}else if(d){cur[n]=want[n];mov=true}}
  if(tw){if(drag){tw=null}else{tw.t+=dt*1000;const u=Math.min(1,tw.t/tw.ms);tw.fn(u,cur,want);mov=true;if(u===1)tw=null}}
  if(mov||need){need=false;draw()}if(mov||drag)raf=requestAnimationFrame(tick);else{last=0;ema=16;if(low<1&&r.getPixelRatio()<full){res(full);need=false;draw()}}}
 function kick(){if(!raf&&!dead)raf=requestAnimationFrame(tick)}
 const lim=()=>{const m=base0*Math.tan(cam.fov*Math.PI/360)*Math.max(0,1-1/want.z)*1.05;want.x=Math.max(-m*cam.aspect,Math.min(m*cam.aspect,want.x));want.q=Math.max(-m,Math.min(m,want.q))};
 // k kat yakınlaş; px,py verilirse o nokta yerinde kalır
 function zoom(k,px,py){const z=Math.max(.6,Math.min(6,want.z*k)),h=2*base0*Math.tan(cam.fov*Math.PI/360);if(px!=null&&H){const u=(px-W/2)/H*h,v=-(py-H/2)/H*h;want.x+=u*(1/want.z-1/z);want.q+=v*(1/want.z-1/z)}want.z=z;lim();kick()}
 function pan(dx,dy){const h=2*base0*Math.tan(cam.fov*Math.PI/360)/want.z/H;want.x-=dx*h;want.q+=dy*h;lim();kick()}
 // Yazı yerleştirme: parçaya dokunma noktası, seçim çerçevesi, sürüklenen kopya
 const ray=new Raycaster(),isin=(px,py)=>{ray.setFromCamera(new Vector2(px/W*2-1,1-py/H*2),cam);return ray};
 function pick(px,py){if(!info)return null;isin(px,py);const h=ray.intersectObjects(parts.map(g=>g.children[0]),false)[0];if(!h)return null;const i=parts.findIndex(g=>g.children[0]===h.object),p=parts[i].worldToLocal(h.point.clone());return{i,x:p.x,y:p.y,front:Math.abs(p.z)<.05}}
 function plane(i,px,py){isin(px,py);const m=parts[i].matrixWorld.clone().invert(),o=ray.ray.origin.clone().applyMatrix4(m),d=ray.ray.direction.clone().transformDirection(m);if(Math.abs(d.z)<.05)return null;const t=-o.z/d.z;return{x:o.x+d.x*t,y:o.y+d.y*t}}
 const px=()=>2*cam.position.distanceTo(cen)*Math.tan(cam.fov*Math.PI/360)/Math.max(1,H),sm=new LineBasicMaterial({color:'#e0202a',depthTest:false,transparent:true}),kare=(w,h,r)=>{const c=Math.cos(r),s=Math.sin(r),a=w/2+2,b=h/2+2,L=new LineLoop(new BufferGeometry().setFromPoints([[-a,-b],[a,-b],[a,b],[-a,b]].map(([x,y])=>new Vector3(x*c-y*s,x*s+y*c,0))),sm);L.renderOrder=9;return L};
 const sil=o=>{if(o){o.parent?.remove(o);o.traverse?.(q=>q.geometry?.dispose())}};
 function sel(j){sj=j;sil(secim);secim=null;const y=info?.yazi?.[j];if(y&&!hay){secim=kare(y.w,y.h,y.r*Math.PI/180);secim.position.set(y.x,y.y,-.4);parts[y.i].add(secim);secim.updateMatrixWorld()}need=true;kick()}
 // j. yazıyı i parçasında x,y'de göster; j<0 kopyayı kaldırır
 function ghost(j,i,x,y,dr=0){const Y=info?.yazi?.[j];if(!Y){sil(hay);hay=null;for(const m of ym)m.visible=true;need=true;kick();return}if(!hay){sil(secim);secim=null;hay=new Group();if(Y.ham.length)hay.add(new Mesh(new ShapeGeometry(shapes(Y.ham,.05),1)));hay.add(kare(Y.w,Y.h,Y.r*Math.PI/180));for(const m of ym)m.visible=m.userData.j!==j}if(hay.parent!==parts[i]){parts[i].add(hay);if(hay.children.length>1)hay.children[0].material=eng(parts[i].userData.yc)}hay.position.set(x,y,-.3);hay.rotation.z=dr*Math.PI/180;hay.updateMatrixWorld();need=true;kick()}
 // Parçanın sağ yönü ekranda kaç derece duruyor
 const aci=i=>{const m=parts[i].matrixWorld,a=new Vector3().applyMatrix4(m).project(cam),b=new Vector3(10,0,0).applyMatrix4(m).project(cam);return Math.atan2(-(b.y-a.y)*H,(b.x-a.x)*W)*180/Math.PI};
 return{aci,pick,plane,px,sel,ghost,show,stop(){tw=null},set,resize,zoom,pan,kick,want,cur,vel,canvas:r.domElement,get drag(){return drag},set drag(v){drag=v;kick()},snap(){Object.assign(cur,want);need=true;if(info)draw()},reset(){Object.assign(want,{p:look[0],y:look[1],z:1,x:0,q:0});vel.p=vel.y=0;kick()},ready:async()=>{try{await r.compileAsync(sc,cam)}catch{}},stats:()=>r.info.render,dispose(){dead=true;cancelAnimationFrame(raf);free();r.dispose();r.forceContextLoss()}}}
