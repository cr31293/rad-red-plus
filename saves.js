// Everything here operates on a file the player picked. No network or file writes.
const saveReader = (() => {
  Object.assign(radicalRedSaveConstants.mons,{1191:'Cramorant-Gorging',1064:'Silvally-Fairy',725:'Arceus-Bug',1073:'Magearna-Original'})
  const species = new Map(Object.keys(calc.SPECIES[9]).map(n=>[calc.toID(n),n]))
  const items = new Map(calc.ITEMS[9].map(n=>[calc.toID(n),n]))
  const itemAliases={'Charzardite X':'Charizardite X','Charzardite Y':'Charizardite Y',Blastoisnite:'Blastoisinite',Kangaskanite:'Kangaskhanite',Aerodactlite:'Aerodactylite',Houndoomnite:'Houndoominite',Duraludite:'Duraludonite','Rusty Sword':'Rusted Sword','Rusty Shield':'Rusted Shield','Jacoba Berry':'Jaboca Berry','Marang Berry':'Maranga Berry'}
  const moves = new Map(Object.keys(calc.MOVES[9]).map(n=>[calc.toID(n),n]))
  moves.set('infernoparade','Infernal Parade')
  moves.set('soupercellslam','Supercell Slam')
  const stats = ['hp','atk','def','spe','spa','spd']
  const u16=(b,i)=>b[i]|b[i+1]<<8
  const u32=(b,i)=>(u16(b,i)|u16(b,i+2)<<16)>>>0
  const text=(b,i,n)=>String.fromCharCode(...b.subarray(i,i+n))
  function decompress(data) {
    const decoder = new pako.Inflate({chunkSize:32768})
    let total=0
    const chunks=[]
    decoder.onData=b=>{
      total+=b.length
      if(total>8*1024*1024) throw Error('State exceeds the supported GBA memory size.')
      chunks.push(b)
    }
    if(!decoder.push(data,true)||decoder.err)throw Error('Could not unpack this state. Try exporting a new save.')
    const raw=new Uint8Array(total)
    let offset=0
    for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.length}
    return raw
  }
  function valid(b,i){
    const level=b[i+84],max=u16(b,i+88),sp=u16(b,i+32)
    return level>=1&&level<=100&&max>0&&max<=800&&u16(b,i+86)<=max&&sp>0
      &&species.has(calc.toID(radicalRedSaveConstants.mons[sp]))
      &&[44,46,48,50].every(j=>u16(b,i+j)<1024)
      &&[90,92,94,96,98].every(j=>u16(b,i+j)>0&&u16(b,i+j)<1100)
  }
  function readMon(b,i,slot,info){
    const data=radicalRedSaveReader.parseParty(b.subarray(i,i+100),slot,info,{})
    const status=u32(b,i+80), packed=u32(b,i+72)
    const mon={
      species:species.get(calc.toID(data.speciesName)),level:b[i+84],
      gender:data.gender,ability:data.abilityName,nature:data.natureName,item:data.itemName||'',
      moves:data.moveNames.map(n=>moves.get(calc.toID(n))||'(No Move)'),
      ivs:{},evs:{},hp:u16(b,i+86),savedMax:u16(b,i+88),
      status:status&7?'slp':status&128?'tox':status&8?'psn':status&16?'brn':status&32?'frz':status&64?'par':'',
      egg:Boolean(packed&0x40000000)
    }
    stats.forEach((s,j)=>{mon.ivs[s]=packed>>>(5*j)&31;mon.evs[s]=b[i+56+j]})
    mon.item=items.get(calc.toID(mon.item))||itemAliases[mon.item]||mon.item
    if(mon.item==='Applite')mon.item=mon.species==='Appletun'?'Appletunite':'Flapplite'
    if(mon.ability==='Pheonix Down')mon.ability='Phoenix Down'
    if(mon.moves.includes('Hidden Power')){
      const types='Fighting Flying Poison Ground Rock Bug Ghost Steel Fire Water Grass Electric Psychic Ice Dragon Dark'.split(' ')
      const bits=stats.reduce((v,k,j)=>v+((mon.ivs[k]&1)<<j),0)
      mon.moves[mon.moves.indexOf('Hidden Power')]='Hidden Power '+types[Math.floor(bits*15/63)]
    }
    return mon
  }
  function party(b,start,count,info){
    const team=[]
    for(let s=0;s<count;s++){
      const i=start+s*100
      if(!valid(b,i))return null
      const m=readMon(b,i,s,info)
      if(!m.egg)team.push(m)
    }
    return team.length?team:null
  }
  function parse(raw){
    let b=new Uint8Array(raw)
    if(b.length>8*1024*1024)throw Error('Select a save or save state, not the game ROM.')
    if((b[0]===31&&b[1]===139)||(b[0]===120&&[1,94,156,218].includes(b[1])&&b.length>0x20010))b=decompress(b)
    if(text(b,1,3)==='PNG'){
      for(let pos=8;pos+12<=b.length;){
        const length=new DataView(b.buffer,b.byteOffset+pos,4).getUint32(0)
        if(text(b,pos+4,4)==='gbAs'){b=decompress(b.subarray(pos+8,pos+8+length));break}
        pos+=12+length
      }
    }
    // FireRed rotates sectors between two save banks. Find sector 1 by its footer.
    if([0x20000,0x20010,0x20008,0x10000].includes(b.length)){
      const slots=[]
      for(let i=0;i+4096<=Math.min(b.length,0x1c000);i+=4096){
        if(u16(b,i+0xff4)===1&&u32(b,i+0xff8)===0x08012025&&b[i+52]>=1&&b[i+52]<=6)
          slots.push({i,seq:u32(b,i+0xffc)})
      }
      slots.sort((x,y)=>(y.seq-x.seq)|0)
      if(slots.length){
        const {i}=slots[0]
        const info=radicalRedSaveReader.__test.readRandomizerSaveInfo(b)
        const team=party(b,i+56,b[i+52],info)
        if(team)return {team,format:'Battery save'}
      }
    }
    // VBA-M and Delta serialize EWRAM after a variable-sized CPU/IWRAM prefix.
    // The party/count distance stays constant across versions. Avoid the backup
    // battery image at the end of a state and the opponent's party in RAM.
    const mgba=text(b,28,4)==='BPRE'&&b.length>=0x61000
    const vba=text(b,16,4)==='BPRE'||text(b,4,12)==='POKEMON FIRE'
    if(mgba||vba||b.length===0x40000){
      const min=mgba?0x21000:vba?0x8000:0
      const max=vba?Math.min(0x20000,b.length-0x40000):min
      for(let base=min;base<=max;base++){
        const start=base+0x24284,count=b[base+0x24029]
        if(count<1||count>6||!valid(b,start))continue
        const team=party(b,start,count,{})
        if(team)return {team,format:mgba?'mGBA state':vba?'Delta / VBA state':'GBA memory'}
      }
    }
    throw Error('No playable Rad Red 4.1 party found. In Delta, save in-game and use Manage Save File → Export Save File. Choose the resulting .sav here.')
  }
  return {parse}
})()
