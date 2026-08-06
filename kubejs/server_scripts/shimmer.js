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

// create recipe
event.recipes.create.mixing([Fluid.of('kubejs:shimmer', 1000)], [Fluid.of('undergarden:virulent_mix_source', 1000), Fluid.of('integrateddynamics:liquid_chorus', 1000)]).heated()

})