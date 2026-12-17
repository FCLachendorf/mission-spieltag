const fs=require('fs'),assert=require('assert'),browser=require('./check-browser-harness.cjs');
const roster=require('./penalty-roster.js'),{PenaltyMatch}=require('./matchday-engine.js');
const expected={chrissi:[6,7],florian:[3,10],jamie:[8,6],julio:[1,4],lauro:[9,8],lewin:[9,5],malte:[3,6],markus:[5,5],pierre:[8,9],marvin:[2,6],mauritz:[1,7],niklas:[8,10],patto:[8,7],phillip:[7,6],samuel:[10,10],simon:[4,8],soren:[8,9],timo:[5,3],tobi:[5,6],yannick:[2,10]};
for(const p of roster.players)assert.deepEqual([p.safety,p.power],expected[p.id]);
assert.equal(roster.get('pierre').keeping,7.8);assert.equal(roster.get('markus').height,1.67);
const lineup={selected:['chrissi','markus','pierre','jamie','samuel'],keeper:'markus'};
assert(roster.valid(lineup));assert(!roster.valid({...lineup,selected:lineup.selected.slice(0,4)}));
assert(!roster.valid({...lineup,keeper:'julio'}));assert(!roster.valid({...lineup,keeper:'nobody'}));
assert.deepEqual(roster.selection({selected:['markus','markus','nobody'],keeper:'nobody'}).selected,['markus']);
assert.equal(new Set(roster.order(lineup)).size,20);assert.deepEqual(roster.order(lineup).slice(0,5),lineup.selected);
for(let i=0;i<60;i++)assert.equal(roster.shooter(lineup,i).id,roster.order(lineup)[i%20]);
assert.deepEqual(roster.shotTuning('samuel'),roster.shotTuning('julio'));
for(const p of roster.players)assert.deepEqual(roster.shotTuning(p.id),roster.shotTuning('chrissi'));
assert.equal(roster.keeperTuning('pierre').reactionMs,roster.keeperTuning('markus').reactionMs);
const weak=roster.shotTuning('timo'),strong=roster.shotTuning('samuel'),target=roster.point(6);
const shoot=tuning=>{const m=new PenaltyMatch('classic',()=>.5);m.keeperCell=7;return m.shoot(6,true,{target,reach:30+Math.max(0,tuning.flightMs-180)*.07});};
assert.deepEqual(shoot(weak),shoot(strong));
const noAutoGoal=new PenaltyMatch('classic',()=>.5);assert(!noAutoGoal.shoot(6,false).goal);
assert(!PenaltyMatch.saves(null,7,{target:roster.point(7),reach:100}));
const defend=id=>{const m=new PenaltyMatch('classic',()=>.5);m.shoot(0,false);m.botPlan={cell:6,onTarget:true};return m.defend(7,{target:roster.point(6),reach:roster.keeperTuning(id).reach});};
assert.deepEqual(defend('markus'),defend('pierre'));
// Match ending remains paired in sudden death, with saved progress in both roles.
let seed=4;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let match=new PenaltyMatch('classic',random);
for(let i=0;i<12;i++){match.shoot(null,false);match=PenaltyMatch.restore(match.snapshot(),random);assert.equal(match.phase,'defend');match.botPlan.onTarget=false;match.defend(null);assert.equal(match.result,null);match=PenaltyMatch.restore(match.snapshot(),random);assert.equal(match.phase,'shoot');}
match.keeperCell=14;match.shoot(0,true);assert.equal(match.result,null);match.botPlan.onTarget=false;match.defend(null);assert.equal(match.result,'home');
// The current browser flow includes the separate walk to the spot and results.
require('./check-finale-v101.cjs');
