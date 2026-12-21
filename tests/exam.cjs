const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const p=await browser.newPage({viewport:{width:320,height:780}});
 p.setDefaultTimeout(3500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://**/*',r=>r.abort());
 await p.goto(pathToFileURL(path.resolve(__dirname,'../../Sessiya-Preview.html')).href);
 const click=s=>p.locator(s).first().click();
 await click('#lang [data-l=ru]');
 await p.selectOption('#kindFilter','written');
 assert.equal(await p.locator('#hmFound .bank').count(),1);
 await click('#searchStats button');
 await click('#hmFound button.sec');
 assert.equal(await p.locator('#hmFound .bank').count(),18);
 await p.fill('#hmSearch','https://elmin-eyvazov.github.io/sessiya/#b-sqldb');
 assert.equal(await p.locator('#hmFound .bank').getAttribute('data-id'),'sqldb');
 await click('#searchStats button');
 await click('#filters [data-code=ru]');await click('#hmFound .bank');await click('#bkExam');
 const count=await p.evaluate(()=>todayCount());
 await click('#qzNext');
 const right=await p.evaluate(()=>curBank.qs[Q.ids[1]].a);
 const order=await p.evaluate(()=>Q.order);
 await click('.opt:not([data-j="'+right+'"])');await click('#examPrev');
 await click('#examMap summary');await click('#examMap button[data-index="1"]');
 assert.deepEqual(await p.evaluate(()=>Q.order),order);
 assert.equal(await p.locator('.opt.sel').count(),1);
 await click('.opt[data-j="'+right+'"]');
 await click('#qzStop');await click('#examReturn');
 assert.equal(await p.evaluate(()=>Q.i),0);
 await click('#qzStop');await click('#examSubmit');
 assert.deepEqual(await p.evaluate(()=>[Q.summary.done,Q.summary.ok,todayCount()]),[1,1,count+1]);
 await click('#rsBack');await click('#bkExam');await click('.opt');await click('#qzStop');
 await p.evaluate(()=>{Q.start-=Q.limit*1000;updTimer()});
 assert.equal(await p.evaluate(()=>document.querySelector('dialog#examCheck').open),false);
 await click('[data-go=home]:visible');await p.waitForSelector('.runLine');await p.reload();
 await p.waitForSelector('.runLine');
 assert.equal(await p.locator('.runLine').count(),2);
 for(const lang of ['az','ru','en']){
 await click('#lang [data-l='+lang+']');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320)
 }
 assert.deepEqual(errors,[]);console.log('Exam and recent results PASS');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

