RecipeViewerEvents.removeEntriesCompletely('fluid', event => {
	event.remove('createaddition:bioethanol')


})

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    event.remove('createaddition:bioethanol_bucket')
    event.remove('undergarden:cloggrum_bucket[undergarden:stored_fluid={amount:1000,id:"createaddition:bioethanol"}]')
    event.remove('createaddition:biomass')
    event.remove('createaddition:biomass_pellet')
    event.remove('createaddition:biomass_pellet_block')
})