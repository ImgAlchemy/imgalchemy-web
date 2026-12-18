export function pageNumbers(range: string, total: number) {
  if (!range.trim()) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set<number>();
  for (const part of range.split(',')) {
    const match = /^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part);
    if (!match) throw new RangeError();
    const first = Number(match[1]),
      last = Number(match[2] ?? first);
    if (first < 1 || last > total || first > last) throw new RangeError();
    for (let n = first; n <= last; n++) pages.add(n);
  }
  return [...pages].sort((a, b) => a - b);
}
