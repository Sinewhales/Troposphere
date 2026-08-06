ServerEvents.tags('fluid', event => {
// Biofuel
event.removeAllTagsFrom('createaddition:bioethanol')
})

ServerEvents.tags('item', event => {
// Biofuel
event.removeAllTagsFrom('createaddition:bioethanol_bucket')
// Biomass
event.removeAllTagsFrom('createaddition:biomass')
event.removeAllTagsFrom('createaddition:biomass_pellet')
event.removeAllTagsFrom('createaddition:biomass_pellet_block')
})

ServerEvents.tags('block', event => {
event.removeAllTagsFrom('createaddition:biomass_pellet_block')

})