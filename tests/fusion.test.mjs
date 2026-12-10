import test from 'node:test';
import assert from 'node:assert/strict';
import {validateFusionResult,createServer} from '../server.mjs';
import {newCase,appendEvent,sha256} from '../core.mjs';

const images=[{id:'IMG-01',width:100,height:100},{id:'IMG-02',width:200,height:100}];
const valid={findings:'Proposed visual comparison',correspondences:[{source_a:{image_id:'IMG-01',bbox:[0,0,20,20],object_id:'UNKNOWN'},source_b:{image_id:'IMG-02',bbox:[10,0,40,20],object_id:'UNKNOWN'},evidence:'Similar outlines',perspective_uncertainty:'Viewpoint could differ',chronology_uncertainty:'UNKNOWN'}],remaining_work:[],needs_continuation:false};
test('fusion rejects unsupported sources, bounds, object links and missing continuation work',()=>{
 assert.equal(validateFusionResult(valid,images,[]),valid);
 assert.throws(()=>validateFusionResult({...valid,correspondences:[{...valid.correspondences[0],source_b:{image_id:'IMG-01',bbox:[0,0,1,1],object_id:'UNKNOWN'}}]},images,[]),/source mismatch/);
 assert.throws(()=>validateFusionResult({...valid,correspondences:[{...valid.correspondences[0],source_b:{image_id:'IMG-02',bbox:[0,0,201,1],object_id:'UNKNOWN'}}]},images,[]),/inside/);
 assert.throws(()=>validateFusionResult({...valid,correspondences:[{...valid.correspondences[0],source_a:{image_id:'IMG-01',bbox:[0,0,1,1],object_id:'invented'}}]},images,[]),/object mismatch/);
 assert.throws(()=>validateFusionResult({...valid,needs_continuation:true},images,[]),/incomplete/);
});
test('fusion sends both hash-verified originals and rejects altered bytes before a provider request',async()=>{
 const project=newCase('Fixture'), originals=[];
 for(let i=0;i<2;i++){
  const bytes=Buffer.from('52494646220000005745425056503820160000003001009d012a0100010001402625a400037000feff3d','hex');bytes[bytes.length-1]=i;const image={...images[i],mime:'image/webp',size_bytes:bytes.length,sha256:await sha256(bytes),data_url:'data:image/webp;base64,'+bytes.toString('base64')};
  originals.push(image);const {data_url,...metadata}=image;project.images.push(metadata);await appendEvent(project,'source_added',metadata);
 }
 const realFetch=globalThis.fetch;let calls=0,request,providerResult={...valid,needs_continuation:true,remaining_work:['Inspect obscured edge']};
 globalThis.fetch=async (url,options)=>{if(String(url).startsWith('https://api.openai.com/')){calls++;request=JSON.parse(options.body);return new Response(JSON.stringify({status:'completed',id:'test-only',model:'test-only',output:[{content:[{type:'output_text',text:JSON.stringify(providerResult)}]}]}),{status:200});}return realFetch(url,options);};
 const server=createServer({OPENAI_API_KEY:'test-only'});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const url='http://127.0.0.1:'+server.address().port+'/api/extract';
  const send=body=>realFetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const body={mode:'fusion',project,images:originals,previous_event_hash:null};
  const response=await send(body);assert.equal(response.status,200);const first=await response.json();assert.equal(first.result.findings,valid.findings);assert.equal(calls,1);
  assert.deepEqual(request.input[1].content.filter(c=>c.type==='input_image').map(c=>c.image_url),originals.map(i=>i.data_url));
  const altered=structuredClone(body);altered.images[1].data_url=originals[0].data_url;assert.equal((await send(altered)).status,400);assert.equal(calls,1);
  const event=await appendEvent(project,'fusion_result',{sources:originals.map(({id,sha256})=>({id,sha256})),forensic_head:project.events.at(-1).hash,previous_event_hash:null,...first},'AI_PROPOSED');
  providerResult=valid;const resumed=await send({...body,previous_event_hash:event.hash});assert.equal(resumed.status,200);assert.equal(calls,2);assert.match(request.input[1].content[0].text,/Inspect obscured edge/);
 }finally{globalThis.fetch=realFetch;await new Promise(resolve=>server.close(resolve));}
});
