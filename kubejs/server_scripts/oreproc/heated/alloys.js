ServerEvents.recipes(event => {
// Brass
event.recipes.create.mixing([Fluid.of('kubejs:molten_brass', 288)], [Fluid.of('kubejs:molten_copper', 144), Fluid.of('kubejs:molten_zinc', 144)]).heated()

// Electrum
event.recipes.create.mixing([Fluid.of('kubejs:molten_electrum', 288)], [Fluid.of('kubejs:molten_gold', 144), Fluid.of('kubejs:molten_silver', 144)]).heated()

})