// The guide previews the same trainer records as the calculator. Browsing changes
// only the cursor; choosing a matchup is the only action that replaces the foe.
const guideTeams=new Map(trainers.map(t=>[t.key,t]))
const encounters=guideChapters.flatMap(ch=>ch.battles.map(row=>({...row,chapter:ch.title})))
const guide=$('#guide')
const byKey=key=>encounters.findIndex(row=>row.keys.includes(key))
const guideState=game.guide??={choices:{},done:[]}
let cursor=Math.max(0,byKey(guideState.key))
const isRival=row=>row.labels?.includes('Squirtle')
function variantKey(row){
  const i=guideState.choices[isRival(row)?'rival':row.keys[0]]
  return row.keys[i]||row.keys[0]
}
function syncGuide(key){
  const index=byKey(key)
  if(index<0)return
  cursor=index
  const row=encounters[index]
  guideState.key=key
  guideState.choices[isRival(row)?'rival':row.keys[0]]=row.keys.indexOf(key)
}
function showGuide(open,navigate=true){
  close()
  guide.hidden=!open
  $('#app').hidden=open
  for(const el of document.querySelectorAll('nav [data-do]')){
    const current=el.dataset.do===(open?'guide':'home')
    el.classList.toggle('current',current)
    if(current)el.setAttribute('aria-current','page')
    else el.removeAttribute('aria-current')
  }
  if(navigate&&open!==(location.hash==='#guide')){
    try{history.pushState(null,'',open?'#guide':location.pathname+location.search)}catch{}
  }
  if(open)renderGuide()
  window.scrollTo(0,0)
}
window.addEventListener('popstate',()=>showGuide(location.hash==='#guide',false))
function visitBattle(index,key){
  if(!encounters[index])return
  close()
  syncGuide(key||variantKey(encounters[index]))
  persistGame()
  renderGuide()
  window.scrollTo(0,0)
  $('#guideTitle').focus({preventScroll:true})
}
function markBattle(){
  const id=encounters[cursor].keys[0]
  const done=new Set(guideState.done)
  if(done.has(id))done.delete(id)
  else done.add(id)
  guideState.done=[...done]
  persistGame()
  renderGuide()
  $('#guide [data-do="guideDone"]').focus({preventScroll:true})
}
function loadBattle(slot){
  const key=variantKey(encounters[cursor])
  syncGuide(key)
  chooseTrainer(key,slot)
  game.focus=[0,0]
  showGuide(false)
  render()
  toast(encounters[cursor].name+' · '+game.foe.length+' Pokémon loaded')
}
function findBattle(){
  const options=encounters.flatMap((row,i)=>[...row.keys].sort((a,b)=>Number(b===variantKey(row))-Number(a===variantKey(row))).map(key=>{
    const v=row.keys.indexOf(key)
    const t=guideTeams.get(key),variant=row.labels?.[v]
    return {
      action:'guidePick '+i+' '+key,active:i===cursor&&key===variantKey(row),
      text:[row.name,row.area,variant,t.name,row.chapter,key,...t.party.map(m=>m.species)].join(' '),
      html:()=>img(t.party[0].species)+'<div class="coach"><b>'+esc(row.name)+'</b><small>'+esc(row.area)+(variant?' · '+esc(variant):'')+'</small></div><small>Cap '+row.cap+'</small>'
    }
  }))
  const jump=encounters.map((row,i)=>opt(i,(guideState.done.includes(row.keys[0])?'✓ ':'')+(i+1)+'. '+row.area+' — '+row.name,cursor)).join('')
  picker('Find a battle',options,'Trainer, route, Pokémon or ID',
    '<label class="guideJump">Battle order · '+guideState.done.length+' of '+encounters.length+' cleared<select aria-label="Jump to battle">'+jump+'</select></label>')
  $('.guideJump select').onchange=e=>visitBattle(+e.target.value)
}
function guideList(){
  let chapter=''
  return encounters.map((row,i)=>{
    let head=''
    if(chapter!==row.chapter){
      chapter=row.chapter
      head='<h3>'+esc(chapter)+'</h3>'
    }
    const done=guideState.done.includes(row.keys[0])
    return head+btn('guidePick '+i,'<span class="number">'+(done?icon('Check',15):String(i+1).padStart(2,'0'))+'</span><span><b>'+esc(row.name)+'</b><small>'+esc(row.area)+'</small></span>'+(i===cursor?icon('ChevronRight',16):''),'chapterRow'+(done?' complete':'')+(i===cursor?' selected':''))
  }).join('')
}
const guideColors={...color,Ground:'#bc793d',Water:'#348ef5',Psychic:'#ff5e9c',Poison:'#bc52df'}
function guideCard(set,slot,ally=false){
  const level=trainerLevel(set)
  const m=makeMon(set.species,level,{...set,level})
  const p=pokemon(m)
  const [up,down]=calc.NATURES[m.nature]
  const cells=(name,values)=>'<span>'+name+'</span>'+Object.keys(statNames).map(k=>'<span>'+values[k]+'</span>').join('')
  const statLabels=Object.fromEntries(Object.entries(statNames).map(([k,v])=>[k,v+(up===down?'':up===k?'↑':down===k?'↓':'')]))
  const moves=m.moves.map(name=>{
    const type=moveDex[name]?.type
    return '<li style="--move:'+color[type]+'" title="'+esc(type)+'">'+esc(name)+'</li>'
  }).join('')
  const [primary,secondary]=p.types
  const item=guideItems[m.item]?'<span class="heldItem" title="'+esc(m.item)+'"><img src="'+guideItems[m.item]+'" alt=""></span>':''
  return '<article class="guideCard surface" style="--tint:'+color[primary]+';--from:'+guideColors[primary]+';--to:'+(guideColors[secondary]||'#1f2435')+'">'+
    '<div class="guideArt">'+img(m.species,true)+'<div><small>Lv. '+level+(m.gender==='M'?'  ♂':m.gender==='F'?'  ♀':'')+'</small><h3>'+esc(m.species)+'</h3><div>'+p.types.map(typeTag).join('')+'</div></div>'+item+'</div>'+
    '<div class="guideTraits"><span>Ability</span><b>'+esc(m.ability)+'</b><span>Item</span><b>'+esc(m.item||'None')+'</b><span>Nature</span><b>'+esc(m.nature)+'</b></div>'+
    '<ul>'+moves+'</ul><details><summary>'+icon('ChartNoAxesColumn',15)+'Stats <span>'+icon('Zap',13)+p.stats.spe+' Spe</span>'+icon('ChevronDown',14)+'</summary>'+
    '<div class="guideStats">'+cells('',statLabels)+cells('Base',p.species.baseStats)+cells('IV',p.ivs)+cells('EV',p.evs)+cells('Total',p.stats)+'</div></details>'+
    (ally?'':btn('guideLoad '+slot,icon('Calculator',14)+'Calculate vs. '+esc(m.species),'guideVs'))+'</article>'
}
function guidePager(){
  return '<div class="guidePager">'+
    '<button data-do="guidePick '+(cursor-1)+'" '+(!cursor?'disabled':'')+' aria-label="Previous battle">'+icon('ChevronLeft',17)+'</button>'+
    '<span>'+(cursor+1)+' / '+encounters.length+'</span>'+
    '<button data-do="guidePick '+(cursor+1)+'" '+(cursor===encounters.length-1?'disabled':'')+' aria-label="Next battle">'+icon('ChevronRight',17)+'</button></div>'
}
function renderGuide(){
  const row=encounters[cursor],key=variantKey(row),team=guideTeams.get(key)
  const done=guideState.done.includes(row.keys[0]),partner=guideTeams.get(row.partner)
  const variant=row.keys.indexOf(key),isDouble=team.effect?.includes('DOUBLES')
  const effect=game.mode==='Hardcore'&&team.effect?.replace(/^DOUBLES( WITH PARTNER \w+)?( \+ )?/,'')
  const sample=game.source==='Sample team'
  const scaled=team.party.some(m=>m.offset!=null)
  const next=encounters[cursor+1],prev=encounters[cursor-1]
  const number=guideState.done.length
  const party=btn('team','<span class="guideSprites">'+game.team.map(m=>img(m.species)).join('')+'</span><span>'+esc(watch?'Watching save':game.source)+'<small>Highest Lv. '+highest()+'</small></span>'+icon('ChevronDown',15),'guideParty','Inspect your current party')
  const variants=row.labels?'<div class="variants"><span>'+(isRival(row)?'Rival’s starter':'Variant')+'</span>'+row.labels.map((label,i)=>'<button aria-pressed="'+(variant===i)+'" data-do="guidePick '+cursor+' '+row.keys[i]+'">'+esc(label)+'</button>').join('')+'</div>':''
  const search=btn('guideSearch',icon('Search',16)+'Find a battle','findBattle')
  const pos=$('.guideScroll')?.scrollTop
  const expanded=[...guide.querySelectorAll('details')].map(el=>el.open)
  const same=guide.dataset.key===key
  guide.dataset.key=key
  guide.innerHTML='<div class="guideHeading"><h1>Battle guide</h1>'+btn('settings','<span class="dot"></span>'+game.mode+icon('ChevronDown',13),'mode')+
    '<span class="chapterName">'+icon('BookOpen',16)+esc(row.chapter)+'</span><div class="spacer"></div>'+party+'</div>'+
    '<div class="guideLayout"><aside class="guideRail surface">'+search+
      '<div class="guideScroll">'+guideList()+'</div><div class="guideProgress"><span>'+number+' of '+encounters.length+' cleared</span><progress max="'+encounters.length+'" value="'+number+'"></progress></div></aside>'+
    '<section class="battlePage"><div class="guideTop">'+search+guidePager()+
    '<div class="guideBanner surface"><div><div class="battlePlace">'+esc(row.area)+' &nbsp; / &nbsp; Cap '+row.cap+'</div>'+
    '<h2 tabindex="-1" id="guideTitle">'+esc(row.name)+'</h2><div class="fightKind">'+(isDouble?'Doubles':'Singles')+
    (row.chain?' · Back-to-back '+row.chain:'')+(partner?' · Partner '+esc(partner.name.split(' ').at(-1)):'')+' · '+(scaled?'Scales with your party':'Fixed levels')+'</div></div>'+
    '<div class="guideActions">'+btn('guideLoad',icon('Calculator')+'Open calculator','primary')+
    '<button data-do="guideDone" aria-pressed="'+done+'">'+icon(done?'CheckCircle':'CircleDot',16)+(done?'Cleared':'Mark cleared')+'</button></div></div></div>'+
    '<div class="guideOptions">'+variants+
    (sample?'<div class="guideHint sampleHint">'+icon('Info')+'<span>Using the sample team. Import a save to use your party.</span>'+btn('import','Import save','link')+'</div>':'')+
    (effect?'<div class="guideHint">'+icon('Shield')+'<span>Hardcore · '+esc(effect.toLowerCase())+'</span></div>':'')+
    '</div><div class="guideGrid">'+team.party.map((m,i)=>guideCard(m,i)).join('')+'</div>'+
    (partner?'<h3>Partner team · '+esc(partner.name)+'</h3><div class="guideGrid">'+partner.party.map((m,i)=>guideCard(m,i,true)).join('')+'</div>':'')+
    '<div class="guideBottom">'+(prev?btn('guidePick '+(cursor-1),icon('ChevronLeft')+esc(prev.name),'secondary'):'<span></span>')+
    (next?btn('guidePick '+(cursor+1),'Next · '+esc(next.name)+icon('ChevronRight'),'secondary'):'')+'</div></section></div>'
  const rail=$('.guideScroll'),activeRow=$('.chapterRow.selected')
  activeRow.setAttribute('aria-current','step')
  if(pos!=null)rail.scrollTop=pos
  const y=activeRow.offsetTop
  if(y<rail.scrollTop||y+activeRow.offsetHeight>rail.scrollTop+rail.clientHeight)rail.scrollTop=y-rail.clientHeight/3
  if(same)guide.querySelectorAll('details').forEach((el,i)=>el.open=!!expanded[i])
}
