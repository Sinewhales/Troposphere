StartupEvents.registry('fluid', event => {
  // Molten Metals
  event.create('molten_pyrite', 'thick')
    .tint(0xd4ad70)
    .displayName('Molten Pyrite')

    event.create('molten_andesite', 'thick')
    .tint(0x7f7f81)
    .displayName('Molten Andesite')

    event.create('molten_zinc', 'thick')
    .tint(0xb7e6bf)
    .displayName('Molten Zinc')

    event.create('molten_andesite_alloy', 'thick')
    .tint(0xc7c8b8)
    .displayName('Molten Andesite Alloy')

// Gas
  event.create('redstone_gas', 'thin')
    .tint(0xff0000)
    .displayName('Redstone Gas') 
})