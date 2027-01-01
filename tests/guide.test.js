const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8')
const context = vm.createContext({})
for(const file of ['trainers.js','guide-data.js','guide-items.js']){
  vm.runInContext(read(file),context)
}
const {trainers,guideChapters,guideItems} = vm.runInContext('({trainers,guideChapters,guideItems})',context)

test('all guide variants and partners have local icons for equipped items',()=>{
  const teams=new Map(trainers.map(t=>[t.key,t]))
  for(const chapter of guideChapters){
    for(const battle of chapter.battles){
      const keys=battle.partner?[...battle.keys,battle.partner]:battle.keys
      for(const key of keys){
        for(const mon of teams.get(key).party){
          if(mon.item)assert.match(guideItems[mon.item],/^data:image\/png;base64,iVBOR/,key+' '+mon.item)
        }
      }
    }
  }
})

test('held items load before the guide and are available offline',()=>{
  const scripts=Array.from(read('index.html').matchAll(/<script src="([^"]+)"/g),m=>m[1])
  assert.ok(scripts.includes('guide-items.js'))
  assert.ok(scripts.indexOf('guide-items.js')<scripts.indexOf('guide.js'))
  assert.match(read('sw.js'),/"guide-items\.js"/)
})
