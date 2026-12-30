// Room layout uses a per-room seed. Coordinates are arena pixels.
function setTerrain(){
 const r=run.room
 let seed=r.seed??=int(1,2147483646)
 function roll(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
 const normal=b.id<0,shrink=normal?roll(4):0
 b.left=44+shrink*43;b.right=W-b.left
 b.top+=normal?roll(3)*24:0
 b.bottom=672-(normal?roll(3)*15:0)
 b.blocks=[];b.debris=[];b.navRev=0
 const add=(type,cx,cy,w,h)=>{
 let max=type==='crate'?Math.round(38+run.floor*3):Infinity
 b.blocks.push({type,x:cx-w/2,y:cy-h/2,w,h,max,hp:max,hit:0})
 }
 function box(x,y){add('crate',x,y,54,54)}
 function wall(x,y,v=false){add('wall',x,y,v?56:128,v?103:52)}
 function rail(x,y,v=false){add('rail',x,y,v?24:124,v?102:23)}
 let dx=roll(2)?1:-1,cy=Math.round((b.top+b.bottom)*.5),span=b.right-640
 if(normal){
 const sx=dx*Math.round(span*.54)
 let a=roll(4)
 if(a===0){wall(640-sx,cy-72,true);rail(640+sx,cy+78,true);box(640+sx,cy-95);box(640-sx,cy+110);box(640,cy-100)}
 if(a===1){wall(640-sx,cy+65);wall(640+sx,cy-70);rail(640,cy-117);box(640-sx,cy-102);box(640+sx,cy+110)}
 if(a===2){rail(640-sx,cy-63);rail(640+sx,cy+70);wall(640,cy-105);box(640-sx,cy+92);box(640+sx,cy-93)}
 if(a===3){wall(640-sx,cy,true);rail(640+sx,cy,true);box(550,cy-112);box(730,cy-112);box(798,cy+114);box(482,cy+114)}
 }else if(b.id===0){rail(263,413,true);rail(1017,413,true);box(342,570);box(939,570)}
 else if(b.id===1||b.id===7){wall(213,412);wall(1067,412);box(429,561);box(851,561)}
 else if(b.id===2){rail(374,476);rail(906,293);box(376,283);box(904,509)}
 else if(b.id===3){rail(454,363,true);rail(826,363,true);box(242,526);box(1038,526)}
 else if(b.id===4){wall(346,306);rail(908,431);box(357,513);box(914,240)}
 else if(b.id===5){box(153,362);box(1127,362);rail(640,278)}
 else if(b.id===6){wall(339,350);rail(941,350);box(330,550);box(950,550)}
 if(r.egg!=null)b.egg={x:roll(2)?b.left+46:b.right-46,y:roll(2)?b.top+34:b.bottom-46,id:r.egg}
}
function clampRoom(a){
 let r=Math.min(a.r||15,42)
 a.x=clamp(a.x,b.left+r,b.right-r);a.y=clamp(a.y,b.top,b.bottom-r)
}
function inside(a,o,r=a.r||15){return a.x>o.x-r&&a.x<o.x+o.w+r&&a.y>o.y-r&&a.y<o.y+o.h+r}
function freePlace(a){
 clampRoom(a)
 for(let o of b.blocks)if(inside(a,o)){
 let x=o.x-a.r,X=o.x+o.w+a.r,y=o.y-a.r,Y=o.y+o.h+a.r
 let opts=[{x,y:a.y},{x:X,y:a.y},{x:a.x,y},{x:a.x,y:Y}]
 opts=opts.filter(p=>p.x>=b.left+a.r&&p.x<=b.right-a.r&&p.y>=b.top&&p.y<=b.bottom-a.r&&!b.blocks.some(q=>inside(p,q,a.r)))
 let best=opts.sort((p,q)=>dist(a,p)-dist(a,q))[0];if(best){a.x=best.x;a.y=best.y}
 }
}
function slide(a,dx,dy){
 const count=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/9)||1
 for(let i=0;i<count;i++){
 a.x+=dx/count;clampRoom(a)
 for(let o of b.blocks)if(inside(a,o))a.x=dx>0?o.x-a.r:o.x+o.w+a.r
 a.y+=dy/count;clampRoom(a)
 for(let o of b.blocks)if(inside(a,o))a.y=dy>0?o.y-a.r:o.y+o.h+a.r
 }
}
function blocked(a,e,rad=0,body=false){
 let nearest=null,f=Infinity
 for(let o of b.blocks){
 if(!body&&o.type==='rail')continue
 let dx=e.x-a.x||.000001,dy=e.y-a.y||.000001
 let left=(o.x-rad-a.x)/dx,right=(o.x+o.w+rad-a.x)/dx,up=(o.y-rad-a.y)/dy,down=(o.y+o.h+rad-a.y)/dy
 let lo=Math.max(0,Math.min(left,right),Math.min(up,down)),hi=Math.min(1,Math.max(left,right),Math.max(up,down))
 if(lo<=hi&&lo<f){nearest=o;f=lo}
 }
 return nearest
}
function routeAngle(a,e,dt){
 let r=a.r-.2
 if(!blocked(a,e,r,true))return angle(a,e)
 if(a.navAt>b.time&&a.node&&dist(a,a.node)>7&&a.rev===b.navRev)return angle(a,a.node)
 // Visibility graph over expanded corners. The nearest reachable corner
 // is still useful when the player hugs a wall more closely than a monster can.
 let nodes=[a,e]
 for(let o of b.blocks)for(let x of [o.x-r-4,o.x+o.w+r+4])for(let y of [o.y-r-4,o.y+o.h+r+4])
 if(x>=b.left+r&&x<=b.right-r&&y>=b.top&&y<=b.bottom-r&&!b.blocks.some(w=>inside({x,y},w,r)))nodes.push({x,y})
 let cost=nodes.map(()=>Infinity),via=[],seen=[],best=0;cost[0]=0
 for(let n=0;n<nodes.length;n++){
 let i=-1
 for(let j=0;j<nodes.length;j++)if(!seen[j]&&cost[j]<(i<0?Infinity:cost[i]))i=j
 if(i===-1)break
 seen[i]=true
 if(i===1){best=1;break}
 if(dist(nodes[i],e)<dist(nodes[best],e))best=i
 for(let j=1;j<nodes.length;j++){
 if(seen[j])continue
 let d=cost[i]+dist(nodes[i],nodes[j])
 if(d<cost[j]&&!blocked(nodes[i],nodes[j],r,true)){cost[j]=d;via[j]=i}
 }}
 while(via[best])best=via[best]
 a.rev=b.navRev;a.navAt=b.time+.23;a.node=nodes[best]||e
 return best?angle(a,a.node):angle(a,e)
}
function smashCrate(o,n){
 if(o.type!=='crate'||o.hp<=0)return
 o.hp-=n;o.hit=.1;sfx(134,.1,'square',67,.045)
 if(o.hp>0)return
 b.blocks=b.blocks.filter(k=>k!==o);b.navRev++
 for(let i=0;i<12;i++)b.debris.push({x:o.x+27,y:o.y+24,vx:rnd(-135,135),vy:rnd(-140,30),life:rnd(.22,.5)})
 addMoney(2);fx(o.x+27,o.y,'+2',gold)
}
function clipShot(q,old,ours){
 let obstacle=blocked(old,q,Math.min(q.r,10))
 if(obstacle){
 smashCrate(obstacle,ours?q.d:q.n*1.7)
 if(ours&&q.bounce>0){
 q.bounce--;q.hits.clear();q.d*=1+.15*rank('三位物理老师')
 if(old.x<obstacle.x||old.x>obstacle.x+obstacle.w)q.vx*=-1
 else q.vy*=-1
 q.x=old.x;q.y=old.y
 }else q.life=0
 return true
 }
 return false
}
function terrainArt(){
 let x=b.left,y=b.top-25,r=b.right,d=b.bottom
 if(b.id===-1){
 rect(0,80,x,640,'#03121f98');rect(r,80,W-r,640,'#03121f98')
 rect(x,80,r-x,y-80,'#03121f88');rect(x,d,r-x,H-d,'#03121f98')
 rect(x,y,r-x,d-y,null,8,'#061e2b',9);rect(x+2,y+2,r-x-4,d-y-4,null,6,'#4a958e',3)
 for(let k=x+16;k<r-12;k+=62){rect(k,y-4,13,9,'#2a525e');rect(k,d-5,13,9,'#41616a')}
 }
 for(let o of b.blocks){
 let {x,y,w,h}=o;rect(x+5,y+7,w,h,'#03152176',5)
 if(o.type==='wall'){
 rect(x-2,y-15,w+4,h+18,'#122438',5)
 let n=w>80?3:1,m=h>70?4:2
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
 let l=x+Math.round(i*w/n),u=y-13+Math.round(j*h/m),ww=Math.floor(w/n)-2,hh=Math.floor(h/m)-2
 rect(l,u,ww,hh,(j+i)%2?'#52717c':'#49636f')
 rect(l,u,ww,4,'#98b5ac');rect(l+3,u+5,ww-6,4,'#678c8c');rect(l+6,u+hh-6,9,3,'#304657')
 }
 rect(x,y+h-14,w,14,'#263c50');rect(x+2,y+h-14,w-4,3,'#456679')
 for(let i=0;i<n;i++)rect(x+i*w/n,y+h-14,3,13,'#122438')
 for(let i=0;i<3;i++)rect(x+7+i*7,y-16,8,5+(i%2)*6,i===1?'#649448':'#95b960')
 }else if(o.type==='rail'){
 const vert=w<h
 at(x+(vert?w:0),y,()=>{
 let len=vert?h:w
 for(let j of [2,15]){rect(0,j,len,7,'#3d2927');rect(1,j+1,len-2,3,'#d2955a')}
 for(let i=0;i<5;i++){
 let dx=Math.round((len-12)*i/4)
 rect(dx,-8,13,35,'#2d2232');rect(dx+2,-6,9,28,'#ae6942');rect(dx+2,-6,9,6,'#ffce82');rect(dx+4,4,4,4,'#6b4038')
 }
 },vert?Math.PI/2:0)
 }else{
 rect(x,y-7,w,h+8,'#412339',4);rect(x+3,y-4,w-6,h-3,o.hit>0?'#fff4a6':'#bf693d')
 for(let j=0;j<4;j++){rect(x+6+11*j,y+2,9,39,'#8d4934');rect(x+6+11*j,y+2,2,39,'#aa6135')}
 for(let j=0;j<10;j++){rect(x+4+j*4,y+2+j*4,7,7,'#f5af54');rect(x+4+j*4,y+38-j*4,7,7,'#e69a4e')}
 for(let j of [-4,40])rect(x+4,y+j,46,5,'#ffcf84')
 if(o.hp<o.max)bar(x,y-18,54,6,o.hp/o.max,gold)
 }}
 for(let o of b.debris)rect(o.x,o.y,6,6,'#f7ad5a')
}
function petPosition(){
 let {x,y}=b.p
 for(let [dx,dy] of [[-46,-28],[45,-28],[0,39],[0,-44]]){
 let pet={x:x+dx,y:y+dy}
 if(pet.x>b.left&&pet.x<b.right&&pet.y>b.top&&pet.y<b.bottom&&!blocked(b.p,pet,7))return pet
 }
 return {x,y}
}
