import type { Frame, Pins } from "./terrain";
import { mountPlayback } from "./playback";

// The worker owns the canvas, leaving the main thread free for scrolling.
// Keep a single frame in flight and skip stale requests while scrubbing.
export function mountForecast(figure: HTMLElement) {
  const canvas = figure.querySelector("canvas")!;
  const markers = figure.querySelectorAll<HTMLElement>(".marker");
  const playback = figure.querySelector<HTMLElement>("[data-forecast-controls]")!;
  const range = playback.querySelector("input")!;
  let hour = range.valueAsNumber;
  let resolution = 0;
  let displayHeight = 0;
  let paint: () => void = () => {};

  function positionPins(pins: Pins) {
    pins.forEach(({ x, y }, index) => {
      const marker = markers[index];
      marker.hidden = false;
      marker.style.left = `${100 * x}%`;
      marker.style.transform = `translate(-50%, -50%) translateY(${y * displayHeight}px)`;
    });
  }

  function fallback() {
    canvas.hidden = playback.hidden = true;
    markers.forEach((marker) => (marker.hidden = true));
    figure.querySelector<HTMLImageElement>(".fallback")!.hidden = false;
  }

  if (window.Worker && canvas.transferControlToOffscreen) {
    try {
      const worker = new Worker(new URL("./terrain.worker.ts", import.meta.url), { type: "module" });
      let target: OffscreenCanvas | undefined = canvas.transferControlToOffscreen();
      let busy = false;
      let pending = false;
      paint = () => {
        if (canvas.hidden || !resolution) return;
        if (busy) {
          pending = true;
          return;
        }
        busy = true;
        const request: Frame & { canvas?: OffscreenCanvas } = { hour, resolution, canvas: target };
        worker.postMessage(request, target ? [target] : []);
        target = undefined;
      };
      worker.onerror = () => {
        worker.terminate();
        fallback();
      };
      worker.onmessage = ({ data }: MessageEvent<Pins>) => {
        busy = false;
        positionPins(data);
        if (pending) {
          pending = false;
          paint();
        }
      };
    } catch {
      return fallback();
    }
  } else {
    // Older browsers can use the same renderer on a normal canvas.
    import("./terrain")
      .then(({ createRenderer }) => {
        const render = createRenderer(canvas);
        paint = () => {
          if (resolution) positionPins(render({ resolution, hour }));
        };
        paint();
      })
      .catch(fallback);
  }

  new ResizeObserver(([entry]) => {
    if (canvas.hidden || !entry.contentRect.width) return;
    displayHeight = entry.contentRect.height;
    resolution = Math.round(Math.min(1140, Math.max(714, devicePixelRatio * entry.contentRect.width)));
    paint();
  }).observe(canvas);
  mountPlayback({
    target: canvas,
    button: playback.querySelector("button")!,
    range,
    label: "forecast",
    length: Number(range.max) + 1,
    initial: hour,
    speed: 1.7,
    draw(value) {
      hour = value;
      paint();
    },
    describe(step) {
      return `${String(9 + Math.floor(step / 24)).padStart(2, "0")} Dec ${String(step % 24).padStart(2, "0")}:00`;
    },
  });
  playback.hidden = false;
}
