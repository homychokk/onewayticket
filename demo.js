// Live preview. Source coordinates match the 1360 × 820 interface captures.
(() => {
 const stage=$('#preview'), g=stage.getContext('2d'), control=$('#demo-motion');
 if(!g)return;
 const layer=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const weave=layer(1080,651),pen=weave.getContext('2d');
 let weaveTime=0,background='weave';
const steps=100,ys=new Float32Array(steps+1),widths=new Float32Array(steps+1),twists=new Float32Array(steps+1);
function paintWeave(){
 const w=weave.width,h=weave.height,t=weaveTime;
 const {sin,cos,PI}=Math;
 pen.clearRect(0,0,w,h);
 pen.strokeStyle=pen.fillStyle='#fff';
 pen.lineWidth=1;
 if(background==='stars'){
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
 if(background==='terrain'){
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
 const model=layer(500), shapeCtx=model.getContext('2d'), knot=makeKnot(model);
 let slide='',running=!reduced.matches,onscreen=false,frame,last,elapsed=0,hover=-1;
 const spin=makeSpin();
 let angle=identity,dragging=null;
 const crop=(x,y,w,h,r=0)=>{
  g.save();
  if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.clip()}
  g.drawImage(screenImage,x,y,w,h,x,y,w,h);
  g.restore();
 };
 function mesh(name,x,y,size){
  if(name==='knot')knot(elapsed*.00026,angle);
  else drawFigure(shapeCtx,500,elapsed*.00052,name,'#fff',identity);
  g.imageSmoothingQuality=size<100||stage.width<700?'high':'medium';
  g.drawImage(model,x-size/2,y-size/2,size,size);
 }
 const shade=g.createRadialGradient(420,400,70,420,400,385);
 shade.addColorStop(0,'#000d');shade.addColorStop(1,'#0000');
 function playButton(x,y,kind){
  g.save();g.translate(x,y);
  g.fillStyle=kind?'#080808bb':'white';
  g.beginPath();g.arc(0,0,kind?25:32,0,Math.PI*2);g.fill();
  g.fillStyle=kind?'white':'#111';
  if(kind)g.scale(kind,1);
  if(!kind&&running&&slide==='cover'){
   g.fillRect(-9,-11,6,22);g.fillRect(3,-11,6,22);
  }else{
   g.beginPath();g.moveTo(-7,-11);g.lineTo(10,0);g.lineTo(-7,11);g.fill();
   if(kind)g.fillRect(8,-11,3,22);
  }
  g.restore();
 }
 // Local example only. No requests to lyric providers from the website.
 const sampleLines=['Город медленно плывёт','Мы с тобой в одном ритме','До рассвета пара нот','Утро нас уже зовёт','Фонари дрожат в окне'];
 function drawLyrics(){
  const beat=elapsed/2500;
  const step=Math.floor(beat), move=1-Math.pow(Math.min(1,(1-beat+step)*6),3);
  g.save();
  g.textBaseline='middle';
  for(let i=-1;i<=2;i++){
   const y=i-move;
   const focus=Math.max(0,1-Math.abs(y));
   const shade=Math.round(150+105*focus);
   g.globalAlpha=Math.max(0,Math.min(1,(1.5-Math.abs(y))*2));
   g.font=(focus>.5?'750 ':'600 ')+(23+11*focus)+'px "Segoe UI",sans-serif';
   g.fillStyle='rgb('+shade+','+shade+','+shade+')';
   g.fillText(sampleLines[(step+i+1)%sampleLines.length],684,392+y*57,520);
  }
  g.restore();
 }
 function draw(){
  if(!slide||!screenImage.complete||!screenImage.naturalWidth)return;
  // Rasterize near the physical display size so fine lines stay smooth on phones.
  const width=Math.min(1360,Math.max(820,Math.round(screenImage.clientWidth*devicePixelRatio)));
  if(stage.width!==width){
   stage.width=width;stage.height=Math.round(width*820/1360);
   g.setTransform(width/1360,0,0,stage.height/820,0,0);
   g.imageSmoothingQuality='high';
  }
  const home=slide==='home',cover=slide==='cover',prefs=slide==='prefs',lyrics=slide==='lyrics';
  if(slide==='liked'){
   g.drawImage(screenImage,0,0);
   if(hover>=0)playButton(162+207.4*(hover%6),274+292*Math.floor(hover/6),0);
   return;
  }
  weaveTime=elapsed*.00031;
  if(background==='plain')pen.clearRect(0,0,weave.width,weave.height);else paintWeave();
  if(home||cover||lyrics){
   g.fillStyle='#030303';g.fillRect(0,0,1360,820);
   const shift=home?0:60;
   const glow=g.createRadialGradient(920,350,20,920,350,430);
   glow.addColorStop(0,'#222');glow.addColorStop(1,'#030303');
   g.fillStyle=glow;g.fillRect(0,0,1360,820);
   g.globalAlpha=lyrics ? .16 : .72;g.drawImage(weave,0,0,1360,820);g.globalAlpha=1;
   g.fillStyle=shade;g.fillRect(0,0,1360,820);
   crop(0,0,1360,69);
   if(lyrics){
    crop(150,130,466,523,18);
    g.fillStyle='white';g.font='700 32px "Segoe UI",sans-serif';
    g.fillText('Текст песни_',684,166);
    drawLyrics();
   }else{
   g.font='700 40px "Segoe UI", Arial, sans-serif';
   g.fillStyle='white';
   g.fillText('Главное меню',268-shift,323,284);
   if(!running||elapsed%1160<650)g.fillRect(272-shift+Math.min(284,g.measureText('Главное меню').width),324,19,4);
   for(const y of [358,427,479])crop(268-shift,y,381,46,8);
   if(home)mesh('knot',888,405,343);
   if(cover){
    crop(702,150,450,507,18);
    if(hover>=0){
     g.fillStyle='#0006';g.beginPath();g.roundRect(719,167,416,416,14);g.fill();
     for(const k of [-1,0,1])playButton(927+72*k,375,k);
    }
   }
   }
   crop(104,735,1152,100,16);
   const sec=(40+elapsed/1000)%160;
   g.fillStyle='#181818';g.fillRect(450,788,421,26);
   g.fillStyle='#555';g.fillRect(499,800,366,3);
   g.fillStyle='#fff';g.fillRect(499,800,366*sec/160,3);
   g.beginPath();g.arc(499+366*sec/160,801,5,0,7);g.fill();
   g.font='bold 12px Consolas, monospace';g.fillText(Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0'),461,806);
   if(!running)playButton(680,766,0);
   const x=home?249:lyrics?139:189;
   g.fillStyle='#000';g.fillRect(x,27,15,17);
   g.fillStyle='#fff';
   for(let i=0;i<3;i++){const h=running?8+5*Math.sin(elapsed*.009+i*2):5;g.fillRect(x+i*5,41-h,2,h)}
  }else{
   g.drawImage(screenImage,0,0);
   g.save();g.beginPath();g.rect(0,0,1360,820);
   if(prefs)g.roundRect(356,73,648,674,16);else g.roundRect(285,29,790,708,12);
   g.clip('evenodd');g.globalAlpha=.21;g.drawImage(weave,0,0,1360,820);g.restore();
   if(prefs){
    const options=[['weave','Переплетения',621,735],['terrain','Рельеф',735,806],['stars','Звёзды',806,878],['plain','Без узора',878,970]];
    g.fillStyle='black';g.fillRect(620,476,350,34);
    g.save();g.font='600 12px Consolas, monospace';g.textAlign='center';
    for(const [key,label,left,right] of options){
     if(background===key){g.fillStyle='white';g.beginPath();g.roundRect(left,478,right-left,30,4);g.fill()}
     g.fillStyle=background===key?'black':'#ccc';g.fillText(label,(left+right)/2,497);
    }
    g.restore();
    for(const [i,name] of shapes.entries()){
     const x=441+i*119.5;
     g.fillStyle='black';g.fillRect(x-48,342,96,86);
     mesh(name,x,385,84);
    }
   }else if(elapsed<1200&&running){
    for(let i=0;i<7;i++){
     const progress=Math.min(1,Math.max(0,(elapsed-i*65)/700));
     const h=[57,29,67,19,38,76,48][i];
     g.fillStyle='black';g.fillRect(339+i*104,318-h,58,Math.ceil(h*(1-progress)**3));
    }
   }
  }
 }
 function tick(now){
  if(now-last>=(slide==='home'?13:32)){
   const dt=Math.max(0,Math.min(60,now-last));
   angle=spin.advance(angle,dt);
   elapsed+=dt;last=now;draw();
  }
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);
  if(!running||!onscreen||document.hidden)spin.reset();
  control.hidden=!slide||slide==='liked';
  control.textContent=running?'Ⅱ  Пауза':'▷  Продолжить';
  control.setAttribute('aria-label',running?'Приостановить пример':'Запустить пример');
  if(!slide||!onscreen||document.hidden)return;
  draw();stage.hidden=false;
  last=performance.now();
  if(running&&slide!=='liked')frame=requestAnimationFrame(tick);
 }
 function load(){
  slide=screenImage.dataset.slide||'home';
  stage.dataset.slide=slide;
  elapsed=0;hover=-1;dragging=null;angle=identity;spin.reset();sync();
 }
 screenImage.addEventListener('load',load);
 screenImage.addEventListener('error',()=>{slide='';stage.hidden=true;sync()});
 if(screenImage.complete&&screenImage.naturalWidth)load();
 control.onclick=()=>{running=!running;sync()};
 reduced.addEventListener('change',()=>{running=!reduced.matches;sync()});
 new ResizeObserver(sync).observe(screenImage);
 new IntersectionObserver(([e])=>{onscreen=e.isIntersecting;sync()}).observe(screenImage);
 document.addEventListener('visibilitychange',sync);
 function point(e){
  const r=stage.getBoundingClientRect();
  return [(e.clientX-r.left)*1360/r.width,(e.clientY-r.top)*820/r.height];
 }
 stage.onclick=e=>{
  const [x,y]=point(e);
  if(slide==='prefs'&&y>=472&&y<=514&&x>=617&&x<=973){
   background=x<736?'weave':x<806?'terrain':x<878?'stars':'plain';
   draw();return;
  }
  if(slide==='cover'&&Math.hypot(x-927,y-375)<34 || (slide==='home'||slide==='cover'||slide==='lyrics')&&Math.hypot(x-680,y-766)<24)control.click();
 };
 stage.onpointerdown=e=>{
  const [x,y]=point(e);
  if(e.isPrimary&&e.button===0&&slide==='home'&&Math.hypot(x-888,y-405)<185){
   spin.start(e.timeStamp);
   dragging=[x,y];stage.setPointerCapture(e.pointerId);
  }
 };
 stage.onpointermove=e=>{
  const [x,y]=point(e);
  if(dragging&&e.isPrimary){
   spin.move((x-dragging[0])*.009,(y-dragging[1])*.009,e.timeStamp);
   angle=turnView(angle,(x-dragging[0])*.009,(y-dragging[1])*.009);
   dragging=[x,y];if(!running)draw();return;
  }
  stage.style.cursor=slide==='prefs'&&y>=472&&y<=514&&x>=617&&x<=973?'pointer':slide==='home'&&Math.hypot(x-888,y-405)<185?'grab':'default';
  let index=-1;
  if(slide==='cover'&&x>=719&&x<=1135&&y>=167&&y<=583)index=0;
  if(slide==='liked'){
   const col=(x-68)/207.4,row=(y-180)/292;
   if(col>=0&&col<6&&row>=0&&row<2&&col%1<.91&&row%1<.645)index=Math.floor(row)*6+Math.floor(col);
  }
  if(hover!==index){hover=index;draw()}
 };
 stage.onpointerleave=()=>{hover=-1;draw()};
 stage.onpointerup=e=>{
  if(!dragging||!e.isPrimary)return;
  if(running)spin.release(e.timeStamp);
  else spin.reset();
  dragging=null;
 };
 stage.onlostpointercapture=()=>{if(dragging)spin.reset();dragging=null};
})();
