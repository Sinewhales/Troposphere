ServerEvents.recipes(event => {
// Steel
event.remove({ id: 'oritech:foundry/alloy/steel' })
event.remove({ id: 'oritech:crafting/alloy/steel' })
event.remove({ id: 'oritech:mixing/compat/create/steel' })

event.custom({
  "type": "iceandfire:dragonforge",
  "dragonType": "fire",
  "cookTime": 750,
  "input": {
    "item": 'minecraft:iron_ingot'
  },
  "blood": {
    "item": "minecraft:coal"
  },
  "result": {
    "id": 'oritech:steel_ingot',
    "count": 4           
  }
})
})


