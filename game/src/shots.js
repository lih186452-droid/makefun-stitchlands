import {fresh,nearest,totals,advanceWind,living,work} from "./world.js"

export const views = {
  cover:[2300,1560,.96],
  town:[3070,1440,1.03],
  falls:[3510,2260,.93],
  atlas:[2400,1600,.227]
}

function setCommissions(state,name) {
  const quota = name==="atlas"
    ? totals
    : [6,name==="town"?4:3,2]
  const completed = [0,0,0]
  const collectionOrder = [0,1,3,2,4]
  for (const item of state.tasks) {
    const index = completed[item.kind]++
    const position = item.kind===1
      ? collectionOrder.indexOf(index)
      : index
    item.done = position<quota[item.kind]
  }
}

function crossing(state) {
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
}

export function stage(name) {
  const state = fresh()
  if (!Object.hasOwn(views,name)) return state
  state.shot = name
  state.time = 4.2
  state.stride = 2.1
  if(name!=="cover") state.lookAhead=0
  if(name!=="cover") setCommissions(state,name)
  switch (name) {
    case "cover":
      for(const t of state.tasks) if(!t.done) t.creep=24
      for(const t of state.tasks.slice(1,4)) t.done=false
      for(const t of state.tasks.slice(1,3)) {
        state.x=t.x
        state.y=t.y+65
        work(state,true,1)
        state.words.length=0
        t.settle=0
      }
      state.tasks[3].creep=5
      state.x=2200
      state.y=1800
      work(state,true,1)
      state.x=2175
      state.y=1625
      for(let i=0;i<24;i++) living(state,1/60)
      state.focus = nearest(state,true)
      state.progress = .58
      advanceWind(state,24)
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
      crossing(state)
      break
    case "atlas":
      state.won = true
      state.atlas = true
      break
  }
  if(name!=="cover") living(state,0)
  return state
}
