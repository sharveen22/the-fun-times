import * as T from './three.module.min.js';
const Q=new URLSearchParams(location.search),ISSUE=Math.min(4,Math.max(1,parseInt(Q.get('issue'))||1)),VB=Q.get('v')==='b',LIGHT=Q.get('ed')==='light',DIR=LIGHT?`print/${ISSUE}/`:`issues/${ISSUE}/`,F=p=>p===10&&VB?'10b':p;
const ALTS=[["Cover, issue 1: A free prize awaits, treasure hunt. Player Three, The Signal. Riddle and secret letter 1", "Comic: Player Three part 1, The Signal, gold coin 1, predict the plot and Brainrot Report", "Word Wars: word ladders, hidden animals, word snake, picture puzzles", "Code Room: number code joke, crew message and pun factory", "Sharp Eyes: lava maze with gold coin 2, spot the difference, shadow match, picture puzzles", "Ranked Run board game, squares 1 to 30, question squares and scoreboard", "Quick games: hangman, SOS, letter S, sprouts, bonus riddle and picture puzzles", "Logic Lab: mini sudoku, magic triangle, slime finder with gold coin 3", "Number Crunch: crack the safe, make 24, how many squares with gold coin 4", "Duo Mission: Radio Link", "Your Turn: Buffer comic, send it in with QR code, prize and tell us anything", "The Vault: vault door, treasure hunt prize claim, sticker club and answers"], ["Cover, issue 2: Player Three, Glitch. Riddle and secret letter 1", "Comic: Player Three part 2, Glitch", "Word Wars: word ladders, hidden animals, word snake", "Code Room: shift code joke, crew message, robot sum", "Sharp Eyes: lava maze, spot the difference, count the blocks", "Vault Hunt battle game, player 1", "Vault Hunt battle game, player 2, and bonus riddle", "Logic Lab: mini sudoku, magic triangle, city skyline", "Number Crunch: crack the safe, make 24, who won the race, seesaw sums", "Duo Mission: Split Safe", "Your Turn: Buffer comic, competitions, suggestion box and entry slip", "The Vault: password, sticker club, mind hack and answers"], ["Cover, issue 3: Player Three, Shadow. Riddle and secret letter 1", "Comic: Player Three part 3, Shadow", "Word Wars: word ladders, hidden animals, word snake", "Code Room: pigpen code joke, crew message, mirror message", "Sharp Eyes: lava maze, spot the difference, super close-up", "Box Battle game board", "Box Battle rematch board and bonus riddle", "Logic Lab: mini sudoku, magic triangle, six crowns", "Number Crunch: crack the safe, make 24, move one stick, slime jugs", "Duo Mission: Describe It", "Your Turn: Buffer comic, competitions, suggestion box and entry slip", "The Vault: password, sticker club, mind hack and answers"], ["Cover, issue 4: Player Three, Reboot. Riddle and secret letter 1", "Comic: Player Three part 4, Reboot", "Word Wars: word ladders, hidden animals, word snake", "Code Room: grid code joke and crew message", "Sharp Eyes: lava maze, spot the difference, what comes next", "Escape the Tower board game, floors 1 to 20", "Escape the Tower board game, floors 21 to 40, question cards and bonus riddle", "Logic Lab: mini sudoku, magic triangle, night bridge", "Number Crunch: crack the safe, make 24, camping trip, seesaw sums", "Duo Mission: Split Alibi", "Your Turn: Buffer comic, competitions, suggestion box and entry slip", "The Vault: password, sticker club, mind hack and answers"]];
const ALT=ALTS[ISSUE-1].map((a,k)=>k===9?a+(VB?', version B':', version A'):a);
const $=s=>document.getElementById(s),N=12,L=6,W=1,H=2715/2064,PI=Math.PI;
const view=$('view'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,mix=(a,b,t)=>a+(b-a)*t;

// ---------- printing uses the clean, bright pages ----------
let printReady=null;
const loadPrint=()=>printReady||=Promise.all(ALT.map((a,k)=>{const i=new Image();i.src=`${DIR}pages/${F(k+1)}.jpg?v=7`;i.alt=`Page ${k+1}. ${a}`;$('paper').append(i);return i.decode().catch(()=>{})}));
$('print').onclick=()=>loadPrint().then(()=>print());
addEventListener('beforeprint',loadPrint);

let gl;
try{gl=new T.WebGLRenderer({antialias:true,alpha:false})}catch(e){document.body.classList.add('flat');loadPrint()}
if(gl)start();

function start(){
gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;view.append(gl.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,40);scene.background=new T.Color(0x4a3220);
// light from a window on the upper left
const sky=new T.HemisphereLight(0xffffff,0xc9b8a4,PI*.58);sky.position.set(0,0,1);scene.add(sky);
const sun=new T.DirectionalLight(0xfffaf2,PI*.58);sun.position.set(-2.6,2.2,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-2.3,right:2.3,top:2,bottom:-2,near:1,far:12});sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sun.shadow.radius=5;scene.add(sun);
const loader=new T.TextureLoader(),an=gl.capabilities.getMaxAnisotropy();
const tex=(u,done)=>{const t=loader.load(u,()=>{done&&done();kick()});t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;return t};
const tt=tex('table.jpg');tt.wrapS=tt.wrapT=T.MirroredRepeatWrapping;tt.repeat.set(2.2,2.2);
const table=new T.Mesh(new T.PlaneGeometry(14,10.5),new T.MeshLambertMaterial({map:tt}));table.position.z=-.012;table.receiveShadow=true;scene.add(table);

// ---------- six leaves of paper, each a bendable grid ----------
const NU=36,NV=28,leaves=[];
const book=new T.Group();scene.add(book);
for(let i=0;i<L;i++){
  const n=(NU+1)*(NV+1),pos=new Float32Array(n*3),uv=new Float32Array(n*2),uvb=new Float32Array(n*2),ix=[];
  for(let v=0;v<=NV;v++)for(let u=0;u<=NU;u++){const k=v*(NU+1)+u;uv[k*2]=u/NU;uvb[k*2]=1-u/NU;uv[k*2+1]=uvb[k*2+1]=1-v/NV;
    if(u<NU&&v<NV){const a=k,b=k+1,c=k+NU+1,d=c+1;ix.push(a,c,b,b,c,d)}}
  const P=new T.BufferAttribute(pos,3),Nn=new T.BufferAttribute(new Float32Array(n*3),3),mk=q=>{const g=new T.BufferGeometry();g.setAttribute('position',P);g.setAttribute('normal',Nn);g.setAttribute('uv',new T.BufferAttribute(q,2));g.setIndex(ix);return g};
  const mat=side=>new T.MeshLambertMaterial({color:0xdcd8cc,side,shadowSide:T.DoubleSide});
  const f=new T.Mesh(mk(uv),mat(T.FrontSide)),b=new T.Mesh(mk(uvb),mat(T.BackSide));
  f.castShadow=f.receiveShadow=b.receiveShadow=true;f.frustumCulled=b.frustumCulled=false;book.add(f,b);
  leaves.push({P,Nn,f,b,g:f.geometry,seed:i*1.7,w:W*(1-.0035*((i*37%5)/5)),dy:((i*53%7)/7-.5)*.006,tex:[0,0]});
}
function need(p){if(p<1||p>N)return;const l=leaves[(p-1)>>1],s=(p-1)&1;if(l.tex[s])return;l.tex[s]=1;const t=tex(`${DIR}tex/${F(p)}.jpg?v=7`,()=>{const m=(s?l.b:l.f).material;m.map=t;m.color.set(0xffffff);m.needsUpdate=true})}

/* State, all animated:
   fold  1 = folded in half, 0 = unfolded
   open  how many leaves lie on the left (0..6), fractional while one is turning
   shift where the spine sits, so a closed paper stays in the middle */
const st={fold:1,open:0,cx:0,cy:0,zoom:1};
const prof=()=>({x:new Float32Array(NU+1),z:new Float32Array(NU+1),a:new Float32Array(NU+1)}),PR=prof(),PL=prof();
const under=(p,x)=>{x=Math.abs(x);let i=1;while(i<NU&&p.x[i]<x)i++;const a=p.x[i-1],b=p.x[i];return mix(p.z[i-1],p.z[i],clamp((x-a)/Math.max(1e-6,b-a)))};
function shape(){
  const k=Math.floor(st.open+1e-6),t=clamp(st.open-k),mid=Math.sin(PI*t);
  // opening up: the closed paper lifts on its spine, then both halves fall open to the left and right together.
  // closing at the back page is the same thing in reverse.
  const first=k===0&&t>0,lastL=k===L-1&&t>0,arms=first||lastL,q_=lastL?1-t:t;
  const up=arms?(q_<.40?ease(q_/.40):1-Math.pow(clamp((q_-.40)/.60),2)*(3-2*clamp((q_-.40)/.60))):0;
  const sp=clamp((q_-.30)/.30),part=sp*sp*(3-2*sp),breathe=mid*.07;
  const wide=up,liftR=first?up*1.12:lastL?0:breathe,liftL=lastL?up*1.12:first?0:breathe;
  const du=1/NU,ib=clamp(Math.min(st.open,L-st.open)); // flat when closed, humped when open
  // resting shape of the stack on each side; every sheet in a stack follows it
  for(const [P,lift] of [[PR,liftR],[PL,liftL]])for(let u=0;u<=NU;u++){const q=u*du,hump=.42*Math.exp(-q*7)-.075*Math.exp(-Math.pow((q-.55)/.35,2));
    P.a[u]=hump*ib*(1-wide)+lift*(1-.30*q)+.010*Math.sin(q*7)*ib;
    if(u){P.x[u]=P.x[u-1]+Math.cos(P.a[u])*du;P.z[u]=Math.max(0,P.z[u-1]+Math.sin(P.a[u])*du)}}
  for(let i=0;i<L;i++){const l=leaves[i],p=l.P.array;
    const isT=i===k&&t>0,left=i<k;
    const depth=left?k-1-i:i-k-(t>0?1:0);      // how far under the top sheet
    const vis=isT||depth<3;l.f.visible=l.b.visible=vis;if(!vis)continue;
    for(let v=0;v<=NV;v++){
      const vv=v/NV;let x=0,z=0,th=0;
      if(isT){const tv=clamp(t*1.16-.16*(1-vv));th=(first?part:lastL?1-part:ease(tv))*PI}
      for(let u=0;u<=NU;u++){const s=u*du;let a;
        const rR=isT&&lastL?PL.a[u]:PR.a[u],rL=PI-(isT&&first?PR.a[u]:PL.a[u]);
        if(isT){const w=arms?th/PI:ease(clamp(th/PI));a=mix(rR,rL,w)+Math.sin(th)*((s-.38)*(arms?.25:1.5)+.10*Math.sin(s*5+vv*3.2))}
        else a=left?rL:rR;
        if(u){x+=Math.cos(a)*du*l.w;z+=Math.sin(a)*du*l.w}
        const o=(v*(NU+1)+u)*3,top=.012-.004*(isT?0:depth+(t>0?1:0));
        if(isT)z=Math.max(z,under(x>=0?PR:PL,x));
        // paper is never perfectly flat
        const wob=.0035*Math.sin(Math.abs(x)*5.1+vv*3.7)*Math.sin(vv*4.3+1)+.0022*Math.sin(Math.abs(x)*11+vv*7);
        p[o]=x;p[o+1]=(.5-vv)*H+l.dy;p[o+2]=Math.max(0,z)+top+wob*.9+.0045*Math.exp(-Math.pow((vv-.5)/.018,2));
      }}
    // folded in half: the bottom half swings round behind the top half
    if(st.fold>0){const f=st.fold*PI,r=.012+.004*(L-i)/L,c=Math.cos(f),sn=Math.sin(f);
      for(let q=0;q<p.length;q+=3){const y=p[q+1];if(y<0){const d=-y,arc=r*f,z0=p[q+2];
          if(d<arc){const g=d/r;p[q+1]=-(r)*Math.sin(g);p[q+2]=z0-r*(1-Math.cos(g))}
          else{const e=d-arc;p[q+1]=-(r*Math.sin(f)+e*c);p[q+2]=-r*(1-Math.cos(f))-e*sn+z0*c}}
        p[q+2]+=.045*st.fold+Math.sin(f)*H*.5}}
    l.P.needsUpdate=true;l.g.computeVertexNormals();
    l.b.geometry.attributes.normal=l.g.attributes.normal;
  }
  book.position.x=st.open<=1?-W/2*(1-ease(clamp(st.open))):st.open>=L-1?W/2*ease(clamp(st.open-L+1)):0;
  book.position.z=wide*.02;
}

// ---------- steps ----------
let one=false,steps=[],at=0,anim=null;
function layout(){
  const w=view.clientWidth,h=view.clientHeight,was=one;one=w<h*1.02;gl.setSize(w,h,false);cam.aspect=w/h;
  const pg=steps[at]?.p||[1];steps=[{fold:1,open:0,p:[1],folded:true}];
  if(one)for(let p=1;p<=N;p++)steps.push({fold:0,open:p>>1,p:[p]});
  else for(let k=0;k<=L;k++)steps.push({fold:0,open:k,p:k===0?[1]:k===L?[N]:[k*2,k*2+1]});
  if(at)at=Math.max(1,steps.findIndex((s,i)=>i&&s.p.includes(pg[0])));
}
function aim(s){ // where the camera looks for a step
  const closed=s.open===0||s.open===L,one_=one||closed;
  const cx=closed?0:one?(s.p[0]%2?W/2:-W/2):0,cy=s.folded?H*.25:0;
  const w=(one_?1:2)*W*1.045,h=(s.folded?H*.5:H)*1.04;
  const vw=view.clientWidth,vh=view.clientHeight,room=(vh-(one?116:112))/vh;
  const tan=Math.tan(cam.fov*PI/360),d=Math.max(h/room/(2*tan),w/(2*tan*cam.aspect));
  return{cx,cy,d:Math.max(d,s.folded?2.75:0)};
}
function place(a){const tilt=.16;cam.position.set(a.cx,a.cy-Math.sin(tilt)*a.d-.0,Math.cos(tilt)*a.d);cam.up.set(0,1,0);cam.lookAt(a.cx,a.cy-.02*a.d*.5,0);cam.updateProjectionMatrix()}
let now_;
function ui(){const s=steps[at];$('prev').disabled=at===0;$('next').disabled=at===steps.length-1;$('next').textContent=at===0?'Open':'Next';
  $('where').textContent=s.folded?'Folded up':s.p.length>1?`Pages ${s.p[0]} and ${s.p[1]}`:`Page ${s.p[0]} of ${N}`;
  $('tip').textContent=s.folded?'Tap the paper to open it!':'Tap a page to make it bigger!';
  view.setAttribute('aria-label',s.folded?'The Fun Times newspaper, folded in half on a table':s.p.map(p=>`Page ${p}. ${ALT[p-1]}`).join(' '));
  for(const p of s.p){need(p);for(let q=p-3;q<=p+5;q++)need(q)}}
let queue=0;
function go(d){if(anim){queue=d;return}const to=at+d;if(to<0||to>=steps.length)return;
  const a={...st},A0={...now_},from=steps[at];at=to;const s=steps[to],A1=aim(s);ui();
  const turn=from.open!==s.open,unf=from.fold!==s.fold,ms=calm?1:unf?1500:turn?(s.open<=1&&from.open<=1||Math.max(s.open,from.open)===L?2300:1250):520;
  anim={t0:performance.now(),ms,f(t){const e=unf?ease(t):t;st.fold=mix(a.fold,s.fold,e);st.open=mix(a.open,s.open,turn?(t<.5?2*t*t:1-2*(1-t)*(1-t))*.35+t*.65:0);if(!turn)st.open=s.open;
    const c=ease(t);now_={cx:mix(A0.cx,A1.cx,c),cy:mix(A0.cy,A1.cy,c),d:mix(A0.d,A1.d,c)+(unf?Math.sin(PI*t)*.9:turn?Math.sin(PI*t)*(ms>2000?.75:.22):0)};
    if(t>=1){st.fold=s.fold;st.open=s.open;now_=A1}}};kick()}
let req=0;
const kick=()=>{req||=requestAnimationFrame(frame)};
function frame(n){req=0;if(anim){const t=clamp((n-anim.t0)/anim.ms);anim.f(t);if(t>=1){anim=null;if(queue){const q=queue;queue=0;go(q)}}}
  draw();if(anim)kick()}
function draw(){shape();place(now_);gl.render(scene,cam)}

$('next').onclick=()=>go(1);$('prev').onclick=()=>go(-1);
addEventListener('keydown',e=>{if($('zoom').open)return;if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if((e.key==='Enter'||e.key===' ')&&document.activeElement===view){e.preventDefault();steps[at].folded?go(1):big(steps[at].p[0],0,0)}});
let x0=null,y0=0;
view.addEventListener('pointerdown',e=>{x0=e.isPrimary&&(!window.visualViewport||visualViewport.scale<1.05)?e.clientX:null;y0=e.clientY});
view.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)return go(dx<0?1:-1);if(Math.hypot(dx,dy)<12)tap(e)});
view.addEventListener('pointercancel',()=>x0=null);
const ray=new T.Raycaster();
function tap(e){if(anim)return;const r=view.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
  const s=steps[at],m=[];for(const p of s.p){const l=leaves[(p-1)>>1];l.g.computeBoundingSphere();l.b.geometry.computeBoundingSphere();m.push((p-1)&1?l.b:l.f)}
  const h=ray.intersectObjects(m)[0];if(!h)return;if(s.folded)return go(1);big(s.p[m.indexOf(h.object)],h.uv.x,1-h.uv.y)}
function big(p,fx,fy){const im=$('scroll').firstChild;im.src=`${DIR}pages/${F(p)}.jpg?v=7`;im.alt=`Page ${p}. ${ALT[p-1]}`;$('zoom').showModal();
  const c=$('scroll'),put=()=>{c.scrollLeft=fx*im.offsetWidth-c.clientWidth/2;c.scrollTop=fy*im.offsetHeight-c.clientHeight/2};im.decode().then(put,put)}
$('close').onclick=$('scroll').firstChild.onclick=()=>$('zoom').close();
function resize(){layout();anim=null;Object.assign(st,{fold:steps[at].fold,open:steps[at].open});now_=aim(steps[at]);ui();kick()}
new ResizeObserver(resize).observe(view);resize();
}
