import {fresh, nearest, totals} from "./world.js"

export const views = {
  cover:[2280,1410,.775],
  town:[3070,1440,1.03],
  falls:[3510,2260,.93],
  atlas:[2400,1600,.227]
}

export function stage(name) {
  const state = fresh()
  if (!Object.hasOwn(views,name)) return state
  state.shot = name
  state.time = 4.2
  state.stride = 2.1
  const quota = name==="atlas"
    ? [...totals]
    : [6,name==="town"?4:3,2]

  // Leave the market find for the walking scene.
  const order = [0,1,3,2,4]
  const buttons = state.tasks.filter(t=>t.kind===1)
  for (const item of state.tasks) {
    if (item.kind===1) {
      item.done = order.indexOf(buttons.indexOf(item))<quota[1]
    } else {
      item.done = quota[item.kind]-->0
    }
  }
  switch (name) {
    case "cover":
      state.x = 2480
      state.y = 1418
      state.focus = nearest(state,true)
      state.progress = .73
      break
    case "town":
      state.x = 3120
      state.y = 1638
      state.riding = false
      state.pickup = 1.45
      state.bike = {
        x:2900,
        y:1590,
        facing:1
      }
      break
    case "falls":
      state.x = 3540
      state.y = 2440
      state.motion = 1
      for (let i=0;i<9;i++) {
        state.effects.push({
          x:3450-i*12,
          y:2430+Math.sin(i)*12,
          vx:-30,
          vy:-20,
          life:.4-i*.03,
          dust:true
        })
      }
      break
    case "atlas":
      state.won = true
      state.atlas = true
      break
  }
  return state
}
