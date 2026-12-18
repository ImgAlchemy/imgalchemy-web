import { cp, mkdir } from 'node:fs/promises';
const source = 'node_modules/pdfjs-dist/';
await mkdir('public/pdfjs', { recursive: true });
for (const file of ['build/pdf.worker.min.mjs', 'wasm', 'cmaps', 'standard_fonts', 'LICENSE']) {
  await cp(source + file, 'public/pdfjs/' + file.replace('build/', ''), { recursive: true });
}
