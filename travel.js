(() => {
  const help = document.querySelector('#travel')
  const state = help.querySelector('.status')
  let ready = false, busy = false
  function display(){
    help.toggleAttribute('data-ready',ready)
    const message = ready ? (navigator.onLine?'Ready offline':'Using offline copy') :
      busy?'Preparing offline copy…':'Online access only'
    state.innerHTML = icon(ready?'CheckCircle':busy?'RefreshCw':'CircleAlert',17)+'<span>'+message+'</span>'
    help.title = 'Travel setup · '+message
    help.setAttribute('aria-label',help.title)
  }
  help.onclick=()=>{
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches
    panel('Travel setup',
      (ready?'<p>The calculator, sprites and trainer teams are saved on this device. You can close and reopen the calculator without a connection.</p>':
      '<p>This copy is not ready for offline use. Stay online and retry in a normal Safari window. Check that your device has space available.</p>')+
      (standalone?'':'<h3>Install on iPhone or iPad</h3><p>In Safari, use Share, then Add to Home Screen. Turn on Open as Web App if shown, and tap Add. Open the new icon while online and wait for the green check beside Import save.</p>')+
      '<h3>Before leaving</h3><p>Save your Delta export in Files under On My iPhone or On My iPad. Import it here, turn on Airplane Mode and reopen the calculator to test it. This copy has its own team and notes.</p>'+
      '<p>Clearing website data or running low on storage can remove offline files. Keep your original saves separately.</p>'+
      '<div class="actions"><button class="secondary" id="recheck">Check offline copy</button><button class="primary" data-do="close">Done</button></div>','travelHelp')
    document.querySelector('#recheck').onclick=()=>{close();prepare()}
  }
  function verify(worker){
    return new Promise((resolve,reject)=>{
      const channel = new MessageChannel()
      const timeout = setTimeout(()=>reject(Error('Offline check timed out')),12000)
      channel.port1.onmessage=e=>{clearTimeout(timeout);resolve(e.data===true)}
      worker.postMessage('verify',[channel.port2])
    })
  }
  async function prepare(){
    if(busy)return
    busy=true
    display()
    try{
      if(!('serviceWorker' in navigator))throw Error('Unavailable')
      let reg=await navigator.serviceWorker.getRegistration('./')
      if(!reg?.active||reg.scope!==new URL("./",location.href).href)reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
      else if(navigator.onLine)reg.update().catch(()=>{})
      const worker=reg.active || (await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_,reject)=>setTimeout(()=>reject(Error('Installation timed out')),30000))
      ])).active
      ready=await verify(worker)
    }catch{ready=false}
    finally{busy=false;display()}
  }
  addEventListener('offline',display)
  addEventListener('online',prepare)
  addEventListener('pageshow',e=>{if(e.persisted)prepare()})
  navigator.serviceWorker?.addEventListener('controllerchange',prepare)
  prepare()
})()
