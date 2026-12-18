import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
const dir = 'public/inference/';
await mkdir(dir, { recursive: true });
const assets = [
  [
    'u2netp.onnx',
    'https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx',
    '309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8',
  ],
  [
    'photo.onnx',
    'https://huggingface.co/Tomoali/realesr-general-x4v3-onnx/resolve/fe782ac5b93781a7bb72c2da93de105a8980be70/generalv3_nchw_256x256_fp32.onnx',
    '4488cb17aeddbd912622eb6c422684d2e43d2b107179133adab70e6c51775518',
  ],
  [
    'anime.onnx',
    'https://huggingface.co/Tomoali/realesr-animevideov3-onnx/resolve/903f497f80951d432ca187d50d4df7ccddf822bb/animevideov3_nchw_256x256_fp32.onnx',
    '139f166bd2b955c7d4cd31ca2616eb97dacc4365c1c315d880735ce72a0663d9',
  ],
  [
    'u2net-license.txt',
    'https://raw.githubusercontent.com/xuebinqin/U-2-Net/master/LICENSE',
    'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4',
  ],
  [
    'esr-license.txt',
    'https://raw.githubusercontent.com/xinntao/Real-ESRGAN/master/LICENSE',
    '4a699ec4863d96a91fc265948a0c90033f7e8735d515524dcf3444736406e0c2',
  ],
  [
    'ort-license.txt',
    'https://raw.githubusercontent.com/microsoft/onnxruntime/v1.22.0/LICENSE',
    '2f07c72751aed99790b8a4869cf2311df85a860b22ded05fa22803587a48922c',
  ],
];
const hash = (data) => createHash('sha256').update(data).digest('hex');
for (const [name, url, digest] of assets) {
  const file = dir + name;
  if (hash(await readFile(file).catch(() => '')) === digest) continue;
  const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
  if (!res.ok) throw Error(name + ' ' + res.status);
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (hash(bytes) !== digest) throw Error('Unexpected asset: ' + name);
  await writeFile(file, bytes);
}
for (const file of [
  'ort.webgpu.min.mjs',
  'ort-wasm-simd-threaded.jsep.mjs',
  'ort-wasm-simd-threaded.jsep.wasm',
])
  await copyFile('node_modules/onnxruntime-web/dist/' + file, dir + file);
await copyFile('scripts/image-worker.mjs', dir + 'worker.mjs');
