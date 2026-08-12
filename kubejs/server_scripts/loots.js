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


      event
        .getLootTable("minecraft:chests/nether_bridge")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:nether_wheat_crop_seeds').withWeight(20).setCount([3, 7]))


    event.modifyEntityTables("minecraft:creeper").firstPool(pool => {
    pool.addEntry(LootEntry.of('supplementaries:bomb').randomChance(0.1).setCount([0, 1]))})

    event.modifyEntityTables("twilightforest:yeti").firstPool(pool => {
    pool.addEntry(LootEntry.of('twilightforest:ice_bomb').randomChance(0.3).setCount([0, 1]))})

        event.modifyEntityTables("quark:foxhound").firstPool(pool => {
    pool.addEntry(LootEntry.of('kubejs:tongue_of_dog').randomChance(0.4).setCount([0, 1]))})

        event
        .getLootTable("minecraft:chests/bastion_treasure")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:raw_pyrite').withWeight(20).setCount([2, 5]))

        event
        .getLootTable("netherdepthsupgrade:gameplay/nether_fishing")
        .firstPool()
        .addEntry(LootEntry.of('kubejs:pyrite_ingot'))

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
// Custom Blocks
 LootJS.lootTables(event => {
   event.getLootTable("kubejs:blocks/rose_quartz").removeItem('kubejs:rose_quartz')
     event.getLootTable("kubejs:blocks/rose_quartz").firstPool().addEntry('create:rose_quartz')

       event.getLootTable("kubejs:blocks/ender_quartz").removeItem('kubejs:ender_quartz')
     event.getLootTable("kubejs:blocks/ender_quartz").firstPool().addEntry('kubejs:ender_quartzitem')

     event.getLootTable("kubejs:blocks/tainted_farmland").removeItem('kubejs:tainted_farmland')
     event.getLootTable("kubejs:blocks/tainted_farmland").firstPool().addEntry('kubejs:tainted_soil')

     event.getLootTable("kubejs:blocks/pyrite_ore").removeItem('kubejs:pyrite_ore')
     event.getLootTable("kubejs:blocks/pyrite_ore").firstPool().addEntry('kubejs:raw_pyrite')

     event.getLootTable("kubejs:blocks/levitite_ore").removeItem('kubejs:levitite_ore')
     event.getLootTable("kubejs:blocks/levitite_ore").firstPool().addEntry('kubejs:levitite_clathrate')


     })


// Wild fire
LootJS.lootTables(event => {
    event.getLootTable("friendsandfoes:entities/wildfire").removeItem('friendsandfoes:wildfire_crown_fragment')
    event.getLootTable("friendsandfoes:entities/wildfire").firstPool().addEntry('5x friendsandfoes:wildfire_crown_fragment')
    
    // Trials
  event.getLootTable("minecraft:chests/trial_chambers/reward").firstPool().addEntry(LootEntry.of('create:brass_ingot').setCount([1, 5]))
  event.getLootTable("hellish_trials:chests/nether_trial/nether_trial_vault_ominous").firstPool().addEntry(LootEntry.of('netheragriculture:blazing_gold_ingot').setCount([1, 3]))

    })

LootJS.lootTables(event => {
    event.modifyEntityTables("friendsandfoes:wildfire").createPool(pool => {
       pool.addEntry(
            LootEntry.of('trofers:small_pillar[trofers:trophy="kubejs:wildfire"]'))
    })

    event.getLootTable("minecraft:entities/polar_bear").firstPool().addEntry(LootEntry.of('kubejs:polar_bear_hide').applyEnchantmentBonus("minecraft:looting", [0, 1]))

})


// Custom Loot Table for Nature Compass
LootJS.lootTables(event => {
    event.create("lootjs:nature_compass").createPool(pool => {
        // Per default it will always be `#minecraft:on_random_loot` for `enchantWithLevels`
        pool.addEntry(
            LootEntry.of('naturescompass:naturescompass').withWeight(3)
        )
    })

    // Hat Shop Loot Table
        event.create("troposphere:hat_shop").createPool(pool => {
        // Per default it will always be `#minecraft:on_random_loot` for `enchantWithLevels`
        pool.addEntry(LootEntry.of('numismatics:spur').withWeight(3).setCount([8, 22]).randomChance(0.8)),
        pool.addEntry(LootEntry.of('numismatics:bevel').withWeight(2).setCount([5, 11]).randomChance(0.6)),
        pool.addEntry(LootEntry.of('numismatics:sprocket').withWeight(1).setCount([1, 5]).randomChance(0.4)),
        pool.addEntry(LootEntry.of('simplehats:hatbag_common').withWeight(4).setCount([1, 3]).randomChance(0.6)),
        pool.addEntry(LootEntry.of('simplehats:hatbag_uncommon').withWeight(3).setCount([1, 2]).randomChance(0.4)),
        pool.addEntry(LootEntry.of('simplehats:hatbag_rare').withWeight(2).setCount([0, 1]).randomChance(0.2)),
        pool.addEntry(LootEntry.of('simplehats:hatbag_epic').withWeight(1).setCount([0, 1]).randomChance(0.1)),
        pool.addEntry(LootEntry.of('simplehats:hatdisplay').withWeight(3).setCount([1, 8]).randomChance(0.6))
        
    })

    // Wildfire Trophy
      event.create("lootjs:wildfire_trophy").createPool(pool => {
        // Per default it will always be `#minecraft:on_random_loot` for `enchantWithLevels`
        pool.addEntry(
            LootEntry.of('trofers:small_pillar[trofers:trophy="kubejs:wildfire"]').withWeight(3)
        )
    })
})

LootJS.lootTables(event => {
    event.getLootTable("troposphere:hat_shop").firstPool().rolls([1, 5])
})


LootJS.modifiers((event) => {
    // Remove Hats from Entities drops
	event.addTableModifier(LootType.ENTITY).removeLoot(/^simplehats:/)
    event.addTableModifier(LootType.CHEST).removeLoot(/^simplehats:/)

})

// Division Sigil
 LootJS.lootTables(event => {
   event.getLootTable("minecraft:chests/abandoned_mineshaft").removeItem('excessive_utilities:division_sigil')
   event.getLootTable("minecraft:chests/stronghold_corridor").removeItem('excessive_utilities:division_sigil')
   event.getLootTable("minecraft:chests/simple_dungeon").removeItem('excessive_utilities:division_sigil')
   event.getLootTable("minecraft:chests/stronghold_crossing").removeItem('excessive_utilities:division_sigil')
   event.getLootTable("minecraft:chests/desert_pyramid").removeItem('excessive_utilities:division_sigil')
})
