StartupEvents.registry('item', event => {
  // The texture for this item has to be placed in kubejs/assets/kubejs/textures/item/test_item.png
  // If you want a custom item model, you can create one in Blockbench and put it in kubejs/assets/kubejs/models/item/test_item.json
  event.create('replace_me').displayName("Replace Me")
  event.create('pyrite_ingot').displayName("Pyrite Ingot")
  event.create('raw_pyrite').displayName("Raw Pyrite")
  event.create('low_carbonated_iron').displayName("Low-Carbon Iron Ingot")
  event.create('low_carbon_iron_sheet').displayName("Low-Carbon Iron Sheet")
  event.create('summon_doll').displayName("Summoning Doll")
  event.create('champion_token').displayName("Champion Token")
  event.create('redstone_soup').displayName("Redstone Soup")
   event.create('inductive_mechanism').displayName("Inductive Mechanism")
  event.create('incomplete_inductive_mechanism', 'create:sequenced_assembly').displayName("Incomplete Inductive Mechanism")
})