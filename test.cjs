const assert=require('node:assert/strict')
const html=require('fs').readFileSync(__dirname+'/index.html','utf8')
const elements={}
const make=()=>({style:{},children:[],append(b){this.children.push(b)},classList:{add(){},remove(){}},animate(){},showModal(){this.open=true},close(){this.open=false}})
const document={getElementById:id=>elements[id]??=make(),createElement:make,addEventListener(){}}
let now=0,callback
const performance={now:()=>now},setTimeout=(fn,t)=>{if(t!==180)callback=fn},clearTimeout=()=>{}
eval(html.split('<script>')[1].split('</script>')[0]+`
for(const mode of ['hit','miss','timeout']){
 startRound()
 for(let j=0;j<12;j++){
 now+=mode==='timeout'?2100:350
 if(mode==='timeout')callback()
 else act(mode==='hit'?target:(target+1)%5)
 act(target)
 assert.equal(results.length,j+1)
 callback()
 }
 assert.equal(points,mode==='hit'?1200:0)
 assert.equal(best,mode==='hit'?12:0)
 assert.equal(results.filter(r=>r.input<0).length,mode==='timeout'?12:0)
 assert.ok($('report').open)
 $('report').close()
 console.log(mode,'passed')
}
`)

const window={addEventListener(){}}
document.createElement=()=>({getContext:()=>({setTransform(){},drawImage(){}})})
const requestAnimationFrame=()=>{}
const labels=require('./model/metadata.json').labels
const camera=require('fs').readFileSync(__dirname+'/camera.js','utf8')
eval(html.split('<script>')[1].split('</script>')[0]+camera+`
;(async()=>{
 cameraMode=true
 let prediction
 model={estimatePose:async()=>({pose:{score:.9}}),predict:async()=>[prediction]}
 async function hold(index,probability=.98){
   prediction={className:labels[index],probability}
   await predictFrame(session)
   await predictFrame(session)
 }
 startRound()
 for(let i=0;i<12;i++){
   const index=[4,2,1,3][target]
   assert.ok(index)
   await hold(0)
   await hold(index,.5)
   assert.equal(results.length,i)
   now+=2300
   await hold(index)
   assert.equal(points,(i+1)*100)
   callback()
   await hold(index)
   assert.equal(results.length,i+1)
 }
 assert.ok($('report').open)
 assert.match($('summary').innerHTML,/Camera/)
 console.log('Camera labels, neutral reset, confidence, timing and scoring passed')
})().catch(error=>{console.error(error);process.exitCode=1})
`)
