EntityJSEvents.addGoals('mutantmonsters:mutant_snow_golem', event => {
    let Player = Java.loadClass('net.minecraft.world.entity.player.Player')

    // Make it actively hunt players
    event.nearestAttackableTarget(1, Player, 10, true, false, entity => true)

    // Make sure it also retaliates if a player hits it first
    event.hurtByTarget(1, [], false, [])
})