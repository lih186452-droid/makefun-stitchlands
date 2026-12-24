let context
let bus
let nextBird = 3
let lastTime = 0

export function awaken() {
  if (typeof window==="undefined" || !window.AudioContext) return
  if (!context) {
    context = new window.AudioContext()
    bus = context.createGain()
    bus.gain.value = .32
    bus.connect(context.destination)
  }
  if (context.state==="suspended") context.resume()
}

function chirp(from,to,duration,volume,offset=0,type="sine") {
  if (!context) return
  const source = context.createOscillator()
  const envelope = context.createGain()
  const start = context.currentTime+offset
  const finish = start+duration
  source.type = type
  source.frequency.setValueAtTime(from,start)
  source.frequency.exponentialRampToValueAtTime(to,finish)
  envelope.gain.setValueAtTime(.0001,start)
  envelope.gain.exponentialRampToValueAtTime(volume,start+.006)
  envelope.gain.exponentialRampToValueAtTime(.0001,finish)
  source.connect(envelope)
  envelope.connect(bus)
  source.onended = ()=>{
    source.disconnect()
    envelope.disconnect()
  }
  source.start(start)
  source.stop(finish+.01)
}

export function stitchPop() {
  chirp(360,68,.16,.85,0,"triangle")
  chirp(930,220,.075,.24,.02)
}

export function buttonChime() {
  // Inharmonic resonances of the button hitting the needle.
  chirp(1240,1236,.47,.36)
  chirp(3180,3170,.19,.12)
  chirp(4890,4870,.08,.06)
}

export function birds(time) {
  if (!context) return
  if (time<lastTime) nextBird = time+3
  lastTime = time
  if (time<nextBird) return
  const pitch = 1950+Math.random()*700
  chirp(pitch,pitch*1.55,.14,.076)
  chirp(pitch*1.3,pitch*.84,.18,.055,.16)
  nextBird = time+5+Math.random()*8
}
