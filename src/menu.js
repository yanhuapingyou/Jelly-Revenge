let stored=read(slot)
function home(){
 art('cover');dust(35)
 let g=c.createLinearGradient(0,0,810,0);g.addColorStop(0,'#00131d90');g.addColorStop(1,'transparent');rect(0,0,W,H,g)
 titleLogo();let has=stored?.path,yy=has?367:392
 if(has){btn('继续旅程   ·   第 '+(stored.floor+1)+' 站',143,yy,316,58,()=>{run=structuredClone(stored);resumeRun()},true);yy+=76}
 btn('开始复仇    ›',143,yy,316,62,()=>go('choose'),!has,25)
 btn('操作说明',143,yy+80,151,48,()=>go('help'),false,18)
 btn('游戏设置',308,yy+80,151,48,()=>go('settings'),false,18)
 btn('成就簿    '+trophyCount()+' / 20',143,yy+144,316,48,()=>showAlbum(true),false,18)
 txt('灰泽满同人游戏    /    PIXEL  3.1',36,690,15,'#b8d8d8','left',500)
}
function help(){
 art('arena');shade();panel(200,58,880,606);txt('下水道生存指南',640,119,33,gold)
 ;[[moveKeys(),'移动。松开鼠标会自动攻击最近的目标。'],['按住 '+kb('aim'),'手动瞄准主武器。副武器始终自动攻击。'],[kbBoth('pulse'),'果冻震波，清除周围弹幕并造成范围伤害。'],[kb('dash'),'沿移动方向闪避，短暂无敌。'],[kb('use'),'靠近物品互动。清场后可以留下探索。'],[kb('bag')+' / Esc','查看装备、交换主武器，或暂停。'],['护甲','优先抵挡伤害。脱战回复时间取决于难度。'],['地形','墙挡子弹，栅栏可穿射，木箱可打碎。'],['成长','同名武器升一阶，金色传说到手即满级。']].forEach(([v,s],i)=>{txt(v,265,179+i*45,20,mint,'left',700,168);txt(s,448,179+i*45,19,white,'left',500)})
 btn('知道了',535,584,210,50,()=>go('home'),true)
}
function settings(){
 art('arena');shade();panel(325,78,630,547);txt('游戏设置',640,131,34,cream)
 txt('音效音量',456,205,20,dim)
 btn('−',590,181,54,47,()=>volume(-.1));txt(Math.round(vol*100)+'%',711,205,22,white)
 btn('+',775,181,54,47,()=>volume(.1))
 txt('背景音乐',456,276,20,dim)
 btn('−',590,252,54,47,()=>musicChange(musicLevel-.1))
 txt(musicLevel?Math.round(musicLevel*100)+'%':'关闭',711,276,22,white)
 btn('+',775,252,54,47,()=>musicChange(musicLevel+.1))
 btn('切换全屏',412,338,455,50,full)
 btn('按键设置',412,406,455,50,()=>configure(true),false,20)
 btn('返回',521,480,238,54,()=>go('home'),true)
}
function volume(d){vol=clamp(Math.round((vol+d)*10)/10,0,1);write('hz.volume',vol)}
function full(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('浏览器不允许全屏，请按 F11'))}
function selectMode(i){
 if(i!==0){diff=i;return}
 dialog('灰泽满模式','此难度极低，即使是灰泽满本人，|通关这个难度也非常简单。|即使如此你也要选择吗？',[['就选这个',()=>{diff=0}],['再想想']])
}
function choose(){
 art('arena');shade(.72);dust(20)
 txt('谁来接过橘冻的小勺？',640,80,38,cream)
 txt('选择一颗小冻',640,134,20,mint)
 for(let i=0;i<6;i++){
 let x=55+i*198,on=area(x,176,180,210,()=>sel=i),y=176-(sel===i||on?8:0)
 panel(x,y,180,210,sel===i?'#264450':'#132f3e',sel===i?gold:on?mint:'#335567')
 glow(x+90,y+86,83,colors[i]+'50');blob(x+90,y+85,1.78,i,sel===i?'happy':'',on?.05*Math.sin(t*10):0)
 txt(jellyNames[i],x+90,y+146,25,colors[i]);txt(powers[i],x+90,y+180,16,cream)
 }
 txt(perks[sel],640,417,23,cream)
 for(let i=0;i<4;i++)btn(modes[i],155+i*245,470,232,56,()=>selectMode(i),diff===i?mint:false,20)
 txt(modeDesc[diff]+'    /    生命 '+startHP(diff,sel)+'     护甲 '+startArmor(diff,sel)+'     '+regenDelay[diff]+' 秒后回甲',640,564,19,dim)
 btn('返回',57,614,148,55,()=>go('home'))
 btn('拿起小勺    ›',485,606,310,66,()=>stored?dialog('开始新的旅程？','将覆盖本浏览器里的上一局进度。',[['开始',newRun],['取消']]):newRun(),true,25)
}
function generate(){
 const path=[],pathElite=[3,7,10,12,15,18,20,21,23],route=[]
 let col=1
 for(let i=1;i<=24;i++){
 let a=mixList(['fight',pick(['shop','event','fight','rest']),pick(['event','fight','fight'])])
 col=clamp(col+int(-1,1),0,2);route.push(col)
 if(pathElite.includes(i))a[col]='elite'
 if([5,11,19].includes(i))a[col]='shop'
 if([8,16,22,24].includes(i))a[col]='rest'
 if(i<=2)a=['fight','fight',i===1?'fight':'event']
 if([4,6,9,13,17].includes(i))a=['fight','fight','fight']
 if(i===24)a=mixList(['shop','rest','rest'])
 path.push(a)
 }
 return path
}
function newRun(){
 let max=startHP(diff,sel)
 run={integerCards:true,catalog:25,color:sel,diff,max,hp:max,shield:startArmor(diff,sel),money:15,weapons:[{id:0,lv:1}],skills:{},floor:0,col:1,trail:[],path:generate(),queue:[...mixList([3,6,2]),...mixList([1,4,5]),0,...mixList([0,1,2,3,4,5,6]).slice(0,2)],cleared:[],hate:0,black:false,cup:false,eggList:mixList([0,1,2,3,4,5,6]).slice(0,2),events:mixList(events.map((_,i)=>i)),room:null,kills:0,time:0}
 if(diff===0)earn(19)
 save();intro()
}
// 2.5 移除旧武器 11 和旧事件 13。只在载入先前版本时换算一次。
function updateCatalog(){
 if(run.catalog>=25)return
 const offers=run.room?.stock||run.reward||[]
 const list=[...run.weapons,...offers].filter(w=>w.id!=null)
 const retired=list.filter(w=>w.id===11)
 for(let w of list)if(w.id>11)w.id--
 const taken=new Set(list.filter(w=>!retired.includes(w)).map(w=>w.id))
 const rare=baseLevel.flatMap((lv,id)=>lv===4?[id]:[])
 for(let w of retired){
 let id=rare.find(k=>!taken.has(k))??rare.find(k=>!run.weapons.some(o=>o.id===k))
 if(id==null){
 id=baseLevel.findIndex((lv,k)=>lv===3&&!taken.has(k))
 if(w.price!=null&&!w.sold)w.price=62
 }
 // 已售出的卡片与已装备的替代品应指向同一件物品。
 if(w.sold&&retired.some(q=>run.weapons.includes(q)))id=retired.find(q=>run.weapons.includes(q)).id
 w.id=id;taken.add(id)
 }
 run.events=run.events.filter(i=>i!==13).map(i=>i>13?i-1:i)
 if(run.room?.kind==='event'&&run.room.index>=13){
 run.room.index=13;run.events=run.events.filter(i=>i!==13)
 }
 run.catalog=25;save()
}
function resumeRun(){
 updateCatalog()
 checkPendingTalents();integerSave();fixEarlyStock();knownProgress(run)
 // 补足旧版的初始护甲，保留角色与已获得的加成。
 if(run.diff===0&&run.shield<baseArmor[0]){run.shield+=baseArmor[0]-30;save()}
 if(run.pendingCup){go('cup');return}
 if(run.ending){finishBoss();return}
 if(run.reward){go('reward');return}
 if(run.room){enterRoom(true);return}
 go('map')
}
function reachable(i,j){return i===run.floor&&(i%8===0||Math.abs(j-run.col)<=1)}
function visit(j){
 if(run.floor>=24||!reachable(run.floor,j))return
 let kind=run.path[run.floor][j]
 run.room={kind,col:j,seed:int(1,2147483646)}
 if(kind==='event')run.room.index=nextEvent()
 if(kind==='shop')Object.assign(run.room,{roll:0,milk:false,stock:stock()})
 if(kind==='elite')run.room.id=run.queue[run.cleared.length]
 if(kind==='fight'&&run.eggList.length&&run.floor>0&&(run.floor>=18||Math.random()<.48))run.room.egg=run.eggList.pop()
 save();enterRoom()
}
function enterRoom(reload=false){
 let r=run.room
 if(['rest','shop','event'].includes(r.kind)){go(r.kind);return}
 if(!reload&&r.id===6)birthday()
 else if(!reload&&r.kind==='boss')bossIntro()
 else startBattle()
}
function nextRoom(){
 run.col=run.room.col;run.trail.push(run.col);run.floor++;run.room=null;run.reward=null;b=null
 if(!run.cup&&run.hate>=7&&new Set(run.cleared).size>=7){run.pendingCup=true;go('cup')}else go('map')
 save()
}
function bag(){
 shade(.82);buttons=[];tip='';panel(110,46,1060,628)
 txt('随身物品',166,102,32,cream,'left');status(475,74);btn('返回  '+kb('bag'),958,79,151,45,()=>tab=false,false,17)
 run.weapons.forEach((w,i)=>{
 let x=162+325*i;panel(x,166,304,137,'#193947',quality[w.lv-1]);txt(grades[w.lv-1],x+48,279,15,quality[w.lv-1]);icon(guns[w.id][6],x+49,221,72)
 txt(weaponText(w),x+94,203,20,quality[w.lv-1],'left',700,202)
 txt(guns[w.id][7],x+94,239,15,cream,'left',500,199)
 if(i)btn(soloActive()?'已收起 · 换主武':'切为主武器',x+93,262,132,29,()=>{[run.weapons[0],run.weapons[i]]=[w,run.weapons[0]];if(scene!=='battle')save()},false,15)
 else txt(soloActive()?'单推 · 主武器':'主武器',x+96,278,15,mint,'left')
 })
 txt('天赋   /   '+powers[run.color]+'     '+perks[run.color],167,352,20,mint,'left');if(run.black)txt('黑冻   ·   伤害 +55%   /   黑潮强化',1090,352,17,'#edf1f3','right')
 Object.entries(run.skills).forEach(([k,n],i)=>{let x=168+i%5*193,y=405+Math.floor(i/5)*40
 let id=talents.findIndex(a=>a[0]===k),grade=skillGrade(id,run.skillColors?.[k])
 talentBadge(id,grade,x+14,y,30)
 txt(numericText[id]?k:k+' ×'+n,x+36,y,16,quality[grade],'left',600,149)
 area(x,y-16,182,30,null,(numericText[id]?'累计效果':grades[grade])+'  ·  '+talentText(id,n))})
 if(rank('单推')){
 txt(soloActive()?'单推中   /   主武伤害 +150%    攻速 +50%    副武器保留在背包':'单推已关闭   /   所有武器正常攻击',166,632,17,soloActive()?gold:dim,'left')
 btn(soloActive()?'恢复齐射':'开启单推',909,609,196,43,switchSolo,!soloActive(),17)
 }else txt('移到天赋上查看说明',640,636,16,dim)
}
