ServerEvents.recipes(event => {
event.remove({ id: 'excessive_utilities:wooden_spike' })
event.shaped(
  Item.of('excessive_utilities:wooden_spike', 1), // arg 1: output
  [
    ' A ',
    'ACA', // arg 2: the shape (array of strings)
    'CBC'
  ],
  {
    A: 'minecraft:wooden_sword',
    B: 'create:andesite_casing',
    C: '#minecraft:planks'
  }
)

event.shaped(
  Item.of('excessive_utilities:wooden_spike', 2), // arg 1: output
  [
    ' A ',
    'ACA', // arg 2: the shape (array of strings)
    'CBC'
  ],
  {
    A: 'minecraft:wooden_sword',
    B: 'quark:cactus_block',
    C: '#minecraft:planks'
  }
)

event.shapeless(
  Item.of('excessive_utilities:wooden_spike', 3), // arg 1: output
  [
    'excessive_utilities:wooden_spike',
   'hexalia:brew_of_spikeskin'
  ]
)

event.remove({ id: 'excessive_utilities:stone_spike' })
event.shaped(
  Item.of('excessive_utilities:stone_spike', 1), // arg 1: output
  [
    ' A ',
    'ACA', // arg 2: the shape (array of strings)
    'DBD'
  ],
  {
    A: 'minecraft:stone_sword',
    B: 'create:andesite_alloy_block',
    C: 'excessive_utilities:wooden_spike',
    D: 'compressed:compressed_andesite_1'
  }
)

event.shapeless(
  Item.of('excessive_utilities:stone_spike', 3), // arg 1: output
  [
    'excessive_utilities:stone_spike',
   'hexalia:brew_of_spikeskin'
  ]
)


})
