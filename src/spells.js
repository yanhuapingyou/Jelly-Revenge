function arcShot(src,a,v,n,label,turn,back=false){
 shot(src,a,v,n,label)
 Object.assign(b.bullets[b.bullets.length-1],{motion:true,turn,back,age:0})
}
function curveBullet(q,dt){
 q.age+=dt
 if(q.back&&q.age>.89){
 q.back=false;q.vx*=-1.23;q.vy*=-1.23;q.turn=-q.turn
 }
 let a=q.turn*dt,x=q.vx,y=q.vy
 q.vx=x*Math.cos(a)-y*Math.sin(a);q.vy=x*Math.sin(a)+y*Math.cos(a)
}
const pawNames=['五指连落','回头愿','书页夹击','双螺旋','追印','掌心散射']
function pawAttack(a,target){
 if(!b.pawQueue?.length)b.pawQueue=mixList([0,1,2,3,4,5])
 let m=b.pawQueue.pop(),x=target.x,y=target.y
 if(m===b.lastMove){b.pawQueue.unshift(m);m=b.pawQueue.pop()}
 b.lastMove=m;b.pawAt=b.time;a.cd=[2.75,2.86,3.21,3.15,2.89,2.52][m]
 if(m===0){
 for(let i=-2;i<=2;i++)mark(clamp(x+i*103,78,1202),clamp(y+Math.abs(i)*34-35,226,650),58,'爪',1.06+i*.12)
 aim(a,3,172,9)
 }else if(m===1){
 for(let i=-4;i<=4;i++)arcShot(a,angle(a,target)+i*.29,247,11,'hook',.24,true)
 }else if(m===2){
 let gap=clamp(Math.round((y-220)/56),1,7)
 for(let side of [-1,1])for(let j=0;j<9;j++)if(Math.abs(j-gap)>1){
 shot({x:640+side*572,y:216+j*54},side>0?Math.PI:0,213,11,'page')
 }
 }else if(m===3)b.spiral={left:8,dt:0,offset:angle(a,target)}
 else if(m===4)b.pursue={left:5,dt:0}
 else{radial(a,16,176,10,'orb');aim(a,5,252,11)}
 if(b.root>0){radial(a,15,189,11,'orb');aim(a,5,214,10)}
}
function tickPaw(dt,z){
 if(!z||z.hp<=0||z.mute)return
 let s=b.spiral,h=b.pursue
 if(s&&s.left>0&&(s.dt-=dt)<=0){
 s.left--;s.dt=.155
 for(let d of [-1,1])arcShot(z,s.offset+(d<0?Math.PI:0)+s.left*.48,198,10,'orb',d*.29)
 }
 if(h&&h.left>0&&(h.dt-=dt)<=0){
 h.left--;h.dt=.32;let p=b.decoy||b.p
 mark(p.x,p.y,52,'爪',.86)
 }
}
function warning(q){
 let u=1-q.time/q.max,r=q.r,x=q.x,y=q.y
 dot(x,y,r,'#fc58553b','#ff9477',3)
 dot(x,y,r*u,null,'#ffe3b0',3)
 for(let i=0;i<8;i++){
 let a=i*Math.PI/4+u*.8
 rect(x+Math.cos(a)*r-3,y+Math.sin(a)*r-3,6,6,cream)
 }
 if(q.kind==='糕')icon(8,640*(1-u)+x*u,153*(1-u)+y*u-Math.sin(u*Math.PI)*74,55)
 rect(x-6,y-17,12,22,'#780f32');rect(x-6,y+7,12,12,'#780f32')
 rect(x-3,y-14,6,16,cream);rect(x-3,y+10,6,6,cream)
}
function foeShot(q){
 let {x,y,r,label:k}=q,a=Math.atan2(q.vy,q.vx),boss=b.id===7
 if(!k&&!boss){
 dot(x,y,r+2,'#ff4857','#640d34',2);dot(x,y,r,'#fa4e54','#ffd5a7',2);dot(x-2,y-2,3,cream);return
 }
 let hue=k==='冰'||k==='spark'?'#65cdff':k==='♥'?'#ff6599':k==='star'||k==='￥'?'#ffbb3b':k==='orb'||k==='hook'?'#d974ff':'#ff7550'
 at(x,y,()=>{
 for(let j=1;j<=4;j++){let w=12-j*2;rect(-j*7-7,-w/2,9,w,hue+['','bc','94','70','3a'][j])}
 if(k==='刀'||k==='page'){
 rect(-13,-6,26,12,'#65253c');rect(-8,-4,19,8,'#fed88a');rect(-5,-4,15,4,white);rect(-10,-8,4,16,'#db4863')
 if(k==='page'){rect(-7,-8,15,16,cream);for(let i=-1;i<2;i++)rect(-5,i*4,9,2,pen)}
 }else if(k==='冰'){
 poly([[-16,0],[-4,-10],[15,0],[-4,10]],hue,navyInk,2)
 poly([[-14,0],[-4,-7],[10,0]],white)
 }else if(k==='hook'){
 for(let i=0;i<12;i++){let f=i*.34-1.8;rect(Math.cos(f)*10-3,Math.sin(f)*10-3,7,7,hue);rect(Math.cos(f)*9-1,Math.sin(f)*9-1,3,3,cream)}
 }else if(k==='♥'){
 at(0,0,()=>{stamp('heart',0,0,4);rect(-8,-8,6,5,white)},-a)
 }else if(k==='star'||k==='￥'||k==='spark'){
 at(0,0,()=>{dot(0,0,10,hue,pen,2);stamp('spark',0,0,6)},b.time*3)
 }else{
 dot(0,0,r,'#64163d',cream,1.5);dot(0,0,r-2,hue);dot(-2,-3,4,white)
 }
 },a)
}
const navyInk='#342443'
function bossMagic(z){
 let u=b.time-(b.cast??-5),active=u<.65,x=z.x,y=z.y,rad=active?62+u*77:60
 let col=b.angry?'#ff77b9':'#64eadf'
 glow(x,y,122,col+'66')
 for(let j=0;j<2;j++){
 let pts=[]
 for(let n=0;n<6;n++){
 let a=b.time*(j?-.63:.63)+n*TAU/6
 pts.push([x+Math.cos(a)*rad,y+Math.sin(a)*rad])
 }
 poly(pts,null,col+'c9',2)
 for(let [X,Y] of pts)stamp('spark',X,Y,active?3:2)
 }
 if(active)alpha(1-u/.65,()=>dot(x,y,rad+10,null,cream,4))
}
function ribbonBeam(){
 let y=b.jetY,on=b.jet<1
 rect(44,y-33,1192,66,on?'#4be3ff7c':'#e75b7636')
 for(let d of [-1,1]){
 line(44,y+d*32,1236,y+d*32,on?ice:red,3)
 for(let j=0;j<50;j++){
 let x=47+j*24,yy=y+d*(on?14*Math.sin(j*.39+t*17):27)
 if(on){rect(x,yy-4,24,8,white);if(j%6===0)stamp('spark',x,yy,4)}
 else if(j%4===1)rect(x,yy,33,3,red)
 }}
 if(on)rect(44,y-4,1192,8,cream)
 icon(4,1190,y,73)
}
function clockSweep(){
 let a=3.5-b.clock
 at(640,373,()=>{
 for(let j=1;j<=7;j++)at(0,0,()=>rect(0,-6,402,12,'#ff654620'),-j*.023)
 rect(0,-9,402,18,'#a83a50');rect(0,-5,402,10,'#ff985b');rect(0,-2,402,4,cream)
 for(let i=1;i<=8;i++)stamp('spark',i*50,0,3)
 },a)
 housePet(6,640,373,21,t)
}
