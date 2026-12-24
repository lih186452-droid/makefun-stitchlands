import {
  width,
  height,
  coast,
  places,
  loop,
  roads,
  paths,
  river,
  bridges,
  houses,
  obstacles,
  inside,
  seeded,
  lineDistance,
  onRoad,
  counts,
  nearest,
  integrity, limit, growthRate, distance,
  names,
  totals
} from "./world.js"
import {
  ink,
  dark,
  cream,
  paper,
  snow,
  gold,
  brass,
  red,
  wine,
  coral,
  teal,
  mint,
  sky,
  blue,
  wood,
  oak,
  shade,
  fields,
  sheet,
  at,
  end,
  trace,
  poly,
  line,
  dash,
  oval,
  dot,
  box,
  arc,
  curve,
  shadow,
  setup,
  rough,
  text,
  label,
  weave,
  hatch,
  button,
  eye,
  needle,
  thread,
  fiber,
  spark,
  pennant,
  card,
  banner,
  spool
} from "./art.js"

const cloth = coast.flat()
const sea = "#1c3044"
const grass = "#4e7754"
const clay = "#b55439"
const stone = "#b38970"
const silver = "#acc2be"
const water = "#438ab3"

function backdrop(c) {
  box(c,0,0,width,height,sea,null)
  for (let y=0;y<height;y+=36) {
    dash(c,[0,y,width,y],"#293f53",2,18,10)
  }
  for (let x=0;x<width;x+=45) {
    line(c,[x,0,x,height],"#15283c",1)
  }
  at(c,-14,27)
  poly(c,cloth,dark,"#101d30",47)
  end(c)
  poly(c,cloth,paper,ink,42)
  line(c,[...cloth,...coast[0]],oak,33)
  dash(c,[...cloth,...coast[0]],cream,28,5,6)
  poly(c,cloth,paper,ink,8)
}

function fabricPrint(c,type,rng) {
  for (let j=-240;j<=240;j+=34) {
    for (let i=-300;i<=300;i+=40) {
      const x = i+(j%68===-2?0:17)
      const y = j+rng()*4
      switch (type) {
        case 0:
          line(c,[x,y,x+6,y-9,x+10,y],"#fff2a654",2)
          break
        case 1:
          dot(c,x,y,3,"#fbefba66",null)
          break
        case 2:
          line(c,[x,y,x+10,y+9],"#65374c44",2)
          line(c,[x,y+10,x+10,y],"#65374c44",2)
          break
        case 3:
          line(c,[x,y,x+19,y-18],"#fff7c95e",3)
          break
        case 4:
          line(c,[i,j,i+40,j],"#fff3c93b",6)
          line(c,[i,j,i,j+34],"#fff3c93b",5)
          break
        default:
          line(c,[x-3,y-5,x,y,x+4,y-8],"#34363833",2)
      }
    }
  }
}

function patchwork(c,rng) {
  const grid = []
  for (let j=0;j<=10;j++) {
    const row = []
    for (let i=0;i<=12;i++) {
      row.push([
        i*430-150+rng()*157,
        j*350-100+rng()*120
      ])
    }
    grid.push(row)
  }
  const edges = []
  for (let j=0;j<10;j++) {
    for (let i=0;i<12;i++) {
      const a = grid[j][i]
      const b = grid[j][i+1]
      const d = grid[j+1][i]
      const e = grid[j+1][i+1]
      const points = [...a,...b,...e,...d]
      const index = (i*3+j*5+Math.floor(rng()*3))%8
      rough(c,points,fields[index],4)
      at(c,0,0)
      trace(c,points,true)
      c.clip()
      c.translate((a[0]+e[0])/2,(a[1]+e[1])/2)
      fabricPrint(c,index,rng)
      end(c)
      edges.push([...d,...a,...b])
    }
  }
  for (const edge of edges) {
    line(c,edge,"#51373e85",9)
    line(c,edge,ink,2)
    dash(c,edge,cream,3,10,7)
  }
  poly(c,cloth,null,ink,8)
  dash(c,[...cloth,...coast[0]],paper,12,9,8)
}

function terraces(c) {
  at(c,1550,1250,-.17)
  for (let j=0;j<5;j++) {
    const y = j*54
    const path = [-270,y,-75,y-88,70,y-50,360,y-85]
    curve(c,path,wood,49)
    curve(c,path,gold,43)
    for (let i=0;i<39;i++) {
      const x = -255+i*16
      const h = y-85*(1-Math.exp(-i/14))
      line(c,[x,h+8,x+6,h-14],brass,2)
      line(c,[x+6,h-8,x+10,h-15],cream,3)
    }
  }
  end(c)
}

function lanes(c,rng) {
  for (const route of paths) {
    line(c,route.flat(),wood,31)
    line(c,route.flat(),paper,26)
  }
  for (const [size,color] of [
    [118,"#653a36"],
    [112,oak],
    [102,"#f1c27c"],
    [88,"#f8d798"]
  ]) {
    for (const route of roads) line(c,route.flat(),color,size)
  }
  for (const route of roads) {
    for (let j=1;j<route.length;j++) {
      const [x,y] = route[j-1]
      const [a,b] = route[j]
      const len = Math.hypot(a-x,b-y)
      at(c,x,y,Math.atan2(b-y,a-x))
      for (const k of [-1,1]) {
        dash(c,[0,k*48,len,k*48],cream,3,10,8)
      }
      for (let i=0;i<len;i+=9) {
        const h = rng()*77-38
        oval(c,i,h,2+rng()*5,2,rng()<.5?cream:"#d49158",null)
      }
      end(c)
    }
  }
}

function ribbon(c) {
  const points = river.flat()
  line(c,points,ink,236)
  line(c,points,cream,226)
  line(c,points,blue,213)
  line(c,points,water,183)
  for (let i=-2;i<=2;i++) {
    at(c,i*37,0)
    line(c,points,i%2?sky:"#63b5ce",i===0?29:12)
    dash(c,points,snow,3,23,19)
    end(c)
  }
  for (const [x,y] of bridges) {
    at(c,x,y)
    box(c,-180,-60,360,126,wood,ink,5)
    for (let i=-177;i<177;i+=22) {
      box(c,i,-56+Math.sin(i)*3,21,111,i%3?oak:paper,ink,2,3)
      line(c,[i+5,-34,i+6,31],wood,2)
      for (const s of [-1,1]) dot(c,i+11,s*44,3,ink,null)
    }
    for (const s of [-1,1]) {
      line(c,[-178,50*s,177,50*s],ink,9)
      dash(c,[-178,50*s,177,50*s],cream,6,9,4)
      for (let i=-175;i<=175;i+=70) {
        box(c,i-6,s*50-21,13,27,wood)
        oval(c,i,s*50-21,7,5,paper,ink,2)
      }
    }
    end(c)
  }
}

