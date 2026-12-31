const jellyNames=['橘冻','绿冻','蓝冻','紫冻','红冻','黄冻','黑冻'],colors=['#ff9c24','#60e396','#56ccf7','#c285fd','#ff6254','#ffdd40','#040404'],
powers=['第一颗小冻','单推人','冷藏保鲜','变质反应','红温了','摇钱树'],
perks=['伤害与最大生命提高 10%','每次胜利恢复 8 点生命','护甲上限 +18，恢复加快','命中后持续腐蚀敌人','生命越低，射速越快','额外获得 25% 金币'],
modes=['灰泽满模式','故事模式','普通模式','挑战者模式'],modeDesc=['每发 2000 伤害 · 每场一次保命','温和弹幕 · 适合初次游玩','高压弹幕 · 护甲慢回','预判追击 · 极低容错'],
difficulty=[[.65,.46,.81],[.89,.73,.95],[1.46,1.55,1.22],[1.66,1.72,1.37]]
const easyHit=2000,cakeRounds=20
const baseLife=[100,100,80,60],baseArmor=[2000,30,16,8],regenDelay=[4,4,6,8],regenRate=[9,9,5,3]
function startHP(d,c){return Math.round(baseLife[d]*(c===0?1.1:1))}
function startArmor(d,c){return baseArmor[d]+(c===2?18:0)}
function soloActive(){return !!rank('单推')&&!run.soloOff}
function switchSolo(){run.soloOff=!run.soloOff;if(scene!=='battle')save()}
// 名称、基础伤害、射击间隔、数量、散布、行为、图标、说明
const guns=[
 ['不锈钢小勺',14,.35,1,0,'normal',0,'发射银色勺光，稳定连射'],
 ['把刀放回去',25,.63,1,0,'return',1,'贯穿后折返，可再次命中'],
 ['平底锅',64,1.05,1,0,'pan',2,'旋转近身横扫，打散弹幕'],
 ['小黄鸭',21,.52,1,0,'bounce',3,'碰墙弹射，命中后穿透'],
 ['高压水龙头',5,.105,1,.05,'water',4,'持续喷射，推开小怪'],
 ['果汁喷射器',12,.7,5,.19,'normal',5,'近距离扇形五连发'],
 ['冰箱制冷管',19,.52,1,0,'ice',6,'减速目标，冰锥穿透'],
 ['九块九麦克风',28,.75,1,0,'blast',7,'击中目标释放范围声波'],
 ['坏掉的闹钟',68,1.65,1,0,'blast','f6','延迟较高，大范围爆破'],
 ['独轮车弹幕',9,.64,3,.09,'text','+1','复读三条相同弹幕'],
 ['下水道井盖',36,.9,1,0,'return','◎','巨型飞盘来回贯穿'],
 ['取关按钮',22,.6,1,0,'finish','×','目标残血时三倍伤害'],
 ['头顶的鸟',18,.44,1,0,'bird','x3','追踪攻击，对灰泽满翻倍'],
 ['万楼纪念碑',10,.3,1,0,'combo','楼','连续命中同一目标叠伤'],
 ['禁言锤',53,1.25,1,0,'mute','禁','短暂阻止敌人发射子弹'],
 ['引雷天线',18,.43,1,0,'chain','coil','命中后传导至附近敌人'],
 ['摇钱树枝',12,.64,3,.27,'bounce','￥','弹射三枚硬币'],
 ['生日礼炮',14,.85,4,.18,'blast',8,'四枚奶油炮弹爆炸'],
 ['破冰锥',23,.5,1,0,'pierce','drill','沿直线贯穿全部敌人'],
 ['苔藓喷壶',10,.44,2,.13,'toxic','moss','附加持续毒伤'],
 ['蜂蜜洗发水',12,.25,1,0,'ice',4,'黏住敌人，连续减速']
]
const talents=[
 ['复仇心','伤害 +18%'],['无情复读机','20% 概率再射一轮'],['逆天发言','暴击伤害 +60%'],['纯良粉丝','护甲上限 +18'],['取消关注','移动速度 +12%'],['同社前辈','震波冷却加速 +18%'],['发财树','额外获得 20% 金币'],['已读不回','闪避留下吸引敌人的残影'],['红温预警','半血以下射速 +35%'],['你好神','每场一次致命保护，恢复 20 生命'],['早上六点了','每 6 秒有 1 秒必定暴击'],['三位物理老师','飞弹多弹射一次，反弹伤害 +15%'],['檀木33','每 33 秒魅惑 6 秒，精英易伤 40%'],['没上过化学课','每场随机获得冰、毒或火属性'],['注水日','最大生命 +25，立刻补满增加值'],['心之壁','受伤后无敌延长 220 毫秒'],['照顾小动物','击杀有 6% 概率回复 3 生命'],['我还在等她','静止时射速 +45%'],['拉黑','闪避冷却加速 +22%'],['弹幕礼仪','暴击率 +12%'],['枪口上扬','弹速 +25%，飞弹变大'],['补时长','射速 +15%'],['满勤','每次过关回复 5 生命'],['预制菜','恢复 30 生命，最大生命 +10'],['黑听','每场前 10 秒伤害 +55%'],['冰镇一下','护甲每秒恢复 +5'],['不要带节奏','每次受击减少 2 点伤害'],['单推','收起副武器，主武伤害+150%，攻速+50%'],['床底的玩偶','召唤一只自动射击的小熊'],['过激单推','伤害 +38%，生命上限 -12'],['准时下播','对残血敌人增伤 50%'],['将登太行雪满山','命中有 25% 概率减速'],['学习委员','刷新商店价格减半'],['深夜电台','主动技能范围扩大 60%'],['节日快乐','每持有 50 金币增伤 5%，至多 40%'],['虚空总督','立即获得 128 金币'],['好好吃饭','休息恢复全部生命'],['再看一眼','闪避无敌延长 200 毫秒'],['回旋镖','击杀产生一次溅射伤害'],['心软的代价','每场初始护甲额外 +25']
]
const eliteNames=['万楼之夜','猴爪的愿望','节日快乐，摇钱树们','她在种田，别打扰她','今天也要钓鱼','逆转直播间','生日快乐'],
objectives=['攻击「发送」按钮，盖到第 10000 楼','向猴爪许愿，骑独轮车打倒它','打碎四面树皮上的全部机关','击破三座稻草人祭坛','收集 75 枚鱼币，在右上售货机买可乐','答题削弱棋子，击败红剑士与蓝步兵','躲过所有蛋糕，撑到她离开'],
eggs=[
 ['自动贩卖机','不支持非现金交易方式。',12],['剩饭面条','万一还能吃呢。',15],['冰块与路由器','路由器就要冰镇的才好用！',14],['汉堡和帽子','一个小女孩被父母的一句话激怒产生的牺牲品',10],['碎纸','一封被撕碎的信件，上面有疑似想和好的文字',10],['《伊豆的舞女》','封面是《伊豆的舞女》里面居然是言情小说！',13],['黄色包装的食物','老奶奶在机场给孙子买的食物，结果不太好吃被扔掉了。',11]
]
const events=[
 ['一包纸的远行','出门两个小时，回头发现家门一直开着。','回家休息','hp',25],
 ['虚空总督','一封信落在水面，里面是一些闪闪发光的硬币。','捞起来','cash',40],
 ['九键输入法','打出一句「可爱」比想象中难。','试试手写','tal',1],
 ['床底下的秘密','好多毛绒玩偶！有一只想跟你走。','带上它','tal',28],
 ['物理补习班','黑板上画着三条奇怪的抛物线。','旁听一会','tal',11],
 ['化学课','这节课，恰好又错过了。','混合试剂','tal',13],
 ['土豆兄弟','两颗热腾腾的烤土豆。','趁热吃','hp',32],
 ['谁忘记拔线','一根天线正迸出蓝色火花。','拔下插头','gun',15],
 ['捡来的摇钱树','摇一摇，树干发出不满的哼声。','用力摇','cash',65,10],
 ['电话音','下水道里回荡着一句模糊的晚安。','听到最后','tal',33],
 ['门口的雨伞','伞布没了，骨架还能做一件护甲。','拆开看看','shield',15],
 ['椰奶冻','你注视着它，它也注视着你。','放它自由','tal',22],
 ['没人上过的课','三十三号座位上留着一瓶木质香水。','闻闻看','tal',12],
 ['失物招领','管理员问你丢的是哪一把武器。','帮忙升级','upgrade',1]
]
const nodeInfo={fight:['普通战斗','sword',ice],elite:['精英战斗','skull',red],shop:['满满便利店','store',gold],rest:['休息处','fire',mint],event:['未知事件','mystery','#dbacff'],boss:['灰泽满','crown','#ff8fbb']}
function weaponText(w){return guns[w.id][0]+'  '+(w.lv===4?'MAX':['Ⅰ','Ⅱ','Ⅲ'][w.lv-1])}
function getTalent(i,n=1){
 if(i===governor)n=layers(i,3)
 let name=talents[i][0]
 if(numericText[i]){
 let v=values(i,n),old=totals(i)
 run.bonuses??={}
 run.bonuses[i]=v.map((a,j)=>old[j]+a)
 if(i===3)run.shield+=v[0]
 if(i===14||i===23){run.max+=v[0];changeHP(v[1]??v[0])}
 if(i===29){run.max=Math.max(20,run.max-v[1]);changeHP(0)}
 if(i===35)run.money+=v[0]
 }
 run.skills[name]=rank(name)+n
 if(i===27)run.soloOff=false
}
function offerSkills(){return weighted(talents.map((_,i)=>i).filter(i=>canOffer(i)&&(!fixedOnce.includes(i)||!rank(talents[i][0]))),i=>talentGrade[i]).slice(0,3)}
function equip(id,done){
 let found=run.weapons.find(w=>w.id===id)
 if(found){if(found.lv===4){run.money+=35;done();toast('满级重复武器转化为 35 金币');return}found.lv++;done();return}
 let gun={id,lv:baseLevel[id]}
 if(run.weapons.length<3){run.weapons.push(gun);done();return}
 dialog('替换哪一把武器？','第一栏为主武器，副武器自动瞄准。',run.weapons.map((w,i)=>[weaponText(w),()=>{run.weapons[i]=gun;done()}]).concat([['取消']]))
}

