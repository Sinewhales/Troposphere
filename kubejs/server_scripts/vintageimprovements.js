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
})