function ridge(c) {
  at(c,3002,2050,-.035)
  rough(c,[
    -166,18,
    -137,-25,
    -84,-42,
    -31,-24,
    34,-39,
    112,-37,
    160,8,
    82,39,
    -90,44
  ],teal)
  for (const [x,y,s] of [
    [-95,6,.39],
    [0,-2,.57],
    [98,11,.42]
  ]) {
    at(c,x,y)
    peak(c,s)
    end(c)
  }
  for (let i=0;i<8;i++) {
    at(c,-125+i*37,44+Math.sin(i)*8,0,.31+i%3*.08)
    tree(c,true)
    end(c)
  }
  end(c)
}

function falls(c) {
  at(c,3530,2230)
  for (const side of [-1,1]) {
    at(c,0,0,0,side,1)
    for (let j=4;j>=0;j--) {
      at(c,105+j*78,8-j*21)
      rough(c,[
        0,-142,
        85,-136,
        100,8,
        71,37,
        14,38,
        -8,22
      ],j%2?stone:wood)
      hatch(c,25,-104,60,117)
      line(c,[10,-65,78,-59],ink,3)
      dash(c,[10,-58,75,-51],cream,2)
      rough(c,[
        -9,-137,
        16,-183,
        76,-188,
        97,-165,
        88,-121,
        34,-112,
        0,-120
      ],mint)
      dash(c,[1,-130,34,-121,82,-130],cream,3)
      end(c)
    }
    end(c)
  }
  rough(c,[
    -105,-166,
    -56,-184,
    93,-181,
    119,-150,
    104,24,
    -118,36,
    -105,-51
  ],blue,5)
  for (let i=-4;i<=4;i++) {
    const x = i*22
    curve(c,[x,-161,x+27,-128,x-14,-14,x,33],i%2?sky:water,18)
    curve(c,[x,-161,x+27,-124,x-13,3,x,29],snow,2)
  }
  for (let i=-5;i<=5;i++) {
    dot(c,i*23,30+12*Math.cos(i*5),19+5*Math.sin(i),snow,blue,2)
    arc(c,i*23,32,10,0,2,sky,3)
  }
  end(c)
}

function tree(c,pine=false) {
  shadow(c,0,0,44,12)
  rough(c,[-9,1,-6,-74,10,-67,8,0],wood)
  line(c,[-2,-7,2,-63],oak,3)
  if (pine) {
    for (let i=0;i<3;i++) {
      const w = 46-i*7
      const y = -26-i*31
      rough(c,[
        -w,y,
        -w*.6,y-23,
        -5,y-74,
        w,y-2,
        11,y-8,
        0,y+2,
        -19,y-5
      ],i===2?grass:teal)
      line(c,[-w+9,y-7,-6,y-60],mint,4)
      hatch(c,0,y-24,w*.57,17)
    }
  } else {
    for (const [x,y,r] of [
      [-27,-61,30],
      [21,-66,33],
      [-4,-93,34],
      [0,-64,29]
    ]) {
      dot(c,x,y,r,grass)
      arc(c,x,y,r-7,3.4,4.8,mint,6)
      hatch(c,x+3,y+4,17,11)
    }
    for (const [x,y] of [[-31,-66],[12,-98],[29,-55]]) {
      dot(c,x,y,6,coral,ink,1.8)
    }
  }
}

function fence(c) {
  for (const y of [-10,-27]) {
    box(c,-54,y,108,8,oak,ink,2)
  }
  for (const x of [-48,0,48]) {
    poly(c,[x-6,0,x-7,-35,x,-43,x+6,-35,x+7,0],paper,ink,2)
    dot(c,x,-23,2,wood,null)
  }
}

function sheep(c) {
  shadow(c,0,1,30,7)
  for (const x of [-17,-9,11,17]) {
    line(c,[x,-12,x,0],ink,6)
  }
  for (let i=0;i<7;i++) {
    const a = i*.9
    dot(c,16*Math.cos(a),-22+10*Math.sin(a),13,cream,ink,2)
  }
  oval(c,-1,-23,23,15,cream,null)
  oval(c,22,-20,12,15,ink)
  oval(c,14,-29,8,4,ink)
  dot(c,26,-23,2,snow,null)
  arc(c,-10,-25,6,3,6,oak,2)
}

function hay(c) {
  shadow(c,0,0,37,9)
  box(c,-29,-40,55,39,gold,ink,3,10)
  hatch(c,-10,-35,34,31,brass,5)
  for (const x of [-9,13]) line(c,[x,-39,x,-4],wood,4)
  oval(c,-23,-21,15,20,paper)
  oval(c,-23,-21,9,13,null,brass,2)
  oval(c,-23,-21,4,7,null,brass,2)
}

function cushion(c) {
  shadow(c,0,0,33,8)
  oval(c,0,-19,31,20,wine)
  oval(c,0,-24,28,15,clay,ink,2)
  for (const i of [-1,0,1]) {
    line(c,[i*9,-32,i*22,-61+i*7],ink,3)
    dot(c,i*22,-61+i*7,5,i?gold:sky,ink,2)
  }
  dash(c,[-27,-18,-4,-13,26,-17],cream,2,4,4)
}

function post(c,sign) {
  shadow(c,0,0,21,6)
  if (!sign) {
    box(c,-13,-39,26,40,cream,ink,3,8)
    line(c,[-12,-24,12,-24],clay,5)
    dot(c,0,-12,3,ink,null)
    return
  }
  box(c,-6,-74,12,75,oak)
  for (const s of [-1,1]) {
    at(c,0,-51+s*11,0,s,1)
    poly(c,[-23,-10,23,-10,35,0,23,10,-23,10],paper)
    line(c,[-14,0,15,0],wood,3)
    end(c)
  }
}

function flowers(c,x,y,color) {
  for (let j=-1;j<=1;j++) {
    const a = x+j*9
    const b = y+Math.sin(x*j)*7
    line(c,[a,b,a+2,b-11],grass,2)
    dot(c,a+2,b-11,4,color,wood,1)
    dot(c,a+2,b-11,1.6,gold,null)
  }
}

function windowPane(c,x,y) {
  box(c,x-11,y-14,22,28,blue,ink,3,4)
  line(c,[x-10,y,x+10,y],cream,2)
  line(c,[x,y-12,x,y+13],cream,2)
  box(c,x-14,y+13,28,5,oak,ink,2)
}

function cottage(c,index) {
  shadow(c,0,0,80,17)
  rough(c,[-54,-82,54,-80,58,-4,-51,0],cream,4)
  poly(c,[33,-66,56,-82,58,-4,35,-3],oak)
  hatch(c,40,-63,17,54)
  rough(c,[12,-96,19,-135,42,-132,37,-88],wood)
  box(c,15,-140,32,10,oak)
  const roof = [clay,wine,"#b56444"][index]
  rough(c,[
    -71,-70,
    -29,-129,
    34,-123,
    70,-62,
    -18,-59
  ],roof,4)
  for (let i=0;i<4;i++) {
    const w = 34+i*8
    const y = -115+i*14
    dash(c,[-w,y,0,y+3,w,y+2],coral,3,12,4)
  }
  line(c,[-69,-69,-19,-61,68,-64],ink,5)
  box(c,-13,-45,28,43,wood,ink,3,7)
  dot(c,7,-21,3,gold,ink,1)
  windowPane(c,-34,-32)
  line(c,[-50,-6,32,-8],wood,3)
  flowers(c,31,0,snow)
}

