ServerEvents.tags('item', event => {
// Fireproofing Crown
  event.add('minecraft:fire_resistant', 'friendsandfoes:wildfire_crown_fragment')
  // event.add('minecraft:fire_resistant', 'trofers:small_pillar[trofers:trophy="kubejs:wildfire"]')
// Rice Slimeball
 event.add('c:slimeballs', 'kubejs:rice_slimeball')
// Superheated Items
event.add('superheated', ['create:blaze_cake', 'hexalia:fire_node'])
// Biosteel is not Steel
  event.remove('c:ingots/steel', 'oritech:biosteel_ingot')
})