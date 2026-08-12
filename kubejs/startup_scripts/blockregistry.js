
StartupEvents.registry('block', event => {
  event.create('rose_quartz')
    .defaultCutout()
    .soundType("amethyst")
    .hardness(2.5)
    .resistance(1.0)
    .requiresTool(true)
    .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_iron_tool")
    .lightLevel(0.8)

  event.create('ender_quartz')
    .defaultCutout()
    .soundType("amethyst")
    .hardness(2.5)
    .resistance(1.0)
    .requiresTool(true)
    .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_iron_tool")
    .lightLevel(0.8)


event.create('hat_box').displayName("Hat Box").hardness(-1)

event.create('quartz_glass').displayName("Barterer Core")

event.create('tainted_soil').displayName("Tainted Soil")
  .soundType("gravel")
  .hardness(0.5)
  .resistance(0.5)
  .requiresTool(true)
   .tagBlock("minecraft:mineable/shovel")

event.create('pyrite_ore').displayName("Pyrite Ore")
  .soundType("netherrack")
  .hardness(3)
  .resistance(3)
  .requiresTool(true)
   .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_iron_tool")

event.create('levitite_ore').displayName("Levitite Ore")
  .soundType("netherrack")
  .hardness(3)
  .resistance(3)
  .requiresTool(true)
   .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_iron_tool")



event.create('tainted_farmland')
   .displayName('Tainted Farmland')
   .tagBlock("neoforge:villager_farmlands")
    .soundType('gravel')
     .hardness(0.6)
     .resistance(0.6)
     .requiresTool(false)
     .tagBlock('minecraft:mineable/shovel')
     .box(0, 0, 0, 16, 15, 16, true)
    .property(BlockProperties.MOISTURE)
    .randomTick(event => {
    const { block, level } = event
    const currentMoisture = parseInt(block.properties.moisture)

    let hasLava = false
    const x = block.x
    const y = block.y
    const z = block.z
    const radius = 5

    for (let dx = -radius; dx <= radius; dx++) {
        for (let dz = -radius; dz <= radius; dz++) {
            if (dx === 0 && dz === 0) continue
            let neighbour = level.getBlock(x + dx, y, z + dz)
            if (neighbour.id === "minecraft:lava" || neighbour.id === "minecraft:flowing_lava") {
                hasLava = true
                break
            }
        }
        if (hasLava) break
    }

    if (hasLava) {
        if (currentMoisture !== 7) {
            block.set(block.id, { moisture: "7" })
        }
    } else {
        if (currentMoisture > 0) {
            block.set(block.id, { moisture: String(currentMoisture - 1) })
        } else {
            block.set("kubejs:tainted_soil")
        }
    }
})

event.create("nether_wheat_crop", "crop").displayName("Fiery Wheat").crop("kubejs:fiery_wheat", 1)
.age(7, builder => {
        builder
          .shape(0, 0, 0, 0, 16, 2, 16)
          .shape(1, 0, 0, 0, 16, 4, 16)
          .shape(2, 0, 0, 0, 16, 6, 16)
          .shape(3, 0, 0, 0, 16, 8, 16)
          .shape(4, 0, 0, 0, 16, 10, 16)
          .shape(5, 0, 0, 0, 16, 12, 16)
          .shape(6, 0, 0, 0, 16, 12, 16)
          .shape(7, 0, 0, 0, 16, 12, 16)
      })
      .texture(0, 'kubejs:block/nether_wheat_stage0.png')
      .texture(1, 'kubejs:block/nether_wheat_stage1.png')
      .texture(2, 'kubejs:block/nether_wheat_stage2.png')
      .texture(3, 'kubejs:block/nether_wheat_stage3.png')
      .texture(4, 'kubejs:block/nether_wheat_stage4.png')
      .texture(5, 'kubejs:block/nether_wheat_stage5.png')
      .texture(6, 'kubejs:block/nether_wheat_stage6.png')
      .texture(7, 'kubejs:block/nether_wheat_stage7.png')
      .growTick((tickEvent)=>5)
      .item(seedItem => {
        seedItem.texture('kubejs:item/fiery_wheat_seeds').displayName('Fiery Wheat Seeds')})
        .survive((blockstate, level, pos) => {
  if (level.isAreaLoaded(pos, 1)) {
    if (level.getBlockState(pos.below()).is(Block.getBlock("kubejs:tainted_farmland"))) {
      return true;
    }
  }
  return false;})

event.create('pyrite_block')
    .displayName("Block of Pyrite")
    .soundType("metal")
    .hardness(3)
    .resistance(6)
    .requiresTool(true)
    .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_iron_tool")

event.create('enderite_ore')
    .displayName("Enderite Debris")
    .soundType("ancient_debris")
    .hardness(30)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock("minecraft:mineable/pickaxe")
    .tagBlock("minecraft:needs_diamond_tool")


event.create('wood_casing')
    .displayName("Wood Casing")
    .soundType("wood")
    .hardness(2)
    .resistance(2)
    .requiresTool(false)
    .tagBlock("minecraft:mineable/axe")


event.create('crushed_depthrock')
    .displayName("Crushed Depthrock")
    .soundType("sand")
    .hardness(1)
    .resistance(1)
    .requiresTool(false)
    .tagBlock("minecraft:mineable/shovel")

})
