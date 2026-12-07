const assert = require('node:assert/strict');
const M = require('../research-models.js');
const Core = require('../genesis-models.js');
const A = require('../research-archive.js');

const near = (a,b,tolerance=1e-12) => assert.ok(Math.abs(a-b) < tolerance, `${a} vs ${b}`);

const lattice = Core.lattice(3);
const distances = Core.bfs(lattice);
assert.deepEqual(M.beforeBoundary(lattice,distances,0,1,1), {boundaryStep:3,speed:null});
assert.deepEqual(M.beforeBoundary(lattice,distances,3,1,1), {boundaryStep:3,speed:1});
assert.equal(distances[lattice.nodes.findIndex(p=>p.join(',')==='1,0,0')],1);
assert.ok(Core.sweep().find(r=>r.rule==='axis').anisotropy>0);
assert.ok(Core.discover('cube',2).data.every(row=>row.step<2));
near(Core.invariant(Core.boost(2,3,1,.6)),Core.invariant([3,2,1]));

assert.deepEqual(M.graph(1,2,'ring').distances,[2,1,0,1,2]);
assert.deepEqual(M.graph(1,2,'grid').counts,[1,3,5]);
assert.equal(M.graph(1,2,'grid').effectiveDimension,null);
const grid = M.graph(3,4,'grid');
assert.equal(grid.boundary,4);
assert.ok(grid.counts.every((v,i)=>i===0 || v>=grid.counts[i-1]));
assert.equal(M.graph(3,4,'shortcut').distances.at(-1),1);
assert.equal(M.graph(3,4,'shortcut').effectiveDimension,null);
assert.throws(()=>M.graph(2,4,'ring'),RangeError);
assert.equal(M.causal(0,2).longestChain,2);
for (const seed of [0,42,431]) {
  const c = M.causal(seed,32);
  for (const [i,j] of c.links) {
    assert.ok(i<j && c.order[i][j]);
    assert.ok(!c.events.some((_,k)=>c.order[i][k] && c.order[k][j]));
  }
  for(let i=0;i<32;i++) for(let j=0;j<32;j++) for(let k=0;k<32;k++) {
    if(c.order[i][j] && c.order[j][k]) assert.ok(c.order[i][k]);
  }
  assert.ok(c.longestChain>=2 && c.longestChain<=32);
}

assert.equal(M.entropy(0),0);
assert.equal(M.entropy(1),0);
near(M.entropy(.5),1);
near(M.erasure(.3,300).joulesPerBit,2.870978885e-21,1e-29);
assert.throws(()=>M.erasure(.5,0),RangeError);
assert.equal(M.channel(.5).information,0);
assert.equal(M.channel(0).information,1);
assert.equal(M.channel(1).information,1);
near(M.entanglement(Math.PI/4,2).entropy,1);
assert.equal(M.entanglement(0,1).entropy,0);
for(const angle of [0,.2,Math.PI]) {
  const result=M.entanglement(.3,angle);
  result.marginal.forEach((p,i)=>near(p,result.reduced[i]));
}

near(M.observers(1,100),100/101);
assert.throws(()=>M.observers(0,0),RangeError);
near(M.posterior(.4,.4,.3,6,10),.3);
near(M.posterior(.4,.4,.3,4e8,1e9),.3,1e-6);
assert.throws(()=>M.posterior(0,1,.3,5,10),RangeError);
assert.equal(M.posterior(0,1,.3,10,10),1);
near(M.posterior(.4,.6,.3,0,0),.3);
assert.equal(M.wave(0,.5,1,0).group,null);
assert.ok(Math.abs(M.wave(2,.001,1,.3).error)<Math.abs(M.wave(2,1,1,.3).error));
assert.notEqual(M.wave(2,1,1,0).group,M.wave(2,1,1,Math.PI/4).group);
const q = 1.2, h = 1e-5;
near((M.wave(q+h,.3,1,0).discrete-M.wave(q-h,.3,1,0).discrete)/(2*h),M.wave(q,.3,1,0).group,1e-9);

const store = new Map([['genesis.records','[{"question":"old"}]']]);
global.localStorage = {getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
const now = new Date().toISOString();
const snapshot = {project:'I',experiment:'I03',params:{theta:45},seed:null,modelVersion:'2.1',
  metrics:{entropy:1},provenance:'synthetic',time:now};
A.saveSnapshot(snapshot);
assert.deepEqual(A.latest('I'),snapshot);
assert.equal(A.latest('C'),null);
assert.throws(()=>A.saveSnapshot({...snapshot,params:{apiKey:'example'}}));
const record={id:'1234567890abcdef',project:'I',question:'<img src=x onerror=alert(1)>',
  roleId:'professor',role:'AI',evidence:'',prompt:'p',response:'r',verdict:'v',assessment:'a',date:now,snapshot};
const backup=JSON.stringify({schemaVersion:1,records:[record]});
assert.equal(A.importRecords(backup).length,1);
assert.equal(A.importRecords(backup).length,1);
assert.throws(()=>A.importRecords(JSON.stringify({schemaVersion:2,records:[record]})));
assert.throws(()=>A.importRecords(JSON.stringify({schemaVersion:1,records:[record,record]})));
assert.throws(()=>A.importRecords(JSON.stringify({schemaVersion:1,records:[{...record,response:'different'}]})));
assert.throws(()=>A.importRecords(' '.repeat(A.maxBytes+1)));
assert.deepEqual(A.records(),[record]);
assert.equal(store.get('genesis.records'),'[{"question":"old"}]');
const storageKey = 'genesis.program.records.v1';
const prediction = '예측: A가 증가한다.\n반증: A가 일정하다.';
const withPrediction = {...record,id:'1234567890abcdee',prediction};
assert.throws(()=>A.serialize([{...record,prediction:17}]));
assert.throws(()=>A.serialize([{...record,prediction:'a'.repeat(100001)}]));
assert.equal(A.importRecords(A.serialize([withPrediction])).find(r=>r.id===withPrediction.id).prediction,prediction);
assert.equal(Object.hasOwn(A.records().find(r=>r.id===record.id),'prediction'),false);
for (const target of [A.maxBytes-1,A.maxBytes]) {
  const boundary = Array.from({length:11},(_,i)=>({
    ...withPrediction,id:'boundary-record-'+i,response:i<10?'한'.repeat(33000):''
  }));
  const used = Buffer.byteLength(A.serialize(boundary));
  boundary.at(-1).response='x'.repeat(target-used);
  const compact = A.serialize(boundary);
  assert.equal(Buffer.byteLength(compact),target);
  assert.ok(Buffer.byteLength(JSON.stringify(JSON.parse(compact),null,2))>A.maxBytes);
  A.update(()=>boundary);
  assert.equal(store.get(storageKey),compact);
  store.delete(storageKey);
  assert.deepEqual(A.importRecords(compact),boundary);
  assert.throws(()=>A.importRecords(compact+' '.repeat(A.maxBytes-target+1)));
  assert.equal(store.get(storageKey),compact);
}
console.log('PASS: GENESIS v2.1 numerical cases, archive schema, idempotent import, conflict rollback, and legacy storage');
