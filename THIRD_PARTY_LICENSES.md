# Third-party licenses

PDF.js (pdfjs-dist, Mozilla, Apache-2.0) is served locally on demand. The distribution license and bundled font and WASM notices ship under /pdfjs/.

Libraries that ship to the browser with ImgAlchemy, with their license. Each license text is in
the package (`node_modules/<package>/LICENSE*`).

Image imports from links use the browser’s native Fetch and Streams APIs and add no third-party library.
The crop editor uses native Canvas APIs.
Watermark text uses the fonts of the site (Inter, JetBrains Mono, Noto Sans Arabic).
The comparison view is ImgAlchemy’s own code, without a third-party library.

Before adding a codec, add it here and check its license (see the project spec, §18.3).

## Conversions on the device (loaded on demand)

[imgalchemy](https://github.com/ImgAlchemy/imgalchemy) (MIT) and its codecs, among them libheif-js
(LGPL-3.0, unmodified, in a file of its own that is loaded with the first HEIC image). The full list
is in the library's
[THIRD_PARTY_LICENSES.md](https://github.com/ImgAlchemy/imgalchemy/blob/main/THIRD_PARTY_LICENSES.md),
and the license texts are in its packages.

## Other browser libraries

| Package                                            | Version | License | Used for           |
| -------------------------------------------------- | ------- | ------- | ------------------ |
| [client-zip](https://github.com/Touffy/client-zip) | 2.5.1   | MIT     | "Download all" ZIP |

## API server (not shipped to browsers)

| Package                                                                                             | Version              | License           | Used for                               |
| --------------------------------------------------------------------------------------------------- | -------------------- | ----------------- | -------------------------------------- |
| [sharp](https://github.com/lovell/sharp)                                                            | 0.35.6               | Apache-2.0        | image conversion                       |
| [libvips](https://github.com/libvips/libvips) (prebuilt `@img/sharp-libvips-*`, dynamically linked) | 1.3.5 (libvips 8.18) | LGPL-3.0-or-later | image processing library used by sharp |
| [bullmq](https://github.com/taskforcesh/bullmq)                                                     | 6.7.10               | MIT               | job queue                              |
| [ioredis](https://github.com/redis/ioredis)                                                         | 6.1.0                | MIT               | Redis client                           |
| [fastify](https://github.com/fastify/fastify)                                                       | 5.12.8               | MIT               | HTTP server                            |
| [@fastify/multipart](https://github.com/fastify/fastify-multipart)                                  | 10.1.9               | MIT               | file uploads                           |
| [@fastify/rate-limit](https://github.com/fastify/fastify-rate-limit)                                | 11.3.0               | MIT               | requests per minute                    |
| [@fastify/cors](https://github.com/fastify/fastify-cors)                                            | 11.4.3               | MIT               | CORS                                   |

libvips is LGPL: it is used unmodified as a shared library, which the LGPL allows in a project
under another license. Its source is at https://github.com/libvips/libvips.

## API Docker image (`docker/api.Dockerfile`)

Native libraries compiled or installed in the image (Alpine 3.24). All are used unmodified, as
shared libraries or as separate programs.

| Library                                                                                 | Version       | License                                        | Used for                                       |
| --------------------------------------------------------------------------------------- | ------------- | ---------------------------------------------- | ---------------------------------------------- |
| libvips (compiled, `SHARP_FORCE_GLOBAL_LIBVIPS=1`)                                      | 8.18.8        | LGPL-2.1-or-later                              | sharp's image library                          |
| libheif (compiled **without** x265 or any HEVC encoder)                                 | 1.23.7        | LGPL-3.0-or-later                              | HEIC/AVIF container                            |
| libde265                                                                                | 1.1.3         | LGPL-3.0-or-later                              | HEVC (HEIC) decoding                           |
| dav1d, aom                                                                              | 1.5.3, 3.14.1 | BSD-2-Clause                                   | AV1 (AVIF) decoding/encoding                   |
| libjxl                                                                                  | 0.11.2        | BSD-3-Clause (Apache-2.0 in Alpine's metadata) | JPEG XL                                        |
| PDFium ([pdfium-binaries](https://github.com/bblanchon/pdfium-binaries), chromium/8179) | 8179          | BSD-3-Clause / Apache-2.0                      | PDF rendering (first page) in libvips          |
| ImageMagick (separate program, `docker/imagemagick-policy.xml`)                         | 7.1.2         | ImageMagick License                            | PSD, BMP, ICO, TGA; GIF and palette PNG output |
| LibRaw tools (`dcraw_emu`, `raw-identify`, separate programs)                           | 0.22.2        | LGPL-2.1-only or CDDL-1.0                      | camera RAW                                     |
| libjpeg-turbo, libspng, libpng, libwebp, libtiff, libexif, lcms2, highway, glib, expat  | Alpine 3.24   | BSD/MIT/libpng/libtiff, LGPL (libexif, glib)   | codecs and libvips dependencies                |
| Node.js                                                                                 | 24.22.3       | MIT                                            | runtime                                        |
| tini                                                                                    | 0.19.0        | MIT                                            | init process                                   |

Decisions for step 10 (no GPL code in the image):

- **No HEIC output**: an HEVC encoder is either GPL (x265) or patent-encumbered; HEIC stays input-only (also open decision #5 of the spec).
- **PDF with PDFium**, not poppler (GPL-2.0).
- **No libimagequant** (GPL-3.0 since 4.x): libvips is built without it; GIF output and palette PNG go through ImageMagick's own quantizer.
- HEVC decoding (libde265) and HEIC input on the server: patent situation to keep an eye on (spec §18.3).

## Not used, on purpose

| Library                        | Why                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------- |
| gifsicle-wasm-browser          | Bundles gifsicle (GPL-2.0). GIF output, still or animated, uses gifenc.       |
| JPEG XL encoder                | About 500 KB gzipped of WebAssembly: JPEG XL output is handled by the server. |
| x265, poppler, libimagequant 4 | GPL (see the Docker image decisions above).                                   |

## Local image tools

- [ONNX Runtime Web 1.22.0](https://github.com/microsoft/onnxruntime/tree/v1.22.0), MIT, Microsoft. Runtime files and license served from /inference/.
- [U²-Net small](https://github.com/xuebinqin/U-2-Net), Xuebin Qin et al., Apache-2.0. Unmodified u2netp.onnx from the rembg release. License at /inference/u2net-license.txt.
- [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), Xintao Wang, BSD-3-Clause. Unmodified 256 px FP32 ONNX exports by Tomoali for [general](https://huggingface.co/Tomoali/realesr-general-x4v3-onnx) and [anime](https://huggingface.co/Tomoali/realesr-animevideov3-onnx). License at /inference/esr-license.txt.

The build manifest in apps/web/scripts/inference.mjs pins model and license checksums. No model is downloaded from an external host by visitors.

The offline service worker uses native browser APIs without an additional library.
