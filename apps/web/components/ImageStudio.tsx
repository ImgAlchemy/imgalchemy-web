'use client';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { brushPoint, estimateSeconds, modelMB, type Model } from '@/lib/imageTools.ts';
import { baseName } from '@/lib/naming.ts';

const button =
  'min-h-11 rounded-xl border border-zinc-500 px-4 font-medium hover:bg-violet-100 dark:hover:bg-violet-950 disabled:opacity-50';
const primary = 'min-h-11 rounded-xl bg-accent px-5 font-semibold text-white hover:bg-violet-800';
interface Result {
  image: ImageBitmap;
  result: ImageBitmap;
}
type Problem = 'failed' | 'limit';
export function ImageStudio({ cut }: { cut: boolean }) {
  const t = useTranslations();
  const [model, setModel] = useState<Model>(cut ? 'u2netp' : 'photo');
  const [scale, setScale] = useState(2);
  const [files, setFiles] = useState<File[]>([]);
  const [index, setIndex] = useState(0);
  const file = files[index];
  const [estimate, setEstimate] = useState(0);
  const [progress, setProgress] = useState<number | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [output, setOutput] = useState<Result | null>(null);
  const worker = useRef<Worker | null>(null);
  const busy = progress !== null;
  useEffect(() => {
    let active = true;

    if (file)
      void createImageBitmap(file)
        .then((image) => {
          if (active) setEstimate(estimateSeconds(image.width, image.height, model));
          image.close();
        })
        .catch(() => {
          if (active) setProblem('failed');
        });
    return () => {
      active = false;
    };
  }, [file, model]);
  useEffect(
    () => () => {
      worker.current?.terminate();
    },
    [],
  );
  useEffect(
    () => () => {
      output?.image.close();
      output?.result.close();
    },
    [output],
  );
  function stop() {
    worker.current?.terminate();
    worker.current = null;
    setProgress(null);
  }
  function reset() {
    stop();
    setOutput(null);
    setProblem(null);
  }
  function start(selected = file) {
    if (!selected) return;
    setProgress(0);
    setProblem(null);
    setOutput(null);
    function fail(reason: Problem) {
      stop();
      setProblem(reason);
    }
    try {
      worker.current?.terminate();
      const w = new Worker('/inference/worker.mjs', { type: 'module' });
      worker.current = w;
      w.onerror = () => {
        if (worker.current === w) fail('failed');
      };
      w.onmessage = ({ data }: { data: Result & { error?: Problem; progress?: number } }) => {
        if (worker.current !== w) return;
        if (data.error) fail(data.error);
        else if (data.progress !== undefined) setProgress(data.progress);
        else {
          setProgress(null);
          setOutput(data);
        }
      };
      w.postMessage({ file: selected, model, scale: cut ? 1 : scale });
    } catch {
      fail('failed');
    }
  }
  return (
    <section className="space-y-5 rounded-2xl border border-zinc-300 bg-white p-4 sm:p-6 dark:border-zinc-700 dark:bg-zinc-900">
      <label className="block font-medium">
        {t('dropzone.choose')}
        <input
          className="mt-2 block w-full min-w-0 text-sm file:me-3 file:min-h-11 file:rounded-xl file:border-0 file:bg-violet-100 file:px-3 file:text-violet-900"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          multiple
          disabled={busy}
          onChange={(e) => {
            reset();
            setEstimate(0);
            setIndex(0);
            setFiles(Array.from(e.target.files ?? []));
          }}
        />
      </label>
      {!cut && (
        <div className="flex flex-wrap gap-3">
          <select
            aria-label={t('studio.model')}
            disabled={busy}
            className={button + ' bg-white dark:bg-zinc-900'}
            value={model}
            onChange={(e) => {
              reset();
              setEstimate(0);
              setModel(e.target.value as Model);
            }}
          >
            <option value="photo">{t('studio.photo')}</option>
            <option value="anime">{t('studio.art')}</option>
          </select>
          {[2, 4].map((v) => (
            <button
              key={v}
              disabled={busy}
              className={button + ' aria-pressed:bg-violet-100 aria-pressed:text-violet-950'}
              aria-pressed={scale === v}
              onClick={() => {
                if (scale !== v) {
                  reset();
                  setScale(v);
                }
              }}
            >
              ×{v}
            </button>
          ))}
        </div>
      )}
      <p className="text-sm text-zinc-700 dark:text-zinc-300">
        {t('studio.load', { size: modelMB[model], runtime: 22 })}
      </p>
      {file && (
        <div className="space-y-3">
          <p className="wrap-anywhere">
            <bdi>{file.name}</bdi> ({index + 1}/{files.length})
          </p>
          {estimate > 0 && !output && <p>{t('studio.time', { seconds: estimate })}</p>}
          <div className="flex flex-wrap gap-2">
            {busy ? (
              <button className={button} onClick={stop}>
                {t('convert.cancel')}
              </button>
            ) : (
              !output && (
                <button className={primary} onClick={() => start()}>
                  {cut ? t('studio.cut') : t('studio.up')}
                </button>
              )
            )}
            {!busy &&
              files.length > 1 &&
              files.map((f, i) => (
                <button
                  key={i}
                  className={button + ' aria-pressed:bg-violet-100 aria-pressed:text-violet-950'}
                  aria-label={f.name}
                  aria-pressed={i === index}
                  onClick={() => {
                    if (i !== index) {
                      setEstimate(0);
                      setIndex(i);
                      setOutput(null);
                      setProblem(null);
                    }
                  }}
                >
                  {i + 1}
                </button>
              ))}
          </div>
        </div>
      )}
      {progress !== null && (
        <div role="status">
          {t('studio.working')} {Math.round(progress)}%
          <progress
            className="progress w-full"
            aria-label={t('convert.progressLabel')}
            value={progress}
            max={100}
          />
        </div>
      )}
      {problem && (
        <p role="alert">{problem === 'limit' ? t('studio.limit') : t('studio.failed')}</p>
      )}
      {output && file && (
        <Editor
          next={
            index + 1 < files.length
              ? () => {
                  setIndex(index + 1);
                  start(files[index + 1]);
                }
              : undefined
          }
          cut={cut}
          output={output}
          name={file.name}
        />
      )}
    </section>
  );
}

