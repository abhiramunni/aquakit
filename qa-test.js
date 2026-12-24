const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/aquakit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// defaults 60x30x36 sub5 free3: gross 64.8, depth 28, usable 50.4, weight 50.4+9*1.4=63
ok($('grossL').textContent==='64.8 L','gross '+$('grossL').textContent);
ok($('usableL').textContent==='50.4 L','usable '+$('usableL').textContent);
ok($('waterDepth').textContent==='28.0 cm','depth '+$('waterDepth').textContent);
ok($('weightKg').textContent==='63 kg','weight '+$('weightKg').textContent);
// stock: neon6*1.5=9 guppy4*3.2=12.8 cory3*5=15 total36.8 /50.4=73%
ok($('stockPoints').textContent==='36.8','points '+$('stockPoints').textContent);
ok($('stockCap').textContent==='50.4','cap '+$('stockCap').textContent);
ok($('fishCount').textContent==='13','fish '+$('fishCount').textContent);
ok($('stockPct').textContent.startsWith('73%'),'pct '+$('stockPct').textContent);
ok($('stockPct').textContent.includes('Well stocked'),'verdict');
ok($('heroVerdict').textContent.includes('50.4 L'),'hero litres');
ok($('heroVerdict').textContent.includes('73% stocked'),'hero pct');
// change 25% of 50.4=12.6L, buckets ceil(1.26)=2, cond 1.26->1.3ml
ok($('changeL').textContent==='12.6 L','changeL '+$('changeL').textContent);
ok($('buckets').textContent==='2','buckets '+$('buckets').textContent);
ok($('condMl').textContent==='1.3 ml','cond '+$('condMl').textContent);
// gear: flow 202-302, heater 75W, lumens 1008-1512, kwh (192+144+540)/1000*30=26.3 cost 210
ok($('filterFlow').textContent==='202–302 L/hour','flow '+$('filterFlow').textContent);
ok($('heaterW').textContent==='75 W','heater '+$('heaterW').textContent);
ok($('lightLm').textContent==='1,008–1,512 lumens','lumens '+$('lightLm').textContent);
ok($('powerCost').textContent.includes('₹210'),'cost '+$('powerCost').textContent);
ok($('statCost').textContent==='₹210','stat cost');
// tank visual: 13 fish
ok(d.querySelectorAll('#tankVis .fish').length===13,'vis fish '+d.querySelectorAll('#tankVis .fish').length);
ok(d.querySelectorAll('#speciesGrid .sp').length===10,'species cards');
ok(d.querySelectorAll('#guideGrid .sp').length===8,'guide cards');
ok(d.querySelectorAll('#guideList details').length===6,'guides');
ok(d.querySelectorAll('#cycleList .check').length===7,'cycle items');
ok(d.querySelectorAll('#routineList .check').length===6,'routine items');
ok($('cycleNote').textContent.includes('3 of 7'),'cycle note '+$('cycleNote').textContent);
ok(d.querySelectorAll('#testLog .logcard').length===2,'seed tests');
ok($('testLog').textContent.includes('Safe'),'seed test safe');
// add goldfish x2: +88 pts -> 124.8/50.4=248% overstocked
d.querySelector('[data-inc="goldfish"]').click();d.querySelector('[data-inc="goldfish"]').click();
ok($('stockPct').textContent.includes('Overstocked'),'overstocked '+$('stockPct').textContent);
ok($('fishCount').textContent==='15','fish15');
d.querySelector('[data-dec="goldfish"]').click();d.querySelector('[data-dec="goldfish"]').click();
ok($('stockPct').textContent.startsWith('73%'),'back to 73');
// schooling warning: neon 6 < min 8 shows warning
ok($('speciesGrid').textContent.includes('Keep 8+ together'),'school warning');
// preset 3ft: 90x38x46 gross=157.3 depth38 usable=129.96
d.querySelector('[data-preset="3"]').click();
ok($('len').value==='90','preset len');
ok($('usableL').textContent==='130.0 L','preset usable '+$('usableL').textContent);
ok($('heaterW').textContent==='150 W','preset heater '+$('heaterW').textContent);
// back to classic
d.querySelector('[data-preset="1"]').click();
ok($('usableL').textContent==='50.4 L','classic again');
// substrate slider to 0: depth33 usable59.4
$('substrate').value='0';fire($('substrate'));
ok($('usableL').textContent==='59.4 L','sub0 usable '+$('usableL').textContent);
$('substrate').value='5';fire($('substrate'));
// change pct 50 -> 25.2L, 3 buckets
$('changePct').value='50';fire($('changePct'));
ok($('changeL').textContent==='25.2 L','change50 '+$('changeL').textContent);
ok($('buckets').textContent==='3','buckets3');
$('changePct').value='25';fire($('changePct'));
// log change updates next due text (non-empty, contains weekday-ish)
$('logChange').click();
ok($('changeNote').textContent.includes('Last change logged'),'log change');
// add bad test: ammonia 0.5 -> Act today
$('tNh3').value='0.5';$('addTest').click();
ok(d.querySelectorAll('#testLog .logcard').length===3,'test added');
ok($('testLog').textContent.includes('Act today'),'act today pill');
// delete it
d.querySelector('[data-deltest="0"]').click();
ok(d.querySelectorAll('#testLog .logcard').length===2,'test deleted');
// cycle checkbox
const cb=d.querySelector('[data-cycle="3"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('cycleNote').textContent.includes('4 of 7'),'cycle 4of7 '+$('cycleNote').textContent);
// save tank + remove samples
$('saveTank').click();
ok(d.querySelectorAll('#tankShelf .tankcard').length===2,'tank saved');
$('removeSamples').click();
ok(d.querySelectorAll('#tankShelf .tankcard').length===1,'samples removed');
ok(!$('tankShelf').textContent.includes('sample'),'no sample text');
// quiz: answer all correctly [1,1,0,1,1,1]
const answers=[1,1,0,1,1,1];
answers.forEach(a=>{d.querySelector('[data-opt="'+a+'"]').click();$('quizNext').click();});
ok($('quizMeta').textContent.includes('scored 6 of 6'),'quiz score '+$('quizMeta').textContent);
ok($('quizQ').textContent.includes('Tank-ready'),'quiz verdict');
$('quizRestart').click();
ok($('quizMeta').textContent.includes('Question 1 of 6'),'quiz restart');
// wrong answer marks
d.querySelector('[data-opt="0"]').click();
ok(d.querySelectorAll('.quizopt.wrong').length===1,'wrong marked');
ok(d.querySelectorAll('.quizopt.right').length===1,'right marked');
// intro skip
$('skipIntro').click();
ok($('intro').classList.contains('gone'),'intro gone');
// persistence written
const saved=JSON.parse(dom.window.localStorage.getItem('aquakit_v1'));
ok(saved&&saved.best===6,'best persisted '+JSON.stringify(saved&&saved.best));
ok(errors.length===0,'no uncaught errors: '+errors.join(';'));
console.log(pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