function awning(c,color) {
  shadow(c,0,0,64,14)
  box(c,-50,-37,100,37,oak,ink,3,4)
  for (const x of [-48,48]) {
    line(c,[x,-6,x,-81],ink,8)
    line(c,[x,-6,x,-81],wood,4)
  }
  for (let i=0;i<8;i++) {
    dot(c,-37+i*10,-41,7,i%2?gold:coral,ink,2)
  }
  for (let i=-3;i<=3;i++) {
    const x = i*17
    const f = i%2?cream:color
    poly(c,[x-9,-88,x+9,-88,x+10,-65,x-10,-65],f,ink,2)
    oval(c,x,-64,9,8,f,ink,2)
  }
  line(c,[-61,-89,60,-89],ink,4)
  hatch(c,-39,-30,84,24)
}

function laundry(c) {
  curve(c,[0,0,50,50,155,29,212,-9],ink,3)
  for (let i=0;i<6;i++) {
    const x = 23+i*31
    const y = 26*Math.sin(x/65)-i
    at(c,x,y,.3-i*.1)
    poly(c,[
      -11,0,-5,2,4,2,11,0,
      15,11,9,12,10,25,-9,25,
      -9,12,-15,11
    ],[cream,sky,coral][i%3],ink,2)
    line(c,[-6,21,6,21],wood,1.5)
    end(c)
  }
}

function mill(c) {
  shadow(c,0,0,121,28)
  rough(c,[
    -78,-4,
    -49,-174,
    43,-176,
    76,-9,
    46,6,
    -44,6
  ],cream,5)
  poly(c,[16,-163,45,-169,75,-8,35,3],oak)
  hatch(c,44,-73,26,57)
  for (let y=-130;y<-10;y+=22) {
    line(c,[-49,y,-35,y+1],stone,3)
    line(c,[17,y+6,32,y+6],stone,3)
  }
  box(c,-25,-62,42,64,wood,ink,4,15)
  line(c,[-16,-47,-16,-4],oak,4)
  dot(c,7,-24,4,gold)
  windowPane(c,39,-52)
  oval(c,0,-171,71,19,wine)
  rough(c,[-68,-172,-20,-231,2,-256,64,-171],clay,4)
  line(c,[-50,-176,-3,-237],coral,5)
  spool(c,0,-246,38,43,red)
  line(c,[0,-268,0,-311],ink,5)
  poly(c,[0,-310,54,-297,0,-282],teal)
  hay(c)
}

function sails(c,time) {
  at(c,1940,1200,time*.25-.43)
  for (let i=0;i<4;i++) {
    c.rotate(Math.PI/2)
    rough(c,[
      -9,-31,
      -20,-141,
      18,-151,
      26,-133,
      14,-35
    ],snow,4)
    for (let y=-128;y<-42;y+=22) {
      line(c,[-12,y,16,y-3],oak,4)
    }
    dash(c,[12,-44,20,-131],red,2)
    line(c,[0,0,-7,-148],ink,7)
    line(c,[0,0,-7,-147],oak,3)
  }
  button(c,0,0,25,gold)
  end(c)
}

function wheel(c,time) {
  at(c,2980,1235,time*.29)
  for (let i=0;i<16;i++) {
    c.rotate(Math.PI/8)
    box(c,-11,-105,22,28,oak,ink,3,3)
    line(c,[-6,-99,5,-99],paper,2)
  }
  button(c,0,0,84,gold)
  end(c)
  at(c,2980,1235)
  for (const k of [-1,1]) {
    line(c,[0,0,k*65,91],ink,16)
    line(c,[0,0,k*65,91],wood,9)
  }
  dot(c,0,0,13,oak)
  dot(c,0,0,6,ink)
  end(c)
}

function archway(c) {
  for (const k of [-1,1]) {
    at(c,k*75,0,0,k,1)
    shadow(c,0,0,43,10)
    for (let j=0;j<4;j++) {
      const y = -j*28
      box(c,-23,y-27,46,28,j%2?stone:paper,ink,3,4)
      hatch(c,8,y-22,14,18)
    }
    box(c,-29,-119,58,16,cream)
    for (let j=0;j<(k===1?1:3);j++) {
      at(c,-75,-108,-.33*j)
      rough(c,[49,-5,98,-6,95,-37,44,-22],paper)
      line(c,[58,-9,86,-17],stone,4)
      end(c)
    }
    line(c,[-15,-112,-9,-71,-18,-82],teal,4)
    end(c)
  }
}

function peak(c,s) {
  at(c,0,0,0,s)
  shadow(c,0,0,132,26)
  rough(c,[
    -108,-27,
    -73,-212,
    -58,-235,
    57,-234,
    76,-212,
    112,-27
  ],silver,5)
  poly(c,[38,-225,74,-208,108,-32,51,-30],blue)
  for (let j=0;j<6;j++) {
    const y = -191+j*25
    for (let i=-3;i<=3;i++) {
      const x = (i+(j%2)*.4)*(18+j*1.6)
      oval(c,x,y-5+Math.cos(i)*6,6,9,blue,ink,2)
      arc(c,x,y+Math.cos(i)*6,6,0,2,snow,2)
    }
  }
  oval(c,0,-224,70,24,snow,ink,4)
  oval(c,0,-222,52,15,silver)
  oval(c,0,-23,115,27,sky,ink,4)
  oval(c,0,-34,113,24,silver)
  dash(c,[-90,-26,-24,-17,40,-17,98,-28],cream,4)
  end(c)
}

function tower(c) {
  shadow(c,0,0,94,23)
  at(c,0,0,.13)
  rough(c,[-58,0,-26,-201,30,-201,63,0],cream,5)
  for (const y of [-48,-120,-182]) {
    const w = 56+y*.14
    poly(c,[-w,y,w,y-14,w-4,y-44,-w+5,y-30],clay)
  }
  windowPane(c,-10,-80)
  needle(c,0,-111,243)
  thread(c,[-119,-244,-81,-345,-17,-283,0,-330],7,true)
  thread(c,[0,-330,42,-370,114,-285,106,-238],7,true)
  box(c,-44,-213,88,18,wood)
  end(c)
}

