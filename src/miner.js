// 下水道检修鼠。独立像素图层，矿灯、胡须、耳朵与四步跑动。
const minerInk={
 k:'#221b24',d:'#4a2928',b:'#78402b',m:'#a75a2e',r:'#cc7d42',t:'#e9aa62',
 f:'#ffdc9e',p:'#f69875',s:'#bb5a52',g:'#176063',a:'#40aea1',l:'#99ead0',
 y:'#f9ad23',o:'#d46b16',e:'#ffdd55',w:'#fff8d7',u:'#89989b'
}
const mouseCoat=[
 '........kkkkkkkk....',
 '......kktrrrrrrrkk..',
 '....kktrrrrrrrrmmmk.',
 '...ktrrmmmmmmmmmmmkk',
 '..ktrrmmmmmmmmmmbbbk',
 '.ktrrmmmmmmmmmmmbbbk',
 '.krmmmmmmmbbbbbbbbbk',
 'krmmmbbbbbbdddfffffk',
 'kmmmbbbbbbdfffffffkk',
 'kbbbbbbbbdffffffkk..',
 '.kbbbbbbdfttttkk....',
 '..kkdddddkkkkk......',
 '....kkkkk...........'
]
const mouseHead=[
 '....kkkkkkkkk.......',
 '..kkrttttttrrkk.....',
 '.ktrrrrrrrrrrrrk....',
 'ktrrrmmmmmmmmmmrk...',
 'krrrmmmmmmmmmmmrrk..',
 'krrmmmmbbmmkkkmmrtkk',
 'krmmmmmmmmkwkkmftffk',
 '.kmmmmmmmmkkkkfffffk',
 '.kbmmttrmmkkkfffffkkkk',
 '..kbbssprrffftffffkppk',
 '...kbbrrftffffffkkksk',
 '....kbbtffffffkk..kkk',
 '.....kkkttttkk......',
 '........kkkk........'
]
const mouseEar=['..kkkkk..','.ktrrrrk.','ktrsssbrk','krspppsrk','krsppsbrk','krspsbrmk','.krsbrmk.','..krrmk..','...kkk...']
const mouseHelmet=[
 '......kkkkkkkkk.....',
 '....kkwweeeeeeykk...',
 '...kweeeeyyyyyyyyk..',
 '..kweeyyyyykkkkkkk..',
 '.kweeyyyyykglllllgk.',
 '.keeyyyyykglkkkkklgk',
 'kggggggggkgkeyeewkgk',
 'kalaaaagakgkwwwwykgk',
 'kgddddddgkglkwwwklgk',
 '.kyyyyyyyokglkkklgk.',
 '.kooooooookkgggggkkk',
 '..kkkkkkkkkkkkkkkkkk'
]
function minerMouse(x,y,face,phase,charging){
 let frame=Math.floor(phase*10)%4,foot=[-2,0,2,0][frame],rise=charging?1:[0,-1,0,1][frame]
 at(Math.round(x),Math.round(y),()=>{
 function put(x,y,w,h,f){c.fillStyle=minerInk[f];c.fillRect(x,y,w,h)}
 function layer(rows,x,y){
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]!=='.')put(x+i,y+j,1,1,rows[j][i])
 }
 for(let line=0;line<2;line++)for(let j=0;j<13;j++){
 let yy=Math.round(6+2*Math.sin(phase*9+j*.47)-j*.31)
 if(!line)put(-10-j,yy-1,3,3,'k')
 else put(-10-j,yy,2,1,j%4?'p':'s')
 }
 for(let dir of [-1,1]){
 let x0=dir*6+foot*dir-3
 put(x0,8,7,4,'k');put(x0+1,9,4,2,'s');put(x0+4,10,3,1,'p')
 }
 layer(mouseCoat,-13,-4+rise)
 layer(['kkkkkk..','kllllgk.','kaaggagk','kgkkkgak','kgkykgak','kggggagk','.kaaaagk','..kkkkk.'],-13,-5+rise)
 layer(mouseHead,-6,-4+rise)
 layer(mouseHelmet,-7,-12+rise)
 layer(mouseEar,-9,-8+rise)
 put(9,4+rise,1,1,'d');put(11,3+rise,1,1,'d')
 put(9,5+rise,3,1,'d');put(10,6+rise,2,1,'t')
 put(16,4+rise,2,1,'f');put(17,3+rise,2,1,'f')
 put(15,7+rise,3,1,'t')
 if(charging||frame===1){
 put(15,-6+rise,charging?6:2,1,'e');put(16,-6+rise,1,1,'w')
 if(charging){put(15,-9+rise,3,1,'e');put(18,-10+rise,2,1,'e');put(15,-3+rise,3,1,'e')}
 }
 },0,face*2,2)
}
