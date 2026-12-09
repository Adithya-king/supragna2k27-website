import assert from 'node:assert/strict';
import test from 'node:test';
import { withDeadline, routeIdentity } from '../src/site/navigationReliability.ts';
import { canonicalUrl, SITE_URL, ROUTE_TITLES } from '../src/site/siteConfig.ts';
import { canvas2d } from '../src/utils/canvas.ts';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

test('stalled optional/route work is bounded without leaving rejected late promises unhandled',async()=>{
 await assert.rejects(withDeadline(new Promise(()=>{}),10),/timed out/);
 assert.equal(await withDeadline(Promise.resolve('ready'),50),'ready');
 await assert.rejects(withDeadline(Promise.reject(Error('network')),50),/network/);
 let reject;const late=new Promise((_,r)=>reject=r);await assert.rejects(withDeadline(late,5));reject(Error('late error'));await new Promise(r=>setTimeout(r,5));
});
test('canonical identity normalizes trailing slashes and excludes duplicate query/hash pages',()=>{
 assert.equal(SITE_URL,'https://supragna.in');
 for(const path of ['/events','/events/','/events?school=ce','/events/#details'])assert.equal(canonicalUrl(path),'https://supragna.in/events/');
 assert.equal(canonicalUrl('/'),'https://supragna.in/');assert.ok('schools' in ROUTE_TITLES);assert.ok(!('gallery' in ROUTE_TITLES));
 assert.notEqual(routeIdentity('/register','?pass=1-day'),routeIdentity('/register',''));
 assert.equal(routeIdentity('/register/','?pass=1-day'),routeIdentity('/register','?pass=1-day'));
});
test('Canvas2D exceptions and unavailable contexts return a safe decoration fallback',()=>{
 assert.equal(canvas2d({getContext(){throw Error('disabled')}}),null);
 assert.equal(canvas2d({getContext(){return null}}),null);
 const ctx={};assert.equal(canvas2d({getContext(){return ctx}}),ctx);
});
test('approved original dragon bytes are preserved',async()=>{
 const model=await readFile('public/models/red-chinese-dragon.glb');
 assert.equal(createHash('sha256').update(model).digest('hex'),'f4f7bd3aa4f2718ef37c211962ebff4e07ee59a718631b81a3a54d4a1b612839');
});
