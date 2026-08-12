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
    A: 'compressed:compressed_sand_2',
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
event.recipes.create.pressing('kubejs:blazing_gold_sheet', 'netheragriculture:blazing_gold_ingot')
event.recipes.create.pressing('kubejs:ender_ingot_sheet', 'extendedcrafting:ender_ingot')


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

  // Copper Casing from Andesite Casing
  event.remove({ id: 'create:item_application/copper_casing_from_log_using_deployer' })
  event.remove({ id: 'create:item_application/copper_casing_from_wood_using_deployer' })
  event.remove({ id: 'create:item_application/copper_casing_from_log' })
  event.remove({ id: 'create:item_application/copper_casing_from_wood' })

  event.recipes.create.item_application('create:copper_casing', ['create:andesite_casing', 'create:copper_sheet'])

  // Brass Casing from Copper Casing
  event.remove({ id: 'create:item_application/brass_casing_from_log_using_deployer' })
  event.remove({ id: 'create:item_application/brass_casing_from_wood_using_deployer' })
  event.remove({ id: 'create:item_application/brass_casing_from_log' })
  event.remove({ id: 'create:item_application/brass_casing_from_wood' })

  event.recipes.create.item_application('create:brass_casing', ['create:copper_casing', 'create:brass_sheet'])

// Remove Brass
  event.remove({ id: 'oritech:foundry/alloy/compat/create/brass' })
  event.remove({ id: 'create:mixing/brass_ingot' })

// Remove Electrum
  event.remove({ id: 'oritech:foundry/alloy/electrum' })
  event.remove({ id: 'createaddition:mixing/electrum' })
  event.remove({ id: 'oritech:crafting/alloy/electrum' })
  event.remove({ id: 'oritech:mixing/compat/create/electrum' })
  event.remove({ id: 'createaddition:charging/electrify_gold_ingot' })

  // Low Quality Plastic
event.smelting('kubejs:low_quality_plastic', 'hexalia:tree_resin')

// Belt
event.remove({ id: 'create:crafting/kinetics/belt_connector' })
event.shapeless(
  Item.of('create:belt_connector', 1), // arg 1: output
  [
    '6x kubejs:low_quality_plastic'
  ]
)

// Chef Worktable
event.shapeless(
  Item.of('oraculumworktables:worktable_chef', 1), // arg 1: output
  [
    'minecraft:crafting_table',
    'farmersdelight:cutting_board'
  ]
)

// Rice Slimeball
event.shaped(
  Item.of('kubejs:rice_slimeball', 2), // arg 1: output
  [
    ' A ',
    'A A', // arg 2: the shape (array of strings)
    ' A '
  ],
  {
    A: 'kubejs:rice_dough'
  }
)

// Rolling Pin
event.shaped(
  Item.of('kubejs:rolling_pin', 1), // arg 1: output
  [
    '  A',
    ' B ', // arg 2: the shape (array of strings)
    'A  '
  ],
  {
    A: 'createaddition:iron_rod',
    B: '#minecraft:planks'
  }
)

// Andesite Hand
event.remove({ id: 'create:crafting/kinetics/brass_hand' })
event.shaped(
  Item.of('create:brass_hand', 1), // arg 1: output
  [
    ' A ',
    'BBB', // arg 2: the shape (array of strings)
    ' B '
  ],
  {
    A: 'kubejs:low_carbonated_iron',
    B: 'vintageimprovements:andesite_sheet'
  }
)

// Deployer
event.replaceInput(
  { id: 'create:crafting/kinetics/deployer' },         // Arg 1: the filter
  'create:electron_tube',                    // Arg 2: the item to replace
  Ingredient.of('create:shaft')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)

