ServerEvents.recipes(event =>{

event.custom({
    "type": "lychee:block_interacting",
    "item_in": 'hexalia:athame',
    "block_in":  {
    "blocks": "#minecraft:logs",
},
    "post": [
        { "type": "drop_item", "id": 'hexalia:tree_resin', "if": { "type": "chance", "chance": 0.4 }},
        { "type": "drop_item", "id": 'farmersdelight:tree_bark', "if": { "type": "chance", "chance": 0.6 }},
        "place *",
        "damage_item"
    ]
}
)
})