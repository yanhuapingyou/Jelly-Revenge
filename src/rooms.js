function stock(){
 let list=offerSkills().slice(0,2).map(skill=>({skill,grade:skill===governor?3:numericText[skill]?(canRollGold(skill)&&Math.random()<.06?3:Math.random()<.35?1:0):talentGrade[skill]}))
 let ids=rollGuns()
 return [{id:ids[0]},{id:ids[1]},...list].map(o=>({...o,price:[29,45,62,87][gradeOf(o)]}))
}
function buy(o){
 if(run.money<o.price){toast('「摇钱树怎么没钱了？」');return}
 let desc=lootTitle(o),grade=gradeOf(o);let done=()=>{o.paidLabel=desc;o.tier=grade;o.sold=true;run.money-=o.price;save();sfx(800,.24);toast(o.id===1?'「……」':'「谢谢惠顾！」')}
 if(o.id!=null)equip(o.id,done);else{grantTalent(o.skill,o.grade);done()}
}
function milk(){
 if(run.black||run.room.milk)return
 let gain=Math.round(run.max*.1)
 run.room.milk=true;run.room.served=t;run.room.milkGain=gain;run.max+=gain;changeHP(gain);run.hate=Math.max(0,run.hate-1)
 save();toast('我感觉没那么恨她了。。',3.2);sfx(390,.48,'sine',1100)
}
function shop(){
 kitchen();shade(.49);let r=run.room
 panel(38,28,1204,665,'#2a2020de','#deac76')
 txt('满满便利店',86,86,36,cream,'left')
 status(834,63)
 rect(83,163,388,76,'#fff0d5',19)
 poly([[242,236],[260,261],[278,230]],'#fff0d5')
 txt(run.black?'「……这位客人？」':r.milk?'「要记得照顾好自己哦。」':'「'+jellyNames[run.color]+'，你怎么弄成这样了？」',277,201,20,'#573922')
 girl(0,271,642+3*Math.sin(t*2),387)
 if(r.milk){if(t-r.served>=0&&t-r.served<1.1){let a=(t-r.served)/1.1;icon(9,271+123*a,400+110*a-44*Math.sin(a*Math.PI),67-31*a)}blob(394,532,1.24,run.color,'love');txt('♥',398,487+Math.sin(t*5)*5,27,'#ff8c93')}
 rect(61,551,419,113,'#9c5a38',13,'#f7bd7a');rect(55,541,432,17,'#fac38d',7)
 icon(9,108,589,69);txt('草莓牛奶',160,581,23,cream,'left');txt(r.milk?(r.milkGain?'生命上限 +'+r.milkGain:'已饮用'):'生命上限 +10%',160,617,16,'#ffdec5','left')
 btn(run.black?'拒绝':r.milk?'喝完了':'免费',339,580,112,48,run.black||r.milk?null:milk,true,20,r.milk||run.black?'':'生命上限和当前生命各增加 '+Math.round(run.max*.1)+' 点')
 r.stock.forEach((o,i)=>{
 let x=516+345*(i%2),y=168+173*Math.floor(i/2),g=o.id!=null?guns[o.id]:null,h=g?[g[0],g[7]]:[talents[o.skill][0],cardText(o)]
 let tint=quality[o.tier??gradeOf(o)];panel(x,y,324,151,'#372e34',tint)
 if(g)icon(g[6],x+49,y+50,64);else talentBadge(o.skill,gradeOf(o),x+47,y+50,68)
 txt(h[0],x+91,y+33,21,tint,'left');txt(h[1],x+91,y+66,15,'#f3d7bd','left',500,221)
 txt((g&&o.paidLabel)||lootTitle(o),x+15,y+113,15,tint,'left',700,143)
 btn(o.sold?'已售出':o.price+' 金币',x+164,y+91,134,42,o.sold?null:()=>buy(o),true,17)
 })
 let price=Math.ceil((10+5*r.roll)/(rank('学习委员')?2:1))
 btn('刷新 · '+price,518,536,181,51,()=>{if(run.money<price)return toast('金币不足');run.money-=price;r.roll++;r.stock=stock();save()})
 btn('医疗包 · 30',716,536,216,51,()=>{if(run.money<30||run.hp===run.max)return toast('金币不足或生命已满');run.money-=30;changeHP(amount(.3));save();toast('恢复 30% 生命')},false,20,'恢复 30% 最大生命')
 btn('离开商店  ›',949,536,231,51,nextRoom,true)
 txt('同名武器合成升一阶    /    金色传说到手即满级',850,638,17,'#efd7bd')
}
function rest(){
 art('arena');shade(.52);glow(640,302,380,'#ffb04b88')
 banner('临时落脚点','水管深处传来冰箱的嗡鸣。')
 blob(640,315,3.3,run.black?6:run.color,'happy')
 txt('生命 '+run.hp+' / '+run.max+'     护甲上限 '+run.shield,640,437,21,cream)
 btn(rank('好好吃饭')?'补满生命':'睡一会 · 恢复 45%',222,521,271,63,()=>{changeHP(rank('好好吃饭')?run.max:amount(.45));nextRoom()},true)
 btn('升级主武器',508,521,259,63,run.weapons[0].lv<4?()=>{run.weapons[0].lv++;nextRoom()}:null)
 btn('加固 · 护甲上限 +10',782,521,282,63,()=>{run.shield+=10;nextRoom()})
}
function encounter(){
 art('arena');shade();dust();let e=events[run.room.index]
 panel(225,104,830,507);if(!['tal','gun','upgrade'].includes(e[3]))txt('？',640,205,84,gold)
 txt(e[0],640,294,35,cream);txt(e[1],640,363,21,dim)
 let [,,,k,v,cost]=e
 let result={hp:'恢复 '+v+' 生命',tal:grades[talentGrade[v]]+'天赋 · '+talents[v]?.[0],gun:grades[baseLevel[v]-1]+'武器 · '+guns[v]?.[0],cash:'获得 '+v+' 金币',shield:'护甲上限 +'+v,upgrade:'主武器升级'}[k]
 let note='',col=mint
 if(k==='tal'){
 let grade=numericText[v]?0:talentGrade[v]
 col=quality[grade];result=grades[grade]+'天赋 · '+talents[v][0]
 note=cardText({skill:v,grade});talentBadge(v,grade,640,208,113)
 }else if(k==='gun'||k==='upgrade'){
 let id=k==='gun'?v:run.weapons[0].id,w=run.weapons.find(a=>a.id===id)
 col=quality[k==='gun'?gradeOf({id}):Math.min(3,w.lv)]
 icon(guns[id][6],640,209,115)
 if(w)result=w.lv===4?'已满级 · 转为 '+(k==='gun'?35:40)+' 金币':guns[id][0]+'   '+w.lv+' 阶 → '+(w.lv+1)+' 阶'
 note=guns[id][7]
 }else if(k==='hp')note='生命 '+run.hp+' → '+Math.min(run.max,run.hp+v)+' / '+run.max
 else if(k==='cash')note='金币 '+run.money+' → '+(run.money+v)
 else if(k==='shield')note='护甲上限 '+run.shield+' → '+(run.shield+v)
 txt(result+(cost?'，付出 '+cost+' 生命':''),640,412,22,col)
 txt(note,640,455,19,cream,'center',600,757)
 btn(e[2],322,499,309,55,run.hp<=(cost||0)?null:()=>{
 if(k==='gun')return equip(v,nextRoom)
 if(cost)changeHP(-cost)
 if(k==='hp')changeHP(v);if(k==='shield')run.shield+=v;if(k==='cash')run.money+=v
 if(k==='tal')grantTalent(v,numericText[v]?0:talentGrade[v]);if(k==='upgrade'){let w=run.weapons[0];if(w.lv<4)w.lv++;else run.money+=40}
 nextRoom()},true)
 btn('离开',652,499,307,55,nextRoom)
}
function interact(){
 if(scene!=='battle'||modal||tab)return
 let p=b.p
 if(b.id===5&&b.trial){
  let pad=padNearPlayer()
  if(pad)ruleCase(pad.value)
  else fx(p.x,p.y-49,'请靠近按钮',cream,.7)
  return
 }
 if(b.id===4&&!b.won&&dist(p,{x:1160,y:178})<90){
 if(b.fish>=75){b.fish-=75;win()}else toast('Joba 可乐还差 '+(75-b.fish)+' 枚鱼币');return
 }
 if(b.id===4&&!b.won&&reel())return
 let e=b.egg
 if(e&&!e.used&&dist(p,e)<82){
 recordEgg(e.id)
 let [title,body]=eggs[e.id],consume=(v)=>{e.used=true;changeHP(v);if(b.won&&run.hp>0)save();toast(v>0?'生命 +'+v:'中毒！生命 '+v);if(!run.hp)lose()}
 if([0,1].includes(e.id)&&!e.open){e.open=true;e.drop=t;e.x+=e.x>600?-43:43;sfx(630);toast(e.id===0?'掉出了一瓶水':'翻出一碗剩饭面条');return}
 if(e.id===0)dialog('一瓶水',body,[['交一些钱 · 3',()=>{run.money-=3;consume(4)},run.money<3],['直接拿走',()=>consume(4)]])
 else if(e.id===1)dialog(title,body,[['尝一口',()=>consume(Math.random()<.6?12:-8)],['算了']])
 else if(e.id===6)dialog(title,body,[['吃掉',()=>consume(8)],['放回去']])
 else toast(body,3)
 return
 }
 if(b.won)leaveFight()
}
