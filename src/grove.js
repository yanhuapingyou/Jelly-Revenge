// 破墙后用纵深投影画出林间小径，树冠、树洞与牢门分层绘制。
function captiveTree(x,y,scale,no){
 at(Math.round(x),Math.round(y),()=>{
 const wood='#391d2a',inner='#0e1222'
 const block=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 block(-122,-9,244,18,'#151a34a8');block(-95,-14,190,31,'#121c31a8')
 for(let k=0;k<6;k++){
 let w=112-9*k
 block(-w,-14-k*10,2*w,12,wood)
 block(6-w,-15-k*10,2*w-12,6,'#8d422b')
 block(12-w,-15-k*10,19,6,'#ff9b40')
 }
 block(-76,-213,152,179,wood);block(-70,-208,140,174,'#89432e')
 block(-62,-199,113,161,'#bb5c28')
 for(let i=-4;i<=4;i++){
 let v=16*i
 block(v,-178,6,125+i*4,i%2?'#763124':'#ec953d')
 block(v+4,-83+(i%3)*7,5,44,'#753025')
 }
 let crown=img.x4
 c.drawImage(crown,0,0,crown.width,Math.floor(crown.height*.67),-179,-386,358,240)
 block(-54,-153,108,104,wood);block(-60,-141,120,80,wood)
 block(-50,-144,100,88,inner);block(-48,-90,96,34,'#232139')
 block(-44,-68,88,12,'#423345')
 let dy=[0,0,0,0,0,-3,-8,-11,-9,-5,0,0][Math.floor(t*9+no)%12]
 blob(0,-90+dy,1.89,no%7===4?2:no%9===5?0:1,'sad',0,false,false)
 for(let a of [-44,-26,0,26,44]){
 block(a-4,-151,9,94,'#0a1224');block(a-3,-151,5,94,'#50647a');block(a-3,-151,2,77,'#c1cfcb')
 }
 for(let j of [-157,-65]){
 block(-62,j,124,14,'#100c1d');block(-59,j+2,118,8,'#546678');block(-59,j+2,118,3,'#c1d0c7')
 for(let k of [-53,49])block(k,j+5,4,4,'#121726')
 }
 block(44,-110,16,21,'#190f21');block(47,-107,11,14,'#cea24a');block(50,-104,4,6,'#67372b')
 for(let j=0;j<5;j++){
 let f=Math.floor(t*7+no+j*5)%17
 if(f<4)stamp('spark',-113+(j*57+no*7)%222,-328+j%3*41,3)
 }
 },0,scale)
}
function grove(frame){
 let u=Math.floor(frame*72)/72,z=clamp((u-.13)*1.15,0,1),ease=z*z*(3-2*z),bob=z>0?Math.round(Math.sin(z*21)*5):0
 let cx=640+Math.sin(z*5)*85+ease*68,horizon=280+bob
 for(let j=0;j<10;j++)rect(0,32+j*28,W,28,['#212245','#2a2f58','#39416b','#465576','#596b81','#7d8594','#a09896','#c7ab88','#f5be73','#ffde8f'][j])
 for(let j=0;j<2;j++)for(let i=-1;i<45;i++){
 let y=horizon-57+Math.round(23*Math.sin(i*.41+j)+11*Math.cos(2*i))+j*22
 rect(i*33+cx*.04-25,y,34,104,j?'#174044':'#355254')
 }
 rect(0,horizon,1280,370,'#193938')
 for(let i=0;i<86;i++){
 let w=28+i*3
 rect(cx-w,horizon+i*4,2*w,4,i%7===2?'#6b5749':'#59443c')
 }
 for(let i=1;i<125;i++){
 let r=((i*113+ease*95)%325),x=(i%2?-1:1)*(r*.9+35+i*163%480)
 rect(cx+x,horizon+r,4+Math.floor(r/15),4,i%3?'#416340':'#c1a047')
 }
 for(let j=6;j>=0;j--){
 let depth=1.55+j*.74-.82*ease,scale=1.17/depth
 let parallax=18*Math.sin(5*z)+j*3
 for(let k=-6;k<=6;k++){
 if(!k&&j<4)continue
 let x=cx+((k-Math.sign(k)*.34)*375+parallax)*scale
 if(x<-190*scale||x>1280+190*scale)continue
 captiveTree(x,horizon+scale*191,scale,10*j+k+17)
 }
 if(j>0)rect(0,42,W,538,j>2?'#18404948':'#14203825')
 }
 for(let j=0;j<33;j++){
 let f=(u*3.6+j*.61)%1,x=(j*331+92)%1293+Math.sin(j+u*17)*20
 if(j%3===0)stamp('spark',x,93+f*460,2)
 else if(j%3===1)rect(x,93+f*460,8,5,'#fab740')
 else coin(x,93+f*460,.58)
 }
 let split=Math.pow(clamp((u-.035)*4.2,0,1),1.6)
 if(split<1){
 let img0=img.wood
 for(let j=0;j<30;j++){
 let cut=640+Math.round(Math.sin(j*3.3)*6+Math.sin(j*.93)*4)*6
 let off=Math.floor(split*(735+j%4*12))+(u<.025?0:6)
 for(let d of [-1,1]){
 let x=d<0?0:cut,w=d<0?cut:1280-cut
 c.drawImage(img0,x/2,j*12,w/2,12,x+d*off,j*24,w,24)
 rect(cut+d*off-(d<0?8:0),j*24,8,24,'#e69648')
 }
 }
 }
 if(u>.07&&u<.41)for(let i=0;i<38;i++){
 let d=i%2?-1:1,l=Math.max(0,u-.07)
 at(640+d*(28+l*(440+i%8*256)),67+(i*117)%527+l*l*2230,()=>rect(-11,-21,22,42,i%2?'#85372c':'#bc632e',2,'#361524',5),i+l*9)
 }
 // 视野下缘是刚刚挣断的铁栏和自己的两只手
 for(let d of [-1,1]){
 let slide=clamp((u-.08)*3.6,0,1)
 at(640+d*(209+426*slide),481+slide*152,()=>{
 rect(-19,-475,38,642,'#191326');rect(-12,-475,24,642,'#596075');rect(-10,-475,7,644,'#acb8be')
 let [edge,lo,mid,hi]=jellyPals[run.color]
 for(let n=0;n<8;n++){let x=d*(n*12)-51,y=25+n*16
 rect(x,y,104,29,edge);rect(x+7,y,90,22,lo);rect(x+20,y,64,19,mid)}
 rect(-68,-40,136,96,edge,7);rect(-54,-51,108,121,edge);rect(-59,-33,118,77,lo)
 rect(-45,-43,90,73,mid);rect(-29,-33,35,12,hi);rect(12,-27,12,8,cream)
 },d*slide*.54)
 }
}
