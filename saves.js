// Parse a local save, state or a read-only snapshot of the party.
const saveReader = (() => {
  Object.assign(radicalRedSaveConstants.mons,{1191:'Cramorant-Gorging',1064:'Silvally-Fairy',725:'Arceus-Bug',1073:'Magearna-Original'})
  const species = new Map(Object.keys(calc.SPECIES[9]).map(n=>[calc.toID(n),n]))
  const items = new Map(calc.ITEMS[9].map(n=>[calc.toID(n),n]))
  const itemAliases={'Charzardite X':'Charizardite X','Charzardite Y':'Charizardite Y',Blastoisnite:'Blastoisinite',Kangaskanite:'Kangaskhanite',Aerodactlite:'Aerodactylite',Houndoomnite:'Houndoominite',Duraludite:'Duraludonite','Rusty Sword':'Rusted Sword','Rusty Shield':'Rusted Shield','Jacoba Berry':'Jaboca Berry','Marang Berry':'Maranga Berry'}
  const moves = new Map(Object.keys(calc.MOVES[9]).map(n=>[calc.toID(n),n]))
  moves.set('infernoparade','Infernal Parade')
  moves.set('soupercellslam','Supercell Slam')
  const slotSize=58,boxSize=30*slotSize
  const stats = ['hp','atk','def','spe','spa','spd']
  const u16=(b,i)=>b[i]|b[i+1]<<8
  const u32=(b,i)=>(u16(b,i)|u16(b,i+2)<<16)>>>0
  const text=(b,i,n)=>String.fromCharCode(...b.subarray(i,i+n))
  function decompress(data,limit=8*1024*1024) {
    const decoder = new pako.Inflate({chunkSize:32768})
    let total=0
    const chunks=[]
    decoder.onData=b=>{
      total+=b.length
      if(total>limit) throw Error('State exceeds the supported GBA memory size.')
      chunks.push(b)
    }
    if(!decoder.push(data,true)||decoder.err)throw Error('Could not unpack this state. Try exporting a new save.')
    const raw=new Uint8Array(total)
    let offset=0
    for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.length}
    return raw
  }
  function retroArch(b){
    const invalid=()=>Error('Incomplete RetroArch file. Try the game’s .srm save.')
    if(text(b,0,6)==='#RZIPv'){
      if(b[6]!==1)throw Error('Unsupported RetroArch compression. Use an uncompressed save or state.')
      const chunk=u32(b,8),size=u32(b,12)
      if(b[7]!==35||!size||size>8388608||u32(b,16)||!chunk)throw invalid()
      const raw=new Uint8Array(size)
      for(let pos=20,offset=0;offset<size;offset+=chunk){
        const length=u32(b,pos)
        pos+=4
        if(!length||pos+length>b.length)throw invalid()
        const expected=Math.min(chunk,size-offset)
        const part=decompress(b.subarray(pos,pos+length),expected)
        if(part.length!==expected)throw invalid()
        raw.set(part,offset)
        pos+=length
      }
      b=raw
    }
    if(text(b,0,7)==='RASTATE'){
      for(let pos=8;pos+8<=b.length;){
        const length=u32(b,pos+4)
        if(pos+8+length>b.length)throw invalid()
        if(text(b,pos,4)==='MEM ')return b.subarray(pos+8,pos+8+length)
        pos+=8+Math.ceil(length/8)*8
      }
      throw invalid()
    }
    return b
  }
  function valid(b,i){
    const level=b[i+84],max=u16(b,i+88),sp=u16(b,i+32)
    return level>=1&&level<=100&&max>0&&max<=800&&u16(b,i+86)<=max&&sp>0
      &&species.has(calc.toID(radicalRedSaveConstants.mons[sp]))
      &&[44,46,48,50].every(j=>u16(b,i+j)<1024)
      &&[90,92,94,96,98].every(j=>u16(b,i+j)>0&&u16(b,i+j)<1100)
  }
  function readMon(b,i,slot,info,boxed=false){
    const data=boxed
      ?radicalRedSaveReader.parseBox(b.subarray(i,i+slotSize),slot,info,{})
      :radicalRedSaveReader.parseParty(b.subarray(i,i+100),slot,info,{})
    if(!data)return null
    const name=species.get(calc.toID(data.speciesName))
    const packed=u32(b,i+(boxed?54:72))
    if(!name||(packed&0x40000000))return null // Unsupported form or egg
    const mon={
      species:name,level:boxed?data.level:b[i+84],pid:data.pid,
      gender:data.gender,ability:data.abilityName,nature:data.natureName,item:data.itemName||'',
      moves:data.moveNames.map(n=>moves.get(calc.toID(n))||'(No Move)'),
      ivs:{},evs:{}
    }
    if(!boxed){
      const status=u32(b,i+80)
      mon.hp=u16(b,i+86)
      mon.savedMax=u16(b,i+88)
      mon.status=status&7?'slp':status&128?'tox':status&8?'psn':status&16?'brn':status&32?'frz':status&64?'par':''
    }
    stats.forEach((s,j)=>{mon.ivs[s]=packed>>>(5*j)&31;mon.evs[s]=b[i+(boxed?44:56)+j]})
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
      if(m)team.push(m)
    }
    return team.length?team:null
  }
  // CFRU compresses each PC slot to 58 bytes. Keep physical positions even
  // when a box has gaps or contains multiple members of the same species.
  function readBoxes(storage,info){
    const pc=[]
    for(let i=0;i<25*30;i++){
      const offset=i*slotSize,sp=u16(storage,offset+28)
      if(!sp||sp===0xffff)continue
      const slot=i%30+1
      const mon=readMon(storage,offset,slot,info,true)
      if(mon)pc.push({box:Math.floor(i/30)+1,slot,mon})
    }
    return pc
  }
  function batteryStorage(b,sections){
    const storage=new Uint8Array(25*boxSize)
    // Reassemble each region without sector footers. A record may straddle
    // two sectors, even when their physical order wraps around the save bank.
    function region(firstBox,count,offset,parts){
      const end=(firstBox-1+count)*boxSize
      let dest=(firstBox-1)*boxSize
      for(const [index,part] of parts.entries()){
        const size=Math.min(0xff0-offset,end-dest)
        if(part!=null){
          // Skip partial records next to a missing or out-of-date section.
          const start=parts[index-1]==null?(slotSize-dest%slotSize)%slotSize:0
          const stop=parts[index+1]==null?size-(dest+size)%slotSize:size
          storage.set(b.subarray(part+offset+start,part+offset+stop),dest+start)
        }
        dest+=size
        offset=0
        if(dest>=end)break
      }
    }
    region(1,19,4,sections.slice(5,14))
    // Sectors 30 and 31 are shared across both banks of a 128 KiB save.
    if(b.length>=0x20000)region(20,3,0xb0c,[0x1e000,0x1f000])
    region(23,2,0x1f08-0xff0,[sections[2],sections[3]])
    region(25,1,0xb0,[sections[0]])
    return storage
  }
  function memoryStorage(b,base){
    // CFRU sPokemonBoxMonPtrs, relative to the start of EWRAM.
    const storage=new Uint8Array(25*boxSize)
    for(const [first,count,address] of [[1,19,0x29318],[20,3,0x3cb44],[23,2,0x27434],[25,1,0x24638]]){
      storage.set(b.subarray(base+address,base+address+count*boxSize),(first-1)*boxSize)
    }
    return storage
  }
  function parse(raw){
    let b=new Uint8Array(raw)
    if(b.length>8*1024*1024)throw Error('Select a save or save state, not the game ROM.')
    b=retroArch(b)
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
        const {i,seq}=slots[0],bank=i<0xe000?0:0xe000
        const sections=Array(14)
        for(let pos=bank;pos<bank+0xe000;pos+=4096){
          const id=u16(b,pos+0xff4)
          if(id<14&&u32(b,pos+0xff8)===0x08012025&&u32(b,pos+0xffc)===seq)sections[id]=pos
        }
        const info=sections[0]!=null&&sections[4]!=null
          ?radicalRedSaveReader.readRandomizerInfo(b,sections[0],sections[4]):{}
        const team=party(b,i+56,b[i+52],info)
        if(team)return {team,pc:readBoxes(batteryStorage(b,sections),info),format:'Battery save'}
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
        const info=radicalRedSaveReader.readRandomizerInfo(b,base+0x24588,base+0x2552c+3*0xff0)
        const team=party(b,start,count,info)
        if(team)return {team,pc:readBoxes(memoryStorage(b,base),info),format:mgba?'mGBA state':vba?'Delta / VBA state':'GBA memory'}
      }
    }
    throw Error('No playable Rad Red 4.1 party found. Save in-game and choose the game’s .srm or .sav file.')
  }
  return {parse}
})()
