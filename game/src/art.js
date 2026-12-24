import {seeded} from "./world.js"

export const ink = "#302638"
export const dark = "#19293e"
export const cream = "#fff0c5"
export const paper = "#f6d998"
export const snow = "#fff9df"
export const gold = "#ffbd36"
export const brass = "#bb6c27"
export const red = "#eb2b29"
export const wine = "#891f31"
export const coral = "#ff7452"
export const teal = "#25615b"
export const mint = "#90bb86"
export const sky = "#8fcbd0"
export const blue = "#37638a"
export const wood = "#a15131"
export const oak = "#da8745"
export const shade = "rgba(52,30,49,.26)"

export const fields = [
  "#dfa545",
  "#90ad77",
  "#cd734e",
  "#eed297",
  "#7fabb5",
  "#b6bf74",
  "#edb95c",
  "#70a18a"
]

export function sheet(w,h) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  return canvas.getContext("2d")
}

export function setup(c) {
  c.lineCap = "round"
  c.lineJoin = "round"
  c.textBaseline = "middle"
}

export function at(c,x,y,rotation=0,sx=1,sy=sx) {
  c.save()
  c.translate(x,y)
  if (rotation) c.rotate(rotation)
  if (sx!==1 || sy!==1) c.scale(sx,sy)
}

export function end(c) {
  c.restore()
}

function paint(c,fill,color,size) {
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (color && size) {
    c.lineWidth = size
    c.strokeStyle = color
    c.stroke()
  }
}

export function trace(c,points,closed=false) {
  c.beginPath()
  c.moveTo(points[0],points[1])
  for (let i=2;i<points.length;i+=2) {
    c.lineTo(points[i],points[i+1])
  }
  if (closed) c.closePath()
}

export function poly(c,points,fill,color=ink,size=3) {
  trace(c,points,true)
  paint(c,fill,color,size)
}

export function line(c,points,color=ink,size=3) {
  trace(c,points)
  paint(c,null,color,size)
}

export function dash(c,points,color=snow,size=2,length=8,gap=6) {
  c.setLineDash([length,gap])
  line(c,points,color,size)
  c.setLineDash([])
}

export function oval(c,x,y,w,h,fill,color=ink,size=3,rotation=0) {
  c.beginPath()
  c.ellipse(x,y,w,h,rotation,0,Math.PI*2)
  paint(c,fill,color,size)
}

export function dot(c,x,y,r,fill,color=ink,size=3) {
  oval(c,x,y,r,r,fill,color,size)
}

export function box(c,x,y,w,h,fill,color=ink,size=3,r=0) {
  c.beginPath()
  c.roundRect(x,y,w,h,r)
  paint(c,fill,color,size)
}

export function arc(c,x,y,r,start,stop,color=ink,size=3) {
  c.beginPath()
  c.arc(x,y,r,start,stop)
  paint(c,null,color,size)
}

export function curve(c,points,color=ink,size=3) {
  c.beginPath()
  c.moveTo(points[0],points[1])
  c.bezierCurveTo(...points.slice(2))
  paint(c,null,color,size)
}

export function shadow(c,x,y,w,h) {
  oval(c,x-w*.24,y+4,w,h,shade,null,0,-.12)
}

// The second pen stroke follows the same corners on every frame.
export function rough(c,points,fill,size=3,color=ink) {
  const copy = points.map((v,i)=>v+Math.sin(v*7+i*13)*1.65)
  poly(c,points,fill,color,size)
  poly(c,copy,null,color,1)
}

export function text(c,value,x,y,size,color=ink,align="center",family="Georgia,serif",edge=null,weight=3) {
  c.font = "bold "+size+"px "+family
  c.textAlign = align
  c.textBaseline = "middle"
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = weight
    c.strokeText(value,x,y)
  }
  c.fillStyle = color
  c.fillText(value,x,y)
}

export function label(c,value,x,y,size,color=ink,align="center") {
  text(c,value,x,y,size,color,align,"Arial,sans-serif")
}

export function weave(c) {
  const tile = sheet(256,256)
  const rng = seeded(108)
  for (let i=0;i<256;i+=4) {
    tile.fillStyle = "rgba(54,22,31,.055)"
    tile.fillRect(i,0,1,256)
    tile.fillStyle = "rgba(255,251,221,.09)"
    tile.fillRect(0,i,256,1)
  }
  for (let i=0;i<7800;i++) {
    tile.fillStyle = i%2?"#fff7cf21":"#2b172c16"
    tile.fillRect(rng()*256,rng()*256,rng()*2+1,1)
  }
  return c.createPattern(tile.canvas,"repeat")
}

export function hatch(c,x,y,w,h,color=shade,spacing=7) {
  for (let i=0;i<w;i+=spacing) {
    line(c,[x+i,y,x+i-h*.45,y+h],color,1.6)
  }
}

export function button(c,x,y,r,face=gold,rot=0) {
  at(c,x,y,rot,r/25)
  dot(c,0,3,25,brass,ink,3)
  dot(c,0,0,25,face,ink,3)
  dot(c,0,0,18,null,brass,2)
  arc(c,0,0,21,3.6,5.1,snow,3)
  arc(c,0,0,16,.2,1.4,cream,1.5)
  for (const i of [-6,6]) {
    for (const j of [-6,6]) {
      dot(c,i,j,3.8,ink,null)
      arc(c,i,j,4.5,.2,2.1,cream,1)
    }
  }
  end(c)
}

