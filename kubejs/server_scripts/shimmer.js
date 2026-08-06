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
})