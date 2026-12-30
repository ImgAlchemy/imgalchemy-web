'use client';

import { hideAreas } from 'imgalchemy/tools';
import { LoaderCircle, Plus, Trash2, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type KeyboardEvent, type PointerEvent, useEffect, useId, useRef, useState } from 'react';

import {
  type Area,
  type AreaPoint,
  type Corner,
  DEFAULT_HIDE,
  NEW_AREA,
  areaBetween,
  moveArea,
  resizeArea,
} from '@/lib/areas.ts';
import { type QueueItem, useQueue } from '@/lib/store.ts';

import { HideSettings } from './BlurControls.tsx';
import { useImageUrl } from './CompareView.tsx';

/** The preview is drawn at this size at most: hiding follows every move. */
const PREVIEW_SIDE = 1200;
/** An arrow key moves an area by this part of the image. */
const KEY_STEP = 0.01;

const CORNERS: Record<Corner, string> = {
  nw: '-top-4 -left-4 cursor-nwse-resize',
  ne: '-top-4 -right-4 cursor-nesw-resize',
  sw: '-bottom-4 -left-4 cursor-nesw-resize',
  se: '-right-4 -bottom-4 cursor-nwse-resize',
};

const ARROWS: Record<string, readonly [number, number]> = {
  ArrowLeft: [-KEY_STEP, 0],
  ArrowRight: [KEY_STEP, 0],
  ArrowUp: [0, -KEY_STEP],
  ArrowDown: [0, KEY_STEP],
};

type Drag =
  | { kind: 'draw'; from: AreaPoint; drawn: Area | null }
  | { kind: 'move' | Corner; from: AreaPoint; index: number; area: Area };

