import { pavilion } from "./pavilion";

const model = pavilion(65536);
self.postMessage(model, {
  transfer: [model.origins.buffer, model.colors.buffer],
});
