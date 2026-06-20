ServerEvents.recipes(event => {
  event.recipes.create.compacting(['kubejs:pyrite_ingot'], Fluid.of('kubejs:molten_pyrite', 144))
  event.recipes.create.compacting(['minecraft:andesite'], Fluid.of('kubejs:molten_andesite', 144))
  event.recipes.create.compacting(['create:zinc_ingot'], Fluid.of('kubejs:molten_zinc', 144))
  event.recipes.create.compacting(['create:andesite_alloy'], Fluid.of('kubejs:molten_andesite_alloy', 144))
})