/** Full-screen choice of what to hide in one image: drawn, moved and resized on the result. */
export function AreaEditor({ item, onClose }: { item: QueueItem; onClose: () => void }) {
  const t = useTranslations();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const spec = useQueue((s) => s.transform.hide) ?? DEFAULT_HIDE;
  const setAreas = useQueue((s) => s.setAreas);
  const others = useQueue((s) => s.items.length) - 1;
  const image = useImageUrl(item.file, item.format, item.previewUrl !== null, item.page);
  const [original, setOriginal] = useState<ImageData | null>(null);
  const [areas, change] = useState<readonly Area[]>(item.areas ?? []);
  const [selected, select] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [everywhere, setEverywhere] = useState(false);

  useEffect(() => dialog.current?.showModal(), []);

  const load = (img: HTMLImageElement) => {
    const scale = Math.min(1, PREVIEW_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);
    setOriginal(ctx.getImageData(0, 0, width, height));
  };

  const drawn = drag?.kind === 'draw' ? drag.drawn : null;
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!original || !ctx) return;
    const { width, height } = original;
    const shown = { width, height, data: original.data.slice() };
    hideAreas(shown, drawn ? [...areas, drawn] : areas, spec);
    ctx.putImageData(new ImageData(shown.data, width, height), 0, 0);
  }, [original, areas, drawn, spec]);

  const replace = (index: number, area: Area) =>
    change((all) => all.map((a, i) => (i === index ? area : a)));
  const add = (area: Area) => {
    change([...areas, area]);
    select(areas.length);
  };
  const remove = (index: number) => {
    change(areas.filter((_, i) => i !== index));
    select(null);
    addButton.current?.focus();
  };

  const pointOf = (event: PointerEvent): AreaPoint => {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || drag) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const target = event.target as HTMLElement;
    const holder = target.closest<HTMLElement>('[data-area]');
    const index = holder ? Number(holder.dataset.area) : -1;
    const area = areas[index];
    const from = pointOf(event);
    if (!area) {
      select(null);
      setDrag({ kind: 'draw', from, drawn: null });
      return;
    }
    select(index);
    setDrag({ kind: (target.dataset.corner as Corner | undefined) ?? 'move', from, index, area });
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!drag) return;
    const to = pointOf(event);
    if (drag.kind === 'draw') {
      setDrag({ ...drag, drawn: areaBetween(drag.from, to) });
      return;
    }
    const dx = to.x - drag.from.x;
    const dy = to.y - drag.from.y;
    replace(
      drag.index,
      drag.kind === 'move' ? moveArea(drag.area, dx, dy) : resizeArea(drag.area, drag.kind, dx, dy),
    );
  };
  const onPointerUp = () => {
    if (drag?.kind === 'draw' && drag.drawn) add(drag.drawn);
    setDrag(null);
  };
  const onKeyDown = (event: KeyboardEvent, index: number, area: Area) => {
    const arrow = ARROWS[event.key];
    if (arrow) {
      event.preventDefault();
      const [dx, dy] = arrow;
      replace(index, event.shiftKey ? resizeArea(area, 'se', dx, dy) : moveArea(area, dx, dy));
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      remove(index);
    }
  };

  const ready = original !== null;
  const apply = () => {
    const ids = everywhere ? useQueue.getState().items.map((i) => i.id) : [item.id];
    setAreas(ids, areas);
    dialog.current?.close();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 ps-4 pe-2 dark:border-zinc-800">
          <h2 id={`${id}-title`} className="min-w-0 truncate py-3 text-base font-semibold">
            {t('areas.title')} <bdi className="font-normal">{item.file.name}</bdi>
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('areas.cancel')}
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 focus-visible:outline-offset-0 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 bg-zinc-100 p-5 dark:bg-zinc-900">
          <div className="[container-type:size] grid size-full place-items-center">
            {image.url && !ready && (
              // Only read to draw the preview: what is on screen is the canvas.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image.url}
                alt=""
                className="sr-only"
                onLoad={(e) => load(e.currentTarget)}
                onError={image.onError}
              />
            )}
            {image.failed ? (
              <p role="alert" className="max-w-sm text-center text-sm">
                {t('areas.failed')}
              </p>
            ) : (
              !ready && (
                <LoaderCircle className="size-8 motion-safe:animate-spin" aria-hidden="true" />
              )
            )}
            {ready && (
              // Pointer only: the keyboard has "Add an area" and the areas themselves.
              <div
                ref={stage}
                dir="ltr"
                data-testid="area-stage"
                className="relative cursor-crosshair touch-none select-none"
                style={{
                  width: `min(100cqw, 100cqh * ${original.width / original.height})`,
                  aspectRatio: `${original.width} / ${original.height}`,
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={() => setDrag(null)}
              >
                <canvas
                  ref={canvas}
                  width={original.width}
                  height={original.height}
                  role="img"
                  aria-label={t('areas.preview')}
                  className="size-full"
                />
                {[...areas, ...(drawn ? [drawn] : [])].map((area, index) => (
                  <button
                    key={index}
                    type="button"
                    data-area={index}
                    aria-label={t('areas.area', {
                      number: index + 1,
                      left: area.x,
                      top: area.y,
                      width: area.width,
                      height: area.height,
                    })}
                    aria-describedby={`${id}-keys`}
                    onFocus={() => select(index)}
                    onKeyDown={(event) => onKeyDown(event, index, area)}
                    className={`absolute cursor-move border-2 border-white outline-2 focus-visible:outline-4 focus-visible:outline-offset-0 focus-visible:outline-accent ${
                      selected === index ? 'z-10 outline-accent' : 'outline-black/60'
                    }`}
                    style={{
                      left: `${area.x * 100}%`,
                      top: `${area.y * 100}%`,
                      width: `${area.width * 100}%`,
                      height: `${area.height * 100}%`,
                    }}
                  >
                    {selected === index &&
                      (Object.keys(CORNERS) as Corner[]).map((corner) => (
                        <span
                          key={corner}
                          data-corner={corner}
                          aria-hidden="true"
                          className={`absolute grid size-8 place-items-center ${CORNERS[corner]}`}
                        >
                          <span className="pointer-events-none size-3 rounded-full border-2 border-white bg-accent" />
                        </span>
                      ))}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <HideSettings />
          <p id={`${id}-keys`} className="text-xs text-zinc-600 dark:text-zinc-400">
            {t('areas.help')}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              ref={addButton}
              type="button"
              disabled={!ready}
              onClick={() => add(NEW_AREA)}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 px-3 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <Plus className="size-4" aria-hidden="true" />
              {t('areas.add')}
            </button>
            <button
              type="button"
              disabled={selected === null || !areas[selected]}
              onClick={() => selected !== null && remove(selected)}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 px-3 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {t('areas.remove')}
            </button>
            {others > 0 && (
              <label className="flex min-h-11 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={everywhere}
                  onChange={(e) => setEverywhere(e.target.checked)}
                  className="size-4 accent-violet-700"
                />
                {t('areas.everywhere')}
              </label>
            )}
            <button
              type="button"
              disabled={!ready}
              onClick={apply}
              className="ms-auto min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {t('areas.apply')}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
