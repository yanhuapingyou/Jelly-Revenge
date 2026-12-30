const canvas=document.getElementById('game'),c=canvas.getContext('2d'),img={},W=1280,H=720,TAU=Math.PI*2,
ink='#102839',cream='#fff4d6',gold='#ffbf56',mint='#75efcb',ice='#85d9ff',red='#ff8277',dim='#acc8d0',white='#fffefa',dark='#081b28',font='"Microsoft Yahei","PingFang SC",sans-serif';
const rnd=(a,b)=>a+Math.random()*(b-a),int=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[int(0,a.length-1)],mixList=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},
clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),hit=(x,y,w,h)=>mx>=x&&mx<=x+w&&my>=y&&my<=y+h;
let scene='home',prev='',t=0,st=0,mx=-1,my=-1,keys={},hold=false,buttons=[],run=null,b=null,modal=null,tip='',notice='',nt=0,sel=0,diff=2,tab=false,vol=.4,ac,story,storyT,storyEnd,flash=0,shake=0,stats,saveOK=true;
const slot='jelly.homecoming.v2';
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{saveOK=false}}
vol=read('hz.volume')??.4
function save(){write(slot,run)}
function sfx(f=440,d=.08,type='sine',end=f*1.35,g=.1){
 if(!vol||!ac||ac.state!=='running')return
 let o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime
 o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(end,n+d)
 a.gain.setValueAtTime(g*vol,n);a.gain.exponentialRampToValueAtTime(.0001,n+d)
 o.connect(a);a.connect(ac.destination);o.start();o.stop(n+d)
}
function go(s){if(s==='map')historyPage=null;scene=s;st=0;hold=false;buttons=[];modal=null;tab=false;nt=0;shake=0}
function toast(q,d=2){notice=q;nt=d}
function shape(f,s,l=2){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
function rect(x,y,w,h,f,r=0,s,l){c.beginPath();let d=Math.min(r>=6?5:r>=3?3:0,Math.max(0,w/2),Math.max(0,h/2));if(!d)c.rect(x,y,w,h);else{c.moveTo(x+d,y);for(let [a,b]of [[w-d,0],[w-d,d],[w,d],[w,h-d],[w-d,h-d],[w-d,h],[d,h],[d,h-d],[0,h-d],[0,d],[d,d],[d,0]])c.lineTo(x+a,y+b);c.closePath()}shape(f,s,l)}
function oval(x,y,rx,ry,f,s,l){c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,TAU);shape(f,s,l)}
function dot(x,y,r,f,s,l){oval(x,y,r,r,f,s,l)}
function line(x,y,X,Y,s,l=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);shape(null,s,l)}
function poly(p,f,s,l=2){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();shape(f,s,l)}
function txt(v,x,y,size=20,color=white,align='center',weight=700,max=1200,stroke=null,l=4,fam=font){
 c.font=weight+' '+size+'px '+fam;c.textAlign=align;c.textBaseline='middle'
 if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.strokeText(v,x,y,max)}
 c.fillStyle=color;c.fillText(v,x,y,max)
}
function at(x,y,fn,a=0,s=1,sy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);fn();c.restore()}
function alpha(v,fn){c.save();c.globalAlpha*=clamp(v,0,1);fn();c.restore()}
function grad(y,y2,...colors){let g=c.createLinearGradient(0,y,0,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function glow(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');dot(x,y,r,g)}
function art(k,x=0,y=0,w=W,h=H){if(img[k])c.drawImage(img[k],Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function shade(a=.64){rect(0,0,W,H,'rgba(3,14,25,'+a+')')}
function panel(x,y,w,h,f='#102b39f7',s='#40707b',r=20){rect(x,y+6,w,h,'#020f1b88',r);rect(x,y,w,h,f,r,s,2);rect(x+10,y+2,w-20,2,'#ffffff0a',1)}
function area(x,y,w,h,fn,hint,rad=0){
 let over=rad?Math.hypot(mx-x-w/2,my-y-h/2)<rad:hit(x,y,w,h)
 if(fn)buttons.push({x,y,w,h,fn,over,rad})
 if(over&&hint)tip=hint
 return over
}
function btn(label,x,y,w,h,fn,accent=false,size=21,hint=''){
 let on=area(x,y,w,h,fn,hint)&&!!fn
 let col=accent===true?gold:accent
 let yy=y-(on?2:0)
 rect(x,yy+4,w,h,col?'#914926':'#041825',13)
 rect(x,yy,w,h,!fn?'#243543':col?(on?cream:col):(on?'#2a5460':'#183b49'),13,!fn?'#385360':col?cream:on?mint:'#568692',2)
 txt(label,x+w/2,yy+h/2,size,!fn?'#8398a4':col?ink:on?mint:white,'center',800,w-14)
}
function bar(x,y,w,h,p,col,bg='#041726'){
 rect(x,y,w,h,bg,h/2);if(p>0)rect(x+2,y+2,(w-4)*Math.min(1,p),h-4,col,h/2)
}
function dialog(title,body,choices){modal={title,body,choices};hold=false}
function drawDialog(){
 shade(.66);buttons=[];tip=''
 let {title,body,choices}=modal,lines=body.split('|'),width=Math.max(620,choices.length*190+50)
 panel(640-width/2,203,width,313,'#0e2837',gold)
 txt(title,640,259,30,gold)
 lines.forEach((q,i)=>txt(q,640,350+(i-(lines.length-1)/2)*32,20,cream,'center',500,width-60))
 let w=(width-60)/choices.length
 choices.forEach(([v,f,disabled],i)=>btn(v,640-width/2+35+i*w,427,w-10,56,disabled?null:()=>{modal=null;buttons=[];f?.()},i===0&&!disabled,19))
}
function dust(n=55){for(let i=0;i<n;i++){let x=(i*157+18*Math.sin(t*.4+i))%W,y=H-(i*331+t*(6+i%7))%H;alpha(.42+.27*Math.sin(t*2+i),()=>dot(x,y,i%3+1,i%4?mint:gold))}}
function coin(x,y,s=1){at(x,y,()=>{dot(0,0,11,'#e38927','#6d3e2a');dot(0,-1,9,gold,'#ffe599');line(0,-5,0,3,'#a86926',3)},0,s)}
function cash(x,y){coin(x,y);txt(run.money,x+18,y,20,gold,'left',700,76)}
function addMoney(v){run.money+=Math.round(v*(run.color===5?1.25:1)*(1+stat(6)/100))}
function changeHP(v){run.hp=clamp(run.hp+v,0,run.max)}
function amount(v){return Math.ceil(run.max*v)}
function rank(name){return run?.skills[name]||0}
function rustle(pan,len=1.25,crack=false){
 if(!ac||!vol)return
 let buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),samples=buf.getChannelData(0),noise=0
 for(let i=0;i<samples.length;i++){
 let a=i/samples.length
 noise=noise*.91+(Math.random()-.5)*.09
 samples[i]=crack?(Math.random()-.5)*Math.exp(-4*a)*Math.abs(Math.sin(22*a)):noise*Math.sin(Math.PI*a)*(.65+.35*Math.sin(11*a))
 }
 let channel=ac.createStereoPanner(),gain=ac.createGain(),source=ac.createBufferSource()
 gain.gain.value=vol;channel.pan.value=pan;source.buffer=buf;source.connect(channel);channel.connect(gain);gain.connect(ac.destination);source.start()
}
