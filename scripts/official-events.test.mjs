import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OFFICIAL_DEPARTMENTS as departments, OFFICIAL_CENTRAL_EVENTS as central, applyOfficialDepartment } from '../src/data/officialEvents.ts';
import { engineeringDepartmentsData } from '../src/data/engineeringDepartments.ts';
import { scienceDepartmentsData, managementDepartmentsData, artsCommerceDepartmentsData } from '../src/data/schoolsData.ts';
import { CENTRAL_EVENTS } from '../src/data/festival.ts';
import { DOCUMENT_EVENT_GROUPS, DOCUMENT_EVENT_COUNT } from '../src/data/documentEvents.ts';
import { registrationContext } from '../src/data/registrationContext.ts';

test('the public catalogue contains all 47 document events with valid registration context', () => {
  const entries = DOCUMENT_EVENT_GROUPS.flatMap(group => group.events);
  assert.equal(DOCUMENT_EVENT_COUNT, 47);
  assert.equal(new Set(entries.map(({event}) => event.id)).size, 47);
  assert.equal(new Set(entries.map(({event}) => event.sourceDocument)).size, 9);
  for (const {event, registrationHref} of entries) {
    assert(event.sourceDocument);
    assert.equal(registrationContext(new URLSearchParams(registrationHref.split('?')[1])).invalid, false);
  }
  assert(!entries.some(({event}) => event.id === 'e-revive'));
});

test('all nine supplied documents are represented with complete event lists', () => {
  const expected = { mba: ['Corporate Chanakya', 'What’s Your Worth', 'Market Mania', 'Next-Gen Manager', 'University Premier League (IPL Auction)', 'Chitralahari'], mca: ['MedhaX', 'Debug Quest', 'Code Storm', 'StartUp Spark'], ce: ['Bridge It', 'Seismic Table', 'Auto CAD', 'CIVIL QUEST'], eee: ['Circuit Warriors', 'IOT Race to Innovation', 'The Mystery Quest', 'Lens & Legends'], eie: ['CIRCUITRIX', 'REVERSE X', 'TECH RUSH', 'REEL ROULETTE'], ece: ['Vidya Circuit', 'Brain Bid', 'Bit Blitz', 'Puzzle Pursuit'], me: ['Technical Quiz', '2D Drafting (AutoCAD)', 'Screw It', 'JAM (Just A Minute)', 'Lathe War'] };
  for (const [id,names] of Object.entries(expected)) assert.deepEqual(departments[id].events.map(e=>e.name),names);
  const events=[...Object.values(departments).flatMap(d=>d.events),...Object.values(central)];
  assert.equal(events.length,47);
  assert.equal(new Set(events.map(e=>e.sourceDocument)).size,9);
  assert.equal(new Set(events.map(e=>e.id)).size,47);
  for(const e of events){
    if (!/^(ce|eee|eie|ece|mba|ac)-/.test(e.id) && !['gatequest', 'pitchcraft'].includes(e.id)) {
      assert.equal(e.schedule,'To be announced');
      assert.equal(e.venue,'To be announced');
    }
    assert.equal(e.prizePool,'To be announced');
    for(const c of e.coordinators) assert(!c.contact || /^[6-9]\d{9}$/.test(c.contact),`${e.id}: malformed coordinator phone`);
  }
});

test('document-specific eligibility, timing and contest limits remain intact', () => {
  assert.equal(central.gatequest.eligibility,'ECE, EIE and EEE students');
  assert.match(central.gatequest.about,/locked in a room/);
  assert.match(central.gatequest.rules.join(' '),/time penalty/);
  const robot=central['robo-war'].rules.join(' ');
  for(const phrase of ['55 × 55 × 60','45 kg','0.6','24 V','30 seconds','three seconds','50-point','two minutes'])assert(robot.includes(phrase),phrase);
  assert.match(departments.eee.events[3].rules.join(' '),/8-10 minutes/);
  assert.match(departments.eee.events[3].rules.join(' '),/60-90 minutes/);
  assert.equal(departments.mba.events.filter(e=>e.format==='Formal').length,4);
  assert.equal(departments.mba.events.filter(e=>e.format==='Informal').length,2);
  assert.equal(departments.eee.events[2].awards,'First prize only');
  assert.equal(departments.eie.events[0].coordinators[0].contact,'7661004666');
  assert.equal(departments.ce.events[2].eligibility,'Civil, Mechanical and Electrical students');
  for(const e of [...departments.me.events,central['robo-war']])assert.equal(e.eligibility,'Open to all students');
});

