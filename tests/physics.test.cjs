const assert=require('node:assert/strict'), P=require('../physics.js');
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
close(P.gamma(.6),1.25);close(P.velocity(.5,1),1);close(P.velocity(.5,.5),.8);
const x=P.lorentz(0,4,.6);close(x.t,-3);close(x.x,5);close(P.interval(x.t,x.x),-16);
for(const b of [-.95,-.6,0,.6,.95])for(const t of [-5,0,5])for(const x of [-4,0,4]){const z=P.lorentz(t,x,b);close(P.interval(t,x),P.interval(z.t,z.x));}
assert.equal(P.cone(2,3),false);assert.equal(P.cone(3,3),true);close(P.gravClock(2),Math.sqrt(.5));close(P.radius(1),2.953339382,1e-5);
const h=P.horizons();close(h.past,46.14,.04);close(h.future,16.68,.04);close(h.age,13.79,.04);assert.ok(h.hubble<h.future&&h.future<h.past);close(P.horizons(60).past/P.horizons(75).past,75/60);
close(P.photon(1000,50/(P.c/1000)),.166795958,1e-8);close(P.rocket(1000,50,4.4),86131007.01199475,.001);close(P.energy(.001)/3.6e6,24965421.6316,.1);
console.log('PASS: physics reference values and Lorentz invariance (45 cases)');
