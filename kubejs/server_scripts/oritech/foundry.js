ServerEvents.recipes(event => {
  event.recipes.oritech
        .foundry()
        .itemInputs(['minecraft:andesite', 'create:zinc_ingot'])
        .itemOutputs('create:andesite_alloy')

  // Brass
    event.recipes.oritech
        .foundry()
        .itemInputs(['minecraft:copper_ingot', 'create:zinc_ingot'])
        .itemOutputs('create:brass_ingot')

// Electrum
    event.recipes.oritech
        .foundry()
        .itemInputs(['minecraft:gold_ingot', 'occultism:silver_ingot'])
        .itemOutputs('createaddition:electrum_ingot')
})