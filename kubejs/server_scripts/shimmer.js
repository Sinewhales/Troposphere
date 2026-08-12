ServerEvents.recipes(event => {
let post = PostBuilder.create()
let contextual = ContextualBuilder.create()

event.recipes.lychee.item_inside(
  [SizedIngredientWrapper.of('undergarden:polished_depthrock')],
  BlockPredicateWrapper.block("kubejs:shimmer"),
  [post.dropItem('ars_nouveau:sourcestone')]
    )

event.custom({
  "type": "cmr:custom_fan",
  "ingredients": [
    {
      "item": "undergarden:polished_depthrock" //Item to throw
    },
    {
      "type": "fluid_stack",
      "amount": 1000,
      "fluid": "kubejs:shimmer" // Fluid (Optional if block present)
    }
  ],
  "results": [
    {
      "item": {
        "id": 'ars_nouveau:sourcestone' //Result Item
      }
    }
  ]
})

event.recipes.lychee.item_inside(
  [SizedIngredientWrapper.of('quark:blue_blossom_sapling')],
  BlockPredicateWrapper.block("kubejs:shimmer"),
  [post.dropItem('ars_nouveau:blue_archwood_sapling')]
    )

event.custom({
  "type": "cmr:custom_fan",
  "ingredients": [
    {
      "item": 'quark:blue_blossom_sapling' //Item to throw
    },
    {
      "type": "fluid_stack",
      "amount": 1000,
      "fluid": "kubejs:shimmer" // Fluid (Optional if block present)
    }
  ],
  "results": [
    {
      "item": {
        "id": 'ars_nouveau:blue_archwood_sapling' //Result Item
      }
    }
  ]
})

// Red
event.recipes.lychee.item_inside(
  [SizedIngredientWrapper.of('quark:red_blossom_sapling')],
  BlockPredicateWrapper.block("kubejs:shimmer"),
  [post.dropItem('ars_nouveau:red_archwood_sapling')]
    )

event.custom({
  "type": "cmr:custom_fan",
  "ingredients": [
    {
      "item": 'quark:red_blossom_sapling' //Item to throw
    },
    {
      "type": "fluid_stack",
      "amount": 1000,
      "fluid": "kubejs:shimmer" // Fluid (Optional if block present)
    }
  ],
  "results": [
    {
      "item": {
        "id": 'ars_nouveau:red_archwood_sapling' //Result Item
      }
    }
  ]
})

// Green
event.recipes.lychee.item_inside(
  [SizedIngredientWrapper.of('quark:yellow_blossom_sapling')],
  BlockPredicateWrapper.block("kubejs:shimmer"),
  [post.dropItem('ars_nouveau:green_archwood_sapling')]
    )

event.custom({
  "type": "cmr:custom_fan",
  "ingredients": [
    {
      "item": 'quark:yellow_blossom_sapling' //Item to throw
    },
    {
      "type": "fluid_stack",
      "amount": 1000,
      "fluid": "kubejs:shimmer" // Fluid (Optional if block present)
    }
  ],
  "results": [
    {
      "item": {
        "id": 'ars_nouveau:green_archwood_sapling' //Result Item
      }
    }
  ]
})

// Purple
event.recipes.lychee.item_inside(
  [SizedIngredientWrapper.of('quark:lavender_blossom_sapling')],
  BlockPredicateWrapper.block("kubejs:shimmer"),
  [post.dropItem('ars_nouveau:purple_archwood_sapling')]
    )

event.custom({
  "type": "cmr:custom_fan",
  "ingredients": [
    {
      "item": 'quark:lavender_blossom_sapling' //Item to throw
    },
    {
      "type": "fluid_stack",
      "amount": 1000,
      "fluid": "kubejs:shimmer" // Fluid (Optional if block present)
    }
  ],
  "results": [
    {
      "item": {
        "id": 'ars_nouveau:purple_archwood_sapling' //Result Item
      }
    }
  ]
})


// create recipe
event.recipes.create.mixing([Fluid.of('kubejs:shimmer', 1000)], [Fluid.of('undergarden:virulent_mix_source', 1000), Fluid.of('integrateddynamics:liquid_chorus', 1000)]).heated()

})