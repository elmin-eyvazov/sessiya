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
 await click('.spModes button:last-child');await click('#spStart');
 const q=await question();await correct();await click('#spStop');
 assert.equal(await p.locator('#spTask,.spMeter').count(),0);
 await click('#spGo');assert.equal(q,await question());
 await p.evaluate(()=>{const n=Date.now();Date.now=()=>n+61000});
 await p.waitForSelector('#spAgain');
 assert.match(await p.innerText('#spTitle'),/Игрок 1/);
 await click('#spClose');await p.reload();await open();assert.match(await p.innerText('#spBest'),/1$/);
 assert.deepEqual(errors,[]);console.log('Sprint PASS');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
