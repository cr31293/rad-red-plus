const $=q=>document.querySelector(q)
const icon=(name,size=17)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon,18))
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const btn=(doit,content,cls='',title='')=>'<button type="button" class="'+cls+'" data-do="'+esc(doit)+'" '+(title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':'')+'>'+content+'</button>'
const img=(n,large=false)=>'<img alt="'+esc(n)+'" draggable="false" src="data:image/png;base64,'+(sprites[n]?.[large?1:0]||sprites[n]?.[0])+'">'
const opt=(key,label,v)=>'<option value="'+esc(key)+'" '+(String(v)===String(key)?'selected':'')+'>'+esc(label)+'</option>'
const select=(path,value,opts,label,cls='')=>'<span class="select '+cls+'"><select data-path="'+path+'" aria-label="'+label+'">'+(Array.isArray(opts)?opts.map(n=>opt(n,n,value)):Object.entries(opts).map(([k,n])=>opt(k,n,value))).join('')+'</select>'+icon('ChevronDown',14)+'</span>'
const numeric=(path,v,min,max,label)=>'<input type="number" aria-label="'+esc(label)+'" data-path="'+path+'" value="'+v+'" min="'+min+'" max="'+max+'" inputmode="numeric">'
const label=(name,content)=>'<label class="label"><span>'+name+'</span>'+content+'</label>'
const color={Normal:'#a8adc0',Fire:'#ff8354',Water:'#57a8ff',Grass:'#6edb86',Electric:'#fbd550',Ice:'#67dae6',Fighting:'#ff6b80',Poison:'#ce85ee',Ground:'#efa367',Flying:'#99b5ff',Psychic:'#f879ab',Bug:'#b3d55b',Rock:'#dbc380',Ghost:'#a792eb',Dragon:'#8785ff',Dark:'#aa9ead',Steel:'#80b5cc',Fairy:'#f495ce'}
const typeTag=t=>'<span class="type" style="--type:'+color[t]+'">'+esc(t)+'</span>'
const abilityList=m=>radicalRedSaveConstants.abilitiesBySpecies[m.species]?.filter(Boolean)||[dex[m.species].abilities[0]]
const modal=$('#modal')
let battle,watch,timer,noticeTimer,filterList,slotPanel=[false,false]
function toast(text){
  $('#toast').textContent=text
  $('#toast').classList.add('show')
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500)
}
function panel(title,html,cls=''){
  modal.className=cls
  modal.innerHTML='<div class="dialogHead"><h2>'+title+'</h2>'+btn('close',icon('X',20),'icon','Close')+'</div><div class="dialogBody">'+html+'</div>'
  if(!modal.open)modal.showModal()
}
function close(){modal.close();filterList=null}
function fieldBar(){
  const f=game.field
  const count=[f,...game.sides].reduce((a,o)=>a+Object.keys(o).filter(k=>(k in commonEffects||k in sideEffects||k==='spikes')&&o[k]).length,0)
  const pick=(path,ic,dict,name)=>'<div class="env">'+icon(ic,18)+select('field.'+path,f[path]??'auto',{auto:'Auto · '+dict[battle.field[path]||''],...dict},name)+'</div>'
  return '<section class="field surface"><h2>'+icon('SlidersHorizontal',18)+'Battlefield</h2><div class="toggle">'+['Singles','Doubles'].map(t=>btn('format '+t,t,f.gameType===t?'on':'')).join('')+'</div>'+
    pick('weather','CloudSun',weatherNames,'Weather')+pick('terrain','Mountain',terrainNames,'Terrain')+
    btn('effects',icon('Layers')+'Effects'+(count?' · '+count:''),'effectBtn')+
    btn('resetField',icon('RotateCcw'),'icon reset','Reset battle conditions')+'</section>'
}
function rosterRow(s){
  let html='<div class="lineup">'+btn(s?'trainers':'team',icon(s?'Trophy':'Users',17)+'<span>'+esc(s?trainer().name:'Your team')+'</span>'+icon('ChevronDown',15),'teamName')
  html+='<div class="slots">'
  for(let i=0;i<6;i++){
    const m=roster(s)[i]
    html+=btn(m?'slot '+s+' '+i:'species '+s+' '+roster(s).length,m?img(m.species):icon('Plus'),'slot '+(game.index[s]===i?'selected':'')+(m?.hp===0?' faint':''),m?m.species+' · Lv. '+m.level:'Add Pokémon')
  }
  return html+'</div></div>'
}
function hero(s){
  const m=active(s),p=battle.mons[s],max=p.maxHP(),hp=Math.min(m.hp??max,max),pct=Math.round(hp/max*100)
  const speed=battle.speeds[s],fast=battle.first===s
  return '<div class="hero"><div class="heroArt">'+img(m.species,true)+'</div><div class="monInfo">'+
    '<div class="level"><label>Lv. '+numeric(s+'.level',m.level,1,100,'Level')+'</label><span class="speed '+(fast?'faster':'')+'" title="Effective speed before move priority">'+icon('Zap',13)+speed+(fast?' · Faster':battle.first<0?' · Tie':'')+'</span></div>'+
    btn('species '+s+' '+game.index[s],'<span>'+esc(m.species)+'</span>'+icon('ChevronDown',20),'species '+(m.species.length>13?'long':''))+
    '<div class="types">'+p.types.map(typeTag).join('')+'</div>'+
    '<div class="hpinfo"><b>HP</b>'+numeric(s+'.hp',hp,0,max,'Current HP')+'<span>/ '+max+'</span><strong>'+pct+'%</strong></div>'+
    '<input class="health" type="range" data-path="'+s+'.hp" min="0" max="'+max+'" value="'+hp+'" aria-label="HP slider" style="--hp:'+pct+'%;--health:'+(pct>50?'#47df9c':pct>20?'#ffca5f':'#ff5464')+'"></div></div>'
}
function moveRows(s){
  return '<div class="moves">'+battle.results[s].map(({type,name,lo,hi,hp,range,badge,ko,move},i)=>{
    const selected=game.focus.join()===[s,i].join(),status=move.category==='Status'
    const style='--bar:'+color[type]+';--low:'+Math.min(100,lo/hp*100)+'%;--high:'+Math.min(100,hi/hp*100)+'%'
    return '<div class="move '+(selected?'active':'')+'" style="'+style+'">'+
      btn('move '+s+' '+i,typeTag(type)+'<span>'+esc(name==='(No Move)'?'Add move':name)+'</span>'+icon('ChevronDown',13),'moveName','Change '+name)+
      btn('detail '+s+' '+i,'<span class="damage"><strong>'+range+'</strong><span class="track"><i></i></span></span><span class="ko '+(ko.n===1?'danger':!hi?'muted':'')+'">'+esc(badge)+'</span>','dmg','Damage details for '+name)+
      btn('mod '+s+' '+i,icon('SlidersHorizontal',15),'icon mod '+(move.isCrit||Object.keys(active(s).mods[i]).length?'changed':''),'Configure '+name)+'</div>'
  }).join('')+'</div>'
}
function stats(s){
  const m=active(s),p=battle.mons[s]
  const stages=Object.fromEntries(Array.from({length:13},(_,i)=>[i-6,i===6?'—':i<6?String(i-6):'+'+(i-6)]))
  return '<div class="stats"><div>Stat</div><div>Base</div><div>IV</div><div>EV</div><div>Stage</div><div>Total</div>'+
    Object.entries(statNames).map(([k,n])=>'<b>'+n+'</b>'+numeric(s+'.base.'+k,p.species.baseStats[k],1,255,n+' base')+numeric(s+'.ivs.'+k,m.ivs[k]??31,0,31,n+' IV')+(game.mgm?'<span>0</span>':numeric(s+'.evs.'+k,m.evs[k]??0,0,252,n+' EV'))+(k==='hp'?'<span>—</span>':select(s+'.boosts.'+k,m.boosts[k]||0,stages,n+' stage'))+'<strong>'+p.stats[k]+'</strong>').join('')+'</div>'+
    '<div class="between statEnd"><small>'+(game.mgm?'Minimal Grinding · EVs off':Object.values(m.evs).reduce((a,b)=>a+b,0)+' / 510 EVs')+'</small>'+btn('resetStats '+s,'Reset stats','link')+'</div>'
}
function card(s){
  const m=active(s)
  return '<article class="surface fighter side'+s+'">'+rosterRow(s)+hero(s)+
   '<div class="traits">'+['ability','item','nature','status'].map((k,i)=>label(['Ability','Held item','Nature','Status'][i],i<2?btn('trait '+s+' '+k,'<span>'+esc(m[k]||'None')+'</span>'+icon('ChevronDown',13),'trait'):select(s+'.'+k,i===3?battle.mons[s].status:m[k],i===2?Object.keys(calc.NATURES).sort():statusNames,k))).join('')+'</div>'+
   '<div class="tabs">'+btn('tab '+s+' 0',icon('Swords',16)+'Moves',slotPanel[s]?'':'on')+btn('tab '+s+' 1',icon('ChartNoAxesColumn',16)+'Stats',slotPanel[s]?'on':'')+
   btn('edit '+s,icon('Pencil',14)+'Edit set','edit')+'</div>'+(slotPanel[s]?stats(s):moveRows(s))+'</article>'
}
function report(){
  const [s,i]=game.focus
  const {name,move,type,r,hi,lo,range,result,hp}=battle.results[s][i]
  const rolls=Array.isArray(r.damage)&&r.damage.length>2?r.damage:[]
  const text=hi?r.fullDesc('%',false):move.category==='Status'?'This move has no direct damage. Apply stat changes in Stats or update the field effects.':'This move deals no damage under the current conditions.'
  const extras=[r.recoil().text,r.recovery().text].filter(Boolean)
  return '<section id="report" class="surface"><div class="between"><h2>'+icon('Crosshair',18)+'Damage breakdown</h2>'+btn('copy',icon('Copy',15)+'Copy','link')+'</div>'+
  '<div class="summary"><strong>'+esc(active(s).species)+'</strong>'+icon('ArrowRight',15)+'<b style="color:'+color[type]+'">'+esc(name)+'</b>'+icon('ArrowRight',15)+'<strong>'+esc(active(1-s).species)+'</strong><span class="total">'+lo+' – '+hi+' HP &nbsp; ('+range+')</span><strong class="verdict">'+esc(result)+'</strong></div>'+
  '<p id="desc">'+esc(text)+(extras.length?' · '+esc(extras.join(' · ')):'')+'</p>'+
  (rolls.length?'<div class="rolls"><small>Damage rolls</small>'+rolls.map(v=>'<span class="'+(v>=r.defender.curHP()?'lethal':'')+'">'+v+'</span>').join('')+'</div>':'')+'</section>'
}
function render(){
  battle=calculateBattle()
  const old=window.scrollY
  $('#app').innerHTML='<div class="heading"><h1>Damage Calculator</h1>'+btn('settings','<span class="dot"></span>'+game.mode+icon('ChevronDown',13),'mode')+
    '<div class="spacer"></div>'+btn('team',watch?icon('RefreshCw',14)+'Watching save':esc(game.source),'source')+
    btn('notes',icon('FileText',15)+'<span>Battle notes</span>','link '+(game.notes?.[game.key]?'hasNotes':''),'Trainer battle notes')+
    btn('reset',icon('RotateCcw',15)+'<span>Reset</span>','link','Reset matchup')+'</div>'+
    fieldBar()+'<div class="jumps">'+[0,1].map(s=>btn('jump '+s,img(active(s).species)+'<span>'+esc(active(s).species)+'</span>')).join('')+btn('jump 2',icon('Crosshair'),'','Jump to damage breakdown')+'</div>'+
    ([0,1].some(s=>active(s).hp===0)?'<p class="error">A selected Pokémon has fainted. Calculations use its full HP until you change its HP or choose another Pokémon.</p>':'')+
    '<div class="duel">'+card(0)+card(1)+'</div>'+report()+
    '<footer>Rad Red+ &nbsp; / &nbsp; 4.1 &nbsp; · &nbsp; '+(game.mgm?'Minimal Grinding':'EVs enabled')+btn('about','Data &amp; mechanics','link')+'</footer>'
  try{localStorage.setItem('radred-plus-v1',JSON.stringify(game))}catch{}
  if(old)window.scrollTo(0,old)
}
