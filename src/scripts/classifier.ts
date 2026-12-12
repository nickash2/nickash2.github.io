import { mountPlayback } from "./playback";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function mountClassifier(svg: SVGSVGElement) {
  const controls = svg.closest("figure")!.querySelector<HTMLElement>("[data-oct-controls]")!;
  const signals = svg.querySelectorAll<SVGPathElement>(".signal");
  const stages = Array.from(svg.querySelectorAll<SVGGElement>(".block-stage"), (block, i) => ({
    depth: Number(block.dataset.depth),
    halo: block.querySelector<SVGCircleElement>(".halo")!,
    face: block.querySelector<SVGGElement>(".lit")!,
    scan: block.querySelector<SVGRectElement>(".sweep")!,
    slice: block.querySelector<SVGGElement>(".slice")!,
    signal: signals[i],
    visible: false,
  }));

  mountPlayback({
    target: svg,
    button: controls.querySelector("button")!,
    range: controls.querySelector("input") ?? undefined,
    label: "OCT animation",
    initial: 24,
    length: stages.length * 100,
    speed: 62.5,
    describe: (step) => `Block ${Math.floor(step / 100) + 1} of ${stages.length}`,
    draw(position) {
      // Scan the face, illuminate channels in depth, then pass the signal on.
      stages.forEach((stage, i) => {
        const { depth, halo, face, scan, slice, signal } = stage;
        const t = position / 100 - i;
        // Let light linger briefly as the next face starts. Leave idle SVGs untouched.
        const visible = t >= 0 && t < (signal ? 1.16 : 1);
        if (!visible && !stage.visible) return;
        stage.visible = visible;
        const intensity = visible ? Math.sin((Math.PI * t) / (signal ? 1.16 : 1)) : 0;
        halo.setAttribute("opacity", String(intensity));
        face.setAttribute("opacity", String(intensity));
        scan.setAttribute("x", String(-60 + clamp(t / 0.66) * 160));
        const offset = depth * clamp((t - 0.23) / 0.54);
        slice.setAttribute("opacity", String(intensity));
        slice.setAttribute("transform", `translate(${offset} ${offset * 0.28})`);
        if (signal) {
          const travel = clamp((t - 0.49) / 0.56);
          signal.setAttribute("stroke-dashoffset", String(-travel));
          signal.setAttribute("opacity", String(visible ? Math.sin(Math.PI * travel) : 0));
        }
      });
    },
  });
}
