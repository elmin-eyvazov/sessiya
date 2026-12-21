const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
let p=await b.newPage({viewport:{width:1280,height:960}}),errors=[];
p.setDefaultTimeout(2500);p.on('pageerror',e=>{errors.push(e.message);console.log(e.message,e.stack.slice(0,220))});
await p.route('https://**/*',r=>r.abort());
let url=pathToFileURL(path.resolve(__dirname,'../../Sessiya-Preview.html')).href;
let click=s=>p.locator(s).first().click(),shot=name=>process.env.SHOTS?p.screenshot({path:process.env.SHOTS+'/'+name+'.png'}):null;
await p.goto(url);await click('#lang [data-l=ru]');await shot('home');
console.log((await p.locator('body').innerText()).slice(0,270));
await click('#filters [data-code=ru]');
assert.equal(await p.locator('#hmFound .bank').count(),3);
await click('#quick');assert.equal(await p.evaluate(()=>curBank.lang),'ru');await shot('quiz');
for(let i=0;i<5;i++){await click('.opt');await click('#qzNext')}
await shot('result');await click('#rsBack');
await click('#hmFound .bank');await click('#bkPractice');await click('.opt');await click('#qzNext');await click('#leavePractice');await p.reload();await click('#resume');console.log(await p.innerText('#qzPos'));assert.match(await p.innerText('#qzPos'),/^2 /);
await click('#qzStop');await click('#rsBack');await click('#bkExam');await click('.opt');
await p.evaluate(()=>{Q.start-=Q.limit*1000;updTimer()});console.log(await p.innerText('#breakdown'));assert.equal(await p.evaluate(()=>Q.answers.length),1);
await click('#rsMist');await click('#qzStop');await click('header [data-go=home]');
for(const width of [390,320]){await p.setViewportSize({width,height:840});for(let lang of ['az','ru','en']){await click('#lang [data-l='+lang+']');if(lang==='az')await shot('mobile'+width);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)}}
await click('#hmDaily');await p.waitForSelector('#v-quiz:visible');await click('.opt');await click('#qzStop');await click('#rsBack');
await p.evaluate(()=>document.documentElement.classList.add('dark'));
await click('#lang [data-l=az]');
await shot('dark');
const ids=await p.evaluate(()=>Cat.staticMetas.map(m=>m.id));
for(const id of ids){
 await p.goto(url+'#b-'+id);
 await p.waitForFunction(id=>curBank?.id===id&&curBank.qs?.length>0,id);
 assert.equal(await p.evaluate(()=>curBank.count===curBank.qs.length),true);
}
console.log('Banks PASS',ids.length);
await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);await shot('gate');assert.deepEqual(errors,[]);console.log('PASS')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
