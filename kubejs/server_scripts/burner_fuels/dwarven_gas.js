ServerEvents.recipes(event => {
event.custom({
  "type": "createaddition:liquid_burning",
  "burn_time": 2400,
  "ingredients": [
    {
      "type": "neoforge:single",
      "amount": 1000,
      "fluid": "kubejs:dwarven_gas"
    }
  ],
  "results": [],
  "superheated": true
})

// Dwarven Oil 
event.recipes.create.mixing([Fluid.of('kubejs:dwarven_oil', 10)], [Fluid.of('kubejs:soul_crude', 5), Fluid.of('oritech:still_steam', 20)]).heated()

// Soul Crude
event.recipes.create.mixing([Fluid.of('kubejs:soul_crude', 100)], ['minecraft:soul_soil']).heated()
event.recipes.create.mixing([Fluid.of('kubejs:soul_crude', 50)], ['kubejs:soul_egg']).heated()

})