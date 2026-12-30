// 第三结局尾镜。时间从「最冻幻想」结算画面开始计，自动回到标题。
const cardEnd=3.8,drainEnd=8.7
let drainLayer,drainSound
function endTick(){
 if(st>=cardEnd+drainEnd){closeDrain();return}
 if(st>=cardEnd+2.35&&!drainSound)drainSound=waterNoise(ac,vol)||true
}
function stopWater(){
 if(drainSound?.stop)drainSound.stop()
 drainSound=null
}
function closeDrain(){stopWater();go('home')
}
function waterNoise(ctx,volume,offset=0){
 if(offset>=5.1)return
 if(!ctx||!volume)return
 let rate=ctx.sampleRate,buf=ctx.createBuffer(1,Math.ceil(rate*5.1),rate),a=buf.getChannelData(0)
 let bass=0,mid=0,seed=22
 for(let i=0;i<a.length;i++){
 let s=i/rate,n=((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648)-1
 bass+=.031*(n-bass);mid+=.36*(n-mid)
 let env=clamp(s*6,0,1)*clamp((4.02-s)*2.3,0,1)
 a[i]=(bass*1.28+mid*.35+n*.035)*env*(.73+.13*Math.sin(s*7)+.06*Math.sin(s*29))
 }
 for(let j=0;j<52;j++){
 let start=j===51?4.58:.24+j*.072+Math.sin(j*23)*.07,f=j===51?682:155+Math.abs(Math.sin(j*13))*390
 for(let i=0;i<rate*.16;i++){
 let t0=i/rate
 a[Math.floor(rate*start)+i]+=(j===51?.28:.12)*Math.sin(TAU*f*(t0+3*t0*t0))*Math.exp(-t0*32)*Math.min(1,400*t0)
 }}
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 gain.gain.value=volume*.30;src.buffer=buf;src.connect(gain);gain.connect(ctx.destination);src.start(0,offset)
 return src
}
function orangeDrain(p){drainShot(1.42+(drainEnd-1.42)*p,true)}
function drainShot(s,orange=false){
 s=Math.floor(s*24)/24
 rect(0,0,W,H,'#030a10')
 if(!orange&&s<1.82)alpha(Math.min(s*4,(1.82-s)*2),()=>txt('几天后……',640,351,34,'#d2e3de'))
 if(s<1.42)return
 if(!drainLayer){drainLayer=document.createElement('canvas');drainLayer.width=320;drainLayer.height=180}
 const g=drainLayer.getContext('2d')
 function r(x,y,w,h,f){g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function disk(x,y,w,h,f){
 h=Math.max(1,Math.round(h))
 for(let i=-h;i<=h;i++){let q=Math.round(w*Math.sqrt(1-i*i/((h+.2)*(h+.2))));r(x-q,y+i,2*q+1,1,f)}
 }
 function plate(x,y,w,h,k,f){
 for(let i=0;i<k;i++){let a=Math.round(k-Math.sqrt(k*k-(k-i)*(k-i)));r(x+a,y+i,w-2*a,1,f);r(x+a,y+h-i-1,w-2*a,1,f)}
 r(x,y+k,w,h-2*k,f)
 }
 const edge='#112332',steel='#618898',lit='#cef0ec',white0='#f3fff5'
 r(0,0,320,180,'#283745')
 for(let i=0;i<13;i++)for(let j=0;j<7;j++){
 let x=i*27-6,y=j*27-7
 r(x,y,25,25,'#49606a');r(x,y,25,23,(i+j)%2?'#789791':'#739592');r(x,y,25,2,'#acc3ae')
 }
 // 水槽外圈、内壁及沥水槽
 for(let [n,k,col] of [[0,23,edge],[2,22,steel],[5,20,lit],[7,18,'#94baca'],[11,16,'#527184'],[13,15,edge],[15,14,'#26435b'],[18,13,'#365772'],[21,12,'#47708a']])
 plate(12+n,1+n,282-n*2,178-n*2,k,col)
 for(let j=0;j<8;j++){
 let x=300+j*6
 r(x,15,6,152,edge);r(x,15,4,152,steel);r(x,15,2,152,lit)
 }
 plate(36,39,234,115,17,'#5b879e')
 plate(42,45,223,104,15,'#7199aa')
 plate(49,52,210,92,14,'#81a9b7')
 for(let j=0;j<20;j++){
 let x=55+(j*71)%171,y=56+j*29%85
 r(x,y,4+j%12,1,'#97bfca')
 }
 for(let i=0;i<88;i++){
 r(52+i,52,1,1,'#85afbb')
 let w=15+Math.min(i,8)
 r(70+i,53+i,w,1,'#bdedee34');r(104+i,53+i,6,1,'#dbfffa38')
 r(146+i,53+i,33,1,'#bfdae032')
 }
 for(let i=0;i<3;i++){r(18,51+i*24,4,18,white0);r(274,40+i*34,4,22,lit)}
 // 排水口
 let X=198,Y=109
 for(let [dy,rad,h,col] of [[3,40,29,'#51758a'],[0,39,28,edge],[0,37,26,lit],[-1,35,24,'#89aabc'],[0,32,23,'#3d627a'],[1,29,21,lit],[1,27,19,edge],[1,24,16,'#030c18']])disk(X,Y+dy,rad,h,col)
 for(let i=-2;i<=2;i++){
 let x=X+i*10,l=18-2*i*i
 r(x-2,Y-l,5,l*2+2,'#273d50');r(x-2,Y-l,4,l*2,steel);r(x-2,Y-l,1,l*2,lit);r(x-1,Y-l,2,3,'#9dc5c8')
 }
 for(let i of [-1,1]){r(X+i*35-1,Y-1,4,3,edge);r(X+i*35-1,Y-1,3,1,white0)}
 // 左上方的水龙头
 for(let [x,w,col] of [[64,28,edge],[66,24,'#50768b'],[69,14,'#9fc8ce'],[72,6,white0],[86,3,'#284155']])r(x,0,w,39,col)
 plate(59,28,38,19,4,edge);r(61,30,34,13,'#5b7e91');r(63,32,29,5,lit);r(65,32,12,5,white0)
 r(63,41,30,9,edge);r(65,42,26,5,'#87acbb')
 for(let j=0;j<6;j++)r(66+j*4,42,2,5,'#365267')
 // 先露出碎块，再让水线推着它们打旋、变形，漏进栅格。
 let f=s-2.35,water=clamp(Math.min(f*4,(4.1-f)*3),0,1),flow=clamp((f-.13)*1.7,0,1)
 if(f>0&&water>0){
 let width=water*(26+Math.sin(12*s)*2)
 for(let j=0;j<63*flow;j++){
 let x=78+j*1.89,y=86+j*.36,w=width*(1-.48*j/63)
 r(x,y-w+Math.sin(j*.44+f*8)*2,3,w*2,j>48?'#69d2eb24':'#69d2eb69')
 }
 disk(78,86,24*water,11*water,'#aeefff')
 for(let j=0;j<24;j++){
 let a=(j*.213+f*1.34)%1
 if(a>flow)continue
 r(77+a*107,85+a*23+(j%7-3)*(5-a*2)+Math.sin(a*12+j)*3,4+j%7,1,j%2?'#bdfbff':'#57c8e9')
 }
 if(flow>.86)for(let j=0;j<12;j++){
 let a=j*2.4+f*4,rad=28+Math.sin(j*13)*12
 for(let k=0;k<7;k++)r(X+Math.cos(a+k*.07)*rad,Y+Math.sin(a+k*.07)*rad*.65,3,1,j%2?'#d4fffe':'#63cbe1')
 }
 }
 const gel=orange?['#a43d1b','#ff9132','#ffcf6f','#7e311c','#ca511c','#ff8927','#ffc154','#ffe098','#f56b1c']:['#267765','#47d98e','#aaffb3','#0f5547','#189e67','#42df86','#8bff9f','#a6ffc1','#24b76b']
 let puddle=clamp(1-(f-.62)*.72,0,1)
 if(puddle>0){
 disk(123+(1-puddle)*45,107,46*puddle,13*puddle,gel[0])
 disk(122+(1-puddle)*45,105,45*puddle,12*puddle,gel[1])
 disk(110+(1-puddle)*45,106,28*puddle,7*puddle,gel[2])
 }
 let pieces=[[91,97,8],[139,96,11],[110,95,14],[124,98,10],[100,107,9],[125,109,14],[151,110,7],[78,113,4],[158,98,4],[92,121,5],[115,117,6],[137,120,5],[164,117,3],[113,77,4],[72,102,3],[149,129,3],[105,131,3],[82,126,2],[139,80,4]]
 for(let i=0;i<pieces.length;i++){
 let [x,y,h]=pieces[i],a=clamp((f-.32-(i*7%19)*.098)/(1.18+i%4*.19),0,1)
 if(a===1)continue
 let u=a*a*(3-2*a),spin=clamp((u-.49)/.51,0,1)
 x=x+(X-x)*u+Math.sin(spin*TAU)*14*spin
 y=y+(Y-y)*u+Math.sin(u*Math.PI)*(i%2?10:-9)+Math.cos(spin*TAU)*9*spin
 let v=1-Math.pow(a,5),w=Math.max(1,Math.round(h*v*(1+.28*Math.sin(a*15))))
 h=Math.max(1,Math.round(h*v*(1+.2*Math.cos(a*14))))
 disk(x,y+1,w+1,Math.ceil(h*.31),'#17465580')
 for(let k=0;k<h*1.5;k++){
 let d=Math.floor(k*.18),tilt=Math.round(k*(Math.sin(i*16)*.29+.15*Math.sin(a*19)))
 let xx=x-w+d+tilt,yy=y-k,ww=w*2-2*d
 r(xx,yy,ww,1,gel[3])
 if(k>0&&k<h*1.5-1){r(xx+1,yy,ww-2,1,k<h*.32?gel[4]:k<h?gel[5]:gel[6]);r(xx+1,yy,1,1,gel[7]);r(xx+ww-3,yy,2,1,gel[8])}
 }
 if(h>=5){r(x-w*.55,y-h*1.05,w*.62,2,white0);r(x-w*.61,y-h*.81,2,2,white0)}
 }
 if(f>0&&water>0){
 let h=clamp(f*7,0,1)*38
 for(let j=0;j<6;j++)r(78+(4*j-12)*water,50,Math.ceil(4*water),h,['#68c9ed','#e4ffff','#a7eefb','#8bdcf4','#bcf4fc','#67c8ee'][j])
 for(let j=0;j<7;j++)r(67+(j*13)%20,50+Math.floor((f*140+j*23)%Math.max(h,1)),2,4,white0)
 if(h>35)for(let j=0;j<25;j++){
 let a=(j*.187+f*2.3)%1
 r(78+(j%2?1:-1)*a*(13+j%16),86-48*a*(1-a)+a*(j%9),3,2,j%3?white0:'#77c6eb')
 }
 }
 if(f>4.1&&f<4.61){
 let u=clamp((f-4.35)*4,0,1);disk(78,51+35*u*u,2,2+u*2,'#c7f7ff')
 }else if(f>4.61&&f<5.1){
 let rad=(f-4.61)*37
 for(let j=0;j<65;j++)r(78+Math.sin(j*.1)*rad,86+Math.cos(j*.1)*rad*.4,2,1,lit)
 }
 alpha(Math.min((s-1.42)*2.4,(drainEnd-s)*1.35),()=>{
 c.drawImage(drainLayer,0,0,W,H)
 let vign=c.createRadialGradient(596,380,190,620,365,695)
 vign.addColorStop(0,'#08142300');vign.addColorStop(1,'#00152ac7');rect(0,0,W,H,vign)
 rect(0,0,W,57,'#030a10');rect(0,612,W,108,'#030a10')
 if(!orange)alpha((s-1.9)*2,()=>txt('一摊绿色的果冻碎块，被冲进了下水道。',640,658,25,'#d0e7df','center',500))
 })
}
