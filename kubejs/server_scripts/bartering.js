LootJS.lootTables(event => {
    event
        .getLootTable("minecraft:gameplay/piglin_bartering")
        .firstPool()
        .addEntry(LootEntry.of("kubejs:raw_pyrite").withWeight(20).setCount([1, 4]))

    event
        .getLootTable("minecraft:gameplay/piglin_bartering")
        .firstPool()
        .addEntry(LootEntry.of('trofers:small_pillar[trofers:trophy="trofers:piglin",block_entity_data={Trophy:"trofers:piglin",id:"trofers:trophy"}]').withWeight(5))
})