// 键位在所有存档之间共享，主键与备用键都可以用于游戏。
const controlSpec=[
 ['up','向上','KeyW','ArrowUp'],['left','向左','KeyA','ArrowLeft'],['down','向下','KeyS','ArrowDown'],['right','向右','KeyD','ArrowRight'],
 ['dash','闪避','Space'],['aim','按住瞄准','Mouse0'],
 ['pulse','震波 / 黑潮','KeyQ','Mouse2'],['use','互动 / 领取','KeyE'],['bag','查看装备','Tab'],
 ['pause','暂停','Escape']
]
const bindsKey='jelly.controls.v1',initialBinds=()=>Object.fromEntries(controlSpec.map(([id,name,k,m])=>[id,[k,m||'']]))
const keyNames={Space:'空格',Tab:'Tab',Escape:'Esc',Enter:'回车',ArrowUp:'↑',ArrowLeft:'←',ArrowDown:'↓',ArrowRight:'→',ShiftLeft:'左Shift',ShiftRight:'右Shift',Mouse0:'左键',Mouse1:'中键',Mouse2:'右键',Minus:'−',Equal:'=',Backquote:'~',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backslash:'\\',Home:'Home',End:'End',PageUp:'PgUp',PageDown:'PgDn',Insert:'Ins',NumpadEnter:'数字回车',NumpadAdd:'数字+',NumpadSubtract:'数字−',NumpadMultiply:'数字×',NumpadDivide:'数字÷',NumpadDecimal:'数字点'}
function accepted(k){return typeof k==='string'&&(Object.hasOwn(keyNames,k)||/^(Key[A-Z]|Digit[0-9]|Numpad[0-9])$/.test(k))}
function loadControls(){
 let saved=read(bindsKey),seen=new Set()
 if(!saved||saved.pause?.[0]!=='Escape')return initialBinds()
 for(let [id] of controlSpec){
 let a=saved[id]
 if(!Array.isArray(a)||a.length!==2||!a[0])return initialBinds()
 for(let k of a)if(k!==''){if(!accepted(k)||seen.has(k))return initialBinds();seen.add(k)}
 }
 return Object.fromEntries(controlSpec.map(([id])=>[id,saved[id]]))
}
let binds=loadControls(),configOpen=false,captureKey=null,controlHint=''
function keyName(k){return keyNames[k]||k.replace(/^(Key|Digit)/,'').replace('Numpad','数字')||'—'}
function kb(id,i=0){return keyName(binds[id][i])}
function kbBoth(id){return binds[id].filter(Boolean).map(keyName).join(' / ')}
function moveKeys(){return ['up','left','down','right'].map(id=>kb(id)).join(' ')}
function held(id){return binds[id].some(k=>k&&keys[k])}
function findAction(k){return controlSpec.find(([id])=>binds[id].includes(k))}
function configure(on){configOpen=on;captureKey=null;controlHint='';keys={};hold=false;buttons=[];tip=''}
function persistKeys(note){
 captureKey=null;buttons=[];keys={};hold=false;controlHint=note
 try{localStorage.setItem(bindsKey,JSON.stringify(binds))}catch{controlHint='浏览器无法保存设置，改动仅本次生效'}
}
function assignKey(k){
 if(k==='Escape'){captureKey=null;controlHint='已取消修改';return}
 let [id,index]=captureKey,old=binds[id][index],other=findAction(k)
 if(k==='Backspace'||k==='Delete'){
 if(!binds[id][1-index]){controlHint='每项操作至少保留一个按键';return}
 binds[id]=[binds[id][1-index],''];persistKeys('已清除按键');return
 }
 if(!accepted(k)){controlHint='请选择字母、数字、方向键、Shift 或鼠标键';return}
 let msg='已保存'
 if(other&&old!==k){
 let [conflict,name]=other,i=binds[conflict].indexOf(k)
 if(!old&&!binds[conflict][1-i]){controlHint=keyName(k)+' 是「'+name+'」唯一的按键，请先为它换键';return}
 if(!old&&id===conflict){captureKey=null;controlHint='该键已绑定本项';return}
 if(!old)binds[conflict]=[binds[conflict][1-i],'']
 else binds[conflict][i]=old
 msg=old?'已交换按键，原「'+name+'」改用 '+keyName(old):'已从「'+name+'」移除此备用键'
 }
 binds[id][index]=k
 persistKeys(msg)
}
function controlsPanel(){
 buttons=[];tip='';shade(.85)
 panel(113,35,1054,650,'#0b2433','#527980')
 txt('按键设置',170,92,33,cream,'left')
 txt('点击键位后，按下新的键盘键或鼠标键',1105,95,17,dim,'right')
 for(let j=0;j<2;j++){
 let x=167+492*j
 txt(j?'技能与互动':'移动与战斗',x,156,18,mint,'left')
 txt('主键',x+212,156,16,dim);txt('备用键',x+360,156,16,dim)
 line(x,178,x+430,178,'#346173')
 for(let i=0;i<6&&i+6*j<controlSpec.length;i++){
 let [id,name]=controlSpec[i+6*j],y=192+i*55
 txt(name,x,y+20,18,cream,'left')
 for(let k=0;k<2;k++){
 let lock=id==='pause'&&!k
 btn(kb(id,k),x+146+k*148,y,132,39,lock?null:()=>{captureKey=[id,k];controlHint='';buttons=[]},false,17,lock?'Esc 兼作返回键，可增设备用暂停键':'')
 }
 }}
 txt(controlHint||'按键重复会交换位置。选中后按 Delete 清除，按 Esc 取消。',640,548,17,controlHint?gold:dim)
 btn('恢复默认',380,596,235,49,()=>{binds=initialBinds();persistKeys('已恢复默认键位')},false,18)
 btn('完成',664,596,235,49,()=>configure(false),true,19)
 if(captureKey){
 shade(.68);buttons=[];tip=''
 panel(302,241,676,233,'#12344a',mint)
 let name=controlSpec.find(a=>a[0]===captureKey[0])[1]
 txt('为「'+name+'」设置'+(captureKey[1]?'备用键':'主键'),640,295,25,cream)
 txt(controlHint||'请按下新键位……',640,362,20,gold,'center',700,618)
 txt('Esc 取消    /    Delete 清除',640,425,17,dim)
 }
}
function floorHints(){
 if(run.floor!==0||b.id!==-1||b.won)return
 let cy=(b.top+b.bottom)/2
 // 用场地两端的空地和中间走道，不盖住障碍、弹幕和角色。
 let pale='#cdfce7',muted='#95ddc7',shadow='#063d3c'
 function cap(x,y,label,w){
 rect(x-w/2,y-16,w,34,shadow,5,pale,2)
 line(x-w/2+5,y+13,x+w/2-5,y+13,'#60a795',2)
 txt(label,x,y-1,18,pale,'center',800,w-7)
 }
 function cue(x,y,id,label){
 let key=kbBoth(id),w=clamp(key.length*13+12,40,102)
 cap(x-27,y,key,w)
 txt(label,x-18+w/2,y,19,pale,'left',700,56,shadow,4)
 }
 alpha(.78,()=>{
 let y=b.top+39
 let x=640-260
 for(let [j,id] of ['up','left','down','right'].entries())cap(x-67+j*40,y,kb(id),34)
 txt('移动',x+87,y,19,pale,'left',700,56,shadow,4)
 cue(647,y,'dash','闪避');cue(900,y,'pulse','震波')
 y=cy-28
 txt('自动射击',544,y,18,muted,'center',800,90,shadow,4)
 line(598,y-10,598,y+10,'#86cdb3',2)
 txt('按住',636,y,18,pale,'center',800,48,shadow,4)
 cap(698,y,kb('aim'),61)
 txt('瞄准',761,y,18,pale,'center',800,52,shadow,4)
 y=b.bottom-42
 cue(397,y,'use','互动');cue(647,y,'bag','装备');cue(900,y,'pause','暂停')
 })
}
