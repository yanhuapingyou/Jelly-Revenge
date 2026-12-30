// 养殖房的物件醒了。以 24×24 的格子绘制，深色描边和眼睛用于辨认敌我。
const houseKinds=['条纹皮球','飞蛋','苹果冰箱','收音机','平底锅','冲锋黄鸭','番茄钟','小烤箱','霞尾鲤','金刺鲀','青电鳗','花翼飞鱼','雏菊盆栽','守田稻草人','奶油果冻','杯中猴爪','苹果贴纸','切冻刀']
function housePet(k,x,y,r,time=0,charge=false,dir=1,flavor=0){
 let u=Math.floor(time*9),beat=u%4<2?1:0,hop=charge?-1:Math.round(Math.sin(u*.7)*1.5)
 let line0='#422835',lit='#fff5cf',aqua='#85d9bf',sea='#338e83',orange='#f0873e',lemon='#ffda62',berry='#ec5347',navy='#284863'
 let scale=r/11
 at(Math.round(x),Math.round(y+hop*scale),()=>{
 function p(i,j,w,h,col){c.fillStyle=col;c.fillRect(i,j,w,h)}
 function box(x,y,w,h,col,out=line0){
 p(x+1,y,w-2,h,out);p(x,y+1,w,h-2,out);p(x+1,y+1,w-2,h-2,col)
 }
 function disk(x,y,r,s,col,out=line0){
 for(let j=-s;j<=s;j++){
 let w=Math.round(Math.sqrt(1-(j/(s+.3))**2)*r)
 p(x-w,y+j,2*w+1,1,out)
 if(Math.abs(j)<s)p(x-w+1,y+j,2*w-1,1,col)
 }}
 function face(dx=0,dy=0,bright=false){
 let f=bright?lit:line0
 for(let d of [-1,1]){
 let q=dx+4*d;p(q-1,dy-1,2,4,f);p(q-1,dy-1,1,1,charge?berry:lit)
 p(q+(d<0?-2:1),dy-2,2,1,f);p(q-1,dy+3,2,1,'#fb8977')
 }
 p(dx-1,dy+2,3,1,f)
 }
 function apple(dx,dy){p(dx-1,dy-4,2,2,pen);p(dx+1,dy-4,3,1,sea);p(dx-3,dy-2,6,4,berry);p(dx-2,dy+2,4,1,'#b3373a');p(dx-2,dy-1,1,1,lit)}
 if(k===0){
 disk(0,0,10,10,'#ff9056')
 for(let j=-8;j<=8;j++){let d=Math.round(4*Math.sin(j*.19+u*.37));p(d-2,j,4,1,lit);if(j>-6&&j<6)p(d-6,j,2,1,'#bd5040')}
 p(-5,-6,4,2,lit);face()
 }else if(k===1){
 for(let d of [-1,1]){box(d*9-3,-4-beat*3,7,6,'#d4e6ea');p(d*11-1,-4-beat*3,3,2,white)}
 disk(0,0,8,10,lit);disk(0,2,6,6,lemon,orange);face(0,1)
 }else if(k===2||k===7||k===3){
 let fridge=k===2,col=fridge?aqua:k===3?'#ee7656':'#8995ae'
 if(k===3)for(let i=0;i<9;i++)p(i-5,-7-i,2,2,line0)
 box(-10,fridge?-12:-8,21,fridge?24:18,col)
 p(-8,fridge?-10:-6,2,14,lit);p(-8,7,17,2,fridge?sea:'#8b4d46')
 if(fridge){p(-9,-2,19,2,line0);apple(4,-6);p(-7,-7,2,4,lemon);p(-7,2,2,5,lemon);face(1,3)}
 else{
 box(-8,-5,14,12,navy)
 for(let j=0;j<2;j++)disk(8,-3+6*j,2,2,j?orange:lemon)
 if(k===3){for(let j=0;j<4;j++)p(-6,-3+j*2,10,1,'#637287')}
 else p(-7,-4,12,2,'#ff643d')
 face(-1,0,true)
 }
 }else if(k===4||k===17){
 if(k===4){
 disk(-2,1,9,9,navy);disk(-2,0,7,7,'#475573',line0);face(-2,0,true)
 for(let j=0;j<8;j++){p(5+j,-5-j,4,4,line0);p(6+j,-4-j,2,2,orange)}
 }else{
 box(-3,-14,6,10,'#b05332');p(-1,-12,1,5,lemon)
 box(-7,-5,15,15,'#d2eef0');p(-6,-4,3,12,'#85b6c2');p(4,-4,2,12,white);face()
 }
 }else if(k===5){
 yellowDuck(0,0,29,charge?2:beat)
 }else if(k===6||k===16){
 disk(0,1,10,9,berry);p(-6,-5,5,2,lit);p(-2,-12,3,6,sea);p(-6,-10,12,3,'#63b554');p(2,-12,5,2,aqua)
 if(k===6){disk(0,1,8,7,lit);p(-1,-4,2,6,pen);p(0,1,3,1,pen)}
 face(0,1)
 }else if(k===12){
 box(-8,0,17,12,sea);p(-9,0,19,3,aqua)
 p(-1,-7,3,9,sea);p(-8,-4,6,3,'#71b74f')
 let dx=beat-1,dy=-7
 for(let j=0;j<5;j++)disk(dx+Math.round(4*Math.cos(j*1.257)),dy+Math.round(4*Math.sin(j*1.257)),3,3,lit,pen)
 disk(dx,dy,3,3,lemon,orange);face(0,5)
 }else if(k===14){
 let fill=['#ff9cb0','#c59068','#93da9c'][flavor]
 box(-10,-6,21,16,fill);p(-9,-5,19,3,lit);p(-8,7,17,2,lit)
 for(let i=-8;i<=8;i+=4)p(i,-4,2,2+Math.abs(i%3),lit)
 disk(0,-8,4,4,berry);p(1,-13,4,2,sea);face(0,1)
 }
 if(charge)for(let j=0;j<3;j++)p(-17,-6+5*j,6,1,lemon)
 },0,dir*scale,scale)
}
function roomMonster(a){
 let {x,y,k,r}=a
 if(b.id===3||b.id===4){fieldCreature(a);return}
 if(k===15){
 glow(x,y,100,'#f86c6999')
 cup(x,y+54,.93,'#56284e')
 at(x,y-12,()=>icon('f15',0,0,139),Math.sin(t*5)*.11)
 for(let j=0;j<5;j++)stamp('spark',x+Math.sin(j*17+t)*55,y+48-((t*54+j*39)%108),2)
 }else housePet(k,x,y,r,b.time+a.phase,a.charge>0||a.dash>0,x>b.p.x?-1:1,a.flavor)
}

