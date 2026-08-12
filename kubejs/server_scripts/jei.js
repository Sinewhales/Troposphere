RecipeViewerEvents.removeCategories(event => {
	event.remove('create:mystery_conversion')
})
RecipeViewerEvents.addEntries('item', event => {
	event.add('trofers:small_pillar[trofers:trophy="kubejs:wildfire"]')
	event.add('quark:blue_blossom_sapling')
	event.add('quark:red_blossom_sapling')
	event.add('quark:yellow_blossom_sapling')
	event.add('quark:lavender_blossom_sapling')
})


