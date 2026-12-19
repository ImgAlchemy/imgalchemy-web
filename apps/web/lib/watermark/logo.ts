/** The logo chosen on the watermark page: kept in this browser only, never sent anywhere. */
export interface Logo {
  id: string;
  name: string;
  blob: Blob;
}

const DATABASE = 'imgalchemy';
const STORE = 'watermark';
const KEY = 'logo';

let current: Logo | null = null;

/** Runs one request on the store; null when the browser has no storage to give (private mode). */
async function withStore<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T | null> {
  try {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(DATABASE, 1);
      open.onupgradeneeded = () => open.result.createObjectStore(STORE);
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => reject(open.error);
    });
    try {
      return await new Promise<T>((resolve, reject) => {
        const transaction = db.transaction(STORE, mode);
        const request = action(transaction.objectStore(STORE));
        transaction.oncomplete = () => resolve(request.result);
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      db.close();
    }
  } catch {
    return null;
  }
}

export const currentLogo = () => current;

/** The logo of the last visit, if any. */
export async function loadLogo(): Promise<Logo | null> {
  if (current) return current;
  const stored = (await withStore('readonly', (s) => s.get(KEY))) as Partial<Logo> | null;
  if (current) return current;
  if (stored?.blob instanceof Blob && typeof stored.id === 'string') {
    current = { id: stored.id, name: String(stored.name ?? ''), blob: stored.blob };
  }
  return current;
}

export async function saveLogo(file: File): Promise<Logo> {
  current = { id: crypto.randomUUID(), name: file.name, blob: file };
  const logo = current;
  await withStore('readwrite', (s) => s.put(logo, KEY));
  return logo;
}

export async function removeLogo(): Promise<void> {
  current = null;
  await withStore('readwrite', (s) => s.delete(KEY));
}
