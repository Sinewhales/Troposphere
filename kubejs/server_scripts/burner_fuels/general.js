ServerEvents.recipes(event => {
// Remove Biofuel burning for now
event.remove({ id: 'createaddition:liquid_burning/biofuel' })
event.remove({ id: 'createaddition:liquid_burning/biodiesel' })
})