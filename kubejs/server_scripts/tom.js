ServerEvents.recipes(event => {

event.remove({ id: 'toms_storage:inventory_connector' })
event.shaped(
  Item.of('toms_storage:inventory_connector', 1), // arg 1: output
  [
    'ABA',
    'CDC', // arg 2: the shape (array of strings)
    'AEA'
  ],
  {
    A: 'create:brass_ingot',
    B: 'create:precision_mechanism',  //arg 3: the mapping object
    C: 'ironchest:iron_chest',
    D: 'create:brass_casing',
    E: 'createaddition:electrum_spool'
  }
)

event.remove({ id: 'toms_storage:storage_terminal' })
event.shaped(
  Item.of('toms_storage:storage_terminal', 1), // arg 1: output
  [
    'ABA',
    'CDE', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'create:brass_ingot',
    B: 'create:precision_mechanism',  //arg 3: the mapping object
    C: 'ironchest:iron_chest',
    D: 'kubejs:exquisite_rose_quartz',
    E: 'create:redstone_requester'
  }
)

event.remove({ id: 'toms_storage:crafting_terminal' })
event.shaped(
  Item.of('toms_storage:crafting_terminal', 1), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'create:mechanical_crafter',
    B: 'kubejs:exquisite_rose_quartz',  //arg 3: the mapping object
    C: 'toms_storage:storage_terminal'

  }
)

event.remove({ id: 'charginggadgets:charging_station' })
event.shaped(
  Item.of('charginggadgets:charging_station', 1), // arg 1: output
  [
    'ABA',
    'CDC', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'create:brass_ingot',
    B: 'createaddition:electrum_spool',  //arg 3: the mapping object
    C: 'create:electron_tube',
    D: 'create:brass_casing'

  }
)


})