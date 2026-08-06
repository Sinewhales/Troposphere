ServerEvents.recipes(event => {
event.custom({
  "type": "rats:chef",
  "ingredient": {
    "item": 'create:blaze_cake_base'
  },
  "result": {
    "count": 1,
    "id": 'create:blaze_cake'
  }
})
})