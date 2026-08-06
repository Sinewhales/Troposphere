ServerEvents.recipes(event => {


// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:crushed_pyrite').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 144)], 'create:crushed_raw_zinc').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_copper', 144)], 'create:crushed_raw_copper').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_silver', 144)], 'create:crushed_raw_silver').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_gold', 144)], 'create:crushed_raw_gold').heated()
  
})