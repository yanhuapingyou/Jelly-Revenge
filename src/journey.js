// 独立于单局进度的本地成就簿。未达成的结局不揭露路线条件。
const trophyKey='jelly.homecoming.achievements.1'
let earnedBadges=read(trophyKey)||{},badgeAlerts=[],album=false,albumPage=0
const eggNames=['不找零','隔夜的面','冰镇信号','汉堡和帽子','没寄出的信','书衣之下','机场零食']
const badges=[
 ['一摊小冻','达成结局一','heart'],
 ['今日值班','达成结局二','store'],
 ['最冻幻想','达成结局三','crown'],
 ...eliteNames.map((name,i)=>[['万楼拔地起','许愿有风险','树外有树','等不到的晚安','一罐七十五','异议成立','生日快乐'][i],'通过「'+name+'」',['clock','book','tree','leaf','fish','knight','cake'][i]]),
 ...eggNames.map((name,i)=>[name,'调查「'+eggs[i][0]+'」','egg'+i]),
 ['捡破烂的天才','调查全部 7 个彩蛋','spark'],
 ['逆流而上','挑战者模式达成结局二或三','sword'],
 ['轻轻松松','以灰泽满模式开局','duck']
]
function earn(i,quiet=false){
 if(earnedBadges[i])return
 earnedBadges[i]=true
 write(trophyKey,earnedBadges)
 if(!quiet)badgeAlerts.push({i,left:2.65})
}
function recordEgg(id){
 earn(10+id)
 if(eggNames.every((_,j)=>earnedBadges[j+10]))earn(17)
}
function recordEnd(k){
 earn(k==='dead'?0:k==='guard'?1:2)
 if(run.diff===3&&k!=='dead')earn(18)
}
function knownProgress(r){
 if(!r?.path)return
 if(r.diff===0)earn(19,true)
 for(let k of r.cleared||[])if(k>=0&&k<=6)earn(3+k,true)
}
knownProgress(stored)
function trophyArt(i,x,y,s){
 let sym=badges[i][2],obj={clock:'f6',book:13,tree:'x4',knight:'x0',cake:8,duck:3}
 if(i>=10&&i<17)icon(i===14?'x8':eggs[i-10][2],x,y,s)
 else if(obj[sym]!=null)icon(obj[sym],x,y,s)
 else if(sym==='leaf')stamp('leaf',x,y,Math.round(s/9))
 else if(sym==='heart')stamp('heart',x,y,Math.round(s/10))
 else if(sym==='spark')stamp('spark',x,y,Math.round(s/7))
 else stamp(sym,x,y,Math.max(2,Math.round(s/15)))
}
function showAlbum(on){
 album=on;buttons=[];tip='';hold=false;keys={}
 if(on)albumPage=0
}
function trophyCount(){return badges.reduce((n,_,i)=>n+Number(!!earnedBadges[i]),0)}
function drawAlbum(){
 buttons=[];tip=''
 shade(.85);journalPage()
 let total=trophyCount()
 txt('小冻的成就簿',87,86,32,pen,'left')
 txt('已收集  '+total+' / '+badges.length,375,78,19,turq,'left')
 bar(374,101,191,12,total/badges.length,turq,'#d5bd92')
 txt(albumPage?'角落里的发现与挑战':'旅程与直播回忆',704,90,23,pen,'left')
 btn('返回',1094,65,110,43,()=>showAlbum(false),false,17)
 for(let j=0;j<10;j++){
 let i=albumPage*10+j,x=j<5?83:695,y=189+(j%5)*83,on=earnedBadges[i],item=badges[i]
 rect(x-6,y-32,506,68,on?'#f9ddb0':'#f3e5c1',8,on?'#bf8653':'#ddcba3',2)
 if(on){
 trophyArt(i,x+39,y,58)
 pixels(x+467,y,x+474,y+7,turq,4,2);pixels(x+474,y+7,x+488,y-10,turq,4,2)
 }else{
 rect(x+28,y-18,22,23,null,6,pencil,4);rect(x+21,y-6,36,25,pencil,4)
 rect(x+37,y+1,5,11,paper)
 }
 let title=on?item[0]:i<3?'尚未揭晓':i>=10&&i<17?'神秘彩蛋 '+(i-9):item[0]
 let desc=!on&&i>=10&&i<17?'探索房间角落，靠近后按 '+kb('use'):item[1]
 if(i===17)desc+='   '+eggNames.filter((_,j)=>earnedBadges[10+j]).length+' / 7'
 txt(title,x+88,y-11,21,on?coral:pen,'left',800,350)
 txt(desc,x+88,y+15,16,on?turq:'#856744','left',600,380)
 }
 txt('成就跨局保留在本浏览器中',86,606,17,pencil,'left')
 btn('‹  旅程与直播',704,577,207,48,()=>{albumPage=0},albumPage===0,18)
 btn('彩蛋与挑战  ›',943,577,249,48,()=>{albumPage=1},albumPage===1,18)
}
function trophyToast(){
 let q=badgeAlerts[0]
 if(!q||paused||tab||modal||album||configOpen||scene==='battle')return
 let y=scene==='map'?463:scene==='story'?90:scene==='reward'?90:scene==='true'?195:111
 alpha(Math.min(1,q.left*4),()=>{
 panel(957,y-33,290,66,'#0b2538f5',gold,6)
 trophyArt(q.i,994,y,48)
 txt('成就解锁',1031,y-12,14,gold,'left')
 txt(badges[q.i][0],1031,y+11,18,cream,'left',700,202)
 })
}
// 第一层（第 1–8 站）未解锁的物品不进入任何候选池。
function canOffer(i){return i!==12||run.floor>=8}
function nextEvent(){
 for(let j=run.events.length-1;j>=0;j--){
 let e=events[run.events[j]]
 if(e&&(e[3]!=='tal'||canOffer(e[4])))return run.events.splice(j,1)[0]
 }
 return pick(events.flatMap((e,j)=>e[3]==='tal'&&!canOffer(e[4])?[]:[j]))
}
function fixEarlyStock(){
 if(run.floor>=8)return
 let changed=false
 for(let list of [run.reward,run.room?.stock]){
 if(!list)continue
 for(let o of list)if(o.skill===12&&!o.sold){
 let id=[9,27,35].find(i=>!list.some(x=>x.skill===i)&&(!fixedOnce.includes(i)||!rank(talents[i][0])))
 o.skill=id??[0,1,2,3,4].find(i=>!list.some(x=>x.skill===i));o.grade=3
 if(o.price!=null)o.price=87
 changed=true
 }
 }
 if(run.room?.kind==='event'&&run.room.index===12){
 run.room.index=nextEvent()
 if(!run.events.includes(12))run.events.unshift(12)
 changed=true
 }
 if(changed)save()
}
// 普通战按层分段。前两站保持两波，降低伤害。后段提前刷新，补齐近战和远程的组合。
const stages=[
 {hp:1,dmg:.85,speed:1,gap:5.3,cd:1,lead:0,extra:0},
 {hp:1.12,dmg:1.05,speed:1.06,gap:4.95,cd:1.09,lead:1,extra:0},
 {hp:1.23,dmg:1.10,speed:1.11,gap:4.6,cd:1.15,lead:1,extra:1},
 {hp:1.36,dmg:1.16,speed:1.16,gap:4.3,cd:1.23,lead:2,extra:1},
 {hp:1.52,dmg:1.22,speed:1.22,gap:4,cd:1.32,lead:2,extra:1}
]
function threat(f){return stages[f<2?0:f<4?1:f<8?2:f<16?3:4]}
function waveType(n,pool){
 if(run.floor<2){
 // 教学两站每波最多一个收音机或冰箱，优先让玩家熟悉闪避。
 return n===0&&run.floor===1?pick([2,3]):pick([0,1])
 }
 if(n>=b.stage.lead)return pick(pool)
 let fast=run.floor<8?[0]:run.floor<16?[4,5]:[5,17]
 let shooters=run.floor<8?[2,3]:run.floor<16?[6,7,16]:[2,3,6,7]
 return pick(n?fast:shooters)
}
function roomCounts(){
 let a={fight:0,elite:0,rest:0,shop:0,event:0}
 run.trail.forEach((col,k)=>{let type=run.path[k]?.[col];if(type in a)a[type]++})
 return a
}
let historyPage=null
function livePage(){return Math.min(2,Math.floor(run.floor/8))}
function turnLeaf(p){
 historyPage=clamp(p,0,livePage());buttons=[];tip=''
 sfx(255,.08,'triangle',465)
}
function faceBoss(){
 if(scene!=='map'||run.floor!==24||run.room||historyPage!=null&&historyPage!==2)return
 run.room={kind:'boss',col:1};save();enterRoom()
}
