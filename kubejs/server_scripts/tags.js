ServerEvents.tags('item', event => {
// Fireproofing Crown
  event.add('minecraft:fire_resistant', 'friendsandfoes:wildfire_crown_fragment')
  // event.add('minecraft:fire_resistant', 'trofers:small_pillar[trofers:trophy="kubejs:wildfire"]')
// Rice Slimeball
 event.add('c:slimeballs', 'kubejs:rice_slimeball')
// Superheated Items
event.add('superheated', ['create:blaze_cake', 'hexalia:fire_node'])

// Cooled
event.add('cooled', ['minecraft:snowball', 'minecraft:snow_block', 'minecraft:powder_snow_bucket', 'minecraft:packed_ice', 'minecraft:blue_ice', 'minecraft:snowball'])

// Supercooled
event.add('supercooled', ['twilightforest:ice_bomb', 'cmr:frozen_cake'])
event.add('cmr:snowman_cooler_fuel/special', ['twilightforest:ice_bomb'])

// Biosteel is not Steel
  event.remove('c:ingots/steel', 'oritech:biosteel_ingot')

// Nature's Core Archwood Removal
event.remove('irregular_implements:nature_core_saplings', ['ars_nouveau:blue_archwood_sapling', 'ars_nouveau:purple_archwood_sapling', 'ars_nouveau:green_archwood_sapling', 'ars_nouveau:red_archwood_sapling'])
})