import worker from '../worker/index.js';
let assetCalls=0; const env={BUILD_SHA:'test-sha',ASSETS:{fetch:async()=>{assetCalls+=1;return new Response('asset')}}};
const visit=await worker.fetch(new Request('https://iamreyansh.online/api/visit',{method:'POST'}),env); if(visit.status!==204)throw new Error('Visit endpoint must be privacy-preserving and empty.');
const health=await worker.fetch(new Request('https://iamreyansh.online/api/health'),env); const body=await health.json(); if(health.status!==200||body.status!=='ok'||body.buildSha!=='test-sha'||!body.timestamp)throw new Error('Health endpoint contract failed.');
if(assetCalls!==0)throw new Error('API endpoints unexpectedly reached static assets.');
console.log('Verified privacy-preserving visit endpoint and health contract.');
