ServerEvents.recipes(event => {


// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 216)], 'kubejs:crushed_pyrite').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 216)], 'create:crushed_raw_zinc').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_copper', 216)], 'create:crushed_raw_copper').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_silver', 216)], 'create:crushed_raw_silver').superheated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_gold', 216)], 'create:crushed_raw_gold').superheated()
  
})