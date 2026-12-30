// Геометрия из onewayticket, адаптированная к масштабу страницы.
const figures={knot:'Узел',globe:'Сфера',cube:'Гиперкуб',spiral:'Спираль',waves:'Волны'};
// Поворот относительно осей экрана. Новое движение применяется к текущему ракурсу.
const identity = [1,0,0, 0,1,0, 0,0,1];
function multiply(a,b) {
 const result=[];
 for(let i=0;i<9;i+=3) for(let j=0;j<3;j++)
  result.push(a[i]*b[j]+a[i+1]*b[j+3]+a[i+2]*b[j+6]);
 return result;
}
function turnView(view,dx,dy) {
 const {cos,sin}=Math, a=cos(dx),b=sin(dx),c=cos(dy),d=sin(dy);
 return multiply([a,0,b, -b*d,c,a*d, -b*c,-d,a*c],view);
}

// Normalized space keeps the stroke weight consistent across pixel densities.
function drawFigure(ctx,n,t,figure,ink,view){
 const {sin,cos,PI}=Math,tau=2*PI;
 ctx.clearRect(0,0,n,n);ctx.save();ctx.translate(n/2,n/2);ctx.scale(n/500,n/500);
 ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=ink;
 // Apply the original pose first, then rotate in three dimensions before projection.
 const angle=figure==='globe'?-.43+t*.16:figure==='spiral'?-.73+.16*sin(t):figure==='waves'?-.18:0;
 const co=cos(angle),si=sin(angle);
 const m=multiply(view,[co,-si,0, si,co,0, 0,0,1]);
 function project(x,y,z) {
  return [m[0]*x+m[1]*y+m[2]*z,m[3]*x+m[4]*y+m[5]*z,m[6]*x+m[7]*y+m[8]*z];
 }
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

  function sphere(u,v){
   const x=cos(v)*cos(u),y=sin(v),z=cos(v)*sin(u);
   return project(184*x,184*(y*ca-z*sa),184*(y*sa+z*ca));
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
  const ellipse=u=>project(229*cos(u),53*sin(u),222*sin(u));
  const orbit=Array.from({length:145},(_,j)=>ellipse(tau*j/144));
  line(orbit,1.3,.85);dot(ellipse(t*3),4,1);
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
    const point=project(k*(X*cos(c)-Z*sin(c)),k*Y,k*(Z*cos(c)+X*sin(c)));
    point[2]/=k;
    return point;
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

  function helix(f,offset){
   const a=f*tau*2.35+t*3+offset;
   const point=project(101*cos(a),(f-.5)*410+14*sin(a),101*sin(a));
   point[2]/=230;
   return point;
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
  ctx.scale(.91,.91);
  for(let j=0;j<68;j++){
   const z=j/67-.5;
   ctx.beginPath();
   for(let i=0;i<=150;i++){
    const x=i/75-1;
    const h=(1-x*x)*(85*sin(5*x+3*z+3*t)+44*cos(6*z-7*x+t*2)+28*sin(9*z+t*4));
    const point=project(x*203-z*56,z*207-h,100*z+.3*h);
    ctx.lineTo(point[0],point[1]);
   }
   ctx.lineWidth=1.16;ctx.globalAlpha=.48+.5*(z+.5);ctx.stroke();
  }
 }
 ctx.restore();
}


// Trefoil tube in 3D. Construct the circular sections once and rotate their
// local coordinate frames. Depth sorting hides the far side at intersections.
function makeKnot(canvas){
 const ctx=canvas.getContext('2d');

 const tau=Math.PI*2, count=182, sides=56;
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
   for(let k=0;k<3;k++)points[j*3+k]=center[k]+.72*(cos(a)*u[k]+sin(a)*v[k]);
  }
  return {points,center,z:0};
 });
 return function draw(phase,view){
  const n=canvas.width,scale=n/7.85;
  const a=phase-.36,b=.37*sin(phase*1.7+.3),c=.72*sin(phase*1.4+.22);
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
  const [xx,xy,xz,yx,yy,yz,zx,zy,zz]=multiply(view,[
   ca*cc-sa*sb*sc,-sa*cb,ca*sc+sa*sb*cc,
   sa*cc+ca*sb*sc,ca*cb,sa*sc-ca*sb*cc,
   -cb*sc,sb,cb*cc
  ]);
  for(const r of rings){
   const [x,y,z]=r.center;
   r.z=zx*x+zy*y+zz*z;
  }
  rings.sort((a,b)=>a.z-b.z);
  ctx.clearRect(0,0,n,n);
  ctx.lineWidth=Math.max(1.05,n/390);
  ctx.fillStyle='#090909';
  for(const {points:p,z:depth} of rings){
   ctx.beginPath();
   for(let j=0;j<p.length;j+=3){
    const x=p[j],y=p[j+1],z=p[j+2],k=scale*17/(17-zx*x-zy*y-zz*z);
    ctx.lineTo(n/2+k*(xx*x+xy*y+xz*z),n/2+k*(yx*x+yy*y+yz*z));
   }
   ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(255,255,255,'+Math.min(1,.76+depth*.18)+')';
   ctx.stroke();
  }
 }
}
// Screen-space angular velocity in radians per millisecond. Integrating the
// exponential exactly keeps the travel distance independent of refresh rate.
function makeSpin(){
 let vx=0,vy=0,sample=0,coasting=false;
 function reset(){vx=vy=0;coasting=false}
 return {
  reset,
  start(time){reset();sample=time},
  move(dx,dy,time){
   if(!dx&&!dy)return;
   const dt=Math.max(1,time-sample);
   const weight=1-Math.exp(-dt/36);
   vx+=weight*(dx/dt-vx);
   vy+=weight*(dy/dt-vy);
   sample=time;
  },
  release(time){
   const age=Math.max(0,time-sample);
   const speed=Math.hypot(vx,vy);
   if(age>100||speed<.00014){reset();return}
   const gain=Math.min(1,.009/speed)*Math.exp(-age/52);
   vx*=gain;vy*=gain;coasting=true;
  },
  advance(matrix,dt){
   if(!coasting||dt<=0)return matrix;
   const decay=Math.exp(-dt/620),travel=620*(1-decay);
   const next=turnView(matrix,vx*travel,vy*travel);
   vx*=decay;vy*=decay;
   if(Math.hypot(vx,vy)<.00004)reset();
   return next;
  }
 };
}
