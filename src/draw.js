function backdrop(){
 let id=b.id
 if(id===7){kitchen();shade(.16)}
 else{
 art(run.floor>=8&&run.floor<16?'signal':'arena')
 if(run.floor>=8&&run.floor<16)rect(0,0,W,H,'#491e6c35')
 if(run.floor>=16)rect(0,0,W,H,'#bc604532')
 if(id===0){stageCurtain(77,159);rect(0,236,1280,6,'#563827')}
 if(id===1){rect(0,84,1280,636,'#57142c42');glow(640,370,495,'#f3377535');readingDesk()}
 if(id===2){
 art('wood');
 for(let a of b.locks)if(!b.enemies.some(e=>e.x===a[0]&&Math.abs(e.y-a[1])<30))for(let j=0;j<5;j++)line(a[0],a[1],a[0]+Math.sin(j*4)*65,a[1]+Math.cos(j*4)*60,'#311f1b',5)
 }
 if(id===3){art('farm');if(!b.won)girl(0,778,172,98,true)}
 if(id===4){
 rect(36,108,1208,576,'#1d749bcd',25)
 for(let i=0;i<76;i++){
 let x=71+(i*241)%1110+Math.round(6*Math.sin(t+i)),y=120+(i*997)%544
 rect(x,y,18+i%3*6,3,'#96e5ef50');rect(x-6,y+3,8,3,'#96e5ef50')
 }
 for(let j=0;j<12;j++){
 let x=63+j*97,y=j%2?110:663
 for(let k=0;k<3;k++){
 let X=x+17*k,Y=y+Math.round(7*Math.sin(k*18+j+t))
 rect(X-10,Y-5,20,11,'#27675f');rect(X-7,Y-8,14,15,'#549b62')
 rect(X-5,Y-6,6,3,'#9cc966')
 }
 if(j%3===0)stamp('spark',x+14,y-8,2)
 }
 icon(12,1160,178,109);txt('Joba',1160,133,17,cream,'center',900,89,ink)
 }
 if(id===5)for(let i=0;i<14;i++)for(let j=0;j<7;j++)rect(38+i*86,100+j*86,86,86,(i+j)%2?'#e2c6a52e':'#281d3480')
 if(id===6)birthdayStage()
 
 if(id===0&&b.saying)txt(b.saying,884,175,17,cream,'left',700,240,ink);
 if(id===-1&&run.floor>=16){for(let i=0;i<20;i++)rect(27+i*62,76,60,57,'#e6dec1aa',3,'#4e665e');for(let j=0;j<5;j++)icon([0,1,2,4,6][j],144+j*248,109,60)}
 }
}
function enemy(a){
 let {x,y,r,k}=a,hop=Math.sin(b.time*7+a.phase)
 oval(x,y+r*.87,r,.28*r,'#03131d6b')
 if(a.charge>0){line(x,y,x+a.ax*235,y+a.ay*235,'#ff826483',9);txt('!',x,y-r-20,25,red)}
 if(a.slow>0)dot(x,y,r+4,'#7de6ff55',ice,2)

 if(k==='send'){
 rect(x-352,y-36,430,72,'#f9f7f0',12,ink,4);rect(x-63,y-32,136,64,a.hurt?gold:'#ed6392',10)
 txt('第 '+Math.min(10000,Math.round(10000-a.hp))+' 楼',x-208,y,27,ink)
 txt('发送',x+5,y,25,white);return
 }
 if(k==='lock'){
 icon('x5',x,y,79);housePet(16,x+15,y-19,13,t)
 }else if(k==='red'||k==='blue'){
 if(b.verdict){let col=b.verdict.correct?ice:red;glow(x,y,85,col+'80');dot(x,y,r+8+Math.sin(t*7)*3,null,col,3)}
 at(x,y+hop*2,()=>icon(k==='red'?'x0':'x1',0,0,105),a.dash?.18:0,k==='red'&&x<b.p.x?-1:1,1)
 housePet(k==='red'?17:2,x+(k==='red'?24:-22),y+12,15,t)
 }else if(k==='girl'){bossMagic(a);girl(b.angry?3:4,x,y+74+hop*3,163)}
 else roomMonster(a)
 if(a.hurt>0)dot(x,y,r,'#ffffff44')
 if(a.poison>0)dot(x+r*.8,y-8,6,'#b0ff43')
 if(a.hp<a.max||a.boss)bar(x-r,y+r*(k==='girl'?1.52:1.12),2*r,7,a.hp/a.max,a.boss?gold:red)
}
function eggDraw(){
 let e=b.egg;if(!e||e.used)return
 let {x,y,id,open}=e,X=open?x+(x<620?-43:43):x
 if(id===4)icon('x8',x,y,53);else if(id===1){
 rect(X-18,y-10,36,38,'#547988',5,ink,3);rect(X-21,y-13,42,8,'#9aafb2',3,ink)
 for(let i=-1;i<=1;i++)line(X+i*9,y+1,X+i*9,y+21,'#244858',3)
 
 }else icon(eggs[id][2],X,y,51)
 if(open){let u=clamp((t-e.drop)/.36,0,1),xx=X+(x-X)*u,yy=y-32*Math.sin(u*Math.PI);if(id===0)water(xx,yy);else icon(15,xx,yy,36)}
 if(dist(e,b.p)<82){
 let msg=[2,3,4,5].includes(id)?eggs[id][1]:kb('use')+' · '+(open?id===0?'一瓶水':'剩饭面条':id===1?'垃圾桶':eggs[id][0])
 let w=Math.min(560,40+msg.length*17),xx=x<600?x-24:x+24-w,yy=y<340?y+49:y-86
 rect(xx,yy,w,38,dark,10,mint);txt(msg,xx+w/2,yy+19,16,cream,'center',600,w-15)
 }
}
function drawPlayer(){
 let {p,id}=b,x=p.x,y=p.y-(id===1?18:0),s=run.black?6:run.color
 if(b.decoy)alpha(.5,()=>blob(b.decoy.x,b.decoy.y,1,s))
 if(id===1){dot(x,y+25,18,'#17202c',cream,3);for(let i=0;i<6;i++)line(x,y+25,x+16*Math.cos(t*8+i),y+25+16*Math.sin(t*8+i),dim);line(x,y+3,x,y+25,gold,4)}
 if(p.armor>0&&!b.won)dot(x,y,31,'#62e7ff17','#9cecfcaa',1.5)
 if(rank('床底的玩偶')){let pet=petPosition();icon('x2',pet.x,pet.y,34)}
 if(p.dash)y-=13*Math.sin(p.dash/.165*Math.PI)
 alpha(p.inv>0?.65+.28*Math.sin(t*28):1,()=>blob(x,y,1.04,s,p.inv?'hurt':b.won?'happy':run.hp<run.max*.22?'sad':'',p.dash?-.17:p.still===0?.075*Math.sin(t*17):0))
 if(id!==1&&!b.won)run.weapons.forEach((w,i)=>{
 if(i&&soloActive())return
 let a=i?i===1?3.75:5.65:p.angle,g=guns[w.id][6]
 let wx=x+Math.cos(a)*(i?36:29),wy=y+Math.sin(a)*(i?36:29)
 if(g===3)at(wx,wy,()=>yellowDuck(0,0,i?29:40,Math.floor(t*5)%2),0,Math.cos(a)<0?-1:1,1)
 else at(wx,wy,()=>icon(g,0,0,i?27:39),i?0:a+([4,5,6].includes(g)?Math.PI:Math.PI/4))
 })
}
function hud(){
 let {p,id}=b,h=run.hp,r=run
 rect(0,0,W,79,'#071e2af7');line(0,79,W,79,'#52878b')
 blob(39,43,1.06,run.black?6:run.color)
 bar(80,15,177,18,h/r.max,'#f56862');bar(80,43,177,15,p.armor/r.shield,ice)
 txt(h+' / '+r.max,269,24,15,white,'left',700,soloActive()?77:120);txt('护甲 '+Math.floor(p.armor),269,51,15,ice,'left',700,soloActive()?77:112)
 let boss=b.enemies.find(a=>a.boss),title=id<0?'清理下水道':id===7?'灰泽满 · '+(b.angry?'满区才是本体':'你怎么回来了？'):eliteNames[id]
 txt('第 '+(r.floor+1)+' 站   ·   '+title,617,24,21,cream)
 let sub=id===-1?('第 '+b.waves+' / '+b.limit+' 波    ·    剩余 '+b.enemies.length+' 只'):id===7?'躲开她的攻击':objectives[id]
 if(id===2)sub='四面树壁   /   已击碎 '+(b.locks.length-b.enemies.length)+' / '+b.locks.length+' 个机关'
 if(id===3)sub=(b.night?'夜晚 · 当心田里的东西':'日落前踩掉幼苗  '+Math.ceil(7-b.time%13)+' 秒')+'   /   摧毁三座稻草人祭坛'
 if(id===5)sub=b.trial?'限时判断   /   答对削弱棋子，答错或超时使其狂暴':b.verdict?(b.verdict.correct?'异议成立   ·   棋子虚弱':'异议驳回   ·   棋子狂暴')+'    /    下一题 '+Math.ceil(b.verdict.left)+' 秒':sub
 if(id===4)sub='鱼币 '+b.fish+' / 75   ·   右上售货机按 '+kb('use')+' 购买 Joba'
 if(id===6)sub='剩余 '+(cakeRounds-b.cakes)+' 轮蛋糕   ·   撑到她离开'
 if(id===1&&boss)sub='独轮车自动复读    /    猴爪 '+Math.ceil(boss.hp)+' / '+Math.ceil(boss.max)
 txt(b.won?'已结束':sub,617,54,16,mint,'center',600,463)
 if(soloActive()){stamp('heart',365,26,2);txt('单推',365,51,14,gold)}
 if(boss&&[0,1,7].includes(id))bar(407,70,420,7,boss.hp/boss.max,red)
 for(let i=0;i<2;i++){
 let x=907+i*101,n=i?p.skill:p.cd
 rect(x-43,12,91,53,'#112f3e',9,n?'#315364':mint)
 txt(i?kb('pulse')+(run.black?' · 黑潮':' · 震波'):kb('dash')+' · 闪避',x+2,26,13,dim,'center',700,84)
 txt(n?n.toFixed(1)+' 秒':'就绪',x+2,49,16,n?gold:mint)
 }
 cash(1086,38);btn('Ⅱ',1185,15,70,44,pause,false,20)
}
function battle(){
 let {p,id}=b
 at(rnd(-shake,shake),rnd(-shake,shake),()=>{
 backdrop();floorHints();specialGround();terrainArt()
 for(let q of b.warn)warning(q)
 for(let q of b.drops)if(q.sticky)dot(q.x,q.y,52,'#743e28ad');else coin(q.x,q.y,.85)
 if(b.jet>0)ribbonBeam()
 if(b.clock>0)clockSweep()
 for(let a of b.enemies)enemy(a)
 for(let q of b.shots)if(q.wait<=0){
 if(run.black){line(q.x-q.vx*.033,q.y-q.vy*.033,q.x,q.y,'#050505',q.r+3);dot(q.x,q.y,q.r,'#000000','#d2d2d2',2)}
 else if(q.k==='text')txt(q.word,q.x,q.y,19,white,'center',900,65,ink)
 else if(q.k==='bird')icon('x3',q.x,q.y,36);else if(q.k==='return')at(q.x,q.y,()=>icon(guns[q.id][6],0,0,q.r*2+14),q.age*13)
 else{line(q.x-q.vx*.028,q.y-q.vy*.028,q.x,q.y,'#fffade6b',q.r);dot(q.x,q.y,q.r,q.k==='ice'?ice:q.k==='toxic'?mint:gold,white,2)}
 }
 specialEffects();drawPlayer()
 for(let q of b.bullets)foeShot(q)
 for(let f of b.fx)alpha(f.time/f.max,()=>{
 if(f.to)line(f.x,f.y,f.to.x,f.to.y,f.pink?'#ff96c7':ice,4)
 else if(f.r)dot(f.x,f.y,f.r*(1-f.time/f.max),null,f.col,5*f.time/f.max)
 else txt(f.label,f.x,f.y-(f.max-f.time)*74,18,f.col,'center',800,120,ink,3)
 })
 if(id===3&&b.time%13>7&&!b.won){let g=c.createRadialGradient(p.x,p.y,130,p.x,p.y,424);g.addColorStop(0,'transparent');g.addColorStop(1,'#080820af');rect(0,78,W,H,g)}
 eggDraw()
 })
 if(flash>0)rect(0,0,W,H,'rgba(255,70,80,'+flash+')')
 hud();specialOverlay()
 if(hold&&!b.won){dot(mx,my,13,null,white);line(mx-20,my,mx+20,my,white);line(mx,my-20,mx,my+20,white)}
 if(id===4&&!b.won&&dist(p,{x:1160,y:178})<90)txt(kb('use')+'  ·  购买可乐',1110,252,19,cream,'center',800,250,ink);
 if(b.won){btn('领取奖励   '+kb('use')+'  ›',518,609,244,57,leaveFight,true);txt('可继续探索房间',640,691,15,cream,'center',500,300,ink)}

}
