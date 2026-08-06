ServerEvents.recipes(event => {
  event.recipes.create.compacting(['kubejs:pyrite_ingot'], Fluid.of('kubejs:molten_pyrite', 144))
  event.recipes.create.compacting(['minecraft:andesite'], Fluid.of('kubejs:molten_andesite', 144))
  event.recipes.create.compacting(['create:zinc_ingot'], Fluid.of('kubejs:molten_zinc', 144))
  event.recipes.create.compacting(['create:andesite_alloy'], Fluid.of('kubejs:molten_andesite_alloy', 144))
  event.recipes.create.compacting(['minecraft:copper_ingot'], Fluid.of('kubejs:molten_copper', 144))
  event.recipes.create.compacting(['create:brass_ingot'], Fluid.of('kubejs:molten_brass', 144))
  event.recipes.create.compacting(['occultism:silver_ingot'], Fluid.of('kubejs:molten_silver', 144))
  event.recipes.create.compacting(['minecraft:gold_ingot'], Fluid.of('kubejs:molten_gold', 144))
  event.recipes.create.compacting(['createaddition:electrum_ingot'], Fluid.of('kubejs:molten_electrum', 144))

  // Blazing Gold
  event.custom({
  "type": "create:compacting",
  "heat_requirement": "cooled",
  "ingredients": [
    {
      "type": "neoforge:single",
      "fluid": "kubejs:molten_blazing_gold",
      "amount": 144
    }
  ],
  "results": [
    {
        "id": 'netheragriculture:blazing_gold_ingot',
        "count": 1
      }
  ]
})
})

// Blazing Gold