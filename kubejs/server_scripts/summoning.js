ServerEvents.recipes(event => {

event.recipes.summoningrituals
        .altar('kubejs:summon_doll')
        .itemInputs([
            '4x minecraft:blaze_rod',
            'minecraft:shield',
            'minecraft:shield',
            'minecraft:shield',
            'minecraft:shield'
        ])
        .entityOutputs([
            SummoningEntity.output('friendsandfoes:wildfire')
        ])
        .displayOutputs(['friendsandfoes:wildfire_spawn_egg'])
        .conditions(conditions =>
            conditions
                .dimension("minecraft:the_nether")
        )
        .id("kubejs:wildfire_ritual")
})
