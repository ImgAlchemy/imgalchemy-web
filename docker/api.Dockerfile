# syntax=docker/dockerfile:1.7
# API image with the server codecs (spec §7.3, §11). Build from the repo root:
#   docker build -f docker/api.Dockerfile -t imgalchemy-api .
# Licenses of everything compiled or installed here: THIRD_PARTY_LICENSES.md.

# Base images pinned by digest (multi-arch manifest lists).
ARG NODE_IMAGE=node:24.22.3-alpine3.24@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5

# ---------------------------------------------------------------------------------------------
# Native codecs: libheif without any HEVC encoder (no x265, GPL), PDFium, then libvips 8.18.8,
# which sharp 0.35 needs (Alpine 3.24 ships 8.18.2). Every download is checked by SHA-256.
# ---------------------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS codecs
ARG TARGETARCH
ARG LIBHEIF_VERSION=1.23.7
ARG LIBHEIF_SHA256=f7483e818503ea6224c8863e4a56ac02c7089021a98472c811c12aa19faf2475
ARG LIBVIPS_VERSION=8.18.8
ARG LIBVIPS_SHA256=7871fc98498d90879d866b7de46cb52209dc859de7662dd6f596e7b0ff95014b
ARG PDFIUM_BUILD=8179
ARG PDFIUM_SHA256_AMD64=fa87151e6c565f9bc919cf9fc698961fa6f47023e408551d08e589717ec2bf3c
ARG PDFIUM_SHA256_ARM64=b6b6706d9f208ece6e1e3af11a724eca99da2217fa21bffeb47c4c378219f69e

RUN apk add --no-cache \
      build-base cmake meson pkgconf pax-utils \
      glib-dev expat-dev zlib-dev \
      libjpeg-turbo-dev libspng-dev libpng-dev libwebp-dev tiff-dev libexif-dev lcms2-dev \
      libjxl-dev highway-dev libde265-dev dav1d-dev aom-dev

WORKDIR /build

# libheif: HEIC decoding with libde265 (LGPL), AVIF with dav1d/aom (BSD). No HEVC encoder.
RUN wget -q -O libheif.tar.gz \
      "https://github.com/strukturag/libheif/releases/download/v${LIBHEIF_VERSION}/libheif-${LIBHEIF_VERSION}.tar.gz" \
 && echo "${LIBHEIF_SHA256}  libheif.tar.gz" | sha256sum -c - \
 && tar -xzf libheif.tar.gz \
 && cmake -S "libheif-${LIBHEIF_VERSION}" -B libheif-build -G Ninja \
      -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=/usr/local -DCMAKE_INSTALL_LIBDIR=lib \
      -DWITH_LIBDE265=ON -DWITH_DAV1D=ON -DWITH_AOM_DECODER=ON -DWITH_AOM_ENCODER=ON \
      -DWITH_X265=OFF -DWITH_KVAZAAR=OFF -DWITH_SvtEnc=OFF -DWITH_RAV1E=OFF \
      -DWITH_OpenH264_DECODER=OFF -DWITH_FFMPEG_DECODER=OFF \
      -DWITH_JPEG_DECODER=OFF -DWITH_JPEG_ENCODER=OFF \
      -DWITH_OpenJPEG_DECODER=OFF -DWITH_OpenJPEG_ENCODER=OFF \
      -DENABLE_PLUGIN_LOADING=OFF -DWITH_GDK_PIXBUF=OFF -DWITH_EXAMPLES=OFF -DBUILD_TESTING=OFF \
 && cmake --build libheif-build \
 && cmake --install libheif-build