// Inductive Mechanism
 event.recipes.create.sequenced_assembly(
      // Outputs:
      [
        CreateItem.of('kubejs:inductive_mechanism', 0.13), // Main output, will appear in JEI as the result
      ],
      // Input:
      'kubejs:low_quality_plastic', 
      // Sequence:
      [
        event.recipes.create.deploying('kubejs:incomplete_inductive_mechanism', ['kubejs:incomplete_inductive_mechanism', 'createaddition:copper_wire',]),
        event.recipes.create.deploying('kubejs:incomplete_inductive_mechanism', ['kubejs:incomplete_inductive_mechanism', 'create:electron_tube',]),
      ]
    )
    .transitionalItem('kubejs:incomplete_inductive_mechanism') // Set the transitional item
    .loops(1) // Set the number of loops

// Engineer Worktable
event.shapeless(
  Item.of('oraculumworktables:worktable_engineer', 1), // arg 1: output
  [
    'minecraft:crafting_table',
    'kubejs:inductive_mechanism'
  ]
)

// Straw
event.remove({ id: 'create:rolling/paper' })
event.remove({ id: 'create:rolling/bamboo' })
event.custom({
  "type": "createaddition:rolling",
  "ingredients": [
    {
      "item": 'farmersdelight:straw_bale'
    }
  ],
  "results": [
    {
      "count": 1,
      "id": 'createaddition:straw'
    }
  ]
})

// Blaze Cake
event.remove({ id: 'create:filling/blaze_cake' })

// Blaze Cake Base
event.remove({ id: 'create:compacting/blaze_cake' })
event.shaped(
  Item.of('create:blaze_cake_base', 1), // arg 1: output
  [
    'AAA',
    'BCB', // arg 2: the shape (array of strings)
    'DDD'
  ],
  {
    A: 'netheragriculture:blazing_blend',
    B: 'netheragriculture:crushed_nether_roots',
    C: 'kubejs:soul_egg',
    D: 'kubejs:fiery_wheat'
  }
)

// Fiery Wheat Seeds
event.shapeless(
  Item.of('kubejs:nether_wheat_crop_seeds'), // arg 1: output
  [
'kubejs:fiery_wheat'
  ]
)

// Blazing Gold
event.remove({ id: 'netheragriculture:crafting_table/blazing_gold_ingot' })

// Pyrite Block
event.shapeless(
  Item.of('kubejs:pyrite_block'), // arg 1: output
  [
'9x kubejs:pyrite_ingot'
  ]
)

event.shapeless(
  Item.of('9x kubejs:pyrite_ingot'), // arg 1: output
  [
'kubejs:pyrite_block'
  ]
)

// Compact Default Removal
event.remove({ id: 'compactcrafting:ender_crystal' })

// Quartz Glass
event.remove({ id: 'create:smelting/scoria' })
event.remove({ id: 'irregular_implements:quartz_glass' })
event.smelting('irregular_implements:quartz_glass', 'minecraft:soul_sand')

// Compact Crafting
event.remove({ id: 'compactcrafting:field_projector' })
event.shaped(
  Item.of('compactcrafting:field_projector', 1), // arg 1: output
  [
    ' A ',
    'BCB', // arg 2: the shape (array of strings)
    'DDD'
  ],
  {
    A: 'create:electron_tube',
    B: 'kubejs:pyrite_ingot',  //arg 3: the mapping object
    C: 'kubejs:inductive_mechanism',
    D: 'kubejs:low_carbon_iron_sheet'
  }
)

// Bomb Through Magic
event.shaped(
  Item.of('supplementaries:bomb', 1), // arg 1: output
  [
    ' A ',
    ' B ', // arg 2: the shape (array of strings)
    ' C '
  ],
  {
    A: 'minecraft:string',
    B: 'kubejs:alchemical_sulfur',  //arg 3: the mapping object
    C: 'minecraft:paper'
  }
)

// Crushed Pyrite
event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": 'kubejs:raw_pyrite'
    }
  ],
  "processing_time": 250,
  "results": [
    {
      "id": 'kubejs:crushed_pyrite'
    },
    {
      "chance": 0.75,
      "id": 'kubejs:crushed_pyrite'
    },
    {
      "chance": 0.75,
      "id": "create:experience_nugget"
    },
  ]
})

