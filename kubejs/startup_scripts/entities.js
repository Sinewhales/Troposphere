StartupEvents.registry('entity_type', event => {
    event.create('soul_chicken', 'minecraft:chicken').displayName("Soul Chicken")
    .mobCategory('creature')
    .sized(0.4, 0.7) 
    .clientTrackingRange(10)
    .updateInterval(3)
    .fireImmune(true)
    .shouldDespawnInPeaceful(false)
    .setSummonable(true)
    .textureResource(entity => 'kubejs:textures/entity/soul_chicken.png')
    .modelResource(entity => 'kubejs:geo/soul_chicken.geo.json')
    .animationResource(entity => 'kubejs:animations/entity/soul_chicken.animation.json')
    .addAnimationController('movement', 1, event => {
    if (event.entity.animationSpeed > 0.01) {
        event.thenLoop('animation.chicken.walk');
    } else {
        event.thenLoop('animation.chicken.idle');
    }
    return true;
})
    .tick(
   (entity => {
    if (entity.level.clientSide) return;

    let data = entity.persistentData;

    if (!data.contains('eggLayTime')) {
        data.putInt('eggLayTime', 6000 + Math.floor(Math.random() * 6000));
        return; 
    }

    let timer = data.getInt('eggLayTime');
    timer--;

    if (timer <= 0) {
        data.putInt('eggLayTime', 6000 + Math.floor(Math.random() * 6000));

        entity.block.popItemFromFace('kubejs:soul_egg', 'up');
        entity.level.playSound(
            null,
            entity.x, entity.y, entity.z,
            'minecraft:entity.chicken.egg',
            'neutral',
            1.0, 1.0
        );
    } else {
        data.putInt('eggLayTime', timer);
    }
})
)
})