# PDFium (BSD-3-Clause / Apache-2.0, prebuilt by bblanchon/pdfium-binaries), for libvips' PDF
# loader. Decision for step 10: no poppler (GPL).
RUN case "${TARGETARCH:-amd64}" in \
      amd64) PDFIUM_ARCH=x64;   PDFIUM_SHA256="${PDFIUM_SHA256_AMD64}" ;; \
      arm64) PDFIUM_ARCH=arm64; PDFIUM_SHA256="${PDFIUM_SHA256_ARM64}" ;; \
      *) echo "unsupported architecture ${TARGETARCH}" && exit 1 ;; \
    esac \
 && wget -q -O pdfium.tgz \
      "https://github.com/bblanchon/pdfium-binaries/releases/download/chromium%2F${PDFIUM_BUILD}/pdfium-linux-musl-${PDFIUM_ARCH}.tgz" \
 && echo "${PDFIUM_SHA256}  pdfium.tgz" | sha256sum -c - \
 && mkdir -p pdfium /usr/local/include/pdfium /usr/local/share/licenses/pdfium \
 && tar -xzf pdfium.tgz -C pdfium \
 && cp pdfium/lib/libpdfium.so /usr/local/lib/ \
 && cp -r pdfium/include/. /usr/local/include/pdfium/ \
 && cp -r pdfium/LICENSE pdfium/licenses /usr/local/share/licenses/pdfium/ 2>/dev/null || true \
 && printf '%s\n' \
      'prefix=/usr/local' 'libdir=${prefix}/lib' 'includedir=${prefix}/include/pdfium' '' \
      'Name: pdfium' 'Description: PDFium' "Version: ${PDFIUM_BUILD}" \
      'Libs: -L${libdir} -lpdfium' 'Cflags: -I${includedir}' \
      > /usr/local/lib/pkgconfig/pdfium.pc

# libvips with only what the API uses. No libimagequant (GPL-3.0 since 4.x): GIF output and
# palette PNG are done by ImageMagick in this image. No poppler, no ImageMagick inside libvips
# (it is called as a separate, sandboxed process instead), no libraw loader (dcraw_emu is used).
RUN wget -q -O vips.tar.xz \
      "https://github.com/libvips/libvips/releases/download/v${LIBVIPS_VERSION}/vips-${LIBVIPS_VERSION}.tar.xz" \
 && echo "${LIBVIPS_SHA256}  vips.tar.xz" | sha256sum -c - \
 && tar -xJf vips.tar.xz \
 && cd "vips-${LIBVIPS_VERSION}" \
 && meson setup build --prefix=/usr/local --libdir=lib --buildtype=release \
      -Dauto_features=disabled -Ddeprecated=false -Dexamples=false -Dcplusplus=true \
      -Djpeg=enabled -Dspng=enabled -Dpng=enabled -Dwebp=enabled -Dtiff=enabled \
      -Dheif=enabled -Djpeg-xl=enabled -Dpdfium=enabled \
      -Dexif=enabled -Dlcms=enabled -Dhighway=enabled \
 && meson compile -C build \
 && meson install -C build \
 && ldconfig /usr/local/lib 2>/dev/null || true

# ---------------------------------------------------------------------------------------------
# API bundle, and sharp built against the libvips above (SHARP_FORCE_GLOBAL_LIBVIPS=1).
# ---------------------------------------------------------------------------------------------
FROM codecs AS app
ARG PNPM_VERSION=12.23.0
ARG LIBVIPS_VERSION=8.18.8
ENV CI=true
# sharp's build script does require('node-gyp') and require('node-addon-api') (found through
# NODE_PATH), then runs `node-gyp rebuild` (found through PATH).
RUN apk add --no-cache python3 \
 && npm install -g "pnpm@${PNPM_VERSION}" \
 && npm install --prefix /opt/gyp node-gyp@12.4.0 node-addon-api@8.9.2
ENV PATH="/opt/gyp/node_modules/.bin:${PATH}"

WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc tsconfig.json ./
COPY apps/api/package.json apps/api/
# Every workspace manifest, so the frozen lockfile matches (only the API's deps are installed).
COPY apps/web/package.json apps/web/
COPY packages/config/package.json packages/config/
COPY packages/types/package.json packages/types/
RUN pnpm install --frozen-lockfile --ignore-scripts --filter @imgalchemy/api...

COPY packages packages
COPY apps/api apps/api
RUN pnpm --filter @imgalchemy/api build

