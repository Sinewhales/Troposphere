ServerEvents.recipes(event => {
let post = PostBuilder.create()
let contextual = ContextualBuilder.create()

// Andesite Crafting
event.remove({ id: 'minecraft:andesite' })
event.remove({ id: 'create:compacting/andesite_from_flint' })
// Andesite Alloy
event.remove({ id: 'create:crafting/materials/andesite_alloy' })
event.remove({ id: 'create:crafting/materials/andesite_alloy_from_zinc' })
event.remove({ id: 'create:mixing/andesite_alloy_from_zinc' })
event.remove({ id: 'create:mixing/andesite_alloy' })
    event.recipes.lychee.item_exploding(
        [
            SizedIngredientWrapper.of("2x minecraft:andesite"),
            SizedIngredientWrapper.of('create:zinc_ingot')
        ],
        [
            post.dropItem('2x create:andesite_alloy')
        ]
    )
// Bomb Shouldnt have recipe
event.remove({ id: 'supplementaries:bomb' })

// TNT Nerf
event.remove({ id: 'minecraft:tnt' })
event.shaped(
  Item.of('minecraft:tnt', 1), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'allthecompressed:sand_2x',
    B: 'minecraft:paper',  //arg 3: the mapping object
    C: 'quark:gunpowder_sack'
  }
)

// Bounty Board recipes are useless
event.remove({ id: 'bountiful:bountyboard' })
event.remove({ id: 'bountiful:decree' }) // Maybe add a recipe for the bomb decree if I can't fix it

// Recipe for Bounty for Toolsmithing in case I don't do more bounties
event.shapeless(
  Item.of('bountiful:decree[bountiful:decree_data={ids:["toolsmith"]}]'), // arg 1: output
  [
'minecraft:paper',
'minecraft:iron_pickaxe'
  ]
)

// Remove Nature Compass Recipe
event.remove({ id: 'naturescompass:natures_compass' })
event.remove({ id: 'naturescompass:repair_natures_compass' })

// Blaze Burner recipe
event.remove({ id: 'create:conversion_0' })
event.shaped(
  Item.of('create:blaze_burner', 1), // arg 1: output
  [
    'BBB',
    'ADA', // arg 2: the shape (array of strings)
    'BCB'
  ],
  {
    A: 'kubejs:pyrite_ingot',
    B: 'kubejs:low_carbon_iron_sheet',  //arg 3: the mapping object
    C: 'create:empty_blaze_burner',
    D: 'friendsandfoes:wildfire_crown'
  }
).keepIngredient('friendsandfoes:wildfire_crown')

event.campfireCooking('kubejs:low_carbonated_iron', 'minecraft:iron_ingot', 0.35, 600)
event.recipes.create.pressing('kubejs:low_carbon_iron_sheet', 'kubejs:low_carbonated_iron')

// Remove waystone recipes
event.remove({ mod: 'waystones' })

// Summoning Altar
event.shaped(
  Item.of('summoningrituals:altar', 1), // arg 1: output
  [
    'A A',
    'BCB', // arg 2: the shape (array of strings)
    'EDE'
  ],
  {
    A: 'minecraft:candle',
    B: 'kubejs:pyrite_ingot',  //arg 3: the mapping object
    C: 'minecraft:red_carpet',
    D: '#minecraft:logs',
    E: '#minecraft:wooden_slabs'
  }
)

// Summoning Doll
event.shaped(
  Item.of('kubejs:summon_doll', 1), // arg 1: output
  [
    'ABA',
    ' A ', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'minecraft:clay_ball',
    B: 'minecraft:diamond',  //arg 3: the mapping object
  }
)

// Rose Quartz
event.remove({ id: 'create:crafting/materials/rose_quartz' })
event.shapeless(
  Item.of('create:rose_quartz', 8), // arg 1: output
  [
    '8x minecraft:quartz',
   'kubejs:redstone_soup'
  ]
)

  event.recipes.create.filling('create:rose_quartz', [Fluid.of('kubejs:redstone_gas', 500), 'minecraft:quartz'])
})