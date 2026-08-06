Platform.mods.kubejs.name = 'Troposphere'

EntityJSEvents.modifyEntity(event => {
    event.modify('mutantmonsters:mutant_snow_golem', builder => {
        builder.isAlliedTo(context => false)
    })
})