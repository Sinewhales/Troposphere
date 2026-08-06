ServerEvents.recipes(event => {
// Andesite Alloy
  event.custom({
  "type": "create:mixing",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "type": "neoforge:single",
      "amount": 144,
      "fluid": "kubejs:molten_andesite"
    },
        {
      "type": "neoforge:single",
      "amount": 144,
      "fluid": "kubejs:molten_zinc"
    }
  ],
  "results": [
    {
      "amount": 288,
      "id": "kubejs:molten_andesite_alloy"
    }
  ]
})

// Low Carbon Iron
  event.custom({
  "type": "create:compacting",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "item": 'minecraft:iron_ingot'
    },
        {
          "item": 'oritech:coal_dust'
    }
  ],
  "results": [
    {
      "id": 'kubejs:low_carbonated_iron',
      "count": 1
    }
  ]
})

})