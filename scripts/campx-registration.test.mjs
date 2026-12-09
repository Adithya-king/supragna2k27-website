import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { FEES } from '../src/data/festival.ts';

test('approved CampX destinations and per-person fees remain intact',async()=>{
 assert.deepEqual(FEES.map(({id,price})=>[id,price]),[['1-day',300],['2-days',500]]);
 const source=await readFile('src/pages/registration/Registration.tsx','utf8');
 for(const destination of ['https://vrsec.campx.in/sahe/events/public/register/b-HCbDtPbE','https://vrsec.campx.in/sahe/events/public/register/c-xjQ0g6TR'])assert(source.includes(destination));
});
test('QR artwork remains byte-identical to the independently decoded approved fixtures',async()=>{
 const fixtures=JSON.parse(await readFile('docs/audit/campx-qr-verification.json','utf8'));
 assert.equal(fixtures.length,2);
 for(const fixture of fixtures){
  const bytes=await readFile(fixture.file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),fixture.sha256);
  assert.equal(fixture.matchesApprovedDestination,true);
 }
});
