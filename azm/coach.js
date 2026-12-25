/* مدرّب ثلاثي الأبعاد: مجسّم إنسان بعظام، والحركة محسوبة من مواضع اليدين والقدمين */
window.makeCoach=function(E,onload,onfail){
  const T=THREE,V=(x,y,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),rad=Math.PI/180,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  const cv=document.createElement('canvas'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,40);
  S.add(new T.HemisphereLight(0xfff6ee,0x8a4a3c,.75));
  const sun=new T.DirectionalLight(0xfff0dc,1.75);sun.position.set(2.4,4.2,3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-1.7,right:1.7,top:2.2,bottom:-1.5,near:1,far:10});sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sun.shadow.radius=5;S.add(sun);
  const rim=new T.DirectionalLight(0xcfe0ff,1.1);rim.position.set(-3,2.6,-3.4);S.add(rim);
  const C=c=>new T.Color(c).convertSRGBToLinear(),M=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:C(c),roughness:r,metalness:m});
  const mesh=(g,m,p=S)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const mat=new T.Group();S.add(mat);
  const floor=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShadowMaterial({opacity:.34}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
  const rug=mesh(new T.BoxGeometry(2.3,.014,.95),M(0x26315f,.95));rug.position.y=-.008;rug.castShadow=false;
  const steel=M(0xc9ced6,.3,.85),black=M(0x1f2126,.7),wood=M(0xd9a566,.6),navy=M(0x232c55,.75),wall=M(0xf0ddd0,.95);
  const bar=new T.Group();S.add(bar);{const c=mesh(new T.CylinderGeometry(.014,.014,1.7,16),steel,bar);c.rotation.x=Math.PI/2;for(const s of[-1,1])for(const[z,r,m,w]of[[.62,.21,black,.05],[.675,.17,black,.04],[.72,.03,steel,.05]]){const p=mesh(new T.CylinderGeometry(r,r,w,40),m,bar);p.rotation.x=Math.PI/2;p.position.z=s*z}}
  const dbs=[1,-1].map(()=>{const g=new T.Group();S.add(g);mesh(new T.CylinderGeometry(.015,.015,.2,14),steel,g);for(const y of[-.1,.1])mesh(new T.CylinderGeometry(.052,.052,.07,8),black,g).position.y=y;return g});
  const box=(w,h,d,x,y,z,m,g)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,g);o.position.set(x,y,z)};
  const props={chair:new T.Group(),bench:new T.Group(),wall:new T.Group()};
  box(.42,.04,.46,-.24,.43,0,wood,props.chair);box(.035,.42,.46,-.44,.68,0,wood,props.chair);for(const x of[-.42,-.07])for(const z of[-.2,.2])box(.035,.41,.035,x,.205,z,black,props.chair);
  box(1.2,.08,.28,-.32,.4,0,navy,props.bench);for(const x of[-.8,.12]){box(.05,.36,.05,x,.18,0,black,props.bench);box(.05,.03,.4,x,.015,0,black,props.bench)}
  box(.06,1.75,1.3,-.5,.875,0,wall,props.wall);for(const k in props)S.add(props[k]);

  let B=null,J={},rest={};const X=V(1,0,0),Z=V(0,0,1);
  const frame=(d,a)=>{const x=d.clone().normalize(),z=x.clone().cross(a).normalize(),y=z.clone().cross(x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
  const rot=(d0,a0,d,a)=>frame(d,a).multiply(frame(d0,a0).invert());
  const rz=a=>Q().setFromAxisAngle(Z,-a*rad),ax=(v,a)=>Q().setFromAxisAngle(v.clone().normalize(),a);
  const base=document.currentScript?.src||location.href;
  (async()=>{try{
    const r=await fetch('coach.bin');if(!r.ok)throw 0;const ab=await r.arrayBuffer(),hl=new DataView(ab).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,hl))),o=4+hl;
    for(const k in h.j)J[k]=V(...h.j[k]);
    const bones=h.bones.map(n=>{const b=new T.Bone();b.name=n;b.matrixAutoUpdate=false;S.add(b);return b}),inv=h.bones.map(n=>new T.Matrix4().makeTranslation(-J[n].x,-J[n].y,-J[n].z)),sk=new T.Skeleton(bones,inv);
    const tl=new T.TextureLoader(),tx=(f,s=1)=>new Promise((ok,no)=>tl.load(f,t=>{if(s)t.encoding=T.sRGBEncoding;t.anisotropy=4;ok(t)},0,no));
    const[skin,cn,cao,shoes,hair,brows,lash,eyes]=await Promise.all([tx('skin.jpg'),tx('cloth_n.jpg',0),tx('cloth_ao.jpg',0),tx('shoes.jpg'),tx('hair.png'),tx('brows.png'),tx('lash.png'),tx('eyes.jpg')]);
    const P=o=>new T.MeshStandardMaterial({skinning:true,...o});
    const mats={skin:P({map:skin,color:C(0xe8c4a8),roughness:.56}),shirt:P({color:C(0xf6f4f0),map:cao,normalMap:cn,normalScale:new T.Vector2(1.3,1.3),roughness:.9,side:2}),shorts:P({color:C(0x27316a),map:cao,normalMap:cn,roughness:.85,side:2}),shoes:P({map:shoes,color:C(0xffffff),roughness:.6}),hair:P({map:hair,color:C(0x6b5a50),roughness:.6,transparent:false,alphaTest:.5,side:2}),brows:P({map:brows,color:C(0x3a2a22),transparent:true,depthWrite:false,roughness:.9}),lash:P({map:lash,transparent:true,depthWrite:false,side:2}),eyes:P({map:eyes,roughness:.12})};
    for(const k of['hair','eyes'])mats[k].onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a=1.;')};
    const soft=P({map:hair,color:C(0x6b5a50),roughness:.6,transparent:true,depthWrite:false,side:2});
    for(const p of h.parts){if(!mats[p.n])continue;const g=new T.BufferGeometry(),q=new Int16Array(ab,o+p.p,p.v*3),n=new Int8Array(ab,o+p.N,p.v*4),f=new Float32Array(p.v*3),nn=new Float32Array(p.v*3);
      for(let i=0;i<f.length;i++)f[i]=q[i]/16000;for(let i=0;i<p.v;i++)for(let k=0;k<3;k++)nn[i*3+k]=n[i*4+k]/127;
      g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(nn,3));g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(ab,o+p.u,p.v*2),2,true));
      g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(ab,o+p.s,p.v*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(ab,o+p.w,p.v*4),4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(ab,o+p.x,p.i),1));
      const m=new T.SkinnedMesh(g,mats[p.n]);m.frustumCulled=false;m.castShadow=!['lash','brows','eyes'].includes(p.n);m.receiveShadow=true;m.renderOrder=p.n==='lash'?2:p.n==='brows'?1:0;if(p.n==='shirt'||p.n==='shorts')mats[p.n].shadowSide=2;m.name=p.n;S.add(m);m.bind(sk,new T.Matrix4());if(p.n==='hair'){const e=new T.SkinnedMesh(g,soft);e.frustumCulled=false;e.renderOrder=3;S.add(e);e.bind(sk,new T.Matrix4())}}
    const d=(a,b)=>J[b].clone().sub(J[a]);
    for(const s of'LR'){const g=s==='R'?1:-1,d1=d('ua'+s,'fa'+s),d2=d('fa'+s,'hand'+s),q=d2.clone().negate(),u=d1.clone().normalize();q.addScaledVector(u,-q.dot(u)).normalize();
      const t1=d('thigh'+s,'shin'+s),t2=d('shin'+s,'foot'+s),hv=d('hand'+s,'fing1'+s),th=d('pky'+s,'idx'+s);
      rest[s]={g,d1,d2,an:d1.clone().cross(q).normalize(),t1,t2,ln:t1.clone().cross(X).normalize(),l:[d1.length(),d2.length(),t1.length(),t2.length()],hv,th}}
    B=Object.fromEntries(bones.map(b=>[b.name,b]));onload&&onload();
  }catch(e){onfail&&onfail(e)}})();

  const setB=(n,p,q,s)=>{B[n].matrix.compose(p,q,s||V(1,1,1));B[n].matrixWorldNeedsUpdate=true};
  const ik=(a,t,pole,l1,l2)=>{const d=t.clone().sub(a),L=cl(d.length(),.14,l1+l2-.0015);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),q=pole.clone().addScaledVector(d,-pole.dot(d));if(q.lengthSq()<1e-5)q.set(0,0,1);q.normalize();return[a.clone().addScaledVector(d,x).addScaledVector(q,h),a.clone().addScaledVector(d,L),q]};
  const spine=(P,w,t,n,tw=0)=>{const o={hips:[P,rz(w)]};let pr='hips';for(const[k,a,y]of[['sp1',w+(t-w)*.3,.2],['sp2',w+(t-w)*.65,.5],['chest',t,1],['neck',t+(n-t)*.5,.4],['head',n,0]]){const[pp,pq]=o[pr];o[k]=[J[k].clone().sub(J[pr]).applyQuaternion(pq).add(pp),rz(a).multiply(Q().setFromAxisAngle(V(0,1,0),tw*y))];pr=k}return o};
  const DY=.015,cache={};
  const norm=ex=>ex.fr.map(f=>{const b=ex.fr[0],q={...b,...f};if(f.h){q.H=null;if(!f.hL&&!b.hL)q.HL=null}if(f.H)q.h=null;
    const L=ex.per?b:q,t=q.t,w=q.w??t,n=q.n??t,sp=spine(V(q.p[0],q.p[1]+DY),w,t,n),m=(v,g)=>[v[0],v[1],v[2]*g];
    const hand=(H,h,g)=>{if(H)return m(H,g);const s=g>0?'R':'L',p=J['ua'+s].clone().sub(J.chest).applyQuaternion(sp.chest[1]).add(sp.chest[0]);return[p.x+h[0],p.y+h[1],g*(.19+h[2])]};
    return[q.p[0],q.p[1]+DY,w,t,n,...hand(q.H,q.h,1),...(ex.per&&!f.hL&&!f.HL?hand(b.HL||b.H,b.hL||b.h,-1):hand(q.HL||q.H,q.hL||q.h,-1)),...m(q.f,1),...m(q.fL||L.f,-1),...m(q.k,1),...m(q.kL||L.k,-1),...m(q.e,1),...m(q.eL||L.e,-1),q.o,q.oL??L.o]});
  const pose=(id,ph,now)=>{
    const ex=E[id],F=cache[id]||(cache[id]=norm(ex)),n=F.length;let u=((ph%1)+1)%1,q;
    if(n===2&&!ex.per&&ex.u==='r'){const k=u<.48?u/.48:u<.56?1:u<.94?1-(u-.56)/.38:0,e=k*k*(3-2*k);q=F[0].map((v,j)=>v+(F[1][j]-v)*e)}
    else{const x=u*n,i=Math.floor(x)%n,f=x-Math.floor(x);
      if(n>2&&!ex.per){const g=j=>F[(i+j+n)%n],a=g(-1),b=g(0),c=g(1),d=g(2);q=b.map((v,j)=>.5*(2*v+(c[j]-a[j])*f+(2*a[j]-5*v+4*c[j]-d[j])*f*f+(3*v-a[j]-3*c[j]+d[j])*f*f*f))}
      else{const e=f*f*(3-2*f),b=F[(i+1)%n];q=F[i].map((v,j)=>v+(b[j]-v)*e)}}
    const v=i=>V(q[i],q[i+1],q[i+2]),up=Math.abs(q[3])<35,tw=up&&ex.per?cl((q[5]-q[8])*.55,-.35,.35):0,P=V(q[0],q[1]+(ex.per&&ex.u==='s'&&up?Math.abs(Math.sin(u*Math.PI*2))*.022:0));
    const sp=spine(P,q[2],q[3],q[4]+Math.sin(now*.9)*1.2,tw),br=1+Math.sin(now*2.1)*.012;
    for(const k in sp)setB(k,sp[k][0],sp[k][1],k==='chest'?V(br,1,1+(br-1)*.4):0);
    const cq=sp.chest[1],cp=sp.chest[0],dn=V(0,1,0).applyQuaternion(cq),grip=[];
    [['R',1,v(5),v(11),v(17),v(23),q[29]],['L',-1,v(8),v(14),v(20),v(26),q[30]]].forEach(([s,g,H,Ft,kp,ep,o],si)=>{
      const r=rest[s],s0=J['ua'+s].clone().sub(J.chest).applyQuaternion(cq).add(cp),el=cl(H.clone().sub(s0).dot(dn)/.5,0,1),fw=cl(H.clone().sub(s0).dot(X.clone().applyQuaternion(cq))/.5,-1,1);
      const kq=cq.clone().multiply(ax(X,-g*el*.42)).multiply(ax(V(0,1,0),g*fw*.16)),kp0=J['clav'+s].clone().sub(J.chest).applyQuaternion(cq).add(cp),sh=J['ua'+s].clone().sub(J['clav'+s]).applyQuaternion(kq).add(kp0);setB('clav'+s,kp0,kq);
      const[eb,wr,pq]=ik(sh,H,ep,r.l[0],r.l[1]),d1=eb.clone().sub(sh),d2=wr.clone().sub(eb),an=d1.clone().cross(pq).normalize(),uq=rot(r.d1,r.an,d1,an),fq=rot(r.d2,r.an,d2,an);
      setB('ua'+s,sh,uq);setB('fa'+s,eb,fq);
      const f2=d2.clone().normalize(),fl=ex.hm==='flat'?1:ex.hm==='fl'?cl((.24-wr.y)/.1,0,1):0;let t=ex.th?V(ex.th[0],ex.th[1],ex.th[2]*g):pq.clone().negate();
      let hq=rot(r.hv,r.th,f2,t);if(fl)hq.slerp(rot(r.hv,r.th,V(1,0,.12*g),V(-.12,0,-g)),fl);
      const rel=fq.clone().invert().multiply(hq),a0=r.d2.clone().normalize(),pr=a0.dot(V(rel.x,rel.y,rel.z)),tws=Q().set(a0.x*pr,a0.y*pr,a0.z*pr,rel.w).normalize();setB('fb'+s,J['fb'+s].clone().sub(J['fa'+s]).applyQuaternion(fq).add(eb),fq.clone().multiply(Q().slerp(tws,.55)));
      setB('hand'+s,wr,hq);
      const hold=ex.bar||ex.db,c=fl>.5?[-.12,-.1]:hold?[1.05,1.35]:ex.per&&ex.u==='s'?[.8,1]:[.22,.3],tx=r.th.clone().applyQuaternion(hq).normalize(),fx=r.hv.clone().applyQuaternion(hq).normalize(),pn=tx.clone().cross(fx).multiplyScalar(g).normalize();
      const at=(n,p,pp,pq)=>J[n+s].clone().sub(J[p+s]).applyQuaternion(pq).add(pp),k1=at('fing1','hand',wr,hq),q1=ax(tx,g*c[0]).multiply(hq),k2=at('fing2','fing1',k1,q1),q2=ax(tx,g*(c[0]+c[1])).multiply(hq);setB('fing1'+s,k1,q1);setB('fing2'+s,k2,q2);
      const tc=hold?.75:fl>.5?0:.3,h1=at('th1','hand',wr,hq),g1=ax(fx,-g*tc).multiply(hq),h2=at('th2','th1',h1,g1);setB('th1'+s,h1,g1);setB('th2'+s,h2,ax(tx,g*tc*.6).multiply(g1));
      const gp=k1.clone().addScaledVector(pn,.036).addScaledVector(fx,.012);grip.push(gp);dbs[si].visible=!!ex.db;if(ex.db){dbs[si].position.copy(gp);dbs[si].quaternion.setFromUnitVectors(V(0,1,0),tx)}
      const hj=J['thigh'+s].clone().sub(J.hips).applyQuaternion(sp.hips[1]).add(P);Ft.y+=DY;
      const[kn,an2,kq2]=ik(hj,Ft,kp,r.l[2],r.l[3]),t1=kn.clone().sub(hj),t2=an2.clone().sub(kn),ln=t1.clone().cross(kq2).normalize();
      setB('thigh'+s,hj,rot(r.t1,r.ln,t1,ln));setB('shin'+s,kn,rot(r.t2,r.ln,t2,ln));
      const yaw=Math.abs(o)<60?cl(-Math.atan2(kp.z,Math.max(.3,kp.x)),-.8,.8)*(kp.x>.3?1:0):0,ft=ax(Z,o*rad).multiply(ax(V(0,1,0),yaw));setB('foot'+s,an2,ft);
      const tp=J['toe'+s].clone().sub(J['foot'+s]).applyQuaternion(ft).add(an2),toes=o<-12&&o>-100&&an2.y<.32;setB('toe'+s,tp,toes?ax(Z,Math.max(o,-8)*rad*cl((tp.y-.03)/.1,0,1)).multiply(ax(V(0,1,0),yaw)):ft);
    });
    bar.visible=!!ex.bar;if(ex.bar){bar.position.copy(grip[0]).add(grip[1]).multiplyScalar(.5);bar.position.z=0;if(id==='bbsquat'){const b=V(-.075,.335,0).applyQuaternion(cq).add(cp);bar.position.copy(b)}}
    for(const k in props)props[k].visible=ex.prop===k;rug.visible=ex.v[1]<1.2;
  };
  let yaw=0,drag=null,w=0,h=0,sy=0;
  cv.addEventListener('pointerdown',e=>{drag=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(_){}} );
  cv.addEventListener('pointermove',e=>{if(drag!==null){yaw-=(e.clientX-drag)*.01;drag=e.clientX}});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
  cv.setAttribute('role','img');
  return{cv,S,get ok(){return!!B},reset(){yaw=sy=0},draw(id,ph,opt={}){
    const p=cv.parentElement;if(!p||!p.clientWidth||!B)return;
    if(p.clientWidth!==w||p.clientHeight!==h){w=p.clientWidth;h=p.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
    sy+=(yaw-sy)*.18;pose(id,ph,opt.now??performance.now()/1000);
    const[sw,shh,cx,cy]=E[id].v,t=Math.tan(14*rad),D=Math.max(shh/2/t,sw/2/(t*cam.aspect))*1.03+.3,an=(E[id].cam??.55)+sy;
    cam.position.set(cx+Math.sin(an)*D,cy+D*(shh<1.3?.24:.11),Math.cos(an)*D);cam.lookAt(cx,cy,0);if(opt.eye){cam.position.set(...opt.eye);cam.lookAt(...opt.at)}R.render(S,cam)}};
};
