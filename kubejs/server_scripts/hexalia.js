ServerEvents.recipes(event => {
// Redstone Soup 
event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'vintagedelight:vinegar_bottle'
    },
    {
      "item": 'minecraft:redstone'
    },
    {
      "item": 'minecraft:beetroot'
    },
    {
      "item": 'hexalia:mandrake'
    }
  ],
  "result": {
    "item": 'kubejs:redstone_soup'
  },
  "duration": 200
})

event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'farmersdelight:wild_onions'
  },
  "output": 'hexalia:mandrake_seeds'
})

event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'farmersdelight:onion'
  },
  "output": 'hexalia:mandrake_seeds'
})

// Pestle and Mortar
event.replaceInput(
  { id: 'hexalia:mortar_and_pestle' },         // Arg 1: the filter
  'minecraft:stone',                    // Arg 2: the item to replace
  Ingredient.of('cb_microblock:stone_rod')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)

// Athame
event.remove({ id: 'hexalia:athame' })
event.custom({
	"type": "apothic_enchanting:infusion",
	"input": {
		"item": 'farmersdelight:iron_knife'
	},
	"requirements": {
		"eterna": 10,
		"quanta": 10,
		"arcana": 0
	},
	"result": {
		"id": 'hexalia:athame',
		"count": 1
	}
})

// Cauldron
event.remove({ id: 'hexalia:small_cauldron' })
event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'minecraft:cauldron'
  },
  "output": 'hexalia:small_cauldron'
})

event.custom({
  "type": "hexalia:mortar_and_pestle",
  "ingredients": [
    {
      "item": 'minecraft:amethyst_shard'
    },
    {
      "item": 'integrateddynamics:menril_berries'
    },
    {
      "item": 'vintagedelight:salt_dust'
    }
  ],
  "result": 'kubejs:magic_dust',
  "count": 2
})

event.custom({
  "type": "hexalia:mortar_and_pestle",
  "ingredients": [
    {
      "item": "hexalia:tree_resin"
    },
    {
      "item": "minecraft:slime_ball"
    },
    {
      "item": 'kubejs:magic_dust'
    }
  ],
  "result": "hexalia:mutavis",
  "count": 4
})

event.remove({ id: 'hexalia:debug_mortar_and_pestle' })

// Alchemical Sulfur
event.custom({
  "type": "hexalia:mortar_and_pestle",
  "ingredients": [
    {
      "item": 'minecraft:gunpowder'
    },
    {
      "item": 'vintagedelight:salt_dust'
    },
    {
      "item": 'minecraft:rotten_flesh'
    }
  ],
  "result": 'kubejs:alchemical_sulfur'
})

// Evil Tear
event.remove({ id: 'irregular_implements:evil_tear' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:charged_ghast_tear'
    },
    {
      "item": 'hexalia:fire_node'
    },
    {
      "item": 'hexalia:earth_node'
    },
        {
      "item": 'minecraft:wither_skeleton_skull'
    },
            {
      "item": 'hexalia:celestial_crystal'
    }
  ],
  "output": 'irregular_implements:evil_tear'
})

// Fire Node
event.remove({ id: 'hexalia:fire_node_from_ritual_table' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:blank_node'
    },
    {
      "item": 'minecraft:blaze_powder'
    },
    {
      "item": 'minecraft:quartz'
    },
        {
      "item": 'hexalia:sunfire_tomato'
    },
            {
      "item": 'kubejs:fiery_wheat'
    }
  ],
  "output": 'hexalia:fire_node'
})

event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'farmersdelight:wild_tomatoes'
  },
  "output": 'hexalia:sunfire_tomato_seeds'
})

event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'farmersdelight:tomato_seeds'
  },
  "output": 'hexalia:sunfire_tomato_seeds'
})

// Earth Node
event.remove({ id: 'hexalia:earth_node_from_ritual_table' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:blank_node'
    },
    {
      "item": 'minecraft:clay'
    },
    {
      "item": 'vintagedelight:salt_block'
    },
        {
      "item": 'hexalia:mandrake'
    },
            {
      "item": 'minecraft:brown_mushroom'
    }
  ],
  "output": 'hexalia:earth_node'
})

event.remove({ id: 'hexalia:celestial_crystal_from_celestial_infusion' })
event.custom({
  "type": "hexalia:celestial_infusion",
  "input": {
    "item": 'create:rose_quartz'
  },
  "output": "hexalia:celestial_crystal"
})

// Blank Node
event.shaped(
  Item.of('kubejs:blank_node', 2), // arg 1: output
  [
    'AAA',
    'ABA', // arg 2: the shape (array of strings)
    'AAA'
  ],
  {
    A: 'irregular_implements:quartz_glass',
    B: 'kubejs:low_quality_catalyst',  //arg 3: the mapping object

  }
)

event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'kubejs:magic_dust'
    },
    {
      "item": 'minecraft:glowstone_dust'
    },
    {
      "item": 'minecraft:redstone'
    },
    {
      "item": 'minecraft:sugar'
    }
  ],
  "result": {
    "item": 'kubejs:low_quality_catalyst'
  }
})

