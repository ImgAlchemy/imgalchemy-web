/* global self, OffscreenCanvas, ImageData, createImageBitmap */
import * as ort from './ort.webgpu.min.mjs';

ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
let session;
async function load(model) {
  const url = new URL(model + '.onnx', import.meta.url).href;
  const cache = await self.caches?.open('image-models-v1').catch(() => null);
  const cached = await cache?.match(url);
  const response = cached ?? (await fetch(url, { credentials: 'omit' }));
  if (!response.ok) throw Error('model');
  const reader = response.body.getReader();
  const total = { u2netp: 4574861, photo: 4869975, anime: 2494775 }[model];
  const data = new Uint8Array(total);
  let offset = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    data.set(value, offset);
    offset += value.length;
    self.postMessage({ progress: (offset / total) * 30 });
  }
  if (offset !== total) throw Error('model');
  if (navigator.gpu) {
    try {
      session = await ort.InferenceSession.create(data, { executionProviders: ['webgpu', 'wasm'] });
    } catch {
      /* WASM works without GPU access. */
    }
  }
  session ??= await ort.InferenceSession.create(data, { executionProviders: ['wasm'] });
  if (!cached) await cache?.put(url, new Response(data)).catch(() => undefined);
}
// The model darkens the edges next to an empty margin: repeat the last pixels of the image instead.
function extendEdges(tile, left, top, right, bottom) {
  const { canvas } = tile;
  const { width: n } = canvas;
  if (left > 0) tile.drawImage(canvas, left, 0, 1, n, 0, 0, left, n);
  if (right < n) tile.drawImage(canvas, right - 1, 0, 1, n, right, 0, n - right, n);
  if (top > 0) tile.drawImage(canvas, 0, top, n, 1, 0, 0, n, top);
  if (bottom < n) tile.drawImage(canvas, 0, bottom - 1, n, 1, 0, bottom, n, n - bottom);
}
function surface(w, h) {
  return new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
}
async function run(ctx, n, mask) {
  const rgb = ctx.getImageData(0, 0, n, n).data;
  const area = n * n;
  const input = new Float32Array(area * 3);
  const mean = [0.485, 0.456, 0.406],
    std = [0.229, 0.224, 0.225];
  for (let i = 0; i < area; i++)
    for (let c = 0; c < 3; c++) {
      const value = rgb[4 * i + c] / 255;
      input[c * area + i] = mask ? (value - mean[c]) / std[c] : value;
    }
  const tensor = new ort.Tensor('float32', input, [1, 3, n, n]);
  const outputs = await session.run({ [session.inputNames[0]]: tensor }, [session.outputNames[0]]);
  const out = outputs[session.outputNames[0]];
  const values = await out.getData();
  const size = mask ? n : n * 4;
  const img = new ImageData(size, size);
  let min = Infinity,
    max = -Infinity;
  if (mask)
    for (const v of values) {
      min = Math.min(v, min);
      max = Math.max(v, max);
    }
  for (let i = 0; i < size * size; i++) {
    if (!mask) for (let c = 0; c < 3; c++) img.data[4 * i + c] = 255 * values[c * size * size + i];
    img.data[4 * i + 3] = mask ? (255 * (values[i] - min)) / (max - min || 1) : 255;
  }
  tensor.dispose();
  out.dispose();
  return img;
}
async function remove(image) {
  const small = surface(320, 320);
  small.drawImage(image, 0, 0, 320, 320);
  small.putImageData(await run(small, 320, true), 0, 0);
  const full = surface(image.width, image.height);
  full.drawImage(small.canvas, 0, 0, image.width, image.height);
  return full.canvas.transferToImageBitmap();
}
// Discard a 16px halo around each tile to reduce boundary artifacts.
async function enlarge(image, scale) {
  const { width: w, height: h } = image;
  const full = surface(w * scale, h * scale),
    tile = surface(256, 256),
    output = surface(1024, 1024);
  tile.imageSmoothingEnabled = false;
  const count = Math.ceil(w / 224) * Math.ceil(h / 224);
  let done = 0;
  for (let y = 0; y < h; y += 224)
    for (let x = 0; x < w; x += 224) {
      tile.clearRect(0, 0, 256, 256);
      tile.drawImage(image, 16 - x, 16 - y);
      extendEdges(tile, 16 - x, 16 - y, 16 + w - x, 16 + h - y);
      output.putImageData(await run(tile, 256, false), 0, 0);
      full.drawImage(
        output.canvas,
        64,
        64,
        896,
        896,
        x * scale,
        y * scale,
        224 * scale,
        224 * scale,
      );
      self.postMessage({ progress: 30 + (70 * ++done) / count });
    }
  full.globalCompositeOperation = 'destination-in';
  full.drawImage(image, 0, 0, w * scale, h * scale);
  return full.canvas.transferToImageBitmap();
}
self.onmessage = async ({ data: { file, model, scale } }) => {
  try {
    const image = await createImageBitmap(file);
    if (
      Math.max(image.width, image.height) * scale > 8000 ||
      image.width * image.height * scale * scale > 32000000
    ) {
      image.close();
      self.postMessage({ error: 'limit' });
      return;
    }
    if (!session) await load(model);
    self.postMessage({ progress: 30 });
    const result = model === 'u2netp' ? await remove(image) : await enlarge(image, scale);
    self.postMessage({ result, image }, [image, result]);
  } catch (error) {
    console.error(error.name);
    self.postMessage({ error: 'failed' });
  }
};