function scatter(c,rng) {
  for (let i=0;i<4900;i++) {
    const x = rng()*width
    const y = rng()*height
    if (!inside(x,y) || onRoad(x,y)) continue
    if (lineDistance(x,y,river)<130) continue
    if (i%5===0) {
      flowers(c,x,y,i%2?snow:coral)
    } else {
      line(c,[x-6,y-7,x,y,x+4,y-11],shade,2)
      line(c,[x+4,y,x+10,y-4],cream,1.4)
    }
  }
  const props = []
  for (let i=0;i<1100;i++) {
    const x = rng()*width
    const y = rng()*height
    if (!inside(x,y)) continue
    if (roads.some(l=>lineDistance(x,y,l)<102)) continue
    if (paths.some(l=>lineDistance(x,y,l)<69)) continue
    if (lineDistance(x,y,river)<160) continue
    if (obstacles.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+85)) continue
    if(i%11===0) hatch(c,x,y,66,22,shade,9)
    if (x>1790 && x<2870 && y>1050 && y<2090) {
      if(i%4===0 && Math.abs(y-1530+(x-2500)*.606)>240) {
        at(c,x,y,-.13)
        if(i%8===0) fence(c)
        else hay(c)
        end(c)
      }
      continue
    }
    const kind = i%19
    const s = .54+rng()*.55
    props.push([x,y,()=>{
      at(c,x,y,rng()*.14-.07,s)
      if (kind===0) sheep(c)
      else if (kind===1) fence(c)
      else if (kind===2) hay(c)
      else if (kind===3) cushion(c)
      else tree(c,y>1930 || i%4===0)
      end(c)
    }])
  }
  props.sort((a,b)=>a[1]-b[1])
  for (const p of props) p[2]()
  for (const route of roads) {
    for (let i=1;i<route.length;i+=2) {
      const [x,y] = route[i]
      if (lineDistance(x,y,river)<150) continue
      at(c,x+73,y+70)
      post(c,i%3===0)
      end(c)
    }
  }
}

function landscape() {
  const c = sheet(width,height)
  setup(c)
  const rng = seeded(712)
  backdrop(c)
  at(c,0,0)
  trace(c,cloth,true)
  c.clip()
  patchwork(c,rng)
  terraces(c)
  lanes(c,rng)
  ribbon(c)
  scatter(c,rng)
  end(c)
  falls(c)
  ridge(c)
  for (const [x,y,index] of houses) {
    at(c,x,y)
    cottage(c,index)
    end(c)
  }
  const objects = [
    [1940,1360,mill],
    [2295,1320,archway],
    [2470,600,tower],
    [1370,2260,peak,1.3],
    [1190,2320,peak,1],
    [1550,2330,peak,.93],
    [2860,1490,awning,clay],
    [3290,1580,awning,teal],
    [3120,1260,laundry],
    [2790,1180,laundry],
    [2630,1810,cushion],
    [2610,1180,tree,true],
    [2690,1160,tree,true],
    [1760,1390,hay],
    [1800,1370,hay],
    [1870,1440,fence],
    [2850,1750,fence],
    [2790,1790,sheep],
    [3610,2580,tree,true],
    [3710,2640,tree,true],
    [3210,2600,cushion]
  ]
  for (const [x,y,draw,arg] of objects) {
    at(c,x,y)
    draw(c,arg)
    end(c)
  }
  return c.canvas
}

function chicken(c,phase) {
  shadow(c,0,0,15,5)
  for (const x of [-5,5]) line(c,[x,0,x,-9],brass,3)
  poly(c,[-9,-10,-22,-24,-4,-19],teal,ink,2)
  oval(c,0,-14,14,10,cream,ink,2)
  at(c,10,-16,Math.max(0,Math.sin(phase))*1.8)
  dot(c,2,-15,5,clay,ink,2)
  dot(c,2,-8,8,snow,ink,2)
  poly(c,[9,-10,17,-6,9,-4],gold,ink,1.5)
  dot(c,4,-9,2,ink,null)
  end(c)
}

function person(c,t,index) {
  shadow(c,0,0,22,7)
  for (const k of [-1,1]) {
    line(c,[k*7,-21,k*(9+4*Math.sin(t)),0],ink,7)
  }
  poly(c,[-12,-48,12,-48,21,-10,-18,-10],[teal,clay,blue,wood][index%4])
  box(c,-10,-34,21,22,cream,ink,2,4)
  dot(c,0,-59,16,index%2?"#ce8054":"#f4b574")
  dot(c,9,-60,2,ink,null)
  oval(c,0,-71,23,7,gold)
  box(c,-13,-84,26,13,oak,ink,3,6)
}

function market(c,t) {
  for (let i=0;i<9;i++) {
    const a = t*.54+i*4
    const x = 2770+(i%5)*145+Math.sin(a)*46
    const y = 1410+Math.floor(i/5)*155+29*Math.cos(a)
    at(c,x,y,0,Math.cos(a)>0?1:-1,1)
    person(c,t*8+i,i)
    end(c)
  }
  for (let i=0;i<7;i++) {
    const x = 2830+i*98+20*Math.sin(t+i)
    const y = 1570+i%3*65+14*Math.cos(t+i)
    at(c,x,y,0,i%2?1:-1,1)
    chicken(c,t*4+i)
    end(c)
  }
}

function tire(c,x,y,r,t) {
  at(c,x,y,t)
  dot(c,0,0,r,null,ink,12)
  dot(c,0,0,r,null,oak,5)
  for (let i=0;i<10;i++) {
    c.rotate(Math.PI/5)
    line(c,[0,0,0,r-4],ink,2.8)
  }
  button(c,0,0,11,gold)
  end(c)
}

function cycle(c,stride) {
  shadow(c,0,-3,108,18)
  tire(c,-45,-41,30,stride)
  tire(c,60,-48,45,stride)
  for (const path of [
    [-63,-31,1,-36,42,-86,60,-48],
    [-63,-31,-11,-75,1,-36],
    [-11,-75,44,-80],
    [59,-48,36,-110,19,-110]
  ]) {
    line(c,path,ink,13)
    line(c,path,gold,6)
  }
  tire(c,-67,-32,30,stride)
  box(c,-36,-83,48,11,wood,ink,4,5)
  box(c,-106,-73,79,11,oak)
  spool(c,-71,-110,61,79,red,-.13)
  needle(c,79,-74,145,.12)
  thread(c,[-74,-131,-80,-226,33,-151,95,-204],9,true)
  line(c,[39,-94,84,-87],ink,7)
  line(c,[39,-94,84,-87],gold,3)
  eye(c,80,-86,9)
  button(c,1,-37,15,oak)
}

