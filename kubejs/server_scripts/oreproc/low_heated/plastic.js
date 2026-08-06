ServerEvents.recipes(event => {
// Low Quality Plastic
  event.custom({
  "type": "create:compacting",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "type": "neoforge:single",
      "amount": 250,
      "fluid": "kubejs:tree_resin"
    },
  ],
  "results": [
    {
      "count": 1,
      "id": 'kubejs:low_quality_plastic'
    }
  ]
})


})