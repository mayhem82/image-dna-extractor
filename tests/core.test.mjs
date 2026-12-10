import test from 'node:test';
import assert from 'node:assert/strict';
import {geometry,sniffFormat,newCase,appendEvent,verifyHistory,projectRecords,audit,validateObject,mireStatus} from '../core.mjs';

test('grid uses exclusive edges without leaking into neighbouring cells',()=>{
  assert.deepEqual(geometry([0,0,100,100],1000,1000).zones,['A1']);
  assert.deepEqual(geometry([900,900,1000,1000],1000,1000).zones,['J10']);
  assert.throws(()=>geometry([-1,0,100,100],1000,1000));
  assert.throws(()=>geometry([0,0,0,100],1000,1000));
});
test('file signature overrides a misleading extension',()=>{
  const bytes=Buffer.from('52494646220000005745425056503820160000003001009d012a0100010001402625a400037000feff3d','hex');
  assert.equal(sniffFormat(bytes).mime,'image/webp');
  assert.throws(()=>sniffFormat(new TextEncoder().encode('<svg>')));
});
test('revisions append without mutating earlier evidence and tampering is detected',async()=>{
  const c=newCase('Test','case1');
  await appendEvent(c,'object_revision',{OBJECT_ID:'O1',OBSERVED_DESCRIPTION:'Unreadable'});
  await appendEvent(c,'object_revision',{OBJECT_ID:'O1',OBSERVED_DESCRIPTION:'Correction'});
  assert.equal(c.events.length,2);
  assert.equal(c.events[0].payload.OBSERVED_DESCRIPTION,'Unreadable');
  assert.equal(projectRecords(c).objects[0].OBSERVED_DESCRIPTION,'Correction');
  assert.equal(await verifyHistory(c.events),true);
  c.events[0].payload.OBSERVED_DESCRIPTION='Altered';
  assert.equal(await verifyHistory(c.events),false);
});
test('ten notes do not bypass human review or missing object evidence',()=>{
  const c=newCase('Test','case1');c.images=[{id:'IMG-01'}];
  c.events=Array.from({length:10},(_,pass)=>({kind:'pass_revision',payload:{IMAGE_ID:'IMG-01',pass,findings:'AI proposal',status:'proposed'}}));
  const result=audit(c);
  assert.equal(result.status,'incomplete');assert.ok(result.issues.some(s=>s.includes('human review')));assert.ok(result.issues.some(s=>s.includes('no object records')));
});
test('object source references and coordinates must agree with preserved originals',()=>{
  const image={id:'IMG-01',width:1000,height:1000,sha256:'abc'};
  const geo=geometry([0,0,100,100],1000,1000);
  const record={OBJECT_ID:'O1',IMAGE_ID:image.id,ZONE:geo.zones,COORDINATES:geo,OBSERVED_DESCRIPTION:'A shape',VISIBLE_PARTS:'Outline',SURFACE_FEATURES:'UNKNOWN',ORIENTATION:'UNKNOWN',OCCLUSION:'None visible',CLASSIFICATION:'OBSERVATION',UNCERTAINTY:['VISIBLE'],EVIDENCE_REFERENCE:'IMG-01#sha256=abc'};
  assert.deepEqual(validateObject(record,[image]),[]);
  assert.ok(validateObject({...record,EVIDENCE_REFERENCE:'wrong'},[image]).length);
  assert.ok(validateObject({...record,ZONE:['B1']},[image]).length);
});

test('concurrent corrections serialize into one intact append-only chain',async()=>{const c=newCase('Concurrent');await Promise.all(Array.from({length:20},(_,n)=>appendEvent(c,'note',{n})));assert.equal(c.events.length,20);assert.equal(await verifyHistory(c.events),true);assert.deepEqual(c.events.map(e=>e.sequence),Array.from({length:20},(_,i)=>i+1));});
test('a later relationship invalidates an earlier final review',async()=>{const c=newCase('Final review');c.images=[{id:'IMG-01'}];await appendEvent(c,'pass_revision',{IMAGE_ID:'IMG-01',pass:9,findings:'Reviewed',status:'reviewed'});await appendEvent(c,'relationship_revision',{id:'R1',from:'A',to:'B',description:'Overlap'});assert.ok(audit(c).issues.some(s=>s.includes('predates')));});
test('report entries for one source cannot fill gaps in another source',async()=>{const c=newCase('Two sources');c.images=[{id:'IMG-01'},{id:'IMG-02'}];for(let index=0;index<26;index++)await appendEvent(c,'section_entry',{IMAGE_ID:'IMG-01',index,text:'UNKNOWN'});assert.ok(audit(c).issues.some(s=>s.includes('IMG-02: report section')));});
test('MIRE remains tied to its captured head when evidence changes during a request',async()=>{const c=newCase('MIRE');const head=(await appendEvent(c,'section_entry',{index:2,text:'Original'})).hash;const auth=await appendEvent(c,'mire_authorised',{forensic_head:head});await appendEvent(c,'section_entry',{index:2,text:'Later correction'});const result=await appendEvent(c,'mire_result',{forensic_head:head,authorisation_event:auth.id,text:'Interpretation of original'});assert.match(mireStatus(c,result),/Outdated/);assert.equal(result.payload.text,'Interpretation of original');assert.equal(await verifyHistory(c.events),true);const missing={payload:{}};assert.match(mireStatus(c,missing),/binding unavailable/);});
test('MIRE bookkeeping alone does not make a result outdated',async()=>{const c=newCase('MIRE');const head=(await appendEvent(c,'section_entry',{index:2,text:'Original'})).hash;await appendEvent(c,'mire_authorised',{forensic_head:head});const result=await appendEvent(c,'mire_result',{forensic_head:head});assert.match(mireStatus(c,result),/Current/);await appendEvent(c,'mire_authorised',{forensic_head:result.hash});assert.match(mireStatus(c,result),/Current/);});
