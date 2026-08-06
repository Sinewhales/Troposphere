ServerEvents.recipes(event =>{

event.custom({
    "type": "lychee:block_interacting",
    "item_in": { "tag": 'minecraft:hoes'},
    "block_in":   'kubejs:tainted_soil',
    "post": [
        { "type": "place", "block": "kubejs:tainted_farmland" },
        "damage_item"
    ]
}
)
})

