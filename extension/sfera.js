(() => {
'use strict';
const root=document.documentElement;
if(document.getElementById('priboy-shell'))return;
const host=document.createElement('div');
host.id='priboy-shell';
const shadow=host.attachShadow({mode:'closed'});
const $=selector=>shadow.querySelector(selector);
const on=document.createElement('button');
on.id='priboy-on';
on.textContent='> Включить onewayticket';
on.hidden=true;
document.body.append(on);

const paths={
 lyrics:'M6 4H18Q21 4 21 7V14Q21 17 18 17H11L6 21V17Q3 17 3 14V7Q3 4 6 4ZM7.5 9H16.5M7.5 12.5H14',
 expand:'M4 14V20H10M4 20L11 13M14 4H20V10M20 4L13 11',
 share:'M8 11L16 6M8 13L16 18M8 12A3 3 0 1 1 2 12A3 3 0 1 1 8 12M22 5A3 3 0 1 1 16 5A3 3 0 1 1 22 5M22 19A3 3 0 1 1 16 19A3 3 0 1 1 22 19',
 dots:'M12 4v1M12 11.5v1M12 19v1',
 prev:'M5 5V19M19 5L8 12L19 19Z',next:'M19 5V19M5 5L16 12L5 19Z',
 resume:'M7 4L20 12L7 20Z',pause:'M6 5H10V19H6ZM14 5H18V19H14Z',
 terminal:'M3 5L10 12L3 19',
 stats:'M4 20V14M10 20V4M16 20V10M22 20V7',
 gear:'M10 2H14L14.7 4.5L16.3 5.2L18.6 4L21 6.5L19.8 8.8L20.5 10.4L23 11V14L20.5 14.6L19.8 16.2L21 18.5L18.6 21L16.3 19.8L14.7 20.5L14 23H10L9.3 20.5L7.7 19.8L5.4 21L3 18.5L4.2 16.2L3.5 14.6L1 14V11L3.5 10.4L4.2 8.8L3 6.5L5.4 4L7.7 5.2L9.3 4.5ZM15.7 12.5A3.7 3.7 0 1 1 8.3 12.5A3.7 3.7 0 1 1 15.7 12.5Z',
 close:'M5 5L19 19M19 5L5 19',
 music:'M9 17V5L21 3V15M9 17A3 3 0 1 1 3 17A3 3 0 1 1 9 17M21 15A3 3 0 1 1 15 15A3 3 0 1 1 21 15M9 9L21 7',
 feed:'M2 10V14M6 6V18M10 3V21M14 8V16M18 5V19M22 10V14',
 playlist:'M3 5H20M3 11H13M3 17H10M16 11L22 15L16 19Z',
 history:'M3 10A9 9 0 1 1 4 17M3 4V10H9M12 7V12L16 15',
 home:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 heart:'M12 21C9 18 2 14 2 8A5 5 0 0 1 12 7A5 5 0 0 1 22 8C22 14 15 18 12 21Z',
 search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',
 arrow:'M4 12H20M14 6L20 12L14 18',
 user:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21C4 12 20 12 20 21',
 power:'M12 2V11M6 5A9 9 0 1 0 18 5'
};
function icon(key){
 if(key==='terminal')return '<svg viewBox="0 0 28 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths.terminal+'"/><path class="cursor" d="M14 19H25"/><g class="levels"><path d="M14 19V9"/><path d="M18 19V4"/><path d="M22 19V8"/><path d="M26 19V12"/></g></svg>';
 return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
}
const figures={knot:'Узел',globe:'Сфера',cube:'Гиперкуб',spiral:'Спираль',waves:'Волны'};
// Normalized space keeps the stroke weight consistent across pixel densities.
function drawFigure(ctx,n,t,figure,ink){
 const {sin,cos,PI}=Math,tau=2*PI;
 ctx.clearRect(0,0,n,n);ctx.save();ctx.translate(n/2,n/2);ctx.scale(n/500,n/500);
 ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=ink;
 function line(points,width,alpha){
  ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.beginPath();
  for(const [x,y] of points)ctx.lineTo(x,y);
  ctx.stroke();
 }
 function dot([x,y],size,alpha){
  ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill();
 }
 if(figure==='globe'){
  const a=.43*sin(t*1.6)+.25,ca=cos(a),sa=sin(a);
  ctx.rotate(-.43+t*.16);
  function sphere(u,v){
   const x=cos(v)*cos(u),y=sin(v),z=cos(v)*sin(u);
   return [184*x,184*(y*ca-z*sa),y*sa+z*ca];
  }
  function arc(sample){
   let part=[sample(0)],front=part[0][2]>0;
   for(let j=1;j<=96;j++){
    const p=sample(j/96);
    part.push(p);
    if((p[2]>0)!==front||j===96){
     line(part,front?1.18:.85,front?.94:.24);front=!front;part=[p];
    }
   }
  }
  for(let i=0;i<32;i++)arc(f=>sphere(i*tau/32+t,PI*(f-.5)));
  for(let i=1;i<24;i++)arc(f=>sphere(f*tau,PI*(i/24-.5)));
  ctx.globalAlpha=1;ctx.beginPath();ctx.arc(0,0,184,0,tau);ctx.stroke();
  const orbit=Array.from({length:145},(_,j)=>[229*cos(tau*j/144),53*sin(tau*j/144)]);
  line(orbit,1.3,.85);dot([229*cos(t*3),53*sin(t*3)],4,1);
 }
 if(figure==='cube'){
  // Rotate a tesseract in two orthogonal planes, then project its 32 edges.
  for(let pass=4;pass>=0;pass--){
   const a=t+.38-pass*.052,b=a*.64+.23,c=a*.45+.27;
   const points=Array.from({length:16},(_,i)=>{
    const x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1,w=i&8?1:-1;
    const X=x*cos(a)-w*sin(a),W=x*sin(a)+w*cos(a);
    const Y=y*cos(b)-z*sin(b),Z=y*sin(b)+z*cos(b);
    const k=96*4/(4-W);
    return [k*(X*cos(c)-Z*sin(c)),k*Y,Z*cos(c)+X*sin(c)];
   });
   for(let i=0;i<16;i++){
    for(let d=1;d<=8;d*=2)if(!(i&d)){
     const u=points[i],v=points[i|d];
     line([u,v],pass?1:1.75,pass?.2/pass:Math.min(1,.77+.15*(u[2]+v[2])));
    }
    if(!pass)dot(points[i],3,1);
   }
  }
 }
 if(figure==='spiral'){
  ctx.rotate(-.73+.16*sin(t));
  function helix(f,offset){
   const a=f*tau*2.35+t*3+offset;
   return [101*cos(a),(f-.5)*410+14*sin(a),sin(a)];
  }
  for(let j=0;j<=76;j++){
   const u=helix(j/76,0),v=helix(j/76,PI);
   line([u,v],1,.42);dot(u,2.4+u[2],.85);dot(v,2.4+v[2],.85);
  }
  for(const side of [0,PI])for(let i=-5;i<=5;i++){
   const curve=Array.from({length:181},(_,j)=>helix(j/180,side+i*.025));
   for(let k=0;k<180;k+=5)line(curve.slice(k,k+6),1,.59+.38*curve[k][2]);
  }
 }
 if(figure==='waves'){
  ctx.rotate(-.18);ctx.scale(.91,.91);
  for(let j=0;j<68;j++){
   const z=j/67-.5;
   ctx.beginPath();
   for(let i=0;i<=150;i++){
    const x=i/75-1;
    const h=(1-x*x)*(85*sin(5*x+3*z+3*t)+44*cos(6*z-7*x+t*2)+28*sin(9*z+t*4));
    ctx.lineTo(x*203-z*56,z*207-h);
   }
   ctx.lineWidth=1.16;ctx.globalAlpha=.48+.5*(z+.5);ctx.stroke();
  }
 }
 ctx.restore();
}


// Trefoil tube in 3D. Construct the circular sections once and rotate their
// local coordinate frames. Depth sorting hides the far side at intersections.
function wireKnot(button){
 const canvas=button.querySelector('canvas'),ctx=canvas.getContext('2d');
 if(!ctx){button.parentElement.hidden=true;return ()=>{}}
 const tau=Math.PI*2, count=152, sides=26;
 const {sin,cos,hypot}=Math;
 const unit=([x,y,z])=>{const d=hypot(x,y,z);return [x/d,y/d,z/d]};
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
 const rings=Array.from({length:count},(_,i)=>{
  const t=tau*i/count;
  const center=[sin(t)+2*sin(t*2),cos(t)-2*cos(t*2),-1.08*sin(t*3)];
  const tangent=unit([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3.24*cos(t*3)]);
  const u=unit(cross(tangent,[0,0,1])),v=cross(tangent,u);
  const points=new Float32Array(3*sides);
  for(let j=0;j<sides;j++){
   const a=tau*j/sides;
   for(let k=0;k<3;k++)points[j*3+k]=center[k]+.59*(cos(a)*u[k]+sin(a)*v[k]);
  }
  return {points,center,z:0};
 });
 let phase=0,frame=0,last=0,visible=false;
 function draw(ctx,shape){
  const n=ctx.canvas.width,scale=n/7.9;
  const palette=palettes[prefs.theme];
  if(shape!=='knot'){drawFigure(ctx,n,phase,shape,palette.ink);return}
  const a=phase+.28,b=.37*sin(phase*1.7+.3),c=.72*sin(phase*1.4+.22);
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
  const xx=ca*cc-sa*sb*sc,xy=-sa*cb,xz=ca*sc+sa*sb*cc;
  const yx=sa*cc+ca*sb*sc,yy=ca*cb,yz=sa*sc-ca*sb*cc;
  const zx=-cb*sc,zy=sb,zz=cb*cc;
  for(const r of rings){
   const [x,y,z]=r.center;
   r.z=zx*x+zy*y+zz*z;
  }
  rings.sort((a,b)=>a.z-b.z);
  ctx.clearRect(0,0,n,n);
  ctx.lineWidth=Math.max(.85,n/470);
  ctx.fillStyle=palette.bg;ctx.strokeStyle=palette.ink;
  for(const {points:p,z:depth} of rings){
   ctx.beginPath();
   for(let j=0;j<p.length;j+=3){
    const x=p[j],y=p[j+1],z=p[j+2],k=scale*17/(17-zx*x-zy*y-zz*z);
    ctx.lineTo(n/2+k*(xx*x+xy*y+xz*z),n/2+k*(yx*x+yy*y+yz*z));
   }
   ctx.closePath();ctx.fill();
   ctx.globalAlpha=Math.min(1,.79+depth*.117);
   ctx.stroke();
   ctx.globalAlpha=1;
  }
 }
 let target=ctx;
 function animate(now){
  if(now-last>=32){
   phase+=Math.min(now-last,80)*.00026*prefs.speed;last=now;draw(target,prefs.figure);
  }
  frame=requestAnimationFrame(animate);
 }
 function refreshKnot(){
  refreshWeave();
  cancelAnimationFrame(frame);
  button.title=prefs.motion?'Остановить анимацию':'Включить анимацию';
  button.setAttribute('aria-label',button.title);
  if((prefs.view!=='figure'||!host.hasAttribute('data-home')||!canvas.isConnected)&&canvas.width>1)canvas.width=canvas.height=1;
  if(prefs.view!=='figure'||!canvas.isConnected||document.hidden||enlarged.open||$('#listening')?.open)return;
  if(settings.open){
   for(const option of choices){
    const mini=option.querySelector('canvas').getContext('2d');
    if(!mini)continue;
    draw(mini,option.dataset.figure);
    if(option.dataset.figure===prefs.figure)target=mini;
   }
   if(prefs.motion&&target!==ctx){last=performance.now();frame=requestAnimationFrame(animate)}
   return;
  }
  if(!canvas.clientWidth)return;
  target=ctx;
  const n=Math.min(640,Math.round(canvas.clientWidth*Math.min(devicePixelRatio||1,1.3)));
  if(canvas.width!==n)canvas.width=canvas.height=n;
  draw(target,prefs.figure);
  if(visible&&prefs.motion){last=performance.now();frame=requestAnimationFrame(animate)}
 }
 new ResizeObserver(refreshKnot).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refreshKnot()}).observe(canvas);
 document.addEventListener('visibilitychange',refreshKnot);
 button.onclick=()=>savePrefs({motion:!prefs.motion});
 return refreshKnot;
}

