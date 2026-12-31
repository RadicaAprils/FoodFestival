ServerEvents.recipes((event) => {

  const vanillaplank = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped']

	vanillaplank.forEach(vanillaplank => {

    event.remove({ output: `hearth_and_home:${vanillaplank}_parquet` })
		event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":`minecraft:${vanillaplank}_slab`}
      },
      "result": {"item":`hearth_and_home:${vanillaplank}_parquet`,"count":2},
    })

  })

  const naturesplank = ['redwood', 'sugi', 'wisteria', 'fir', 'willow', 'aspen', 'maple', 'cypress', 'olive', 'joshua', 'ghaf', 'palo_verde', 'coconut', 'cedar', 'larch', 'mahogany', 'saxaul']

	naturesplank.forEach(naturesplank => {

    event.remove({ output: `everycomp:hnhome/natures_spirit/${naturesplank}_parquet` })

		event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":`natures_spirit:${naturesplank}_slab`}
      },
      "result": {"item":`everycomp:hnhome/natures_spirit/${naturesplank}_parquet`,"count":2},
    })
    
	})

  event.remove({ id: 'everycomp:hnhome/mynethersdelight/powdery_parquet' })
	event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":'mynethersdelight:powdery_slab'}
      },
      "result": {"item":'everycomp:hnhome/mynethersdelight/powdery_parquet',"count":2},
    })

  event.remove({ id: 'everycomp:hnhome/ramadandelight/palm_parquet' })
	event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":'ramadandelight:palm_slab'}
      },
      "result": {"item":'everycomp:hnhome/ramadandelight/palm_parquet',"count":2},
    })

  event.remove({ id: 'everycomp:hnhome/collectorsreap/lucuma_parquet' })
	event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":'collectorsreap:lucuma_slab'}
      },
      "result": {"item":'everycomp:hnhome/collectorsreap/lucuma_parquet',"count":2},
    })

  const mosaicconflict = ['sugi', 'wisteria', 'joshua', 'coconut','mahogany']

  mosaicconflict.forEach(mosaicconflict => {

    event.remove({ output: `everycomp:abnww/natures_spirit/${mosaicconflict}_boards` })

		event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "PP "],
      "key": {
        "P": {"item":`natures_spirit:${mosaicconflict}_slab`}
      },
      "result": {"item":`everycomp:abnww/natures_spirit/${mosaicconflict}_boards`,"count":3},
    })

	})

  event.remove({ output: `everycomp:abnww/mynethersdelight/powdery_boards` })
  event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "PP "],
      "key": {
        "P": {"item":`mynethersdelight:powdery_slab`}
      },
      "result": {"item":`everycomp:abnww/mynethersdelight/powdery_boards`,"count":3},
    })

})