// Low Quality Catalyst
 event.recipes.create.sequenced_assembly(
      // Outputs:
      [
        CreateItem.of('kubejs:low_quality_catalyst', 0.13), // Main output, will appear in JEI as the result
      ],
      // Input:
      'minecraft:glass_bottle', 
      // Sequence:
      [
        event.recipes.create.deploying('minecraft:glass_bottle', ['minecraft:glass_bottle', 'kubejs:magic_dust',]),
        event.recipes.create.deploying('minecraft:glass_bottle', ['minecraft:glass_bottle', 'minecraft:glowstone_dust',]),
       event.recipes.create.deploying('minecraft:glass_bottle', ['minecraft:glass_bottle', 'minecraft:redstone',]),
        event.recipes.create.deploying('minecraft:glass_bottle', ['minecraft:glass_bottle', 'minecraft:sugar',]),
      ]
    )
    .transitionalItem('minecraft:glass_bottle') // Set the transitional item
    .loops(1) // Set the number of loops


event.remove({ id: 'hexalia:ritual_table' })
event.custom({
  "type": "hexalia:mutation",
  "input": {
    "item": 'summoningrituals:altar'
  },
  "output": 'hexalia:ritual_table'
})

// Proto Chorus
event.remove({ id: 'integrateddynamics:crafting/proto_chorus' })
event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'kubejs:magic_dust'
    },
    {
      "item": 'hexalia:earth_node'
    },
    {
      "item": 'minecraft:ender_pearl'
    },
    {
      "item": 'hexalia:siren_paste'
    }
  ],
  "result": {
    "item": 'integrateddynamics:proto_chorus'
  }
})

// End Rod
event.shaped(
  Item.of('minecraft:end_rod', 1), // arg 1: output
  [
    ' B ',
    ' A ', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'integrateddynamics:proto_chorus',
    B: 'minecraft:blaze_rod'
  }
)

// End Stone
event.custom({
  "type": "hexalia:celestial_infusion",
  "input": {
    "item": 'minecraft:magma_block'
  },
  "output": 'minecraft:end_stone'
})

// Water Node
event.remove({ id: 'hexalia:water_node_from_ritual_table' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:blank_node'
    },
    {
      "item": 'minecraft:lily_pad'
    },
    {
      "item": 'minecraft:ink_sac'
    },
        {
      "item": 'hexalia:siren_kelp'
    },
            {
      "item": 'minecraft:cod'
    }
  ],
  "output": 'hexalia:water_node'
})

// Air Node
event.remove({ id: 'hexalia:air_node_from_ritual_table' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:blank_node'
    },
    {
      "item": 'minecraft:feather'
    },
    {
      "item": 'quark:bottled_cloud'
    },
        {
      "item": 'hexalia:spirit_powder'
    },
            {
      "item": 'minecraft:wind_charge'
    }
  ],
  "output": 'hexalia:air_node'
})

// Infused Dirt
event.remove({ id: 'hexalia:infused_dirt' })
event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'compressed:compressed_tainted_soil_1'
    },
    {
      "item": 'hexalia:siren_paste'
    },
    {
      "item": 'kubejs:magic_dust'
    },
    {
      "item": 'farmersdelight:rich_soil'
    }
  ],
  "result": {
    "item": 'hexalia:infused_dirt',
    "count": 4
  }
})

// Brass
event.custom({
  "type": "hexalia:small_cauldron",
  "ingredients": [
    {
      "item": 'minecraft:copper_ingot'
    },
    {
      "item": 'create:zinc_ingot'
    },
    {
      "item": 'kubejs:instrumentum_shard'
    }
  ],
  "result": {
    "item": 'create:brass_ingot',
    "count": 2
  }
})

// Stabilized Enderpearl
event.remove({ id: 'irregular_implements:stable_ender_pearl' })
event.custom({
  "type": "hexalia:celestial_infusion",
  "input": {
    "item": 'minecraft:ender_pearl'
  },
  "output": 'irregular_implements:stable_ender_pearl'
})

// Otherwordly Node
event.remove({ id: 'irregular_implements:spectre_key' })
event.custom({
  "type": "hexalia:natures_ritual",
  "ingredients": [
    {
      "item": 'kubejs:blank_node'
    },
    {
      "item": 'quark:soul_bead'
    },
    {
      "item": 'netherexp:banshee_powder'
    },
        {
      "item": 'occultism:datura'
    },
            {
      "item": 'hexalia:spirit_powder'
    }
  ],
  "output": 'kubejs:otherwordly_node'
})

// Wood Casing
event.shaped(
  Item.of('kubejs:wood_casing', 1), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'hexalia:cottonwood_log',
    B: 'integrateddynamics:menril_log',
    C: 'kubejs:magic_dust'
  }
)

// Key
event.custom({
  "type": "irregular_implements:imbuing",
  "center_ingredient": {
   "item": 'kubejs:mundane_spectre_key'
  },
  "outer_ingredients": [
    {
      "item": 'hexalia:celestial_crystal'
    },
    {
      "item": 'kubejs:otherwordly_node'
    },
    {
      "item": 'hexalia:brew_of_homestead'
    }
  ],
  "output": {
    "count": 1,
    "id": 'irregular_implements:spectre_key'
  }
})
})


