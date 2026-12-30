function sequence(arr,then){
 go('story');story=arr;storyT=0;storyEnd=then;story[0][3]?.()
}
function advanceStory(skip=false){
 if(story[0][2]===orangeDrain)stopWater()
 if(skip||story.length===1){let f=storyEnd;storyEnd=null;f();return}
 story.shift();storyT=0;buttons=[];story[0][3]?.()
}
function film(){
 let [length,lineText,render]=story[0],p=clamp(storyT/length,0,1)
 render(p)
 rect(0,0,W,48,'#06141f');rect(0,584,W,136,'#06141ff5')
 txt(lineText,640,636,25,cream,'center',600,1180)
 txt('点击继续    /    '+kb('dash'),640,687,15,dim)
 bar(0,713,W,6,p,mint)
 area(0,0,W,H,()=>advanceStory())
 btn('跳过  »',1137,5,128,35,()=>advanceStory(true),false,15)
}
function intro(){
 let z=run.color
 sequence([
 [3,'她养的第一颗小冻，叫橘冻。',p=>{kitchen();girl(0,875,565,451);blob(460,470,3.1,0,'happy',.09*Math.sin(p*13),false,false);txt('橘冻',460,333,24,cream,'center',700,200,ink)}],
 [3.2,'一下、两下……第五下，橘冻再也没有弹起来。',p=>{
 kitchen();girl(4,875,565,451)
 if(p<.86)blob(460,470,3.1,0,'hurt',Math.abs(Math.cos(p*16))*.27,false,false)
 else oval(460,515,105,23,colors[0])
 at(507,287+Math.abs(Math.cos(p*16))*95,()=>icon(1,0,0,167),-.53)
 let n=Math.min(5,1+Math.floor(p*5));if(story[0].last!==n){sfx(172,.14,'triangle',45);story[0].last=n}
 }],
 [drainEnd-1.42,'一摊橘色的果冻碎块，被冲进了下水道。',orangeDrain],
 [3,z?'水里漂着一把小勺。上面刻着两个字，橘冻。':'它忘记了自己的名字，却还记得她的。',p=>{art('arena');shade(.46);blob(504,390,2.7,z,'sad');icon(0,773,403+Math.sin(p*8)*9,128);dust()}],
 [2.7,z?jellyNames[z]+'接过了小勺。「橘冻，这一趟我替你去。」':'「灰泽满，我回来了。」',p=>{art('cover');if(z){art('arena');blob(600,380,4,z);icon(0,696,361,140)}dust()}]
 ],()=>go('map'))
}
function birthday(){
 let set=(id,p)=>{kitchen();girl(id,666,558,480);for(let i=0;i<8;i++)icon(8,220+110*i,530,96);blob(177,435,1.9,run.black?6:run.color,'happy')}
 sequence([
 [2.85,'「嗯嗯……好的好的……NOR1前辈生日快乐！」',p=>set(2,p)],
 [1.65,'嘟——',p=>{set(1,p);shade(.56*p);rect(819,423+p*76,42,74,ink,7);txt('···',821,227,37,cream)},()=>sfx(490,.25,'sine',490)],
 [2,'「……'+jellyNames[run.color]+'。」',p=>{set(3,p);txt('？',175,328,39,cream,'center',700,100,ink);if(p>.62)icon(8,535-(p-.62)*940,360,100+p*75)}]
 ],startBattle)
}
function treeOutro(){
 sequence([
 [3.7,'墙外，还是一排排摇钱树。',p=>grove(p*.62),()=>sfx(164,.55,'sawtooth',32)],
 [2.6,'每一棵里面，都关着一颗小冻。',p=>grove(.62+.38*p),()=>sfx(980,.4,'triangle',430)],
 [2.5,'原来，我也是其中一棵。',()=>grove(1)],
 [2.7,'节日快乐，灰泽满的摇钱树们。',p=>{kitchen();girl(4,640,567,464);for(let i=0;i<64;i++)coin(i*129%1290,(p*1300+i*107)%717,1.3)}]
 ],leaveFight)
}
function offline(){
 sequence([[1.5,'第 10000 楼。她离开了直播间。',()=>{rect(0,0,W,H,ink);txt('主播已下播',640,350,40,dim);txt('● 麦克风',1110,520,21,mint)}],
 [3.1,'「还没关！没拔线！灰泽满你没拔线！」',p=>{rect(0,0,W,H,dark);txt('主播已下播',640,350,40,dim);for(let i=0;i<18;i++)txt(['？','没拔线','还没关！'][i%3],1300-((p*1800+i*357)%1550),111+i*121%421,26,white);txt('➤',1255-207*p,140+393*p,54,white)}]],leaveFight)
}
function cupRoom(){
 rect(0,0,W,H,grad(0,H,'#cbdde2','#fffff2','#dbd8cc'));oval(640,492,286,42,'#63493624')
 rect(485,350,38,137,'#99614c',6);rect(764,350,38,137,'#99614c',6);rect(411,320,458,43,'#c18b5d',9,'#6b413d',3)
 cup(640,307,1.32,'#181425');blob(362,468,2.3,run.color,'sad');txt('一杯还在沸腾的黑色液体。',640,99,24,ink)
 btn('喝下去',382,560,245,62,()=>{run.black=true;decideCup()},false)
 btn('离开',653,560,245,62,decideCup)
}
function decideCup(){
 run.cup=true;run.pendingCup=false;save()
 if(!run.black){go('map');return}
 sequence([[3.4,'「这一次，我不会再听她的话了。」',p=>{
 rect(0,0,W,H,'#f8f8ed');blob(640,414,4,run.color)
 alpha(p*2,()=>blob(640,414,4,6,'',0,p>.73))
 if(p<.73)for(let i=0;i<24;i++){let a=i*2.4+p*7;at(640+Math.cos(a)*(1-p)*360,249+Math.sin(a)*(1-p)*215,()=>rect(-25,-7,50,14,'#a1acbe',1,white),a)}
 },()=>sfx(780,1,'triangle',40)]],()=>go('map'))
}
function bossIntro(){sequence([[2.9,run.weapons.some(w=>w.id===1)?'「把刀放回去。」   「你当时怎么不放？」':'「'+jellyNames[run.color]+'？你怎么回来了？」',p=>{
 kitchen();girl(1,835,553,422);blob(266,455,2.4,run.black?6:run.color);blob(538,235,1.2,1,'happy',.05*Math.sin(t*6),false,false)
 }]],startBattle)}