// 田园和鱼获使用项目自己的精灵，普通战同编号的物件不进入这两间房。
function fieldCreature(a){
 let {x,y,k,r}=a,u=b.time+a.phase,age=b.time-a.born,s=r*2.56,facing=x>b.p.x?-1:1
 if(b.id===4){
 let tail=k===10?1.5:1,wing=k===11?8:3
 for(let j=0;j<3;j++){
 let p=(u*1.4+j/3)%1
 alpha(1-p,()=>dot(x-facing*(16+p*36),y-p*23+Math.sin(j*2+u*4)*5,2+4*p,'#85e6ff57','#d2ffff',1))
 }
 if(k===9&&a.cd<.55){s+=Math.sin(a.cd*6)*14;dot(x,y,r+5,null,'#ffda6f',2)}
 if(k===10){
 for(let i=-1;i<=1;i++)stamp('spark',x+i*21,y+12*Math.sin(u*7+i),2)
 if(a.cd<.6)for(let j=0;j<9;j++)pixels(x-26+j*6,y+15+5*Math.sin(2*j+u*11),x-20+j*6,y+15+5*Math.sin(2*j+2+u*11),ice,2,2)
 }
 if(k===8&&a.charge>0||k===11&&a.dash>0){
 for(let i=0;i<3;i++)oval(x,y+13,22+i*12,6+i*5,null,'#a3effe99',2)
 }
 if(k===11){
 let f=(u*.85)%1
 alpha(1-f,()=>stamp('spark',x-facing*35*f,y-18*f,2))
 }
 at(x,y+wing*Math.sin(u*5),()=>icon('f'+k,0,0,s),Math.cos(5*u)*tail*.11,k===9?1:facing,1)
 }else{
 let h=a.boss?1:part(age,0,.46),z=1+.07*Math.sin(u*7)
 if(h<1)for(let j=-3;j<=3;j++)rect(x+j*h*10,y+13-16*Math.abs(Math.sin(h*4+j)),7,5,'#a76142')
 if(a.boss){rect(x-5,y-4,10,54,'#69362b');if(b.night)glow(x,y,81,'#f7893588')}
 at(x,y+26*(1-h)+Math.sin(u*5)*3,()=>icon(k===16?'x6':k===17?'x7':'f'+k,0,0,s),Math.sin(u*5)*.08,facing/z,z*h)
 if(a.boss&&b.night)for(let j of [-1,1])rect(x+j*9-3,y-8,6,5,'#fff486')
 if(!a.boss&&b.night){
 for(let j=0;j<4;j++){
 let s=(u*.7+j*.23)%1
 alpha(1-s,()=>rect(x+Math.cos(6*j+u)*27,y+12-48*s,4,4,'#c7ef7b'))
 }
 }
 }
}