export function eye(c,x,y,r=16) {
  dot(c,x-1,y+3,r+1,ink,null)
  dot(c,x,y,r,gold,ink,2.5)
  dot(c,x,y,r*.53,dark,brass,2)
  arc(c,x,y,r*.78,3.5,5.1,snow,3)
  arc(c,x,y,r*.8,.2,1.5,brass,2)
}

export function needle(c,x,y,h,rot=0) {
  at(c,x,y,rot,h/100)
  poly(c,[
    0,0,
    -6,-87,
    -5,-96,
    0,-101,
    5,-97,
    6,-86
  ],sky,ink,2)
  line(c,[-1,-24,-3,-80],snow,2)
  oval(c,0,-90,2.6,6,ink,null)
  end(c)
}

export function thread(c,points,w=10,curved=false) {
  const draw = curved?curve:line
  draw(c,points,ink,w+4)
  draw(c,points,wine,w+1)
  draw(c,points,red,w-1)
  at(c,0,-w*.17)
  draw(c,points,coral,Math.max(1,w*.19))
  if (!curved && w>=12) {
    const [x,y,a,b] = points
    const length = Math.hypot(a-x,b-y)
    at(c,x,y,Math.atan2(b-y,a-x))
    for (let i=9;i<length-5;i+=13) {
      line(c,[i,-w*.15,i-3,w*.17],"#ffb983b0",2)
    }
    end(c)
  }
  end(c)
}

// Lift the free end with a second wave delayed along the fiber.
export function fiber(c,x,y,length,phase,color=cream) {
  const bend = 12*Math.sin(phase)
  const tip = 16*Math.sin(phase-1.7)
  const points = [
    x,y,
    x+length*.26,y-24+bend,
    x+length*.65,y+8-bend,
    x+length,y-15+tip
  ]
  curve(c,points,ink,5.5)
  curve(c,points,color,3)
  line(c,[
    x+length,y-15+tip,
    x+length+7,y-19+tip
  ],color,1.8)
}

export function spark(c,x,y,r,color=snow) {
  poly(c,[
    x,y-r,
    x+r*.25,y-r*.24,
    x+r*.8,y,
    x+r*.23,y+r*.22,
    x,y+r,
    x-r*.25,y+r*.2,
    x-r*.8,y,
    x-r*.2,y-r*.23
  ],color,ink,1.5)
}

export function pennant(c,x,y,s=1) {
  at(c,x,y,0,s)
  shadow(c,0,0,12,5)
  line(c,[0,0,0,-52],ink,5)
  line(c,[0,-1,0,-50],paper,2)
  poly(c,[0,-52,40,-42,0,-28],teal)
  line(c,[6,-47,21,-43],cream,2)
  dot(c,0,-54,4,gold,ink,2)
  end(c)
}

export function card(c,w,h,fill=cream) {
  const shape = [
    0,1,
    w*.35,-2,
    w-4,0,
    w,h*.5,
    w-3,h,
    w*.68,h-1,
    3,h+1,
    -2,h*.4
  ]
  at(c,-3,6)
  poly(c,shape,shade,null)
  end(c)
  rough(c,shape,fill,3)
  c.setLineDash([6,4])
  box(c,7,7,w-15,h-14,null,wood,1.5,3)
  c.setLineDash([])
}

export function banner(c,x,y,value,size=23,rotation=-.04) {
  at(c,x,y,rotation)
  c.font = "bold "+size+"px Georgia,serif"
  const w = c.measureText(value).width/2+17
  for (const k of [-1,1]) {
    at(c,0,0,0,k,1)
    poly(c,[
      w-17,-9,
      w+24,-10,
      w+15,6,
      w+25,22,
      w-15,20
    ],paper,ink,2.5)
    poly(c,[w-15,20,w,14,w-14,6],wood,ink,2)
    end(c)
  }
  rough(c,[
    -w,-17,
    -w*.15,-21,
    w,-17,
    w,15,
    0,12,
    -w,16
  ],cream,2.8)
  text(c,value,0,-1,size)
  end(c)
}

export function spool(c,x,y,w,h,color=red,rotation=0) {
  at(c,x,y,rotation)
  oval(c,0,h*.43,w*.58,h*.13,oak)
  box(c,-w*.46,-h*.4,w*.92,h*.8,color,ink,3,5)
  for (let i=-.33;i<.4;i+=.073) {
    curve(c,[
      -w*.42,h*i,
      -w*.15,h*i+6,
      w*.22,h*i+3,
      w*.42,h*i-1
    ],i>0?wine:coral,2)
  }
  line(c,[-w*.28,-h*.26,-w*.28,h*.15],cream,2)
  oval(c,0,-h*.4,w*.57,h*.14,oak)
  oval(c,0,-h*.45,w*.57,h*.13,paper)
  oval(c,0,-h*.46,w*.18,h*.06,ink,null)
  end(c)
}
