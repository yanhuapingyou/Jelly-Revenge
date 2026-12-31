let paused=false,last=0
function pause(){
 if(modal||['home','help','settings','choose','dead','guard','true'].includes(scene))return
 if(tab){tab=false;return}
 if(scene==='story'&&story[0][2]===orangeDrain){if(!paused)stopWater();else if(storyT>=.93)drainSound=waterNoise(ac,vol,storyT-.93)||true}
 paused=!paused;keys={};hold=false;buttons=[]
}
function pauseMenu(){
 shade(.74);buttons=[];tip=''
 panel(405,72,470,580);txt('暂停',640,136,32,gold)
 btn('继续游戏',471,198,338,53,pause,true)
 btn('装备与天赋',471,273,338,50,()=>{paused=false;tab=true})
 btn('音效  '+Math.round(vol*100)+'%   ›',471,344,163,48,()=>volume(vol>=1?-1:.2),false,17)
 btn('音乐  '+(musicLevel?Math.round(musicLevel*100)+'%':'关')+'  ›',648,344,161,48,()=>musicChange(musicLevel>=1?0:Math.min(1,musicLevel+.2)),false,17)
 btn('成就簿',471,478,163,42,()=>showAlbum(true),false,17)
 btn('全屏',648,478,161,42,full,false,17)
 btn('按键设置',471,414,338,50,()=>configure(true),false,18)

 btn('返回标题',471,528,338,51,()=>{paused=false;stored=read(slot);go('home')})
 txt(saveOK?'重新进入时从房间开头或结算继续':'此浏览器禁用了存档',640,609,15,dim)
}
const screens={home,choose,help,settings,map,battle,rest,event:encounter,shop,reward,story:film,cup:cupRoom,smash,dead:ending,guard:ending,true:ending}
function step(dt){
 if(configOpen||paused||tab||modal||album)return
 if(badgeAlerts.length&&scene!=='battle'&&(badgeAlerts[0].left-=dt)<=0)badgeAlerts.shift()
 t+=dt;st+=dt;shake=Math.max(0,shake-dt*38);flash=Math.max(0,flash-dt);nt-=dt
 if(scene==='true')endTick()
 else if(scene==='battle')tickBattle(dt)
 else if(scene==='story'){storyT+=dt;if(story[0][2]===orangeDrain&&storyT>=.93&&!drainSound)drainSound=waterNoise(ac,vol)||true;if(storyT>=story[0][0])advanceStory()}
}
function paint(){
 buttons=[];tip='';c.imageSmoothingEnabled=false;c.lineCap='square';c.lineJoin='miter';rect(0,0,W,H,dark)
 screens[scene]();if(scene==='story')movieSprites()
 if(scene==='battle'&&b.wishing)wishPanel()
 if(paused)pauseMenu();else if(tab)bag()
 if(modal)drawDialog()
 if(configOpen)controlsPanel()
 trophyToast();if(album)drawAlbum()
 mixTune()
 if(nt>0&&!(scene==='battle'&&(b.wishing||b.id===5))&&!album&&!configOpen&&!modal&&!paused&&!tab){
 let w=Math.min(920,notice.length*21+60),y=scene==='battle'?103:672
 rect(640-w/2,y-20,w,41,dark,13,gold,1);txt(notice,640,y,18,cream)
 }
 if(tip){
 let w=tip.length*17+32,x=clamp(mx,8,W-w-8),y=my>630?my-56:my+25
 rect(x,y,w,38,'#031622',10,'#8bafb6',1);txt(tip,x+w/2,y+19,16,cream)
 }
 canvas.style.cursor=buttons.some(v=>v.over)?'pointer':scene==='battle'&&!b.wishing?'crosshair':'default'
}
function frame(now){
 let dt=Math.min(.1,(now-last)/1000);last=now
 while(dt>.00001){let d=Math.min(1/90,dt);step(d);dt-=d}
 paint();requestAnimationFrame(frame)
}
function pointer(e){let r=canvas.getBoundingClientRect();mx=(e.clientX-r.left)*1280/r.width;my=(e.clientY-r.top)*720/r.height}
canvas.onpointermove=pointer
function soundOn(){try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();startTune()}catch{}}
function activate(code){
 let action=findAction(code)?.[0],back=code==='Escape'||action==='pause'
 if(album){if(back)showAlbum(false);else if(code==='ArrowRight'||code==='ArrowLeft')albumPage=1-albumPage;return}
 if(configOpen){if(back)configure(false);return}
 if(scene==='true'&&(back||action==='dash'||action==='use'||code==='Enter')){if(st<cardEnd)st=cardEnd;else if(st>cardEnd+.5)closeDrain();return}
 if(back){if(modal){modal=null;buttons=[]}else if(['choose','settings','help'].includes(scene))go('home');else pause();return}
 if(modal||paused)return
 if(action==='bag'&&['battle','reward','rest','event','shop','map'].includes(scene)){tab=!tab;hold=false;buttons=[];keys={};return}
 if(tab)return
 if(scene==='map'&&(code==='ArrowLeft'||code==='ArrowRight')){turnLeaf((historyPage??livePage())+(code==='ArrowLeft'?-1:1));return}
 if(scene==='story'&&(action==='dash'||action==='use'||code==='Enter')){advanceStory();return}
 if(scene==='smash'&&(action==='use'||action==='dash'))smashHit()
 if(scene!=='battle'||b.wishing)return
 keys[code]=true
 if(action==='use')interact()
 if(action==='dash')dodge()
 if(action==='pulse')pulse()
 if(action==='aim')hold=true
}
function release(code){delete keys[code];if(binds.aim.includes(code))hold=held('aim')}
canvas.onmousedown=e=>{
 pointer(e);soundOn()
 let code='Mouse'+e.button
 if(e.button!==0)e.preventDefault()
 if(captureKey){assignKey(code);return}
 if(e.button===0){
 let item=buttons.slice().reverse().find(q=>q.rad?Math.hypot(mx-q.x-q.w/2,my-q.y-q.h/2)<q.rad:hit(q.x,q.y,q.w,q.h))
 if(item){buttons=[];sfx(580,.095);item.fn();return}
 }
 activate(code)
}
window.onmouseup=e=>release('Mouse'+e.button)
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onauxclick=e=>e.preventDefault()
window.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.code
 if(captureKey||findAction(k)||['Space','Tab','Backspace','Enter'].includes(k)||k.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 if(!musicSource)soundOn()
 if(captureKey){assignKey(k);return}
 activate(k)
}
window.onkeyup=e=>release(e.code)
window.onblur=()=>{keys={};hold=false;if(configOpen){captureKey=null;return}if(scene==='battle'&&!tab&&!paused&&!modal)pause()}
txt('正在连接直播间……',640,360,26,cream)
Promise.all(Object.keys(assetData).map(k=>new Promise((ok,no)=>{let a=img[k]=new Image();a.onload=ok;a.onerror=no;a.src=assetData[k]}))).then(()=>requestAnimationFrame(frame)).catch(()=>txt('素材读取失败，请使用新版浏览器打开',640,445,18,red))
