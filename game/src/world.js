export const width = 4800
export const height = 3200

export const coast = [
  [220,1370],
  [370,1160],
  [330,910],
  [580,740],
  [920,760],
  [1040,530],
  [1410,420],
  [1650,480],
  [1900,390],
  [2080,450],
  [2310,190],
  [2590,140],
  [2760,370],
  [3010,490],
  [3360,360],
  [3740,470],
  [3900,690],
  [4180,620],
  [4430,900],
  [4380,1200],
  [4620,1470],
  [4490,1680],
  [4560,1900],
  [4330,2040],
  [4270,2370],
  [4110,2660],
  [3820,2720],
  [3540,2950],
  [3310,2890],
  [3030,3020],
  [2740,2840],
  [2480,2930],
  [2200,2760],
  [1880,2980],
  [1510,2920],
  [1360,2760],
  [1030,2810],
  [840,2550],
  [550,2510],
  [410,2200],
  [530,2030],
  [290,1850],
  [360,1630]
]

export const places = [
  [1940,1360,"Spindle Mill"],
  [2980,1320,"Buttonbury"],
  [2350,1370,"The King's Road"],
  [1370,2340,"Thimble Peaks"],
  [3530,2320,"Ribbon Falls"],
  [2470,600,"Needle Point"]
]

export const loop = [
  [890,1470],
  [1020,1120],
  [1400,850],
  [1800,890],
  [2130,760],
  [2470,660],
  [2780,810],
  [3210,770],
  [3540,950],
  [3890,1000],
  [4020,1310],
  [3930,1620],
  [4050,1920],
  [3870,2170],
  [3790,2440],
  [3230,2440],
  [2900,2570],
  [2610,2430],
  [2270,2510],
  [2000,2380],
  [1650,2510],
  [1280,2460],
  [960,2290],
  [1050,1980],
  [820,1760],
  [890,1470]
]

export const roads = [
  loop,
  [
    [890,1470],
    [1210,1510],
    [1530,1380],
    [1770,1490],
    [2020,1450],
    [2270,1560],
    [2470,1540],
    [2750,1610],
    [3020,1440],
    [3300,1430],
    [3600,1270],
    [4020,1310]
  ],
  [
    [1800,890],
    [1710,1160],
    [1770,1490],
    [1590,1760],
    [1660,2000],
    [1850,2210],
    [1650,2510]
  ],
  [
    [2470,660],
    [2420,930],
    [2170,1180],
    [2270,1560],
    [2510,1820],
    [2580,2050],
    [2490,2250],
    [2610,2430]
  ],
  [
    [3210,770],
    [3060,1000],
    [3290,1190],
    [3300,1430],
    [3220,1700],
    [3060,1870],
    [3170,2150],
    [3230,2440]
  ],
  [
    [1050,1980],
    [1400,1880],
    [1660,2000],
    [1940,1930],
    [2180,2020],
    [2580,2050],
    [2840,1910],
    [3060,1870]
  ]
]

export const paths = [
  [
    [1020,1120],
    [790,1050],
    [630,940]
  ],
  [
    [2470,660],
    [2650,600],
    [2670,470]
  ],
  [
    [3020,1440],
    [3110,1540],
    [3140,1670]
  ],
  [
    [1280,2460],
    [1230,2590],
    [1090,2630]
  ],
  [
    [3790,2440],
    [3850,2350],
    [3990,2310]
  ],
  [
    [1400,850],
    [1330,690],
    [1450,560]
  ],
  [
    [3930,1620],
    [4120,1510],
    [4370,1540]
  ],
  [
    [2900,2570],
    [2980,2690],
    [2930,2840]
  ]
]

export const river = [
  [3470,1660],
  [3590,1780],
  [3430,1990],
  [3530,2160],
  [3530,2570],
  [3410,2700],
  [3470,3030]
]

export const bridges = [
  [3530,2440],
  [3510,1885]
]

