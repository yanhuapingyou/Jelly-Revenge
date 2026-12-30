// 低分辨率透明精灵，按原生像素缓存。所有界面都使用相同的图稿。
const emblems=new Map()
function spriteTile(name,res,paint){
 if(emblems.has(name))return emblems.get(name)
 const tile=document.createElement('canvas');tile.width=tile.height=res
 const g=tile.getContext('2d')
 g.scale(res/100,res/100);g.lineJoin='round';g.lineCap='round'
 const path=(d,fill,col,w=1)=>{
 let shape=new Path2D(d)
 if(col){g.lineWidth=w;g.strokeStyle=col;g.stroke(shape)}
 if(fill){g.fillStyle=fill;g.fill(shape)}
 }
 const circle=(x,y,r,fill,col,w=1)=>{
 g.beginPath();g.arc(x,y,r,0,TAU)
 if(col){g.lineWidth=w;g.strokeStyle=col;g.stroke()}
 if(fill){g.fillStyle=fill;g.fill()}
 }
 const fade=(x,y,X,Y,...colors)=>{
 let z=g.createLinearGradient(x,y,X,Y)
 colors.forEach((v,j)=>z.addColorStop(j/(colors.length-1),v))
 return z
 }
 const pair=fn=>{fn();g.save();g.translate(100,0);g.scale(-1,1);fn();g.restore()}
 paint(path,circle,fade,pair,g)
 let data=g.getImageData(0,0,res,res)
 for(let i=3;i<data.data.length;i+=4)data.data[i]=data.data[i]<106?0:255
 g.putImageData(data,0,0)
 emblems.set(name,tile)
 return tile
}
function badgeAnchor(grade){
 return spriteTile('anchor'+grade,64,(path,circle,fade,pair,g)=>{
 const redTier=grade===3,purple=grade===2
 const [outer,base,low,mid,pale,light,shadow]=redTier?
 ['#632539','#982f36','#571820','#db5941','#ffd485','#fff9ed','#ffc8a1']:
 purple?['#47305e','#76469f','#3d2368','#ac75dc','#e0c4ff','#fff8ff','#d7c2ff']:
 ['#25366b','#475cba','#23307d','#639bfd','#9fcbff','#fcffff','#bedbff']
 // 绶带、舰轮或四角罗盘。
 pair(()=>{
 path('M23 62 L46 75 L24 97 L21 87 L9 90 Z',fade(16,93,35,69,mid,base,low),outer,2)
 path('M12 87 L25 75 L38 78 L20 85 Z',mid)
 if(redTier){
 for(let a of [-.63,-1.12,-1.48]){
 g.save();g.translate(50,52);g.rotate(a)
 path('M-4 -30 L-2 -47 H2 L4 -30Z',fade(-4,0,4,0,low,mid,base),outer,2)
 circle(0,-46,4,fade(-3,-49,2,-43,'#ed8274',base,low),outer,1)
 g.restore()
 }
 }
 })
 if(redTier){circle(50,5,4,mid,outer,2);path('M48 6H52L54 25H46Z',base,outer,2)}
 if(purple)path('M50 1L62 24H38Z M50 99L40 78H60Z',fade(42,0,58,0,mid,light,pale),outer,2)
 circle(50,49,39,fade(50,8,50,90,light,pale,base),outer,2)
 circle(50,49,37.5,fade(50,12,50,86,mid,base,low))
 circle(50,49,32,fade(50,24,50,80,low,base,mid),pale,1.3)
 circle(50,49,24,fade(24,37,78,68,mid,low,base,mid),outer,1.5)
 circle(50,49,21,null,mid,1.3)
 pair(()=>{
 if(purple||redTier){
 path('M25 27 L13 14 L32 23 Z',redTier?'#e5955d':mid,outer,1.4)
 path('M1 49 L27 32 L39 49 L23 60 Z',fade(1,45,37,42,pale,redTier?'#ef9b56':mid,base),outer,2)
 path('M1 49 L27 32 L37 48 Z',fade(1,48,35,41,light,pale,redTier?'#ef8c4b':mid))
 }
 if(redTier){
 path('M6 54Q4 63 17 77L28 68L30 54L17 50Z',fade(7,52,24,60,'#ffd08a','#f39a54','#9e3f2a'),outer,2)
 path('M10 56L19 51L14 65Z',pale)
 }else{
 for(let j=0;j<3;j++){
 g.save();g.translate(6+j*2,53+j*7);g.rotate(-j*.18)
 path('M1 0Q-2 10 9 14L15 14Q10 5 1 0Z',fade(3,1,10,14,light,shadow),outer,1.45)
 g.restore()
 }
 }
 })
 // 船锚的轮廓、金属亮面与中脊。
 let stem='M46 22H54L55 67Q66 66 73 57L67 55L84 43L87 65L82 62Q76 78 57 85L50 92L43 85Q24 78 18 62L13 65L16 43L33 55L27 57Q34 66 45 67Z'
 g.save();g.translate(0,2);path(stem,outer,outer,2);g.restore()
 path(stem,fade(32,31,71,79,shadow,light,light,shadow),outer,1.5)
 path('M50 27L50 91L56 84Q75 77 82 62L87 65L84 44L79 55Q71 71 53 74L53 29Z',fade(50,33,80,82,shadow,light,shadow))
 path('M46 32H50V82L45 74Z',light)
 path('M16 44L33 55L26 57L22 54Z M84 44L67 55L74 57L78 54Z',light)
 let beam='M26 25Q29 28 35 27L50 25L65 27Q71 28 74 25Q79 31 74 38L68 36L50 39L32 36L26 38Q21 31 26 25Z'
 path(beam,fade(50,25,50,39,light,light,shadow),outer,1.8)
 path('M27 29 L49 27 L50 33 L25 32 Z',light)
 circle(50,16,12,fade(42,8,52,25,light,light,shadow),outer,1.4)
 circle(50,16,5.3,fade(48,10,51,20,outer,mid),light,1.4)
 if(redTier)path('M50 3L57 9L50 6L43 9Z',light)
 })
}
function talentBadge(id,grade,x,y,size){
 if(grade===0||id===9){
 let god=id===9
 txt(god?'神':'白',x,y+size*.024,Math.round(size*.79),god?'#ffd05c':'#fffcf2','center',900,size,god?'#6c301c':'#263446',Math.max(1,size*.045))
 return
 }
 let tile=badgeAnchor(grade)
 c.drawImage(tile,Math.round(x-size/2),Math.round(y-size/2),size,size)
}
function yellowDuck(x,y,size,pose=0){
 const tile=spriteTile('duck'+pose,40,(path,circle,fade,pair,g)=>{
 let edge='#502635',yolk='#ffd637',shine='#fffa9c',shade='#f29722',beak='#ff7e26'
 // 翘尾和圆肚子连成一体，嘴朝右。冲刺时抬起翅膀。
 const body='M29 47 Q18 53 9 43 Q5 41 5 49 Q4 56 9 62 Q5 63 8 69 Q16 90 48 90 Q80 90 84 72 Q86 65 76 56 Q85 45 80 30 Q76 16 60 14 Q53 14 49 9 Q44 9 46 16 Q41 12 37 14 L40 20 Q24 28 29 47Z'
 path(body,fade(51,19,51,88,shine,yolk,yolk,'#ffc32b',shade),edge,7)
 path('M10 61Q16 83 45 83 Q77 84 83 66 Q83 85 51 89 Q18 90 10 61Z','#e88927')
 path('M31 45Q40 60 58 56 Q46 65 29 52 L16 57 L9 49 Q22 55 31 45Z','#f6a021')
 path('M31 41Q31 25 45 21 Q61 16 68 25 Q41 22 37 45Z',shine)
 path('M39 31L43 25L51 23L51 28L46 29L43 34L39 34Z','#fffde5')
 circle(37,37,2,'#fffcdd')
 path('M73 41Q79 39 82 43L94 44Q98 49 92 53L81 57L72 52Z',beak,edge,4)
 path('M75 43L92 45L89 48L74 47Z','#ffbc44')
 path('M74 49L89 51L78 52Z','#c55325')
 circle(63,37,5.3,'#391f2a');circle(64,35,1.9,'#ffffff')
 if(pose===2)path('M56 27L69 33',null,edge,3.7)
 path('M49 43H58L60 46L55 49H48L46 45Z','#ff9264')
 g.save();g.translate(38,64);g.rotate(pose===2?.48:pose?.22:0)
 path('M-17 -6 Q-5 -13 6 -9 Q16 -7 14 2 Q11 12 -3 10 Q-15 9 -17 -6Z',shade,'#d4771c',2)
 path('M-17 -7 Q-1 -3 4 -9 Q16 -11 14 0 Q9 10 -3 7 Q-14 5 -17 -7Z',yolk)
 path('M-12 -5L6 -10L11 -7L2 -5L-4 -1Z',shine)
 g.restore()
 path('M60 78L71 72L74 75L68 80L61 81Z',shine)
 })
 c.drawImage(tile,Math.round(x-size/2),Math.round(y-size/2),size,size)
}
