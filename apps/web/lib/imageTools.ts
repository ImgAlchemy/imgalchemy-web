export type Model = 'u2netp' | 'photo' | 'anime';
export const modelMB = { u2netp: 4.6, photo: 4.9, anime: 2.5 };
export function estimateSeconds(width: number, height: number, model: Model) {
  const tiles = Math.ceil(width / 224) * Math.ceil(height / 224);
  return model === 'u2netp' ? 5 : tiles * (model === 'photo' ? 4 : 2);
}
export function brushPoint(x: number, y: number, width: number, height: number, box: DOMRect) {
  return {
    x: Math.round(((x - box.left) * width) / box.width),
    y: Math.round(((y - box.top) * height) / box.height),
  };
}
