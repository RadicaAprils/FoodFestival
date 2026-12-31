ServerEvents.recipes((event) => {

  event.remove({ id: "ramadandelight:mosaic_tiles" })
  event.custom(
    {
      "type": "minecraft:crafting_shaped",
      "pattern": 
      ["PP ",
       "PP ",
       "   "],
      "key": {
        "P": {"item":'hearth_and_home:polished_calcite'}
      },
      "result": {"item":'ramadandelight:mosaic_tiles',"count":4},
    })

    event.remove({ id: "kaleidoscope_cookery:recipe_item" })
    event.shapeless(
    Item.of('kaleidoscope_cookery:recipe_item', 1),
    [
      'minecraft:paper',
      'minecraft:paper',
      'minecraft:paper'
    ]
  )

})