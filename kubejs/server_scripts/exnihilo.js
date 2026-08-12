ServerEvents.recipes(event => {
event.remove({ mod: 'exnihilosequentia' })
event.remove({ type: 'exnihilosequentia:crushing' })
// Hammer
event.shaped(
  Item.of('exnihilosequentia:wooden_hammer', 1), // arg 1: output
  [
    ' A ',
    ' BA', // arg 2: the shape (array of strings)
    'B  '
  ],
  {
    A: '#minecraft:planks',
    B: 'minecraft:stick',  //arg 3: the mapping object
  }
)

event.shaped(
  Item.of('exnihilosequentia:stone_hammer', 1), // arg 1: output
  [
    ' AC',
    ' BA', // arg 2: the shape (array of strings)
    'B  '
  ],
  {
    A: 'compressed:compressed_cobblestone_1',
    B: 'minecraft:stick',
    C: 'exnihilosequentia:wooden_hammer'  //arg 3: the mapping object
  }
)

event.shaped(
  Item.of('exnihilosequentia:iron_hammer', 1), // arg 1: output
  [
    ' AC',
    ' BA', // arg 2: the shape (array of strings)
    'B  '
  ],
  {
    A: 'minecraft:iron_block',
    B: 'minecraft:stick',
    C: 'exnihilosequentia:stone_hammer'  //arg 3: the mapping object
  }
)

event.shaped(
  Item.of('exnihilosequentia:golden_hammer', 1), // arg 1: output
  [
    ' AC',
    ' BA', // arg 2: the shape (array of strings)
    'B  '
  ],
  {
    A: 'minecraft:gold_block',
    B: 'minecraft:stick',
    C: 'exnihilosequentia:iron_hammer'  //arg 3: the mapping object
  }
)


event.shaped(
  Item.of('exnihilosequentia:diamond_hammer', 1), // arg 1: output
  [
    ' AC',
    ' BA', // arg 2: the shape (array of strings)
    'B  '
  ],
  {
    A: 'minecraft:diamond_block',
    B: 'minecraft:stick',
    C: 'exnihilosequentia:golden_hammer'  //arg 3: the mapping object
  }
)

event.smithing(
  'exnihilosequentia:netherite_hammer',                     // arg 1: output
  'minecraft:netherite_upgrade_smithing_template', // arg 2: the smithing template
  'exnihilosequentia:diamond_hammer',                          // arg 3: the item to be upgraded
  'minecraft:netherite_block'                            // arg 4: the upgrade item
)

event.custom({
  "type": "exnihilosequentia:crushing",
  "input": {
    "item": 'ae2:sky_stone_block'
  },
  "results": [
    {
      "chance": 1.0,
      "item": {
        "count": 1,
        "id": 'ae2:sky_dust'
      }
    }
  ]
})

event.custom({
  "type": "exnihilosequentia:crushing",
  "input": {
    "item": 'minecraft:raw_copper_block'
  },
  "results": [
    {
      "chance": 1.0,
      "item": {
        "count": 9,
        "id": 'create:crushed_raw_copper'
      }
    }
  ]
})

event.custom({
  "type": "exnihilosequentia:crushing",
  "input": {
    "item": 'create:raw_zinc_block'
  },
  "results": [
    {
      "chance": 1.0,
      "item": {
        "count": 9,
        "id": 'create:crushed_raw_zinc'
      }
    }
  ]
})
})
