ItemEvents.entityInteracted('create:empty_blaze_burner', event => {
    if (event.target.type == 'minecraft:blaze') {
        event.cancel()
    }
})
BlockEvents.rightClicked('minecraft:spawner', event => {
    if (event.player.getMainHandItem() == 'create:empty_blaze_burner') {
        event.cancel()
    }
})

BlockEvents.rightClicked('minecraft:spawner', event => {
    if (event.player.getOffHandItem() == 'create:empty_blaze_burner') {
        event.cancel()
    }
})

ItemEvents.entityInteracted('cmr:empty_snowman_cooler', event => {
    if (event.target.type == 'minecraft:snow_golem') {
        event.cancel()
    }
})