function search(id){
 return '<form id="'+id+'" action="/search" role="search"><span>&gt;</span><input type="search" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="'+id+'-results" aria-label="Поиск музыки" name="q" maxlength="160" placeholder="Трек или исполнитель" required><button title="Найти" aria-label="Найти">'+icon('search')+'</button><div class="results" role="listbox" aria-label="Подсказки" id="'+id+'-results" hidden></div></form>';
}
const links=[['/you/sets','Плейлисты'],['/you/history','История']];
shadow.innerHTML='<style>'+":host{display:block;color-scheme:dark;font:15px/1.45 Consolas,\"Lucida Console\",monospace;color:#fafafa;--edge:#333;--dim:#ccc;--white:var(--owt-ink,#fff)}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\na,button,input{color:inherit;font:inherit;background:none;border:0;text-decoration:none;padding:0}\nbutton,a{cursor:pointer}\na:hover,button:hover{color:white}\n:focus-visible{outline:2px solid white;outline-offset:3px}\nsvg{display:block;flex-shrink:0}\n.shell{max-width:1280px;margin:auto;padding:0 28px}\nnav,nav a,nav button,.brand,.tabs,.tools,form,.links a,summary,.local a{display:flex;align-items:center}\nnav{height:80px;border-bottom:1px solid var(--edge);gap:clamp(28px,6vw,88px)}\n.brand{font-size:20px;letter-spacing:-.7px;font:700 22px/1 Consolas,monospace;gap:10px}\n.brand svg{height:30px;width:30px;color:var(--white);transform:none}\n.tabs{gap:36px;height:100%}\n.tabs a{color:var(--dim);height:100%;position:relative;gap:10px;font-size:15px}\n.tabs a[aria-current],.tabs a:hover{color:white}\n.tabs a[aria-current]::after{content:\"\";height:2px;position:absolute;bottom:-1px;left:0;right:0;background:var(--white)}\n.tools{margin-left:auto;gap:8px}\n.tools>*{width:36px;height:36px;justify-content:center;color:#bbb}\n.tools>*:hover{background:#242424;color:#fff}\n.home{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8%;padding:32px 3%;min-height:clamp(460px,calc(100vh - 156px),920px)}\nh1,h2,p{margin:0}\nh1{font-size:clamp(34px,4vw,60px);letter-spacing:-.045em;line-height:1.08;font-weight:600;margin:0 0 36px}\nh1::after{content:\"_\";color:var(--white)}\nform{height:52px;border-radius:2px;border:1px solid #555;padding:0 4px 0 16px;gap:12px;background:#000}\nform:focus-within{border-color:white}\nform>span{color:var(--white);font-size:24px}\ninput{min-width:0;width:100%;height:100%;outline:0!important}\ninput::placeholder{color:#999}\nform button{border-radius:1px;height:40px;width:46px;background:var(--white);color:#090909;display:grid;place-items:center;flex-shrink:0}\nform button:hover{background:var(--white);color:black}\n.links{margin-top:24px}\n.links a{gap:20px;height:60px;border-bottom:1px solid var(--edge);font-size:17px}\n.links a span{color:#ddd;font-size:13px;font-variant-numeric:tabular-nums}\n.links a>svg{margin-left:auto;color:#999}\n.links a:hover,.local a:hover{color:var(--white);background:#121212}\n.links a:hover :is(span,svg),.local a:hover span{color:var(--white)}\n#knot{margin:auto;position:relative;display:grid;place-items:center;aspect-ratio:1;width:100%;max-width:560px;min-width:0;cursor:grab}\n#knot:active{cursor:grabbing}\n#knot canvas{display:block;width:100%;height:auto;aspect-ratio:1}\n#knot:focus-visible{outline:1px dashed #646469}\n.favorites{padding:32px 0 16px}\nh2{display:flex;align-items:center;gap:12px;font:600 30px Consolas,monospace;letter-spacing:-1px}\n#liked{color:#fff}\n#liked svg,h2 svg{color:var(--white);fill:currentColor;stroke-width:1.2}\nh2 svg{width:28px;height:28px}\n#liked[aria-current]::after{background:var(--white)}\n#liked:hover,summary:hover,.tools button:hover{color:var(--white)}\n\n#quick{margin-block:16px}\n@media(max-width:900px){.shell{padding:0 16px}nav{gap:24px}.tabs{gap:20px}.home{padding:40px 0;gap:4%}.brand{font-size:17px;gap:6px}.brand svg{width:24px}.tools{gap:0}}\n@media(max-width:770px){.home{display:flex;flex-direction:column;align-items:stretch;gap:32px;padding:48px 0 96px;min-height:0}#knot{width:min(100%,400px)}nav{height:auto;min-height:68px;flex-wrap:wrap;gap:4px;padding-top:8px}.tabs{width:100%;order:3;gap:24px;height:52px}.brand{font-size:16px;gap:8px}.tabs a{font-size:14px;gap:6px}.links a{height:52px}h1{margin-bottom:24px}}\n@media(max-width:405px){.tabs{gap:14px}.tabs svg{width:16px;height:16px}.tabs{gap:12px}.tabs a{font-size:13px}.shell{padding:0 8px}h1{font-size:30px}}\n\n\n.brand{letter-spacing:0}\n.brand svg{height:28px;width:28px;stroke-width:2}\n.tools>*{border:1px solid transparent;border-radius:4px}\n.tools>*:hover,.tools>*[aria-expanded=true]{border-color:#545454;background:#171717}\n#liked svg{fill:none}#liked[aria-current] svg{fill:var(--white)}\n.links a span svg{height:20px;width:20px}\n.links a:hover,.links a:hover svg{color:#000;background:var(--white)}\n.links a:hover span{color:#000}\nform{position:relative}\nform:focus-within{z-index:5}\n#account{padding:16px 0}\n.results{position:absolute;top:calc(100% + 6px);left:-1px;right:-1px;z-index:20;overflow:auto;max-height:min(350px,43vh);border:1px solid #494949;background:var(--owt-bg,#000);box-shadow:0 12px 28px #000b}\n.results [role=option]{display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;min-height:44px;color:#eee}\n.results [role=option]+[role=option]{border-top:1px solid #272727}\n.results [role=option]:hover,.results [aria-selected=true]{background:#fafafa;color:#000}\n.results svg{width:17px;height:17px}\n.results span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}\n.results small{font-size:12px;opacity:.72}\n.favorites{padding:32px 0}\n.favorites h2{gap:16px;font-weight:600;letter-spacing:-.04em}\n.favorites h2 svg{width:24px;height:24px}\n@media(max-width:600px){.results [role=option]{padding:10px 8px;gap:8px}.favorites{padding:20px 0}.favorites h2{font-size:24px}}\n\n\n/* Terminal cursor and playback indicator. */\n.brand .levels,.brand[data-playing] .cursor{display:none}\n.brand[data-playing] .levels{display:inline}\n@media (prefers-reduced-motion:no-preference){\n .brand .cursor{animation:blink 1.3s steps(1,end) infinite}\n .levels path{transform-origin:50% 79%;animation:meter .58s ease-in-out infinite alternate}\n .levels :nth-child(2){animation-duration:.42s;animation-delay:-.3s}\n .levels :nth-child(3){animation-duration:.67s;animation-delay:-.46s}\n .levels :nth-child(4){animation-duration:.36s;animation-delay:-.19s}\n}\n@keyframes blink{0%,100%{opacity:1}55%{opacity:0}}\n@keyframes meter{0%{transform:scaleY(.25)}100%{transform:scaleY(1.05)}}\n#listening{width:min(790px,96vw);max-width:96vw;max-height:calc(100dvh - 106px);margin:auto;bottom:54px;padding:clamp(16px,3vw,34px);background:var(--owt-bg,#000);color:white;border:1px solid #383838;border-radius:12px;overscroll-behavior:contain;font:14px/1.35 Consolas,monospace}\n#listening::backdrop{background:#000b;backdrop-filter:blur(5px)}\n#listening :is(header,footer,.scope,.metrics){display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n#listening header{margin-bottom:24px}\n#listening h2{font-size:clamp(23px,3vw,30px)}\n#listening h2::after{content:\"_\";color:#888;margin-left:-10px}\n#dismiss{padding:5px;color:#ccc}\n#listening .scope{color:#bbb;font-size:13px}\n.scope>div{display:flex;border:1px solid #444;border-radius:6px;overflow:hidden}\n.scope button{padding:6px 12px;color:#ccc}\n.scope button[aria-pressed=true]{background:var(--white);color:black}\n.scope button:focus-visible{outline:2px solid #999;outline-offset:-3px}\n#listening .metrics{align-items:baseline;margin:8px 0 20px}\n#duration{font-size:clamp(28px,4.2vw,44px);letter-spacing:-.05em;line-height:1.12}\n#counts,#listening footer,#empty{color:#bcbcbc;font-size:13px}\n#chart{display:flex;gap:1%;border-block:1px solid #242424;margin:18px 0 40px;height:90px;padding:8px 0 4px;background:linear-gradient(transparent 49%,#222 50%,transparent 51%)}\n#chart div{height:100%;position:relative;display:flex;flex:1;align-items:end;justify-content:center}\n#chart i{width:88%;max-width:54px;background:#454545;border-radius:3px 3px 0 0}\n#chart .filled{min-height:4px;background:var(--white)}\n#chart span{position:absolute;top:calc(100% + 10px);font-size:11px;color:#aaa}\n#chart div:first-child span{min-width:max-content}\n#chart div:last-child span{color:white}\n.ranks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5%}\n.ranks section{min-width:0}\n#listening h3{margin:0 0 6px;font-size:16px}\n#listening ol{padding:0;margin:0}\n#listening li{display:grid;grid-template-columns:20px minmax(0,1fr) max-content;gap:8px;align-items:center;position:relative;min-height:49px;list-style:none;border-bottom:1px solid #242424}\n#listening li::after{content:\"\";position:absolute;bottom:-1px;height:1px;width:var(--share);background:#858585}\n#listening li :is(span:first-child,time,small){color:#aaa;font:12px/1.3 Consolas,monospace}\n#listening li :nth-child(2),#listening li small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#listening li>:nth-child(2){font:600 14px/1.45 \"Segoe UI\",sans-serif}\n#listening li a:hover{text-decoration:underline}\n#listening footer{margin-top:24px;border-top:1px solid #292929;padding-top:16px}\n#listening footer button{padding:4px 0;text-decoration:underline;text-underline-offset:3px}\n#confirm button{color:white;margin-left:8px}\n@media(max-width:730px){\n #listening{max-height:calc(100dvh - 120px);bottom:80px}\n .ranks{grid-template-columns:minmax(0,1fr);gap:20px}\n #chart{height:74px;padding-inline:8px}\n}\n@media(max-width:385px){.tools>*{width:31px}.brand{gap:4px;font-size:15px}.brand svg{width:23px}.scope button{padding:5px 8px}}\n\n\n.visual{min-width:0;width:100%;margin:auto}\n#knot{max-width:min(520px,max(350px,calc(100dvh - 258px)))}\n@media(max-width:770px){#knot{max-width:380px}}\n@media(min-width:771px) and (max-width:990px){nav{gap:20px}.tools{gap:0}.tools>*{width:32px}.tabs{gap:18px}}\n@media(max-width:360px){.brand{font-size:14px}.tools>*{width:29px}}\n.brand.still .cursor{animation:none;display:inline}\n.brand.still .levels{display:none}\n#prefs{\n --rim:color-mix(in srgb,var(--white) 20%,var(--owt-bg));\n --tile:color-mix(in srgb,var(--owt-bg) 96%,white);\n margin:auto;width:min(648px,94vw);max-width:94vw;max-height:calc(100dvh - 40px);\n overscroll-behavior:contain;color:#fff;background:var(--owt-bg);border:1px solid var(--rim);border-radius:16px;\n padding:26px 30px 24px;box-shadow:0 24px 96px #000b;font:14px/1.35 Consolas,monospace;\n}\n#prefs::backdrop{background:#000a;backdrop-filter:blur(6px)}\n#prefs :is(header,footer,.pref-row,.motion-head,.speed){display:flex;align-items:center;justify-content:space-between}\n#prefs h2{font-size:27px;gap:0}\n#prefs h2::after{content:\"_\";color:var(--white)}\n#prefs h3{margin:0;font:600 16px/1.4 \"Segoe UI\",sans-serif}\n#prefs section{margin-top:22px}\n#close-prefs{padding:5px;color:#ccc;border-radius:4px}\n#prefs :focus-visible{outline:2px solid var(--white)!important;outline-offset:3px}\n#prefs .themes,#prefs .figures{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px}\n#prefs .figures{grid-template-columns:repeat(5,minmax(0,1fr))}\n#prefs :is(.themes,.figures) button{\n display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;\n background:var(--owt-bg);border:1px solid var(--rim);border-radius:9px;padding:12px 0;color:#ccc;\n}\n#prefs .themes button{background:var(--sample);color:#fff}\n#prefs .themes svg{width:24px;color:var(--tint);stroke-width:2.4}\n#prefs .themes .levels{display:none}\n#prefs .figures button{flex-direction:column;padding:7px 0 9px;gap:3px;font-size:13px}\n#prefs canvas{display:block;width:78%;max-width:86px;height:auto;aspect-ratio:1}\n#prefs :is(.themes,.figures) button:hover{border-color:#999}\n#prefs :is(.themes,.figures) [aria-pressed=true]{border-color:var(--white);box-shadow:inset 0 0 0 1px var(--white);color:var(--white)}\n#prefs .pref-row{gap:12px;cursor:pointer}\n#prefs .motion-head .pref-row{font-size:13px;color:#ccc}\n#prefs input[role=switch]{\n margin:0;appearance:none;display:block;cursor:pointer;background:#404044;\n width:36px;height:20px;flex-shrink:0;border-radius:15px;padding:3px;\n}\n#prefs input[role=switch]::after{content:\"\";display:block;width:14px;height:14px;border-radius:50%;background:#ddd}\n#prefs input[role=switch]:checked{background:var(--white)}\n#prefs input[role=switch]:checked::after{transform:translateX(16px);background:#101010}\n@media(prefers-reduced-motion:no-preference){#prefs input[role=switch]::after{transition:transform .15s}}\n#prefs .speed{gap:16px;margin-top:16px}\n#prefs .speed output{min-width:50px;text-align:right;color:var(--white)}\n#speed{appearance:auto;margin:0;height:22px;accent-color:var(--white);cursor:pointer}\n#prefs .speed:has(:disabled){opacity:.52}\n#prefs .switches{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;padding:13px 0;border-block:1px solid var(--rim)}\n.switches .pref-row{min-height:40px}\n#prefs footer{margin-top:21px}\n#pref-done{background:var(--white);color:#080808;padding:10px 24px;font-weight:bold;border-radius:7px}\n#pref-defaults{font-size:13px;color:#ccc}\n#pref-defaults:hover{text-decoration:underline}\n#pref-status{margin-top:15px}\n@media(max-width:590px){\n #prefs{padding:17px 14px;max-height:95dvh}\n #prefs :is(.themes,.figures){gap:5px}\n #prefs .themes button{font-size:12px;flex-direction:column;gap:3px;padding:7px 0}\n #prefs .figures button{font-size:clamp(10px,2.85vw,13px)}\n #prefs .switches{grid-template-columns:1fr;padding-block:6px}\n #prefs section{margin-top:16px}\n #prefs .speed{gap:7px}\n #prefs footer{margin-top:14px}\n #prefs h2{font-size:23px}\n #pref-done{padding:9px 16px}\n}\n.views{display:flex;padding:3px;border:1px solid var(--rim);border-radius:8px}\n.views button{padding:7px 14px;font-size:13px;border-radius:5px;color:#ccc}\n.views button[aria-pressed=true]{color:#111;background:var(--white)}\n#cover-hint{margin-top:14px;color:#ccc;line-height:1.55}\n#cover{width:min(100%,416px,max(290px,calc(100dvh - 286px)));margin:auto}\n.sleeve{isolation:isolate;position:relative;display:grid;place-items:center;aspect-ratio:1;overflow:hidden;border-radius:10px 20% 10px 10px;background:color-mix(in srgb,var(--white) 9%,var(--owt-bg))}\n.sleeve>svg{width:26%;height:26%;opacity:.5;color:var(--white)}\n.sleeve img,.transport{position:absolute;inset:0;width:100%;height:100%}\n.sleeve img{object-fit:cover}\n.transport{display:flex;align-items:center;justify-content:center;gap:14px;background:#0006;opacity:0;pointer-events:none}\n\n.transport button{display:grid;place-items:center;background:#090909de;color:white;width:48px;height:48px;border-radius:50%}\n.transport button:hover{background:#333}\n.transport svg{width:23px;height:23px;fill:currentColor}\n#toggle-track{width:64px;height:64px;background:#fff;color:black}\n#toggle-track:hover{background:var(--white)}\n#toggle-track svg{width:28px;height:28px}\n.transport button:disabled{opacity:.42;cursor:default}\n.caption{margin-top:16px}\n.caption strong,.caption span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.caption strong{font:700 clamp(18px,2vw,24px)/1.3 \"Segoe UI\",sans-serif}\n.caption span{color:#bbb;margin-top:4px}\n@media(prefers-reduced-motion:no-preference){.transport{transition:opacity .16s}}\n@media(hover:none),(pointer:coarse),(max-width:770px){\n .transport{align-items:flex-end;padding-bottom:18px;background:linear-gradient(transparent 55%,#0009)}\n .transport button{margin-bottom:8px}\n #toggle-track{margin-bottom:0}\n .home:has(#cover:not([hidden])){padding-bottom:26px}\n}\n@media(max-width:410px){.views button{padding:7px 8px}#prefs .motion-head{gap:8px;flex-wrap:wrap}}\n:host([data-home]){isolation:isolate}\n#weave{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:.63;\n mask-image:radial-gradient(ellipse 34% 50% at 29% 50%,#0001 49%,#000 100%),linear-gradient(to bottom,#0004,#000 22%,#000 80%,#0003);\n mask-composite:intersect}\n#prefs #figure-options[hidden]{display:none}\n#prefs .backdrop-row{display:flex;align-items:center;justify-content:space-between;margin-top:16px;gap:8px;flex-wrap:wrap}\n@media(max-width:600px){\n #prefs .backdrop-row .views{display:grid;grid-template-columns:1.55fr 1fr 1fr 1.2fr;width:100%}\n #prefs .backdrop-row button{font-size:clamp(11px,3vw,13px);padding:9px 1px}\n}\n#prefs section{margin-top:16px}\n#prefs .switches{padding:7px 0}\n@media(max-width:770px){#weave{mask-image:linear-gradient(to bottom,#0004,#0002 45%,#000 75%,#0006);opacity:.48}}\n\n:host([data-home]) .caption{text-shadow:0 1px 5px var(--owt-bg),0 0 12px var(--owt-bg)}\n\n:host([data-home]){\n --ice:color-mix(in srgb,var(--white) 74%,#0aceff);\n --pane:color-mix(in srgb,var(--owt-bg) 86%,#aac3cf);\n font-family:\"Segoe UI\",Arial,sans-serif\n}\n:host([data-home]) .shell{max-width:940px;padding:0 28px}\n:host([data-home]) nav{height:68px;gap:clamp(28px,5vw,68px);border-color:#ffffff20}\n:host([data-home]) .brand{font-size:18px;gap:8px;letter-spacing:-.25px}\n:host([data-home]) .brand svg{width:25px;height:25px}\n:host([data-home]) .tabs{gap:26px}\n:host([data-home]) .tabs a{font:500 13px \"Segoe UI\",Arial,sans-serif;gap:7px;color:#b1b1b1;padding:0 2px}\n:host([data-home]) .tabs a[aria-current]{color:white;background:radial-gradient(ellipse at bottom,#9eeaff12,transparent 75%)}\n:host([data-home]) .tabs a[aria-current] svg{color:var(--ice)}\n:host([data-home]) .tabs a[aria-current]::after{height:1.5px;background:var(--ice);box-shadow:0 0 12px #9aeaff80}\n:host([data-home]) nav :is(.tabs,.tools) svg{width:18px;height:18px}\n:host([data-home]) .tools{gap:2px}\n:host([data-home]) .tools button{width:36px;height:38px}\n.home{grid-template-columns:minmax(0,381px) minmax(0,343px);justify-content:space-between;gap:6%;padding:32px 5.2% 24px 3.35%;min-height:calc(100dvh - 117px)}\n.home>div:first-child{min-width:0;position:relative;z-index:2}\n.home h1{font:700 clamp(32px,3.05vw,42px)/1.14 \"Segoe UI\",Arial,sans-serif;letter-spacing:-.7px;margin:0 0 28px}\n.home h1::after{color:#fff}\n.home form,.links a{height:46px;padding:0 14px;border:1px solid #ffffff24;background:linear-gradient(100deg,#91daff09,transparent),#26292bbd;backdrop-filter:blur(7px);border-radius:8px;font-size:14px;gap:11px}\n.home form{padding:0 5px 0 12px;border-color:#ffffff38}\n.home form:focus-within{border-color:var(--ice)}\n.home form span{font:17px Consolas;color:#b2bdbf}\n.home form button{width:29px;height:29px;color:#e8fbff;background:#95dfef38;box-shadow:0 0 10px #95dfef24;border-radius:5px}\n.home form button svg{width:17px;height:17px}\n.links{display:grid;gap:6px;margin-top:23px}\n.links a{position:relative;font-size:14px;font-weight:400;color:#fff}\n.links a span svg,.links a>svg{width:18px;height:18px;color:#acb5b7}\n.links a>svg path{d:path(\"M9 5L16 12L9 19\")}\n.links a:hover,.links a:focus-visible{border-color:#b1e4f073;box-shadow:inset 3px 0 var(--ice),0 0 16px #75bcd520;color:white;background:#323d42c9}\n.links a:hover :is(span,svg){color:var(--ice);background:transparent}\n#cover{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;width:100%;max-width:343px;padding:16px 16px 14px;border:1px solid #ffffff23;border-radius:17px;background:linear-gradient(115deg,#16191be6,#263034e6 50%,#1a1b1df2),var(--owt-bg);box-shadow:0 0 75px #9ceaff0b}\n.sleeve{grid-column:1/-1;border-radius:14px}\n .transport{inset:auto 0 0;height:26%;min-height:84px;justify-content:center;align-items:flex-end;opacity:0;pointer-events:none;background:linear-gradient(transparent,#0008);gap:12px;padding:0 12px 16px}\n.transport button{background:#0007;width:40px;height:40px;margin:0 0 4px;flex-shrink:0}\n.transport svg,#toggle-track svg{width:20px;height:20px}\n#toggle-track{width:48px;height:48px;color:#151515;margin:0}\n@media(min-width:771px){\n :host([data-home]) .shell:has(#cover:not([hidden])){max-width:1060px}\n .home:has(#cover:not([hidden])){grid-template-columns:minmax(0,381px) minmax(0,450px);gap:5%;padding-inline:3%}\n .home:has(#cover:not([hidden])) #cover{max-width:clamp(340px,calc(100dvh - 322px),450px)}\n}\n@media(min-width:771px) and (max-height:660px){\n .home:has(#cover:not([hidden])){padding-bottom:106px}\n}\n:host([data-home]) #cover .caption{text-shadow:none}\n:host([data-home]) .home{min-height:calc(100dvh - 157px)}\n@media(max-width:770px){:host([data-home]) .home{min-height:0}}\n.caption{margin-top:13px;min-width:0}\n.caption strong{font:650 18px/1.26 \"Segoe UI\",Arial,sans-serif;letter-spacing:-.35px}\n.caption span{font-size:13px}\n.track-actions{display:flex;align-items:center;margin:13px -6px 0 4px;position:relative}\n.track-actions button{width:27px;height:32px;display:grid;place-items:center;color:#ccc}\n.track-actions button:hover{color:white}\n.track-actions svg{width:15px;height:15px}\n#track-like[aria-pressed=true] svg{color:#ff737a;fill:currentColor}\n#track-more svg{stroke-width:3}\n#track-options,#share-state{position:absolute;bottom:100%;right:0;min-width:max-content;border:1px solid #444;border-radius:8px;background:#17191b;padding:6px;box-shadow:0 6px 18px #0006}\n#track-options button{width:100%;display:block;text-align:left;padding:0 12px;font-size:13px}\n.track-actions button:disabled{opacity:.38}\n#weave{background:radial-gradient(ellipse 32% 52% at 70% 44%,#78d2ee42,transparent),radial-gradient(ellipse 27% 44% at 21% 66%,#83dbf23d,transparent);mask-image:radial-gradient(ellipse 32% 38% at 29% 50%,#0004,black),linear-gradient(to bottom,#0006,#000 22%,#000 85%,#0007);opacity:.73}\n@media(max-width:770px){\n :host([data-home]) .shell{padding:0 16px}\n :host([data-home]) nav{height:auto;gap:2px}\n :host([data-home]) .tabs{height:42px}\n .home,.home:has(#cover:not([hidden])){padding:30px 0 104px;gap:26px}\n .home>div:first-child{width:min(100%,381px);margin:auto}\n .home h1{margin-bottom:18px}\n .links{margin-top:14px}\n}\n@media(max-width:360px){:host([data-home]) .brand{font-size:14px}:host([data-home]) .tools button{width:28px}.home h1{font-size:29px}}\n:host([data-home]){isolation:auto}\n:host([data-home]) .shell{position:relative;z-index:1}\n#weave{z-index:0}\n#dock-tools{display:none}\n@media(min-width:850px){\n :host #dock-tools{display:flex;align-items:center;gap:3px;position:fixed;z-index:10001;right:max(calc(2vw + 18px),calc(50vw - 558px));bottom:23px;height:38px}\n #dock-tools button{display:grid;place-items:center;width:clamp(31px,3vw,36px);height:38px;color:#ccc}\n #dock-tools button:disabled{opacity:.42;cursor:default}\n #dock-tools button:hover{color:var(--ice)}\n #dock-tools svg{width:20px;height:20px}\n #dock-tools input{width:clamp(61px,8vw,95px);margin-right:4px;appearance:none;height:32px;padding:0;background:transparent;cursor:pointer;touch-action:none}\n #dock-tools input::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(to right,var(--ice) var(--vol),#646464 var(--vol))}\n #dock-tools input::-webkit-slider-thumb{appearance:none;width:14px;height:14px;margin-top:-5px;border-radius:50%;background:var(--ice)}\n #dock-tools input:focus-visible{outline:1px solid var(--ice)!important}\n}\n#enlarged{padding:0;border:0;background:#111;width:min(78vh,90vw);border-radius:14px}\n#enlarged::backdrop{background:#000c}\n#enlarged img{width:100%;display:block}\n#enlarged button{position:absolute;right:12px;top:12px;background:#0009;border-radius:50%;padding:8px;color:white}\n.home .links a:focus-visible{box-shadow:inset 2px 0 var(--ice),0 0 14px #87dfff15;border-color:#a1d9e666}\n.home .links a:hover span svg{color:var(--ice)}\n.home h1::after{display:inline-block;width:.46em;height:.11em;background:white;content:\"\";vertical-align:-.12em;margin-left:.06em}\n@media(max-width:770px){.home .links a{height:44px}}\n@media(max-width:770px){\n .home:has(#cover:not([hidden])){padding:18px 0 96px;gap:14px}\n .home:has(#cover:not([hidden])) #cover{padding:12px;max-width:min(420px,max(300px,calc(100dvh - 480px)))}\n .home h1{margin-bottom:13px}\n}\n\n@media(min-width:771px) and (max-width:900px){\n :host([data-home]) nav{gap:20px}\n :host([data-home]) .tabs{gap:16px}\n}\n@media(max-width:440px){\n :host([data-home]) .brand{font-size:16px;gap:5px}\n :host([data-home]) .tools button{width:30px}\n :host([data-home]) .tabs{gap:15px}\n}\n@media(max-width:360px){\n :host([data-home]) .brand{font-size:14px}\n :host([data-home]) .tools button{width:26px}\n :host([data-home]) .tabs a{font-size:12px}\n}\n\n.sleeve.show-controls .transport,.sleeve:has(button:focus-visible) .transport{opacity:1;pointer-events:auto}\n#toggle-lyrics{position:absolute;top:14px;right:14px;width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#000a;color:white;box-shadow:0 2px 10px #0002;opacity:0;pointer-events:none}\n#toggle-lyrics svg{width:23px;height:23px}\n.sleeve.show-controls #toggle-lyrics,.sleeve:has(button:focus-visible) #toggle-lyrics{opacity:1;pointer-events:auto}\n#toggle-lyrics:hover{background:#121212eb}\n#toggle-lyrics[aria-pressed=true]{background:var(--white);color:#101010}\n@media(hover:none),(pointer:coarse){#toggle-lyrics{opacity:1;pointer-events:auto;width:44px;height:44px}}\n@media(prefers-reduced-motion:no-preference){#toggle-lyrics{transition:opacity .16s,background .16s,color .16s}}\n:host([data-home][data-mono]){--ice:#fff}\n:host([data-home][data-mono]) .tabs a[aria-current]{color:white;background:radial-gradient(ellipse at bottom,#ffffff12,transparent 75%)}\n:host([data-home][data-mono]) .tabs a[aria-current]::after{background:var(--ice);box-shadow:0 0 12px #ffffff80}\n:host([data-home][data-mono]) .home form,:host([data-home][data-mono]) .links a{background:linear-gradient(100deg,#ffffff09,transparent),#292929bd}\n:host([data-home][data-mono]) .home form span{color:#bbbbbb}\n:host([data-home][data-mono]) .home form button{color:#ffffff;background:#ffffff38;box-shadow:0 0 10px #ffffff24}\n:host([data-home][data-mono]) .links a span svg,:host([data-home][data-mono]) .links a>svg{color:#bbbbbb}\n:host([data-home][data-mono]) .links a:hover,:host([data-home][data-mono]) .links a:focus-visible{border-color:#ffffff73;box-shadow:inset 3px 0 var(--ice),0 0 16px #ffffff20;color:white;background:#383838c9}\n:host([data-home][data-mono]) #cover{background:linear-gradient(115deg,#191919e6,#292929e6 50%,#1b1b1bf2),var(--owt-bg);box-shadow:0 0 75px #ffffff0b}\n:host([data-home][data-mono]) #track-like[aria-pressed=true] svg{color:#ffffff}\n:host([data-home][data-mono]) #track-options,:host([data-home][data-mono]) #share-state{background:#191919;box-shadow:0 6px 18px #0006}\n:host([data-home][data-mono]) #weave{background:radial-gradient(ellipse 32% 52% at 70% 44%,#99999942,transparent),radial-gradient(ellipse 27% 44% at 21% 66%,#9999993d,transparent)}\n:host([data-home][data-mono]) .home .links a:focus-visible{box-shadow:inset 2px 0 var(--ice),0 0 14px #ffffff15;border-color:#ffffff66}\n\n:host(:not([data-home])){--ice:color-mix(in srgb,var(--white) 74%,#0aceff)}\n:host([data-mono]){--ice:white}\n#cover #track-like{align-self:center;margin-inline:6px 4px;display:grid;place-items:center}\n\n/* Lyrics shares the live cover and its controls with the regular player. */\n#genius-hint{margin:10px 0 0;color:#bdbdbd;font:13px/1.5 \"Segoe UI\",sans-serif}\n#prefs .motion-head{gap:8px;flex-wrap:wrap}\n:host([data-home][data-lyrics]) .shell:has(#cover:not([hidden])){max-width:1160px}\n:host([data-lyrics]) .home:has(#cover:not([hidden])){grid-template-columns:minmax(0, .94fr) minmax(0,1.06fr);gap:clamp(28px,5vw,76px);padding:30px 2% 46px;align-items:center}\n:host([data-lyrics]) .home:has(#cover:not([hidden])) #cover{max-width:min(100%,clamp(320px,calc(100dvh - 322px),485px))}\n:host([data-home][data-lyrics]) #weave{opacity:.28;mask-image:linear-gradient(to right,#000 22%,#0004 52%,#0004 90%,#000a)}\n#lyrics{position:relative;min-width:0;width:100%;height:clamp(362px,calc(100dvh - 285px),518px);display:grid;grid-template-rows:auto minmax(0,1fr);gap:18px}\n#lyrics header{display:flex;align-items:center;justify-content:space-between;gap:8px}\n#lyrics h2{display:block;margin:0;font:700 clamp(24px,2.4vw,36px)/1.2 \"Segoe UI\",sans-serif;letter-spacing:-.03em}\n#lyrics h2::after{content:\"_\";color:var(--white)}\n#genius-link{color:#ffff78;font-size:15px;font-weight:650;padding:9px 0 9px 8px}\n#genius-link:hover{text-decoration:underline}\n.lyric-area{min-height:0;position:relative}\n#lyrics-state{color:#ccc;line-height:1.55;font-size:17px;padding:24px 12px 0 0;border-top:1px solid #ffffff24}\n#lyrics-frame{position:absolute;inset:0;margin:auto;height:min(100%,224px)}\n#lyrics-frame:empty{display:none}\n#lyrics-frame iframe{width:100%;height:100%;border:0;display:block}\n#timed-lyrics{height:100%;position:relative;display:grid;align-items:center;container-type:inline-size}\n@media(min-width:771px){#timed-lyrics{padding-bottom:clamp(36px,7dvh,60px)}}\n#lyric-window{position:relative;display:grid;grid-template-rows:1fr auto 1fr;gap:clamp(12px,4cqw,22px);height:100%;min-height:0;align-items:start;overflow:hidden}\n#lyric-window p,#lyric-window .departing{margin:0;color:#979797;font:600 clamp(17px,4.4cqw,23px)/1.28 \"Segoe UI\",sans-serif;letter-spacing:-.02em;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;transform-origin:left center}\n#lyric-window .departing{position:absolute;left:0;width:100%;pointer-events:none}\n#lyric-window p:first-child{align-self:end}\n#lyric-window #lyric-now{color:var(--white);font-size:clamp(24px,6.6cqw,36px);font-weight:750;line-height:1.19;letter-spacing:-.035em;text-wrap:balance;-webkit-line-clamp:4}\n#lyric-window #lyric-now.long{font-size:clamp(20px,5.4cqw,28px)}\n#lyric-window #lyric-now.extra-long{font-size:clamp(16px,4.2cqw,22px);-webkit-line-clamp:5}\n#lyric-window.instrumental #lyric-now{letter-spacing:.16em}\n#line-controls{display:flex;justify-content:center;align-items:center;gap:4px;border-top:1px solid #ffffff24;padding-top:6px;margin-top:4px}\n#line-controls button{display:grid;place-items:center;padding:0;width:auto;min-width:36px;height:36px;color:#ddd;border-radius:50%;background:#ffffff10;font:500 21px \"Segoe UI\",sans-serif}\n#line-controls #line-offset{min-width:70px;font-size:14px;font-variant-numeric:tabular-nums;background:none}\n#line-controls button:hover{color:var(--white);background:#ffffff26}\n#line-controls button:disabled{opacity:.35}\n#lyrics-options{position:absolute;inset:56px 0 auto;max-height:calc(100% - 56px);padding:12px;border:1px solid #ffffff38;background:var(--owt-bg);border-radius:12px;box-shadow:0 12px 45px #0009;display:flex;flex-direction:column;gap:6px}\n#genius-search{flex:none}\n#genius-search input{width:100%;min-width:0}\n#lyrics-results{overflow:auto;overscroll-behavior:contain}\n#lyrics-results:empty{display:none}\n#lyrics-results button{text-align:left;display:block;padding:11px 8px;width:100%;overflow-wrap:anywhere;border-radius:6px}\n#lyrics-results button:hover,#lyrics-results button[aria-current]{background:#ffffff16;color:var(--white)}\n@media(max-width:770px){\n :host([data-lyrics]) .home:has(#cover:not([hidden])){padding:18px 0 125px;gap:26px;width:min(100%,485px);margin:auto}\n :host([data-lyrics]) .home:has(#cover:not([hidden])) #cover{max-width:min(100%,365px)}\n #lyrics{height:clamp(288px,34dvh,344px);gap:12px;scroll-margin-bottom:96px}\n .sleeve{scroll-margin-bottom:96px}\n}\n@media(max-width:380px){#prefs .views button[data-view]{padding-inline:7px}}\n"+'</style><div class="shell">'+
 '<nav aria-label="Навигация onewayticket"><a href="/discover" class="brand" aria-label="onewayticket">'+icon('terminal')+'onewayticket</a>'+
 '<div class="tabs"><a id="main" href="/discover">'+icon('home')+'Главное меню</a><a id="liked" href="/you/likes">'+icon('heart')+'Мои любимые</a></div>'+
 '<div class="tools"><button id="find" title="Поиск" aria-label="Поиск">'+icon('search')+'</button><button id="stats" title="Статистика" aria-label="Статистика" aria-haspopup="dialog">'+icon('stats')+'</button><button id="user" title="Профиль" aria-label="Профиль">'+icon('user')+'</button><button id="settings" title="Настройки" aria-label="Настройки" aria-haspopup="dialog">'+icon('gear')+'</button><button id="off" title="Вернуть интерфейс SoundCloud" aria-label="Вернуть интерфейс SoundCloud">'+icon('power')+'</button></div></nav>'+
 '<section id="account" hidden><form id="profile-form"><input id="handle" aria-label="Имя пользователя SoundCloud" placeholder="Имя или ссылка на профиль SoundCloud" required><button title="Открыть профиль">'+icon('arrow')+'</button></form></section>'+
 search('quick')+
 '<section class="home"><div><h1>Главное меню</h1>'+search('lookup')+
 '<div class="links">'+links.map(([url,name],i)=>'<a href="'+url+'"><span>'+icon(['playlist','history'][i])+'</span>'+name+icon('arrow')+'</a>').join('')+'</div></div>'+
 '<div class="visual"><button id="knot" type="button" aria-label="Остановить анимацию"><canvas width="500" height="500" aria-hidden="true"></canvas></button>'+
 '</div></section>'+
 '<section class="favorites"><h2>'+icon('heart')+'Мои любимые</h2></section></div>';

