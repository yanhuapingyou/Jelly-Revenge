// 每张卡独立取整，时间单位为毫秒，冷却加速按百分比计算。
const statBase={0:[18],1:[20],2:[60],3:[18],4:[12],5:[18],6:[20],8:[35],14:[25],15:[220],16:[6],17:[45],18:[22],19:[12],20:[25,2],21:[15],22:[5],23:[10,30],24:[55],25:[5],26:[2],29:[38,12],35:[85],37:[200],39:[25]}
function values(i,n){return statBase[i].map(v=>Math.round(v*n))}
function totals(i){return run.bonuses?.[i]||values(i,rank(talents[i][0]))}
function stat(i,j=0){return totals(i)[j]}
function integerSave(){
 if(run.integerCards)return
 for(let k of ['hp','max','money','shield'])run[k]=Math.round(run[k])
 run.hp=Math.min(run.hp,run.max)
 run.integerCards=true
 save()
}
const numericText={
 0:v=>'伤害 +'+v+'%',
 1:v=>Math.min(100,v)+'% 概率再射一轮',
 2:v=>'暴击伤害 +'+v+'%',
 3:v=>'护甲上限 +'+v,
 4:v=>'移动速度 +'+v+'%',
 5:v=>'震波冷却加速 +'+v+'%',
 6:v=>'金币收益 +'+v+'%',
 8:v=>'半血以下射速 +'+v+'%',
 14:v=>'生命上限 +'+v+'，恢复 '+v+' 生命',
 15:v=>'受击无敌延长 '+v+' 毫秒',
 16:v=>'击杀小怪有 '+Math.min(100,v)+'% 概率回 3 生命',
 17:v=>'静止时射速 +'+v+'%',
 18:v=>'闪避冷却加速 +'+v+'%',
 19:v=>'暴击率 +'+v+'%',
 20:(v,w)=>'弹速 +'+v+'%，弹丸半径 +'+w,
 21:v=>'射速 +'+v+'%',
 22:v=>'战斗胜利恢复 '+v+' 生命',
 23:(v,w)=>'生命上限 +'+v+'，恢复 '+w+' 生命',
 24:v=>'前 10 秒伤害 +'+v+'%',
 25:v=>'每秒额外恢复 '+v+' 护甲',
 26:v=>'每次受击减伤 '+v+' 点',
 29:(v,w)=>'伤害 +'+v+'%，生命上限 −'+w,
 35:v=>'立即获得 '+v+' 金币',
 37:v=>'闪避无敌延长 '+v+' 毫秒',
 39:v=>'入场临时护甲 +'+v
}
const fixedOnce=[7,9,10,12,13,27,30,31,32,33,34,36,38]
function layers(i,grade){if(i===governor)return 1.5;return numericText[i]?(grade===3?1.5:grade===1?1.25:1):1}
function talentText(i,n){
 return numericText[i]?numericText[i](...totals(i)):talents[i][1]
}
function cardText(q){
 let i=q.skill
 return numericText[i]?numericText[i](...values(i,layers(i,q.grade))):talents[i][1]
}
function grantTalent(i,grade){
 if(i===governor)grade=3
 const n=layers(i,grade),name=talents[i][0]
 run.skillColors??={}
 run.skillColors[name]=Math.max(run.skillColors[name]??(rank(name)?talentGrade[i]:0),grade??talentGrade[i])
 getTalent(i,n)
}
function canRollGold(i){return run.diff!==3||i!==39}
function checkPendingTalents(){
 let changed=false
 const key=talents[governor][0]
 if(run.skills[key]&&run.skillColors?.[key]!==3){
 run.skillColors??={};run.skillColors[key]=3;changed=true
 }
 for(let o of [...(run.reward||[]),...(run.room?.stock||[])]){
 if(o.skill===governor&&o.grade!==3){
 o.grade=3
 if(o.sold){o.tier=3;o.paidLabel=lootTitle(o)}
 else if(o.price!=null)o.price=87
 changed=true
 }
 if(o.sold||o.grade!==3||canRollGold(o.skill))continue
 o.grade=1
 if(o.price!=null)o.price=45
 changed=true
 }
 if(changed)save()
}
function goldChance(){return run.room?.kind==='elite'?.22:.06}
function skillOffers(count){
 let pool=talents.map((_,i)=>i).filter(i=>canOffer(i)&&(!fixedOnce.includes(i)||!rank(talents[i][0]))),out=[]
 while(out.length<count){
 let gold=Math.random()<goldChance(),i,grade
 if(gold){
 let fixed=pool.filter(k=>talentGrade[k]===3&&!numericText[k])
 i=pick(fixed.length&&Math.random()<.5?fixed:pool.filter(k=>numericText[k]&&canRollGold(k)))
 grade=3
 }else{
 i=weighted(pool.filter(k=>talentGrade[k]!==3),k=>talentGrade[k])[0]
 grade=numericText[i]?(Math.random()<.35?1:0):talentGrade[i]
 }
 out.push({skill:i,grade});pool=pool.filter(k=>k!==i)
 }
 return out
}
function weaponOffers(count){
 let pool=weighted(guns.map((_,i)=>i).filter(id=>!run.weapons.some(w=>w.id===id)),i=>baseLevel[i]-1)
 let rare=pool.filter(i=>baseLevel[i]===4),ordinary=pool.filter(i=>baseLevel[i]!==4)
 let up=pick(run.weapons.filter(w=>w.lv<4)),offerUp=up&&Math.random()<.43
 let out=[]
 for(let j=0;j<count;j++){
 let gold=Math.random()<goldChance()
 if(gold&&rare.length)out.push({id:rare.shift()})
 else if(up&&(offerUp||gold&&up.lv===3)){out.push({id:up.id});up=null}
 else out.push({id:ordinary.shift()})
 }
 return out
}
function pickRewards(){
 return [...skillOffers(3),...weaponOffers(run.room.kind==='elite'?3:2)]
}
function rewardLines(str,x,y,width){
 c.font='500 16px '+font
 if(c.measureText(str).width<=width){txt(str,x,y,16,dim,'center',500,width);return}
 let j=str.indexOf('，')+1
 if(j<3||c.measureText(str.slice(0,j)).width>width||c.measureText(str.slice(j)).width>width){
 j=Math.ceil(str.length/2)
 while(j<str.length-1&&/[%，。\d.]/.test(str[j]))j++
 }
 txt(str.slice(0,j),x,y-11,16,dim,'center',500,width)
 txt(str.slice(j),x,y+11,16,dim,'center',500,width)
}
function reward(){
 art('arena');shade(.78);dust(24)
 let a=run.reward,n=a.length,w=Math.min(281,Math.floor((1216-(n-1)*15)/n))
 banner('直播结束',n+' 选 1     ·     金币 +'+run.earned+'      /      生命 '+run.hp+' / '+run.max)
 a.forEach((q,i)=>{
 let gun=q.id!=null?guns[q.id]:null,name=gun?gun[0]:talents[q.skill][0],note=gun?gun[7]:cardText(q)
 let x=640+(i-n/2)*(w+15)+7.5,cx=x+w/2
 let fn=()=>{if(gun)equip(q.id,nextRoom);else{grantTalent(q.skill,q.grade);nextRoom()}}
 let over=area(x,190,w,365,fn),y=over?180:190,grade=gradeOf(q),col=quality[grade]
 panel(x,y,w,365,over?'#204557':grade===3?'#332c29':'#102e40',over?cream:col)
 txt(lootTitle(q),cx,y+37,17,col,'center',700,w-14);gradeGems(cx,y+69,grade)
 glow(cx,y+134,80,col+'40')
 if(gun)icon(gun[6],cx,y+138,105)
 else talentBadge(q.skill,grade,cx,y+138,108)
 txt(name,cx,y+210,21,col,'center',800,w-16)
 rewardLines(note,cx,y+259,w-16)
 line(x+19,y+301,x+w-19,y+301,col+'55',1)
 txt(over?'拿走  ›':'选 择',cx,y+332,17,col)
 })
 btn('查看装备',358,604,246,51,()=>tab=true)
 btn('跳过 · 获得 20 金币',634,604,289,51,()=>{run.money+=20;nextRoom()})
}
