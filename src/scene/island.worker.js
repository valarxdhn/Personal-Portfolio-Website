import { landscapeMesh } from "./island";

// Transfer the typed arrays, never a Three.js scene or a GPU context.
self.onmessage = ({ data: { name, compact, lightMesh } }) => {
  const { geometry } = landscapeMesh(name, { compact, lightMesh });
  const attributes = {};
  const buffers = [];
  for (const [key, { array, itemSize }] of Object.entries(geometry.attributes)) {
    attributes[key] = { array, itemSize };
    buffers.push(array.buffer);
  }
  self.postMessage({ name, attributes }, { transfer: buffers });
};
