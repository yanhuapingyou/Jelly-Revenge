const fs=require('fs'),path=require('path')
process.chdir(__dirname)
const files=['core','data','art','menu','rooms','combat','draw','story','terrain','pixel','special','elite','grove','drain','controls','badges','house','journal','spells','shorts','loot','journey','soundtrack','loop']
const assets=Object.fromEntries(fs.readdirSync('.').filter(a=>a.endsWith('.webp')&&!/^(?:f[1-57]|i3)\./.test(a)).map(a=>[a.slice(0,-5),'data:image/webp;base64,'+fs.readFileSync(a).toString('base64')]))
const src='const tuneData="'+fs.readFileSync('jelly.mp3').toString('base64')+'";\n'+files.map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')
new Function(src)

fs.writeFileSync('../index.html',fs.readFileSync('page.html','utf8').replace('/*DATA*/',()=>JSON.stringify(assets)).replace('/*CODE*/',()=>src))
console.log('Built',src.length,Object.keys(assets))

