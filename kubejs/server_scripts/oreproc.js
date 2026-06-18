ServerEvents.recipes(event => {
// Pyrite
// Lowheated loss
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

// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:raw_pyrite').heated()

// Compacting to Ingot
  event.recipes.create.compacting(['kubejs:pyrite_ingot'], Fluid.of('kubejs:molten_pyrite', 144))
})