// Sturdy Sheet
event.remove({ id: 'create:sequenced_assembly/sturdy_sheet' })
event.recipes.create.compacting('create:sturdy_sheet', [Fluid.of("minecraft:water", 250), '3x minecraft:clay_ball', 'minecraft:gravel', 'minecraft:sand'])

// Train Casing
event.remove({ id: 'create:item_application/railway_casing_using_deployer' })
event.remove({ id: 'create:item_application/railway_casing' })
event.recipes.create.item_application('create:railway_casing', ['create:copper_casing', 'create:sturdy_sheet'])

// Train Controls
event.replaceInput(
  { id: 'create:crafting/kinetics/controls' },         // Arg 1: the filter
  'create:precision_mechanism',                    // Arg 2: the item to replace
  Ingredient.of('kubejs:inductive_mechanism')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)

// Charged Ghast Tear
    event.recipes.lychee.lightning_channeling(
        [
            SizedIngredientWrapper.of('minecraft:ghast_tear')
        ],
        [
            post.dropItem('kubejs:charged_ghast_tear')
        ]
    )

// Coal Dust
event.remove({ id: 'create:milling/coal' })
  event.recipes.create.milling('oritech:coal_dust', 'minecraft:coal')

  // Scanner
  event.remove({ id: 'scannable:scanner' })
event.shaped(
  Item.of('scannable:scanner', 1), // arg 1: output
  [
    'A A',
    'BCB', // arg 2: the shape (array of strings)
    'DED'
  ],
  {
    A: 'projectred_core:red_ingot',
    B: 'kubejs:low_carbon_iron_sheet',
    C: 'create:precision_mechanism',
    D: 'create:brass_ingot',
    E: 'kubejs:exquisite_rose_quartz'
  }
)

// Barterer Core
event.shapeless(
  Item.of('kubejs:quartz_glass'), // arg 1: output
  [
'trofers:small_pillar[trofers:trophy="trofers:piglin"]'
  ]
)

// Downtiered Alternator
event.remove({ id: 'createaddition:mechanical_crafting/alternator' })
event.shaped(
  Item.of('createaddition:alternator', 1), // arg 1: output
  [
    'CBC',
    'DAD', // arg 2: the shape (array of strings)
    'CBC'
  ],
  {
    A: 'kubejs:inductive_mechanism',
    B: 'createaddition:copper_spool',
    C: 'kubejs:low_carbon_iron_sheet',
    D: 'kubejs:pyrite_ingot'
  }
)

// Downtiered Laser
event.remove({ id: 'vintageimprovements:mechanical_crafting/laser' })
event.shaped(
  Item.of('vintageimprovements:laser_item', 1), // arg 1: output
  [
    ' A ',
    'BCB', // arg 2: the shape (array of strings)
    'BDB'
  ],
  {
    A: 'minecraft:redstone',
    B: 'create:copper_sheet',
    C: 'create:electron_tube',
    D: 'minecraft:glowstone_dust'
  }
)

event.remove({ id: 'vintageimprovements:craft/laser' })
event.shaped(
  Item.of('vintageimprovements:laser', 1), // arg 1: output
  [
    'ABA',
    'CDE', // arg 2: the shape (array of strings)
    'FGF'
  ],
  {
    A: 'kubejs:low_carbon_iron_sheet',
    B: 'projectred_core:red_ingot',
    C: 'kubejs:inductive_mechanism',
    D: 'create:copper_casing',
    E: 'createaddition:iron_rod',
    F: 'create:polished_rose_quartz',
    G: 'vintageimprovements:laser_item'

  }
)

event.remove({ id: 'projectred_core:red_ingot' })
event.recipes.create.filling('projectred_core:red_ingot', [Fluid.of('kubejs:redstone_gas', 1000), 'minecraft:iron_ingot'])


