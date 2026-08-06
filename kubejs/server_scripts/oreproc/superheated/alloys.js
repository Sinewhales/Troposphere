ServerEvents.recipes(event => {
// Blazing Gold
event.recipes.create.mixing([Fluid.of('kubejs:molten_blazing_gold', 144)], [Fluid.of('kubejs:molten_gold', 288), Fluid.of('kubejs:molten_pyrite', 144), 'minecraft:blaze_rod' ]).superheated()
})