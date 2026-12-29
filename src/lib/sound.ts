// Synthesised in the browser, so there are no audio files. Silent until switched on.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let on = false;

export function setSound(next: boolean) {
  on = next;
  if (next && !ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    for (const f of [55, 82.5, 110.4]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f;
      g.gain.value = 0.3;
      o.connect(g).connect(master);
      o.start();
    }
  }
  if (next) void ctx?.resume();
  master?.gain.setTargetAtTime(next ? 0.12 : 0, ctx!.currentTime, 0.4);
}

export function blip(freq = 660, length = 0.12) {
  if (!on || !ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = "triangle";
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 1.5, t + length);
  g.gain.setValueAtTime(0.07, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + length);
}
