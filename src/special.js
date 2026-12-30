function setupSpecial(){
 b.locks=[[273,b.top+13],[640,b.top+13],[1007,b.top+13],[95,309],[1185,309],[95,500],[1185,500],[273,615],[640,615],[1007,615]]
 b.day=-1;b.crops=[];b.fishing={x:582,y:395,cd:0};b.hearing=1.3;b.stun=0
}
function cratesNear(p,r,n){
 for(let o of b.blocks)if(o.type==='crate'&&dist(p,{x:o.x+27,y:o.y+27})<r+25)smashCrate(o,n)
}
function perfume(dt){
 if(!rank('檀木33'))return
 b.charm=Math.max(0,b.charm-dt)
 if((b.perfume-=dt)<=0&&b.enemies.length){
 b.perfume=33;b.charm=6;b.bullets=[];b.heartAt=b.time
 ring(b.p.x,b.p.y,695,'#ff72c3');sfx(435,.44,'triangle',1280)
 for(let a of b.enemies)ring(a.x,a.y,a.r+55,'#ff9ace')
 }
 if(b.charm>0)for(let a of b.enemies)if(!a.boss&&a.hp>0){
 a.love=b.charm;a.charge=a.dash=0
 if((a.kiss=(a.kiss||0)-dt)<=0){
 a.kiss=.82
 let e=b.enemies.find(q=>q.boss&&q.hp>0)||b.enemies.find(q=>q!==a&&q.hp>0)||a
 b.fx.push({x:a.x,y:a.y,to:e,pink:true,time:.36,max:.36})
 damage(e,b.hp*19,true)
 }}
}
function farmCycle(){
 let day=Math.floor(b.time/13),time=b.time%13
 if(day!==b.day){
 b.day=day;b.night=false
 b.crops=mixList([[181,244],[357,474],[526,311],[716,495],[838,578],[914,253],[1100,440],[521,566]]).slice(0,5).map(([x,y])=>({x,y}))
 edge(12);if(b.enemies.length<11)edge(pick([16,17]))
 }
 if(time<7){
 for(let a of b.crops)if(!a.done&&dist(a,b.p)<46){
 a.done=true;sfx(780);ring(a.x,a.y,55)
 let gain=clamp(run.shield-b.p.armor,0,4);b.p.armor+=gain;fx(a.x,a.y-30,gain?'护甲 +'+Math.ceil(gain):'已收获',ice)
 }
 }else if(!b.night){
 b.night=true;sfx(360,.7,'triangle',39)
 for(let a of b.crops)if(!a.done&&b.enemies.length<16){spawn(pick([12,16,17]),a.x,a.y,44);ring(a.x,a.y,64,red)}
 b.crops=[]
 }
}
function bobber(){return (1+Math.sin(b.time*4.35))*.5}
function reel(){
 let f=b.fishing
 if(f.cd>0||dist(b.p,f)>88)return false
 if(Math.abs(bobber()-.5)<.19){b.fish+=15;fx(f.x,f.y,'鱼币 +15',gold,1);sfx(650,.25,'triangle',1550)}
 else{fx(f.x,f.y,'脱钩！',red,1);if(b.enemies.length<15)edge(11);sfx(270,.18,'triangle',82)}
 f.cd=4;[f.x,f.y]=pick([[218,434],[725,298],[823,534],[547,429]])
 return true
}
const records=[
 ['直播回放 · 06:00 起床','她六点才醒。','她整晚没睡。'],
 ['库存清单 · 冰箱 × 1','屋里有一台冰箱。','屋里连冰箱都没有。'],
 ['现场照片 · 橘色小冻','第一颗是橘冻。','第一颗明明是蓝冻。'],
 ['收据 · Joba 可乐 75 枚','可乐收了七十五枚。','可乐是免费的。'],
 ['留言板 · 第 10000 楼','评论正好一万楼。','一条留言都没有。']
]
function objectTo(n){
 if(b.id!==5||!b.trial||b.won)return
 let yes=b.trial.liar===n
 b.trial=null;b.hearing=7
 if(yes){
 b.stun=3.4;b.bullets=[];b.warn=[];sfx(134,.2,'square',710)
 toast('异议成立！  破防 3.4 秒',1.5)
 for(let a of b.enemies){a.charge=a.dash=0;damage(a,.08*a.max,true);ring(a.x,a.y,87,ice)}
 }else{
 toast('驳回！',1.1);for(let a of b.enemies)radial(a,15,196,11,'!')
 }
}
function specialStep(dt){
 perfume(dt)
 if(b.id===3)farmCycle()
 if(b.id===4)b.fishing.cd-=dt
 if(b.id===5){
 b.stun=Math.max(0,b.stun-dt)
 if(b.trial){if((b.trial.left-=dt)<=0)objectTo(-1)}
 else if((b.hearing-=dt)<=0){
 let liar=int(1,2),[record,truth,lie]=records[(b.caseNo??=int(0,4))%5];b.caseNo++
 b.trial={record,liar,left:6,red:liar===1?lie:truth,blue:liar===2?lie:truth}
 sfx(160,.12,'square',90)
 }
 }
}
function specialGround(){
 if(b.won)return
 if(b.id===3)for(let a of b.crops){
 let {x,y}=a
 rect(x-37,y-15,74,38,'#502934',6,'#d28348',3)
 for(let i=-1;i<=1;i++)rect(x+i*22-7,y-12,14,29,'#814134',4)
 if(!a.done){stamp('leaf',x,y-7,4+Math.floor(b.time%13/3));if(b.time%13>5)stamp('heart',x,y-39,2)}
 }
 if(b.id===4){
 let f=b.fishing,{x,y}=f
 if(f.cd<=0){
 for(let j=0;j<3;j++)oval(x,y,78-j*6+Math.sin(4*t+j)*5,40-j*4,'#315f8c48','#9afafa',2)
 stamp('fish',x,y+Math.floor(Math.sin(t*4)*5),4)
 rect(x-58,y-74,116,20,dark,4,cream);rect(x-21,y-72,42,16,'#66dc77')
 rect(x-57+110*bobber(),y-79,6,30,white,0,ink)
 txt('绿区按 '+kb('use')+' 收竿',x,y+57,16,cream,'center',700,171,ink)
 }}
}
function specialEffects(){
 if(b.won)return
 if(run.black){
 let s=b.shadow
 if(s&&b.time-s.at<.55){
 let u=(b.time-s.at)/.55,rad=s.r*Math.min(1,u*1.6)
 alpha(1-u,()=>{
 dot(s.x,s.y,rad,'#00000091','#dedede',4)
 dot(s.x,s.y,rad*.88,null,'#000000',22)
 for(let i=0;i<48;i++){
 let a=i*2.4+u*.22,rr=rad*(i%3?.95:1.14)
 at(s.x+Math.cos(a)*rr,s.y+Math.sin(a)*rr,()=>rect(-16,-6,38,12,'#020202',0,'#dcdcdc',2),a)
 }
 })
 }
 }
 if(b.charm>0){
 let u=b.time-b.heartAt
 if(u<1)for(let j=0;j<27;j++){let a=j*2.4,r=(j%3+4)*94*u;stamp('heart',b.p.x+Math.cos(a)*r,b.p.y+Math.sin(a)*r,3)}
 for(let a of b.enemies){
 for(let i=-1;i<=1;i++)stamp('heart',a.x+i*21,a.y-a.r-15+6*Math.cos(i+t*6),i?2:3)
 if(a.boss)txt('+40%',a.x,a.y-a.r-40,16,'#ff99cd','center',800,82,ink)
 }
 }
}
function specialOverlay(){
 if(b.won)return
 if(rank('檀木33')){
 let love=b.charm>0
 rect(12,87,208,33,'#32132cec',6,love?'#fd7ab5':'#674861');stamp('heart',32,104,2)
 txt('檀木33  '+(love?'魅惑 '+b.charm.toFixed(1):'冷却 '+Math.ceil(b.perfume))+' 秒',128,104,15,love?'#ff97cc':cream)
 }
 if(b.trial){
 let h=b.trial
 rect(247,84,786,74,'#170f22ee',5,gold,2)
 txt(h.record+'    /    按 '+kb('red')+' 或 '+kb('blue')+' 指出矛盾    '+Math.ceil(h.left)+' 秒',640,104,18,cream)
 txt(kb('red')+'  红方  '+h.red,448,136,17,red);txt(kb('blue')+'  蓝方  '+h.blue,832,136,17,ice)
 bar(248,154,784,4,h.left/6,gold)
 }
}