// 数值天赋品阶保存在候选卡上，旧存档和特殊天赋沿用默认品阶。
const quality=['#d3e4df','#65cbff','#df9bff','#ffc24e'],grades=['普通','稀有','史诗','传说']
const baseLevel=[1,2,1,1,1,2,2,1,2,2,3,2,4,4,3,2,3,4,1,1,2]
const talentGrade=[0,2,1,0,0,1,1,2,1,3,2,2,3,2,1,2,1,1,1,1,0,0,1,0,2,0,1,3,2,2,1,1,0,2,2,3,1,1,2,1]
const governor=35
function skillGrade(i,grade){return i===governor?3:(grade??talentGrade[i])}
function gradeOf(o){
 if(o.skill!=null)return skillGrade(o.skill,o.grade)
 let w=run.weapons.find(x=>x.id===o.id)
 return w?Math.min(3,w.lv):baseLevel[o.id]-1
}
function lootTitle(o){
 let grade=gradeOf(o)
 if(o.skill!=null)return grades[grade]+' · 天赋'
 let w=run.weapons.find(w=>w.id===o.id)
 return grades[grade]+' · '+(w?'合成 '+w.lv+'→'+(grade+1):grade===3?'满级武器':'武器 '+(grade+1)+'/4')
}
function gradeGems(x,y,n){for(let j=0;j<4;j++)at(x+(j-1.5)*17,y,()=>rect(-4,-4,8,8,j<=n?quality[n]:'#395165'),Math.PI/4)}
function weighted(ids,grade){
 let weights=run.room?.kind==='elite'?[.58,.91,.71,.39]:[1,.66,.32,.115]
 return ids.map(i=>[i,Math.log(Math.max(.00001,Math.random()))/weights[grade(i)]]).sort((a,b)=>b[1]-a[1]).map(a=>a[0])
}
function rollGuns(){
 let pool=weighted(guns.map((_,i)=>i).filter(i=>!run.weapons.some(w=>w.id===i)),i=>baseLevel[i]-1)
 let up=pick(run.weapons.filter(w=>w.lv<4))
 if(up&&(run.room.kind==='shop'||Math.random()<.43))pool.unshift(up.id)
 return pool
}