test('official replacements retain departments and leave unrelated events unchanged', () => {
  const untouched={id:'ai',events:[{id:'ai-old'}]};
  assert.equal(applyOfficialDepartment(untouched),untouched);
  const original={id:'me',code:'ME',events:[{id:'old'}]};
  const updated=applyOfficialDepartment(original);
  assert.equal(updated.id,'me');assert.equal(updated.code,'ME');assert.equal(updated.events.length,5);
  assert.deepEqual(original.events,[{id:'old'}]);
});

test('the actual public school and central exports use the supplied lists', () => {
  const actual=[...engineeringDepartmentsData,...scienceDepartmentsData,...managementDepartmentsData,...artsCommerceDepartmentsData];
  for(const [id,official] of Object.entries(departments))assert.equal(actual.find(d=>d.id===id)?.events,official.events,`${id}: public data must use the official list`);
  assert.equal(engineeringDepartmentsData.reduce((n,d)=>n+d.events.length,0),34);
  assert.equal(scienceDepartmentsData.reduce((n,d)=>n+d.events.length,0),7);
  assert.equal(managementDepartmentsData[0].events.length,6);
  assert.equal(CENTRAL_EVENTS.length,7);
  assert.equal(CENTRAL_EVENTS.find(e=>e.id==='gatequest').eligibility,central.gatequest.eligibility);
  assert.deepEqual(CENTRAL_EVENTS.find(e=>e.id==='robo-war').rules,central['robo-war'].rules);
});


test('Civil Engineering publishes the updated PDF schedules, venues and eligibility', () => {
  const expected = [
    ['ce-1', '19 February 2027, 11:30 AM & 20 February 2027, 2:00 PM', 'Transportation Lab', 'Students from all branches'],
    ['ce-2', '19 February 2027, 2:30 PM & 20 February 2027, 2:30 PM', 'Strength of Materials Lab', 'Students from all branches'],
    ['ce-3', '20 February 2027, 11:30 AM', 'CE-105', 'Civil, Mechanical and Electrical students'],
    ['ce-4', '20 February 2027, 9:30 AM', 'CE-217', 'Civil Engineering students'],
  ];
  const actual = engineeringDepartmentsData.find(d => d.id === 'ce').events;
  assert.deepEqual(actual.map(e => [e.id, e.schedule, e.venue, e.eligibility]), expected);
  for (const e of actual) {
    assert.equal(e.sourceDocument, 'LIST OF EVENTS FOR SUPRAGNA.pdf');
    assert.equal(e.teamSize, 'To be announced');
  }
});


