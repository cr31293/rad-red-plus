const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const context = vm.createContext({})
for(const file of ['engine','trainers','battle']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file+'.js'),'utf8'),context)
}
const {game,movePC,active} = vm.runInContext('({game,movePC,active})',context)

test.beforeEach(()=>{
  Object.assign(game,vm.runInContext('initial()',context))
  game.pc=[{box:1,slot:30,mon:{species:'Pikachu',level:93,item:'Light Ball',moves:['Thunderbolt']}},
           {box:25,slot:30,mon:{species:'Pikachu',level:97,item:'Leftovers',moves:['Surf']}}]
})

test('swaps the selected slots, preserves edits and recalculates trainer scaling',()=>{
  game.index[0]=3
  game.foe=[{offset:2,level:83}]
  const original=active(0)
  original.hp=17
  original.boosts.atk=2
  assert.ok(movePC('swap',25,30))
  assert.equal(game.team.length,6)
  assert.equal(active(0).item,'Leftovers')
  assert.equal(active(0).moves[0],'Surf')
  assert.equal(game.foe[0].level,95)
  assert.equal(game.pc[1].mon,original)
  assert.equal(game.pc[0].mon.item,'Light Ball')
  assert.ok(movePC('swap',25,30))
  assert.deepEqual(active(0),original)
  assert.equal(game.foe[0].level,83)
})

test('deposits and withdraws the last slot without leaving an invalid active index',()=>{
  game.index[0]=5
  const member=active(0)
  assert.ok(movePC('deposit',3,17))
  assert.equal(game.team.length,5)
  assert.equal(game.index[0],4)
  assert.equal(game.pc[2].mon,member)
  assert.ok(movePC('add',3,17))
  assert.equal(game.team.length,6)
  assert.deepEqual(active(0),member)
  assert.equal(game.pc.length,2)
})

test('rejects overwrites, invalid positions, oversize parties and depositing the last member',()=>{
  const original=JSON.stringify(game)
  for(const args of [['add',1,30],['deposit',1,30],['swap',1,2],['deposit',1,0],['deposit',26,1]]){
    assert.equal(movePC(...args),undefined)
  }
  assert.equal(JSON.stringify(game),original)
  game.team.length=1
  assert.equal(movePC('deposit',2,3),undefined)
  assert.equal(game.team.length,1)
  assert.equal(game.pc.length,2)
})