let enabled=true,lastRoute='',mounted=null;
const path=()=>location.pathname.replace(/\/+$/,'')||'/';
function nativeLink(route){
 return Array.from(document.links).find(a=>a.origin===location.origin&&a.pathname===route&&!a.search&&a.target!=='_blank'&&!a.hasAttribute('download'));
}
function navigate(route){
 if(route===path()&&!location.search){window.scrollTo(0,0);return}
 const a=nativeLink(route);
 if(a)a.click();
 else location.assign(route);
}
shadow.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||a.target==='_blank'||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
 if(panel.open)panel.close();
 e.preventDefault();navigate(a.getAttribute('href'));
});
const q=(sel,node=document)=>node.querySelector(sel);
const all=(sel,node=document)=>Array.from(node.querySelectorAll(sel));
const tidy=s=>(s||'').trim().replace(/\s+/g,' ').slice(0,128);
const textOf=a=>tidy(a?.textContent)||tidy(a?.title)||tidy(a?.getAttribute('aria-label'));
function relative(a){
 if(!a?.href||a.origin!==location.origin||!/^https?:$/.test(a.protocol)||a.pathname.startsWith('//'))return '';
 return a.pathname.replace(/\/$/,'')||'/';
}
const notUser=/^\/(?:you|search|discover|charts|stream|feed|upload|popular|settings|stations|genres|tags|jobs|pages|imprint|signin|signout|messages|notifications|mobile|terms|people|connect|checkout|subscriptions|pro|go|artists|library|premium|account|login|logout|tracks|playlists|groups)(\/|$)/i;
const isArtist=route=>/^\/[\w-]+$/.test(route)&&!notUser.test(route);
const isTrack=route=>/^\/[\w-]+\/[\w-]+$/.test(route)&&!notUser.test(route)&&!/(?:\/sets|\/likes|\/reposts|\/following|\/followers|\/tracks|\/albums|\/popular-tracks)$/.test(route);
const accountSelectors=[
 '.userNav a.userNav__usernameLink','.header__userNavUsername[href]','a.userNav__username','a.userNav__avatar',
 '.header__userNav a[href]','.userNav a[href]','.header a[aria-label*="profile" i]',
 '.userMenu__profile[href]','.userNav__profile[href]','.userMenu a[href]','.userNavMenu a[href]','.userMenuItem a[href]','.dropdownContent a[href]',
 '.header a[href]:has(.userNav__avatar)','.header__userNav a[href]:has(.sc-artwork)'];