function tailor(c,t,riding,moving,stride) {
  const wave = Math.sin(t*8)*5
  const step = Math.sin(stride)*13
  if (!riding) {
    shadow(c,0,0,39,10)
    for (const k of [-1,1]) {
      const x = k*(12+step)
      line(c,[k*10,-41,x,-7],ink,16)
      box(c,x-9,-14,25,13,wood,ink,3,6)
    }
  }
  at(c,0,riding?-68:-32+Math.abs(step)*.2)
  const tail = moving?161:118
  rough(c,[
    -3,-58,
    -43,-63,
    -85,-77+wave,
    -tail,-69+wave,
    -tail+17,-56+wave,
    -tail-3,-45+wave,
    -86,-53+wave,
    -49,-42,
    -5,-41
  ],wine,4)
  dash(c,[-13,-48,-50,-51,-92,-65+wave,-tail+13,-57+wave],cream,2,7,5)
  if (riding) {
    line(c,[-12,-8,20,3,17+step,29],ink,22)
    line(c,[-12,-8,20,3,17+step,29],blue,13)
    box(c,9+step,21,32,16,wood,ink,4,6)
  }
  rough(c,[-26,-53,12,-53,24,0,-35,5,-30,-24],teal,4)
  line(c,[-22,-40,-27,-4,3,-5],mint,4)
  for (const y of [-32,-16]) dot(c,7,y,4,gold,ink,2)
  dot(c,-7,-79,32,wood,ink,4)
  oval(c,5,-76,29,27,"#ffbd79",ink,4)
  oval(c,32,-72,8,6,"#ffbd79",ink,2)
  dot(c,19,-81,4,ink,null)
  arc(c,19,-68,6,.4,2.3,ink,2)
  dot(c,9,-69,5,coral,null)
  for (const [x,y] of [[-23,-75],[-14,-88],[-1,-96]]) {
    dot(c,x,y,12,wood,ink,2)
  }
  dot(c,-10,-73,8,"#ffc783",ink,2)
  at(c,-5,-98,-.12)
  box(c,-29,-34,56,35,oak,ink,4,11)
  box(c,-30,-14,58,13,teal)
  oval(c,1,0,49,10,gold,ink,4)
  line(c,[-38,-2,-15,-5,23,-4],cream,3)
  needle(c,-15,-13,46,-.6)
  end(c)
  oval(c,-3,-50,31,11,wine,ink,4,-.08)
  line(c,[-24,-54,0,-51],coral,3)
  const hand = riding?[29,-40]:[34,-27]
  if (!riding) needle(c,41,-12,102,.35)
  line(c,[-14,-32,1,-18,...hand],ink,21)
  line(c,[-14,-32,1,-18,...hand],teal,14)
  dot(c,...hand,9,paper,ink,3)
  end(c)
}

function player(c,state) {
  if (state.bike) {
    const b = state.bike
    at(c,b.x,b.y,0,b.facing*.94,.94)
    cycle(c,0)
    end(c)
  }
  const s = state.riding?1.25:1.12
  at(c,state.x,state.y,0,state.facing*s,s)
  if (state.riding) cycle(c,state.stride)
  tailor(c,state.time,state.riding,state.motion,state.stride)
  if (state.pickup>0) {
    line(c,[-15,-73,-37,-169],ink,17)
    line(c,[-15,-73,-37,-169],teal,11)
    dot(c,-37,-169,10,cream)
    button(c,-29,-203,35,gold,.19)
    spark(c,12,-219,14)
    spark(c,-78,-191,10)
  }
  end(c)
}

function rip(c,item,progress,time) {
  at(c,item.x+item.shake*12*Math.sin(time*68),item.y,item.rotation)
  const gap = item.done?0:(42+item.creep)*(1-progress**3*.88)
  if (item.done) {
    box(c,-56,-45,112,90,"#f3c98b",null)
    line(c,[-57,0,-12,4,20,-3,57,0],wood,4)
    for(let i=-40;i<=40;i+=20) for(const k of [-1,1])
      line(c,[i,14*k,i+7,k*(45+item.settle*54)],shade,4)
  } else {
    const h = gap
    poly(c,[
      -56,-h,
      -21,-h-9,
      12,-h+6,
      54,-h,
      56,h,
      17,h+8,
      -32,h-4,
      -56,h
    ],dark,ink,5)
    for (const k of [-1,1]) {
      at(c,0,0,0,k,k)
      const reach=(60+item.creep*2)*(1+.14*Math.sin(time*4+item.x+k))
      const crack=[0,h,11,h+reach*.32,4,h+reach*.54,26,h+reach*.77,23,h+reach]
      line(c,crack,"#503244a0",10)
      line(c,crack,snow,5)
      line(c,[4,h+reach*.54,-14,h+reach*.63,-18,h+reach*.83],snow,2)
      rough(c,[
        -56,h+18,
        -56,h,
        -32,h-8,
        -13,h+5,
        4,h-9,
        27,h+3,
        55,h,
        55,h+18
      ],paper,3)
      for (let i=-49;i<=50;i+=14) {
        line(c,[i,h+2,i-7,h-10+Math.sin(i)*7],cream,3)
      }
      end(c)
    }
  }
  const offset = item.done?44-18*item.settle:gap+23
  for (const k of [-1,1]) {
    for (const side of [-1,1]) eye(c,k*33,side*offset,15)
  }
  if (item.done || progress>0) {
    for (const k of [-1,1]) {
      const p = item.done?1:Math.max(0,Math.min(1,progress*2-(k===1?1:0)))
      if(p && progress && progress<.9) {
        const loop=98*Math.sin(progress*Math.PI/.9)
        thread(c,[-33,k*offset,-33-loop,k*(offset+loop),33+loop,-k*offset,-33+66*p,k*offset*(1-2*p)],14,true)
      } else if(p) thread(c,[-33,k*offset,-33+66*p,k*offset*(1-2*p)],21)
    }
  }
  end(c)
}

// Anchor the ragged flap in tear coordinates. Rotate the free thread
// back towards the prevailing wind so the gust crosses the road.
function frayingEdge(c,state) {
  const edge = state.windEdge
  if (!edge || edge.done) return
  const progress = state.focus===edge ? state.progress : 0
  const growth = Math.min(1,state.windAge/30)
  const slack = (1-progress)*(.35+.65*growth)
  const t = state.time
  const wind = 1+.12*Math.sin(t*2.3)+.07*Math.sin(t*5.1)
  const h = (42+edge.creep)*(1-progress**3*.88)
  at(c,edge.x,edge.y,edge.rotation)
  at(c,0,h)
  const bite = 19*slack
  rough(c,[
    -25,0,
    -16,5,
    -11,2,
    -6,bite,
    1,4,
    7,bite*.8,
    13,1,
    22,-3,
    2,-11
  ],dark,2)
  for (let i=0;i<6;i++) {
    const x = -21+i*8
    const y = 3+Math.sin(i*3)*5
    const phase = t*4.2-i*.88
    const length = (94+36*Math.sin(i*2.5))*wind*slack
    at(c,x,y,-edge.rotation-.38+i*.16)
    fiber(c,0,0,length,phase,[snow,gold,cream,coral,cream,snow][i])
    end(c)
  }
  end(c)
  end(c)
  if (slack<.4) return
  at(c,edge.x+97,edge.y+48,-.15)
  for (let i=0;i<3;i++) {
    const cycle = (t*.72+i*.33)%1
    const x = cycle*90
    const y = i*17+Math.sin(t*3+i)*5
    c.globalAlpha = Math.sin(Math.PI*cycle)*slack
    const path = [x,y,x+22,y+5,x+64,y-14,x+48,y-20]
    curve(c,path,ink,4)
    curve(c,path,snow,2)
  }
  end(c)
}

