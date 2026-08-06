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

event.recipes.summoningrituals
        .altar('kubejs:potion_of_inversion')
        .entityInputs([
            "minecraft:blaze",
        ])
        .sacrificeZone([3, 3, 3])
        .entityOutputs([
            SummoningEntity.output('minecraft:breeze')
        ])
        .displayOutputs(['minecraft:breeze_spawn_egg'])

        .id("kubejs:breeze_ritual")

event.recipes.summoningrituals
        .altar('kubejs:summon_doll')
        .itemInputs([
            '2x minecraft:packed_ice',
            '2x minecraft:snow_block',
            '4x kubejs:polar_bear_hide',
        ])
        .entityOutputs([
            SummoningEntity.output('twilightforest:alpha_yeti')
        ])
        .displayOutputs(['twilightforest:alpha_yeti_spawn_egg'])
        .conditions(conditions =>
            conditions
                .biomes("#minecraft:is_cold/overworld")
        )
        .id("kubejs:yeti_ritual")

})

