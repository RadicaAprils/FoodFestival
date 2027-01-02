ServerEvents.recipes((event) => {

  event.remove({ type: 'brewinandchewin:fermenting' })
  event.custom({
    type: "brewinandchewin:fermenting",
    experience: 1.0,
    fermentingtime: 4800,
    ingredients: [
      [
        { item: "minecraft:stick" }, { item: "minecraft:bowl" }
      ],
      { item: "minecraft:stick" },
      { tag: "tag:that_is_empty" },
    ],
    result: {
      count: 1,
      item: "kaleidoscope_cookery:dark_cuisine",
    },
    temperature: 4
  }).id('foof:ferment_recipe_preview');

//pouring recipes removed using reliable recipes cuz yeah

event.remove({ type: 'chefworkbench:oven_baking' })
event.custom({
  type: "chefworkbench:oven_baking",
  ingredient: { item: "minecraft:stick" },
  result: { item:"kaleidoscope_cookery:dark_cuisine" },
  cookingtime: 200,
  experience: 0.15
  }).id('foof:bake_recipe_preview');

event.remove({ type: 'kaleidoscope_cookery:pot' })
event.remove({ type: 'kaleidoscope_cookery:flex_pot' })
event.custom({
    type: "kaleidoscope_cookery:flex_pot",
    carrier: { item: "minecraft:bowl" },
    ingredients: [ 
      {item: "minecraft:stick"}, 
      {item: "minecraft:stick"} 
    ],
    result: { item:"kaleidoscope_cookery:dark_cuisine" },
    stir_fry_count: 3,
    time: 200
  }).id('foof:pan_recipe_preview');

event.remove({ type: 'kaleidoscope_cookery:stockpot' })
event.remove({ type: 'kaleidoscope_cookery:flex_stockpot' })
event.custom(
  {
    type: "kaleidoscope_cookery:flex_stockpot",
    carrier: { item:"minecraft:bowl" },
    cooking_bubble_color: 16772291,
    cooking_texture: "kaleidoscope_cookery:stockpot/default_cooking",
    finished_bubble_color: 16034443,
    finished_texture: "kaleidoscope_cookery:stockpot/default_finished",
    ingredients: [ {item:"minecraft:stick"} ],
    result: { item:"kaleidoscope_cookery:dark_cuisine" },
    soup_base: "minecraft:water",
    time: 300
  }).id('foof:pot_recipe_preview');

event.remove({ type: 'farmersdelight:cooking' })
event.custom(
  {
    "type": "farmersdelight:cooking",
    "cookingtime": 200,
    "experience": 1.0,
    "ingredients": [
      {"item":"minecraft:stick"},
      {"item":"minecraft:stick"},
      {"item":"minecraft:stick"}
    ],
    "recipe_book_tab": "drinks",
    "result": { item:"kaleidoscope_cookery:dark_cuisine" }
  }).id('foof:quality2_recipe_preview');

event.remove({ type: 'youkaisfeasts:steaming' })
event.custom(
  {
    "type": "youkaisfeasts:steaming",
    "category": "misc",
    "cookingtime": 200,
    "experience": 0.0,
    "ingredient": {"item":"youkaisfeasts:raw_imitation_bear_paw"},
    "result": "youkaisfeasts:imitation_bear_paw"
  }).id('foof:imitation_bear_paw_steaming');

event.remove({ type: "barbequesdelight:grilling" })
event.custom(
  {
    "type": "barbequesdelight:grilling",
    "barbecuingTime": 320,
    "ingredient": { "item":"minecraft:bowl" },
    "output": { "item":"kaleidoscope_cookery:dark_cuisine" }
  }).id('foof:grill_recipe_preview');

  //event.remove({ type: 'farmersdelight:cooking' })
  //event.remove({ not: { id: [ 
  //  'farmersdelight:cutting/brown_mushroom_colony',
  //] }, type: 'farmersdelight:cutting' })

  event.remove({ type: "kaleidoscope_tavern:barrel" })
  event.remove({ type: "kaleidoscope_tavern:pressing_tub" })
  event.remove({ type: "chefworkbench:stove_cooking" })
  event.remove({ type: "chefworkbench:pan_frying" })
  event.remove({ type: "chefworkbench:bamboo_steaming" })
  event.remove({ type: "chefworkbench:boiling" })
  event.remove({ type: "kaleidoscope_cookery:chopping_board" })
  event.remove({ type: "kaleidoscope_cookery:steamer" })
  event.remove({ type: "kaleidoscope_cookery:teapot" })
  event.remove({ type: "youkaisfeasts:drying_rack" })
  event.remove({ type: "alcocraftplus:beer_brewing" })
  event.remove({ type: "barbequesdelight:skewering" })

  event.remove({ id: "ramadandelight:dye_from_wild_parsley" })
  event.remove({ id: "farmersdelight:bamboo_basket" })
  event.remove({ id: "minecraft:scaffolding" })
  event.remove({ id: "mynethersdelight:crafting/scaffolding_alt" })
  event.remove({ id: "farmersdelight:scaffolding_from_canvas" })
  event.remove({ id: "minecraft:stick_from_bamboo_item" })

  event.custom(
  {
    "type": "minecraft:crafting_shaped",
    "category": "misc",
    "pattern": [
      "BAB",
      "B B",
      "B B"],
    "key": {
      "A": [
        {"item":"farmersdelight:canvas"},
        {"item":"minecraft:string"}
      ],
      "B": [
        {"tag":"collectorsreap:dart_shooters"},
        {"item":"minecraft:stick"}
      ]
    },
    "result": {"item":"minecraft:scaffolding","count":6}
  }).id('foof:scaffolding');

})