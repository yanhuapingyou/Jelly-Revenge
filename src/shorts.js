// 精英短片共用镜头、对白、推进键。没有定时器，暂停和跳过由 film 统一管理。
const part=(p,a=0,z=1)=>clamp((p-a)/(z-a),0,1)
function cue(key,p,at,fn){if(p>=at&&!story[0][key]){story[0][key]=true;fn()}}
function bubble(x,y,w,h,text,offset=0,size=23){
 let edge='#3c2e43',fill='#fff8dc'
 rect(x-w/2,y-h/2+5,w,h,'#29172466',11)
 rect(x-w/2,y-h/2,w,h,fill,10,edge,5)
 for(let i=0;i<5;i++){
 let q=x+offset-17+i*3
 rect(q,y+h/2-3+i*4,34-6*i,5,edge);rect(q+4,y+h/2-5+i*4,26-i*6,5,fill)
 }
 txt(text,x,y,size,edge,'center',750,w-24)
}
function book(x,y,z){
 at(x,y,()=>{
 for(let d of [-1,1])at(0,0,()=>{
 rect(0,-30,68,69,'#69304c',4,ink,4);rect(4,-33,60,63,'#ae4b53',3,'#ffe4a2',3)
 rect(11,-28,47,54,'#793451',3,gold,2)
 for(let i=0;i<7;i++)rect(1+i*8,-37-Math.min(6,i)*2,9,8+i*2,'#ffefc2')
 stamp('spark',35,-3,4);rect(21,14,29,3,gold)
 },0,d,1)
 rect(-5,-32,11,70,'#592d45')
 let flip=Math.floor(t*10)%34
 if(flip<7)rect(-46+13*flip,-53,16,18,cream)
 },0,z)
}
function library(){
 rect(0,0,W,H,'#42273b')
 for(let y=0;y<600;y+=115){
 for(let i=0;i<55;i++){
 let x=i*24,u=56+(i*47+y*3)%46
 rect(x,y+104-u,21,u,['#855060','#426169','#ab6843','#746090','#93414c'][(i*3+y/5)%5],3)
 rect(x+2,y+114-u,17,4,'#ffc68088');rect(x+6,y+126-u,9,22,'#241d3a50')
 }
 rect(0,y+104,W,10,'#b87756');rect(0,y+114,W,8,'#371e2e')
 }
 for(let i=0;i<6;i++)rect(23+i*242,0,13,590,'#744043')
 shade(.36)
}
function readingDesk(){
 rect(0,80,1280,119,'#4a2e44')
 for(let i=0;i<68;i++){
 let x=i*19,h=45+i*17%38
 rect(x,177-h,17,h,['#784f5b','#406676','#a76541','#805c81'][i%4])
 rect(x+3,183-h,12,3,'#ffdd94')
 }
 glow(640,136,157,'#ffbe64a6')
 girl(1,640,207,135)
 rect(0,176,1280,26,'#7d4333');rect(0,176,1280,5,'#e0a565');rect(0,202,1280,8,'#301e33')
 book(640,162,.57)
 if(b.lastMove!=null&&b.time-b.pawAt<1.45){
 rect(742,114,146,43,'#34192ce6',5,'#ffc785',2)
 txt(pawNames[b.lastMove],815,136,20,cream)
 }
}
function wheel(x,y,s,a){
 at(x,y,()=>{
 dot(0,0,35,ink,'#4a2230',6);dot(0,0,29,'#46606c',cream,3)
 for(let i=0;i<8;i++)at(0,0,()=>rect(0,-1,29,3,cream),a+i*TAU/8)
 rect(-4,-48,8,49,orangeBrass);rect(-17,-49,34,8,ink)
 dot(0,0,7,gold,ink,3)
 },0,s)
}
const orangeBrass='#f49342'
function banHammer(x,y,a){
 at(x,y,()=>{
 rect(-11,-16,22,192,'#994333',3,ink,5);rect(-6,-12,5,178,'#ffa654')
 rect(-78,-44,156,88,'#76354b',7,ink,6)
 for(let d of [-1,1]){
 rect(58*d-11,-51,22,102,'#eea04e',4,ink,5)
 rect(58*d-6,-42,5,79,cream)
 }
 rect(-46,-31,92,62,'#ce4644',4,gold,4)
 txt('禁',0,0,43,cream)
 },a)
}
function crashBits(x,y,p,col=cream){
 for(let i=0;i<31;i++){
 let a=TAU*i/31,d=p*(110+i%8*39)
 let xx=x+Math.cos(a)*d,yy=y+Math.sin(a)*d*.7+p*p*285
 at(xx,yy,()=>rect(-9,-5,11+i%4*5,6+i%5,i%3?col:gold,0,ink,2),i+p*6)
 }
}
function monkeyScene(p){
 let travel=part(p,0,.53),fall=part(p,.51,.61),pop=part(p,.61,.91),x=97+641*travel**1.4
 library();rect(0,470,W,162,'#734335')
 for(let j=0;j<4;j++)rect(0,478+j*36,W,6,'#b5714d')
 for(let j=0;j<6;j++)rect((j*333)%1277,482+j%3*36,7,33,'#532f2b')
 glow(978,242,348,'#ffb75866')
 girl(p<.48?1:4,985,517,400)
 if(p<.54)book(954,344+part(p,.45,.54)*70,1.36)
 else at(944+pop*280,394+pop*160,()=>book(0,0,1.26),pop*5)
 let wheelX=x+pop*267
 wheel(wheelX,491-134*Math.sin(pop*Math.PI),1.4,travel*15+pop*12)
 if(!pop){
 for(let i=0;i<8;i++)rect(x-100-(i*41+p*1000)%185,358+i*23,55,4,'#ffefc585')
 blob(x,385+10*Math.sin(22*p),2.72,run.color)
 bubble(Math.max(105,x-45),233,174,61,['+1','可爱','iceb','+1','？？？'][Math.floor(travel*4)],15,23)
 }else{
 blob(x-176*pop,473-180*Math.sin(pop*Math.PI),2.72,run.color,'hurt',(1-pop)*.6)
 if(pop<.82)crashBits(735,411,pop,'#ffad5e')
 if(pop>.38){bubble(518,225,258,70,'已被禁言',33,26);rect(430,217,7,14,'#c3384e');rect(430,235,7,6,'#c3384e')}
 }
 if(p>.41)banHammer(715+105*(1-fall)+175*pop,70+fall*322-pop*128,-.25-fall*.85+pop*.60)
 cue('bang',p,.605,()=>{sfx(167,.32,'square',30,.09);sfx(760,.3,'triangle',110)})
}
function courtScene(p){
 let k=b.lastPiece?.k||'red',x=k==='red'?425:855,dir=k==='red'?1:-1
 let drop=part(p,.38,.475),smash=part(p,.475,.584),jump=part(p,.87,.995)
 rect(0,0,W,H,'#49233c')
 for(let i=0;i<16;i++){
 rect(i*81,0,63,330,i%2?'#772f43':'#863851');rect(i*81,0,6,330,'#ae4c50')
 }
 rect(0,311,W,110,'#603126');rect(0,307,W,16,'#e3a858')
 for(let j=0;j<5;j++)for(let i=0;i<16;i++)rect(i*80,410+j*49,80,49,(i+j)%2?'#804a47':'#db9970')
 for(let i of [102,1178]){rect(i-39,91,78,341,'#cc986c');rect(i-22,112,17,310,'#f7c990');for(let y of [67,395])rect(i-62,y,124,45,'#ffe2a5',6,pen,4)}
 glow(640,343,400,'#ffcb7648')
 oval(x,506,116,18,'#27112e88')
 at(x,433,()=>icon(k==='red'?'x0':'x1',0,0,188),-.21*dir-smash*dir*1.14,1,1-smash*.22)
 blob(640+dir*281,472,2.21,run.color,p>.48?'hurt':'')
 if(p<.475)bubble(640,297,506,89,'是否从这个故事的开头开始？',-168*dir,28)
 if(drop>0&&jump<1){
 let y=-35+drop*drop*301+smash*251-jump*jump*580
 girl(4,640+dir*jump*69,y,301)
 if(smash>0&&smash<1)crashBits(640,302,smash)
 if(p>.59&&p<.87)bubble(640,127,542,78,'没必要吧，就从中间开始算了。',0,27)
 }
 cue('tap',p,.475,()=>{rustle(0,.31,true);sfx(188,.36,'triangle',43)})
 cue('jump',p,.87,()=>sfx(236,.24,'triangle',922))
}
function farmScene(p){
 let off=part(p,.56,.61),away=part(p,.64,.94),z=Math.floor(p*70)
 rect(0,0,W,610,'#503653')
 for(let i=0;i<19;i++){
 rect(70*i,0,64,600,i%2?'#70445b':'#7b5164')
 rect(70*i+4,0,3,600,'#99697a')
 }
 rect(849,59,293,253,'#352f45',4,pen,6)
 rect(860,70,271,226,grad(70,296,'#30406b','#ab7a93'))
 for(let i=0;i<30;i++)rect(865+i*99%254,74+i*53%179,3,3,cream)
 dot(1078,127,35,'#fff2ba');dot(1064,119,31,'#474573')
 rect(986,69,13,230,pen);rect(860,197,275,13,pen);rect(825,289,338,25,'#c18360',3,pen,4)
 let x=786+away*658
 girl(away?4:1,x,562-7*Math.abs(Math.sin(away*21)),380,away>0)
 if(!away)bubble(757,131,176,70,'·  ·  ·',11,34)
 rect(0,443,W,175,'#914d40');rect(0,441,W,14,'#eaa775')
 for(let j=0;j<6;j++)rect(0,468+j*23,W,4,'#673941')
 rect(274,351,57,108,ink);rect(206,448,192,22,ink,4)
 rect(71,104,459,289,'#26314b',8,'#aa8790',6)
 if(p<.6){
 art('farm',89,121,423,244);rect(89,121,423,244,'#0b232941')
 at(302,247,()=>icon('f13',0,0,86),Math.sin(7*p)*.12)
 stamp('leaf',213,298,4);stamp('leaf',356,315,5)
 rect(100,132,93,32,'#ce3d55',4);dot(115,148,5,white);txt('直播中',156,149,17,white)
 glow(525,341,346,'#85fff631')
 if(off)rect(89,121,423,244,'rgba(6,12,23,'+off+')')
 }else{
 rect(89,121,423,244,'#0d172a')
 if(p<.639)rect(89,243,423,4,white)
 else txt('直播已结束',300,243,23,'#8da2b2')
 }
 rect(479,373,16,7,p<.6?mint:red)
 rect(419,471,338,63,'#312c40',4,'#a38a84',4)
 for(let i=0;i<15;i++)for(let j=0;j<3;j++)rect(430+21*i,479+j*16,17,12,(i+j+z)%16===0&&!away?mint:'#697287')
 at(88,0,()=>{rect(826,361,12,95,ink);rect(794,451,78,17,ink)
 rect(800,304,63,95,'#293147',25,ink,5)
 for(let j=0;j<5;j++)rect(812,317+j*10,38,4,'#77889c')})
 blob(1038,457,2.56,run.color,p>.63?'sad':'',.06*Math.sin(p*16))
 bubble(1040,339,161,61,'·  ·  ·',-10,31)
 shade(.23*off)
 cue('power',p,.595,()=>sfx(561,.18,'triangle',73,.085))
}
function market(stress){
 let f=stress
 at(554,498,()=>{
 rect(-253,-263,506,263,'#fcdb95',4,pen,6)
 for(let i=0;i<16;i++)rect(-249+i*31,-246,22,231,'#eeb37a')
 rect(-264,-279,528,52,'#143f59',4,pen,4)
 for(let i=0;i<12;i++)rect(-260+i*43,-236,43,43,i%2?'#ffefba':'#2aada1',6,pen,2)
 rect(-136,-323,272,96,'#137676',6,pen,6)
 rect(-124,-314,248,79,'#256167',4,'#ffe59b',4)
 txt('Joba',0,-275,53,cream,'center',900,226)
 for(let d of [-1,1]){
 rect(d*162-70,-168,140,142,'#54839d',4,pen,5)
 rect(d*162-64,-159,128,33,'#a0e0db')
 for(let j=0;j<2;j++)for(let i=0;i<6;i++){
 let x=d*162-60+21*i,y=-114+j*43
 rect(x,y,14,28,['#f9be49','#e76d4f','#b1d598'][i%3]);rect(x,y+6,14,11,cream)
 }
 }
 rect(-78,-174,156,174,'#302139',4,pen,4)
 for(let j=0;j<4;j++)rect(-76,-133+30*j,152,5,'#5d4353')
 rect(-258,-12,516,19,'#236871')
 },f*.016,1+f*.15,1-f*.946)
}
function tractor(x,v){
 at(x,491+Math.round(Math.sin(v*4)*3),()=>{
 let frame='#293045',light='#ffba42',body='#ca4837'
 rect(-138,-92,311,64,frame)
 rect(-189,-204,192,123,body,5,frame,6)
 for(let j=0;j<7;j++)rect(-176+j*16,-180,8,68,'#762837')
 rect(-184,-199,181,18,light)
 rect(-150,-298,18,95,frame);rect(-157,-306,34,18,frame)
 for(let i=0;i<4;i++){let a=(i/4+v*.033)%1;alpha(1-a,()=>rect(-151+a*102,-318-100*a,12+a*49,15+a*41,'#fff3df',6))}
 rect(-39,-328,222,226,'#4c8598',3,frame,7)
 rect(-27,-318,192,207,'#a2d2ce')
 girl(4,55,-87,224)
 rect(-36,-155,218,80,body,4,frame,5)
 rect(-52,-343,252,29,light,4,frame,6)
 rect(-64,-320,13,177,frame);rect(-203,-156,40,31,cream,4,frame,6)
 rect(-243,-96,35,98,'#737a8a',4,frame,6);rect(-254,-20,98,21,'#c6bfac',3,frame,5)
 for(let [X,R] of [[108,97],[-118,61]]){
 at(X,-R+12,()=>{
 dot(0,0,R,'#262135',frame,5)
 for(let j=0;j<14;j++)at(0,0,()=>rect(-10,R-10,23,14,'#433d4b'),j*TAU/14-v)
 dot(0,0,R*.65,light,'#14162c',6);dot(0,0,R*.37,body,pen,5)
 for(let j=0;j<6;j++)at(0,0,()=>rect(-6,R*.45,10,10,cream),j*TAU/6-v)
 })
 }
 })
}
function jobaScene(p){
 let walk=part(p,0,.35),roll=part(p,.325,.91),tx=1580-roll*1970,xx=551-walk*356
 let flat=part(1090-tx,0,361),jam=part(439-tx,0,103)
 rect(0,0,W,H,grad(0,590,'#7abfd7','#ffe69e'))
 for(let i=0;i<13;i++){
 let x=104*i,y=273+56*Math.sin(i*2)
 for(let j=0;j<17;j++)rect(x-j*11,y+j*13,j*22+20,14,j%3?'#739b65':'#7ea56b')
 }
 rect(0,403,W,195,'#aaad59');rect(0,468,W,142,'#deb178')
 for(let i=0;i<86;i++)rect(i*173%1276,472+i*29%117,7+i%6,4,i%2?'#bd8361':'#ffe4a0')
 market(flat)
 at(xx,521-24*Math.abs(Math.sin(walk*13)),()=>{
 blob(0,-43,2.45,run.color,jam?'hurt':walk===1?'':'happy')
 },0,1+jam*.83,1-jam*.88)
 at(xx+66-110*jam,430-146*Math.sin(jam*Math.PI)+68*jam,()=>{
 rect(-22,-32,44,65,'#12728f',6,ink,4);rect(-20,-32,40,6,white);rect(-20,26,40,6,white);txt('Joba',0,0,15,white)
 },jam*7)
 if(jam===1){for(let i=0;i<7;i++)rect(xx-87+31*i,520+i%2*2,7+i%3*4,4,colors[run.color])}
 if(roll>0&&roll<1){
 tractor(tx,roll*23)
 for(let i=0;i<19;i++)rect(tx+126+i*17,479-((i*41+roll*518)%100),13+i%4*4,13,'#fff2cc99')
 }
 if(flat>0&&flat<1)crashBits(tx-215,399,flat,'#88d9c6')
 if(jam>0&&jam<1)crashBits(xx,464,jam,colors[run.color])
 for(let i=0;i<13;i++)cue('motor'+i,p,.35+.038*i,()=>sfx(i%2?101:87,.18,'triangle',48,.17))
 cue('shop',flat,.1,()=>rustle(.38,.51,true));cue('squish',jam,.01,()=>sfx(532,.28,'triangle',49,.16))
}
function eliteFilm(id){
 let set={
 1:[[3.65,'发了这么多弹幕，满满应该会读到我了吧。',u=>monkeyScene(u*.51)],[2.64,'……',u=>monkeyScene(.51+u*.49)]],
 3:[[4.15,'「满满，明天还种这块地吗？」',u=>farmScene(.55*u)],[3.42,'小冻还在等她回话。',u=>farmScene(.55+u*.45)]],
 4:[[2.25,'终于买到了。',u=>jobaScene(u*.325)],[4.37,'等等，那是谁的拖拉机？',u=>jobaScene(.325+u*.675)]],
 5:[[3.6,'最后一枚棋子还有一句话。',u=>courtScene(.38*u)],[5.26,'',u=>courtScene(.38+.62*u)]]
 }
 sequence(set[id],leaveFight)
}