// 挑战者专属。攻击锁定预判位置后不再跟踪，留时间改向或闪避。
function crossfire(dt){
 if(b.stun>0||b.id===6&&b.cakes>=32||b.id<0&&run.floor<2)return
 if((b.pressure-=dt)>0)return
 let p=b.decoy||b.p,j=b.crossfire++,lead=.66
 let x=clamp(p.x+(p.vx||0)*lead,b.left+40,b.right-40),y=clamp(p.y+(p.vy||0)*lead,b.top+24,b.bottom-35)
 b.pressure=b.id<0?5.6:b.id===7?(b.angry?2.6:3.4):4.4
 if(b.id===6){mark(x,y,65,'糕',1.02);return}
 if(b.id===2||b.id===3){
 for(let k=-1;k<=1;k++)mark(x+(j%2?k:0)*125,y+(j%2?0:k)*125,49,'根',.91)
 }else if(b.id===5){
 for(let k of [-1,0,1])mark(x+108*k,y+(j%2?1:-1)*108*k,55,'异议',1)
 }else if(b.id===4){
 mark(x,y,66,'爆',1.16)
 }else{
 mark(x,y,62,j%2?'爆':'!',1.04)
 if(b.id===0||b.id===7)mark(p.x,p.y,59,b.id===0?'枕':'刀',.84)
 }
}
