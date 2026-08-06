ServerEvents.recipes(event => {
event.custom(
{
  "type": "treetap:tap_extract",
  "log": {
    "tag": "minecraft:logs"
  },
  "required_block_count": 4,
  "processing_time": 2400,
  "result": {
    "id": 'kubejs:tree_resin_bucket'
  },
  "collect_bucket": true,
  "display_fluid": {
    "fluid": "kubejs:tree_resin"
  },
  "particle_color": "#b2855b"
})

// Tap
event.replaceInput(
  { id: 'treetap:tap' },         // Arg 1: the filter
  'minecraft:copper_ingot',                    // Arg 2: the item to replace
  Ingredient.of('kubejs:low_carbonated_iron')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)
})