event.remove({ id: 'createaddition:crafting/capacitor_2' })
event.remove({ id: 'createaddition:crafting/capacitor_1' })
event.shaped(
  Item.of('createaddition:capacitor', 1), // arg 1: output
  [
    ' C ',
    'BCB', // arg 2: the shape (array of strings)
    'A A'
  ],
  {
    A: 'createaddition:iron_rod',
    B: 'fluxnetworks:flux_dust',
    C: 'create:zinc_ingot'

  }
)

event.shaped(
  Item.of('kubejs:alternator', 2), // arg 1: output
  [
    'ABA',
    'CCC', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'createaddition:copper_spool',
    B: 'projectred_core:red_ingot',
    C: 'kubejs:low_carbonated_iron'

  }
)

event.remove({ id: 'create:sequenced_assembly/precision_mechanism' })
  event.recipes.create.sequenced_assembly(
      // Outputs:
      [
        CreateItem.of('create:precision_mechanism', 0.13), // Main output, will appear in JEI as the result
     ],
      // Input:
      'kubejs:inductive_mechanism', 
      // Sequence:
      [
        // The transitional item set by `transitionalItem('create:incomplete_large_cogwheel')` is the item used during the intermediate stages of the assembly
        // Like a normal recipe function, it's used as a sequence step in this array. Input and output have the transitional item
        event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'create:brass_sheet',]),
        event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'createaddition:capacitor',]),
        event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'kubejs:alternator',]),
      ]
    )
    .transitionalItem('create:incomplete_precision_mechanism') // Set the transitional item
    .loops(1) // Set the number of loops

// Spectre Ingot
event.remove({ id: 'irregular_implements:spectre_ingot_single' })
event.remove({ id: 'irregular_implements:spectre_ingot' })
event.custom({
    "type": "lychee:item_inside",
    "item_in": "kubejs:pyrite_ingot",
    "block_in": "netherexp:ectoplasm",
    "post": [
        { "type": "drop_item", "id": 'irregular_implements:spectre_ingot'},
        "place *",

    ]
}
)

// Mage Table
event.shaped(
  Item.of('oraculumworktables:worktable_mage', 1), // arg 1: output
  [
    ' A ',
    'ABA', // arg 2: the shape (array of strings)
    ' A '
  ],
  {
    A: 'hexalia:silk_fiber',
    B: 'minecraft:crafting_table'
  }
)

event.smithing(
  'oraculumworktables:workshop_mage',                     // arg 1: output
  'functionalstorage:gold_upgrade', // arg 2: the smithing template
  'oraculumworktables:worktable_mage',                          // arg 3: the item to be upgraded
  'kubejs:pyrite_ingot'                    // arg 4: the upgrade item
)

// Functional Downtier
event.replaceInput(
  { id: 'functionalstorage:configuration_tool' },         // Arg 1: the filter
  'minecraft:emerald',                    // Arg 2: the item to replace
  Ingredient.of('create:andesite_alloy')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)

event.replaceInput(
  { id: 'functionalstorage:linking_tool' },         // Arg 1: the filter
  'minecraft:diamond',                    // Arg 2: the item to replace
  Ingredient.of('kubejs:low_carbonated_iron')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)

// Disable Ender Drawer (will be reenabled later)
event.remove({ id: 'functionalstorage:ender_drawer' })

// Controller
event.remove({ id: 'functionalstorage:storage_controller' })
event.shaped(
  Item.of('functionalstorage:storage_controller', 1), // arg 1: output
  [
    'ABA',
    'CDC', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'create:brass_ingot',
    B: 'compressed:compressed_andesite_1',
    C: '#functionalstorage:drawer',
    D: 'kubejs:inductive_mechanism'
  }
)

// Snowman Cooler
event.shaped(
  Item.of('cmr:snowman_cooler', 1), // arg 1: output
  [
    'AAA',
    'BCB', // arg 2: the shape (array of strings)
    'ADA'
  ],
  {
    A: 'create:brass_sheet',
    B: 'kubejs:pyrite_ingot',
    C: 'twilightforest:alpha_yeti_trophy',
    D: 'cmr:empty_snowman_cooler'
  }
).keepIngredient('twilightforest:alpha_yeti_trophy')

