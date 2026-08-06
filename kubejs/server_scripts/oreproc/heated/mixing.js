ServerEvents.recipes(event => {


// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:raw_pyrite').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 144)], 'create:raw_zinc').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_andesite', 144)], 'minecraft:andesite').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_copper', 144)], 'minecraft:raw_copper').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_silver', 144)], 'occultism:raw_silver').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_gold', 144)], 'minecraft:raw_gold').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:blazing_blood', 144)], 'minecraft:blaze_rod').heated()

// Turn Ingots back into fluids
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:pyrite_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 144)], 'create:zinc_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_copper', 144)], 'minecraft:copper_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_brass', 144)], 'create:brass_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_silver', 144)], 'occultism:silver_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_gold', 144)], 'minecraft:gold_ingot').heated()

})