function profileLink(){
 for(const sel of accountSelectors){
  for(const a of all(sel)){
   const route=relative(a);
   if(isArtist(route)&&(!sel.includes('dropdownContent')||/profile|профиль/i.test(textOf(a))||a.matches('[class*="profile" i]')))return route;
  }
 }
 return '';
}
function openAccountRoute(route){
 const link=nativeLink(route);
 if(link?.matches('[aria-haspopup],.userNav__usernameButton,[role="button"]')){
  location.assign(route);return
 }
 navigate(route);
}
let profileRun=0;
function closeProfile(){
 ++profileRun;
 $('#account').hidden=true;
 root.classList.remove('owt-header');
 $('#user').setAttribute('aria-expanded','false');
}
function openProfile(){
 if(!$('#account').hidden){closeProfile();return}
 const direct=profileLink();
 if(direct){openAccountRoute(direct);return}
 const login=q('.header .signIn,.header .loginButton,.header__login,.header .signInButton');
 const menu=q('.userNav__usernameButton,button.userNav__username,.userNav__button,.header__userNav button[aria-haspopup],.userNav [role="button"][aria-haspopup]');
 if(!menu&&login){login.click();return}
 const request=++profileRun,from=location.href;
 function lookup(tries){
  if(request!==profileRun||from!==location.href||!enabled)return;
  const route=profileLink();
  if(route){
   if(menu?.getAttribute('aria-expanded')==='true')menu.click();
   closeProfile();openAccountRoute(route);return
  }
  if(tries>0){setTimeout(()=>lookup(tries-1),80);return}
  // Leave the native account controls accessible if the page changed its markup.
  $('#account').hidden=false;
  $('#user').setAttribute('aria-expanded','true');
  root.classList.add('owt-header');
  $('#handle').focus();
 }
 if(menu&&menu.getAttribute('aria-expanded')!=='true'){
  if(menu.matches('a[href]'))menu.addEventListener('click',e=>e.preventDefault(),{once:true});
  menu.click()
 }
 lookup(menu?8:0);
}
$('#user').onclick=openProfile;
$('#profile-form').onsubmit=e=>{
 e.preventDefault();
 const handle=$('#handle');
 const route='/'+handle.value.trim().replace(/^(?:https?:\/\/)?(?:www\.)?soundcloud\.com\//i,'').replace(/^[@/]|\/$/g,'');
 if(!isArtist(route)){handle.setCustomValidity('Введите короткое имя из адреса профиля SoundCloud');handle.reportValidity();return}
 closeProfile();navigate(route);
};
$('#handle').oninput=e=>e.target.setCustomValidity('');
$('#handle').onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')closeProfile()};
const resultsSelector='.headerSearch__list,.searchAutocomplete__list,.headerSearch__results,.headerSearch__suggestions,.searchAutocomplete,.searchSuggestions,.searchTypeahead,.typeahead,.searchDropdown,.headerSearch [role="listbox"],[class*="suggestion" i][role="option"]';
const loaded='.soundTitle__title,.soundTitle__username,.playableTile__mainHeading,.playableTile__usernameHeading,.trackItem__trackTitle,.trackItem__username,.soundBadge__title,.soundBadge__username,.playbackSoundBadge__titleLink,.playbackSoundBadge__lightLink,.compactTrackListItem__trackTitle,.searchItem__title';
const fold=v=>tidy(v).toLowerCase().replace(/ё/g,'е');
let searchActive=null,searchTimer,resultsTimer,mirrored=null;
const searchWatcher=new MutationObserver(changes=>{
 if(!searchActive)return;
 if(changes.some(m=>m.target.parentElement?.closest(resultsSelector)||m.target.closest?.(resultsSelector)||[...m.addedNodes].some(n=>n.matches?.(resultsSelector)||n.querySelector?.(resultsSelector)))){
  clearTimeout(resultsTimer);resultsTimer=setTimeout(showSuggestions,50);
 }
});
function mirror(term){
 const field=q('input.headerSearch__input,.headerSearch input[type="search"],.headerSearch input[name="q"]');
 if(!field||field.disabled)return;
 if(!mirrored)mirrored={field,old:field.value};
 const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
 setter.call(field,term);
 field.dispatchEvent(new Event('input',{bubbles:true}));

}
function closeSearch(){
 clearTimeout(searchTimer);clearTimeout(resultsTimer);searchWatcher.disconnect();
 if(searchActive){
  searchActive.box.hidden=true;
  searchActive.input.setAttribute('aria-expanded','false');
  searchActive.input.removeAttribute('aria-activedescendant');
 }
 searchActive=null;
 if(mirrored){
  const {field,old}=mirrored;mirrored=null;
  if(field.isConnected){
   field.value=old;
   field.dispatchEvent(new Event('input',{bubbles:true}));
  }
 }
}
function selectIndex(index){
 const {input,box,items}=searchActive;
 searchActive.index=index;
 Array.from(box.children).forEach((el,i)=>el.setAttribute('aria-selected',String(index===i)));
 if(index>=0){
  input.setAttribute('aria-activedescendant',box.children[index].id);
  box.children[index].scrollIntoView({block:'nearest'});
 }else input.removeAttribute('aria-activedescendant');
}
function choose(item){
 const route=item.route;
 closeSearch();$('#quick').hidden=true;
 // A full document navigation destroys SoundCloud's player. Keep a live
 // likes list mounted when its buttons are needed for the next skip.
 const openSeparate=()=>window.open(route,'_blank','noopener,noreferrer');
 if(likedSource&&path()==='/you/likes'&&(!songLink()||relative(songLink())===likedSource)){
  openSeparate();
  return;
 }
 // Let SoundCloud's delegated link handler route within the current page.
 // If no router claims the click, cancel the browser's full navigation.
 const link=document.createElement('a');
 link.href=route;
 link.hidden=true;
 (mounted||document.body).append(link);
 function preventReload(event){
  if(event.target!==link||event.defaultPrevented)return;
  event.preventDefault();
  openSeparate();
 }
 window.addEventListener('click',preventReload);
 try{link.click()}finally{
  window.removeEventListener('click',preventReload);
  link.remove();
 }
}
function showSuggestions(){
 if(!searchActive)return;
 const {input,box}=searchActive;
 const query=tidy(input.value),term=fold(query);
 if(!term){closeSearch();return}
 const last=searchActive.items[searchActive.index]?.route;
 const items=[],seen=new Set();
 function offer(label,route,type){
  if(!label||!route||seen.has(route)||items.length>=5)return;
  items.push({label,route,type});seen.add(route);
 }
 const words=term.split(' ');
 const matches=s=>words.every(w=>fold(s).includes(w));
 for(const container of all(resultsSelector)){
  for(const candidate of all('a[href],[role="option"],.searchAutocomplete__item,.searchSuggestions__item',container)){
   const a=candidate.closest('a')||q('a',candidate),label=textOf(a||candidate),route=relative(a);
   if(a&&!route)continue;
   if(!matches(label+' '+route))continue;
   if(isArtist(route)||isTrack(route))offer(label,route,isArtist(route)?'Артист':'Трек');
   else if(label&&label.length<88)offer(label,'/search?q='+encodeURIComponent(label),'Поиск');
  }
 }
 for(const node of all(loaded)){
  if(items.length>=5)break;
  const a=node.closest('a')||q('a',node),label=textOf(node),route=relative(a);
  if(matches(label+' '+route)&&(isArtist(route)||isTrack(route)))offer(label,route,isArtist(route)?'Артист':'Трек');
 }
 const encoded=encodeURIComponent(query);
 items.push({label:query,route:'/search/sounds?q='+encoded,type:'Треки'},{label:query,route:'/search/people?q='+encoded,type:'Артисты'});
 searchActive.items=items;
 box.replaceChildren();
 for(const [index,item] of items.entries()){
  const row=document.createElement('div'),name=document.createElement('span'),type=document.createElement('small');
  row.role='option';row.id=box.id+'-'+index;
  row.innerHTML=icon(item.type.startsWith('Артист')?'user':item.type.startsWith('Трек')?'music':'search');
  name.textContent=item.label;type.textContent=item.type;row.append(name,type);
  row.onpointerdown=e=>e.preventDefault();
  row.onclick=()=>choose(item);box.append(row)
 }
 box.hidden=false;input.setAttribute('aria-expanded','true');
 selectIndex(items.findIndex(i=>i.route===last));
}
for(const form of [$('#lookup'),$('#quick')]){
 const input=q('input',form),box=q('.results',form);
 function suggest(){
  closeSearch();
  if(!tidy(input.value))return;
  searchActive={input,box,items:[],index:-1};
  showSuggestions();
  if(input.value.trim().length>=2){
   searchTimer=setTimeout(()=>{
    searchWatcher.observe(document.body,{childList:true,subtree:true,characterData:true});
    mirror(input.value.trim());showSuggestions()
   },240);
  }
 }
 input.addEventListener('input',suggest);
 input.addEventListener('focus',suggest);
 input.addEventListener('blur',()=>{if(searchActive?.input===input)closeSearch()});
 for(const name of ['keyup','keypress'])form.addEventListener(name,e=>e.stopPropagation());
 form.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.isComposing)return;
  if(e.key==='Escape'){
   e.preventDefault();closeSearch();$('#quick').hidden=true;input.blur();return
  }
  if(!searchActive||searchActive.input!==input)return;
  const {index,items}=searchActive;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();const count=items.length;
   selectIndex(e.key==='ArrowDown'?(index+1)%count:index<1?count-1:index-1)
  }else if(e.key==='Enter'&&index>=0){
   e.preventDefault();choose(items[index])
  }
 });
 form.onsubmit=e=>{
  e.preventDefault();const term=tidy(input.value);
  if(term)choose({route:'/search?q='+encodeURIComponent(term)})
 };
}
$('#find').onclick=()=>{
 closeProfile();
 if(!$('.home').hidden&&prefs.view!=='lyrics'){$('#lookup input').focus();return}
 $('#quick').hidden=!$('#quick').hidden;
 if(!$('#quick').hidden)$('#quick input').focus();
};