// Potion of Inversion
event.custom({
    "type": "lychee:item_inside",
    "item_in": "minecraft:nether_wart",
    "block_in": "minecraft:water",
    "post": [
        "place kubejs:awkward_potion"

    ]
}
)

event.custom({
    "type": "lychee:item_inside",
    "item_in": 'kubejs:tongue_of_dog',
    "block_in": "kubejs:awkward_potion",
    "post": [
        "place kubejs:inversion_potion"

    ]
}
)

event.custom({
    "type": "lychee:item_inside",
    "item_in": 'minecraft:glass_bottle',
    "block_in": "kubejs:inversion_potion",
    "post": [
        { "type": "drop_item", "id": 'kubejs:potion_of_inversion'},
        "place *",

    ]
}
)

event.custom({
    "type": "lychee:item_inside",
    "item_in": 'minecraft:crying_obsidian',
    "block_in": "kubejs:awkward_potion",
    "post": [
        "place kubejs:mutatron"

    ]
}
)

event.custom({
    "type": "lychee:item_inside",
    "item_in": 'minecraft:glass_bottle',
    "block_in": "kubejs:mutatron",
    "post": [
        { "type": "drop_item", "id": 'kubejs:flask_of_mutatron'},
        "place *",

    ]
}
)

// Eye of Ender
event.remove({ id: 'minecraft:ender_eye' })
event.remove({ id: 'netherdepthsupgrade:ender_eye' })
event.recipes.create.filling('minecraft:ender_eye', [Fluid.of('kubejs:molten_blazing_gold', 144), 'minecraft:ender_pearl'])

// catalyst
event.remove({ id: 'undergarden:catalyst' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'netherdepthsupgrade:eyeball'
    },
    {
      "item": 'netheragriculture:blazing_gold_ingot'
    },
    {
      "item": 'netheragriculture:blazing_gold_ingot'
    },
        {
      "item": 'netheragriculture:blazing_gold_ingot'
    },
            {
      "item": 'netheragriculture:blazing_gold_ingot'
    }
  ],
  "output": 'undergarden:catalyst'
})

// Sifters
  event.remove({ type: 'createsifter:sifting' })
      event.recipes.createsifter.sifting(
      [
        Output.of('undergarden:depthrock_pebble',0.6),
        Output.of('undergarden:cloggrum_nugget',0.2),
        Output.of('undergarden:forgotten_nugget',0.1),
        Output.of('undergarden:ditchbulb',0.2),
        Output.of('undergarden:twistytwig',0.6),
      ],'kubejs:crushed_depthrock','createsifter:string_mesh')

event.custom({
  "type": "createdieselgenerators:bulk_fermenting",
  "ingredients": [
    {
      "tag": 'c:jam_bottles'
    },
    {
      "tag": "c:mushrooms"
    }
  ],
  "processing_time": 400,
  "results": [
    {
      "id": 'vintagedelight:vinegar_bottle'
    },
    {
      "id": 'vintagedelight:organic_mash'
    }
  ]
})

event.remove({ id: 'extendedcrafting:ender_ingot' })
event.blasting('3x extendedcrafting:ender_nugget', 'kubejs:enderite_ore')

event.remove({ id: 'minecraft:ender_chest' })
event.shaped(
  Item.of('minecraft:ender_chest', 2), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'minecraft:obsidian',
    B: 'extendedcrafting:ender_ingot',  //arg 3: the mapping object
    C: 'minecraft:ender_eye'
  }
)

