// Every sound is made here, while you listen. Nothing is sampled.
let ac, out, wet, bed, chord = [], muted = false
const HALL = [{ f: 420, q: .5, g: .10, sw: .11, n: [98, 146.8, 220] }, { f: 2600, q: .3, g: .012, sw: .05, n: [196, 293.7] }, { f: 160, q: .8, g: .10, sw: .07, n: [55, 82.4, 123.5, 185] }, { f: 5200, q: .2, g: .010, sw: .03, n: [261.6, 392, 587.3] }]
const env = (g, a, v, d) => { const t = ac.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d) }
export const sound = {
  start() {
    if (ac) { ac.resume(); return } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); out = ac.createGain(); out.gain.value = muted ? 0 : .8; out.connect(ac.destination)
    const L = ac.sampleRate * 3.2, ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / L) ** 3 } wet = ac.createConvolver(); wet.buffer = ir; const w = ac.createGain(); w.gain.value = .5; wet.connect(w).connect(out)
    const nb = ac.createBuffer(1, ac.sampleRate * 5, ac.sampleRate), d = nb.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * .97 + (Math.random() * 2 - 1) * .09; d[i] = b + (Math.random() * 2 - 1) * .12 } const s = ac.createBufferSource(); s.buffer = nb; s.loop = true
    bed = { f: ac.createBiquadFilter(), g: ac.createGain(), lfo: ac.createOscillator(), lg: ac.createGain() }; bed.f.type = 'lowpass'; bed.g.gain.value = 0; s.connect(bed.f).connect(bed.g).connect(out); bed.g.connect(wet); bed.lfo.connect(bed.lg).connect(bed.g.gain); bed.lfo.start(); s.start(); this.hall(this.at ?? 0)
  },
  hall(i) {
    this.at = i; if (!ac) return; const h = HALL[i], t = ac.currentTime; bed.f.frequency.setTargetAtTime(h.f, t, 1.5); bed.f.Q.value = h.q; bed.g.gain.setTargetAtTime(h.g, t, 1.5); bed.lg.gain.setTargetAtTime(h.g * .6, t, 1.5); bed.lfo.frequency.value = h.sw
    chord.forEach(c => { c.g.gain.setTargetAtTime(0, t, 1.2); c.o.stop(t + 7) }); chord = h.n.map((f, k) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * (1 + (Math.random() - .5) * .004); g.gain.value = 0; g.gain.setTargetAtTime(.020 / (1 + k * .4), t + k * .8, 2.5); o.connect(g).connect(wet); o.start(); return { o, g } })
  },
  tone(f, v = .1, d = 1.6, type = 'sine', a = .004) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; env(g, a, v, d); o.connect(g); g.connect(out); g.connect(wet); o.start(); o.stop(ac.currentTime + a + d + .1) },
  pluck(n) { const s = [0, 2, 4, 7, 9], f = 196 * 2 ** ((Math.floor(n / 5) * 12 + s[n % 5]) / 12); this.tone(f, .16, 1.8, 'triangle'); this.tone(f * 2.003, .05, .7) },
  thump(n) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .16); env(g, .003, .6, .5); o.connect(g).connect(out); o.start(); o.stop(t + .7); this.tone([220, 261.6, 329.6, 392][n % 4], .05, 1.4) },
  wings() { for (let k = 0; k < 14; k++) setTimeout(() => this.tone(900 + Math.random() * 1500, .012, .12, 'triangle'), k * 45 + Math.random() * 40) },
  world(id, on) { if (on) { this.tone(110, .10, 3.5, 'sine', .5); this.tone(165, .06, 3.5, 'sine', .9) } else this.tone(220, .07, 2.6, 'sine', .05) },
  open() { this.tone(392, .035, 1.2); this.tone(587, .02, 1.4) },
  touch(down) { if (!bed || !this.inWorld) return; bed.f.frequency.setTargetAtTime(HALL[this.at].f * (down ? 2.2 : 1), ac.currentTime, .6) },
  get muted() { return muted }, mute(m) { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .15) }
}
