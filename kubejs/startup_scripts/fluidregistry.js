StartupEvents.registry('fluid', event => {
  // Molten Metals
  event.create('molten_pyrite', 'thick')
    .tint(0xd4ad70)
    .displayName('Molten Pyrite')

    event.create('blazing_blood', 'thick')
    .tint(0xbf5a00)
    .displayName('Blazing Blood')

   event.create('molten_blazing_gold', 'thick')
    .tint(0xd05a1e)
    .displayName('Molten Blazing Gold')

    event.create('molten_andesite', 'thick')
    .tint(0x7f7f81)
    .displayName('Molten Andesite')

    event.create('molten_zinc', 'thick')
    .tint(0xb7e6bf)
    .displayName('Molten Zinc')

    event.create('molten_andesite_alloy', 'thick')
    .tint(0xc7c8b8)
    .displayName('Molten Andesite Alloy')

    event.create('molten_copper', 'thick')
    .tint(0xc15a36)
    .displayName('Molten Copper')

   event.create('molten_brass', 'thick')
    .tint(0xcf8ca67)
    .displayName('Molten Brass')

   event.create('molten_silver', 'thick')
    .tint(0xbfc1c9)
    .displayName('Molten Silver')

   event.create('molten_gold', 'thick')
    .tint(0xfad64a)
    .displayName('Molten Gold')

   event.create('molten_electrum', 'thick')
    .tint(0xfaf374)
    .displayName('Molten Electrum')

// Gas
  event.create('redstone_gas', 'thin')
    .tint(0xff0000)
    .displayName('Redstone Gas') 
    .noBlock()

  event.create('dwarven_gas', 'thin')
    .tint(0xa3c54d)
    .displayName('Dwarven Gas') 
    .noBlock()

// Random Fluids
  event.create('tree_resin', 'thin')
    .tint(0xb2855b)
    .displayName('Tree Resin') 

  event.create('dwarven_oil', 'thin')
    .tint(0xdec241)
    .displayName('Dwarven Oil') 

  event.create('soul_crude', 'thin')
    .tint(0x433329)
    .displayName('Soul Crude') 

  event.create('awkward_potion', 'thin')
    .tint(0x06768d)
    .displayName('Awkward Fluid') 

    event.create('molten_plastic', 'thin')
    .tint(0x797979)
    .displayName('Molten Plastic') 

    event.create('levitite_slurry', 'thin')
    .tint(0x346358)
    .displayName('Levitite Slurry') 

    event.create('inversion_potion', 'thin')
    .tint(0x003747)
    .displayName('Fluid of Inversion').noBucket()

    event.create('mutatron', 'thin')
    .tint(0x003747)
    .displayName('Mutatron').noBucket()



// Shimmer
  event.create('shimmer', 'thin')
    .displayName('Shimmer')
    .tint(0xae0cf7)
    .stillTexture('kubejs:block/shimmer_still')
    .flowingTexture('kubejs:block/shimmer_flow')
})