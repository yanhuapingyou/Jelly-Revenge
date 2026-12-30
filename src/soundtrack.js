// 点击或按键后才启动音频。所有房间共用一个 Web Audio 缓冲区。
let musicLevel=read('hz.bgm')??.3,musicBus=null,musicSource=null,loadingTune=false,lastGain=-1
function musicChange(x){
 musicLevel=clamp(Math.round(x*10)/10,0,1)
 write('hz.bgm',musicLevel)
 if(musicLevel)startTune()
 mixTune()
}
function startTune(){
 if(!ac||!musicLevel||loadingTune||musicSource||typeof atob!=='function')return
 loadingTune=true
 let data=Uint8Array.from(atob(tuneData),ch=>ch.charCodeAt(0))
 ac.decodeAudioData(data.buffer).then(buf=>{
 musicBus=ac.createGain();musicBus.gain.value=0;musicBus.connect(ac.destination)
 musicSource=ac.createBufferSource();musicSource.buffer=buf;musicSource.loop=true
 musicSource.connect(musicBus);musicSource.start();mixTune()
 }).catch(()=>{loadingTune=false;toast('未能载入背景音乐')})
}
function mixTune(){
 if(!musicBus)return
 let factor=document.hidden||scene==='true'||scene==='dead'||scene==='guard'?0:
 scene==='story'||scene==='cup'||scene==='smash'?.08:paused?.26:scene==='battle'&&!b.won?.63:.48
 let level=musicLevel*factor
 if(level===lastGain)return
 lastGain=level
 let g=musicBus.gain
 g.cancelScheduledValues(ac.currentTime)
 g.setTargetAtTime(level,ac.currentTime,level===0?.045:.28)
}
document.addEventListener?.('visibilitychange',mixTune)
