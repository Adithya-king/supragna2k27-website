import { Material, Mesh, type Object3D } from 'three';

/** Three.js renderer disposal does not detach shared material dispose listeners.
 * Own material instances per renderer; keep geometry and decoded texture sources shared.
 * clone() preserves all GLTF material values and map references, so appearance is unchanged.
 */
export function ownDragonMaterials(actor: Object3D): Set<Material> {
  const copies = new Map<Material, Material>();
  const own = (source: Material) => {
    let copy = copies.get(source);
    if (!copy) { copy = source.clone(); copies.set(source, copy); }
    return copy;
  };
  actor.traverse(node => {
    if (node instanceof Mesh) node.material = Array.isArray(node.material) ? node.material.map(own) : own(node.material);
  });
  return new Set(copies.values());
}
