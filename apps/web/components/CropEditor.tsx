'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ANIMATED_FORMATS, formatFromMime, route } from '@imgalchemy/formats';
import { mayBeAnimated } from '@/lib/engine/local/animation/detect.ts';
import { LOCAL_TARGETS } from '@/lib/engine/capabilities.ts';
import { center, adjust, type Box } from '@/lib/crop.ts';
type Photo = {
  file: File;
  image: ImageBitmap;
  angle: number;
  sx: number;
  sy: number;
  ratio: string;
  box: Box;
};
function size(p: Photo) {
  return p.angle % 180
    ? { w: p.image.height, h: p.image.width }
    : { w: p.image.width, h: p.image.height };
}
function draw(canvas: HTMLCanvasElement, p: Photo, b: Box) {
  canvas.width = Math.max(1, Math.round(b.w));
  canvas.height = Math.max(1, Math.round(b.h));
  const c = canvas.getContext('2d');
  if (!c) throw new Error('Canvas unavailable');
  const { w, h } = size(p);
  c.translate(w / 2 - b.x, h / 2 - b.y);
  c.scale(p.sx, p.sy);
  c.rotate((p.angle * Math.PI) / 180);
  c.drawImage(p.image, -p.image.width / 2, -p.image.height / 2);
}
const ratioOf = (value: string) => {
  const [w, h] = (value.split(' ')[0] ?? '').split(':').map(Number);
  return w && h ? w / h : 0;
};
export function CropEditor() {
  const t = useTranslations();
  const rtl = useLocale() === 'ar';
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [index, select] = useState(0);
  const [all, batch] = useState(false);
  const [format, choose] = useState('');
  const [error, fail] = useState(false);
  const [busy, work] = useState(false);
  const [outputs, save] = useState<{ url: string; name: string }[]>([]);
  const [width, setWidth] = useState(4);
  const [height, setHeight] = useState(3);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number; b: Box; resize: boolean } | null>(null);
  const p = photos[index];
  const images = useRef<Photo[]>([]);
  useEffect(
    () => () => {
      images.current.forEach((photo) => photo.image.close());
    },
    [],
  );
  useEffect(() => () => outputs.forEach((o) => URL.revokeObjectURL(o.url)), [outputs]);
  useEffect(() => {
    if (p && canvas.current) draw(canvas.current, p, { x: 0, y: 0, ...size(p) });
  }, [p]);
  function edit(change: (photo: Photo) => Photo, every = false) {
    save([]);
    setPhotos(photos.map((item, i) => (every || index === i ? change(item) : item)));
  }
  function ratio(value: string, every = false) {
    edit((item) => {
      const { w, h } = size(item);
      return { ...item, ratio: value, box: center(w, h, ratioOf(value)) };
    }, every);
  }
  function transform(angle: number, x: number, y: number) {
    edit((item) => {
      const next = {
        ...item,
        angle: item.angle + angle,
        sx: (angle ? item.sy : item.sx) * x,
        sy: (angle ? item.sx : item.sy) * y,
      };
      const { w, h } = size(item);
      const b = item.box;
      if (!angle)
        return {
          ...next,
          box: { ...b, x: x < 0 ? w - b.x - b.w : b.x, y: y < 0 ? h - b.y - b.h : b.y },
        };
      return {
        ...next,
        ratio: item.ratio ? b.h + ':' + b.w + ' *' : '',
        box: {
          x: angle > 0 ? h - b.y - b.h : b.y,
          y: angle > 0 ? b.x : w - b.x - b.w,
          w: b.h,
          h: b.w,
        },
      };
    }, all);
  }
  async function render() {
    work(true);
    fail(false);
    const links = [];
    try {
      const { convertLocally } = await import('@/lib/engine/convert.ts');
      for (const photo of photos) {
        const from = formatFromMime(photo.file.type);
        const to = LOCAL_TARGETS.find((id) => id === (format || from)) ?? 'png';
        const name = photo.file.name.replace(/\.[^.]*$/, '') + '.' + to;
        // A canvas only holds one frame: animations are cropped by the engine, frame by frame.
        if (
          from &&
          ANIMATED_FORMATS.has(from) &&
          ANIMATED_FORMATS.has(to) &&
          mayBeAnimated(new Uint8Array(await photo.file.arrayBuffer()), from)
        ) {
          const turn = {
            angle: photo.angle,
            flipX: photo.sx < 0,
            flipY: photo.sy < 0,
            box: photo.box,
          };
          const moving = await convertLocally(photo.file, from, to, 'wasm', {}, undefined, {
            turn,
          });
          links.push({
            url: URL.createObjectURL(new Blob([moving.output], { type: moving.mime })),
            name,
          });
          continue;
        }
        const c = document.createElement('canvas');
        draw(c, photo, photo.box);
        const png = await new Promise<Blob>((resolve, reject) =>
          c.toBlob((blob) => (blob ? resolve(blob) : reject())),
        );
        const engine = route('png', to);
        const blob =
          to === 'png'
            ? png
            : await convertLocally(
                png,
                'png',
                to,
                engine === 'native' ? 'native' : 'wasm',
                {},
              ).then((r) => new Blob([r.output], { type: r.mime }));
        links.push({
          url: URL.createObjectURL(blob),
          name,
        });
      }
    } catch {
      fail(true);
    } finally {
      save(links);
      work(false);
    }
  }
  const b = p?.box;
  const { w, h } = p ? size(p) : { w: 1, h: 1 };
  return (
    <fieldset
      disabled={busy}
      className="flex min-w-0 flex-wrap items-center gap-3 [&_button]:rounded-lg [&_button]:border [&_button]:p-2 [&_input]:border [&_select]:bg-inherit [&_select]:p-2"
    >
      <input
        aria-label={t('edit.pick')}
        className="w-full p-3"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif,image/bmp,image/gif"
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          work(true);
          fail(false);
          save([]);
          const list: Photo[] = [];
          for (const file of files)
            try {
              const image = await createImageBitmap(file, { imageOrientation: 'from-image' });
              list.push({
                file,
                image,
                angle: 0,
                sx: 1,
                sy: 1,
                ratio: '',
                box: center(image.width, image.height, 0),
              });
            } catch {
              fail(true);
            }
          images.current.forEach((photo) => photo.image.close());
          images.current = list;
          select(0);
          setPhotos(list);
          work(false);
        }}
      />
      {p && b && (
        <>
          <select
            className="max-w-full"
            aria-label={t('edit.pick')}
            value={index}
            onChange={(e) => select(+e.target.value)}
          >
            {photos.map((item, i) => (
              <option key={i} value={i}>
                {item.file.name}
              </option>
            ))}
          </select>
          <div className="w-full">
            <div className="relative mx-auto w-fit overflow-hidden">
              <canvas ref={canvas} className="max-h-[50vh] max-w-full" />
              <button
                type="button"
                aria-label={t('edit.keys')}
                className="absolute cursor-move touch-none border-2 border-white shadow-[0_0_0_100vmax_#0008] focus-visible:outline-4 focus-visible:outline-orange-400"
                style={{
                  left: (b.x / w) * 100 + '%',
                  top: (b.y / h) * 100 + '%',
                  width: (b.w / w) * 100 + '%',
                  height: (b.h / h) * 100 + '%',
                  padding: 0,
                }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = {
                    x: e.clientX,
                    y: e.clientY,
                    b,
                    resize: e.target !== e.currentTarget,
                  };
                }}
                onLostPointerCapture={() => {
                  drag.current = null;
                }}
                onPointerMove={(e) => {
                  const d = drag.current;
                  if (!d || !canvas.current) return;
                  const k = w / canvas.current.clientWidth;
                  edit((item) => ({
                    ...item,
                    box: adjust(
                      d.b,
                      w,
                      h,
                      (e.clientX - d.x) * k,
                      (e.clientY - d.y) * k,
                      d.resize,
                      ratioOf(item.ratio),
                      rtl,
                    ),
                  }));
                }}
                onKeyDown={(e) => {
                  if (!e.key.startsWith('Arrow')) return;
                  e.preventDefault();
                  edit((item) => ({
                    ...item,
                    box: adjust(
                      b,
                      w,
                      h,
                      Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft'),
                      Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp'),
                      e.shiftKey,
                      ratioOf(item.ratio),
                    ),
                  }));
                }}
              >
                <span className="absolute end-0 bottom-0 size-6 cursor-se-resize rounded bg-accent" />
              </button>
            </div>
          </div>
          <p className="w-full">
            {t('edit.keys')} · {Math.round(b.w)} × {Math.round(b.h)} px
          </p>
          <button onClick={() => transform(-90, 1, 1)}>{t('edit.left')}</button>
          <button onClick={() => transform(90, 1, 1)}>{t('edit.right')}</button>
          <button onClick={() => transform(0, -1, 1)}>{t('edit.horizontal')}</button>
          <button onClick={() => transform(0, 1, -1)}>{t('edit.vertical')}</button>
          <label>
            <input type="checkbox" checked={all} onChange={(e) => batch(e.target.checked)} />{' '}
            {t('edit.batch')}
          </label>
          <select
            aria-label={t('edit.ratio')}
            value={p.ratio}
            onChange={(e) => ratio(e.target.value)}
          >
            <option value="">{t('edit.free')}</option>
            {[
              '1:1',
              '4:5',
              '3:2',
              '16:9',
              '9:16',
              '4:5 Instagram',
              '9:16 Instagram Story',
              ...(p.ratio.endsWith(' *') ? [p.ratio] : []),
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            className="w-16"
            aria-label={t('edit.width')}
            value={width}
            onChange={(e) => setWidth(+e.target.value)}
          />{' '}
          ×
          <input
            type="number"
            min="1"
            className="w-16"
            aria-label={t('edit.height')}
            value={height}
            onChange={(e) => setHeight(+e.target.value)}
          />
          <button
            disabled={width <= 0 || height <= 0}
            onClick={() => ratio(width + ':' + height + ' *')}
          >
            {t('edit.ratio')}
          </button>
          <button onClick={() => ratio(p.ratio, true)}>{t('edit.same')}</button>
          <select
            aria-label={t('edit.source')}
            value={format}
            onChange={(e) => {
              choose(e.target.value);
              save([]);
            }}
          >
            <option value="">{t('edit.source')}</option>
            {LOCAL_TARGETS.map((id) => (
              <option key={id}>{id}</option>
            ))}
          </select>
          <button className="bg-accent text-white" onClick={render}>
            {t('edit.export')}
          </button>
          {outputs.map(({ url, name }) => (
            <a className="underline" key={url} download={name} href={url}>
              {name}
            </a>
          ))}
        </>
      )}
      {error && <p role="alert">{t('edit.error')}</p>}
    </fieldset>
  );
}
