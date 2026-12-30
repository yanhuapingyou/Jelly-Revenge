// 真正按像素格绘制角色、符号和动画，UI 文案保留屏幕分辨率。
const pxPal={k:'#182139',h:'#fffbdf',d:'#515283',b:'#5d9cdc',c:'#b3f4ff',g:'#57c49a',p:'#cc8bff',v:'#915db5',r:'#eb4d56',o:'#ec823e',y:'#ffd75b',w:'#9a5040',s:'#ffd7ba'}
const pixelIcons={
sword:['..........kkk','.........khck','........khcbk','.......khcbk','......khcbk','..kk.khcbk','..kykhcbk','...kycbk','....kok','...kwkyk','..kwk.kk','kkyk','kkk'],
skull:['.k.........k','krk..kkk..krk','korkkrrrkkrok','.krohhhhhor k'.replace(' ',''),'.krhhhhhhhrk','.khhkkhkkhhk','.khkrkkkrkhk','.khkrkhkrkhk','..khhhrhhhk','...kshhhsk','...khkhkhk','....kkkkk'],
store:['...kkkkkkk...','..kyyhhhyyk..','..kkkkkkkkk..','.krhrrhrrhrk.','krhhrrhrrhhrk','krhhrrhrrhhrk','.kwkwwkwwkwk.','.kshhhsssssk.','.kskkksccksk.','.kskwksbbksk.','.kskyksssssk.','.kkkwkkkkkkk.'],
fire:['......k......','.....kgk.....','....kggk.....','....kgcgkk...','..kkgcchkgk..','..kgcchhcgk..','.kgcchhhccgk.','.kgcchhhhcgk.','..kgghhhggk..','..kkgggggkk..','.kwwkkkkkwwk.','kyywwwwwwwyyk','kkkkkkkkkkkkk'],
mystery:['...kkkkkk....','..kppppppk...','.kphhhhpppk..','.khpkkkvppk..','.kkk..kvppk..','.....kpppk...','....kpppk....','....kppk.....','....kvvk.....','....kkkk.....','....kppk.....','....kvvk.....','....kkkk.....'],
crown:['......k......','.....krk.....','.k...kyk...k.','kyk.khyhk.kyk','kyykyyryykyyk','koyyyrrryyyok','.koyyyryyyok.','.koyyyyyyyok.','.kkkkkkkkkkk.','.kyhooroohyk.','.kkkkkkkkkkk.'],
coil:['.....kk....','....kck....','...kck..kk.','..kcckkkck.','..kcccbbk..','...kkcck...','....kck....','..kkkykkk..','.kbbbbbbbk.','.khhhhhhhk.','.kdddddddk.','..kkkkkkk..'],
drill:['........kkk','.......kchk','......kccbk','.....khcbk.','....kccbk..','...kccbk...','..kkbbk....','..kykk.....','.kwkyk.....','kwk.kk.....','kk.........'],
moss:['....kkkk....','....kggk....','....khgk....','..kkkyykk...','.kghhhhhgk..','kgghggggggk.','kgggkgggggk.','kggkkkggggk.','kgggkgkgdgk.','.kdggggddk..','..kkkkkkk...'],
heart:['.rr..rr.','rhrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...'],
spark:['..h..','..y..','hyyyh','..y..','..h..'],
fish:['...kkk....','..koook..k','.kohhookok','kohkoyyo kk'.replace(' ',''),'.koooookok','..kkkkk..k'],
leaf:['....ggg','...ghgg','..ghgg.','.gggg..','gg..ggg','g..ghg.','gggg...','g......']
}
function stamp(id,x,y,s=2){
 let rows=pixelIcons[id];if(!rows)return
 let left=Math.round(x-rows[0].length*s/2),top=Math.round(y-rows.length*s/2)
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
 let f=pxPal[rows[j][i]];if(f){c.fillStyle=f;c.fillRect(left+i*s,top+j*s,s,s)}}
}
const jellyPals=[
 ['#743737','#e16c34','#ffb444','#ffdb74','#fff4af'],
 ['#24594f','#2ea16e','#76df96','#acf7ae','#ecffba'],
 ['#2b446e','#3f8dc7','#77d5ed','#a3f6f9','#ddffff'],
 ['#53376b','#9a63b3','#ce98f1','#f5caff','#fff4e0'],
 ['#803343','#d8404c','#ff7066','#ffa18b','#fff6bb'],
 ['#7a492d','#d49934','#ffe462','#fff6a3','#fff9cf'],
 ['#777c80','#000000','#030303','#101010','#393939']]
