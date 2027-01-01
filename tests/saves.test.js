const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const {gzipSync} = require('node:zlib')

// Load the same browser bundles used by index.html.
const context = vm.createContext({})
for (const file of ['engine','reader','inflate','saves']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8'),context)
}
const {parse} = vm.runInContext('saveReader',context)

function writeParty(bytes,offset) {
  bytes.writeUInt16LE(1,offset+32) // Bulbasaur
  bytes.writeUInt16LE(33,offset+44)
  bytes[offset+80]=16
  bytes[offset+84]=12
  bytes.writeUInt16LE(21,offset+86)
  bytes.writeUInt16LE(32,offset+88)
  for(let i=90;i<100;i+=2)bytes.writeUInt16LE(15,offset+i)
}
function boxed(species=25) {
  const record=Buffer.alloc(58)
  record.writeUInt16LE(0x0202,18)
  record.writeUInt16LE(species,28)
  record.writeUInt16LE(200,30)
  record.writeUInt32LE(125000,32)
  record.writeUIntLE(85+33*1024+237*1024**2+98*1024**3,39,5)
  record.set([1,2,3,4,5,6],44)
  record.writeUInt32LE(0x3fffffff,54)
  return record
}

function battery() {
  const b=Buffer.alloc(0x20000)
  // Two rotated banks. Section 5 in the newer one wraps to section 6.
  for(const [base,seq] of [[0,8],[0xe000,9]]){
    for(let id=0;id<14;id++){
      const pos=base+((id+seq-1)%14)*4096
      b.writeUInt16LE(id,pos+0xff4)
      b.writeUInt32LE(0x08012025,pos+0xff8)
      b.writeUInt32LE(seq,pos+0xffc)
      if(id===1){
        b[pos+52]=1
        writeParty(b,pos+56)
      }
      if(id===5&&seq===8)boxed(4).copy(b,pos+4)
    }
  }
  return b
}

test('reads all 750 positions including records split across sector footers',()=>{
  const b=battery()
  const sections=[0x1b000,0xe000,0xf000,0x10000,0x11000,0x12000,0x13000,0x14000,0x15000]
  const data=Buffer.concat(Array.from({length:570},()=>boxed()))
  for(let i=0;i<data.length;i++){
    const off=i+4
    b[sections[Math.floor(off/4080)]+off%4080]=data[i]
  }
  const extra=Buffer.concat(Array.from({length:90},()=>boxed()))
  extra.copy(b,0x1eb0c,0,1252)
  extra.copy(b,0x1f000,1252)
  extra.copy(b,0x18f18,0,216)
  extra.copy(b,0x19000,216,3480)
  extra.copy(b,0x160b0,3480)
  const {team,pc}=parse(b)
  assert.equal(team.length,1)
  assert.equal(team[0].species,'Bulbasaur')
  assert.equal(team[0].hp,21)
  assert.equal(team[0].status,'brn')
  assert.equal(pc.length,750)
  for(const [i,{box,slot,mon}] of pc.entries()){
    assert.equal(box,Math.floor(i/30)+1)
    assert.equal(slot,i%30+1)
    assert.equal(mon.species,'Pikachu')
    assert.equal(mon.level,50)
    assert.equal(mon.item,'Leftovers')
    assert.equal(mon.hp,undefined)
    assert.deepEqual([...mon.moves],['Thunderbolt','Tackle','Hidden Power Dark','Quick Attack'])
    assert.deepEqual({...mon.evs},{hp:1,atk:2,def:3,spe:4,spa:5,spd:6})
  }
})

test('ignores stale banks, empty slots, eggs and invalid species without compacting positions',()=>{
  const b=battery()
  assert.equal(parse(b).pc.length,0)
  const egg=boxed()
  egg[57]|=64
  egg.copy(b,0x1b004)
  boxed(65534).copy(b,0x1b004+58)
  b.fill(255,0x1b004+116,0x1b004+174)
  const last=boxed()
  last.writeUInt32LE(0,32)
  last.copy(b,0x1b004+29*58)
  const {pc}=parse(b)
  assert.equal(pc.length,1)
  assert.equal(pc[0].slot,30)
  assert.equal(pc[0].mon.level,1)
  assert.throws(()=>parse(Buffer.alloc(0x20000)),/No playable/)
})

test('reads only live EWRAM in raw memory, mGBA and compressed VBA states',()=>{
  const ram=Buffer.alloc(0x40000)
  ram[0x24029]=1
  writeParty(ram,0x24284)
  for(const offset of [0x29318,0x3cb44,0x27434,0x24638])boxed().copy(ram,offset)
  const mgba=Buffer.alloc(0x61000)
  mgba.write('BPRE',28)
  ram.copy(mgba,0x21000)
  const vba=Buffer.alloc(0x48020)
  vba.write('BPRE',16)
  ram.copy(vba,0x8020)
  for(const input of [ram,mgba,gzipSync(Buffer.concat([vba,battery()]))]){
    const {pc}=parse(input)
    assert.deepEqual(Array.from(pc,p=>p.box),[1,20,23,25])
  }
})

test('skips records split across mismatched save sequences',()=>{
  const b=battery()
  // Slot 71 has 16 bytes in section 5 and 42 in section 6.
  boxed().copy(b,0x1bfe0,0,16)
  boxed().copy(b,0xe000,16)
  boxed().copy(b,0xe000+42)
  assert.equal(parse(b).pc.length,2)
  b.writeUInt32LE(7,0x1bffc)
  const {pc}=parse(b)
  assert.equal(pc.length,1)
  assert.equal(pc[0].slot,12)
})

test('64 KiB saves read the first bank without the extra shared sectors',()=>{
  const {pc}=parse(battery().subarray(0,0x10000))
  assert.equal(pc.length,1)
  assert.equal(pc[0].mon.species,'Charmander')
})