export const houses = [
  [2820,1270,1],
  [2980,1140,0],
  [3120,1190,2],
  [3140,1350,1],
  [3380,1320,0],
  [3450,1550,2],
  [2880,1010,1],
  [2020,1210,0],
  [1830,1630,2],
  [1200,1330,1],
  [1310,1680,0],
  [2260,780,2],
  [2820,660,0],
  [920,2120,1],
  [1710,2290,2],
  [2680,2270,0],
  [3130,2640,1],
  [3890,2070,2],
  [3810,1400,0],
  [3720,860,1],
  [740,1340,2],
  [1160,860,0],
  [1560,1060,1],
  [2770,2150,2]
]

export const obstacles = [
  ...houses.map(([x,y])=>[x,y-28,55]),
  [1940,1300,83],
  [2980,1260,86],
  [2470,554,60],
  [2220,1320,32],
  [2370,1320,32],
  [1190,2240,105],
  [1370,2190,117],
  [1550,2250,100],
  [2860,1490,43],
  [3290,1580,43]
]

export function seeded(seed) {
  return function random() {
    seed = (Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
}

export function inside(x,y,polygon=coast) {
  let hit = false
  let previous = polygon.at(-1)
  for (const point of polygon) {
    const [a,b] = previous
    const [u,v] = point
    if ((b>y)!==(v>y) && x<a+(u-a)*(y-b)/(v-b)) {
      hit = !hit
    }
    previous = point
  }
  return hit
}

export function lineDistance(x,y,line) {
  let best = Infinity
  for (let i=1;i<line.length;i++) {
    const [a,b] = line[i-1]
    const dx = line[i][0]-a
    const dy = line[i][1]-b
    const projection = (x-a)*dx+(y-b)*dy
    const t = Math.max(0,Math.min(1,projection/(dx*dx+dy*dy||1)))
    const u = x-a-t*dx
    const v = y-b-t*dy
    best = Math.min(best,u*u+v*v)
  }
  return Math.sqrt(best)
}

export function onRoad(x,y) {
  return roads.some(line=>lineDistance(x,y,line)<54)
}

export function overBridge(x,y) {
  return bridges.some(([a,b])=>Math.abs(x-a)<185 && Math.abs(y-b)<51)
}

export function distance(a,b) {
  return Math.hypot(a.x-b.x,a.y-b.y)
}

export const angle = Math.atan2(-57,94)

function task(kind,x,y,rotation=0) {
  return {
    kind,
    x,
    y,
    rotation,
    done:false, creep:0, shake:0, settle:0
  }
}

export function commissions() {
  const list = []
  for (let i=-6;i<=2;i++) {
    list.push(task(0,2500+i*94,1530-i*57,angle))
  }
  paths.forEach((path,i)=>{
    const [x,y] = path.at(-1)
    const rotation = [.2,1.2,-.4][i-5] || 0
    list.push(task(i<5?1:2,x,y,rotation))
  })
  return list
}

export const names = [
  "Mend the King's Road",
  "The Missing Buttons",
  "Bind the Border"
]

export const totals = [9,5,3]

export function counts(state) {
  const result = [0,0,0]
  for (const item of state.tasks) {
    if (item.done) result[item.kind]++
  }
  return result
}

const walkingTrails = paths.slice(0,5).map(path=>path.slice(1))

export function footpath(x,y) {
  return walkingTrails.some(trail=>lineDistance(x,y,trail)<32)
}

function touchesTear(item,x,y) {
  const dx = x-item.x
  const dy = y-item.y
  const c = Math.cos(item.rotation)
  const s = Math.sin(item.rotation)
  return Math.abs(dx*c+dy*s)<55 && Math.abs(dy*c-dx*s)<49+item.creep
}

export function blocked(state,x,y,riding=state.riding) {
  if (!inside(x,y)) return true
  if (riding && footpath(x,y)) return true
  if (!overBridge(x,y) && lineDistance(x,y,river)<112) return true
  for (const [a,b,r] of obstacles) {
    if ((x-a)**2+(y-b)**2<(r+(riding?14:3))**2) return true
  }
  for (const item of state.tasks) {
    if (item.kind===1) {
      if (riding && Math.hypot(x-item.x,y-item.y)<89) return true
    } else if (!item.done && touchesTear(item,x,y)) {
      return true
    }
  }
  return false
}

export function nearest(state,local=false) {
  let best
  let limit = Infinity
  for (const item of state.tasks) {
    if (item.done) continue
    const d = distance(state,item)
    if (local && d>(item.kind===1?119:147)) continue
    if (d<limit) {
      limit = d
      best = item
    }
  }
  return best
}

export function fresh() {
  const tasks = commissions()
  for (const t of tasks.slice(0,4)) t.done = true
  const flock = []
  for (const [x,y] of [[2350,1448],[2650,1584],[1500,1200],[3290,1850],[2120,2180],[2920,1040]]) {
    for(let i=0;i<6;i++) flock.push({x:x+i*61,y:y-i*34+(i%2)*55,vx:0,vy:0})
  }
  return {
    x:2175,
    y:1625,
    bike:null,
    riding:true,
    facing:1,
    motion:0,
    time:0,
    stride:0,
    tasks, flock, mites:[], trail:[], words:[], combo:0, banner:0, lookAhead:125,
    dustRandom:seeded(217),
    focus:null,
    progress:0,
    pickup:0,
    effects:[],
    target:null,
    paused:false,
    atlas:false,
    victory:0,
    won:false,
    notice:"",
    timeout:0,
    windAge:0,
    windEdge:null
  }
}

export const limit = 36
export const growthRate = .6
export function integrity(s) {
  let sewn=0, open=0
  for(const t of s.tasks) {
    if(t.kind===1) continue
    if(t.done) sewn+=110
    else open+=110+2*t.creep
  }
  return Math.round(100*sewn/(sewn+open))
}

function float(s,t,value,offset=0) {
  s.words.push({x:t.x,y:t.y-112-offset,value,life:1.45})
}

function closest(p,list) {
  let best
  for(const t of list) if(!best || distance(t,p)<distance(best,p)) best=t
  return best
}

export function living(s,dt) {
  const open=[], sewn=[]
  for(const t of s.tasks) {
    if(t.kind===1) continue
    t.shake=Math.max(0,t.shake-dt)
    t.settle=Math.max(0,t.settle-dt)
    if(t.done) { sewn.push(t); continue }
    open.push(t)
    if(t!==s.focus || !s.progress) t.creep=Math.min(limit,t.creep+dt*growthRate)
    if(!s.mites.some(m=>m.home===t)) {
      const side=open.length%2?1:-1
      s.mites.push({home:t,x:t.x-side*Math.sin(t.rotation)*55,y:t.y+side*Math.cos(t.rotation)*55,flee:0})
    }
  }
  s.banner=Math.max(0,s.banner-dt)
  const pan=s.focus?.kind===0 && !s.focus.done ? 125 : 0
  s.lookAhead+=(pan-s.lookAhead)*Math.min(1,dt*5)
  for(const list of [s.words,s.trail]) {
    for(const p of list) p.life-=dt
    while(list.length && list[0].life<=0) list.shift()
  }
  if(s.riding && s.motion && (!s.trail.length || distance(s,s.trail.at(-1))>18))
    s.trail.push({x:s.x,y:s.y,life:.8})
  for(const a of s.flock) {
    const danger=closest(a,[s,...open])
    const d=distance(a,danger)
    const angle=d<155?Math.atan2(a.y-danger.y,a.x-danger.x):s.time*.5+a.x*.01
    const speed=d<155?155:8
    a.vx+=(speed*Math.cos(angle)-a.vx)*dt*6
    a.vy+=(speed*Math.sin(angle)-a.vy)*dt*6
    const x=a.x+a.vx*dt,y=a.y+a.vy*dt
    if(inside(x,y) && lineDistance(x,y,river)>105) Object.assign(a,{x,y})
    if(d<155 && s.dustRandom()<dt*10)
      s.effects.push({x:a.x,y:a.y,vx:-a.vx*.25,vy:-22,dust:true,life:.38})
  }
  s.mites=s.mites.filter(m=>!m.home.done)
  for(const m of s.mites) {
    if(s.riding && distance(s,m)<100) {
      m.flee=.65
      m.angle=Math.atan2(m.y-s.y,m.x-s.x)
    }
    const target=closest(m,sewn)
    if(!target) continue
    if(m.flee>0) {
      m.flee-=dt
      m.x+=Math.cos(m.angle)*dt*235
      m.y+=Math.sin(m.angle)*dt*235
    } else if(distance(m,target)<28) {
      target.shake=.55
      if(s.combo) float(s,target,"NIBBLED!")
      s.combo=0
      m.x=m.home.x
      m.y=m.home.y+55
    } else {
      const a=Math.atan2(target.y-m.y,target.x-m.x)
      m.x+=Math.cos(a)*dt*22
      m.y+=Math.sin(a)*dt*22
    }
  }
}

// A gust catches one exposed edge. Finished stitches hold permanently.
export function advanceWind(state,dt) {
  if (!state.windEdge || state.windEdge.done) {
    const open = state.tasks.filter(t=>!t.done && t.kind!==1)
    const candidates = open.filter(t=>t!==state.focus)
    candidates.sort((a,b)=>distance(a,state)-distance(b,state))
    state.windEdge = candidates[0] || open[0]
    state.windAge = 0
  }
  if (state.windEdge) {
    state.windAge = Math.min(30,state.windAge+dt)
  }
}

export function toggleRide(state) {
  if (state.riding) {
    state.bike = {
      x:state.x,
      y:state.y,
      facing:state.facing
    }
    state.riding = false
    return true
  }
  if (!state.bike || distance(state,state.bike)>130) return false
  state.x = state.bike.x
  state.y = state.bike.y
  state.bike = null
  state.riding = true
  return true
}

export function recall(state) {
  if (state.riding) return
  for (let radius=60;radius<=240;radius+=30) {
    for (let i=0;i<12;i++) {
      const x = state.x+Math.cos(i*Math.PI/6)*radius
      const y = state.y+Math.sin(i*Math.PI/6)*radius
      if (!blocked(state,x,y,true)) {
        state.bike = {x,y,facing:state.facing}
        return true
      }
    }
  }
  return false
}

export function move(state,dx,dy,dt) {
  const length = Math.hypot(dx,dy)
  state.motion = 0
  if (!length) return
  if (dx) state.facing = Math.sign(dx)
  const speed = state.riding ? (onRoad(state.x,state.y)?390:245) : 164
  const step = dt*speed/length
  const x = state.x+dx*step
  const y = state.y+dy*step
  if (x!==state.x && !blocked(state,x,state.y)) {
    state.x = x
    state.motion = 1
  }
  if (y!==state.y && !blocked(state,state.x,y)) {
    state.y = y
    state.motion = 1
  }
  state.stride += state.motion*step*length/22
}

export function work(state,held,dt) {
  const item = nearest(state,true)
  if (state.focus!==item) {
    state.progress = 0
    state.focus = item
  }
  if (!item) return
  if (item.kind===1) {
    if (state.riding || distance(state,item)>56) return
    state.pickup = 1.6
  } else {
    if (!held) {
      state.progress = 0
      return
    }
    state.progress += dt/(.85+item.creep/60)
    if (state.progress<1) return
  }
  item.done = true
  if(item.kind!==1) {
    state.combo++
    item.settle=.45
    float(state,item,"+"+Math.round(110+2*item.creep)+"m SEWN")
    float(state,item,"COMBO x"+state.combo,36)
    if(item.kind===2 || !state.tasks.some(t=>t.kind===0 && !t.done)) {
      state.banner=2
      float(state,item,"PATCH RESTORED",72)
    }
  }
  state.progress = 0
  if (state.tasks.every(t=>t.done)) {
    state.won = true
    state.victory = 6
  }
  return item
}
