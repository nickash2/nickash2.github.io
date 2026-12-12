import { createRenderer, type Frame } from "./terrain";

let render: ReturnType<typeof createRenderer>;
self.onmessage = ({ data }: MessageEvent<Frame & { canvas?: OffscreenCanvas }>) => {
  if (data.canvas) render = createRenderer(data.canvas);
  self.postMessage(render(data));
};
