// 猴爪在确认前只展示愿望。保存愿望编号，重进房间时从基础数值重新计算。
const pawWishes=[
 ['我许愿猴爪的血条能少一点','猴爪生命占比降低','血条只剩约 63%，但生命上限 +80%，当前生命 +13%。',z=>{z.max*=1.8;z.hp*=1.13}],
 ['我许愿护甲能再硬一点','每点护甲抵挡双倍伤害','护甲能抵挡双倍伤害，但本场不再自动恢复。',()=>{b.def=2;b.noHeal=true}],
 ['我许愿独轮车能跑快一点','移动速度 +55%','独轮车提速 55%，但松开方向键也会滑出去。',()=>{b.skate=true}],
 ['我许愿弹幕可以慢一点','敌方弹幕速度 −30%','敌方弹幕飞慢了 30%，数量却翻了一倍。',()=>{b.doubleBarrage=true}],
 ['我许愿一次能发更多弹幕','每轮复读 8 条','每轮从 5 条变成 8 条，间隔也从 2 秒变成 2.6 秒。',()=>{b.extraPosts=true}]
]
function openWishes(z){
 let ids=run.room.wishes
 keys={};hold=false
 if(Array.isArray(ids)&&ids.length>=3&&new Set(ids).size===ids.length&&ids.every(i=>Number.isInteger(i)&&pawWishes[i])){
  for(let i of ids)pawWishes[i][3](z)
  b.wishing='receipt'
 }else{b.wishing='pick';b.chosen=new Set()}
}
function confirmWishes(){
 if(b.wishing!=='pick'||b.chosen.size<3)return
 run.room.wishes=[...b.chosen].sort()
 openWishes(b.enemies.find(a=>a.k===15));save()
 sfx(540,.5,'triangle',97)
}
function wishPanel(){
 buttons=[];tip='';shade(.69)
 let pickMode=b.wishing==='pick',ids=pickMode?pawWishes.map((_,i)=>i):run.room.wishes
 let count=pickMode?b.chosen.size:ids.length,h=249+ids.length*73,y=Math.round((720-h)/2)
 panel(240,y,800,h,'#102635',gold)
 rect(249,y+9,782,h-18,null,6,'#365569',1)
 icon('f15',320,y+66,80)
 txt(pickMode?'猴爪的愿望':'如你所愿。',386,y+48,31,gold,'left')
 txt(pickMode?'请选择三项以上的“增益”，再次点击可取消。':'猴爪攥紧了。以下效果将在本场战斗中生效。',386,y+89,18,cream,'left')
 for(let j=0;j<5;j++)rect(869+j*24,y+50,16,24,j<count?gold:'#304655',4,j<count?cream:'#507486',2)
 txt('已选 '+count+' / 5',925,y+92,16,count>=3?mint:dim)
 ids.forEach((i,j)=>{
  let yy=y+125+j*73,[title,gain,cost]=pawWishes[i],on=!pickMode||b.chosen.has(i)
  let over=pickMode&&area(278,yy,724,62,()=>{if(on)b.chosen.delete(i);else b.chosen.add(i)})
  rect(278,yy,724,62,on?'#154342':over?'#234357':'#142f40',6,on?mint:over?cream:'#365569',2)
  if(pickMode){
   rect(300,yy+18,26,26,on?mint:'#0b1b2c',4,on?mint:dim)
   if(on){line(306,yy+31,311,yy+36,ink,4);line(311,yy+36,320,yy+25,ink,4)}
   txt(title,347,yy+31,21,on?white:cream,'left',700,378)
   txt(gain,975,yy+31,17,on?mint:dim,'right',600,248)
  }else{
   txt('0'+(i+1),318,yy+31,19,gold)
   txt(cost,357,yy+31,19,cream,'left',600,625)
  }
 })
 btn(pickMode?(count>=3?'确认许愿  ·  '+count+' 项':'确认许愿  ·  还差 '+(3-count)+' 项'):'骑上独轮车    ›',498,y+h-89,284,56,pickMode?(count>=3?confirmWishes:null):()=>{b.wishing=null;keys={};hold=false},true)
}

