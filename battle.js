const dex=calc.SPECIES[9], moveDex=calc.MOVES[9]
const allSpecies=Object.keys(dex).sort(), allMoves=Object.keys(moveDex).sort()
const statNames={hp:'HP',atk:'Atk',def:'Def',spa:'SpA',spd:'SpD',spe:'Spe'}
const statusNames={'':'Healthy',brn:'Burned',par:'Paralyzed',psn:'Poisoned',tox:'Toxic',slp:'Asleep',frz:'Frostbite'}
const weatherNames={'':'Clear',Sun:'Sun',Rain:'Rain',Sand:'Sandstorm',Snow:'Snow',Hail:'Hail','Harsh Sunshine':'Harsh sun','Heavy Rain':'Heavy rain','Strong Winds':'Strong winds'}
const terrainNames={'':'None',Electric:'Electric',Grassy:'Grassy',Misty:'Misty',Psychic:'Psychic'}
const weatherAbilities={Drizzle:'Rain',Drought:'Sun','Sand Stream':'Sand','Snow Warning':'Snow','Primordial Sea':'Heavy Rain','Desolate Land':'Harsh Sunshine','Delta Stream':'Strong Winds','Orichalcum Pulse':'Sun'}
const terrains={'Electric Surge':'Electric','Grassy Surge':'Grassy','Psychic Surge':'Psychic','Misty Surge':'Misty','Hadron Engine':'Electric'}
const commonEffects={trick:'Trick Room',isGravity:'Gravity',isMagicRoom:'Magic Room',isWonderRoom:'Wonder Room',isDarkAura:'Dark Aura',isFairyAura:'Fairy Aura',isAuraBreak:'Aura Break',isBeadsOfRuin:'Beads of Ruin',isSwordOfRuin:'Sword of Ruin',isTabletsOfRuin:'Tablets of Ruin',isVesselOfRuin:'Vessel of Ruin'}
const sideEffects={isSR:'Stealth Rock',isReflect:'Reflect',isLightScreen:'Light Screen',isAuroraVeil:'Aurora Veil',isTailwind:'Tailwind',isHelpingHand:'Helping Hand',isProtected:'Protect',isSeeded:'Leech Seed',isFriendGuard:'Friend Guard',isForesight:'Foresight',isBattery:'Battery',isPowerSpot:'Power Spot',isFlowerGift:'Flower Gift',isSwitching:'Switching out',steelsurge:'Steelsurge'}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,Math.round(Number(n)||0)))
const copy=o=>JSON.parse(JSON.stringify(o))
const startsActive=ability=>['Intimidate','Download','Intrepid Sword','Dauntless Shield','Slow Start','Bull Rush','Quill Rush','Illusion'].includes(ability)
const makeMon=(species,level=85,props={})=>({
  species,level,gender:dex[species].gender||'M',ability:dex[species].abilities[0],nature:'Serious',item:'',status:'',
  abilityOn:startsActive(props.ability||dex[species].abilities[0]),
  moves:[],mods:[{},{},{},{}],boosts:{},evs:{},ivs:{},...copy(props)
})
function sample(){
  return [
    ['Garchomp','Jolly','Rough Skin','Life Orb','Dragon Claw','Earthquake','Stone Edge','Fire Fang'],
    ['Charizard','Timid','Blaze','Charcoal','Flamethrower','Air Slash','Scorching Sands','Roost'],
    ['Greninja','Naive','Protean','Expert Belt','Ice Beam','Hydro Pump','Dark Pulse','U-turn'],
    ['Gengar','Timid','Levitate','Focus Sash','Shadow Ball','Sludge Bomb','Thunderbolt','Destiny Bond'],
    ['Scizor','Adamant','Technician','Choice Band','Bullet Punch','U-turn','Knock Off','Close Combat'],
    ['Rotom-Wash','Bold','Levitate','Leftovers','Volt Switch','Hydro Pump','Will-O-Wisp','Pain Split']
  ].map(([species,nature,ability,item,...moves])=>makeMon(species,85,{nature,ability,item,moves}))
}
function initial(){
  return {team:sample(),foe:[],index:[0,0],mode:'Hardcore',mgm:false,field:{},sides:[{},{}],focus:[0,0],source:'Sample team'}
}
let game=initial()
const trainer=()=>trainers.find(t=>t.key===game.key)
const roster=s=>s?game.foe:game.team
const active=s=>roster(s)[game.index[s]]
const highest=()=>Math.max(...game.team.map(m=>m.level))
const trainerLevel=m=>m.offset==null?m.level:clamp(highest()-m.offset,1,100)
function scaleTeam(){
  for(const m of game.foe)if(m.offset!=null)m.level=trainerLevel(m)
}
// Exchange the selected party member and one physical PC slot. Keep the
// outgoing set (including edits and current HP) available for a return swap.
function movePC(mode,box,slot){
  if(!Number.isInteger(box)||box<1||box>25||!Number.isInteger(slot)||slot<1||slot>30)return
  const pc=game.pc??=[]
  const entry=pc.find(e=>e.box===box&&e.slot===slot)
  const index=game.index[0],outgoing=game.team[index]
  let message
  if(mode==='deposit'){
    if(entry||game.team.length===1)return
    pc.push({box,slot,mon:outgoing})
    game.team.splice(index,1)
    game.index[0]=Math.min(index,game.team.length-1)
    message=outgoing.species+' moved to Box '+box
  }else{
    if(!entry)return
    const m=entry.mon
    const incoming=makeMon(m.species,m.level,m)
    if(mode==='add'&&game.team.length<6){
      game.index[0]=game.team.push(incoming)-1
      pc.splice(pc.indexOf(entry),1)
      message=m.species+' joined your party'
    }else if(mode==='swap'){
      game.team[index]=incoming
      entry.mon=outgoing
      message=m.species+' swapped with '+outgoing.species
    }else return
  }
  game.source='Custom team'
  scaleTeam()
  return message
}
function resetField(){
  const effect=game.mode==='Hardcore'?trainer()?.effect||'':''
  game.field={gameType:trainer()?.effect?.includes('DOUBLES')?'Doubles':'Singles'}
  game.sides=[{},{}]
  for(const [label,value] of Object.entries({'SANDSTORM':'Sand','DESOLATE LAND':'Harsh Sunshine','PRIMORDIAL SEA':'Heavy Rain','RAIN':'Rain','SUN':'Sun','SNOW':'Snow','HAIL':'Hail'}))
    if(effect.includes('PERMANENT '+label))game.field.weather=value
  for(const terrain of Object.keys(terrainNames).filter(Boolean))
    if(effect.includes(terrain.toUpperCase()+' TERRAIN'))game.field.terrain=terrain
  if(effect.includes('TRICK ROOM'))game.field.trick=true
  if(effect.includes('TAILWIND'))game.sides[1].isTailwind=true
  if(effect.includes('SWAMP'))game.field.swamp=true
  game.field.boss=Boolean(effect)
}
function chooseTrainer(key,slot=0){
  game.key=key
  game.foe=trainer().party.map(m=>makeMon(m.species,m.level,m))
  scaleTeam()
  game.index[1]=slot
  resetField()
}
function pokemon(m){
  const opt={...m,curHP:m.hp,evs:game.mgm?{}:m.evs}
  const effect=game.field.boss?trainer().effect:''
  if(game.foe.includes(m)){
    if(effect.includes('OMNI-BOOSTED')){
      opt.boosts={atk:1,def:1,spa:1,spd:1,spe:1,...m.boosts}
      if(effect.includes('252 HP'))opt.evs={...opt.evs,hp:252}
    }
    if(!m.manualStatus&&effect.includes('PRE-BURNED')&&['Swellow','Ursaring','Ursaluna'].includes(m.species))opt.status='brn'
    if(!m.manualStatus&&effect.includes('PRE-POISONED')&&m.species==='Zangoose')opt.status='tox'
  }else if(!m.manualStatus&&effect.includes('FROSTBITE')&&game.team.indexOf(m)<3)opt.status='frz'
  // Non-battle prizes such as Nuggets do not have an engine item record.
  if(!calc.ITEMS[9].includes(opt.item))opt.item=undefined
  if(m.types)opt.overrides={types:m.types}
  if(m.base)opt.overrides={...opt.overrides,baseStats:m.base}
  return new calc.Pokemon(9,m.species,opt)
}
function fieldFor(mons){
  const f={...game.field}
  for(const mon of [...mons].sort((a,b)=>a.stats.spe-b.stats.spe)){
    f.weather??=weatherAbilities[mon.ability]
    f.terrain??=terrains[mon.ability]
  }
  return f
}
const pct=(n,d)=>Math.floor(1000*n/d)/10
const inverse=calc.Generations.get(9)
const baseTypes=inverse.types
inverse.types={get(key){
  const type=baseTypes.get(key)
  const effectiveness=Object.fromEntries(Object.entries(type.effectiveness).map(([n,v])=>[n,v===1?1:v>1?.5:2]))
  return {...type,effectiveness}
}}
function attack(s,i,mons,field){
  const a=active(s),name=a.moves[i]||'(No Move)',mod=a.mods[i]
  const move=new calc.Move(9,name,{ability:a.ability,item:a.item,species:a.species,...mod})
  const f=new calc.Field({...field,attackerSide:game.sides[s],defenderSide:game.sides[1-s]})
  const effect=field.boss?trainer().effect:''
  const r=calc.calculate(effect.includes('INVERSE BATTLE')?inverse:9,mons[s],mons[1-s],move,f)
  const hp=mons[1-s].maxHP()
  const type=r.move.type
  const effectiveness=mons[1-s].types.reduce((v,t)=>v*(calc.TYPE_CHART[9][type]?.[t]??1),1)
  let factor=1
  if(!s&&effect.includes('IMMUNE TO FIRE')&&type==='Fire')factor=0
  if(!s&&effect.includes('MAGNET RISE')&&type==='Ground'&&!field.isGravity&&name!=='Thousand Arrows')factor=0
  if(!s&&effect.includes('33% LESS')&&effectiveness>1)factor=2/3
  if(s&&effect.includes('75% MORE')&&type==='Grass'&&effectiveness<1)factor=1.75
  const scale=d=>Array.isArray(d)?d.map(scale):Math.floor(d*factor)
  if(factor!==1)r.damage=scale(r.damage)
  const [lo,hi]=r.range()
  const status=move.category==='Status'
  const ko=hi?r.kochance(false):{}
  const result=hi?ko.text||'No KO':status?'Status':'No damage'
  const range=hi?pct(lo,hp)+' – '+pct(hi,hp)+'%':status?'—':'0%'
  const badge=hi?(ko.n&&ko.text&&!ko.text.includes('not a KO')?((ko.chance>0&&ko.chance<1?Math.round(ko.chance*1000)/10+'% ':ko.chance==null?'~':'')+(ko.n===1?'OHKO':ko.n+'HKO')):'—'):status?'Status':'Blocked'
  return {name,type,move,r,lo,hi,range,result,badge,hp,ko}
}
function calculateBattle(){
  const mons=[0,1].map(s=>pokemon(active(s)))
  const field=fieldFor(mons)
  const results=mons.map((m,s)=>[0,1,2,3].map(i=>attack(s,i,mons,field)))
  const speeds=results.map((rows,s)=>Math.floor(rows[0].r.attacker.stats.spe/(s===0&&field.swamp?4:1)))
  const first=speeds[0]===speeds[1]?-1:Number((speeds[1]>speeds[0])!==!!field.trick)
  return {mons,field,results,speeds,first}
}
chooseTrainer('0x56',3)
try{
  const stored=JSON.parse(localStorage.getItem('radred-plus-v1'))
  if(stored?.team?.length&&trainers.some(t=>t.key===stored.key))game=stored
}catch{}
