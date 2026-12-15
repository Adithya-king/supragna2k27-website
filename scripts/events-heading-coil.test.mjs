import assert from 'node:assert/strict';
import {test} from 'node:test';
import {headingCoil,headingRelease,blendHeadingSpine} from '../src/dragon/eventsHeadingCoil.ts';
import {scrollBodyLength} from '../src/dragon/spineLength.ts';
test('Events heading pose adapts to all requested widths without collapsed or crossing samples',()=>{
 for(const viewport of [320,390,430,768,1024,1440,1920]){
  const width=Math.min(1200,viewport-40),box={left:(viewport-width)/2,top:220,width,height:viewport<768?94:110};
  const {points,width:body}=headingCoil(box,viewport);
  assert.equal(points.length,129);assert(body>0);
  for(let i=1;i<points.length;i++){assert(points[i].x>points[i-1].x);assert(Number.isFinite(points[i].z));}
  const length=points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-points[i].x,p.y-points[i].y,p.z-points[i].z),0);
  assert(Math.abs(length-scrollBodyLength(body))<1);
 }
});
test('scroll release is bounded, reversible and joins the existing flight exactly',()=>{
 const {points}=headingCoil({left:80,top:220,width:1100,height:110},1440);
 const flight=Array.from({length:93},(_,i)=>({x:i*4,y:600+i*3,z:0}));
 assert.equal(headingRelease(0,900),0);assert.equal(headingRelease(-20,900),0);assert.equal(headingRelease(900,900),1);
 assert.deepEqual(blendHeadingSpine(points,flight,0),points);
 assert.deepEqual(blendHeadingSpine(points,flight,1),flight);
 const sequence=[0,100,500,900,500,100,0].map(s=>headingRelease(s,900));assert.equal(sequence[1],sequence[5]);assert.equal(sequence[2],sequence[4]);
 const a=blendHeadingSpine(points,flight,headingRelease(584,900));const b=blendHeadingSpine(points,flight,headingRelease(585,900));
 assert(Math.hypot(a.at(-1).x-b.at(-1).x,a.at(-1).y-b.at(-1).y)<.1);
});
