/** Elapsed frames relative to a word cue. Pure, deterministic, no timers. */
export function sceneMotion(elapsed: number, fps = 30) {
  const f = elapsed * 30 / fps;
  const ramp = (start: number, duration: number) =>
    Math.min(1, Math.max(0, (f - start) / duration));
  const ease = (t: number) => 1 - (1 - t) ** 3;
  const entry = ease(ramp(0, 8));
  const growth = ease(ramp(0, 15));
  const wave = f < 0 || f >= 60 ? 1 : (f % 30) / 30;
  return {
    panel: {opacity: entry, transform: 'translateY(' + 18*(1-entry) + 'px)'},
    column: {clipPath: 'inset(0 ' + 100*(1-ease(ramp(0,10))) + '% 0 0)'},
    growth, // use for bar height and displayed number
    leader: {pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1-ease(ramp(0,12))},
    labelOpacity: ramp(10, 6),
    pulse: {scale: 1 + wave * 1.2, opacity: 0.55*(1-wave)},
    windowScale: 0.84 + 0.16*ease(ramp(0,16)),
  };
}
