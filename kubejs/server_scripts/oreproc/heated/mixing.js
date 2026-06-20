ServerEvents.recipes(event => {


// Heated
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:raw_pyrite').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 144)], 'create:raw_zinc').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_andesite', 144)], 'minecraft:andesite').heated()

// Turn Ingots back into fluids
  event.recipes.create.mixing([Fluid.of('kubejs:molten_pyrite', 144)], 'kubejs:pyrite_ingot').heated()
  event.recipes.create.mixing([Fluid.of('kubejs:molten_zinc', 144)], 'create:zinc_ingot').heated()

})