// Keep SoundCloud's actual play/like buttons and the lazy-loading sentinel in place.
const tileSelector='.soundBadge,.playableTile,.trackItem,.sound,.compactTrackListItem,[data-testid="track-card"]';
const omit='.l-sidebar,.playControls,.queue,.sidebarModule,.relatedSounds,.mixedSelectionModule,.userSuggestions,.sound__comments,.relatedTracks,.discoverModule,.collectionSidebar,.recommendations';
let likesDelay;
const likesObserver=new MutationObserver(changes=>{
 if(likesDelay||!changes.some(m=>m.addedNodes.length||m.removedNodes.length))return;
 likesDelay=setTimeout(()=>{likesDelay=0;decorateLikes()},110)
});
function decorateLikes(){
 if(!mounted||!root.classList.contains('owt-likes'))return;
 const groups=new Map();
 for(const card of all(tileSelector,mounted)){
  if(card.closest(omit)||card.parentElement.closest(tileSelector))continue;
  const container=card.closest('li,.soundBadgeList__item,.playableTileList__item,.soundList__item,.trackList__item')||card;
  const group=container.parentElement;
  if(!group||group===mounted||group.matches('#app,main,.l-container'))continue;
  if(!groups.has(group))groups.set(group,[]);
  groups.get(group).push(container);
 }
 for(const [group,entries] of groups){
  if(!group.matches('ul,ol,.soundBadgeList,.playableTileList,.trackList,.soundList,.lazyLoadingList__list')&&entries.length<2)continue;
  const compact=!!group.querySelector('.trackItem,.sound,.compactTrackListItem');
  group.dataset.owtList=compact?'rows':'tiles';
  for(const entry of entries)entry.dataset.owtEntry='';
 }
}
// Follow the displayed likes only after playback was started in this list.
const likedPlay='.sc-button-play,.playButton,.trackItem__playButton,.compactTrackListItem__playButton,button[aria-label^="Play " i],button[aria-label^="Воспроизвести" i]';
function likedPath(entry){
 return all('a[href]',entry).map(relative).find(isTrack);
}
let likedSource='';
function handleLikedSkip(event){
 if(path()!=='/you/likes'||!mounted||!(event.target instanceof Element))return;
 const target=event.target;
 const entry=target.closest('[data-owt-entry]');
 if(entry&&target.closest(likedPlay)){
  likedSource=likedPath(entry)||'';
  return;
 }
 if(!likedSource||!target.closest('.playControls__next,.skipControl__next'))return;
 const current=relative(songLink());
 if(current!==likedSource)return;
 const entries=all('[data-owt-entry]',mounted);
 const active=entries.find(item=>likedPath(item)===current);
 if(!active)return;
 const list=active.closest('[data-owt-list]');
 for(let item=active.nextElementSibling;item;item=item.nextElementSibling){
  if(!item.hasAttribute('data-owt-entry')||!item.getClientRects().length||item.closest('[data-owt-list]')!==list)continue;
  const route=likedPath(item);
  if(!route||route===current)continue;
  const play=q(likedPlay,item);
  if(!play||play.closest(':disabled,[aria-disabled=true],.sc-button-disabled'))continue;
  event.preventDefault();
  event.stopImmediatePropagation();
  play.click();
  return;
 }
}
function stopLikes(){
 likedSource='';
 window.removeEventListener('click',handleLikedSkip,true);
 clearTimeout(likesDelay);likesDelay=0;likesObserver.disconnect();
 root.classList.remove('owt-likes');
 for(const el of all('[data-owt-list],[data-owt-entry]')){
  el.removeAttribute('data-owt-list');el.removeAttribute('data-owt-entry')
 }
}


// Use our packaged PNG. Keep the site's links in place so their current URLs
// are available again as soon as the user turns the theme off.
const tabIcon=document.createElement('link');
tabIcon.rel='icon';tabIcon.type='image/png';
tabIcon.href='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAALzSURBVHhe7dy9TV1BFEXhF1IWIWVQBiFdvJAyKIAOaIbwWWPpInwXgrk/M3PGZ430JQsbgc8OkAMul8vlptQQlAuCckFQLgjKBUG5ICgXBOWCoFwQlAuCckFQLgjKBUG5ICgXBOWCoFwQlAuCckFQLgjKBUG5ICgXBOWCoFwQlAvCYQ8PD7enpyd0hYRwSDn+x8fHrbzn52d8XOEg7Pb1+MtzBOEh7PLd8ZfnCEJD2Oyn4y/PEYSFsEnN8ZfnCEJCqLbl+MtzBOEgVLter+v7Vj1HEArCJi8vL+v7Vj1HEAbCZo5gagi7OIJpIezmCKaEcIgjmA7CYY5gKgincATTQDiNI5gCwqkcQXgIp3MEoSE04QjCQmjGEYSE0JQjCAehOUcQCkIXjiAMhG4cQQgIXTmC4RC6cwRDIQzhCIZBGMYRDIEwlCPoDmE4R9AVQgiOoBuEMBxBFwihOILmEMJxBE0hhOQImkEIa88IXl9fb3d3d/hc+oQQ2pYRePwqCOHVjMDjV0OYwtvb2/rmn+/9/d3j10MI7/HxcX1zvPJn1n9P30IIreb4y3MEVRDC2nL85TmCXyGEtOf45ZUfBtefS/9ACOfI8f1h8FcIoXj85hDC8PhdIITg8btBGM7jd4UwlMfvDmEYjz8EwhAefxiE7jz+UAhdefzhELrx+CEgdOHxw0BozuOHgtCUxw8HoRmPHxJCEx4/LITTefzQEE7l8cNDOI3HnwLCKTz+NBAO8/hTQTjE408HYTePPyWEXTz+tBA2m/349/f3f3+RxGzK173+XnZA2GT24xflH3PGV77u9feyA0K1/+H4hQPYqeYXNaxftOMXDuCALSOIePzCARxUM4Koxy8cwAl+GkHk4xcO4CTfjSD68QsHcKKvI5jh+IUDOFkZwSzHLxxAA7Mcv/B/ApUZgnJBUC4IygVBuSAoFwTlgqBcEJQLgnJBUC4IygVBuSAoFwTlgqBcEJQLgnJBUC4IygVBuSAoFwTlgqBE/gBQ/GRD7404SQAAAABJRU5ErkJggg==';
const originalIcons=new Map();
const iconWatcher=new MutationObserver(syncTabIcon);
function syncTabIcon(){
 if(!host.isConnected||!document.head)return;
 for(const link of originalIcons.keys())if(!link.isConnected)originalIcons.delete(link);
 for(const link of all('link[rel~="icon" i]',document.head)){
  if(link===tabIcon)continue;
  originalIcons.set(link,link.getAttribute('rel'));
  link.rel='owt-original-icon';
 }
 if(tabIcon.parentNode!==document.head)document.head.append(tabIcon);
}
function enableTabIcon(){
 syncTabIcon();
 iconWatcher.observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:['rel']});
}
function restoreTabIcon(){
 iconWatcher.disconnect();
 for(const [link,rel] of originalIcons)if(link.rel==='owt-original-icon')link.setAttribute('rel',rel);
 originalIcons.clear();tabIcon.remove();
}

const panel=document.createElement('dialog');
panel.id='listening';panel.setAttribute('aria-labelledby','stats-title');
panel.innerHTML='<header><h2 id="stats-title">Статистика</h2><button id="dismiss" aria-label="Закрыть" autofocus>'+icon('close')+'</button></header>'+
 '<div class="scope"><span>Время прослушивания</span><div><button data-days="7" aria-pressed="true">7 дней</button><button data-days="30" aria-pressed="false">30 дней</button></div></div>'+
 '<div class="metrics"><strong id="duration"></strong><span id="counts"></span></div>'+
 '<div id="chart" role="img"></div><p id="empty">Включи трек в SoundCloud. Здесь появятся время прослушивания и твои фавориты.</p>'+
 '<div class="ranks"><section><h3>Топ треков</h3><ol id="songs"></ol></section><section><h3>Топ артистов</h3><ol id="artists"></ol></section></div>'+
 '<footer><span id="privacy">Только в этом браузере · 30 дней</span><button id="reset">Очистить</button><span id="confirm" hidden>Удалить за 30 дней? <button id="yes">Удалить</button> <button id="no">Отмена</button></span></footer>';
$('.shell').append(panel);
const brand=$('.brand');
const store=chrome.storage.local;
const prefix='owtDay:';
const session=crypto.randomUUID();
let currentDay='',bucket={},modified=false,unsaved=0,previous=null,period=7,renderId=0;
function dateId(date){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function days(count){
 const today=new Date();
 return Array.from({length:count},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+1-count+i,12));
}
async function statsKeys(){
 const keys=store.getKeys?await store.getKeys():Object.keys(await store.get(null));
 return keys.filter(k=>k.startsWith(prefix));
}
async function pruneOldDays(){
 try{
  const first=dateId(days(30)[0]);
  const stale=(await statsKeys()).filter(k=>k.slice(prefix.length,prefix.length+10)<first);
  if(stale.length)await store.remove(stale);
 }catch{storageError()}
}
function storageError(){
 $('#privacy').textContent='Не удалось обновить статистику';
}
function flush(){
 if(!modified||!chrome.runtime?.id)return;
 const key=prefix+currentDay+':'+session;
 modified=false;unsaved=0;
 const data=bucket;
 store.set({[key]:data}).catch(()=>{
  if(bucket===data)modified=true;
  storageError()
 });
}
function record(track,seconds){
 const today=dateId(new Date());
 if(today!==currentDay){
  flush();
  if(currentDay)pruneOldDays();
  currentDay=today;bucket={};
 }
 const entry=bucket[track.route]??={title:track.title,artist:track.artist,profile:track.profile,seconds:0};
 entry.seconds+=seconds;
 unsaved+=seconds;modified=true;
 if(unsaved>=10)flush();
 if(panel.open)renderStats();
}
function playerTime(player){
 const time=q('.playbackTimeline__timePassed',player);
 const label=time?.querySelector('[aria-hidden="true"]')?.textContent||time?.textContent||'';
 const clock=label.match(/(?:\d+:)?\d{1,3}:\d\d/);
 if(clock)return clock[0].split(':').reduce((n,s)=>60*n+Number(s),0);
 const value=q('.playbackTimeline__progressWrapper[aria-valuenow]',player)?.getAttribute('aria-valuenow');
 return value?Math.floor(Number(value)):NaN;
}
function stopListening(){
 previous=null;brand.removeAttribute('data-playing');flush();
}
function samplePlayer(){
 const player=q('.playControls__inner')||q('.playControls');
 if(!player){stopListening();return}
 const button=q('.playControl,.playControls__play',player);
 const active=button?.matches('.playing,.m-playing,[title^="Pause" i],[aria-label^="Pause" i],[title^="Пауза" i],[aria-label^="Пауза" i]');
 const paused=!active&&button?.matches('[title="Play" i],[aria-label="Play" i],[title="Воспроизвести" i],[aria-label="Воспроизвести" i]');
 if(paused){stopListening();return}
 const title=q('.playbackSoundBadge__titleLink,.playbackSoundBadge__titleContext a[href*="/"][title]',player);
 const link=title?.closest('a')||title?.querySelector('a');
 const route=relative(link);
 const position=playerTime(player),now=performance.now();
 if(!isTrack(route)||!Number.isFinite(position)){
  stopListening();brand.toggleAttribute('data-playing',!!active);return;
 }
 if(previous?.active&&!active){
  stopListening();return
 }
 if(!previous||previous.route!==route){
  flush();
  previous={route,position,at:now,moving:false,active};
 }
 const delta=position-previous.position,elapsed=(now-previous.at)/1000;
 // Only a normal forward tick earns time. A stalled, skipped or reset
 // timeline establishes a new baseline instead.
 if(delta!==0){
  const valid=delta>0&&elapsed<=75&&delta<=Math.ceil(elapsed+.12)&&Math.abs(delta-elapsed)<1.65;
  if(prefs.tracking&&valid&&(active===previous.active||previous.moving)){
   const by=q('.playbackSoundBadge__lightLink,.playbackSoundBadge__username a',player);
   const profile=relative(by?.closest('a')||by?.querySelector('a'));
   const label=node=>textOf(node?.querySelector('[aria-hidden="true"]'))||tidy(node?.title)||textOf(node);
   record({route,title:label(title)||route.split('/')[2],artist:label(by)||route.split('/')[1],profile:isArtist(profile)?profile:''},delta);
  }
  previous={route,position,at:now,moving:valid,active};
 }else if(elapsed>2.5){
  previous.moving=false;previous.at=now;flush();
 }
 previous.active=active;
 brand.toggleAttribute('data-playing',!!active||previous.moving);
}
window.addEventListener('pagehide',stopListening);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

let historyCache={};
function duration(seconds){
 const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),s=seconds%60;
 return h?h+' ч '+m+' мин':m?m+' мин '+s+' с':s+' с';
}
function ranking(selector,records){
 const box=$(selector);
 const sorted=[...records.values()].sort((a,b)=>b.seconds-a.seconds).slice(0,5);
 const layout=JSON.stringify(sorted.map(t=>[t.route,t.name,t.by]));
 if(box.layout===layout){
  for(const [i,t] of sorted.entries()){
   const row=box.children[i];
   row.lastElementChild.textContent=duration(t.seconds);
   row.style.setProperty('--share',100*t.seconds/sorted[0].seconds+'%');
  }
  return;
 }
 const focused=box.contains(shadow.activeElement)?shadow.activeElement.getAttribute('href'):null;
 box.layout=layout;box.replaceChildren();
 for(const [i,item] of sorted.entries()){
  const row=document.createElement('li'),rank=document.createElement('span'),name=document.createElement(item.route?'a':'span'),time=document.createElement('time');
  rank.textContent=String(i+1).padStart(2,'0');
  if(item.route)name.href=item.route;
  name.textContent=item.name;name.title=item.name;
  if(item.by){
   const artist=document.createElement('small');artist.textContent=item.by;name.append(artist);
   name.title+=' · '+item.by;
  }
  time.textContent=duration(item.seconds);
  row.style.setProperty('--share',100*item.seconds/sorted[0].seconds+'%');
  row.append(rank,name,time);box.append(row);
  if(focused&&item.route===focused)name.focus({preventScroll:true});
 }
}
function renderStats(){
 const dates=days(period),daily=new Map(dates.map(d=>[dateId(d),0]));
 const songs=new Map(),artists=new Map();
 let total=0;
 for(const [key,data] of Object.entries({...historyCache,[prefix+currentDay+':'+session]:bucket})){
  const day=key.slice(prefix.length,prefix.length+10);
  if(!daily.has(day)||!data)continue;
  for(const [route,t] of Object.entries(data)){
   if(!isTrack(route)||!Number.isFinite(t?.seconds)||t.seconds<=0)continue;
   const by=isArtist(t.profile)?t.profile:'';
   const artistKey=by||t.artist;
   if(!songs.has(route))songs.set(route,{name:t.title,by:t.artist,route,seconds:0});
   if(!artists.has(artistKey))artists.set(artistKey,{name:t.artist,route:by,seconds:0});
   songs.get(route).seconds+=t.seconds;artists.get(artistKey).seconds+=t.seconds;
   daily.set(day,daily.get(day)+t.seconds);total+=t.seconds;
  }
 }
 $('#duration').textContent=duration(total);
 $('#counts').textContent='Треков '+songs.size+'  /  Артистов '+artists.size;
 const chart=$('#chart'),peak=Math.max(1,...daily.values());
 if(chart.childElementCount!==period)chart.replaceChildren();
 const descriptions=[];
 for(const [i,d] of dates.entries()){
  const seconds=daily.get(dateId(d)),day=chart.children[i]||document.createElement('div');
  if(!day.parentNode){
   day.append(document.createElement('i'),document.createElement('span'));chart.append(day);
  }
  const [bar,label]=day.children;
  const short=d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'});
  day.title=short+' · '+duration(seconds);descriptions.push(day.title);
  bar.style.height=Math.max(2,seconds*100/peak)+'%';
  bar.classList.toggle('filled',seconds>0);
  label.textContent=period===7?d.toLocaleDateString('ru-RU',{weekday:'short'}):i%7===0&&i<28||i===29?short:'';
 }
 chart.setAttribute('aria-label',descriptions.join(', '));
 $('.ranks').hidden=!total;$('#empty').hidden=!!total;
 ranking('#songs',songs);ranking('#artists',artists);
}
async function loadStats(){
 const id=++renderId;
 try{
  const keys=await statsKeys();
  const data=keys.length?await store.get(keys):{};
  if(id!==renderId||!panel.open)return;
  historyCache=data;
 }catch{storageError()}
 renderStats();
}
$('#stats').onclick=()=>{
 closeProfile();closeSearch();$('#quick').hidden=true;
 $('#confirm').hidden=true;$('#reset').hidden=false;
 panel.showModal();panel.scrollTop=0;renderStats();loadStats();refreshKnot();
};
panel.onclose=()=>{if(panel.open)return;++renderId;historyCache={};refreshKnot()};
$('#dismiss').onclick=()=>panel.close();
panel.addEventListener('keydown',e=>e.stopPropagation());
panel.onclick=e=>{
 if(e.target!==panel)return;
 const b=panel.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();
};
for(const button of all('[data-days]',panel))button.onclick=()=>{
 period=Number(button.dataset.days);
 for(const b of all('[data-days]',panel))b.setAttribute('aria-pressed',String(b===button));
 renderStats();
};
$('#reset').onclick=()=>{$('#reset').hidden=true;$('#confirm').hidden=false;$('#no').focus()};
$('#no').onclick=()=>{$('#reset').hidden=false;$('#confirm').hidden=true;$('#reset').focus()};
function clearLocalCounts(){
 ++renderId;bucket={};historyCache={};unsaved=0;modified=false;previous=null;
 if(panel.open)renderStats();
}
$('#yes').onclick=async()=>{
 $('#yes').disabled=true;
 try{
  clearLocalCounts();
  await store.set({owtCleared:Date.now()});
  const keys=await statsKeys();
  if(keys.length)await store.remove(keys);
  clearLocalCounts();$('#no').click();
 }catch{storageError()}finally{$('#yes').disabled=false}
};
chrome.storage.onChanged?.addListener((changes,area)=>{
 if(area!=='local')return;
 if(changes.owtCleared)clearLocalCounts();
 if(!panel.open)return;
 for(const [key,change] of Object.entries(changes)){
  if(!key.startsWith(prefix)||key.endsWith(':'+session))continue;
  if(change.newValue)historyCache[key]=change.newValue;
  else delete historyCache[key];
  renderStats();
 }
});



