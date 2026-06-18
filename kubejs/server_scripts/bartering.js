LootJS.lootTables(event => {
    event
        .getLootTable("minecraft:gameplay/piglin_bartering")
        .firstPool()
        .addEntry(LootEntry.of("kubejs:raw_pyrite").withWeight(20).setCount([1, 4]))
})