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

event.custom({
  "type": "iceandfire:dragonforge",
  "dragonType": "fire",
  "cookTime": 400,
  "input": {
    "item": 'minecraft:gold_ingot'
  },
  "blood": {
    "item": "minecraft:blaze_powder"
  },
  "result": {
    "id": 'netheragriculture:blazing_gold_ingot',
    "count": 1           
  }
})

event.custom({
  "type": "iceandfire:dragonforge",
  "dragonType": "fire",
  "cookTime": 400,
  "input": {
    "item": 'create:zinc_ingot'
  },
  "blood": {
    "item": 'minecraft:copper_ingot'
  },
  "result": {
    "id": 'create:brass_ingot',
    "count": 4        
  }
})


})


