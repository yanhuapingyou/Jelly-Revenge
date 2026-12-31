function startBattle(){
 let r=run.room,id=r.kind==='boss'?7:r.id??-1,top=id===0?262:id===1?212:id===6?203:id===5?188:id===3?182:run.floor>=16||id===7?163:133
 let [hp,dmg,speed]=difficulty[run.diff]
 go('battle')
 b={id,top,hp:hp*(1+run.floor*.084),dmg,speed,p:{x:640,y:472,r:15,armor:run.shield+stat(39),inv:0,dash:0,cd:0,skill:0,angle:-1.57,heal:0,still:0,spare:rank('你好神')+(run.diff===0?1:0),dx:0,dy:-1},
 enemies:[],shots:[],bullets:[],warn:[],fx:[],drops:[],timers:[0,.1,.2],time:0,spawner:0,round:0,next:1,fish:0,cakes:0,def:1,slow:0,combo:0,boost:rank('没上过化学课')?pick(['ice','toxic','blast']):'',waves:0,limit:run.floor<2?2:run.floor<6?3:run.floor<14?4:5,perfume:1.6,charm:0,bear:0,won:false}
 if(id<0){
 b.stage=threat(run.floor)
 b.hp*=b.stage.hp;b.dmg*=b.stage.dmg;b.speed*=b.stage.speed
 }
 setTerrain();setupSpecial()
 if(id>=0){b.dmg*=[.73,.95,1.18,1.22][run.diff];b.speed*=[.9,1,1.08,1.1][run.diff];b.hp*=[.82,.95,1.15,1.21][run.diff]+Math.min(.19,run.floor*.01)}
 if(id===7)b.hp*=1.07
 b.pressure=3.25;b.crossfire=0
 const boss=(x,y,k,h,rad)=>spawn(k,x,y,h*(1+Math.min(.75,run.floor*.039))*(run.cleared.length>=7?1.18:1),rad,true)
 if(id===0){let q=boss(780,365,'send',1,48);q.hp=q.max=10000}
 if(id===1)openWishes(boss(640,260,15,3940,62))
 if(id===2)for(let [x,y] of b.locks)boss(x,y,'lock',355,31)
 if(id===3)for(let x of [230,640,1050])boss(x,x===640?top+37:355,13,685,44)
 if(id===5){boss(333,267,'red',2112,43);boss(947,267,'blue',1980,42)}
 if(id===7)boss(640,255,'girl',4150*[1.2,1.45,1.6,1.8][run.diff],49)
 if(id===-1)wave()
 if(b.boost)toast('化学反应 · '+({ice:'冰冻',toxic:'腐蚀',blast:'爆破'})[b.boost])
}
function spawn(k,x,y,h=34,r=23,boss=false){
 let tank=[2,4,9,14].includes(k),a={k,x,y,r,hp:h*b.hp*(tank?1.4:1),boss,cd:rnd(1,2.7),vx:0,vy:0,dash:0,slow:0,mute:0,hurt:0,poison:0,phase:rnd(0,TAU),speed:rnd(55,85)*(tank?.72:1)}
 if(b.stage)a.cd/=b.stage.cd
 a.born=b.time;freePlace(a);a.max=a.hp;b.enemies.push(a);return a
}
function edge(k){
 let x,y
 for(let i=0;i<12;i++){
 x=rnd(b.left+28,b.right-28);y=rnd(b.top,b.bottom-28)
 if(Math.random()<.5)x=pick([b.left+28,b.right-28]);else y=pick([b.top+10,b.bottom-28])
 if(dist({x,y},b.p)>332)break
 }
 spawn(k,x,y,[8,9,10,11].includes(k)?29:32)
}
function wave(){
 let pool=[[0,0,1,2,3],[1,4,5,6,7,16],[2,3,5,6,7,12,17]][Math.min(2,Math.floor(run.floor/8))]
 let size=run.floor===0?2+b.waves:run.floor===1?3+b.waves:Math.min(8,4+Math.floor(run.floor/4))
 let count=Math.min(size+b.stage.extra,17-b.enemies.length)
 for(let n=0;n<count;n++)edge(waveType(n,pool))
 b.spawner=b.stage.gap;b.waves++
}
function fx(x,y,label,col=cream,time=.53,r=0){
 b.fx.push({x,y,label,col,time,max:time,r})
}
function ring(x,y,r,col=mint){fx(x,y,'',col,.32,r)}
function damage(a,n,secondary=false,direct=false){
 if(a.hp<=0||b.won)return
 let crit=false
 if(run.diff===0&&direct)n=easyHit
 else{
 if(a.boss&&b.charm>0)n*=1.4
 if(b.id===5&&a.boss)n*=b.trial ? .3 : b.verdict?.correct ? 1.5 : 1
 crit=!secondary&&(Math.random()<.10+stat(19)/100||rank('早上六点了')&&b.time%6<1)
 n=Math.max(1,Math.round(n*(crit?2+stat(2)/100:1)*(a.hp<a.max*.32&&rank('准时下播')?1.5:1)))
 }
 a.hp-=n;a.hurt=.09
 if(!secondary||n>=10)fx(a.x+rnd(-14,14),a.y-a.r,n,crit?gold:white,.5)
 if(a.hp>0)return
 ring(a.x,a.y,a.r+19,gold);run.kills++
 if(b.id===5&&a.boss)b.lastPiece={k:a.k,x:a.x,y:a.y}
 if(!a.boss){if(Math.random()<stat(16)/100)changeHP(3)
 if(b.id===4)b.drops.push({x:a.x,y:a.y,value:a.k===11?6:3})
 if(a.k===9)radial(a,9,153,8,'刺')
 if(a.k===14&&a.flavor===2&&b.enemies.length<18){for(let i of [-1,1])spawn(12,a.x+i*28,a.y,13,15)}
 if(rank('回旋镖')&&!secondary)for(let q of b.enemies)if(q!==a&&dist(q,a)<120)damage(q,20*b.hp,true)
 }
 sfx(165,.09,'triangle',52,.065)
}
function hurt(v){
 let p=b.p;if(p.inv>0||b.won)return
 let n=Math.max(1,Math.round(v*b.dmg*(b.verdict&&!b.verdict.correct?1.25:1))-stat(26)),absorbed=Math.min(n,p.armor*b.def)
 p.armor=Math.max(0,p.armor-absorbed/b.def);p.heal=regenDelay[run.diff];p.inv=[1.18,.92,.65,.52][run.diff]+stat(15)/1000
 changeHP(-Math.ceil(n-absorbed-.001));shake=6;flash=.17;sfx(185,.22,'sawtooth',48,.12)
 fx(p.x,p.y-35,'−'+n,absorbed===n?ice:red)
 if(run.hp<=0){
 if(p.spare){p.spare--;changeHP(20);p.inv=2;toast('再看一眼！保住了 20 点生命')}
 else lose()
 }
}
function lose(){recordEnd('dead');go('dead');write(slot,null);stored=null;sfx(250,.65,'triangle',32)}
function dodge(){
 let p=b.p;if(p.cd>0||b.won&&st<.2)return
 if(rank('已读不回'))b.decoy={x:p.x,y:p.y,life:1.8}
 p.dash=.165;p.cd=1.8/(1+stat(18)/100);p.inv=Math.max(p.inv,.32+stat(37)/1000)
 let dx=+held('right')-held('left'),dy=+held('down')-held('up'),m=Math.hypot(dx,dy)
 p.ax=m?dx/m:p.dx;p.ay=m?dy/m:p.dy;sfx(280,.14,'triangle',650)
}
function pulse(){
 let p=b.p;if(p.skill>0||b.won)return
 p.skill=(run.black?3.8:6)/(1+stat(5)/100);let r=(run.black?278:205)*(rank('深夜电台')?1.6:1)
 if(run.black)b.shadow={x:p.x,y:p.y,r,at:b.time}
 ring(p.x,p.y,r,run.black?'#000000':mint);cratesNear(p,r,220);shake=5;sfx(530,.4,'triangle',42)
 for(let a of b.enemies)if(dist(a,p)<r+a.r)damage(a,(run.black?190:85)*(1+run.floor*.085))
 b.bullets=b.bullets.filter(q=>dist(q,p)>r)
}
function movePlayer(dt){
 let p=b.p
 for(let k of ['cd','skill','heal','inv','dash'])p[k]=Math.max(0,p[k]-dt)
 b.slow=Math.max(0,b.slow-dt)
 if(b.decoy&&(b.decoy.life-=dt)<=0)b.decoy=null
 if(!b.noHeal&&p.heal<=0&&p.armor<run.shield)p.armor=Math.min(run.shield,p.armor+dt*((regenRate[run.diff]+(run.color===2?7:0))+stat(25)))
 let x=+held('right')-held('left'),y=+held('down')-held('up'),m=Math.hypot(x,y)
 if(m){p.dx=x/m;p.dy=y/m;p.still=0}else p.still+=dt
 let speed=(run.black?281:249)*(1+stat(4)/100)*(b.skate?1.55:1)*(b.slow>0?.56:1)
 let f=b.skate?Math.min(dt*4,1):1
 p.vx=(p.vx||0)*(1-f)+f*(m?p.dx*speed:0);p.vy=(p.vy||0)*(1-f)+f*(m?p.dy*speed:0)
 slide(p,dt*(p.dash?p.ax*855:p.vx),dt*(p.dash?p.ay*855:p.vy))
 if(p.dash&&Math.random()<.55)ring(p.x,p.y,25,run.black?'#000000':ice)
}
function nearest(p){let a,d=Infinity;for(let q of b.enemies){let dis=dist(p,q)+(blocked(p,q,6)?1600:0);if(q.hp>0&&dis<d){a=q;d=dis}}return a}
function power(){
 return (run.color===0?1.1:1)*(run.black?1.55:1)*(1+stat(0)/100+stat(29)/100+(b.time<10?stat(24)/100:0)+rank('节日快乐')*Math.min(.4,.05*Math.floor(run.money/50)))*(1+run.floor*.032)
}
function shoot(p,ang,w,i){
 let [name,n,cd,count,spread,k]=guns[w.id],v=(w.id===10?390:650)*(1+stat(20)/100),r=(w.id===10?18:k==='blast'?10:6)+stat(20,1)
 let monkey=b.id===1&&i!==3
 if(monkey){k='text';count=b.extraPosts?8:5;spread=b.extraPosts?.032:.048;cd=b.extraPosts?2.6:2;n=34+run.floor*1.44}
 let rate=1+stat(21)/100+(p.still>.2?stat(17)/100:0)+(run.hp<run.max*.5?stat(8)/100:0)+(run.color===4?.85*(1-run.hp/run.max):0)
 let val=n*power()*(1+.55*(w.lv-1))*(i?.74:1)*(monkey&&!soloActive()?1+(run.weapons.length-1)*.34:1)
 if(soloActive()&&!i){val*=2.5;rate*=1.5}
 if(monkey)val=Math.min(val,(soloActive()?2.5:1)*(270+run.floor*18)*[1,1.1,1.3,1.5][run.diff])
 if(b.id===0)val*=.70
 if(run.diff===0)val=easyHit
 let word=pick(['可爱','iceb','？','闹麻','+1']),extra=!monkey&&Math.random()<stat(1)/100?2:1
 if(k==='pan'){
 cratesNear(p,164,val);ring(p.x,p.y,164,run.black?ink:gold);for(let a of b.enemies)if(dist(a,p)<164+a.r)damage(a,val*extra,false,true)
 b.bullets=b.bullets.filter(q=>dist(q,p)>164)
 }else for(let j=0;j<count*extra;j++){
 let a=ang+(j%count-(count-1)/2)*spread+(j>=count?.075:0)
 b.shots.push({x:p.x,y:p.y,vx:v*Math.cos(a),vy:v*Math.sin(a),v,k,r,word,d:val,life:2,age:0,wait:monkey?j*.084:0,bounce:(k==='bounce'?3:0)+rank('三位物理老师'),hits:new Set(),id:w.id})
 }
 if(!i)sfx(420+10*w.id,.07,'triangle',138,.068)
 return monkey?cd:cd/rate
}
function weapons(dt){
 let p=b.p,a=nearest(p)
 run.weapons.forEach((w,i)=>{
 b.timers[i]-=dt;if((!a&&!(hold&&!i&&b.id!==1))||(b.id===1||soloActive())&&i)return
 let q=hold&&!i?{x:mx,y:my}:a,ang=angle(p,q)
 if(q===a&&(a.k==='girl'||a.k===15)){
 let lead=Math.min(.6,dist(p,q)/650),f=b.time+lead
 ang=angle(p,{x:640+Math.sin(f*.85)*335,y:b.top+104+Math.sin(f*1.65)*74})
 }
 if(!i)p.angle=ang
 if(b.timers[i]<=0)b.timers[i]=shoot(p,ang,w,i)
 })
 if(rank('床底的玩偶')&&a&&(b.bear-=dt)<=0){let pet=petPosition();shoot(pet,angle(pet,a),{id:0,lv:rank('床底的玩偶')},3);b.bear=.46}
 for(let q of b.shots){
 if((q.wait-=dt)>0)continue
 q.life-=dt;q.age+=dt
 if(q.k==='bird'||q.k==='return'&&q.age>.58){
 let e=q.k==='bird'?nearest(q):p
 if(!q.back&&q.k==='return'){q.hits.clear();q.back=true}
 if(e){let z=angle(q,e);q.vx=Math.cos(z)*q.v;q.vy=Math.sin(z)*q.v;if(q.back&&dist(p,q)<21)q.life=0}
 }
 let old={x:q.x,y:q.y};q.x+=q.vx*dt;q.y+=q.vy*dt
 if(clipShot(q,old,true))continue
 if(q.x<b.left||q.x>b.right||q.y<b.top-25||q.y>b.bottom){
 if(q.bounce>0){q.bounce--;q.d*=1+.15*rank('三位物理老师');q.hits.clear()
 if(q.x<b.left||q.x>b.right)q.vx*=-1;if(q.y<b.top-25||q.y>b.bottom)q.vy*=-1}
 else if(q.k==='return'&&!q.back)q.age=.59;else q.life=0
 }
 for(let a of b.enemies){
 if(a.hp<=0||q.hits.has(a)||dist(q,a)>q.r+a.r||q.life<=0)continue
 q.hits.add(a);let k=q.k
 if(k==='combo'){b.combo=b.focus===a?Math.min(15,b.combo+1):0;b.focus=a}
 damage(a,q.d*(k==='finish'&&a.hp<a.max*.33?3:k==='bird'&&a.k==='girl'?2:k==='combo'?1+b.combo*.09:1),false,true)
 if(k==='ice'||b.boost==='ice'||rank('将登太行雪满山')&&Math.random()<.25)a.slow=1.1
 if(k==='toxic'||run.color===3||b.boost==='toxic')a.poison=2
 if(k==='mute')a.mute=a.boss?.5:1.8
 if(k==='water'&&!a.boss){slide(a,q.vx*.01,q.vy*.01)}
 if(k==='chain'){let e=b.enemies.find(e=>e!==a&&e.hp>0&&dist(a,e)<240);if(e){damage(e,q.d*.85,true);b.fx.push({x:a.x,y:a.y,to:e,time:.2,max:.2})}}
 if(k==='blast'||b.boost==='blast'){cratesNear(a,85,q.d);ring(a.x,a.y,77,gold);for(let e of b.enemies)if(e!==a&&dist(a,e)<85)damage(e,q.d*.68,true)}
 if(!['ice','pierce','bounce','return'].includes(k)&&b.id!==1)q.life=0
 }}
 b.shots=b.shots.filter(a=>a.life>0)
}
function shot(src,ang,v=205,n=10,label='',motion){
 // 每发独立继承回旋/折返轨迹。书页错开起点，留出原来的安全通道。
 function fire(a,offset=0){
  let speed=v*b.speed*(b.doubleBarrage?.7:1)
  b.bullets.push({x:src.x+offset,y:src.y,vx:speed*Math.cos(a),vy:speed*Math.sin(a),label,n,r:label?12:8,life:8,...motion})
 }
 if(!b.doubleBarrage)fire(ang)
 else if(label==='page'){fire(ang);fire(ang,Math.cos(ang)*32)}
 else{fire(ang-.0475);fire(ang+.0475)}
}
function radial(src,count,v,n,label=''){for(let i=0;i<count;i++)shot(src,i*TAU/count+b.time*.65,v,n,label)}
function aim(src,count=1,speed=230,n=11,label=''){
 for(let i=0;i<count;i++)shot(src,angle(src,b.decoy||b.p)+(i-(count-1)/2)*.19,speed,n,label)
}
function mark(x,y,r,kind='!',time=1){b.warn.push({x,y,r,kind,time,max:time})}
function patterns(dt){
 let {p,id,time}=b,z=b.enemies.find(a=>a.boss),src={x:640,y:b.top-8}
 b.next-=dt*courtRate()*[1,1,1.11,1.25][run.diff];b.spawner-=dt*[1,1,1.12,1.28][run.diff]
 if(run.diff===3)crossfire(dt)
 if(id===-1){if(b.waves<b.limit&&(!b.enemies.length||b.spawner<=0&&b.enemies.length<=10))wave();return}
 if(id===4&&b.spawner<=0&&b.enemies.length<12){
 for(let j=0;j<3;j++)edge(int(8,11));b.spawner=3.45
 }

 if(id===1)tickPaw(dt,z)
 if(b.next>0)return
 let j=b.round++,target=b.decoy||p
 if(id===0){
 b.saying=['真的很抱歉……','我就睡了一小会儿。','怎么六点了？','大家不要生气了。'][j%4];
 if(j%4===0)radial(src,22,206,12)
 if(j%4===1)for(let i=-2;i<=2;i++)mark(target.x+i*140,target.y,60,'枕')
 if(j%4===2)b.clock=3.5
 if(j%4===3)aim(src,7,270,13,'♥')
 if(j%2)aim({x:j%4===1?313:967,y:b.top},4,228,11,'!')
 b.next=1.23
 }else if(id===2){
 let live=b.enemies.filter(a=>a.hp>0&&a.mute<=0)
 for(let i=0;i<live.length;i++)if((i+j)%2||live.length<=4)aim(live[i],live.length<=3?4:2,184,10,'￥')
 if(j%2===1)for(let i=-1;i<=1;i++)mark(target.x+130*i,target.y,55,'根',.99)
 b.next=live.length>6?1.97:1.62
 }else if(id===3){for(let a of b.enemies)if(a.boss&&a.mute<=0)aim(a,3,193,10);b.next=2.1}
 else if(id===6){
 if(b.cakes>=cakeRounds)return
 b.cakes++;mark(target.x,target.y,b.cakes%5===0?104:60,'糕',run.diff===3?.93:1.22);if(j%2===0)mark(rnd(123,1120),rnd(240,584),54,'糕',run.diff===3?.93:1.22)
 if(j%3===1)aim(src,6,207,10,'糖');b.next=run.diff>=2?1.83:1.63
 }else if(id===5){
 for(let i=0;i<5;i++)mark(170+230*i,clamp(target.y+Math.sin(i)*87,170,620),79,'异议',1.28)
 b.next=6
 }else if(id===7&&z&&z.hp>0){
 let angry=z.hp<z.max*.5
 if(angry&&!b.angry){b.angry=true;toast('第二阶段  ·  满区才是本体');shake=6}
 if(z.mute<=0){b.cast=b.time;switch(j%(angry?8:5)){
 case 0:aim(z,angry?8:5,232,14,'♥');break
 case 1:for(let i=0;i<4;i++)mark(target.x+(i-1)*120,target.y,63,'➤',.94);break
 case 2:for(let i=0;i<(angry?22:16);i++)arcShot(z,i*TAU/(angry?22:16),187,13,'冰',.46);break
 case 3:for(let i=0;i<9;i++)shot({x:105+i*132,y:b.top-18},1.57,190,14,'刀');break
 case 4:b.jet=2;b.jetY=target.y;break
 case 7:b.clock=3.5;break
 case 5:mark(p.x,p.y,84,'糕');edge(14);break
 case 6:for(let i=0;i<22;i++)arcShot(z,i*TAU/22,206,14,'star',i%2?.54:-.54);break
 }
 }
 b.next=angry?1.09:1.46
 }
}
function courtRate(){return b.verdict?(b.verdict.correct?.6:1.55):1}
function ai(dt){
 let target=b.decoy||b.p
 for(let a of b.enemies){
 if(a.hp<=0)continue
 let oldX=a.x,oldY=a.y,k=a.k,still=['send','lock',13].includes(k)
 a.cd=Math.max(0,a.cd-dt*courtRate()*(run.diff===3?1.34:run.diff===2?1.14:1))
 for(let prop of ['hurt','slow','mute','poison','dash','love'])a[prop]=Math.max(0,(a[prop]||0)-dt)
 if(a.poison&&Math.floor(b.time*3)!==Math.floor((b.time-dt)*3))damage(a,3*power(),true)
 if(still)continue
 let e=a.love?b.enemies.find(q=>q!==a&&q.hp>0)||target:target
 let d=dist(a,e),ang=routeAngle(a,e,dt),angry=b.id===5&&b.enemies.filter(q=>q.hp>0).length===1
 let speed=a.speed*b.speed*courtRate()*(a.slow?.43:1)*(angry?1.5:1)
 if([3,6,7,10,'blue'].includes(k)&&d<310&&!blocked(a,e,10))speed*=d<220?-.55:0
 if(k===1||k===11)ang+=.85*Math.sin(4*b.time+a.phase)
 if(b.id===4&&k===10)ang+=.63*Math.sin(6*b.time+a.phase)
 if(b.id===3&&!a.boss&&b.time-a.born<.46)continue
 if(a.cd<=0&&!a.mute&&!a.love){
 a.cd=rnd(2.6,4.2)/(b.stage?.cd||1)
 if([0,4,5,8,11,17,'red'].includes(k)){a.charge=run.diff===3?.46:.6;a.ax=Math.cos(ang);a.ay=Math.sin(ang);if(k==='red')a.cd=angry?1.45:2.1}
 if(k===1||k===3||k===12)aim(a)
 if(k===2||k===7||k===16)aim(a,3,186)
 if(k===10)for(let j=-1;j<=1;j++)arcShot(a,ang+j*.19,186,11,'spark',j*.26)
 if(k===6||k===9)radial(a,8,156,9)
 if(k==='blue'){aim(a,angry?6:4,188,10);a.cd=angry?1.46:1.95}
 if(k===15)pawAttack(a,e)
 }
 if(a.charge>0){a.charge-=dt;if(a.charge<=0)a.dash=k==='red'?.48:.28}
 else if(a.dash){a.x+=a.ax*dt*610;a.y+=a.ay*dt*610}
 else if(k===15||k==='girl'){
 a.x=640+Math.sin(b.time*.85)*335;a.y=b.top+104+Math.sin(b.time*1.65)*74
 }else{
 a.x+=Math.cos(ang)*dt*speed;a.y+=Math.sin(ang)*dt*speed
 for(let q of b.enemies)if(q!==a&&q.hp>0&&dist(a,q)<(a.r+q.r)*.82){let r=angle(q,a);a.x+=Math.cos(r)*dt*66;a.y+=Math.sin(r)*dt*66}
 }
 let dx=a.x-oldX,dy=a.y-oldY,rate=[15,'girl'].includes(k)?Math.min(1,dt*360/(Math.hypot(dx,dy)||1)):1
 a.x=oldX;a.y=oldY;slide(a,dx*rate,dy*rate)
 if(a.love&&e!==target&&d<a.r+e.r)damage(e,90*dt,true)
 if(a.hp>0&&!a.love&&dist(a,b.p)<a.r+b.p.r-3)hurt(k==='red'?21:a.boss?16:11)
 }
}
function hazards(dt){
 let p=b.p
 for(let q of b.bullets){
 if(q.motion)curveBullet(q,dt)
 let old={x:q.x,y:q.y};q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt
 if(clipShot(q,old,false))continue
 if(dist(q,p)<p.r+q.r-2){if(q.label==='冰'&&!p.inv)b.slow=1.65;hurt(q.n);q.life=0}
 }
 b.bullets=b.bullets.filter(q=>q.life>0&&q.x>b.left&&q.y>b.top-25&&q.y<b.bottom&&q.x<b.right)
 for(let q of b.warn){
 q.time-=dt
 if(q.time<=0){
 if(dist(p,q)<q.r+p.r)hurt(16)
 ring(q.x,q.y,q.r,red)
 if(q.kind==='爆')radial(q,8,158,9)
 if(q.kind==='糕'&&b.enemies.length<17){
 let a=spawn(14,q.x,q.y,28,26);a.flavor=int(0,2)
 if(q.r>80)radial(q,13,188,9)
 if(a.flavor===1)b.drops.push({x:a.x,y:a.y,sticky:5})
 }
 }}
 b.warn=b.warn.filter(q=>q.time>0)
 if(b.jet>0){b.jet-=dt;if(b.jet<1&&Math.abs(p.y-b.jetY)<33)hurt(16)}
 if(b.clock>0){
 b.clock-=dt;let a=3.5-b.clock,dx=p.x-640,dy=p.y-373
 if(Math.abs(dx*Math.sin(a)-dy*Math.cos(a))<16&&dx*Math.cos(a)+dy*Math.sin(a)>0&&Math.hypot(dx,dy)<402)hurt(14)
 }
 for(let q of b.drops){
 let d=dist(q,p)
 if(q.sticky){q.sticky-=dt;if(d<53)b.slow=.3;continue}
 if(d<170){let a=angle(q,p);q.x+=dt*Math.cos(a)*430;q.y+=dt*Math.sin(a)*430}
 if(d<33){b.fish+=q.value;sfx(820);q.value=0}
 }
 b.drops=b.drops.filter(q=>q.value||q.sticky>0)
}
function win(){
 if(b.won||scene!=='battle')return
 b.won=true;b.wonAt=b.time;b.bullets=[];b.warn=[];b.enemies=[];b.shots=[];b.clock=0;b.drops=[];b.fx=[];b.p.inv=0;nt=0;sfx(560,.3,'sine',1260)
 if(b.id===7){run.ending=true;save();finishBoss();return}
 if(b.id>=0){earn(3+b.id);run.cleared.push(b.id);run.hate=Math.min(7,run.hate+1)}
 let old=run.money;addMoney(b.id===-1?24:43);run.earned=run.money-old
 changeHP([14,5,0,0][run.diff]+(run.color===1?8:0)+stat(22))
 run.reward=pickRewards();save()
 if(b.id===2)treeOutro()
 else if(b.id===0)offline()
 else if([1,3,4,5].includes(b.id))eliteFilm(b.id)
}
function leaveFight(){if(!b.won)return;save();go('reward')}
function tickBattle(dt){
 if(b.wishing)return
 b.time+=dt;run.time+=dt
 for(let a of b.blocks)a.hit-=dt
 for(let a of b.debris){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*606;a.life-=dt}b.debris=b.debris.filter(a=>a.life>0)
 for(let f of b.fx)f.time-=dt
 b.fx=b.fx.filter(q=>q.time>0)
 movePlayer(dt)
 if(b.won)return
 patterns(dt);specialStep(dt);weapons(dt);ai(dt);hazards(dt)
 if(scene!=='battle')return
 b.enemies=b.enemies.filter(q=>q.hp>0)
 let {id,time}=b
 if(id===-1&&b.waves>=b.limit&&!b.enemies.length||id===6&&b.cakes>=cakeRounds&&!b.warn.length||[0,1,2,3,5,7].includes(id)&&!b.enemies.some(q=>q.boss))win()
}