// 直播与养冻梗。每条附判定依据，答错或超时也能看到原梗。
const courtCases=[
 ['灰泽满养的第一颗果冻是绿冻。',false,'第一颗是橘冻。'],
 ['灰泽满用刀戳了第一颗橘冻。',true,'橘冻挨的是刀。'],
 ['橘冻的碎块最后被倒进了垃圾桶。',false,'碎块被冲进了下水道。'],
 ['在养冻小游戏里，生产果冻的是冰箱。',true,'新果冻从冰箱里来。'],
 ['灰泽满的粉丝形象是绿色的果冻。',true,'粉丝的形象是绿冻。'],
 ['说好晚上开播的那次，灰泽满一觉睡到了早上六点。',true,'她醒来时已经是早上六点。'],
 ['等开播的粉丝在评论区盖到了十万楼。',false,'那次盖的是万楼。'],
 ['迟到道歉回的讲台上写着「下次一定」。',false,'讲台上写着「对不起」。'],
 ['迟到道歉回，讲台上有两支麦克风。',true,'一左一右，各有一支麦克风。'],
 ['520 那天，灰泽满祝她的「摇钱树们」节日快乐。',true,'原话是「节日快乐灰泽满的摇钱树们」。'],
 ['读完《猴爪》后，灰泽满和弹幕吵了起来。',true,'读完《猴爪》，直播间就吵起来了。'],
 ['弹幕里「开独轮车」是指同一句话只发一次。',false,'同一句弹幕反复发，才是开独轮车。'],
 ['灰泽满打生日祝福电话的对象是 NOR1 前辈。',true,'「NOR1 前辈生日快乐！」'],
 ['灰泽满的路由器旁放的是暖宝宝。',false,'路由器就要冰镇的才好用！'],
 ['那本封面写着《伊豆的舞女》的书，里面是言情小说。',true,'封面和里面的内容对不上。'],
 ['机场那份不好吃的食物，是孙子买给奶奶的。',false,'是老奶奶买给孙子的。'],
 ['灰泽满玩逆转时，坚持要从故事开头重新开始。',false,'她说从中间开始就行。'],
 ['灰泽满玩《静谧田园》时，直播打到了大结局。',false,'那次连结局的影子都没见到。']
]
const answerTime=6,verdictTime=4,padRadius=61
function nextCase(){
 if(!b.deck?.length){
  b.deck=mixList(courtCases)
  if(b.deck.at(-1)===b.lastCase)b.deck.unshift(b.deck.pop())
 }
 let entry=b.lastCase=b.deck.pop(),yesLeft=Math.random()<.5
 // 两边的空地远离中央栅栏及两侧木箱。
 let pads=[-1,1].map(side=>({x:640+side*int(124,221),y:int(348,513),value:side<0?yesLeft:!yesLeft}))
 b.verdict=null;b.caseNumber++;b.trial={entry,pads,left:answerTime}
 sfx(210,.13,'square',460)
}
function padNearPlayer(){return b.trial?.pads.find(p=>dist(p,b.p)<=padRadius)}
function ruleCase(answer){
 if(!b.trial||b.won)return
 let [,truth,fact]=b.trial.entry,correct=answer===truth
 b.trial=null
 b.verdict={correct,missed:answer==null,fact,truth,left:verdictTime}
 if(correct){
  b.bullets=[];b.warn=[]
  for(let a of b.enemies){
   a.charge=a.dash=0;ring(a.x,a.y,82,mint)
   // 按生命上限反击，弱装备也能通过连续答对推进战斗。
   damage(a,.05*a.max,true)
  }
  sfx(410,.32,'triangle',1050)
 }else{
  for(let a of b.enemies){a.cd=Math.min(a.cd,.55);ring(a.x,a.y,82,red)}
  sfx(240,.35,'sawtooth',65,.06)
 }
}
function courtStep(dt){
 if(b.trial){if((b.trial.left-=dt)<=0)ruleCase(null)}
 else if(b.verdict){if((b.verdict.left-=dt)<=0)nextCase()}
 else if((b.hearing-=dt)<=0)nextCase()
}
function courtPads(){
 for(let p of b.trial.pads){
  let {x,y,value}=p,near=dist(p,b.p)<=padRadius,col=value?mint:red
  let dy=near?5:Math.round(Math.sin(t*5)*2)
  glow(x,y,79,col+'55')
  rect(x-43,y-33,86,79,ink,8,near?white:dark,4)
  rect(x-41,y-37+dy,82,73,value?'#166256':'#902d46',8,col,4)
  rect(x-36,y-32+dy,72,62,value?'#229878':'#cb4550',6)
  rect(x-30,y-30+dy,60,4,col)
  if(value){line(x-18,y+dy,x-6,y+13+dy,white,8);line(x-6,y+13+dy,x+18,y-14+dy,white,8)}
  else for(let s of [-1,1])line(x+s*15,y-14+dy,x-s*15,y+14+dy,white,8)
 }
}
function courtOverlay(){
 let v=b.verdict,h=b.trial
 if(!h&&!v)return
 let col=h?(h.left<=2?red:gold):v.correct?mint:red
 rect(226,86,828,83,'#111b2cf7',6,col,2)
 rect(241,98,95,54,'#28384a',5)
 txt('第 '+b.caseNumber+' 题',289,125,18,col)
 if(h){
  let near=padNearPlayer()
  txt(h.entry[0],645,109,22,cream,'center',700,586)
  txt(near?'按 '+kb('use')+' 提交  '+(near.value?'√  正确':'×  错误'):'移动到 √ 或 × 按钮旁，按 '+kb('use')+' 提交判断',645,142,17,near?gold:ice,'center',700,580)
  if(near){
   let y=near.y+67
   rect(near.x-66,y-17,132,34,dark,5,near.value?mint:red)
   txt(kb('use')+'  选 '+(near.value?'√':'×'),near.x,y,18,white,'center',700,120)
  }
 }else{
  txt((v.correct?'答对了':v.missed?'超时':'答错了')+'    ·    正解 '+(v.truth?'√':'×')+'    '+v.fact,645,109,20,cream,'center',700,596)
  txt(v.correct?'反击成功   ·   棋子掉血、移速和攻速降低，受到的伤害 +50%':'棋子狂暴   ·   移动和攻击加快，造成的伤害 +25%',645,141,17,col)
 }
 txt((Math.ceil((h||v).left*10)/10).toFixed(1)+' 秒',998,125,21,col)
 bar(230,159,820,8,h?h.left/answerTime:v.left/verdictTime,col)
}
