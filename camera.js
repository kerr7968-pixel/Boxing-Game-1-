const video=$('preview'),cam=$('camera'),readout=$('readout')
const frame=document.createElement('canvas')
frame.width=frame.height=257
const ctx=frame.getContext('2d')
let model,stream,session=0,last='',frames=0,armed=true
function stopCamera(message){
 session++
 stream?.getTracks().forEach(t=>t.stop())
 stream=null;video.srcObject=null;video.hidden=true
 cameraMode=false;$('hint').textContent='Keyboard practice · 2 seconds per cue';$('feedback').textContent='Try a move';cam.textContent='Enable camera';cam.disabled=false
 $('keys').hidden=false;$('keys').style.display=''
 readout.textContent=message
}
async function predictFrame(id){
 if(id!==session)return
 try{
 const w=video.videoWidth,h=video.videoHeight,s=Math.min(w,h)
 ctx.setTransform(-1,0,0,1,257,0)
 ctx.drawImage(video,(w-s)/2,(h-s)/2,s,s,0,0,257,257)
 const {pose,posenetOutput}=await model.estimatePose(frame)
 const preds=await model.predict(posenetOutput)
 if(id!==session)return
 const top=preds.reduce((a,b)=>a.probability>b.probability?a:b)
 const name=top.className.replace(/-/g,'').trim().toLowerCase()
 const move=['dodge','left punch','guard','right punch','neutral'].indexOf(name)
 const clear=pose?.score>=.25 && top.probability>=.75 && move>=0
 readout.textContent=pose?.score>=.25?name+' · '+Math.round(top.probability*100)+'%'+(!clear?' · uncertain':!armed&&move!==4?' · return to neutral':''):'Step into view • show shoulders and hips'
 frames=clear&&last===name?frames+1:clear?1:0;last=name
 if(frames>=2){
 if(move===4)armed=true
 else if(armed){armed=false;act(move)}
 }
 requestAnimationFrame(()=>predictFrame(id))
 }catch(e){if(id===session)failCamera(e)}
}
function failCamera(e){
 console.error(e)
 if(cameraMode&&state!=='idle')resetDrill()
 stopCamera(e.name==='NotAllowedError'?'Camera blocked. Allow camera access and retry.':e.message)
}
cam.onclick=async()=>{
 if(cameraMode)return stopCamera('Keyboard mode')
 if(location.protocol==='file:'){readout.textContent='Open Play.cmd to use the camera';return}
 cam.disabled=true;$('start').disabled=true
 readout.textContent='Loading boxing model…'
 try{
 model??=await tmPose.load('./model/model.json','./model/metadata.json')
 readout.textContent='Allow camera access to practice'
 stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false})
 video.srcObject=stream;await video.play()
 stream.getVideoTracks()[0].onended=()=>failCamera(Error('Camera disconnected'))
 video.hidden=false;cameraMode=true;armed=true;last='';frames=0
 $('keys').style.display='none';cam.textContent='Turn camera off'
 $('hint').textContent='Start in Neutral · Return to Neutral after each move'
 $('feedback').textContent='Practice a pose'
 predictFrame(++session)
 }catch(e){failCamera(e)}
 finally{cam.disabled=false;$('start').disabled=false}
}
window.addEventListener('pagehide',()=>stopCamera('Keyboard mode'))