function brain(p){
 kitchen();girl(4,885,568,475);blob(339,459,2.65,run.black?6:run.color,run.black?'':p>.65?'love':'sad')
 for(let i=0;i<10;i++){let a=(p*1.8+i*.1)%1;txt('♥',703-a*375,332+a*92+30*Math.sin(a*10+i),28+18*a,'#ff5192','center',900,70,white)}
}
function finishBoss(){
 sequence([[2.05,'灰泽满倒下了。你赢了……吗？',p=>{kitchen();girl(5,852,564,421);blob(315,455,2.8,run.black?6:run.color)}],
 [3.5,'「过来。你不是最喜欢我了吗？」',brain,()=>sfx(370,.7,'sine',1240)]],()=>{
 if(!run.black){sequence([[2.65,'「我怎么会讨厌灰泽满呢？」',p=>{kitchen();girl(4,885,568,475);blob(339+398*p,459,2.65,run.color,'love',Math.sin(t*14)*.09);icon(0,300,510,106);for(let i=0;i<6;i++)txt('♥',339+398*p+Math.sin(i*32)*96,408-(p*300+i*41)%220,23,'#fd6490','center',800,52,white,2)}]],()=>endGame('guard'));return}
 go('smash');run.breaks=0
 })
}
function broken(n){
 art('room',-557,0,1837,853);shade(.14)
 // Icebox is separate from the backdrop once the door is knocked away.
 
 if(n<5){rect(457,134,260,373,'#a2dfbc',28,'#315857',6);rect(471,151,231,131,'#dcf5d8',17,'#679282');rect(471,291,231,198,'#b4e7c6',16,'#679282')
 for(let y of [244,318])rect(491,y,74,10,'#e6fded',6,ink)
 for(let i=0;i<n;i++)for(let j=0;j<6;j++){let a=i*8+j*1.04;line(528+i*39,210+57*i,528+i*39+Math.cos(a)*60,210+57*i+Math.sin(a)*60,ink,4)}
 }else for(let i=0;i<25;i++)at(610+Math.sin(i*23)*155,472+Math.cos(i*7)*54,()=>rect(-29,-15,58,34,i%2?'#abdfc4':'#e4f8d2',5,ink),i*1.71)
 girl(5,969,555,384)
}
function smash(){
 at(rnd(-shake,shake),rnd(-shake,shake),()=>{broken(run.breaks);blob(342,475,2.8,6);at(427,386,()=>icon(0,0,0,156),shake*.09)})
 rect(0,583,W,137,dark)
 txt('脑控被弹开了。灰泽满只能眼巴巴地看着你。',640,613,19,cream)
 btn('砸碎冰箱   '+run.breaks+' / 5    '+kb('use'),467,646,346,50,smashHit,true)
 area(448,108,277,410,smashHit)
}
function smashHit(){
 run.breaks++;shake=10;sfx(151,.33,'sawtooth',28)
 if(run.breaks===5)epilogue()
}
function mic(x,y){
 rect(x-49,y-116,98,137,'#0f1a2d',8,'#64748a',4)
 for(let i=0;i<3;i++)rect(x-37,y-105+i*7,74,3,'#59677a')
 rect(x-73,y+12,146,14,'#172037',6);rect(x-64,y+12,128,4,'#697b8e')
 for(let d of [-1,1])for(let j=0;j<16;j++){
 let w=[10,13,15,18,20,20,20,20,20,19,18,17,17,15,12,9][j],a=x+d*55,yy=y-94+5*j
 rect(a-w-2,yy,w*2+4,5,'#723e4d');rect(a-w,yy,w*2,5,'#ffcfaa')
 if(j>1&&j<14){let r=Math.min(11,w-6);rect(a-r,yy,r*2,5,'#dc877c');if(j>=5&&j<10)rect(a-r,yy,r,5,'#ffe5bf')}
 }
 rect(x-7,y-30,14,8,mint);txt('ASMR',x,y-57,16,white)
}
function epilogue(){
 sequence([
 [3.4,'这一回，它自己选了要去的地方。',p=>{broken(5);blob(363-480*p,471,2.6,6,'happy',.08*Math.sin(t*15));alpha(p,()=>rect(0,0,W,H,cream))}],
 [3,'片刻之后……「嗯，再买一台。这个麦克风也要。」',p=>{art('room',-557,0,1837,853);girl(2,969,555,384);panel(144,106,509,310);txt('订单已提交',398,167,29,mint);txt('双门冰箱   × 1',398,244,25,cream);txt('双耳人头麦   × 1',398,312,25,cream)}],
 [3.6,'新冰箱到了。日子一天天过去。',p=>{kitchen();shade((Math.sin(p*24)+1)*.26);mic(959,433);cup(297,295,1.2,colors[Math.floor(p*12)%6]);rect(507,143,255,244,cream,19);rect(507,138,255,61,red,15);txt('第 '+(1+Math.floor(p*161))+' 天',635,291,43,ink)}],
 [3.4,'很久以后，另一只戴着锡纸斗笠的黑冻闯了进来。',p=>{kitchen();girl(4,921,557,420);blob(42+p*291,460,2.4,6,'',.07*Math.sin(t*14),true,false)}],
 [4.4,'灰泽满凑近了人头麦。',p=>{kitchen();girl(4,857,546,434);mic(680,473);blob(282,465,2.5,6,'',0,true,false)
 if(p>.5&&!story[0].right){story[0].right=true;rustle(.88)}
 txt(p<.5?'「绿冻……」':'「欢迎回家。」',p<.5?469:1013,p<.5?252:357,28,cream,'center',800,320,ink)
 },()=>rustle(-.88)],
 [3.2,'咔嚓。',p=>{kitchen();girl(4,857,546,434);mic(680,473);blob(282,465,2.5,1,'love',.1*Math.sin(t*12),false,false)
 alpha(1-p*2,()=>{blob(282,465,2.5,6,'',0,false,false);for(let i=0;i<17;i++)at(282+Math.cos(i*11)*p*520,389+Math.sin(i*11)*p*438+p*p*403,()=>rect(-13,-5,26,10,'#9caeb9',1,white),i+t*6)})
 },()=>{rustle(0,.29,true);sfx(2410,.21,'triangle',61)}],
 [2.1,'「最喜欢灰泽满了！」',p=>{kitchen();girl(0,834,559,454);blob(305+524*p,476-160*p-132*Math.sin(p*Math.PI),2.4-p*1.6,1,'love',0,false,false)}]
 ],()=>endGame('true'))
}
function endGame(k){recordEnd(k);go(k);write(slot,null);stored=null}
function ending(){
 if(scene==='true'&&st>=cardEnd){
 drainShot(st-cardEnd)
 if(st>cardEnd+.5)area(0,0,W,H,closeDrain)
 return
 }
 if(scene==='true'){
 kitchen();girl(0,660,562,390);blob(615,413,.96,1,'love',0,false,false);mic(961,449)
 rect(0,0,W,48,'#06141f');rect(0,584,W,136,'#06141ff5')
 txt('最冻幻想',640,111,39,cream,'center',900,1080,ink,6)
 txt('「欢迎回家，绿冻。」',640,636,25,cream)
 txt('点击继续    /    '+kb('dash'),640,687,15,dim)
 bar(0,713,W,6,st/cardEnd,mint)
 area(0,0,W,H,()=>{st=cardEnd;buttons=[]})
 btn('跳过  »',1137,5,128,35,()=>{st=cardEnd;buttons=[]},false,15)
 alpha((st-cardEnd+.5)*2,()=>rect(0,0,W,H,'#030a10'))
 return
 }
 let d=scene==='dead',g=scene==='guard'
 if(d){art('arena');shade(.54);oval(640,345,117,26,colors[run.black?6:run.color]);icon(0,779,355,73)}
 else{kitchen();if(g){
 blob(640,354,3.5,run.color,'love');rect(573,239,134,40,'#283b63',9,ink,4);rect(556,274,161,10,ink,5);txt('保 安',641,258,22,gold);line(737,301,751,411,ink,17);cup(277,211,.66,colors[1])
 }else{girl(0,660,504,430);blob(611,340,.96,1,'love',0,false,false);mic(961,427)}}
 rect(0,0,W,205,grad(0,205,'#031421dc','#03142100'))
 txt(d?'一滩小冻':g?'养殖房间的新保安':'最冻幻想',640,98,48,cream,'center',900,1080,ink,6)
 rect(0,407,W,313,grad(407,520,'#06121f00','#06121ff8'))
 txt(d?'是不是哪里没有做好呢我才会被灰泽满讨厌。。':g?'我是不是还爱着她。。':'「欢迎回家，绿冻。」',640,505,27,cream)
 if(g&&st>1.6)txt('也许，应该亲手结束每一场讨厌的直播。',640,553,20,mint)
 txt(jellyNames[run.color]+'   /   '+modes[run.diff]+'   /   击倒 '+run.kills+' 个敌人',640,598,17,dim)
 btn('回到标题',425,634,199,52,()=>go('home'));btn('再来一局',656,634,199,52,()=>go('choose'),true)
}
