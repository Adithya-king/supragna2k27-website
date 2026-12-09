import assert from 'node:assert/strict';
import test from 'node:test';
import { Group, Mesh, MeshPhysicalMaterial, BoxGeometry, Texture } from 'three';
import { ownDragonMaterials } from '../src/dragon/materialOwnership.ts';

test('renderer-owned material copies retain the original appearance and shared textures/geometry',()=>{
 const geometry=new BoxGeometry(),texture=new Texture();const original=new MeshPhysicalMaterial({color:0xd42a12,roughness:.42,metalness:.1,clearcoat:.2,map:texture});
 const root=new Group();const a=new Mesh(geometry,original),b=new Mesh(geometry,[original,original]);root.add(a,b);
 const owned=ownDragonMaterials(root);assert.equal(owned.size,1);assert.notEqual(a.material,original);assert.equal(a.material,b.material[0]);assert.equal(b.material[0],b.material[1]);
 assert.equal(a.geometry,geometry);assert.equal(a.material.map,texture);
 const source=original.toJSON(),copy=a.material.toJSON();delete source.uuid;delete copy.uuid;assert.deepEqual(copy,source);
});
test('disposing one renderer materials cannot dispose another renderer or the source material',()=>{
 const original=new MeshPhysicalMaterial(),left=new Group(),right=new Group();left.add(new Mesh(new BoxGeometry(),original));right.add(new Mesh(new BoxGeometry(),original));
 const a=ownDragonMaterials(left),b=ownDragonMaterials(right);let sourceDisposals=0,rightDisposals=0,ownDisposals=0;
 original.addEventListener('dispose',()=>sourceDisposals++);for(const m of b)m.addEventListener('dispose',()=>rightDisposals++);for(const m of a){m.addEventListener('dispose',()=>ownDisposals++);m.dispose();}
 assert.equal(ownDisposals,1);assert.equal(sourceDisposals,0);assert.equal(rightDisposals,0);
});