test('December documents publish all EEE, EIE, ECE and central schedules', () => {
 const expected = {
  'eee-1': ['19 February 2027, 11:00 AM', 'Room 210 B'],
  'eee-2': ['20 February 2027, 11:00 AM', 'Room 210 B'],
  'eee-3': ['19 February 2027, 2:00 PM', 'Room 210 A'],
  'eee-4': ['20 February 2027, 2:00 PM', 'Room 210 A'],
  'eie-1': ['19 February 2027, 3:00 PM - 4:30 PM', 'EIE-429, VL Dutt Block'],
  'eie-2': ['20 February 2027, 10:00 AM - 11:00 AM', 'EIE-450B, VL Dutt Block'],
  'eie-3': ['20 February 2027, 11:30 AM - 1:00 PM', 'EIE-424 Seminar Hall, VL Dutt Block'],
  'eie-4': ['19 February 2027, 2:00 PM - 3:00 PM', 'EIE-424 Seminar Hall, VL Dutt Block'],
  'ece-1': ['19 February 2027, 10:30 AM - 11:30 AM', 'ECE-329'],
  'ece-2': ['19 February 2027, 11:30 AM - 12:30 PM', 'ECE-309A'],
  'ece-3': ['19 February 2027, 12:00 PM - 1:00 PM', 'ECE-309B'],
  'ece-4': ['19 February 2027, 2:00 PM - 3:00 PM', 'ECE-310'],
  gatequest: ['19 February 2027, 11:00 AM - 12:30 PM', 'ECE-324'],
  pitchcraft: ['19 February 2027, 11:30 AM - 1:30 PM', 'EIE-433, VL Dutt Block'],
 };
 const all=[...Object.values(departments).flatMap(d=>d.events),...Object.values(central)];
 for(const [id,facts] of Object.entries(expected)) {const e=all.find(e=>e.id===id);assert.deepEqual([e.schedule,e.venue],facts,id);}
 assert.equal(departments.ece.events[1].teamSize,'1-2 members');
 assert(!departments.ece.events[1].rules.join(' ').includes('exactly two'));
 assert.equal(departments.eie.events[0].eligibility,'ECE, EIE and EEE students');
 for(const e of departments.eie.events.slice(1)) assert.equal(e.eligibility,'All UG branches');
 assert.equal(central.gatequest.coordinators.filter(c=>c.role==='Faculty coordinator').length,2);
 assert.equal(departments.eie.events[3].coordinators.length,3);
 assert.equal(departments.ece.events[2].coordinators[1].contact,'8249387167');
});


test('10 December documents supply Arts, Management and approved CSE facts', () => {
  const arts=departments['arts-commerce-dept'].events;
  assert.deepEqual(arts.map(e=>[e.name,e.schedule,e.venue]),[
    ['Pictionary','20 February 2027, 11:30 AM','CE-104'],
    ['THINK CREATE WIN','20 February 2027, 11:30 AM','CE-105'],
    ['The Missing File','20 February 2027, 11:30 AM','CE-106'],
  ]);
  assert.deepEqual(arts.map(e=>e.coordinators[0].contact),['9618306661','9618306661','9656520462']);
  assert.deepEqual(departments.mba.events.map(e=>e.venue),['ME 124','ME 304','ME 205','ME 305','ME 110','ME 205']);
  for(const e of departments.mba.events) assert.equal(e.schedule,`19 February 2027, ${e.id==='mba-6'?'2:00 PM':'11:30 AM'}`);
  assert.deepEqual(departments.cse.events.map(e=>e.name),['RAPID ML','MONOPOLY','CODE QUEST','WEBSITE REVAMP','AI ADVERTISEMENT DEVELOPMENT','IPL AUCTION','WHISPER CHALLENGE','CYBER MYSTERY','SUPRAGNA 2K27 SHOOT','TREASURE HUNT']);
  assert.deepEqual(departments.cse.events.map(e=>e.teamSize),['3-4 members','4 members','2-3 members','2-3 members','3-4 members','4-5 members','2 members','3-5 members','2-4 members','3-5 members']);
  for(const e of departments.cse.events){assert.equal(e.eligibility,'Students from all branches');assert.equal(e.schedule,'To be announced');assert.equal(e.venue,'To be announced');assert.deepEqual(e.coordinators,[]);assert(!e.rules.some(r=>r.includes('Before publishing:')));}
  assert.match(departments.cse.events[0].rules.join(' '),/hidden test file/);
  assert.match(departments.cse.events[1].about,/₹10 lakh/);
  assert.match(departments.cse.events[2].rules.join(' '),/25 minutes/);
  assert.match(departments.cse.events[8].about,/Day 2/);
});