function danger(c,s) {
  const open=s.tasks.filter(t=>!t.done && t.kind!==1)
  let critical
  for(const t of open) {
    if((t!==s.focus || !s.progress) && t.creep<limit &&
        (!critical || distance(t,s)<distance(critical,s))) critical=t
  }
  const pulse=Math.sin(s.time*4)
  for(let i=0;i<open.length;i++) {
    const first=open[i]
    while(open[i+1] && first.kind===0 && open[i+1].kind===0 &&
      distance(open[i],open[i+1])<115) i++
    const last=open[i]
    at(c,(first.x+last.x)/2,(first.y+last.y)/2,first.rotation)
    c.setLineDash([16,12])
    c.lineDashOffset=-s.time*14
    c.beginPath()
    c.ellipse(0,0,151+distance(first,last)/2,145+pulse*5,0,0,Math.PI*2)
    c.strokeStyle=cream
    c.lineWidth=6
    c.stroke()
    c.strokeStyle=red
    c.lineWidth=3.5
    c.stroke()
    end(c)
  }
  return critical
}

function creatures(c,s) {
  for(const a of s.flock) {
    const running=Math.hypot(a.vx,a.vy)>40
    at(c,a.x,a.y-(running?12*Math.abs(Math.sin(s.time*14+a.x*.02)):0),running?-.14*Math.sign(a.vx):0,a.vx<0?-1:1,1)
    if(running) for(let i=0;i<3;i++) line(c,[-34,-10-i*9,-51-i*6,-10-i*9],ink,2.5)
    sheep(c)
    end(c)
  }
  for(const m of s.mites) {
    at(c,m.x,m.y,.18*Math.sin(s.time*16+m.x),m.flee>0?.8:1)
    const spikes=[]
    for(let i=0;i<24;i++) {
      const r=i%2?15:25+3*Math.sin(i+s.time*12)
      spikes.push(r*Math.cos(i*Math.PI/12),r*Math.sin(i*Math.PI/12))
    }
    poly(c,spikes,"#171420",cream,1.5)
    for(const k of [-1,1]) {
      oval(c,k*6,-3,4,6,snow,null)
      dot(c,k*6-1,-2,2,ink,null)
    }
    end(c)
  }
}

function tasks(c,state) {
  for (const item of state.tasks) {
    if (item.kind===1) {
      if (!item.done) {
        shadow(c,item.x,item.y,24,7)
        const y = item.y-27+5*Math.sin(state.time*3)
        button(c,item.x,y,23,gold,state.time*.34)
        spark(c,item.x+25,y-18,9)
      }
    } else {
      rip(c,item,item===state.focus?state.progress:0,state.time)
    }
  }
  frayingEdge(c,state)
}

function pull(c,state) {
  if (!state.focus || state.focus.kind===1 || state.focus.done) return
  const {x,y} = state.focus
  const dir = state.facing
  const dx = state.riding?119:85
  const dy = state.riding?255:151
  const slack=1-state.progress**4
  needle(c,x+27,y-6,164,-.24)
  thread(c,[
    state.x+dir*dx,state.y-dy,
    state.x+dir*(135+115*slack),state.y-dy-105*slack,
    x+120,y-176-120*slack,
    x-8,y-149
  ],11,true)
  const a = -Math.PI/2
  arc(c,x+88,y+43,23,0,Math.PI*2,ink,11)
  arc(c,x+88,y+43,23,a,a+Math.PI*2*state.progress,gold,6)
  spark(c,x+28,y-5,14)
}

function particles(c,state) {
  for (const p of state.effects) {
    at(c,p.x,p.y)
    c.globalAlpha = Math.min(1,p.life*3)
    if (p.dust) {
      dot(c,0,0,17-22*p.life,paper,cream,2)
    } else {
      spark(c,0,0,5+p.life*8,p.gold?gold:red)
    }
    end(c)
  }
}

function signs(c) {
  banner(c,1930,1418,"Spindle Mill",23)
  banner(c,2980,1370,"Buttonbury",23,.035)
  banner(c,2295,1125,"The King's Road",25)
  banner(c,1370,2375,"Thimble Peaks",25)
  banner(c,3530,2000,"Ribbon Falls",26)
  banner(c,2470,626,"Needle Point",24)
}

export const mini = {
  x:1012,
  y:611,
  w:245,
  h:167,
  scale:.047
}

export function mapPoint(x,y) {
  return {
    x:(x-mini.x-mini.w/2)/mini.scale+2400,
    y:(y-mini.y-mini.h/2)/mini.scale+1600
  }
}

function compass(c,x,y,s) {
  at(c,x,y,0,s)
  dot(c,0,0,19,paper,ink,2)
  for (let i=0;i<4;i++) {
    poly(c,[-6,0,0,-26,6,0],i===0?teal:cream,ink,2)
    poly(c,[0,0,0,-25,6,0],ink,null)
    c.rotate(Math.PI/2)
  }
  dot(c,0,0,4,gold,ink,2)
  label(c,"N",0,-34,14)
  end(c)
}

function marker(c,x,y,s) {
  at(c,x,y,0,s)
  dot(c,0,0,12,teal,snow,5)
  dot(c,0,0,15,null,ink,2)
  poly(c,[-7,6,0,-9,7,6,0,3],cream,ink,1.5)
  end(c)
}

function repairs(c,state,small) {
  const [road] = counts(state)
  const w = small?49:17
  const seams = state.tasks.filter(t=>t.kind===2)
  const bounds = [0,8,16,loop.length-1]
  for (let i=0;i<seams.length;i++) {
    if (!seams[i].done) continue
    const path = loop.slice(bounds[i],bounds[i+1]+1).flat()
    line(c,path,wine,w+7)
    line(c,path,red,w)
    dash(c,path,cream,w*.24,32,21)
  }
  if (road===9) {
    for (const route of roads.slice(1)) {
      line(c,route.flat(),wine,w+8)
      line(c,route.flat(),red,w)
      dash(c,route.flat(),paper,w*.23,25,18)
    }
  }
  for (const item of state.tasks) {
    if (item.kind===0 && item.done) {
      at(c,item.x,item.y,item.rotation)
      line(c,[-56,0,56,0],red,w+10)
      end(c)
    }
  }
}

