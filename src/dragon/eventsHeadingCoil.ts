import type { RigPoint } from './rigPose';
import { fixedLengthSpine, scrollBodyLength } from './spineLength.ts';
export type HeadingBox = { left: number; top: number; width: number; height: number };
export function headingCoil(box: HeadingBox, viewport: number) {
  const cx = box.left + box.width * .46, cy = box.top + box.height / 2;
  // A broad open S honours the existing anatomical bend limits. A tight ellipse
  // is rejected by the rig and pushes the long neck out of the viewport.
  const half = Math.min(box.width * .38, viewport / 2 - 52);
  const rise = Math.min(box.height * .78, half * .23);
  const points = Array.from({ length: 129 }, (_, i) => {
    const u = i / 128;
    return { x: cx - half + 2 * half * u, y: cy + Math.sin(u * Math.PI * 2) * rise,
      z: -65 + Math.max(0, (u - .86) / .14) * 130 };
  });
  const length = points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-points[i].x,p.y-points[i].y,p.z-points[i].z),0);
  const width = length / 15.89386;
  return { points: fixedLengthSpine(points, scrollBodyLength(width)), width };
}
export function headingRelease(scroll: number, height: number) {
  const u = Math.max(0, Math.min(1, scroll / Math.max(240, height * .65)));
  return u * u * (3 - 2 * u);
}
export function blendHeadingSpine(coil: readonly RigPoint[], flight: readonly RigPoint[], blend: number): RigPoint[] {
  if (blend >= 1) return flight.map(p=>({...p}));
  return coil.map((p,i)=>{
    const index=i*(flight.length-1)/(coil.length-1),a=flight[Math.floor(index)],b=flight[Math.ceil(index)],t=index%1;
    return { x:p.x+(a.x+(b.x-a.x)*t-p.x)*blend, y:p.y+(a.y+(b.y-a.y)*t-p.y)*blend, z:p.z+(a.z+(b.z-a.z)*t-p.z)*blend };
  });
}


