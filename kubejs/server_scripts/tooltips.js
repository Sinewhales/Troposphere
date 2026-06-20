ItemEvents.modifyTooltips(event => {
  // Add tooltip to all of these items
  event.add(['minecraft:andesite'], Text.red('Doesnt generate naturally ! Check JEI/ The Questbook'))
  event.add(['naturescompass:naturescompass'], Text.red('Check the Troposphere advancement tab to unlock this.'))
  event.add(['kubejs:raw_pyrite'], Text.red('Obtained through Piglin bartering'))
  event.add(['friendsandfoes:wildfire_spawn_egg'], Text.red('Doesnt spawn naturally and can only be summoned.'))
  event.add(['minecraft:elytra'], Text.red('This item has been disabled.'))
})