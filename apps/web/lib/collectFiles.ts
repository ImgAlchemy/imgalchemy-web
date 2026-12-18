/**
 * Files from a drop, including the content of dropped folders (recursively). Uses the
 * File System entries API, available in all current browsers; falls back to `dataTransfer.files`.
 */
export async function filesFromDataTransfer(dataTransfer: DataTransfer): Promise<File[]> {
  const entries = [...dataTransfer.items]
    .filter((item) => item.kind === 'file')
    .map((item) => item.webkitGetAsEntry?.())
    .filter((entry): entry is FileSystemEntry => !!entry);

  if (entries.length === 0) return [...dataTransfer.files];
  const nested = await Promise.all(entries.map(readEntry));
  return nested.flat();
}

async function readEntry(entry: FileSystemEntry): Promise<File[]> {
  if (entry.isFile) {
    return new Promise((resolve) =>
      (entry as FileSystemFileEntry).file(
        (file) => resolve([file]),
        () => resolve([]),
      ),
    );
  }
  if (entry.isDirectory) {
    const reader = (entry as FileSystemDirectoryEntry).createReader();
    const children: FileSystemEntry[] = [];
    // readEntries returns at most ~100 entries per call: read until it returns none.
    for (;;) {
      const batch = await new Promise<FileSystemEntry[]>((resolve) =>
        reader.readEntries(resolve, () => resolve([])),
      );
      if (batch.length === 0) break;
      children.push(...batch);
    }
    const nested = await Promise.all(
      children.filter((c) => !c.name.startsWith('.')).map(readEntry),
    );
    return nested.flat();
  }
  return [];
}

/** Image files from a paste (Ctrl/Cmd+V): screenshots and copied files. */
export function filesFromClipboard(data: DataTransfer | null): File[] {
  if (!data) return [];
  return [...data.files];
}

/** The user is writing in a field: a paste belongs to it, not to the queue. */
export function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}