# Production dependencies only, in their own folder, without the prebuilt sharp binaries.
RUN mkdir -p /prod/apps/api \
 && cp package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc /prod/ \
 && cp apps/api/package.json /prod/apps/api/ \
 && mkdir -p /prod/apps/web && cp apps/web/package.json /prod/apps/web/ \
 && for p in config types; do mkdir -p /prod/packages/$p && cp packages/$p/package.json /prod/packages/$p/; done \
 && cd /prod \
 && pnpm install --frozen-lockfile --prod --ignore-scripts --no-optional --filter @imgalchemy/api \
 && SHARP_DIR="$(dirname "$(dirname "$(cd apps/api && node -p "require.resolve('sharp')")")")" \
 && cd "$SHARP_DIR" \
 && NODE_PATH=/opt/gyp/node_modules SHARP_FORCE_GLOBAL_LIBVIPS=1 node install/build.js \
 && rm -rf src/build/Release/obj.target src/build/Release/.deps \
 && cd /prod/apps/api \
 && node -e "const s = require('sharp'); console.log('sharp', s.versions); \
      if (s.versions.vips !== '${LIBVIPS_VERSION}') { console.error('sharp is not using the compiled libvips'); process.exit(1); }" 

# Shared libraries the runtime needs from Alpine (everything /usr/local links to). musl's own
# names are left out: its loader provides libc.so itself (PDFium asks for "libc.so").
RUN scanelf --needed --nobanner --format '%n#p' --recursive /usr/local/lib /prod/node_modules \
      | tr ',' '\n' | sort -u \
      | grep -vE '^(libc\.so|libc\.musl-[^ ]+\.so\.1|ld-musl-[^ ]+\.so\.1)$' \
      | awk 'NF && system("[ -e /usr/local/lib/" $1 " ]") != 0 { print "so:" $1 }' \
      > /runtime-deps.txt \
 && cat /runtime-deps.txt

# ---------------------------------------------------------------------------------------------
# Runtime: Node, the libraries above, ImageMagick 7 (hardened) and LibRaw's command-line tools.
# Runs as the unprivileged `node` user; only the jobs folder and /tmp need to be writable.
# ---------------------------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS runtime
COPY --from=app /runtime-deps.txt /tmp/runtime-deps.txt
RUN apk add --no-cache tini imagemagick libraw-tools $(cat /tmp/runtime-deps.txt) \
 && rm /tmp/runtime-deps.txt

COPY --from=codecs /usr/local/lib/libvips*.so* /usr/local/lib/libheif*.so* /usr/local/lib/libpdfium.so /usr/local/lib/
COPY --from=codecs /usr/local/share/licenses /usr/local/share/licenses
COPY docker/imagemagick-policy.xml /etc/ImageMagick-7/policy.xml

WORKDIR /app
COPY --from=app /prod/node_modules node_modules
COPY --from=app /prod/apps/api/node_modules apps/api/node_modules
COPY --from=app /repo/apps/api/package.json apps/api/package.json
COPY --from=app /repo/apps/api/dist apps/api/dist

# Fail the build, not the first conversion, if a native library can't be resolved. Only missing
# libraries count: musl's ldd also lists symbols that the node binary provides at run time
# (sharp's napi_*), which `require('sharp')` below checks for real.
RUN set -e; \
    for lib in /usr/local/lib/*.so*; do \
      if ldd "$lib" 2>&1 | grep -qE 'Error loading shared library|No such file'; then \
        ldd "$lib"; exit 1; \
      fi; \
    done; \
    cd /app/apps/api; \
    node -e "require('sharp')"; \
    magick -version | head -1; \
    command -v dcraw_emu raw-identify

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4000 \
    STORAGE_LOCAL_DIR=/var/lib/imgalchemy/jobs \
    MAGICK_TEMPORARY_PATH=/tmp \
    LD_LIBRARY_PATH=/usr/local/lib

RUN mkdir -p /var/lib/imgalchemy/jobs && chown node:node /var/lib/imgalchemy/jobs
USER node
WORKDIR /app/apps/api
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=5 \
  CMD wget -q -O /dev/null http://127.0.0.1:4000/v1/health || exit 1
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/server.js"]
