// 方格纸上的笔触。路线与装饰只按位置生成，不消耗战斗随机数。
const pen='#573d35',pencil='#927853',paper='#fff1c7',coral='#bd4331',turq='#20766a'
function pixels(x,y,X,Y,col,size=3,unit=3){
 let n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))/unit))
 c.fillStyle=col
 for(let j=0;j<=n;j++)c.fillRect(Math.round((x+(X-x)*j/n)/unit)*unit,Math.round((y+(Y-y)*j/n)/unit)*unit,size,size)
}
function scribble(x,y,rx,ry,col,s=3,seed=0){
 let px,py
 for(let j=0;j<=53;j++){
 let a=j*.125+seed,dx=rx+1.9*Math.sin(3*a+seed)+Math.cos(8*a),dy=ry+Math.cos(5*a)
 let xx=x+Math.cos(a)*dx,yy=y+Math.sin(a)*dy+2*Math.cos(a)
 if(j)pixels(px,py,xx,yy,col,s,2)
 px=xx;py=yy
 }
}
const journalInk={sword:'#23778b',skull:'#a73a34',store:'#935027',fire:'#29774a',mystery:'#68467e',crown:'#a33d31'}
// 手帐图例的方格草稿。两把交叉的刀、带角的冻、雨棚、篝火和墨水问号。
const marginArt={
 sword:[
 '.kk.........kk.',
 '.khk.......khk.',
 '.khck.....kchk.',
 '..khck...kchk..',
 '...khck.kchk...',
 '....khckchk....',
 '.....khchk.....',
 '...kk.khhk.kk..',
 '...kyk.khhkyk..',
 '....kyk.kkyk...',
 '...kkyyk.kyyk..',
 '..kwk.kk.kkkwk.',
 '.kwk........kwk',
 '.kk..........kk'],
 skull:[
 '.kk.........kk.',
 '.korkkkkkkkrok.',
 '.krohhhhhhork..',
 '..khhhhhhshk...',
 '.khhhhhhhhshk..',
 '.khkshhhshkhk..',
 '.khkkkhhkkkhk..',
 '.khkkkhhkkkhk..',
 '.kshhhkkhhshk..',
 '..kkhhhhhhkk...',
 '....kshhhsk....',
 '....khkhkhk....',
 '....kkkkkkk....'],
 store:[
 '....kkkkkkk....',
 '....khyhyyk....',
 '..kkkkkkkkkkk..',
 '..krhhrhrhhrk..',
 '.krrhhrhrrhhrk.',
 'krrhhrrhrrhhrkk',
 'krrhhrrhhrrhhk.',
 '.kkwwkkwwkkwkk.',
 '..kshhhhhhssk..',
 '..kskkkhkkksk..',
 '..kskckhkcksk..',
 '..kskckhkkksk..',
 '..kskkkhssssk..',
 '..kkkkkkkkkkk..'],
 fire:[
 '.......kk......',
 '.....k.kgk..k..',
 '.......kggk....',
 '....k.kghggk...',
 '...kgkkghggkkk.',
 '...kggghhhgkgk.',
 '..kggghhyhhggk.',
 '..kghhhyyyhhgk.',
 '..kghhyyoyyhgk.',
 '...kggyyyyggk..',
 '.kk.kkggggkk.kk',
 '.kwkk.kkkk.kkwk',
 '..kkwwkkkkwwkk.',
 '....kkwwwwkk...',
 '..kkwwkkkkwwkk.'],
 mystery:[
 '....kkkkkkk....',
 '..kkpphhhhpkk..',
 '.kppphkkkkpppk.',
 '.kphkk....kppk.',
 '..kk.....kpppk.',
 '........kpppk..',
 '......kkppkk...',
 '.....kppkk.....',
 '.....kphk......',
 '.....kkk.......',
 '...............',
 '.....kkk.......',
 '.....kppk......',
 '......kk.......']
}
function doodle(sign,x,y,s,fade=1){
 let rows=marginArt[sign]||pixelIcons[sign],xx=Math.round(x-s*rows[0].length/2),yy=Math.round(y-s*rows.length/2),ink0=journalInk[sign]
 alpha(fade,()=>{
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
 let ch=rows[j][i];if(!pxPal[ch])continue
 let a=xx+i*s,u=yy+j*s
 let fill=ch==='k'?ink0:ch==='h'?'#fff8dc':({p:'#d6a1c9',v:'#be8db5',b:'#76b8ba',g:'#80bf74',r:'#ef7b52',y:'#ffc147'})[ch]||pxPal[ch]
 c.fillStyle=fill;c.fillRect(a,u,s,s)
 if(ch==='k'&&(j*11+i*7)%3===0){c.fillStyle='#fff5d23d';c.fillRect(a,u,s,1)}
 }
 })
}
function journalPage(){
 rect(0,0,W,H,'#583535')
 for(let i=0;i<16;i++){
 rect(0,i*49,W,44,i%2?'#915639':'#844535')
 for(let j=0;j<8;j++)rect((j*491+i*71)%1380-125,49*i+j*5,81+(i+j)%8*28,2,'#54282955')
 }
 rect(30,36,1224,680,'#482b29',17);rect(21,20,1235,678,'#1b453f',18,'#311e27',6)
 rect(30,25,1217,663,'#488476',12,'#8fb499',3)
 for(let d of [-1,1]){
 let x=d<0?43:642
 for(let i=3;i>=0;i--){
 let v=i*4,ox=x+d*v*.38
 rect(ox,34+v,595,626,[paper,'#f8da9e','#f5dfb1','#ad794b'][i],9,'#855135',2)
 }
 for(let i=0;i<38;i++)rect(x+11+i*15,42,1,607,'#ae986629')
 for(let i=0;i<40;i++)rect(x+5,49+15*i,584,1,'#ae98662d')
 rect(x+10,143,570,2,'#d3896f99')
 for(let i=0;i<65;i++)rect(x+15+i*271%559,46+i*167%606,3,2,'#d3a36744')
 for(let j=0;j<6;j++)rect(d<0?632-5*j:642+5*j,36,6,620,'rgba(121,69,25,'+(.23-j*.036)+')')
 }
 for(let j=0;j<12;j++){
 let y=64+51*j
 for(let x of [617,663])rect(x-6,y-5,12,16,'#714735',6,'#cdac81',2)
 rect(613,y,54,10,'#573b33',4);rect(614,y-4,52,10,'#977760',4,pen,2);rect(618,y-3,42,4,'#f6d9a3')
 }
 for(let [x,col] of [[105,'#ffcc74'],[730,'#6bbca4']]){
 at(x,34,()=>{rect(-39,-12,103,25,col+'cc');for(let i=0;i<6;i++)rect(-32+i*17,-11,5,23,'#fff3c458')},x>500?.1:-.13)
 }
 for(let i=0;i<3;i++){let y=179+i*77;rect(1237,y,30,61,['#f5996c','#89c09d','#b596bd'][i],6,pen,3);rect(1243,y+7,5,39,'#fff2c479')}
}
function trailLine(A,B,live,past,s){
 let [x,y]=A,[X,Y]=B,steps=Math.ceil(Math.hypot(X-x,Y-y)/3)
 for(let i=0;i<steps;i++){
 let a=i/steps,dx=x+(X-x)*a,dy=y+(Y-y)*a+Math.sin(a*Math.PI)*(Math.sin(a*8+s)*2+Math.cos(s*3)*6)
 if(!past&&!live&&i%5>2)continue
 let w=past?5:live?4:3
 c.fillStyle=past?coral:live?turq:'#a88e6cd9';c.fillRect(Math.round(dx/2)*2,Math.round(dy/2)*2,w,w)
 }
}
function map(){
 journalPage()
 let live=livePage(),chap=historyPage??live,base=chap*8,review=chap!==live,counts=roomCounts()
 let point=(i,j)=>[[113,252,390,535,738,864,986,1111][i],235+j*125+Math.round(Math.sin(i*2+j)*14)]
 blob(109,94,1.35,run.black?6:run.color,'',.05*Math.sin(t*3))
 txt('第 '+['一','二','三'][chap]+' 层   /   '+['被遗忘的地方','正在连接直播间','回家的路'][chap],165,81,26,pen,'left')
 pixels(166,101,482,99,'#edb867',5,2)
 txt(review?'路线回顾    /    第 '+(base+1)+' – '+(base+8)+' 站':run.floor===24?'终点   ·   养殖房间':'选择第 '+(run.floor+1)+' 站   /   共 24 站',166,121,17,turq,'left')
 txt(modes[run.diff],490,121,16,pencil,'center',600,145)
 for(let i=0;i<3;i++)stamp('spark',525+i*20,85-(i%2)*12,3)
 Object.entries(counts).forEach(([kind,n],i)=>{
 let x=705+i*86,[name,sign]=nodeInfo[kind]
 doodle(sign,x,77,2);txt(n,x+24,78,18,pen,'left')
 area(x-19,57,74,42,null,'本局经过 · '+name+' '+n+' 次')
 })
 stamp('heart',703,117,3);txt(run.hp+' / '+run.max,725,117,16,coral,'left')
 txt('护甲  '+run.shield,866,117,16,turq,'left')
 coin(1003,117,.9);txt(run.money,1023,117,16,pen,'left')
 btn('暂停',1128,66,84,47,pause,false,17)
 for(let layer=0;layer<2;layer++)for(let i=0;i<7;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(Math.abs(j-k)<=1){
 let chosen=run.trail[base+i]===j&&run.trail[base+i+1]===k,live=base+i+1===run.floor&&j===run.col
 if(!!layer===!!(live||chosen))trailLine(point(i,j),point(i+1,k),live,chosen,i*3+j*13+k)
 }
 if(chap===2){
 for(let j=0;j<3;j++)trailLine(point(7,j),[1191,357],false,run.trail[23]===j,j)
 if(run.floor===24){
 let over=area(1150,310,88,97,faceBoss,'进入最终战 · 灰泽满')
 dot(1191,357,36,over?'#ffc859':'#ffe197');scribble(1191,357,37,36,coral,4)
 stamp('spark',1216,318+3*Math.sin(t*4),3)
 }
 doodle('crown',1191,356,4)
 }
 for(let i=0;i<8;i++){
 let current=i+base===run.floor,x0=point(i,0)[0]
 if(current)rect(x0-22,159,44,24,'#ffd165',5)
 txt(String(base+i+1).padStart(2,'0'),x0,172,17,current?coral:pencil)
 for(let j=0;j<3;j++){
 let [x,y]=point(i,j),type=run.path[i+base][j],[name,sign]=nodeInfo[type],open=reachable(base+i,j),past=run.trail[base+i]===j,over=area(x-43,y-44,86,90,open?()=>visit(j):null,name+(open?' · 点击前往':''))
 let r=open?34:26
 dot(x,y,r+3,open?(over?'#ffcc64':'#ffe198'):paper)
 if(past){scribble(x,y,32,28,coral,3,i);doodle(sign,x,y,3);pixels(x+17,y+18,x+23,y+25,coral,4,2);pixels(x+23,y+25,x+34,y+9,coral,4,2)}
 else{
 if(open){scribble(x,y,36,34,turq,4,j);scribble(x+1,y-1,38,33,turq,2,2);stamp('spark',x+32,y-27+Math.sin(t*4)*3,3)}
 doodle(sign,x,y,open?3.5:3,base+i<run.floor?.34:1)
 }
 if(open){rect(x-43,y+38,86,23,turq,4);txt(name,x,y+50,15,cream)}
 }}
 if(chap>0)btn('‹ 上一层',75,562,113,37,()=>turnLeaf(chap-1),false,16)
 if(review){
 btn('下一层 ›',204,562,114,37,()=>turnLeaf(chap+1),false,16)
 btn('返回当前路线',993,548,188,39,()=>turnLeaf(live),true,17)
 }
 else if(run.floor===24)btn('回到养殖房间   ›',443,549,395,52,faceBoss,true)
 else{
 pixels(chap>0?213:82,572,578,570,'#d99873',2);pixels(700,571,1201,573,'#d99873',2)
 txt('选择圈出的房间  ›',1095,566,16,turq)
 }
 Object.values(nodeInfo).slice(0,5).forEach(([name,sign],i)=>{let x=[90,266,435,711,842][i];doodle(sign,x,621,2);txt(name,x+23,622,16,pen,'left')})
 btn('装备与天赋   '+kb('bag'),980,589,216,48,()=>tab=true,false,17)
}
