function icon(i,x,y,s){if(i===3||i==='i3'){yellowDuck(x,y,s);return}let k=typeof i==='number'?'i'+i:i;if(pixelIcons[k]){stamp(k,x,y,Math.max(1,Math.round(s/18)));return}if(img[k])art(k,x-s/2,y-s/2,s,s);else{dot(x,y,s*.4,'#28506b',ice,2);txt(k,x,y,s*.36,cream)}}
function kitchen(){art('room');rect(0,0,W,H,'#84471a18')}
function water(x,y){rect(x-7,y-11,14,24,'#acf1ff',4,ink,2);rect(x-5,y-16,10,6,ice,2,ink,1);rect(x-7,y-5,14,10,'#338bc2',1)}
function cup(x,y,z,col){at(x,y,()=>{
 rect(-36,-96,72,105,'#c3fff958',11,'#548093',4);rect(-31,-72,62,75,col,8);oval(0,-72,31,7,col,'#ffffff77');oval(0,-95,35,7,'#b9edff42','#5396a6',3)
 rect(-25,-88,6,78,'#ffffffa8',3)
 for(let j=0;j<12;j++){let h=(t*34+j*29)%95;dot(Math.sin(h*.1+j)*20,-5-h,j%4+1,'#ecffffa0')}
 },0,z)}
function banner(title,subtitle=''){
 txt(title,640,80,40,cream);if(subtitle)txt(subtitle,640,133,19,dim)
}
function status(x,y){
 blob(x+31,y+24,1.13,run.black?6:run.color)
 txt(jellyNames[run.black?6:run.color],x+78,y+7,19,cream,'left')
 cash(x+186,y+6)
 bar(x+78,y+26,166,12,run.hp/run.max,'#ff7366')
 txt(run.hp+' / '+run.max,x+256,y+32,15,white,'left',700,78)
 txt('护甲 '+run.shield,x+78,y+56,15,ice,'left')
 txt(modes[run.diff],x+173,y+56,15,dim,'left')
}
function stageCurtain(y,h){
 for(let i=0;i<1280;i+=4){let k=Math.round(94+16*Math.cos(i*.05)+14*Math.cos(i*.029));rect(i,y,4,h,'rgb('+k+','+k+','+(k+3)+')')}
 let sy=y+h
 c.save();c.beginPath();c.rect(0,y,1280,h);c.clip()
 girl(1,640,sy+h*.60,h*1.60)
 poly([[429,sy-h*.19],[851,sy-h*.19],[900,sy],[380,sy]],'#533b2d')
 rect(380,sy-h*.14,520,h*.18,'#956e55',4,'#372c27')
 txt('对 不 起',640,sy-h*.068,h*.105,'#f4e2d2')
 for(let d of [-1,1]){oval(640+d*162,sy-h*.175,28,6,'#171722');line(640+d*162,sy-h*.175,640+d*162,sy-h*.38,ink,6);line(640+d*162,sy-h*.38,640+d*130,sy-h*.44,ink,8);dot(640+d*130,sy-h*.44,8,'#999',ink)}
 ;['边直播边偷笑','爱情不信','你是美少女吗','正常在哪','闹钟已经仁至义尽了','没有反省的义务','灰泽满嘴里有一句实话吗？'].forEach((v,i)=>{
 let yy=y+((i*44+300-t*17)%308+308)%308;rect(22,yy,25+v.length*14,26,i===2?'#aff4ce':'#ffffffdf',13);txt(v,34,yy+13,14,ink,'left',500)})
 txt('08:27',1208,y+26,24,white)
 c.restore()
}

// 生日直播的舞台外沿和场地的上碰撞线重合。
function birthdayStage(){
 let y=b.top
 rect(0,79,W,y-79,'#2a142f')
 for(let j=0;j<40;j++){
 let x=j*32
 rect(x,80,28,77,'#762241');rect(x+1,80,14,77,'#ac354f');rect(x+3,80,5,77,'#cf4c58')
 rect(x+23,80,6,77,'#531b3c')
 }
 for(let j=0;j<8;j++){
 let l=j*160
 for(let i=0;i<20;i++){
 let d=Math.round(Math.sin(i/19*Math.PI)*4)*4,x=l+i*8
 rect(x,80,8,d+4,'#451733');rect(x,80+d,8,4,'#ebb05a')
 if(i%4===1){
 let col=['#ff8097','#ffdc72','#90e6dd','#f08ebc'][(j+i)%4]
 for(let k=0;k<5;k++)rect(x-6+k*2,84+d+k*3,18-k*4,3,col)
 }
 }}
 for(let i=0;i<36;i++){
 let x=i*36+9
 rect(x-4,83,13,10,'#281632');rect(x,85,6,6,(i+Math.floor(t*3))%3?'#ffe7a0':'#e06c60')
 }
 for(let x of [260,1018]){
 poly([[x-7,80],[x+7,80],[x+152,164],[x-77,164]],'#ffe99526')
 stamp('spark',x+33,131,3);stamp('spark',x-21,144,2)
 }
 rect(0,154,W,21,'#6d3340');rect(0,154,W,4,'#cb7350')
 for(let j=0;j<28;j++)rect(j*47,158,43,14,j%2?'#ab5544':'#96413e')
 for(let x of [108,1172]){
 rect(x-35,99,70,75,'#190f26',7,'#d08362',3)
 for(let s of [27,21,15,9])rect(x-s,137-s,2*s,2*s,s===9?'#e56079':s===21?'#291a36':'#593453',7)
 }
 for(let j=0;j<Math.ceil((cakeRounds-b.cakes)/(cakeRounds/8));j++)icon(8,367+j*56+(j>3?154:0),138,46)
 if(!b.won||b.time-b.wonAt<1.2)girl(3,640+(b.won?(b.time-b.wonAt)*650:0),193,119)
 rect(0,174,W,y-174,'#210f23')
 rect(0,174,W,6,'#ffca72');rect(0,180,W,4,'#ca6650')
 for(let k=-1;k<40;k++){
 let x=k*34
 for(let j=0;j<4;j++)rect(x+j*3,185+j*3,15,3,k%2?'#de914c':'#ffd274')
 }
 rect(0,y-5,W,5,'#080e1c');rect(0,y,W,3,'#ffcc72')
 rect(0,y+3,W,10,'#150d1a66')
}
