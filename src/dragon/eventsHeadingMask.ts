import { canvas2d } from '../utils/canvas';
/** Glyph-shaped depth mask only; the visible/selectable heading stays HTML. */
export function headingDepthMask(heading: HTMLElement): HTMLCanvasElement | undefined {
  const box = heading.getBoundingClientRect();
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(box.width * 2); canvas.height = Math.ceil(box.height * 2);
  const ctx = canvas2d(canvas); if (!ctx) return;
  ctx.scale(2, 2); ctx.fillStyle = '#fff'; ctx.textBaseline = 'top';
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const style = getComputedStyle(node.parentElement!);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const range = document.createRange();
    for (let i = 0; i < (node.textContent?.length ?? 0); i++) {
      range.setStart(node, i); range.setEnd(node, i + 1);
      const rect = range.getBoundingClientRect();
      ctx.fillText(node.textContent![i], rect.left - box.left, rect.top - box.top);
    }
  }
  return canvas;
}