const cover=document.createElement('section');
cover.id='cover';cover.hidden=true;cover.setAttribute('aria-label','Текущий трек');
cover.innerHTML='<div class="sleeve">'+icon('music')+'<img alt="" hidden>'+
 '<button id="toggle-lyrics" type="button" aria-controls="lyrics" aria-describedby="genius-hint">'+icon('lyrics')+'</button>'+
 '<div class="transport">'+
 '<button id="back-track" aria-label="Предыдущий трек" title="Предыдущий трек">'+icon('prev')+'</button>'+
 '<button id="toggle-track" aria-label="Воспроизвести">'+icon('resume')+'</button>'+
 '<button id="next-track" aria-label="Следующий трек" title="Следующий трек">'+icon('next')+'</button></div></div>'+
 '<div class="caption" aria-live="polite"><strong></strong><span></span></div>';
$('.visual').append(cover);
const sleeve=q('.sleeve',cover);
const lyricsToggle=$('#toggle-lyrics');
lyricsToggle.onclick=()=>{
 const opening=prefs.view!=='lyrics';
 savePrefs({view:opening?'lyrics':'cover'});
 if(matchMedia('(max-width:770px)').matches){
  (opening?$('#lyrics'):sleeve).scrollIntoView({block:'nearest',behavior:reducedMotion.matches?'instant':'smooth'});
 }
};
let hideControls;
function showControls(timed){
 clearTimeout(hideControls);
 sleeve.classList.add('show-controls');
 if(timed)hideControls=setTimeout(()=>sleeve.classList.remove('show-controls'),3000);
}
sleeve.onpointerenter=e=>{if(e.pointerType==='mouse')showControls(false)};
sleeve.onpointerleave=e=>{if(e.pointerType==='mouse')sleeve.classList.remove('show-controls')};
sleeve.onpointerdown=e=>{
 if(e.pointerType==='mouse')return;
 if(!e.target.closest('button')&&sleeve.classList.contains('show-controls')){
  clearTimeout(hideControls);sleeve.classList.remove('show-controls');
 }else showControls(true);
};
const artwork=q('img',cover);
const footer=document.createElement('div');
footer.className='track-actions';
footer.innerHTML='<button id="track-like" aria-label="Нравится">'+icon('heart')+'</button>'+
 '<button id="track-share" title="Скопировать ссылку" aria-label="Скопировать ссылку">'+icon('share')+'</button>'+
 '<button id="track-more" title="Ещё" aria-label="Ещё" aria-expanded="false">'+icon('dots')+'</button>'+
 '<div id="track-options" hidden><button id="open-song">Открыть трек</button><button id="open-writer">Открыть профиль</button><button id="open-queue">Очередь</button></div>'+
 '<small role="status" id="share-state" hidden></small>';
cover.append(footer);
const likeSelector='.playbackSoundBadge .sc-button-like,.playbackSoundBadge__like';
const queueSelector='.playbackSoundBadge__showQueue,.playControls__inlineQueueButton';
const songLink=()=>q('a.playbackSoundBadge__titleLink,.playbackSoundBadge__titleLink a');
const authorLink=()=>q('a.playbackSoundBadge__lightLink,.playbackSoundBadge__username a');
function closeOptions(){
 $('#track-options').hidden=true;$('#track-more').setAttribute('aria-expanded','false');
}
$('#track-like').onclick=()=>{nativeButton(likeSelector)?.click();updateCover()};
$('#track-more').onclick=()=>{
 const menu=$('#track-options');menu.hidden=!menu.hidden;
 $('#track-more').setAttribute('aria-expanded',String(!menu.hidden));
};
footer.addEventListener('keydown',e=>{if(e.key==='Escape'){closeOptions();$('#track-more').focus()}});
footer.addEventListener('focusout',e=>{if(!footer.contains(e.relatedTarget))closeOptions()});
shadow.addEventListener('pointerdown',e=>{if(!footer.contains(e.target))closeOptions()});
$('#open-song').onclick=()=>{closeOptions();songLink()?.click()};
$('#open-writer').onclick=()=>{closeOptions();authorLink()?.click()};
$('#open-queue').onclick=()=>{closeOptions();nativeButton(queueSelector)?.click()};
let shareTimer;
$('#track-share').onclick=async()=>{
 const route=relative(songLink());
 if(!isTrack(route))return;
 const status=$('#share-state');
 try{await navigator.clipboard.writeText('https://soundcloud.com'+route);status.textContent='Ссылка скопирована'}
 catch{status.textContent='Не удалось скопировать ссылку'}
 status.hidden=false;clearTimeout(shareTimer);shareTimer=setTimeout(()=>status.hidden=true,2300);
};
function syncCard(){
 const like=nativeButton(likeSelector);
 const liked=!!like?.matches('.sc-button-selected,[aria-pressed=true],[title^="Unlike" i]');
 const button=$('#track-like');
 button.disabled=!like;button.setAttribute('aria-pressed',String(liked));
 button.title=liked?'Убрать из любимых':'Нравится';button.setAttribute('aria-label',button.title);
 $('#track-share').disabled=!isTrack(relative(songLink()));
 $('#open-song').disabled=!songLink();
 $('#open-writer').disabled=!authorLink();
 $('#open-queue').disabled=!nativeButton(queueSelector);

}