function minimap(c,state) {
  const {x,y,w,h,scale} = mini
  at(c,x,y)
  card(c,w,h,paper)
  for (const k of [1,2]) {
    const u = k*w/3
    poly(c,[u-13,7,u,7,u,h-8,u-12,h-8],shade,null)
    line(c,[u,9,u,h-9],cream,2)
  }
  at(c,w/2,h/2,0,scale)
  c.translate(-2400,-1600)
  poly(c,cloth,mint,ink,54)
  for (const path of roads) line(c,path.flat(),cream,52)
  line(c,river.flat(),blue,83)
  repairs(c,state,true)
  for (const [a,b] of places) {
    box(c,a-72,b-74,144,145,wood,ink,26)
    poly(c,[a-95,b-56,a,b-163,a+95,b-56],cream,ink,24)
  }
  const road=state.tasks.filter(t=>t.kind===0)
  const markers=state.tasks.filter(t=>t.kind!==0)
  for(const done of [false,true]) {
    const group=road.filter(t=>t.done===done)
    if(group.length) markers.push(group[done?0:group.length-1])
  }
  for (const item of markers) {
    if (item.done) continue
    if (item.kind===1) {
      dot(c,item.x,item.y,85,gold,ink,28)
    } else {
      const r=107+24*Math.sin(state.time*5)
      dot(c,item.x,item.y,r+42,ink,cream,22)
      for(const k of [-1,1]) line(c,[item.x-r,item.y-k*r,item.x+r,item.y+k*r],red,60)
    }
  }
  for(const t of markers) if(t.done && t.kind!==1) {
    dot(c,t.x,t.y,112,"#29754c",snow,22)
    line(c,[t.x-61,t.y,t.x-15,t.y+45,t.x+62,t.y-51],snow,25)
  }
  if (state.target) pennant(c,state.target.x,state.target.y,11)
  marker(c,state.x,state.y,11)
  end(c)
  compass(c,27,36,.7)
  if(state.banner) box(c,0,0,w,h,null,snow,6+4*Math.sin(state.banner*13),7)
  box(c,156,142,79,24,ink,ink,2,4)
  label(c,"M   ATLAS",195,155,13,cream)
  end(c)
}

function measuringTape(c,state) {
  const values = counts(state)
  at(c,837,21,.018)
  const w = 418
  const h = 61
  box(c,-3,5,w,h,shade,null,0,5)
  rough(c,[
    0,0,
    145,-3,
    274,0,
    w,-3,
    w,h,
    146,h-2,
    0,h
  ],"#ffda75",3)
  for (let i=6;i<w;i+=7) {
    line(c,[i,0,i,i%5===1?12:6],ink,1.6)
  }
  for (let i=0;i<3;i++) {
    at(c,i*139+5,34)
    if (i>0) line(c,[-3,-16,-3,19],wood,1.5)
    switch (i) {
      case 0:
        needle(c,10,17,37,.65)
        curve(c,[29,-10,9,-25,36,15,12,7],red,2)
        break
      case 1:
        button(c,20,0,14,cream,.34)
        break
      case 2:
        thread(c,[11,-11,31,11],5)
        thread(c,[31,-11,11,11],5)
        break
    }
    label(c,["NEEDLE","BUTTON","SEAM"][i],66,0,13)
    text(c,values[i]+"/"+totals[i],115,1,22)
    end(c)
  }
  end(c)
}

function titleBacking(c,w) {
  at(c,-4,6)
  poly(c,[
    -3,1,
    194,-5,
    w+3,0,
    w-9,45,
    w+2,91,
    240,85,
    0,90
  ],dark,ink,4)
  end(c)
}

function title(c,cover) {
  const scale = cover?1:.58
  at(c,22,30,-.048,scale)
  const w = 534
  poly(c,[
    17,78,
    w-27,77,
    w-8,130,
    10,135,
    26,108
  ],wine,ink,4)
  dash(c,[42,126,w-21,121],paper,2,8,5)
  text(c,"The world is a torn quilt. Sew it back together.",267,106,22,cream)
  titleBacking(c,w)
  rough(c,[
    0,2,
    184,-4,
    w,2,
    w-11,43,
    w,88,
    247,83,
    5,89
  ],snow,5)
  dash(c,[12,11,240,5,w-13,11],wood,2.5)
  dash(c,[19,79,232,74,w-15,78],wood,2.5)
  at(c,267,46)
  c.font = "bold 67px Georgia,serif"
  const factor = 487/c.measureText("STITCHLANDS").width
  c.scale(factor,1)
  text(c,"STITCHLANDS",1,3,67,oak)
  text(c,"STITCHLANDS",0,0,67,dark,"center","Georgia,serif",dark,1.3)
  end(c)
  eye(c,12,42,8)
  eye(c,w-21,41,8)
  end(c)
}

function activeKind(state,near) {
  if (state.pickup) return 1
  if (near) return near.kind
  if (state.shot==="falls") return 2
  return nearest(state)?.kind??0
}

function commission(c,state,near) {
  const kind = activeKind(state,near)
  const amount = counts(state)[kind]
  const compact = state.shot==="cover"
  at(c,25,compact?665:637,-.023,compact ? .82 : 1)
  card(c,315,145)
  dot(c,154,3,9,wine)
  dot(c,157,0,7,gold,ink,2)
  dot(c,159,-2,2,snow,null)
  label(c,state.won?"ALL COMMISSIONS":"COMMISSION   0"+(kind+1),20,26,13,wood,"left")
  text(c,state.won?"World Mended":names[kind],19,54,26,ink,"left")
  for (let i=0;i<totals[kind];i++) {
    const x = 29+i*27
    if (kind===1) {
      button(c,x,84,10,i<amount?gold:paper)
    } else if (i<amount) {
      line(c,[x-7,77,x+7,91],wine,6)
      line(c,[x+7,77,x-7,91],red,5)
    } else {
      dot(c,x,84,8,null,wood,2)
    }
  }
  label(c,amount+"/"+totals[kind],293,84,18,ink,"right")
  let hint = "Hold SPACE to stitch"
  if (kind===1) hint = state.riding?"E to dismount near buttons":"Walk up to a gold button"
  if (kind===2) hint = "Hold SPACE at coastal eyelets"
  if (state.pickup) hint = "Button safely pocketed!"
  if (state.won) hint = "Free roam   •   M for atlas"
  box(c,15,103,283,30,ink,null,0,4)
  label(c,hint,157,119,17,cream)
  end(c)
}

function prompt(c,state,near,view) {
  if (!near || state.pickup) return
  const x = 640+(near.x-view[0])*view[2]
  const y = 400+(near.y-view[1])*view[2]+105
  const finding = near.kind===1
  const value = finding
    ? (state.riding?"E   DISMOUNT":"WALK TO BUTTON")
    : (state.progress?"STITCHING…":"HOLD  SPACE")
  at(c,x,y)
  box(c,-86,-17,172,35,ink,cream,2,16)
  label(c,value,0,1,16,snow)
  end(c)
}

