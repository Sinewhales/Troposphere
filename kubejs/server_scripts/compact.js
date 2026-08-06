ServerEvents.recipes(event => {
  // Barterer
  event.remove({ id: 'easy_piglins:barterer' })
event.custom({
  "type": "compactcrafting:miniaturization",
  "recipeSize": 5,
  "layers": [
    {
      "type": "compactcrafting:filled",
      "component": "C"
    },
    {
      "type": "compactcrafting:hollow",
      "wall": "C"
    },
    {
      "type": "compactcrafting:hollow",
      "wall": "C"
    },
    {
      "type": "compactcrafting:mixed",
      "pattern": [
        ["C", "C", "C", "C", "C"],
        ["C", "-", "-", "-", "C"],
        ["C", "-", "D", "-", "C"],
        ["C", "-", "-", "-", "C"],
        ["C", "C", "C", "C", "C"]
      ]
    },
    {
      "type": "compactcrafting:mixed",
      "pattern": [
        ["E", "E", "E", "E", "E"],
        ["E", "E", "E", "E", "E"],
        ["E", "E", "F", "E", "E"],
        ["E", "E", "E", "E", "E"],
        ["E", "E", "E", "E", "E"]
      ]
    },
  ],

  "catalyst": {
    "id": "minecraft:netherite_ingot",
    "Count": 1
  },

  "components": {
    "C": {
      "type": "compactcrafting:block",
      "block": 'irregular_implements:quartz_glass'
    },
        "E": {
      "type": "compactcrafting:block",
      "block": 'minecraft:nether_bricks'
    },
    "F": {
      "type": "compactcrafting:block",
      "block": 'kubejs:pyrite_block'
    },

    "D": {
      "type": "compactcrafting:block",
      "block": 'kubejs:quartz_glass',
    }
  },

  "outputs": [
    {
      "id": 'easy_piglins:barterer',
      "Count": 1
    }
  ]
})
})


