// Both animations keep their place when hidden and stop scheduling frames off screen.
interface Playback {
  target: Element;
  button: HTMLButtonElement;
  range?: HTMLInputElement;
  label: string;
  length: number;
  speed: number;
  initial: number;
  draw: (position: number) => void;
  describe: (step: number) => string;
}

export function mountPlayback({
  target,
  button,
  range,
  label,
  length,
  speed,
  initial,
  draw,
  describe,
}: Playback) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stamp = range?.parentElement?.querySelector<HTMLElement>(".stamp");
  let position = initial;
  let previous = -1;
  let paused = reduced.matches;
  let inView = false;
  let frame = 0;
  let last = 0;

  function paint() {
    const step = Math.floor(position);
    if (range && previous !== step) {
      const description = describe(step);
      if (stamp && stamp.textContent !== description) stamp.textContent = description;
      range.valueAsNumber = step;
      if (range.ariaValueText !== description) range.ariaValueText = description;
      range.style.setProperty("--progress", `${(100 * step) / (length - 1)}%`);
      previous = step;
    }
    draw(position);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - last < 1000 / 30 - 1) return;
    position = (position + (Math.min(now - last, 100) / 1000) * speed) % length;
    last = now;
    paint();
  }

  function sync() {
    cancelAnimationFrame(frame);
    button.toggleAttribute("data-paused", paused);
    button.setAttribute("aria-label", `${paused ? "Play" : "Pause"} ${label}`);
    if (inView && !document.hidden && !paused) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  button.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  range?.addEventListener("input", () => {
    paused = true;
    position = range.valueAsNumber;
    sync();
    paint();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { rootMargin: "-72px 0px 0px" },
  ).observe(target);
  paint();
  sync();
  button.hidden = false;
}