function strip(c,value,y,w) {
  box(c,640-w/2,y-20,w,40,ink,paper,2,17)
  label(c,value,640,y+1,17,cream)
}

function stamp(c) {
  at(c,650,610,-.113)
  box(c,-249,-63,498,126,cream,ink,5,10)
  box(c,-241,-55,482,110,null,wine,5,6)
  box(c,-233,-47,466,94,null,wine,2,5)
  text(c,"WORLD MENDED",0,-11,47,wine)
  label(c,"3 / 3    •    COMMISSIONS COMPLETE",0,27,17,wine)
  end(c)
}

function atlas(c,state,view) {
  const z = view[2]
  at(c,640,400,0,z)
  c.translate(-view[0],-view[1])
  repairs(c,state,false)
  for (const item of state.tasks) {
    if (item.done) continue
    if (item.kind===1) button(c,item.x,item.y,56)
    else eye(c,item.x,item.y,37)
  }
  for (const [x,y,name] of places) {
    at(c,x,y+112,0,3.2)
    banner(c,0,0,name,21)
    end(c)
  }
  marker(c,state.x,state.y,3.6)
  if (state.target) pennant(c,state.target.x,state.target.y,3)
  end(c)
  compass(c,1155,156,1.7)
  title(c,false)
  measuringTape(c,state)
  if (state.won) stamp(c)
  if (!state.victory) {
    strip(c,"Click to pin a route   •   M to return   •   Gold buttons need a walk",766,596)
  }
}

function pause(c) {
  box(c,0,0,1280,800,"#17243899",null)
  at(c,383,138,-.015)
  card(c,514,524)
  text(c,"Tailor’s break",257,63,41)
  const controls = [
    ["WASD / arrows","Travel"],
    ["Space","Hold to sew a tear"],
    ["E","Dismount or ride"],
    ["Q","Recall your tricycle"],
    ["M","Open the atlas"],
    ["Click","Place a pennant"],
    ["R","Restart the island"],
    ["P / Esc","Resume"]
  ]
  controls.forEach(([key,action],i)=>{
    const y = 125+i*48
    dash(c,[41,y+21,471,y+21],oak,1.5)
    label(c,key,46,y,19,wood,"left")
    text(c,action,212,y,22,ink,"left")
  })
  end(c)
}

function navigation(c,state) {
  if (state.timeout>0) {
    strip(c,state.notice,740,361)
    return
  }
  if (state.target) {
    const dx = state.target.x-state.x
    const dy = state.target.y-state.y
    const angle = Math.atan2(dy,dx)
    at(c,640+Math.cos(angle)*258,400+Math.sin(angle)*237,angle)
    poly(c,[19,0,-10,-12,-4,0,-10,12],teal,cream,3)
    end(c)
  }
  if (!state.shot) {
    const help = state.riding
      ? "WASD   Ride      E   Walk      P   Help"
      : "E   Ride      Q   Recall      P   Help"
    strip(c,help,764,339)
  }
}

function status(c,s,critical) {
  const minutes=480+Math.floor(s.time*4)
  const clock=n=>String(n).padStart(2,"0")
  at(c,569,19)
  box(c,0,0,252,68,ink,cream,3,9)
  label(c,"WORLD INTEGRITY  "+integrity(s)+"%",119,20,17,snow)
  if(critical) poly(c,[228,13,236,13,236,21,241,21,232,30,223,21,228,21],red,null)
  for(let i=0;i<5;i++) {
    label(c,"NESWN"[i],18+i*54,49,14,paper)
    if(i<4) for(let j=1;j<6;j++) line(c,[18+i*54+j*9,47,18+i*54+j*9,51],oak,1)
  }
  const target=critical || s.tasks.find(t=>!t.done && t.kind!==1)
  if(target) {
    const x=18+216*((Math.atan2(target.x-s.x,s.y-target.y)/Math.PI/2+1)%1)
    poly(c,[x-7,32,x+7,32,x,43],red,snow,1)
  }
  end(c)
  box(c,1052,96,198,33,ink,cream,2,7)
  label(c,"DAY "+(1+Math.floor(minutes/1440))+"   •   "+clock(Math.floor(minutes/60)%24)+":"+clock(minutes%60),1151,113,16,paper)
  if(s.banner) strip(c,"REGION SECURED",120,275)
}

function feedback(c,s,t) {
  if(t) {
    const offset=distance(s,t)>320 ? 0 : 216
    at(c,t.x+offset,t.y+(offset?102:146),-.06)
    box(c,-78,-18,156,36,ink,cream,2,6)
    label(c,"CREEP   "+Math.ceil((limit-t.creep)/growthRate)+"s",0,0,19,snow)
    end(c)
  }
  for(const p of s.words) {
    at(c,p.x-267,p.y-55*(1.45-p.life),-.11)
    c.globalAlpha=Math.min(1,p.life*3)
    text(c,p.value,0,0,26,p.value.startsWith("COMBO")?gold:snow,"center","Arial",ink,7)
    end(c)
  }
}

export function createRenderer(canvas,scale) {
  const c = canvas.getContext("2d",{alpha:false})
  setup(c)
  const ground = landscape()
  const texture = weave(c)
  return function draw(state,view,near) {
    const [x,y,z] = view
    c.setTransform(scale,0,0,scale,0,0)
    box(c,0,0,1280,800,sea,null)
    at(c,640,400,0,z)
    c.translate(-x,-y)
    c.drawImage(ground,0,0)
    for(const path of paths) {
      at(c,0,0)
      if(state.tasks.some(t=>!t.done && t.kind!==1 && lineDistance(t.x,t.y,path)<400)) c.globalAlpha=.25
      dash(c,path.flat(),oak,4,6,9)
      end(c)
    }
    sails(c,state.time)
    wheel(c,state.time)
    if (Math.abs(x-3100)<1250 || z<.5) {
      market(c,state.time)
    }
    const critical=z>.4 && danger(c,state)
    tasks(c,state)
    if(z>.4) creatures(c,state)
    if (z>.4) signs(c)
    if (state.target) {
      pennant(c,state.target.x,state.target.y,1.4)
    }
    particles(c,state)
    for(const p of state.trail) {
      at(c,p.x,p.y-27)
      c.globalAlpha=p.life
      curve(c,[-24,0,37,-48,34,38,-24,0],red,5)
      end(c)
    }
    player(c,state)
    pull(c,state)
    if(z>.4) feedback(c,state,critical)
    end(c)
    const overview = state.atlas || state.victory>1.35 && state.victory<4.45
    if (overview) {
      atlas(c,state,view)
    } else if (!state.victory) {
      title(c,state.shot==="cover")
      measuringTape(c,state)
      status(c,state,critical)
      commission(c,state,near)
      minimap(c,state)
      prompt(c,state,near,view)
      navigation(c,state)
    }
    if (state.paused) pause(c)
    box(c,0,0,1280,800,texture,null)
  }
}
