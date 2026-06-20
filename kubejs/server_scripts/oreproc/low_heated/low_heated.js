ServerEvents.recipes(event => {
// Andesite
  event.custom({
  "type": "create:mixing",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "item": 'minecraft:andesite',
    }
  ],
  "results": [
    {
      "amount": 96,
      "id": "kubejs:molten_andesite"
    }
  ]
})

// Pyrite
  event.custom({
  "type": "create:mixing",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "item": 'kubejs:raw_pyrite',
    }
  ],
  "results": [
    {
      "amount": 96,
      "id": "kubejs:molten_pyrite"
    }
  ]
})

// Zinc
  event.custom({
  "type": "create:mixing",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "item": 'create:raw_zinc',
    }
  ],
  "results": [
    {
      "amount": 96,
      "id": "kubejs:molten_zinc"
    }
  ]
})
})