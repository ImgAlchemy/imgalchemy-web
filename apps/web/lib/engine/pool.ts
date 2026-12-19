import { type Remote, transfer, wrap } from 'comlink';

import type { WorkerApi } from './local/worker.ts';
import { type ConvertRequest, type ConvertResult, EngineError } from './types.ts';

interface Slot {
  worker: Worker;
  api: Remote<WorkerApi>;
  busy: boolean;
}

interface Job {
  request: ConvertRequest;
  signal?: AbortSignal;
  resolve: (result: ConvertResult) => void;
  reject: (error: unknown) => void;
}

/** max(1, min(cores - 1, 4)): leave a core for the UI (section 7.2). */
export function poolSize(cores = globalThis.navigator?.hardwareConcurrency ?? 2): number {
  return Math.max(1, Math.min(cores - 1, 4));
}

export function abortError(): DOMException {
  return new DOMException('Conversion cancelled.', 'AbortError');
}

/**
 * A small pool of conversion workers, created on first use. Jobs wait in a FIFO queue.
 * Cancelling a running job terminates its worker (wasm can't be interrupted otherwise) and
 * replaces it.
 */
export class WorkerPool {
  private slots: Slot[] = [];
  private queue: Job[] = [];

  constructor(
    private readonly size = poolSize(),
    private readonly createWorker: () => Worker = () =>
      new Worker(new URL('./local/worker.ts', import.meta.url), {
        type: 'module',
        name: 'imgalchemy-codec',
      }),
  ) {}

  run(request: ConvertRequest, signal?: AbortSignal): Promise<ConvertResult> {
    if (signal?.aborted) return Promise.reject(abortError());
    return new Promise((resolve, reject) => {
      const job: Job = { request, signal, resolve, reject };
      signal?.addEventListener(
        'abort',
        () => {
          const index = this.queue.indexOf(job);
          if (index !== -1) {
            this.queue.splice(index, 1);
            reject(abortError());
          }
        },
        { once: true },
      );
      this.queue.push(job);
      this.pump();
    });
  }

  /** Terminates every worker (e.g. when leaving the page). */
  destroy(): void {
    for (const slot of this.slots) slot.worker.terminate();
    this.slots = [];
    for (const job of this.queue.splice(0)) job.reject(abortError());
  }

  private spawn(): Slot {
    const worker = this.createWorker();
    return { worker, api: wrap<WorkerApi>(worker), busy: false };
  }

  private pump(): void {
    while (this.queue.length > 0) {
      let slot = this.slots.find((s) => !s.busy);
      if (!slot && this.slots.length < this.size) {
        slot = this.spawn();
        this.slots.push(slot);
      }
      if (!slot) return;
      const job = this.queue.shift();
      if (job) this.start(slot, job);
    }
  }

  private start(slot: Slot, job: Job): void {
    slot.busy = true;
    const { request } = job;
    const transferables: Transferable[] = [request.input];
    if (request.bitmap) transferables.push(request.bitmap);
    if (request.edit?.mark) transferables.push(request.edit.mark.picture);

    let settled = false;
    const finish = () => {
      settled = true;
      job.signal?.removeEventListener('abort', onAbort);
      slot.busy = false;
      this.pump();
    };
    const onAbort = () => {
      if (settled) return;
      settled = true;
      // Kill the busy worker and put a fresh one in its place.
      slot.worker.terminate();
      const index = this.slots.indexOf(slot);
      if (index !== -1) this.slots.splice(index, 1);
      job.reject(abortError());
      this.pump();
    };
    job.signal?.addEventListener('abort', onAbort, { once: true });

    slot.api.convert(transfer(request, transferables)).then(
      (response) => {
        if (settled) return;
        finish();
        if (response.ok) job.resolve(response.result);
        else job.reject(new EngineError(response.code, response.message));
      },
      (error: unknown) => {
        // The worker itself failed (e.g. its script couldn't load).
        if (settled) return;
        finish();
        job.reject(
          new EngineError('INTERNAL', error instanceof Error ? error.message : String(error)),
        );
      },
    );
  }
}
