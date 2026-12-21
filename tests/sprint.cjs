const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 const p=await b.newPage({viewport:{width:320,height:700}});
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://**/*',r=>r.abort());
 await p.goto(pathToFileURL(path.resolve(__dirname,'../../Sessiya-Preview.html')).href);
 const click=s=>p.locator(s).first().click(), open=()=>click('#spOpen');
 const question=()=>p.innerText('#spTask h3');
 const correct=async()=>{
 const j=await p.evaluate(()=>Object.values(bundled).flat().find(q=>q.q===document.querySelector('#spTask h3').textContent).a);
 await click('.spOption[data-j="'+j+'"]')
 };
 for(let lang of ['az','en','ru']){
 await click('#lang [data-l='+lang+']');await open();
 assert(await p.evaluate(()=>{const d=document.querySelector('#sprint');return d.scrollWidth<=d.clientWidth&&document.documentElement.scrollWidth===320}));
 await click('#spClose')
 }
 await open();await click('#spStart');await correct();await p.waitForSelector('.spOption:enabled');
 await click('#spSkip');await click('#spStop');
 assert.match(await p.innerText('.spMeter'),/1\/2/);
 await click('#spRetry');await correct();await click('#spContinue');await click('#spSetup');
 assert.match(await p.innerText('#spBest'),/1$/);
 assert.equal(await p.locator('.spModes').count(),0);
 await click('#spStart');
 await p.evaluate(()=>{const n=Date.now();Date.now=()=>n+61000});
 await p.waitForSelector('#spAgain');
 await click('#spClose');await p.reload();await open();assert.match(await p.innerText('#spBest'),/1$/);
 await click('#spClose');await click('#mixOpen');
 assert(await p.isDisabled('#mixStart'));
 for(let i=0;i<3;i++)await p.locator('#mixList input').nth(i).check();
 await p.selectOption('#mixSize','5');
 assert(await p.evaluate(()=>{const d=document.querySelector('#mixDialog');return d.scrollWidth<=d.clientWidth}));
 await click('#mixStart');
 assert.deepEqual(await p.evaluate(()=>[Q.mode,Q.ids.length,new Set(curBank.refs).size,new Set(curBank.subjects.map(b=>b.id)).size]),['exam',5,5,3]);
 for(let i=0;i<5;i++){
  if(i!==0)await p.evaluate(()=>pick(curBank.qs[Q.ids[Q.i]].a));
  await click('#qzNext')
 }
 await click('#examSubmit');await p.waitForSelector('#mixReport');
 assert.equal(await p.locator('#mixReport progress').count(),3);
 assert.deepEqual(await p.evaluate(()=>[Q.summary.ok,Q.retry.length]),[4,1]);
 await click('#rsMist');await click('.opt');await click('#qzNext');
 await click('#rsBack');await click('#mixOpen');
 assert.equal(await p.locator('#mixList input:checked').count(),3);
 await p.selectOption('#mixMode','practice');await click('#mixStart');await click('.opt');
 assert(await p.innerText('#feedback'));await click('#qzStop');
 await click('#rsBack');await click('#quick');await click('.opt');await click('#qzStop');
 assert.equal(await p.locator('#mixReport').count(),0);
 assert.deepEqual(errors,[]);console.log('Sprint PASS');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
