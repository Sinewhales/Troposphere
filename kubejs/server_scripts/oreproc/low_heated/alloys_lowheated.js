ServerEvents.recipes(event => {
// Andesite Alloy
  event.custom({
  "type": "create:mixing",
  "heat_requirement": "lowheated",
  "ingredients": [
    {
      "type": "neoforge:single",
      "amount": 144,
      "fluid": "kubejs:molten_andesite"
    },
        {
      "type": "neoforge:single",
      "amount": 144,
      "fluid": "kubejs:molten_zinc"
    }
  ],
  "results": [
    {
      "amount": 288,
      "id": "kubejs:molten_andesite_alloy"
    }
  ]
})


})