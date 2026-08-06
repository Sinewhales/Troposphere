ServerEvents.recipes(event => {
event.remove({ id: 'createaddition:mixing/bioethanol' })
event.remove({ id: 'create:empty_createaddition_bioethanol_bucket_of_createaddition_bioethanol' })
event.remove({ id: 'emi:bucket_filling/createaddition/bioethanol' })
event.remove({ id: 'create:fill_minecraft_bucket_with_createaddition_bioethanol' })
event.remove({ output: 'createaddition:biomass' })
event.remove({ output: 'createaddition:biomass_pellet' })
event.remove({ input: 'createaddition:biomass_pellet' })
event.remove({ input: 'createaddition:biomass_pellet_block' })
event.replaceInput(
  { input: 'createaddition:biomass' },         // Arg 1: the filter
  'createaddition:biomass',                    // Arg 2: the item to replace
  Ingredient.of('oritech:biomass')  // Arg 3: the item to replace it with 
  // Do /kjs hand with the items you want to use to see all their tags.
)
})
