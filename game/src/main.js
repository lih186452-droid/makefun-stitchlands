import {
  fresh,
  living,
  footpath,
  move,
  toggleRide,
  recall,
  work,
  distance,
  nearest,
  advanceWind
} from "./world.js"
import {stage,views} from "./shots.js"
import {
  createRenderer,
  mini,
  mapPoint
} from "./render.js"
import {
  awaken,
  birds,
  stitchPop,
  buttonChime
} from "./audio.js"

function notify(state,message) {
  state.notice = message
  state.timeout = 2
}

function burst(state,item) {
  const count = 22
  for (let i=0;i<count;i++) {
    const angle = i*Math.PI*2/count
    const speed = 65+Math.random()*155
    state.effects.push({
      x:item.x,
      y:item.y,
      vx:Math.cos(angle)*speed,
      vy:Math.sin(angle)*speed-90,
      life:.42+Math.random()*.4,
      gold:item.kind===1 || i%3===0
    })
  }
}

function updateEffects(state,dt) {
  if (state.motion && state.riding && Math.random()<dt*23) {
    state.effects.push({
      x:state.x-82*state.facing,
      y:state.y-7,
      vx:-state.facing*42,
      vy:-30-Math.random()*35,
      dust:true,
      life:.45
    })
  }
  for (const p of state.effects) {
    p.life -= dt
    p.x += p.vx*dt
    p.y += p.vy*dt
    if (!p.dust) p.vy += dt*430
  }
  state.effects = state.effects.filter(p=>p.life>0)
}

function travel(state,keys,dt) {
  const down = (a,b)=>Number(keys.has(a)||keys.has(b))
  const dx = down("KeyD","ArrowRight")-down("KeyA","ArrowLeft")
  const dy = down("KeyS","ArrowDown")-down("KeyW","ArrowUp")
  move(state,dx,dy,dt)
  if (state.riding && (dx || dy) && state.timeout<=0) {
    const aheadX = state.x+dx*28
    const aheadY = state.y+dy*28
    if (footpath(aheadX,aheadY)) {
      notify(state,"Narrow trail  •  E to dismount")
    }
  }
  if (state.target && distance(state,state.target)<45) {
    state.target = null
  }
}

export function update(state,keys,dt) {
  if (state.paused || state.atlas) return
  state.time += dt
  state.timeout -= dt
  state.pickup = Math.max(0,state.pickup-dt)
  if (state.victory>0) {
    state.victory = Math.max(0,state.victory-dt)
    state.motion = 0
  } else {
    travel(state,keys,dt)
    const result = work(state,keys.has("Space"),dt)
    if (result) {
      burst(state,result)
      if (result.kind===1) buttonChime()
      else stitchPop()
      if (state.target && distance(state.target,result)<160) {
        state.target = null
      }
    }
    advanceWind(state,dt)
    living(state,dt)
  }
  updateEffects(state,dt)
  birds(state.time)
}

function smooth(t) {
  return t*t*(3-2*t)
}

export function camera(state) {
  if (state.atlas) return views.atlas
  if (state.shot) return views[state.shot]
  const rideScale = state.riding ? .86 : 1.03
  const k = smooth(Math.min(1,state.victory/1.4,(6-state.victory)/1.6))
  const [x,y,z] = views.atlas
  return [
    state.x+state.lookAhead*(1-k)+(x-state.x)*k,
    state.y-60+(y-state.y+60)*k,
    rideScale+(z-rideScale)*k
  ]
}

function destination(state,view,x,y) {
  const overMap = x>=mini.x && y>=mini.y &&
    x<=mini.x+mini.w && y<=mini.y+mini.h
  if (!state.atlas && overMap) {
    state.target = mapPoint(x,y)
  } else {
    state.target = {
      x:view[0]+(x-640)/view[2],
      y:view[1]+(y-400)/view[2]
    }
  }
  state.target.x = Math.max(0,Math.min(4800,state.target.x))
  state.target.y = Math.max(0,Math.min(3200,state.target.y))
  state.atlas = false
}

const allowed = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "KeyE",
  "KeyM",
  "KeyQ",
  "KeyR",
  "KeyP",
  "Escape",
  "Space"
])

function boot() {
  const canvas = document.querySelector("canvas")
  const scale = Math.min(2,window.devicePixelRatio||1)
  canvas.width = Math.round(1280*scale)
  canvas.height = Math.round(800*scale)
  const draw = createRenderer(canvas,scale)
  const query = new URLSearchParams(location.search)
  let state = stage(query.get("shot"))
  const keys = new Set()
  let dirty = true

  function resume() {
    awaken()
    state.shot = null
    dirty = true
  }

  window.addEventListener("keydown",event=>{
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const code = event.code
    if (!allowed.has(code)) return
    event.preventDefault()
    if (event.repeat) return
    resume()
    keys.add(code)
    if (code==="KeyR") {
      state = fresh()
      keys.clear()
      return
    }
    if (code==="Escape" && state.atlas && !state.paused) {
      state.atlas = false
      return
    }
    if (code==="KeyP" || code==="Escape") {
      state.paused = !state.paused
      return
    }
    if (state.paused || state.victory) return
    if (code==="KeyM") state.atlas = !state.atlas
    if (state.atlas) return
    if (code==="KeyE") {
      if (!toggleRide(state)) notify(state,"Press Q to call your tricycle")
    }
    if (code==="KeyQ" && !state.riding) {
      if (recall(state)) notify(state,"Tricycle nearby  •  E to ride")
      else notify(state,"Walk back to open ground")
    }
  })

  window.addEventListener("keyup",event=>{
    keys.delete(event.code)
  })

  window.addEventListener("blur",()=>{
    keys.clear()
    if (state.progress && !state.shot) state.progress = 0
  })

  canvas.addEventListener("pointerdown",event=>{
    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX-rect.left)*1280/rect.width
    const y = (event.clientY-rect.top)*800/rect.height
    const view = camera(state)
    resume()
    if (state.paused || state.victory) return
    destination(state,view,x,y)
  })

  let last = performance.now()
  function frame(now) {
    const dt = Math.max(0,Math.min(.05,(now-last)/1000))
    last = now
    const still = state.shot || state.paused || state.atlas
    if (!still) update(state,keys,dt)
    if (!still || dirty) {
      draw(state,camera(state),nearest(state,true))
      dirty = false
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

if (typeof document!=="undefined") boot()
