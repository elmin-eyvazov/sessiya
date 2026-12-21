const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
const sample=`1. В чём основное отличие ВВП от ВНП?
A) + ВВП учитывает территориальный принцип, ВНП — национальный
B) ВВП учитывает только промышленность
C) ВВП учитывает только экспорт
D) ВВП не учитывает услуги
E) Отличий нет
2. Столица Азербайджана?
Ответ: Баку
3. Выбери чётные числа
A) 1
B) 2
C) 4
Ответ: B, C
4. Расскажи о спросе.
Ответ: Спрос отражает желание и возможность покупателей приобрести товар по определённой цене.
5. Что такое рынок?
6. Число дней в неделе?
A) 6
B) 7
Ответ: B`;
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await b.newPage({viewport:{width:1100,height:850}});p.setDefaultTimeout(2500);
 const errors=[];p.on('pageerror',e=>{console.log(e);errors.push(e)});
 await p.route('https://**/*',r=>r.abort());
 await p.goto(pathToFileURL(path.resolve(__dirname,'../../Sessiya-Preview.html')).href+'#upload');
 const click=sel=>p.locator(sel).first().click(),act=id=>click('#v-import [data-action="'+id+'"]'),txt=()=>p.innerText('#v-import');
 const shot=n=>process.env.SHOTS?p.screenshot({path:process.env.SHOTS+'/'+n+'.png'}):null;
 await click('#lang [data-l=ru]');
 await p.setInputFiles('#file',{name:'Экономика.txt',mimeType:'text/plain',buffer:Buffer.from(sample)});
 await p.waitForSelector('#v-import:visible');await shot('choose');
 console.log(await txt());
 assert.doesNotMatch(await txt(),/ВВП|Баку/);
 await act('start');await shot('question');
 assert.equal(await p.locator('#v-import .opt').count(),5);
 assert.equal(await p.locator('#v-import .ok,#v-import .bad,#v-import .sel,#pvList .ed').count(),0);
 await act('pick:3');assert.doesNotMatch(await txt(),/Образец ответа/);await act('check');
 assert.match(await txt(),/Неверно/);await shot('checked');await act('next');
 assert.doesNotMatch(await txt(),/Баку/);
 await p.fill('#fileWrite','  баКу. ');await act('check');assert.match(await txt(),/Верно/);await act('next');
 await act('pick:1');await act('pick:2');await act('check');assert.match(await txt(),/Верно/);await act('next');
 await p.fill('#fileWrite','Желание и возможность купить товар');await act('check');await act('yes:3');await act('next');
 await p.fill('#fileWrite','Обмен');await act('check');assert.match(await txt(),/Без оценки/);await act('next');await act('skip');
 assert.match(await txt(),/75%/);await act('retry');assert.match(await txt(),/1 \/ 2/);await act('back');
 await act('sheet');assert.match(await txt(),/Баку/);await act('back');
 await act('format:type');await act('feedback:later');await act('start');
 await p.fill('#fileWrite','123');await act('check');assert.doesNotMatch(await txt(),/ВВП|Образец|Неверно/);await act('back');await act('new');
 await click('#pasteToggle');await p.fill('#pasteText','1. 2+2?\nA) 3\nB) 4\n2. 2+3?\nA) 5\nB) 6\nОтветы: 1-B, 2-A');await click('#pasteGo');
 await act('sheet');assert.match(await txt(),/\n4/);await act('back');await act('edit');await p.waitForSelector('#pvList .edo.ok');await click('#pvCancel');
 await p.setViewportSize({width:360,height:790});
 for(const lang of ['az','en','ru']){await click('#lang [data-l='+lang+']');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),360)}
 await act('start');await act('pick:1');await act('check');assert.match(await txt(),/Верно/);
 assert.deepEqual(errors,[]);console.log('IMPORT PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
