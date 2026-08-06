ServerEvents.recipes(event => {
event.remove({ id: 'waterframes:remote' })
event.shaped(
  Item.of('waterframes:remote', 1), // arg 1: output
  [
    'ABA',
    'ACA', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'kubejs:low_quality_plastic',
    B: 'create:electron_tube',
    C: 'kubejs:inductive_mechanism'
  }
)

event.remove({ id: 'waterframes:frame' })
event.remove({ id: 'waterframes:tv_box' })
  event.recipes.create.mechanical_crafting('waterframes:tv', [
    'AAAAAAA',
    'ABBBBBA',
    'ABBBBBA',
    'ABBBBBA',
    'AAACAAA',
    '  DED  ',
  ], {
    A: 'createaddition:iron_rod',
    B: 'waterframes:frame',
    C: 'kubejs:inductive_mechanism',
    D: 'create:iron_sheet',
    E: 'waterframes:remote'
  })

  event.remove({ id: 'waterframes:tv' })
event.remove({ id: 'waterframes:big_tv' })
event.shapeless(
  Item.of('waterframes:big_tv'), // arg 1: output
  [
'waterframes:tv'
  ]
)

event.shapeless(
  Item.of('waterframes:tv'), // arg 1: output
  [
'waterframes:big_tv'
  ]
)
})
