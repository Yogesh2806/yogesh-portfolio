// Smooth light/dark switch: the new theme grows out of the toggle as a circle (View Transitions API).
// Browsers without it, or people who prefer reduced motion, get a plain colour fade instead.
// `knob` (optional): the toggle's sliding part. It gets its own transition layer so it glides across while the colours change.
export function withThemeTransition(origin: { x: number; y: number } | null, apply: () => void, knob?: HTMLElement | null) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = (document as Document & { startViewTransition?: (cb: () => Promise<void> | void) => { ready: Promise<void>; finished: Promise<void> } }).startViewTransition;
  if (reduce || !start) {
    root.classList.add("theme-swap");
    apply();
    window.setTimeout(() => root.classList.remove("theme-swap"), 450);
    return;
  }
  const x = origin ? origin.x : window.innerWidth / 2;
  const y = origin ? origin.y : 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.classList.add("theme-vt");
  if (knob) knob.style.setProperty("view-transition-name", "theme-knob");
  const t = start.call(document, () => Promise.resolve().then(apply));
  t.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => {});
  t.finished.finally(() => {
    root.classList.remove("theme-vt");
    if (knob) knob.style.removeProperty("view-transition-name");
  });
}