let source='',small='';
artwork.onload=()=>{artwork.hidden=false;syncDock()};
artwork.onerror=()=>{
 if(!source)return;
 if(small&&artwork.src!==small)artwork.src=small;
 else artwork.hidden=true;
};
function artSource(player){
 const avatar=q('.playbackSoundBadge__avatar,.playbackSoundBadge__artwork',player);
 if(!avatar)return '';
 for(const node of [q('img',avatar),...all('[style*="url("],.sc-artwork,.image',avatar),avatar]){
  if(!node)continue;
  const url=node.currentSrc||node.src||getComputedStyle(node).backgroundImage.match(/url\(["']?([^"')]+)/)?.[1];
  if(url&&/^(https:\/\/([a-z0-9-]+\.)*sndcdn\.com\/|data:image\/(?:png|jpeg|webp);base64,)/i.test(url))return url;
 }
 return '';
}
const transport=[
 ['#back-track','.skipControl__previous,.playControls__prev'],
 ['#toggle-track','.playControl,.playControls__play'],
 ['#next-track','.skipControl__next,.playControls__next']
];
function nativeButton(selector){
 const player=q('.playControls__inner')||q('.playControls');
 if(!player)return null;
 const b=q(selector,player);
 return b&&!b.matches(':disabled,[aria-disabled=true],.m-disabled,.sc-button-disabled')?b:null;
}
for(const [id,selector] of transport)$(id).onclick=()=>{
 nativeButton(selector)?.click();samplePlayer();updateCover();
};
function updateCover(){
 if(cover.hidden||$('.home').hidden)return;
 const player=q('.playControls__inner')||q('.playControls');
 syncCard();
 const title=player&&q('.playbackSoundBadge__titleLink',player);
 const by=player&&q('.playbackSoundBadge__lightLink,.playbackSoundBadge__username a',player);
 const label=node=>textOf(node?.querySelector('[aria-hidden=true]'))||textOf(node);
 for(const [sel,value] of [['strong',label(title)||'Выбери трек'],['.caption span',label(by)]]){
  const node=q(sel,cover);
  if(node.textContent!==value){node.textContent=value;node.title=value}
 }
 if(prefs.view==='lyrics')syncLyrics(label(title),label(by),relative(songLink()));
 const url=player?artSource(player):'';
 if(url!==source){
  source=url;small=url;artwork.hidden=true;
  if(url)artwork.src=url.replace(/-(?:large|small|badge|t\d+x\d+|crop|mini|tiny)(?=\.(?:jpg|jpeg|png|webp)(?:\?|$))/i,'-t500x500');
  else artwork.removeAttribute('src');
 }
 for(const [id,selector] of transport)$(id).disabled=!nativeButton(selector);
 const playing=brand.hasAttribute('data-playing'),toggle=$('#toggle-track');
 const name=playing?'Пауза':'Воспроизвести';
 if(toggle.title!==name){
  toggle.title=name;toggle.setAttribute('aria-label',name);toggle.innerHTML=icon(playing?'pause':'resume');
 }
}

const lyrics=document.createElement('section');
lyrics.id='lyrics';lyrics.hidden=true;lyrics.setAttribute('aria-label','Текст песни');
lyrics.innerHTML='<header><h2>Текст песни</h2><a id="genius-link" hidden target="_blank" rel="noopener noreferrer" href="https://genius.com/">Genius ↗</a></header>'+
 '<div class="lyric-area"><div id="lyrics-state" role="status"></div><div id="lyrics-frame"></div>'+
 '<div id="timed-lyrics" hidden><div id="lyric-window"><p></p><p id="lyric-now" aria-current="true"></p><p></p></div></div></div>'+
 '<div id="lyrics-options" hidden><form id="genius-search"><input type="search" aria-label="Поиск текста песни" placeholder="Исполнитель и трек" maxlength="128" required><button aria-label="Найти">'+icon('search')+'</button><button id="lyrics-close" type="button" aria-label="Закрыть">'+icon('close')+'</button></form><div id="lyrics-results"></div></div>';
$('.home').append(lyrics);
$('#track-options').insertAdjacentHTML('beforeend',
 '<button id="lyrics-change" hidden aria-expanded="false" aria-controls="lyrics-options">Поиск текста</button>'+
 '<div id="line-controls" hidden role="group" aria-label="Подстройка текста"><button id="line-earlier" title="Показывать на 0,2 с раньше" aria-label="На 0,2 секунды раньше">−</button>'+
 '<button id="line-offset">0,0 с</button><button id="line-later" title="Показывать на 0,2 с позже" aria-label="На 0,2 секунды позже">+</button></div>');
const lyricState=$('#lyrics-state'), lyricFrame=$('#lyrics-frame'), lyricOptions=$('#lyrics-options');
const lyricQuery=$('#genius-search input'), lyricLink=$('#genius-link');
let lyricKey='',lyricRevision=0,lyricTimer,lyricTimeout,lyricEmbed,lyricHits=[],lyricChoice=0;
const timedPanel=$('#timed-lyrics'),lyricWindow=$('#lyric-window');
const lineSlots=all('p',lyricWindow);
let lines=[],lineIndex=-2,lineTimer,shiftMs=0,lastSecond=-1,secondAt=0,subsecond=0;
function parseLines(raw){
 const offset=Number(raw.match(/\[offset:\s*([+-]?\d+)\]/i)?.[1]||0);
 const entries=[];
 for(const line of raw.split(/\r?\n/)){
  const stamps=/\[(\d{1,3}):([0-5]\d)(?:[.:](\d{1,3}))?\]/g;
  const text=line.replace(stamps,'').replace(/<\d+:\d+(?:\.\d+)?>/g,'').trim().slice(0,600);
  for(const [,minutes,seconds,fraction=''] of line.matchAll(stamps)){
   const at=Number(minutes)*60000+Number(seconds)*1000+Number(fraction.padEnd(3,'0'))-offset;
   entries.push({at,text});
   if(entries.length>1500)return [];
  }
 }
 entries.sort((a,b)=>a.at-b.at);
 const result=[];
 for(const entry of entries){
  const prev=result.at(-1);
  if(prev?.at===entry.at){
   if(entry.text&&entry.text!==prev.text)prev.text=[prev.text,entry.text].filter(Boolean).join(' · ').slice(0,600);
  }else if(entry.text||prev?.text)result.push(entry);
 }
 return result.filter(l=>l.text).length>=2?result:[];
}
function lyricClock(node){
 const label=node?.querySelector('[aria-hidden=true]')?.textContent||node?.textContent||'';
 const stamp=label.match(/(?:\d+:)?\d{1,3}:\d\d/);
 return stamp?stamp[0].split(':').reduce((n,s)=>n*60+Number(s),0):NaN;
}
const lyricTimeline=()=>q(':is(.playControls__inner,.playControls) .playbackTimeline');
function trackSeconds(timeline=lyricTimeline()){
 if(!timeline)return NaN;
 return lyricClock(q('.playbackTimeline__duration',timeline)||timeline.lastElementChild);
}
function playbackMs(){
 const timeline=lyricTimeline();
 if(!timeline)return NaN;
 const total=trackSeconds(timeline);
 const clock=lyricClock(q('.playbackTimeline__timePassed',timeline)||timeline.firstElementChild);
 const bar=q('.playbackTimeline__progressBar',timeline);
 const width=bar?.style.width;
 const slider=q('[aria-valuenow]',timeline);
 const value=Number(slider?.getAttribute('aria-valuenow')??NaN);
 const max=Number(slider?.getAttribute('aria-valuemax'));
 // Prefer the fractional progress when it agrees with SoundCloud's clock.
 const scale=bar?.style.transform.match(/scaleX\(([\d.]+)\)/i);
 const fraction=scale?Number(scale[1]):width?.endsWith('%')?parseFloat(width)/100:NaN;
 const precise=total*fraction;
 const position=max>0&&total>0?total*value/max:value;
 const agrees=t=>Number.isFinite(t)&&(!Number.isFinite(clock)||Math.abs(clock-t)<1.02);
 if(agrees(precise)&&fraction>=0&&fraction<=1)return Math.round(precise*1000);
 if(agrees(position)&&(!Number.isInteger(position)||!Number.isFinite(clock)))return Math.round(position*1000);
 if(!Number.isFinite(clock))return NaN;
 // For second-only labels, interpolate at most one tick. Never run through buffering.
 const now=performance.now();
 if(clock!==lastSecond){
  secondAt=clock===lastSecond+1?now:0;lastSecond=clock;subsecond=0;
 }
 if(!brand.hasAttribute('data-playing'))secondAt=0;
 if(secondAt)subsecond=Math.min(990,now-secondAt);
 return clock*1000+subsecond;
}
function lineLayout(slot){
 const style=getComputedStyle(slot);
 return {y:slot.offsetTop+slot.offsetHeight/2,size:parseFloat(style.fontSize),color:style.color};
}
function clearLineMotion(){
 lyricWindow.querySelector('.departing')?.remove();
 for(const slot of lineSlots)for(const motion of slot.getAnimations())motion.cancel();
}
// Move the same words between measured positions, including wrapped lines.
function slideLines(before,direction,duration){
 const after=lineSlots.map(lineLayout);
 const timing={duration,easing:'cubic-bezier(.22,.7,.25,1)'};
 for(let i=0;i<3;i++){
  const slot=lineSlots[i],from=before[i+direction],to=after[i];
  if(!slot.textContent)continue;
  if(from){
   slot.animate([
    {transform:'translateY('+(from.y-to.y)+'px) scale('+(from.size/to.size)+')',color:from.color},
    {transform:'translateY(0) scale(1)',color:to.color}
   ],timing);
  }else{
   slot.animate([{opacity:0,transform:'translateY('+(direction*22)+'px)'},{opacity:1,transform:'translateY(0)'}],
    {...timing,duration:duration*.68,delay:duration*.32,fill:'backwards'});
  }
 }
 const exit=lyricWindow.querySelector('.departing');
 if(exit){
  const motion=exit.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY('+(-direction*20)+'px)'}],
   {duration:duration*.32,easing:'ease-in',fill:'forwards'});
  motion.onfinish=()=>exit.remove();
 }
}
function updateLine(){
 if(!lines.length||document.hidden)return;
 const ms=playbackMs()+shiftMs;
 let lo=0,hi=lines.length;
 while(lo<hi){
  const mid=(lo+hi)>>1;
  if(lines[mid].at<=ms)lo=mid+1;else hi=mid;
 }
 const index=lo-1;
 if(index===lineIndex)return;
 const step=index-lineIndex;
 const animate=Math.abs(step)===1&&lineIndex!==-2&&!reducedMotion.matches;
 clearLineMotion();
 const before=animate?lineSlots.map(lineLayout):null;
 if(animate){
  const leaving=lineSlots[step>0?0:2];
  if(leaving.textContent){
   const exit=document.createElement('span');
   exit.className='departing';exit.setAttribute('aria-hidden','true');
   exit.textContent=leaving.textContent;exit.style.top=leaving.offsetTop+'px';
   lyricWindow.append(exit);
  }
 }
 lineIndex=index;
 const text=lines[index]?.text||'';
 const group=[lines[index-1]?.text||'',text||'•••',lines[index+1]?.text||''];
 for(let i=0;i<3;i++){
  const slot=lineSlots[i];
  slot.textContent=group[i];
  slot.classList.toggle('long',group[i].length>40);
  slot.classList.toggle('extra-long',group[i].length>75);
 }
 lyricWindow.classList.toggle('instrumental',!text);
 if(animate)slideLines(before,step,Math.max(100,Math.min(390,((lines[index+1]?.at??Infinity)-ms)*.75)));
}
function stopTimed(){
 clearLineMotion();
 clearInterval(lineTimer);lines=[];lineIndex=-2;lastSecond=-1;secondAt=0;subsecond=0;
 timedPanel.hidden=true;$('#line-controls').hidden=true;shiftMs=0;
 for(const node of lineSlots)node.textContent='';
}
function adjustLine(delta){
 shiftMs=Math.max(-10000,Math.min(10000,shiftMs+delta));
 const label=$('#line-offset');
 label.textContent=shiftMs?(shiftMs>0?'−':'+')+(Math.abs(shiftMs)/1000).toFixed(1).replace('.',',')+' с':'0,0 с';
 label.title=shiftMs?'Сбросить сдвиг':'Синхронизация по времени трека';
 $('#line-earlier').disabled=shiftMs===10000;
 $('#line-later').disabled=shiftMs===-10000;
 updateLine();
}
$('#line-earlier').onclick=()=>adjustLine(200);
$('#line-later').onclick=()=>adjustLine(-200);
$('#line-offset').onclick=()=>adjustLine(-shiftMs);
function startTimed(song){
 lines=song.lines;
 timedPanel.hidden=false;$('#line-controls').hidden=false;
 lyricMessage('');
 adjustLine(0);
 lineTimer=setInterval(updateLine,60);
}
document.addEventListener('visibilitychange',updateLine);

function chooseLyrics(open,focus=true){
 lyricOptions.hidden=!open;
 $('#lyrics-change').setAttribute('aria-expanded',String(open));
 if(open&&focus){lyricQuery.focus();lyricQuery.select()}
}
function clearEmbed(){
 stopTimed();
 lyricLink.hidden=true;
 clearTimeout(lyricTimeout);
 lyricEmbed=null;lyricFrame.replaceChildren();
}
function lyricMessage(msg){
 lyricState.textContent=msg;lyricState.hidden=!msg;
}
function resetLyrics(){
 lyricRevision++;clearTimeout(lyricTimer);clearEmbed();
 lyricKey='';lyricHits=[];lyricChoice=0;lyricQuery.value='';
 chooseLyrics(false);$('#lyrics-results').replaceChildren();lyricLink.href='https://genius.com/';
 lyricMessage('Включи трек, чтобы увидеть текст песни.');
}
function widgetError(){
 clearEmbed();lyricLink.hidden=false;lyricMessage('Текст не загрузился. Открой трек на Genius или воспользуйся поиском в меню «Ещё».');
}
window.addEventListener('message',e=>{
 if(!lyricEmbed||e.source!==lyricEmbed.contentWindow||e.data?.type!=='owt-genius-loaded')return;
 clearTimeout(lyricTimeout);
 if(e.data.ok!==true){widgetError();return}
 lyricEmbed.hidden=false;lyricMessage('');
});
function showSong(song){
 clearEmbed();chooseLyrics(false);
 lyricChoice=song.id;
 if(song.lines){startTimed(song);return}
 lyricLink.href=song.url;lyricLink.hidden=false;
 lyricMessage('Загружаем текст…');
 const frame=document.createElement('iframe');
 frame.title=song.artist+' — '+song.title+' · Genius';
 frame.referrerPolicy='no-referrer';
 frame.hidden=true;
 frame.src=chrome.runtime.getURL('lyrics.html')+'#'+song.id;
 lyricEmbed=frame;
 lyricFrame.append(frame);
 lyricTimeout=setTimeout(widgetError,12000);
}
function displayHits(){
 const list=$('#lyrics-results');
 list.replaceChildren();
 for(const song of lyricHits){
  const btn=document.createElement('button');
  const seconds=Math.round(song.seconds||0);
  btn.textContent=song.artist+' — '+song.title+(song.lines?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):' · Genius');
  if(song.id===lyricChoice)btn.setAttribute('aria-current','true');
  btn.onclick=()=>{showSong(song);$('#track-more').focus({preventScroll:true});displayHits()};
  list.append(btn);
 }
}
function lyricWords(s){
 return s.toLowerCase().replace(/ё/g,'е').replace(/\s*[\[(](?:prod\.?|official|lyrics|audio|visualizer|feat\.?|ft\.?|remaster)[^\])]*[\])]/gi,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
function lyricsRank(song,title,artist){
 const t=lyricWords(song.title),a=lyricWords(song.artist),raw=lyricWords(title),by=lyricWords(artist);
 if(!t||!raw)return 0;
 const name=raw===t?6:(' '+raw+' ').includes(' '+t+' ')?4:0;
 if(!name)return 0;
 return name+(a&&by&&(a===by||by.includes(a)||a.includes(by)||raw.includes(a))?3:0);
}
async function searchLyrics(term,title,artist,manual=false){
 const revision=++lyricRevision;
 clearTimeout(lyricTimer);clearEmbed();chooseLyrics(false);
 lyricChoice=0;lyricHits=[];displayHits();
 lyricLink.href='https://genius.com/search?q='+encodeURIComponent(term);
 lyricMessage('Ищем текст с таймингом…');
 try{
  const request=type=>chrome.runtime.sendMessage({type,term}).then(r=>r?.songs).catch(()=>null);
  const current=()=>revision===lyricRevision&&host.isConnected;
  const genius=request('genius-search');
  const timed=await request('lrc-search');
  if(!current())return;
  const total=trackSeconds();
  const delta=s=>Number.isFinite(total)&&total>0?Math.abs(s.seconds-total):0;
  const rank=s=>lyricsRank(s,title,artist);
  const matches=s=>manual||rank(s)>=(artist?7:6);
  const synced=(timed||[]).filter(s=>s.lrc)
   .sort((a,b)=>rank(b)-rank(a)||delta(a)-delta(b))
   .map(s=>({...s,lines:parseLines(s.lrc)})).filter(s=>s.lines.length);
  const best=synced.find(s=>matches(s)&&delta(s)<=3);
  lyricHits=synced.slice(0,6);
  if(best){
   if(!lyricHits.includes(best))lyricHits.unshift(best);
   showSong(best);displayHits();
  }
  const plain=await genius;
  if(!current())return;
  if(plain){
   if(!manual)plain.sort((a,b)=>rank(b)-rank(a));
   lyricHits.push(...plain);
  }
  if(!lyricHits.length){
   if(!plain)throw Error('Search failed');
   lyricLink.hidden=false;lyricMessage('Текст не найден. Открой «Ещё» под обложкой и выбери «Поиск текста».');return
  }
  if(!lyricChoice){
   if(plain?.length&&matches(plain[0]))showSong(plain[0]);
   else {lyricMessage('Проверь совпадение. Выбери подходящий трек в списке.');chooseLyrics(true,false)}
  }
  displayHits();
 }catch{
  if(lyricRevision===revision){lyricLink.hidden=false;lyricMessage('Нет ответа от сервиса текстов. Попробуй повторить поиск.')}
 }
}
function syncLyrics(title,artist,route){
 const key=JSON.stringify([route,title,artist]);
 if(key===lyricKey)return;
 resetLyrics();lyricKey=key;
 if(!title)return;
 const term=tidy((artist&&!title.toLowerCase().includes(artist.toLowerCase())?artist+' ':'')+title);
 lyricQuery.value=term;
 lyricMessage('Ищем текст с таймингом…');
 lyricTimer=setTimeout(()=>searchLyrics(term,title,artist),550);
}
$('#lyrics-change').onclick=()=>{closeOptions();chooseLyrics(true)};
$('#lyrics-close').onclick=()=>{chooseLyrics(false);$('#track-more').focus({preventScroll:true})};
$('#genius-search').onsubmit=e=>{
 e.preventDefault();const term=tidy(lyricQuery.value);if(term)searchLyrics(term,'','',true);
};
for(const type of ['keyup','keydown','keypress'])lyricOptions.addEventListener(type,e=>{
 e.stopPropagation();
 if(type==='keydown'&&e.key==='Escape'){e.preventDefault();$('#lyrics-close').click()}
});

// The site owns the volume. Forward changes only to a native slider with
// a readable value, and let its actual value drive our horizontal control.
const extras=document.createElement('div');
extras.id='dock-tools';
extras.innerHTML='<input type="range" min="0" max="100" aria-label="Громкость" hidden>'+
 '<button title="Очередь" aria-label="Очередь">'+icon('playlist')+'</button>'+
 '<button title="Перейти к треку" aria-label="Перейти к треку">'+icon('music')+'</button>'+
 '<button title="Увеличить обложку" aria-label="Увеличить обложку">'+icon('expand')+'</button>';
shadow.append(extras);
const [level,queueBtn,songBtn,zoomBtn]=extras.children;
queueBtn.onclick=()=>nativeButton(queueSelector)?.click();
songBtn.onclick=()=>songLink()?.click();
const enlarged=document.createElement('dialog');
enlarged.id='enlarged';enlarged.setAttribute('aria-label','Обложка трека');
enlarged.innerHTML='<img alt=""><button aria-label="Закрыть">'+icon('close')+'</button>';
shadow.append(enlarged);
zoomBtn.onclick=()=>{
 q('img',enlarged).src=artwork.src;
 enlarged.showModal();refreshKnot();
};
enlarged.onclick=()=>enlarged.close();
enlarged.onclose=()=>{q('img',enlarged).removeAttribute('src');refreshKnot()};
function nativeVolume(){
 const input=q('.playControls__volume input[type=range]');
 if(input)return input;
 const slider=q('.playControls__volume [role="slider"][aria-valuenow],.volume[role="slider"][aria-valuenow]');
 const root=slider?.closest('.volume,.playControls__volume');
 return root&&q('.volume__sliderWrapper,.volume__sliderBackground',root)?slider:null;
}
let dockAvatar=null,dockSource='';
function clearDockArt(){
 dockAvatar?.style.removeProperty('--owt-thumbnail');
 dockAvatar=null;dockSource='';
}
function syncDockArt(){
 const player=q('.playControls__inner')||q('.playControls');
 const avatar=player&&q('.playbackSoundBadge__avatar',player);
 if(avatar!==dockAvatar)clearDockArt();
 if(!avatar)return;
 const url=cover.hidden||$('.home').hidden?artSource(player):source;
 if(!url){if(dockAvatar)clearDockArt();return}
 if(dockSource===url&&avatar.style.getPropertyValue('--owt-thumbnail'))return;
 dockAvatar=avatar;dockSource=url;
 avatar.style.setProperty('--owt-thumbnail','url("'+CSS.escape(url)+'")');
}
let dragging=false, lastVolumeWrite=-Infinity;
function bounds(slider){
 const input=slider.matches('input');
 const min=Number(input?slider.min:slider.getAttribute('aria-valuemin'))||0;
 const value=Number(input?slider.value:slider.getAttribute('aria-valuenow'));
 const max=Number(input?slider.max:slider.getAttribute('aria-valuemax'))||(input||value>1?100:1);
 return {min,max,value};
}
function paintLevel(){
 const percent=level.value+'%';
 level.style.setProperty('--vol',percent);
 level.title=percent;
 level.setAttribute('aria-valuetext',percent);
}
function syncDock(){
 if(innerWidth<850)return;
 syncDockArt();
 const slider=nativeVolume();
 extras.hidden=!q('.playControls__elements');
 level.hidden=!slider;
 host.toggleAttribute('data-custom-volume',!!slider&&!extras.hidden);
 if(slider&&!dragging&&performance.now()-lastVolumeWrite>180){
  const {min,max,value}=bounds(slider);
  level.value=slider.closest('.m-muted')?0:100*(value-min)/(max-min);
  paintLevel();
 }
 queueBtn.disabled=!nativeButton(queueSelector);
 songBtn.disabled=!songLink();
 zoomBtn.disabled=$('.home').hidden||cover.hidden||artwork.hidden;
}
level.onpointerdown=e=>{
 if(e.button===0){level.setPointerCapture(e.pointerId);dragging=true}
};
level.onlostpointercapture=level.onpointercancel=level.onblur=()=>{dragging=false};
level.oninput=()=>{
 const slider=nativeVolume();
 if(!slider)return;
 lastVolumeWrite=performance.now();
 paintLevel();
 const ratio=level.valueAsNumber/100;
 const {min,max,value}=bounds(slider);
 if(slider.matches('input')){
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(slider,min+(max-min)*ratio);
  for(const name of ['input','change'])slider.dispatchEvent(new Event(name,{bubbles:true}));
  return;
 }
 const root=slider.closest('.volume,.playControls__volume')||slider;
 const wrapper=q('.volume__sliderWrapper',root);
 const bar=q('.volume__sliderBackground',root)||wrapper;
 if(!bar)return;
 if(!bar.getBoundingClientRect().height)wrapper?.classList.add('owt-measure');
 try{
  const rect=bar.getBoundingClientRect();
  if(!rect.height)return;
  const send=(target,type,buttons)=>target.dispatchEvent(new MouseEvent(type,{
   bubbles:true,cancelable:true,view:window,buttons,clientX:rect.left+rect.width/2,
   clientY:rect.bottom-rect.height*ratio
  }));
  send(bar,'mousedown',1);
  send(document,'mousemove',1);
  send(document,'mouseup',0);
  if(bounds(slider).value===value)send(bar,'click',0);
 }finally{wrapper?.classList.remove('owt-measure')}
};

const palettes={
 mono:{name:'Моно',bg:'#000000',ink:'#ffffff'},
 slate:{name:'Графит',bg:'#191e26',ink:'#a7d6ff'},
 iris:{name:'Ирис',bg:'#150f21',ink:'#c8abff'},
 matrix:{name:'Матрица',bg:'#04110c',ink:'#78ffad'}
};
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const backgrounds={weave:'Переплетения',terrain:'Рельеф',stars:'Звёзды'};
const defaults={background:'weave',weave:true,view:'cover',theme:'mono',figure:'knot',speed:1,motion:!reducedMotion.matches,logo:true,favicon:true,numbers:true,tracking:true};
const prefs={...defaults};
const prefKeys=Object.fromEntries(Object.keys(defaults).map(name=>[name,'owt'+name[0].toUpperCase()+name.slice(1)]));
function validate(name,value){
 if(name==='background')return typeof value==='string'&&Object.hasOwn(backgrounds,value)?value:'weave';
 if(name==='view')return ['figure','lyrics'].includes(value)?value:'cover';
 if(name==='speed')return typeof value==='number'&&Number.isFinite(value)?Math.min(2,Math.max(.25,Math.round(value*4)/4)):1;
 if(name==='theme'||name==='figure')return typeof value==='string'&&Object.hasOwn(name==='theme'?palettes:figures,value)?value:defaults[name];
 return typeof value==='boolean'?value:defaults[name];
}
const settings=document.createElement('dialog');
settings.id='prefs';settings.setAttribute('aria-labelledby','prefs-title');
function switchRow(name,label){
 return '<label class="pref-row"><span>'+label+'</span><input type="checkbox" role="switch" data-option="'+name+'"></label>';
}
settings.innerHTML='<header><h2 id="prefs-title">Настройки</h2><button id="close-prefs" aria-label="Закрыть" autofocus>'+icon('close')+'</button></header>'+
 '<section><h3>Тема</h3><div class="themes" role="group" aria-label="Тема">'+
 Object.entries(palettes).map(([id,p])=>'<button data-theme="'+id+'" style="--sample:'+p.bg+';--tint:'+p.ink+'">'+icon('terminal')+p.name+'</button>').join('')+'</div></section>'+
 '<section><div class="motion-head"><h3>Главное меню</h3><div class="views" role="group" aria-label="Главное меню"><button data-view="figure">Фигура</button><button data-view="cover">Обложка</button><button data-view="lyrics" aria-describedby="genius-hint">Текст</button></div></div></section>'+
 '<p id="genius-hint">В режиме «Текст» название трека и исполнитель отправляются в LRCLIB и Genius. Поиск и подстройка времени доступны в меню «⋯» под обложкой.</p>'+
 '<p id="cover-hint" hidden>Наведи курсор на обложку. Вверху справа появится кнопка текста песни, внизу — управление плеером.</p>'+
 '<section><div class="motion-head"><h3>Анимация</h3>'+switchRow('motion','Движение')+'</div>'+
 '<div id="figure-options" class="figures" role="group" aria-label="Фигура">'+
 Object.entries(figures).map(([id,name])=>'<button data-figure="'+id+'"><canvas width="144" height="144" aria-hidden="true"></canvas>'+name+'</button>').join('')+'</div>'+
 '<div class="backdrop-row"><h3>Фон</h3><div class="views" role="group" aria-label="Фон">'+
 Object.entries({...backgrounds,plain:'Без узора'}).map(([id,label])=>'<button data-background="'+id+'">'+label+'</button>').join('')+'</div></div>'+
 '<label class="speed">Скорость<input id="speed" type="range" min="0.25" max="2" step="0.25"><output for="speed"></output></label></section>'+
 '<section class="switches">'+switchRow('logo','Живой логотип')+switchRow('favicon','Значок вкладки >_')+
 switchRow('numbers','Номера в лайках')+switchRow('tracking','Сбор статистики')+'</section>'+
 '<p role="status" id="pref-status" hidden></p><footer><button id="pref-defaults">Сбросить оформление</button><button id="pref-done">Готово</button></footer>';
$('.shell').append(settings);
const choices=all('[data-figure]',settings);
function clearPalette(){
 root.style.removeProperty('--owt-bg');
 root.style.removeProperty('--owt-ink');
 root.classList.remove('owt-plain-covers');
}
function applyPrefs(){
 if(!enabled||!host.isConnected)return;
 const palette=palettes[prefs.theme];
 host.toggleAttribute('data-mono',prefs.theme==='mono');
 root.style.setProperty('--owt-bg',palette.bg);
 root.style.setProperty('--owt-ink',palette.ink);
 root.classList.toggle('owt-plain-covers',!prefs.numbers);
 brand.classList.toggle('still',!prefs.logo);
 if(prefs.favicon)enableTabIcon();else restoreTabIcon();
 for(const group of ['theme','figure','view']){
  for(const item of all('[data-'+group+']',settings))item.setAttribute('aria-pressed',String(item.dataset[group]===prefs[group]));
 }
 for(const button of all('[data-background]',settings))button.setAttribute('aria-pressed',String(button.dataset.background===(prefs.weave?prefs.background:'plain')));
 for(const input of all('[data-option]',settings))input.checked=prefs[input.dataset.option];
 const showCover=prefs.view!=='figure', showLyrics=prefs.view==='lyrics';
 host.toggleAttribute('data-lyrics',showLyrics);
 lyricsToggle.setAttribute('aria-pressed',String(showLyrics));
 lyricsToggle.title=showLyrics?'Скрыть текст песни':'Показать текст песни';
 lyricsToggle.setAttribute('aria-label',lyricsToggle.title);
 $('.home>div:first-child').hidden=showLyrics;
 $('#lyrics').hidden=!showLyrics;
 $('#lyrics-change').hidden=!showLyrics;
 $('#find').hidden=!showLyrics&&host.hasAttribute('data-home');
 if(!showLyrics){resetLyrics();if(host.hasAttribute('data-home'))$('#quick').hidden=true}
 $('#figure-options').hidden=showCover;
 $('#cover-hint').hidden=prefs.view!=='cover';
 $('#knot').hidden=showCover;
 cover.hidden=!showCover;
 updateCover();syncDock();
 $('#speed').value=prefs.speed;
 $('#speed').disabled=!prefs.motion;
 $('#prefs output').textContent=String(prefs.speed).replace('.',',')+'×';
 $('#speed').setAttribute('aria-valuetext',$('#prefs output').textContent);
 $('#privacy').textContent=prefs.tracking?'Только в этом браузере · 30 дней':'Сбор статистики выключен';
 $('#empty').textContent=prefs.tracking?'Включи трек в SoundCloud. Здесь появятся время прослушивания и твои фавориты.':'Включи сбор статистики в настройках, чтобы видеть свои прослушивания.';
 refreshKnot();
}
function updatePref(name,value){
 if(name==='tracking'&&prefs.tracking!==value){flush();previous=null}
 prefs[name]=validate(name,value);
}
function savePrefs(changes){
 const payload={};
 for(const [name,value] of Object.entries(changes)){
  updatePref(name,value);payload[prefKeys[name]]=prefs[name];
 }
 applyPrefs();
 $('#pref-status').hidden=true;
 chrome.storage.local.set(payload).catch(()=>{
  $('#pref-status').textContent='Не удалось сохранить настройки. Обнови вкладку и повтори.';
  $('#pref-status').hidden=false;
 });
}
function syncPrefs(changes){
 let dirty=false;
 for(const [name,key] of Object.entries(prefKeys)){
  if(!changes[key])continue;
  const next=validate(name,changes[key].newValue);
  if(prefs[name]===next)continue;
  updatePref(name,next);dirty=true;
 }
 if(dirty)applyPrefs();
}
reducedMotion.addEventListener('change',()=>{
 defaults.motion=!reducedMotion.matches;
 if(reducedMotion.matches)savePrefs({motion:false});
});
for(const group of ['theme','figure','view','background']){
 const buttons=all('[data-'+group+']',settings);
 for(const [i,choice] of buttons.entries()){
  choice.onclick=()=>{
   const value=choice.dataset[group];
   if(group==='background')savePrefs(value==='plain'?{weave:false}:{weave:true,background:value});
   else savePrefs({[group]:value});
  };
  choice.onkeydown=e=>{
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.preventDefault();
   const next=buttons[(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length];
   next.focus();next.click();
  };
 }
}
for(const input of all('[data-option]',settings))input.onchange=()=>savePrefs({[input.dataset.option]:input.checked});
$('#speed').oninput=e=>savePrefs({speed:e.target.valueAsNumber});
$('#pref-defaults').onclick=()=>{
 const {tracking,...appearance}=defaults;
 savePrefs(appearance);
};
$('#settings').onclick=()=>{
 closeProfile();closeSearch();$('#quick').hidden=true;
 settings.showModal();settings.scrollTop=0;refreshKnot();
};
$('#close-prefs').onclick=$('#pref-done').onclick=()=>{settings.close();refreshKnot()};
settings.onclose=()=>refreshKnot();
settings.addEventListener('keydown',e=>e.stopPropagation());
settings.onclick=e=>{
 if(e.target!==settings)return;
 const b=settings.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)settings.close();
};

const weave=document.createElement('canvas');
weave.id='weave';weave.hidden=true;weave.setAttribute('aria-hidden','true');
shadow.append(weave);
const pen=weave.getContext('2d');
let weaveFrame=0,weaveTime=0,weaveLast=0,interval=1000/30,due=0;
const steps=100,ys=new Float32Array(steps+1),widths=new Float32Array(steps+1),twists=new Float32Array(steps+1);
function paintWeave(){
 const w=weave.width,h=weave.height,t=weaveTime;
 const {sin,cos,PI}=Math;
 pen.clearRect(0,0,w,h);
 pen.strokeStyle=pen.fillStyle=palettes[prefs.theme].ink;
 pen.lineWidth=1;
 if(prefs.background==='stars'){
  for(let i=1;i<=220;i++){
   const k=i%5+1;
   const x=((i*.618034+t*.014*k)%1)*w,y=((i*i*.414214+1+t*.006*k)%1)*h;
   pen.globalAlpha=.55+.35*sin(t*3+i);
   const size=k*.35+.45;
   pen.fillRect(x,y,size,size);
   if(i%19===0){pen.fillRect(x-2,y,6,1);pen.fillRect(x,y-2,1,6)}
  }
  return;
 }
 const dx=w/steps;
 if(prefs.background==='terrain'){
  for(let i=0;i<=steps;i++){
   const x=i/steps;
   ys[i]=h*(.36+.07*sin(8*x+t)+.06*cos(12*x-1.6*t));
   widths[i]=h*(.4+.12*cos(5*x-t));
   twists[i]=h*.065*sin(17*x+t);
  }
  pen.globalAlpha=.57;pen.beginPath();
  for(let j=0;j<28;j++){
   const v=j/27,k=sin(5*v+t);
   for(let i=0;i<=steps;i++){
    const y=ys[i]+v*widths[i]+k*twists[i];
    if(i===0)pen.moveTo(0,y);else pen.lineTo(i*dx,y);
   }
  }
  pen.stroke();return;
 }
 // Standing waves with fixed ends. Signed widths twist each ribbon.
 const strands=w<650?11:17;
 for(let b=0;b<3;b++){
  const angle=b*2*PI/3;
  const sway=sin(t*1.35+angle),lift=cos(t*1.8-angle),turn=sin(t*1.07+angle);
  for(let i=0;i<=steps;i++){
   const x=i/steps,u=PI*x,envelope=sin(u);
   const bend=.105*sin(2*u)*sway+.09*sin(3*u)*lift;
   const centre=.515+.235*cos(2*u+angle)+bend+.045*envelope*turn;
   const twist=3.25*u+angle+.95*turn+.6*sin(2*u)*lift;
   ys[i]=h*centre;
   widths[i]=h*(.115+.034*sway)*cos(twist);
   twists[i]=h*.036*sin(twist);
  }
  pen.globalAlpha=.36+.12*lift;
  pen.beginPath();
  for(let j=0;j<strands;j++){
   const v=j*2/(strands-1)-1,k=1-v*v;
   for(let i=0;i<=steps;i++){
    const y=ys[i]+v*widths[i]+k*twists[i];
    if(i===0)pen.moveTo(0,y);else pen.lineTo(i*dx,y);
   }
  }
  pen.stroke();
 }
}
function weaveTick(now){
 if(now>=due-1){
  const elapsed=now-weaveLast;
  weaveTime+=Math.min(110,elapsed)*.00031*prefs.speed;
  weaveLast=now;paintWeave();
  if(elapsed>68)interval=50;
  due=Math.max(now+interval*.5,due+interval);
 }
 weaveFrame=requestAnimationFrame(weaveTick);
}
function refreshWeave(){
 cancelAnimationFrame(weaveFrame);
 weave.hidden=!pen||!prefs.weave||!host.isConnected||!host.hasAttribute('data-home');
 if(weave.hidden||document.hidden){
  if(weave.width>1)weave.width=weave.height=1;
  return;
 }
 if(settings.open||panel.open||enlarged.open)return;
 const w=weave.clientWidth,h=weave.clientHeight;
 if(!w||!h)return;
 const ratio=Math.min(1,1152/w,900/h,Math.sqrt(720000/(w*h)));
 const width=Math.round(w*ratio),height=Math.round(h*ratio);
 if(weave.width!==width||weave.height!==height){weave.width=width;weave.height=height}
 paintWeave();
 if(prefs.motion&&!reducedMotion.matches){
  interval=1000/30;weaveLast=performance.now();due=weaveLast+interval;
  weaveFrame=requestAnimationFrame(weaveTick);
 }
}
new ResizeObserver(entries=>{
 if(!weave.hidden&&entries[0].contentRect.width)refreshWeave();
}).observe(weave);

const refreshKnot=wireKnot($('#knot'));

function refresh(){
 if(!chrome.runtime?.id){detach();on.remove();clearInterval(timer);return}
 const node=document.querySelector('#content')||document.querySelector('main')||document.querySelector('.l-content');
 if(!enabled||!node||/^\/(settings|upload|messages|notifications|signout|signin|connect|checkout|subscriptions|terms|pages)(\/|$)/.test(path())){
  if(host.isConnected||mounted)detach();
  return
 }
 if(host.isConnected&&node===mounted&&location.href===lastRoute)return;
 if(panel.open)panel.close();
 if(settings.open)settings.close();
 if(enlarged.open)enlarged.close();
 closeSearch();closeProfile();stopLikes();
 const home=path()==='/discover'||(path()==='/'&&!!document.querySelector('.playControls,.userNav__username'));
 const liked=path()==='/you/likes';
 host.toggleAttribute('data-home',home);

 $('.home').hidden=!home;
 $('.favorites').hidden=!liked;
 $('#quick').hidden=true;
 if(!home)resetLyrics();
 for(const [id,selected] of [['main',home],['liked',liked]]){
  if(selected)$('#'+id).setAttribute('aria-current','page');
  else $('#'+id).removeAttribute('aria-current');
 }
 if(node!==host.parentNode)node.prepend(host);
 mounted=node;lastRoute=location.href;
 root.classList.add('priboy');applyPrefs();
 if(liked){
  root.classList.add('owt-likes');
  window.addEventListener('click',handleLikedSkip,true);
  decorateLikes();likesObserver.observe(node,{subtree:true,childList:true})
 }
}
function detach(){
 resetLyrics();
 clearDockArt();
 if(panel.open)panel.close();
 if(settings.open)settings.close();
 if(enlarged.open)enlarged.close();
 clearPalette();
 restoreTabIcon();stopListening();
 closeSearch();closeProfile();stopLikes();
 root.classList.remove('priboy');
 host.remove();refreshKnot();mounted=null;lastRoute='';
}
function mode(value){
 enabled=value;on.hidden=enabled;
 if(enabled){refresh();pruneOldDays()}else detach();
}
$('#off').onclick=()=>{mode(false);chrome.storage.local.set({priboyEnabled:false})};
on.onclick=()=>{mode(true);chrome.storage.local.set({priboyEnabled:true})};
chrome.storage.onChanged?.addListener((changes,area)=>{
 if(area!=='local')return;
 if(changes.priboyEnabled)mode(changes.priboyEnabled.newValue!==false);
 syncPrefs(changes);

});
let timer;
chrome.storage.local.get(['priboyEnabled',...Object.values(prefKeys)]).then(saved=>{
 for(const [name,key] of Object.entries(prefKeys))prefs[name]=validate(name,saved[key]);
 mode(saved.priboyEnabled!==false);
 timer=setInterval(()=>{refresh();if(enabled&&host.isConnected){samplePlayer();updateCover();syncDock()}},350);
 window.addEventListener('popstate',()=>requestAnimationFrame(refresh));
});
})();