function blob(x,y,z,id,mood='',bounce=0,hat=id===6,scarf=true){
 let [edge,lo,mid,hi,light]=jellyPals[id],fr=Math.floor(t*9)%8,blink=Math.floor(t*8+x*.001)%31===29
 let s=z<1?Math.max(1,z*1.6):Math.round(z*1.6),w=Math.round(bounce*10),h=Math.round(bounce*12)+[0,0,1,1,1,0,0,0][fr]
 let fg=id===6?'#fff8e0':'#3c2637',off=Math.round(y+18*z)
 function box(i,j,a,d,f){c.fillStyle=f;c.fillRect(Math.round(x+i*s),Math.round(off+j*s),Math.ceil(a*s),Math.ceil(d*s))}
 box(-15,-1,30,3,'#0819314f')
 let H0=24-h
 for(let j=0;j<H0;j++){
 let iy=Math.min(23,Math.floor(24*j/H0)),r=[9,11,12,12,13,13,13,13,14,14,14,15,15,15,15,15,15,15,15,15,14,13,11,8][iy]+w
 let gap=[6,5,4,3,2,1][iy]||0
 for(let dir of [-1,1]){
 let stripe=(a,b,col)=>{if(b>a)box(dir===-1?-b:a,j-H0,b-a,1,col)}
 stripe(gap,r,edge)
 if(iy>0&&iy!==23)stripe(gap+(gap?1:0),r-1,iy<4?hi:lo)
 if(iy>1&&iy<22)stripe(gap+(gap?2:0),r-2,iy<5?light:iy<9||iy>=19?hi:mid)
 if(iy===21)stripe(3,r-3,light)
 }}
 let H=H0-10
 box(-11,-H-3,2,3,'#fff6da');box(-10,-H-4,4,2,'#fffcec');box(-4,-H-2,2,1,light)
 for(let dir of [-1,1]){
 let a=dir*6-1,j=-H+2
 if(mood==='love')stamp('heart',x+(a+1)*s,off+(j+1)*s,Math.max(1,Math.round(s*.62)))
 else if(blink||mood==='happy'||mood==='hurt'){box(a-1,j+1,4,1,fg);box(a+(mood==='hurt'?dir:0),j,2,1,fg)}
 else{box(a,j,2,4,fg);box(a,j,1,1,'#fff9ee');if(mood!=='sad')box(a+(dir<0?-1:1),j-1,2,1,fg)}
 box(dir*9-2,j+4,4,1,id===6?'#787878':'#ed7d75')
 if(mood==='sad')box(a,j+4,2,3+(fr%3),ice)
 }
 box(-2,-H+5,4,1,fg);box(-3,-H+4,1,1,fg);box(2,-H+4,1,1,fg)
 if(scarf){box(-12,-4,24,2,'#a53645');box(-11,-4,21,1,'#f65c49')
 for(let n=0;n<5;n++)box(11+n*2,-5-Math.round(1.4*Math.sin(fr*.75+n*.8)),2,3,n%2?'#db4246':'#fc6946')}
 if(hat){for(let j=0;j<=10;j++){let r=j*2+1;box(-r,-H0-5+j,2*r,1,'#14132c');if(j>0&&j!==10){box(-r+2,-H0-5+j,r,1,'#cbdcee');box(0,-H0-5+j,r-2,1,'#8494aa');box(-j,-H0-5+j,2,1,white);box(j,-H0-5+j,1,1,'#4e6278')}}}
}
function girl(id,x,y,h,flip=false){
 let actor=img['girl'+id],s=actor.width,u=Math.floor(t*8)%12
 let off=[0,0,-1,-1,-1,0,0,0,1,1,0,0][u],angry=id===3
 let foot=Math.round(.72*s),delta=angry?[0,1,0,-1][u%4]:off
 at(Math.round(x),Math.round(y),()=>{
 c.save();c.translate(-h/2,-h);c.scale(h/s,h/s)
 c.drawImage(actor,0,foot,s,s-foot,0,foot,s,s-foot)
 c.drawImage(actor,0,0,s,foot,angry?delta:0,delta,s,foot+1)
 if(id===2&&u%3===0){c.fillStyle='#b3374a';c.fillRect(Math.round(s*.48),Math.round(s*.405)+delta,Math.round(s*.045),2)}
 c.restore()
 if(id===5&&h>100)for(let d of [-1,1]){
 let a=(t*1.6+(d+1)*.18)%1
 rect(d*h*.103-h*.009,h*(-.64+a*.12),h*.017,h*.019,ice)
 }
 },0,flip?-1:1,1)
}
let logoTexture
function titleLogo(){
 if(!logoTexture){
 const sheet=document.createElement('canvas');sheet.width=158;sheet.height=52
 const d=sheet.getContext('2d');d.font='900 35px "Microsoft YaHei", sans-serif';d.textAlign='center';d.fillStyle='#fff';d.fillText('一颗小冻',79,39)
 let data=d.getImageData(0,0,158,52).data;d.clearRect(0,0,158,52)
 for(let [dx,dy,col] of [[0,3,'#071827'],[2,2,'#071827'],[-2,1,'#071827'],[0,2,'#913b2b'],[0,1,'#df6d30'],[0,0,null]]){
 for(let j=0;j<52;j++)for(let i=0;i<158;i++)if(data[(j*158+i)*4+3]>112){d.fillStyle=col||(j<22?'#fff8d4':j<32?'#ffe69a':'#ffce6b');d.fillRect(i+dx,j+dy,1,1)}
 }
 logoTexture=sheet
 }
 c.drawImage(logoTexture,63,99,474,156)
 rect(155,272,290,54,'#081e2e',7,'#fdc057',3)
 txt('重 返 冰 箱',300,299,28,cream)
 stamp('spark',184,298,3);stamp('spark',416,298,3)
 for(let i=0;i<8;i++)if(Math.floor(t*3+i)%5<2)stamp('spark',783+Math.cos(23*i)*200,241+Math.sin(72*i)*92,2)
}
function movieSprites(){
 if(!story.length)return
 let text=story[0][1],p=storyT/story[0][0]
 if(text.startsWith('一下、')){let f=p*5%1;if(f<.46)for(let i=0;i<9;i++){let a=i*2.4;rect(470+f*190*Math.cos(a),430+f*177*Math.sin(a),8,8,i%2?gold:cream)}}
 if(text.includes('嘟——')){for(let i=0;i<3;i++)rect(578+i*40,166,26,16,'#321d32bf');rect(569,182,152,19,'#321d3288')}
 if(text.includes('听她的话了')||text.includes('咔嚓'))for(let j=0;j<14;j++){let a=j*11+Math.floor(p*18)*.08,r=77+p*152;stamp('spark',(text.includes('咔嚓')?282:640)+Math.cos(a)*r,374+Math.sin(a)*r*.6,1+j%3)}
}