function Editor({
  cut,
  output,
  name,
  next,
}: {
  next: (() => void) | undefined;
  cut: boolean;
  output: Result;
  name: string;
}) {
  const t = useTranslations();
  const canvas = useRef<HTMLCanvasElement>(null);
  const mask = useRef<HTMLCanvasElement | null>(null);
  const [split, setSplit] = useState(50);
  const [restore, setRestore] = useState(false);
  const [radius, setRadius] = useState(25);
  const [bg, setBg] = useState('#ffffff');
  const [solid, setSolid] = useState(false);
  const [failed, setFailed] = useState(false);
  const { image, result } = output;
  const { width, height } = result;
  function paint() {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !mask.current) return;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask.current, 0, 0);
    ctx.globalCompositeOperation = 'destination-over';
    if (solid) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  function reset() {
    const layer = document.createElement('canvas');
    layer.width = width;
    layer.height = height;
    layer.getContext('2d')?.drawImage(result, 0, 0);
    mask.current = layer;
    paint();
  }
  useEffect(() => {
    if (cut) reset();
    return () => {
      mask.current = null;
    };
    // Initialize a fresh mask only for a new result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [output]);
  useEffect(() => {
    if (cut) {
      paint();
      return;
    }
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(result, 0, 0);
    const x = Math.round((width * split) / 100);
    if (x) ctx.clearRect(0, 0, x, height);
    if (x) ctx.drawImage(image, 0, 0, (image.width * split) / 100, image.height, 0, 0, x, height);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solid, bg, split, output]);
  const [cursor, setCursor] = useState({ x: Math.floor(width / 2), y: Math.floor(height / 2) });
  const last = useRef<{ x: number; y: number } | null>(null);
  /** A dot, or a line from the last point: a fast move only reports a few points. */
  function dab(x: number, y: number, from = { x, y }) {
    const ctx = mask.current?.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = restore ? 'source-over' : 'destination-out';
    ctx.beginPath();
    ctx.lineWidth = radius * 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    paint();
  }
  function brush(e: PointerEvent<HTMLCanvasElement>) {
    if (!cut) return;
    if (e.type === 'pointerdown') {
      e.currentTarget.setPointerCapture(e.pointerId);
      last.current = null;
    }
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const point = brushPoint(
      e.clientX,
      e.clientY,
      width,
      height,
      e.currentTarget.getBoundingClientRect(),
    );
    setCursor(point);
    dab(point.x, point.y, last.current ?? point);
    last.current = point;
  }
  function save(type: string, advance = false) {
    const src = canvas.current;
    if (!src) return;
    const target = document.createElement('canvas');
    if (!cut) {
      target.width = width;
      target.height = height;
      target.getContext('2d')?.drawImage(result, 0, 0);
    }
    (cut ? src : target).toBlob(
      (blob) => {
        if (!blob) {
          setFailed(true);
          return;
        }
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download =
          baseName(name) + '-' + (cut ? 'cutout' : 'upscaled') + '.' + blob.type.split('/')[1];
        link.click();
        if (advance) next?.();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      },
      'image/' + type,
      0.95,
    );
  }
  return (
    <div className="space-y-4">
      <p role="status" dir="ltr">
        {image.width} × {image.height} → {width} × {height} px
      </p>
      <div
        className="relative overflow-hidden rounded-lg bg-zinc-200"
        style={{
          backgroundImage: 'repeating-conic-gradient(#ccc 0 25%,#eee 0 50%)',
          backgroundSize: '24px 24px',
        }}
      >
        <canvas
          ref={canvas}
          width={width}
          height={height}
          aria-label={cut ? t('studio.cut') : t('studio.up')}
          className={cut ? 'w-full cursor-crosshair touch-none' : 'w-full'}
          onPointerDown={brush}
          onPointerMove={brush}
        />
        {cut && (
          <span
            className="pointer-events-none absolute rounded-full border border-white ring-1 ring-black"
            style={{
              left: ((cursor.x - radius) / width) * 100 + '%',
              top: ((cursor.y - radius) / height) * 100 + '%',
              width: ((2 * radius) / width) * 100 + '%',
              height: ((2 * radius) / height) * 100 + '%',
            }}
          />
        )}
      </div>
      {cut ? (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <button
              className={button + ' aria-pressed:bg-violet-100 aria-pressed:text-violet-950'}
              aria-pressed={!restore}
              onClick={() => setRestore(false)}
            >
              {t('studio.erase')}
            </button>
            <button
              className={button + ' aria-pressed:bg-violet-100 aria-pressed:text-violet-950'}
              aria-pressed={restore}
              onClick={() => setRestore(true)}
            >
              {t('studio.restore')}
            </button>
            <label>
              {t('studio.brush')}{' '}
              <input
                type="range"
                min="1"
                max={Math.max(100, width / 5)}
                value={radius}
                onChange={(e) => setRadius(+e.target.value)}
              />
            </label>
            <button className={button} onClick={reset}>
              {t('settings.reset')}
            </button>
          </div>
          <details>
            <summary className="py-3">{t('studio.keyboard')}</summary>
            <div dir="ltr" className="flex flex-wrap items-center gap-3">
              {(['x', 'y'] as const).map((axis) => (
                <label key={axis}>
                  {axis.toUpperCase()}{' '}
                  <input
                    type="range"
                    min={0}
                    max={(axis === 'x' ? width : height) - 1}
                    value={cursor[axis]}
                    onChange={(event) => setCursor({ ...cursor, [axis]: +event.target.value })}
                  />
                </label>
              ))}
              <button className={button} onClick={() => dab(cursor.x, cursor.y)}>
                {restore ? t('studio.restore') : t('studio.erase')}
              </button>
            </div>
          </details>
          <div className="flex flex-wrap items-center gap-3">
            <label>
              <input type="checkbox" checked={solid} onChange={(e) => setSolid(e.target.checked)} />{' '}
              {t('studio.color')}
            </label>
            <input
              aria-label={t('studio.color')}
              type="color"
              value={bg}
              onChange={(e) => {
                setSolid(true);
                setBg(e.target.value);
              }}
            />
          </div>
        </>
      ) : (
        <label className="block">
          {t('studio.compare')}
          <input
            dir="ltr"
            type="range"
            className="block min-h-11 w-full"
            min="0"
            max="100"
            value={split}
            onChange={(e) => setSplit(+e.target.value)}
          />
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {['png', 'webp'].map((type) => (
          <button key={type} className={primary} onClick={() => save(type)}>
            {t('card.downloadShort')} {type.toUpperCase()}
          </button>
        ))}
      </div>
      {next && (
        <button className={button} onClick={() => save('png', true)}>
          {t('studio.next')}
        </button>
      )}
      {failed && <p role="alert">{t('studio.failed')}</p>}
    </div>
  );
}
