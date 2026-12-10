import test from 'node:test';import assert from 'node:assert/strict';
import {newCase,sha256,appendEvent,verifyCase,sniffFormat,geometry} from '../core.mjs';
import {pipeline,REPORT_SECTIONS,SPECIALISTS} from '../spec.mjs';
test('case import binds original bytes and metadata to the preserved source event',async()=>{const bytes=Buffer.from('52494646220000005745425056503820160000003001009d012a0100010001402625a400037000feff3d','hex');const c=newCase('Fixture');const image={id:'IMG-01',name:'fixture.jpg',width:20,height:20,mime:'image/webp',sha256:await sha256(bytes),size_bytes:bytes.length,data_url:'data:image/webp;base64,'+Buffer.from(bytes).toString('base64')};c.images=[image];const {data_url,...meta}=image;await appendEvent(c,'source_added',meta);assert.equal(await verifyCase(c),true);const altered=structuredClone(c);altered.images[0].width=30;await assert.rejects(()=>verifyCase(altered),/metadata differs/);const injected=structuredClone(c);injected.images[0].data_url='javascript:alert(1)';await assert.rejects(()=>verifyCase(injected),/encoding/);});
test('pipeline retains ten passes and eight actual specialist request slots',()=>{const steps=pipeline();assert.equal(steps.length,17);assert.equal(SPECIALISTS.length,8);assert.equal(REPORT_SECTIONS.length,26);assert.deepEqual([...new Set(steps.map(s=>s.pass))],Array.from({length:10},(_,i)=>i));assert.equal(steps.filter(s=>s.role).length,8);});

test('GIF parser accepts one complete frame and rejects animation and incomplete blocks',()=>{
 const one=Buffer.from('47494638396101000100800000000000ffffff2c00000000010001000002024401003b','hex');
 assert.equal(sniffFormat(one).mime,'image/gif');
 const second=Buffer.concat([one.subarray(0,-1),one.subarray(19,-1),one.subarray(-1)]);
 assert.throws(()=>sniffFormat(second),/Animated GIF/);
 assert.throws(()=>sniffFormat(one.subarray(0,-2)),/incomplete GIF/);
 const markerInsideData=Buffer.from(one);markerInsideData[31]=0x2c;
 assert.equal(sniffFormat(markerInsideData).mime,'image/gif');
});

test('PNG and WebP container checks reject animation and truncated chunks',()=>{
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aWQAAAAASUVORK5CYII=','base64');
 assert.equal(sniffFormat(png).mime,'image/png');
 const apngChunk=Buffer.from('000000086163544c000000020000000000000000','hex');
 const apng=Buffer.concat([png.subarray(0,33),apngChunk,png.subarray(33)]);
 assert.throws(()=>sniffFormat(apng),/Animated PNG/);
 assert.throws(()=>sniffFormat(png.subarray(0,-1)),/incomplete PNG/);
 const webp=Buffer.from('52494646220000005745425056503820160000003001009d012a0100010001402625a400037000feff3d','hex');
 assert.equal(sniffFormat(webp).mime,'image/webp');
 const vp8x=Buffer.from('565038580a00000002000000000000000000','hex');
 const animated=Buffer.concat([webp.subarray(0,12),vp8x,webp.subarray(12)]);animated.writeUInt32LE(animated.length-8,4);
 assert.throws(()=>sniffFormat(animated),/Animated WebP/);
 const frameChunk=Buffer.from('414e4d4600000000','hex'),frame=Buffer.concat([webp,frameChunk]);frame.writeUInt32LE(frame.length-8,4);
 assert.throws(()=>sniffFormat(frame),/Animated WebP/);
 assert.throws(()=>sniffFormat(webp.subarray(0,-1)),/incomplete WebP/);
});

test('case validation rejects unsupported events, dangling relationships, and malformed source IDs',async()=>{
 const bytes=Buffer.from('52494646220000005745425056503820160000003001009d012a0100010001402625a400037000feff3d','hex'),c=newCase('Fixture');
 const image={id:'IMG-01',name:'fixture.webp',width:20,height:20,mime:'image/webp',sha256:await sha256(bytes),size_bytes:bytes.length,data_url:'data:image/webp;base64,'+Buffer.from(bytes).toString('base64')};
 c.images=[image];const {data_url,...meta}=image;await appendEvent(c,'source_added',meta);
 const unknown=structuredClone(c);await appendEvent(unknown,'unsupported_event',{});await assert.rejects(()=>verifyCase(unknown),/Unsupported/);
 const missing=structuredClone(c);await appendEvent(missing,'relationship_revision',{id:'r',from:'missing',to:'also-missing',description:'x',classification:'USER_RECORDED_OBSERVATION'});await assert.rejects(()=>verifyCase(missing),/relationship/);
 const invalid=structuredClone(c);invalid.images[0].id='IMG-999';await assert.rejects(()=>verifyCase(invalid),/source ID/);
 const g=geometry([0,0,10,10],20,20),object={OBJECT_ID:'object1',IMAGE_ID:'IMG-01',ZONE:g.zones,COORDINATES:g,OBSERVED_DESCRIPTION:'Outline',VISIBLE_PARTS:'Outline',SURFACE_FEATURES:'UNKNOWN',ORIENTATION:'UNKNOWN',OCCLUSION:'UNKNOWN',CLASSIFICATION:'OBSERVATION',UNCERTAINTY:['VISIBLE'],EVIDENCE_REFERENCE:'IMG-01#sha256='+image.sha256};
 await appendEvent(c,'object_revision',object);await appendEvent(c,'object_revision',{...object,OBJECT_ID:'object2'});await appendEvent(c,'relationship_revision',{id:'r',from:'object1',to:'object2',description:'near',classification:'USER_RECORDED_OBSERVATION'});assert.equal(await verifyCase(c),true);
});
