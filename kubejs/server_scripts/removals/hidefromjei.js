RecipeViewerEvents.removeEntriesCompletely('fluid', event => {
	event.remove('createaddition:bioethanol')


})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove('createaddition:bioethanol_bucket')
    event.remove('undergarden:cloggrum_bucket[undergarden:stored_fluid={amount:1000,id:"createaddition:bioethanol"}]')
    event.remove('createaddition:biomass')
    event.remove('createaddition:biomass_pellet')
    event.remove('createaddition:biomass_pellet_block')
    event.remove(['exnihilosequentia:andesite_hammer', 'exnihilosequentia:calcite_hammer', 'exnihilosequentia:cherry_hammer', 'exnihilosequentia:copper_hammer', 'exnihilosequentia:deepslate_hammer', 'exnihilosequentia:diorite_hammer', 'exnihilosequentia:dripstone_hammer', 'exnihilosequentia:granite_hammer', 'exnihilosequentia:nether_brick_hammer', 'exnihilosequentia:andesite_hammer', 'exnihilosequentia:bamboo_hammer', 'exnihilosequentia:basalt_hammer', 'exnihilosequentia:blackstone_hammer', 'exnihilosequentia:bone_hammer', 'exnihilosequentia:prismarine_hammer', 'exnihilosequentia:red_nether_brick_hammer', 'exnihilosequentia:terracotta_hammer', 'exnihilosequentia:tuff_hammer'])
})