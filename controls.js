function stopWatch(){
  clearInterval(watch?.timer)
  watch?.handle.release?.()
  watch=null
}
function replaceTeam(team,source,live=false,pc){
  const old=active(0),slot=game.index[0]
  game.team=team.map(m=>makeMon(m.species,m.level,m))
  if(pc){
    game.pc=pc
    if(!live)game.pcBox=pc[0]?.box||1
  }
  // A personality value follows a Pokémon through swaps and evolution.
  // Changing nature can change that value, so keep its slot when possible.
  let next=live?team.findIndex(m=>m.pid===old.pid):-1
  if(live&&next<0)next=team[slot]?.species===old.species?slot:team.findIndex(m=>m.species===old.species)
  game.index[0]=Math.max(0,next)
  game.source=source
  scaleTeam()
  if(!live)close()
  render()
  if(!live)toast((watch?'Live sync on':source)+' · '+team.length+' in party'+(pc?' · '+pc.length+' in PC':''))
}
function showError(e){
  if(e.name==='AbortError')return
  if(!modal.open||!modal.querySelector('.dialogBody'))imports()
  modal.querySelector('.error')?.remove()
  const el=document.createElement('p')
  el.className='error'
  el.textContent=e.message
  $('.dialogBody').prepend(el)
  $('.dialogBody').scrollTop=0
}
async function readSave(file){
  if(file.size>8388608)throw Error('Select a GBA save or state, up to 8 MB.')
  return saveReader.parse(await file.arrayBuffer())
}
function editing(){
  return modal.open||document.activeElement?.matches('input,select,textarea')
}
async function refreshSave(){
  const current=watch
  if(!current||current.busy||editing())return
  current.busy=true
  try{
    const file=await current.handle.getFile()
    // Some emulators keep the battery file open, delaying timestamp changes.
    // Read small saves directly. Avoid unpacking unchanged large states.
    if(file.size>0x20010&&current.stamp===file.lastModified&&current.size===file.size&&!current.retrying)return
    const result=await readSave(file)
    if(watch!==current||editing())return
    current.stamp=file.lastModified
    current.size=file.size
    const retrying=current.retrying
    current.retrying=false
    current.failures=0
    // Comparing with the last import lets calculator edits survive unrelated writes.
    const snapshot=JSON.stringify(result)
    if(current.snapshot!==snapshot){
      replaceTeam(result.team,result.format,true,current.handle.partyOnly?undefined:result.pc)
      current.snapshot=snapshot
    }else if(retrying)render()
  }catch(e){
    if(watch!==current||editing())return
    if(e.name==='NotAllowedError'||e.name==='SecurityError'){
      stopWatch()
      render()
      toast('File access lost. Choose the save again to reconnect.')
    }else if(++current.failures===3){
      current.retrying=true
      render()
      toast('Waiting for party data. Keeping the last team.')
    }
  }finally{current.busy=false}
}
async function importSave(file,handle=null){
  if(!file)return
  const result=await readSave(file)
  stopWatch()
  if(handle){
    watch={handle,stamp:file.lastModified,size:file.size,snapshot:JSON.stringify(result),failures:0}
    watch.timer=setInterval(refreshSave,1000)
  }
  replaceTeam(result.team,result.format,false,handle?.partyOnly?undefined:result.pc)
}
async function startWatch(direct=false){
  let handle
  try{
    handle=window.radRedIPad?await radRedIPad.connect(direct):(await window.showOpenFilePicker({multiple:false}))[0]
    if(!handle)return
    await importSave(await handle.getFile(),handle)
  }catch(e){
    handle?.release?.()
    showError(e)
  }
}
window.addEventListener('focus',refreshSave)
modal.addEventListener('close',refreshSave)
$('#savefile').onchange=e=>{importSave(e.target.files[0]).catch(showError);e.target.value=''}
document.addEventListener('dragover',e=>e.preventDefault())
document.addEventListener('drop',async e=>{
  e.preventDefault()
  const file=e.dataTransfer.files[0]
  if(!file)return
  const item=e.dataTransfer.items[0]
  const handle=await item?.getAsFileSystemHandle?.().catch(()=>null)
  importSave(file,handle?.kind==='file'?handle:null).catch(showError)
})
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX!==0){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}})
function change(el){
  const [prefix,...keys]=el.dataset.path.split('.')
  const key=keys.pop()
  let root=prefix==='game'?game:prefix==='field'?game.field:prefix.startsWith('side')?game.sides[+prefix.at(-1)]:active(+prefix)
  let value=el.type==='checkbox'?el.checked:el.type==='number'||el.type==='range'?clamp(el.value,+el.min,+el.max):el.value
  if(el.type==='number')el.value=value
  if(keys[0]==='types')root.types??=dex[root.species].types.slice()
  if(keys[0]==='base')root.base??={...battle.mons[+prefix].species.baseStats}
  if(keys[0]==='boosts'||key==='spikes')value=Number(value)
  if(key==='isSwitching')value=value?'out':false
  if(key==='level'){delete root.offset;delete root.hp}
  if(key==='status')root.manualStatus=true
  if(key==='hp'&&!keys.length&&value===battle.mons[+prefix].maxHP())value=undefined
  let obj=root
  for(const k of keys)obj=obj[k]??={}
  if(value==='auto'||value===undefined)delete obj[key]
  else obj[key]=value
  if(keys[0]==='types')root.types=[...new Set(root.types.filter(t=>t!=='None'))]
  if(key==='level'&&prefix==='0')scaleTeam()
  if(key==='mode')resetField()
  if(['ivs','evs','base'].includes(keys[0])&&key==='hp')delete root.hp
  if(key==='mgm')for(const m of [...game.team,...game.foe])if(m.hp!==0)delete m.hp
  render()
}
document.addEventListener('change',e=>{if(e.target.dataset.path)change(e.target)})
document.addEventListener('input',e=>{
  const el=e.target
  if(el.type==='range'){
    const v=Math.round(100*el.value/el.max)
    el.style.setProperty('--hp',v+'%')
    el.previousElementSibling.querySelector('input').value=el.value
    el.previousElementSibling.querySelector('strong').textContent=v+'%'
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.type==='number')e.target.blur()
  if(!modal.open||!modal.classList.contains('teamManager')||e.target.matches('select')||e.altKey||e.metaKey||e.ctrlKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    action(e.key==='ArrowLeft'?'boxPrev':'boxNext')
  }
})
function clearMon(m){
  delete m.hp;delete m.types;delete m.base;delete m.alliesFainted;delete m.toxicCounter
  m.status='';delete m.manualStatus;m.abilityOn=startsActive(m.ability);m.isSaltCure=false;m.mods=[{},{},{},{}];m.boosts={}
}
async function clip(text){
  try{await navigator.clipboard.writeText(text);toast('Copied to clipboard')}
  catch{panel('Copy text','<textarea readonly>'+esc(text)+'</textarea>');modal.querySelector('textarea').select()}
}
function action(command){
  const [cmd,a,b,c]=command.split(' '),s=+a,i=+b,m=active(s)
  switch(cmd){
    case 'home':return showGuide(false)
    case 'guide':return showGuide(true)
    case 'guidePick':return visitBattle(+a,b)
    case 'guideSearch':return findBattle()
    case 'guideLoad':return loadBattle(+a||0)
    case 'guideDone':return markBattle()
    case 'jump':return $(s===2?'#report':'.side'+s).scrollIntoView({behavior:'smooth'})
    case 'close':return close()
    case 'team':return openTeam()
    case 'pc':return openPC()
    case 'pcPick':
      openTeam(s,i)
      return modal.querySelector('[aria-pressed=true].boxCell').focus()
    case 'boxNext':return openTeam(game.pcBox%25+1)
    case 'boxPrev':return openTeam((game.pcBox+23)%25+1)
    case 'boxSlot':return openTeam(game.pcBox,s===pcSlot?0:s)
    case 'member':
      game.index[0]=s
      render()
      return openTeam(game.pcBox,pcSlot)
    case 'pcMove':{
      const lastSlot=pcSlot
      const message=movePC(a,game.pcBox,lastSlot)
      if(!message)return
      render()
      openTeam(game.pcBox,0,message)
      modal.querySelector('[data-do="boxSlot '+lastSlot+'"]').focus({preventScroll:true})
      return
    }
    case 'notes':{
      panel('Battle notes','<p>'+esc(trainer().name)+' · '+esc(game.key)+'</p><textarea maxlength="8000" spellcheck="true" aria-label="Battle notes" placeholder="Plan your lead, switches and damage rolls…">'+esc(game.notes?.[game.key]||'')+'</textarea><div class="actions">'+btn('close','Cancel','secondary')+btn('saveNotes','Save notes','primary')+'</div>')
      return
    }
    case 'saveNotes':{
      game.notes??={}
      game.notes[game.key]=$('textarea').value.trim()
      break
    }
    case 'trainers':return openTrainers()
    case 'import':return imports()
    case 'settings':return settings()
    case 'about':return about()
    case 'effects':
    case 'effect':{
      if(cmd==='effects')showAllEffects=!showAllEffects
      else{
        const target=a==='shared'?game.field:game.sides[a==='foe'?1:0]
        if(b==='spikes')target.spikes=((target.spikes||0)+1)%4
        else if(target[b])delete target[b]
        else target[b]=b==='isSwitching'?'out':true
      }
      render()
      const next=$('[data-do="'+command+'"]')||$('[data-do="effects"]')
      next?.focus({preventScroll:true})
      return
    }
    case 'edit':return openEdit(s)
    case 'move':return movePicker(s,i)
    case 'species':return chooseSpecies(s,i)
    case 'trait':return traitPicker(s,b)
    case 'browse':return $('#savefile').click()
    case 'watch':return startWatch()
    case 'retroarch':return startWatch(true)
    case 'stop':stopWatch();toast('Sync stopped · Current team kept');break
    case 'export':return panel('Showdown export','<textarea readonly>'+esc(asText())+'</textarea><div class="actions">'+btn('copyTeam',icon('Copy')+'Copy team','primary')+'</div>')
    case 'copyTeam':return clip(asText())
    case 'paste':return panel('Import Showdown sets','<p>Paste up to six sets. Importing replaces your current team.</p><textarea placeholder="Garchomp @ Life Orb&#10;Ability: Rough Skin&#10;Level: 85&#10;Jolly Nature&#10;- Dragon Claw"></textarea><div class="actions">'+btn('applyPaste','Import team','primary')+'</div>')
    case 'applyPaste':{
      try{const team=parseSets($('textarea').value);stopWatch();replaceTeam(team,'Showdown team')}catch(e){showError(e)}
      return
    }
    case 'pickSpecies':{
      const name=allSpecies[c]
      const template=trainers.flatMap(t=>t.party).find(p=>p.species===name&&p.moves.length===4)
      roster(s)[i]=makeMon(name,roster(s)[i]?.level||highest(),template?{moves:template.moves,item:template.item,nature:template.nature,ability:template.ability,gender:template.gender}:{})
      game.index[s]=i
      if(!s){game.source='Custom team';scaleTeam()}
      toast(template?'Loaded an editable trainer set':'Choose moves for '+name)
      break
    }
    case 'pickTrait':m[b]=decodeURIComponent(c||'');if(b==='ability')m.abilityOn=startsActive(m.ability);break
    case 'pickMove':m.moves[i]=allMoves[c];m.mods[i]={};game.focus=[s,i];break
    case 'slot':game.index[s]=i;break
    case 'remove':game.team.splice(s,1);game.index[0]=0;game.source='Custom team';scaleTeam();render();return openTeam()
    case 'trainer':chooseTrainer(a);syncGuide(a);showGuide(false);break
    case 'toggleStats':{
      // Keep the tapped switch in place when the cards stack on a phone.
      const trigger=$('.side'+s+' .statsSwitch')
      const top=trigger.getBoundingClientRect().top
      statsOpen=!statsOpen
      document.querySelectorAll('.statsSwitch').forEach(button=>button.setAttribute('aria-expanded',statsOpen))
      document.querySelectorAll('.spread').forEach(section=>section.hidden=!statsOpen)
      window.scrollBy(0,trigger.getBoundingClientRect().top-top)
      return
    }
    case 'format':game.field.gameType=a;break
    case 'detail':game.focus=[s,i];render();$('#report').scrollIntoView({behavior:'smooth',block:'nearest'});return
    case 'copy':return clip($('#desc').textContent)
    case 'mod':game.focus=[s,i];render();return openMod(s,i)
    case 'clearMod':m.mods[i]={};break
    case 'resetField':resetField();break
    case 'resetMon':clearMon(m);break
    case 'resetStats':m.boosts={};m.evs={};m.ivs={};delete m.base;delete m.hp;break
    case 'reset':return panel('Reset matchup?','<p>Restore the trainer and field defaults and clear your party’s battle changes. Keep your team, levels, moves, items, natures, IVs and EVs.</p><div class="actions">'+btn('close','Cancel','secondary')+btn('confirm','Reset matchup','primary')+'</div>')
    case 'confirm':game.team.forEach(clearMon);chooseTrainer(game.key);game.focus=[0,0];break
  }
  close();render()
}
document.addEventListener('click',e=>{const button=e.target.closest('[data-do]');if(button)action(button.dataset.do)})
render()
if(location.hash==='#guide')showGuide(true,false)
