function picker(title,items,placeholder='Search',intro=''){
  panel(title,intro+'<div class="search">'+icon('Search')+'<input type="search" placeholder="'+esc(placeholder)+'" aria-label="'+esc(placeholder)+'" autocapitalize="off" autocomplete="off"></div><div class="list"></div>','picker')
  const search=$('.search input'),list=$('.list')
  filterList=()=>{
    const term=calc.toID(search.value)
    const matches=items.filter(x=>calc.toID(x.text).includes(term))
    if(term)matches.sort((a,b)=>Number(calc.toID(b.text).startsWith(term))-Number(calc.toID(a.text).startsWith(term)))
    let shown=0
    function more(){
      const batch=matches.slice(shown,shown+45)
      list.insertAdjacentHTML('beforeend',batch.map(x=>btn(x.action,x.html?x.html():esc(x.text),'choice '+(x.active?'chosen':''))).join(''))
      shown+=batch.length
    }
    list.innerHTML=matches.length?'':'<p>No matches. Try another name.</p>'
    list.scrollTop=0
    more()
    list.onscroll=()=>{if(list.scrollTop+list.clientHeight>=list.scrollHeight-180&&shown<matches.length)more()}
  }
  search.oninput=filterList
  search.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()}
  filterList()
  if(innerWidth>700)search.focus()
}
function chooseSpecies(s,i){
  const m=roster(s)[i]
  picker(m?'Replace Pokémon':'Add Pokémon',allSpecies.map((n,j)=>({text:n,action:'pickSpecies '+s+' '+i+' '+j,active:n===m?.species,html:()=>img(n)+'<b>'+esc(n)+'</b><div class="spacer"></div>'+dex[n].types.map(typeTag).join('')})),'Search by species or form')
}
function openTrainers(){
  const rank=t=>t.key===game.key?-2:t.title?.startsWith('GYM LEADER')?0:t.title?.includes('ELITE FOUR')?1:t.title?2:3
  const level=t=>Math.max(...t.party.map(m=>m.offset!=null?Math.max(1,highest()-m.offset):m.level))
  const list=[...trainers].sort((a,b)=>rank(a)-rank(b)||level(a)-level(b)||a.name.localeCompare(b.name))
  picker('Trainer teams',list.map(t=>({text:[t.name,t.title,t.variant,t.key,...t.party.map(m=>m.species)].join(' '),action:'trainer '+t.key,active:t.key===game.key,html:()=>'<div class="coach"><b>'+esc(t.name)+'</b><small>Lv. '+level(t)+' · '+esc(t.key)+(t.variant?' · '+esc(t.variant):'')+'</small></div><div class="bench">'+t.party.map(m=>img(m.species)).join('')+'</div>'})),
    'Search '+list.length+' teams by trainer, Pokémon or ID',
    '<p>Scaling teams follow your highest party level (Lv. '+highest()+').</p>')
}
// The two panels share one dialog so focus and Escape work across both.
let pcSlot=0
function openTeam(box=game.pcBox||game.pc?.[0]?.box||1,slot=0,message=''){
  game.pcBox=box
  pcSlot=slot
  const selected=game.index[0],party=active(0)
  const entries=Array(30)
  for(const entry of game.pc||[])if(entry.box===box)entries[entry.slot-1]=entry.mon
  const count=entries.filter(Boolean).length
  const closeButton=btn('close',icon('X',20),'icon','Close')
  const rows=game.team.map((m,i)=>
    '<div class="teamEdit'+(i===selected?' currentMember':'')+'">'+
      btn('member '+i,img(m.species)+'<span><b>'+esc(m.species)+'</b><small>Lv. '+m.level+' · '+esc(m.ability)+' · '+esc(m.item||'No item')+'</small></span>','choice',m.species+' · Lv. '+m.level)+
      btn('species 0 '+i,icon('ArrowLeftRight'),'icon','Replace '+m.species)+
      (game.team.length>1?btn('remove '+i,icon('Trash2'),'icon','Remove '+m.species):'')+
    '</div>').join('')
  const team='<section class="partyPane">'+
    '<div class="dialogHead"><h2>My team <small>'+game.team.length+' / 6</small></h2>'+
      '<div class="spacer"></div>'+btn('import',icon('Upload',15)+'Import save','link')+closeButton+'</div>'+
    '<div class="partyBody" style="--party-size:'+game.team.length+'"><div class="partySource">'+esc(watch?syncLabel():game.source)+'</div>'+
      '<div class="partyRows">'+rows+'</div>'+
      (game.team.length<6?btn('species 0 '+game.team.length,icon('Plus',15)+'Add Pokémon','link addMember','Add Pokémon'):'')+
    '</div><div class="teamFooter">'+btn('paste',icon('FileText')+'Paste sets','secondary')+
      btn('export',icon('Download')+'Export team','secondary')+'</div></section>'
  const grid=Array.from(entries,(m,i)=>{
    const label='Slot '+(i+1)+' · '+(m?m.species+' · Lv. '+m.level:'Empty')
    return btn('boxSlot '+(i+1),m?img(m.species)+'<small>'+m.level+'</small>':icon('Plus',14),'boxCell'+(m?' occupied':''),label)
  }).join('')
  const boxes='<section class="boxPane">'+
    '<div class="dialogHead"><h2>'+icon('Boxes',19)+'PC boxes</h2><div class="spacer"></div>'+
      (game.pc?.length?btn('pc',icon('Search',15)+'Search all','link'):'')+closeButton+'</div>'+
    '<div class="boxNav">'+btn('boxPrev',icon('ChevronLeft',19),'icon','Previous box')+
      '<label>Box '+box+icon('ChevronDown',14)+'<select aria-label="Go to box" id="boxNumber">'+
        Array.from({length:25},(_,i)=>opt(i+1,'Box '+(i+1),box)).join('')+'</select></label>'+
      '<small>'+count+' / 30</small>'+btn('boxNext',icon('ChevronRight',19),'icon','Next box')+'</div>'+
    '<div class="boxGrid">'+grid+'</div>'+
    '<div class="boxDetail" aria-live="polite">'+boxActions(entries[slot-1],party,message)+'</div></section>'
  const focus=modal.contains(document.activeElement)?document.activeElement.dataset.do:null
  modal.className='teamManager'
  modal.innerHTML=team+boxes
  modal.querySelectorAll('.teamEdit .choice').forEach((el,i)=>el.setAttribute('aria-pressed',i===selected))
  modal.querySelectorAll('.boxCell').forEach((el,i)=>el.setAttribute('aria-pressed',i+1===slot))
  $('#boxNumber').onchange=e=>{openTeam(+e.target.value);$('#boxNumber').focus()}
  if(!modal.open)modal.showModal()
  else if(focus)modal.querySelector('[data-do="'+focus+'"]')?.focus({preventScroll:true})
}
function boxActions(m,party,message){
  if(!pcSlot){
    if(!message&&!game.pc?.length&&game.source==='Sample team')
      return '<div><b>Import a save to see your PC</b><small>You can also select an empty slot to store a party member.</small></div>'
    const hint=watch?.handle.partyOnly?'Live party only. Sync a save to refresh boxes.':watch?'File updates reload your team and PC.':'Changes only affect the calculator.'
    return '<div><b>'+esc(message||'Select a party member and a box slot')+'</b><small>'+hint+'</small></div>'
  }
  if(!m)return '<div><b>Empty slot '+pcSlot+'</b><small>'+
    (game.team.length>1?'Move '+esc(party.species)+' into this box.':'Keep at least one Pokémon in your party.')+'</small></div>'+
    (game.team.length>1?btn('pcMove deposit','Deposit','secondary'):'')
  return '<div><b>'+esc(m.species)+' · Lv. '+m.level+'</b><small>'+esc([m.nature,m.ability,m.item].filter(Boolean).join(' · '))+'</small>'+
    '<small>'+esc(m.moves.join(' / '))+'</small></div><div class="boxButtons">'+
    btn('pcMove swap',icon('ArrowLeftRight',15)+'Swap','primary','Swap '+m.species+' with '+party.species)+
    (game.team.length<6?btn('pcMove add','Add to party','secondary'):'')+'</div>'
}
function openPC(){
  picker('Search PC',game.pc.map(({box,slot,mon:m})=>({
    text:[m.species,'Box '+box,m.ability,m.item,m.nature,...m.moves].join(' '),
    action:'pcPick '+box+' '+slot,
    html:()=>img(m.species)+'<div class="coach"><b>'+esc(m.species)+' · Lv. '+m.level+'</b><small>'+esc(m.ability)+' · '+esc(m.item||'No item')+'</small></div><small>Box '+box+' · '+slot+'</small>'
  })),'Search Pokémon, box, move, ability or item',btn('team','Back to my team','link'))
}
function movePicker(s,i){
  picker('Choose move',allMoves.map((n,j)=>({text:n+' '+moveDex[n].type,active:active(s).moves[i]===n,action:'pickMove '+s+' '+i+' '+j,html:()=>typeTag(moveDex[n].type)+'<b>'+esc(n)+'</b><small>'+moveDex[n].category+' · '+(moveDex[n].bp||'—')+'</small>'})),'Search move or type')
}
function traitPicker(s,k){
  const m=active(s),natural=k==='ability'?abilityList(m):[]
  const options=[...new Set([...(natural.length?natural:['']),...(k==='item'?calc.ITEMS[9]:['(No Ability)',...calc.ABILITIES[9]]).slice().sort()])]
  picker(k==='item'?'Held item':'Ability',options.map(n=>({text:n||'None',active:n===m[k],action:'pickTrait '+s+' '+k+' '+encodeURIComponent(n),html:()=>esc(n||'None')+(natural.includes(n)?'<small>Species ability</small>':'')})))
}
function check(path,text,value){
  return '<label class="check"><input type="checkbox" data-path="'+path+'" '+(value?'checked':'')+'>'+text+'</label>'
}
function openEdit(s){
  const m=active(s),p=battle.mons[s]
  const types=Object.keys(color)
  panel('Edit '+esc(m.species),'<div class="formgrid">'+
    label('Level',numeric(s+'.level',m.level,1,100,'Level'))+label('Gender',select(s+'.gender',m.gender,{M:'Male',F:'Female',N:'Genderless'},'Gender'))+
    label('Type 1',select(s+'.types.0',p.types[0],types,'Primary type'))+label('Type 2',select(s+'.types.1',p.types[1]||'None',['None',...types],'Secondary type'))+
    label('Fainted allies',numeric(s+'.alliesFainted',m.alliesFainted||0,0,5,'Fainted allies'))+
    label('Toxic counter',numeric(s+'.toxicCounter',m.toxicCounter||0,0,15,'Toxic counter'))+'</div>'+
    check(s+'.abilityOn','Activate conditional ability',m.abilityOn)+check(s+'.isSaltCure','Salt Cure',m.isSaltCure)+
    (m.savedMax?'<p>Imported max HP '+m.savedMax+' · Calculated '+p.maxHP()+'</p>':'')+
    '<div class="actions">'+btn('resetMon '+s,'Reset battle changes','secondary')+btn('close','Done','primary')+'</div>')
}
function openMod(s,i){
  const m=active(s),path=s+'.mods.'+i+'.',mod=m.mods[i],move=battle.results[s][i].move,base=moveDex[m.moves[i]||'(No Move)']
  panel(esc(move.originalName),'<div class="formgrid">'+
    label('Base power',numeric(path+'overrides.basePower',mod.overrides?.basePower??base.bp,0,999,'Power'))+
    label('Type',select(path+'overrides.type',mod.overrides?.type||base.type,Object.keys(color),'Move type'))+
    label('Category',select(path+'overrides.category',mod.overrides?.category||base.category,['Physical','Special','Status'],'Category'))+
    (Array.isArray(base.multihit)||base.multiaccuracy?label('Hits',numeric(path+'hits',move.hits,Array.isArray(base.multihit)?base.multihit[0]:1,Array.isArray(base.multihit)?base.multihit[1]:base.multihit,'Hits')):'')+
    (move.dropsStats?label('Uses',numeric(path+'timesUsed',move.timesUsed,1,6,'Uses')):'')+'</div>'+
    check(path+'isCrit','Critical hit',move.isCrit)+check(path+'useZ','Z-Move',mod.useZ)+
    '<div class="actions">'+btn('clearMod '+s+' '+i,'Reset move','secondary')+btn('close','Done','primary')+'</div>')
}
function settings(){
  panel('Calculator settings',label('Rad Red+ mode',select('game.mode',game.mode,['Hardcore','Restricted'],'Difficulty'))+
    '<p>Both use Hardcore teams and caps. Hardcore also applies documented boss conditions. Changing modes resets the battlefield.</p>'+
    check('game.mgm','Minimal Grinding',game.mgm)+'<p>Ignore EVs on both sides. Your entered values are kept.</p>'+
    '<div class="actions">'+btn('about','Data & mechanics','link')+btn('close','Done','primary')+'</div>')
}
function imports(){
  const ipad=!!window.radRedIPad,canSync=ipad||typeof window.showOpenFilePicker==='function'
  panel(watch?'Live sync':'Import save',
    (watch?'<div class="rule"><b style="overflow-wrap:anywhere">'+esc(watch.handle.name)+'</b><p>'+
      (watch.retrying?'Waiting for party data. Your last team is still loaded.':'Checking for party changes every second while this page is open.')+'</p>'+
      btn('stop','Stop syncing','secondary wide')+'</div>':'')+
    (ipad?'<p>Keep RetroArch and the calculator open together. Party changes replace team edits. Reconnect when you reopen the calculator.</p>'+
      btn('retroarch',icon('Zap',26)+'<b>Connect to RetroArch</b><small>Live party · No in-game save needed</small>','drop')+
      '<p>Run the game in mGBA. In RetroArch, enable <b>Settings → Network → Network Commands</b> on port 55355 if available. Use offline or on trusted Wi-Fi only. Turn it off when done.</p>'+
      '<h3>Sync party and PC boxes after saving</h3><p>Choose the original .srm in RetroArch’s saves folder. Save in-game to update, or choose a .state and overwrite the same slot.</p>'+
      btn('watch',icon('RefreshCw')+'Choose save &amp; sync','secondary wide') :
    '<p>'+(canSync?'Choose the file your emulator overwrites. Save in-game to refresh your party and PC boxes automatically, or overwrite the same state slot. Changes replace team edits.':'Load your party and PC boxes from a save or state. This replaces both in the calculator.')+' The file stays on this device.</p>'+
    btn(canSync?'watch':'browse',icon(canSync?'RefreshCw':'FileUp',26)+'<b>'+(canSync?(watch?'Sync a different file':'Choose save &amp; sync'):'Choose save or drop it here')+'</b><small>.srm · .state · .sav · .svs · .sgm · .ss0–9</small>','drop')+
    (canSync?'<p>Dropping a file here also starts sync when supported. Reconnect after reloading.</p>':''))+
    (canSync?btn('browse',icon('FileUp')+'Import once','secondary wide'):'')+
    (ipad?'':'<h3>RetroArch on iPad</h3><p>For a snapshot, save in-game and choose the game’s .srm under On My iPad → RetroArch.</p>'+
    (document.body.hasAttribute('data-ipad-download')?'<p><a href="rad-red-plus-ipad.zip" download style="color:var(--blue)">Download iPad live sync (.zip)</a> · Experimental</p><p>Unzip in Files, open Rad Red Plus.swiftpm in Apple’s Swift Playground and tap Run. Keep both apps visible. Choose Import save to connect to mGBA or sync a save. The iPad edition has separate teams and notes.</p>':'')+
    '<h3>Delta on iPhone or iPad</h3><p>Long-press the game, then choose Manage Save File → Export Save File. Save to Files and choose it above. For a snapshot, open Save States, long-press a state and export it. Re-import after each update.</p>'+
    '<h3>VisualBoyAdvance</h3><p>Choose the game’s .sav or a .sgm state. Unsaved changes stay in the emulator.</p>')+
    btn('paste','Paste Showdown sets instead','link'))
}
function about(){
  panel('Data & mechanics','<p>Rad Red+ 4.1 · Local calculator using the Radical Red fork of the Smogon damage engine. All move choices are available for testing.</p><p>Includes 741 populated trainer IDs plus seven supplementary encounters. Named variants, unused records and placeholder teams are retained. Level scaling follows the highest party level. Some levels, abilities and scripted effects may differ in game.</p><p>Auto weather and terrain follow the active abilities unless preset by the encounter. Field effects shows documented encounter presets. Some scripted effects may need manual adjustment. Unusual boss scripts, ally AI, move accuracy and full turn sequences are outside the simulation. KO chances are estimates, particularly for multiple hits and changing abilities.</p><p>Edits are saved in this browser. Original save files are never stored. Sprites courtesy of RR-Sprites and Smogon / Pokémon Showdown artists. Trainer data from Rudo2204 and the community boss documentation. Item icons from Radical Red Pokédex via RadicalHex and PokeAPI. Engine and save data adapted from StrikeExia’s Radical Red calculator. Pokémon names and artwork belong to their respective owners.</p><div class="actions">'+btn('close','Done','primary')+'</div>')
}
function asText(){
  return game.team.map(m=>[m.species+(m.gender&&m.gender!=='N'?' ('+m.gender+')':'')+(m.item?' @ '+m.item:''),'Ability: '+m.ability,'Level: '+m.level,...['evs','ivs'].map(k=>{
    const parts=Object.entries(statNames).filter(([s])=>m[k][s]!=null&&m[k][s]!== (k==='ivs'?31:0)).map(([s,n])=>m[k][s]+' '+n)
    return parts.length?(k==='ivs'?'IVs: ':'EVs: ')+parts.join(' / '):''
  }),m.nature+' Nature',...m.moves.filter(n=>n&&n!=='(No Move)').map(n=>'- '+n)].filter(Boolean).join('\n')).join('\n\n')
}
function parseSets(text){
  const blocks=text.trim().split(/\r?\n\s*\r?\n/)
  if(blocks.length>6)throw Error('Choose up to six Pokémon.')
  return blocks.map(b=>{
    const [head,...lines]=b.split(/\r?\n/).map(n=>n.trim())
    const [left,item='']=head.split(' @ ')
    const raw=left.replace(/ \([MF]\)$/,'').replace(/^.*\(([^)]+)\)$/,'$1')
    const name=allSpecies.find(n=>calc.toID(n)===calc.toID(raw))
    if(!name)throw Error('Unknown species: '+raw)
    const m=makeMon(name,highest(),{item,gender:left.match(/ \(([MF])\)$/)?.[1]||dex[name].gender||'M'})
    for(const l of lines){
      if(l.startsWith('Ability: '))m.ability=l.slice(9)
      if(l.startsWith('Level: '))m.level=clamp(l.slice(7),1,100)
      if(l.endsWith(' Nature')&&calc.NATURES[l.split(' ')[0]])m.nature=l.split(' ')[0]
      if(/^[EI]Vs:/.test(l))for(const [,value,k] of l.matchAll(/(\d+) (hp|atk|def|spa|spd|spe)/ig))m[l[0]==='I'?'ivs':'evs'][k.toLowerCase()]=clamp(value,0,l[0]==='I'?31:252)
      if(l.startsWith('- ')){
        const n=allMoves.find(n=>calc.toID(n)===calc.toID(l.slice(2)))
        if(!n||m.moves.length===4)throw Error('Check moves for '+name+': '+l)
        m.moves.push(n)
      }
    }
    return m
  })
}