// Platinum
event.custom({
  "type": "create:crushing",
  "ingredients": [
    {
      "item": 'oritech:raw_nickel'
    }
  ],
  "processing_time": 250,
  "results": [
    {
      "id": 'create:crushed_raw_nickel'
    },
    {
      "chance": 0.75,
      "id": 'create:crushed_raw_nickel'
    },
    {
      "chance": 0.35,
      "id": 'create:crushed_raw_platinum'
    },
  ]
})

// Plastic
event.recipes.createdieselgenerators
    .distillation(
      [
        Fluid.of("kubejs:molten_plastic", 50)
      ],
      Fluid.of("createdieselgenerators:diesel", 100)
    )
    .processingTime(100)
    .superheated();
  
    event.recipes.createdieselgenerators.casting(
    'kubejs:flexible_substrate',
    "createdieselgenerators:bar",
    Fluid.of("kubejs:molten_plastic", 250)
  );
    event.recipes.create.sandpaper_polishing('kubejs:polished_ender_quartz', 'kubejs:ender_quartzitem')
    event.shaped(
  Item.of('kubejs:ender_tube', 1), // arg 1: output
  [
    ' A ',
    ' B ', // arg 2: the shape (array of strings)
    ' C '
  ],
  {
    A: 'kubejs:polished_ender_quartz',
    B: 'create:electron_tube',  //arg 3: the mapping object
    C: 'kubejs:ender_ingot_sheet'
  }
)

// PCB
 event.recipes.create.sequenced_assembly(
      // Outputs:
      [
        CreateItem.of('kubejs:flexible_unassembled_pcb', 0.13), // Main output, will appear in JEI as the result
      ],
      // Input:
      'kubejs:flexible_empty_pcb', 
      // Sequence:
      [
        event.recipes.create.deploying('kubejs:flexible_empty_pcb', ['kubejs:flexible_empty_pcb', 'kubejs:ender_tube',]),
        event.recipes.create.deploying('kubejs:flexible_empty_pcb', ['kubejs:flexible_empty_pcb', 'vintageimprovements:platinum_wire',]),
      ]
    )
    .transitionalItem('kubejs:flexible_empty_pcb') // Set the transitional item
    .loops(1) // Set the number of loops

  // Levitite
  event.remove({ id: 'aeronautics:mixing/levitite_blend' })
  event.recipes.create.mixing([Fluid.of('aeronautics:levitite_blend', 500)], [Fluid.of('kubejs:levitite_slurry', 500), '4x ae2:sky_dust', '2x create:brass_nugget']).superheated()

  // Remove Frozen Cake for now
  event.remove({ id: 'cmr:mixing/frozen_cake' })

  // Advanced Precision Mechanism
   event.recipes.create.sequenced_assembly(
      // Outputs:
      [
        CreateItem.of('kubejs:advanced_precision_mechanism', 0.13), // Main output, will appear in JEI as the result
      ],
      // Input:
      'create:precision_mechanism', 
      // Sequence:
      [
        event.recipes.create.deploying('kubejs:incomplete_advanced_precision_mechanism', ['kubejs:incomplete_advanced_precision_mechanism', 'kubejs:blazing_gold_sheet',]),
        event.recipes.create.deploying('kubejs:incomplete_advanced_precision_mechanism', ['kubejs:incomplete_advanced_precision_mechanism', 'kubejs:flexible_finished_pcb',]),
        event.recipes.create.filling('kubejs:incomplete_advanced_precision_mechanism', ['kubejs:incomplete_advanced_precision_mechanism', Fluid.of("aeronautics:levitite_blend", 250),]),
      ]
    )
    .transitionalItem('kubejs:incomplete_advanced_precision_mechanism') // Set the transitional item
    .loops(1) // Set the number of loops

  // Crystallarium
  event.shaped(
  Item.of('mbd2:crystalarium', 1), // arg 1: output
  [
    'ABA',
    'CDC', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'kubejs:pyrite_ingot',
    B: 'hexalia:celestial_crystal',  //arg 3: the mapping object
    C: 'kubejs:low_quality_plastic',
    D: 'kubejs:wood_casing'
  }
)
  })