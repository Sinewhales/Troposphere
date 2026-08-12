import mods.oraculumworktables.Recipe;
import mods.oraculumworktables.Type;
import mods.oraculumworktables.Tier;

// ---------------------------------------------------------------------------
// 1. TAILOR -- shaped, uses a tool (shears, costs 1 durability)
// ---------------------------------------------------------------------------
Recipe.type(Type.CHEF)
    .shaped([
        [<item:farmersdelight:rice>, <item:farmersdelight:rice>, <item:farmersdelight:rice>],
        [<item:farmersdelight:rice>, <item:minecraft:air>,     <item:farmersdelight:rice>],
	[<item:farmersdelight:rice>, <item:farmersdelight:rice>, <item:farmersdelight:rice>]
    ])
	.fluid(<fluid:minecraft:water> * 1000)
	.tool(<item:kubejs:rolling_pin>, 1)
    .output(<item:kubejs:rice_dough> * 4)
    .register("rice_dough");

// ---------------------------------------------------------------------------
// 7. ENGINEER -- shaped, secondary ingredients (consumed) + tool
// ---------------------------------------------------------------------------
Recipe.type(Type.ENGINEER)
    .shaped([
        [<item:minecraft:air>, <item:create:polished_rose_quartz>,  <item:minecraft:air>],
        [<item:minecraft:air>, <item:create:iron_sheet>,  <item:minecraft:air>]
    ])
    .tool(<item:createdieselgenerators:wire_cutters>, 1)
.fluid(<fluid:minecraft:lava> * 250)
    .output(<item:create:electron_tube> * 2)
    .register("engineer_tube");

// ---------------------------------------------------------------------------
// 1. TAILOR -- shaped, uses a tool (shears, costs 1 durability)
// ---------------------------------------------------------------------------
Recipe.type(Type.CHEF)
    .shaped([
        [<item:netheragriculture:blazing_blend>, <item:netheragriculture:blazing_blend>, <item:netheragriculture:blazing_blend>],
        [<item:netheragriculture:crushed_nether_roots>, <item:kubejs:soul_egg>,     <item:netheragriculture:crushed_nether_roots>],
	[<item:kubejs:fiery_wheat>, <item:kubejs:fiery_wheat>, <item:kubejs:fiery_wheat>]
    ])
	.fluid(<fluid:minecraft:lava> * 1000)
    .output(<item:create:blaze_cake>)
    .register("blaze_cake");

// ---------------------------------------------------------------------------
// 8. MAGE -- shaped, consumes an experience level (does not consume XP points, used only as a threshold)
// ---------------------------------------------------------------------------
Recipe.type(Type.MAGE)
    .shaped([
        [<item:irregular_implements:spectre_ingot>, <item:irregular_implements:spectre_ingot>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>],
        [<item:irregular_implements:spectre_ingot>, <item:irregular_implements:stable_ender_pearl>, <item:irregular_implements:spectre_ingot>, <item:minecraft:air>, <item:minecraft:air>],
[<item:irregular_implements:spectre_ingot>, <item:irregular_implements:spectre_ingot>, <item:irregular_implements:spectre_ingot>, <item:irregular_implements:spectre_ingot>, <item:minecraft:air>],
[<item:minecraft:air>, <item:minecraft:air>, <item:irregular_implements:spectre_ingot>, <item:supplementaries:key>, <item:irregular_implements:spectre_ingot>],
[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:irregular_implements:spectre_ingot>, <item:minecraft:air>]
    ])
.restrict(Tier.WORKSHOP)
    .output(<item:kubejs:mundane_spectre_key>)
    .register("mage_sharpness_book");

// ---------------------------------------------------------------------------
// 7. ENGINEER -- shaped, secondary ingredients (consumed) + tool
// ---------------------------------------------------------------------------
Recipe.type(Type.ENGINEER)
    .shaped([
        [<item:minecraft:air>, <item:kubejs:polished_ender_quartz>,  <item:minecraft:air>],
        [<item:minecraft:air>, <item:create:electron_tube>,  <item:minecraft:air>],
	[<item:minecraft:air>, <item:kubejs:ender_ingot_sheet>,  <item:minecraft:air>]
    ])
    .tool(<item:createdieselgenerators:wire_cutters>, 1)
.fluid(<fluid:aeronautics:levitite_blend> * 250)
    .output(<item:kubejs:ender_tube> * 2)
    .register("ender_tube");

