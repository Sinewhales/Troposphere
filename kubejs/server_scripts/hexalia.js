ServerEvents.recipes(event => {
// Redstone Soup 
event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'vintagedelight:vinegar_bottle'
    },
    {
      "item": 'minecraft:redstone'
    },
    {
      "item": 'minecraft:beetroot'
    },
    {
      "item": 'hexalia:mandrake'
    }
  ],
  "result": {
    "item": 'kubejs:redstone_soup'
  }
})
})
