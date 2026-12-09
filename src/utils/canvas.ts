/** Canvas decoration is optional on restricted browsers and exhausted GPU processes. */
export function canvas2d(canvas: HTMLCanvasElement, options?: CanvasRenderingContext2DSettings) {
  try { return canvas.getContext('2d', options); } catch { return null; }
}
