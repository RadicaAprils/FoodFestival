ServerEvents.recipes((event) => {

  event.remove({ id: 'carved_wood:oak_ladder' })
  event.custom(
  {
    "type": "minecraft:crafting_shaped",
    "pattern": 
    ["S S",
     "SSS",
     "S S"],
    "key": {
      "S": {"item":"minecraft:stick"}
    },
    "result": {"item":"minecraft:ladder","count":3},
  }).id('minecraft:ladders');

  event.shapeless(
    Item.of('minecraft:ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'minecraft:oak_planks'
    ]
  ).id('minecraft:ladderss')

  event.remove({ id: 'carved_wood:dark_oak_ladder' })
  event.remove({ id: 'woodworks:dark_oak_ladder' })

  event.custom(
  {
    "type": "minecraft:crafting_shaped",
    "pattern": 
    ["S S",
     "SPS",
     "S S"],
    "key": {
      "S": {"item":"minecraft:stick"},
      "P": {"item":"minecraft:dark_oak_planks"}
    },
    "result": {"item":"carved_wood:dark_oak_ladder","count":4},
  }).id('carved_wood:dark_oak_ladders');
  
  event.shapeless(
    Item.of('woodworks:dark_oak_ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'minecraft:dark_oak_planks'
    ]
  ).id('woodworks:dark_oak_ladders')

  event.remove({ id: 'carved_wood:cherry_ladder' })
  event.remove({ id: 'woodworks:cherry_ladder' })

  event.custom(
  {
    "type": "minecraft:crafting_shaped",
    "pattern": 
    ["S S",
     "SPS",
     "S S"],
    "key": {
      "S": {"item":"minecraft:stick"},
      "P": {"item":"minecraft:cherry_planks"}
    },
    "result": {"item":"carved_wood:cherry_ladder","count":4},
  }).id('carved_wood:cherry_ladders');
  
  event.shapeless(
    Item.of('woodworks:cherry_ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'minecraft:cherry_planks'
    ]
  ).id('woodworks:cherry_ladders')

//

	const vanillaplank = ['spruce', 'birch', 'jungle', 'acacia', 'mangrove', 'bamboo', 'crimson', 'warped']

	vanillaplank.forEach(vanillaplank => {
		event.shapeless({ item: `woodworks:${vanillaplank}_ladder`, count: 4 }, 
        [
            {"tag":"forge:ladders"}, 
            {"tag":"forge:ladders"},
            {"tag":"forge:ladders"},
            `minecraft:${vanillaplank}_planks`
        ])
	})

    const naturesplank = ['redwood', 'sugi', 'wisteria', 'fir', 'willow', 'aspen', 'maple', 'cypress', 'olive', 'joshua', 'ghaf', 'palo_verde', 'coconut', 'cedar', 'larch', 'mahogany', 'saxaul']

	naturesplank.forEach(naturesplank => {
		event.shapeless({ item: `everycomp:abnww/natures_spirit/${naturesplank}_ladder`, count: 4 }, 
        [
            {"tag":"forge:ladders"}, 
            {"tag":"forge:ladders"},
            {"tag":"forge:ladders"},
            `natures_spirit:${naturesplank}_planks`
        ])
	})

  event.shapeless(
    Item.of('everycomp:abnww/mynethersdelight/powdery_ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'mynethersdelight:powdery_planks'
    ]
  )

  event.shapeless(
    Item.of('everycomp:abnww/ramadandelight/palm_ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'ramadandelight:palm_planks'
    ]
  )

  event.shapeless(
    Item.of('collectorsreap:lucuma_ladder', 4),
    [
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      {"tag":"forge:ladders"},
      'collectorsreap:lucuma_planks'
    ]
  )

})