ServerEvents.recipes(event => {
// Redstone Gas
event.custom({
    "type":  "vintageimprovements:pressurizing",
    "ingredients":  [
                        {
                            "amount":  1000,
                            "tag":  "c:water",
                            "type":  "neoforge:tag"
                        },
                        {
                            "item":  "minecraft:redstone"
                        },
                                                {
                            "item":  "minecraft:redstone"
                        },
                                                {
                            "item":  "minecraft:redstone"
                        },
                                                {
                            "item":  "minecraft:redstone"
                        }
                    ],
    "results":  [
                    {
                        "id":  "kubejs:redstone_gas",
                        "amount": 500
                    }
                ],
    "processing_time":  400,
    "heat_requirement":  "heated"
})

// Oil
event.custom({
    "type":  "vintageimprovements:pressurizing",
    "ingredients":  [
                        {
                            "item":  'netherexp:fossil_fuel'
                        }
                    ],
    "results":  [
                    {
                        "id":  "createdieselgenerators:crude_oil",
                        "amount": 150
                    }
                ],
    "processing_time":  400,
    "heat_requirement":  "heated"
})

// Levitite Blend
event.custom({
    "type":  "vintageimprovements:pressurizing",
    "ingredients":  [
                        {
                            "item":  'kubejs:levitite_clathrate'
                        }
                    ],
    "results":  [
                    {
                        "id":  "kubejs:levitite_slurry",
                        "amount": 1000
                    }
                ],
    "processing_time":  400,
    "heat_requirement":  "superheated"
})

// Dwarven Gas
event.custom({
    "type":  "vintageimprovements:pressurizing",
    "ingredients":  [
                        {
                            "amount":  1,
                            "fluid":  "kubejs:dwarven_oil",
                            "type":  "neoforge:single"
                        }
                    ],
    "results":  [
                    {
                        "id":  "kubejs:dwarven_gas",
                        "amount": 1
                    }
                ],
    "processing_time":  20,
    "heat_requirement":  "heated"
})

// Steam
event.custom({
    "type":  "vintageimprovements:pressurizing",
    "ingredients":  [
                        {
                            "amount":  1,
                            "fluid":  "minecraft:water",
                            "type":  "neoforge:single"
                        }
                    ],
    "results":  [
                    {
                        "id":  "oritech:still_steam",
                        "amount": 5
                    }
                ],
    "processing_time":  20,
    "heat_requirement":  "heated"
})
})
