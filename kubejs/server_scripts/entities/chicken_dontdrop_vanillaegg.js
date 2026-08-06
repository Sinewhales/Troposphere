EntityEvents.drops(event => {
    if (event.entity.type == 'kubejs:soul_chicken') {
        event.drops.removeIf(drop => drop.item.id == 'minecraft:egg');
    }
});