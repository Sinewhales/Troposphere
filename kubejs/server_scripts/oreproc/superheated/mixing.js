ServerEvents.recipes(event => {


// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 216)], 'kubejs:raw_pyrite').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 216)], 'create:raw_zinc').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_andesite', 216)], 'minecraft:andesite').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_copper', 216)], 'minecraft:raw_copper').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_silver', 216)], 'occultism:raw_silver').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_gold', 216)], 'minecraft:raw_gold').superheated()



})