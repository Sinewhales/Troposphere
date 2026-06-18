//priority: 1

LootJS.lootTables(event => {
    event
        .getLootTable("minecraft:chests/abandoned_mineshaft")
        .firstPool()
        .addEntry(LootEntry.of("minecraft:andesite").withWeight(40).setCount([5, 10]))

            event
        .getLootTable("minecraft:chests/village/village_mason")
        .firstPool()
        .addEntry(LootEntry.of("minecraft:andesite").withWeight(40).setCount([3, 7]))


    event.modifyEntityTables("minecraft:creeper").firstPool(pool => {
    pool.addEntry(LootEntry.of('supplementaries:bomb').randomChance(0.1).setCount([0, 1]))})

        event
        .getLootTable("minecraft:chests/bastion_treasure")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:raw_pyrite').withWeight(20).setCount([2, 5]))

                event
        .getLootTable("minecraft:chests/bastion_other")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:raw_pyrite').withWeight(10).setCount([1, 3]))

                        event
        .getLootTable("minecraft:chests/bastion_hoglin_stable")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:raw_pyrite').withWeight(10).setCount([1, 3]))

                                event
        .getLootTable("minecraft:chests/bastion_bridge")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:raw_pyrite').withWeight(10).setCount([1, 3]))

})

// Wild fire
LootJS.lootTables(event => {
    event.getLootTable("friendsandfoes:entities/wildfire").firstPool().removeItem('friendsandfoes:wildfire_crown_fragment')
    event.getLootTable("friendsandfoes:entities/wildfire").firstPool().addEntry('5x friendsandfoes:wildfire_crown_fragment')
})
// Custom Loot Table for Nature Compass
LootJS.lootTables(event => {
    event.create("lootjs:nature_compass").createPool(pool => {
        // Per default it will always be `#minecraft:on_random_loot` for `enchantWithLevels`
        pool.addEntry(
            LootEntry.of('naturescompass:naturescompass').withWeight(3)
        )
    })
})