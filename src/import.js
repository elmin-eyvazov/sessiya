// Import has its own lifecycle. The answer editor is mounted only on explicit request.
const fileWords={
 demo:['Nümunəni sına','Попробовать пример','Try an example'],
 intro:['Faylı yüklə, sonra test və ya cavabları seç.','Загрузи файл и выбери тест или список ответов. В тесте ключи скрыты.','Upload a file, then choose a test or an answer sheet. Keys stay hidden in the test.'],
 scored:['Qiymətləndirilib','Оценено','Graded'],
 ask:['Necə davam edək?','Что сделать с вопросами?','How would you like to study?'],
 hidden:['Cavablar yoxlamaya qədər gizlidir.','Ответы скрыты до проверки.','Answers stay hidden until you check.'],
 test:['İnteraktiv test','Пройти тест','Take a test'],
 sheet:['Cavabları göstər','Посмотреть ответы','Show answers'],
 edit:['Redaktə et və saxla','Редактировать и сохранить','Edit and save'],
 back:['Rejimlər','К выбору режима','Choose mode'],
 new:['Başqa fayl','Другой файл','Another file'],
 mode:['Cavab formatı','Формат ответа','Answer format'],
 auto:['Fayldakı kimi','Как в файле','As uploaded'],
 type:['Yazılı','Письменно','Written'],
 opt:['Variantlar','С вариантами','Multiple choice'],
 when:['Nəticələr','Когда проверять','Show feedback'],
 now:['Hər sualdan sonra','После каждого вопроса','After each question'],
 later:['Sonda','В конце теста','At the end'],
 check:['Yoxla','Проверить','Check'],
 send:['Təsdiqlə','Подтвердить','Submit'],
 skip:['Keç','Пропустить','Skip'],
 next:['Növbəti','Дальше','Next'],
 end:['Nəticə','К результатам','Results'],
 no:['Açar yoxdur','Нет ключа','No answer key'],
 missing:['Açarsız suallar qiymətləndirilmir.','Вопросы без ключа не влияют на оценку.','Unkeyed questions are not graded.'],
 self:['Nümunə ilə müqayisə et','Сравни свой ответ с образцом','Compare your answer with the example'],
 right:['Doğru','Верно','Correct'],
 wrong:['Səhv','Неверно','Incorrect'],
 your:['Sənin cavabın','Твой ответ','Your answer'],
 ref:['Nümunə cavab','Образец ответа','Reference answer'],
 multi:['Bütün düzgün variantları seç','Выбери все верные варианты','Select all correct answers'],
 single:['Bir variant seç','Выбери один вариант','Select one answer'],
 manual:['Özünü qiymətləndir','Самопроверка','Self-assessment'],
 ungraded:['Qiymətsiz','Без оценки','Ungraded'],
 skipped:['Keçildi','Пропущено','Skipped'],
 retry:['Səhvlər və buraxılanlar','Повторить ошибки и пропуски','Retry mistakes and skips'],
 repeat:['Yenidən','Пройти ещё раз','Try again'],
 write:['Cavabını yaz','Напиши свой ответ','Write your answer'],
 optionsOnly:['Yalnız variantlı suallar','Только вопросы с вариантами','Only questions with options'],
 ai:['Çatışmayan cavabları AI ilə tamamla','Дополнить ключи с помощью ИИ','Fill missing keys with AI'],
 warn:['Suallar xarici AI xidmətinə göndəriləcək. Cavablar səhv ola bilər.','Вопросы будут отправлены внешнему ИИ-сервису. Его ответы могут содержать ошибки.','Questions will go to an external AI service. Answers may be inaccurate.'],
 generated:['AI cavabı','Ответ ИИ','AI answer'],
 local:['AI üçün sayt versiyasını aç.','ИИ доступен в сетевой версии.','Use the web version for AI.'],
 mixed:['Redaktorda hər format ayrıca saxlanılır.','В редакторе каждый формат сохраняется отдельно.','Save each format separately in the editor.'],
 limited:['Çox cavablı suallar yalnız testdə və cavab siyahısında mövcuddur.','Вопросы с несколькими ключами доступны в тесте и списке ответов. Редактор сохраняет только один ключ.','Multiple keys are supported in the test and answer sheet. The editor can only save a single key.'],
 exact:['Qısa cavablar nümunə ilə yoxlanılır. Uzun cavabları özün qiymətləndir.','Короткие ответы сверяются с ключом. Развёрнутые оцениваешь сам по образцу.','Short answers use exact matching. Assess long answers against the reference.'],
 order:['Sualları qarışdır','Перемешать вопросы','Shuffle questions'],
 loading:['Fayl hazırlanır…','Подготовка файла…','Preparing file…'],
 start:['Başla','Начать','Start'],
 review:['Yoxlama','Разбор ответов','Answer review'],
 submit:['Nəticəni göstər','Показать результат','Show result'],
 source:['Fayl','Файл','File'],
 editInfo:['Açarlar görünəcək','Будут видны ключи','Reveals keys'],
 accept:['Cavabım eyni mənadadır','Засчитать по смыслу','Accept as equivalent'],
 modes:['Test və ya cavablar','Тест или ответы','Test or answers'],
 aiOpt:['AI ilə variantlar yarat','Создать варианты с ИИ','Generate options with AI'],
 aiRead:['AI ilə tanı','Распознать с ИИ','Read with AI'],
 singleFile:['Bir sənəd və ya bir neçə şəkil seç.','Выбери один документ или несколько фото.','Select one document or several photos.']
};
const fw=k=>fileWords[k][{az:0,ru:1,en:2}[LANG]??0];
const imported=$('v-import');
let study=null;
$('tryImport').onclick=()=>handleText({
 ru:'1. В чём основное отличие ВВП от ВНП?\nA) ВВП учитывает территориальный принцип, ВНП — национальный\nB) ВВП учитывает только промышленность\nC) ВВП учитывает только экспорт\nD) ВВП не учитывает услуги\nE) Отличий нет\nОтвет: A\n2. Сколько месяцев в квартале?\nОтвет: 3 | три\n3. Что такое инфляция?\nОтвет: Инфляция — это устойчивый рост общего уровня цен в экономике.',
 az:'1. Azərbaycanın paytaxtı hansıdır?\nA) Gəncə\nB) Bakı\nC) Şəki\nCavab: B\n2. Bir ildə neçə ay var?\nCavab: 12 | on iki',
 en:'1. Which city is the capital of Azerbaijan?\nA) Ganja\nB) Baku\nC) Sheki\nAnswer: B\n2. How many months are in a year?\nAnswer: 12 | twelve'
}[LANG],fw('demo'));
const keyOf=x=>x.o?(x.multi||((x.a>=0&&x.a<x.o.length)?[x.a]:[])).map(i=>x.o[i]).join(' · '):String(x.ans||'').trim();
const act=(id,text,kind='sec',extra='')=>`<button class="btn ${kind}" data-action="${id}" ${extra}>${text}</button>`;
const optionRow=(field,choices)=>`<div class="fileChoices">${choices.map(k=>act(field+':'+k,fw(k),study[field]===k?'':'sec','aria-pressed="'+(study[field]===k)+'"')).join('')}</div>`;
function launchImport(){
 const p=pending;
 const items=p.items||[...p.mc,...p.list];
 study={p,items,screen:'setup',format:p.mc.length?'auto':'type',feedback:'now',shuffle:false};
 $('pvList').replaceChildren();$('pasteText').value='';$('pasteBox').classList.add('hide');
 show('import');drawImport()
}
function drawImport(){
 if(!study)return;
 const s=study;
 const top=`<div class="fileTop"><span class="pill acc">${esc(s.p.fname||s.p.name||fw('source'))}</span>${s.screen==='setup'?act('new',fw('new'),'ghost'):act('back','← '+fw('back'),'ghost')}</div>`;
 imported.innerHTML=top+'<div class="card fileMain">'+({setup:setupImport,sheet:sheetImport,run:runImport,results:resultsImport}[s.screen]())+'</div>';
 imported.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>importAction(b.dataset.action));
 const area=$('fileWrite');
 if(area&&!area.disabled)area.oninput=()=>{s.run[s.index].text=area.value;$('fileCheck').disabled=!area.value.trim()};
 const box=$('fileShuffle');if(box)box.onchange=()=>s.shuffle=box.checked
}
function setupImport(){
 const s=study,n=s.items.length,m=s.items.filter(x=>x.o).length,missing=s.items.filter(x=>!keyOf(x)).length;
 const multi=s.items.some(x=>x.multi);
 return `<h1>${fw('ask')}</h1>
 <div class="fileCounts"><span>${fw('opt')} <b>${m}</b></span><span>${fw('type')} <b>${n-m}</b></span><span>${fw('no')} <b>${missing}</b></span></div>
 <div class="fileSettings"><h2>${fw('mode')}</h2>${optionRow('format',m?['auto','opt','type']:['type'])}
 <p class="note">${s.format==='opt'?fw('optionsOnly')+' · '+m:s.format==='type'||m<n?fw('exact'):fw('hidden')}</p>
 <h2>${fw('when')}</h2>${optionRow('feedback',['now','later'])}
 <label><input id="fileShuffle" type="checkbox" ${s.shuffle?'checked':''}> ${fw('order')}</label></div>
 ${missing?'<p class="fileNotice">'+fw('missing')+'</p>':''}
 <div class="fileActions">${act('start','▶　'+fw('test')+' · '+(s.format==='opt'?m:n),'')}${act('sheet',fw('sheet'))}</div>
 <div class="fileAux">${act('edit',fw('edit')+' · '+fw('editInfo'),'ghost',multi?'disabled':'')}
 ${multi?'<p class="note">'+fw('limited')+'</p>':''}
 ${m&&n>m?'<p class="note">'+fw('mixed')+'</p>':''}
 ${missing||n>m?FB_CONFIG?'<div class="fileChoices">'+(missing?act('solve',fw('ai')):'')+(n>m?act('generate',fw('aiOpt')):'')+'</div>':'<p class="note">'+fw('local')+'</p>':''}
 <p class="note" id="fileStatus" role="status">${esc(s.status||'')}</p></div>`
}
function sheetImport(){
 return '<h1>'+fw('sheet')+'</h1>'+study.items.map((x,i)=>`<article class="fileReview"><b>${i+1}. ${esc(x.q)}</b><p>${esc(keyOf(x)||fw('no'))}</p>${x.ai?fw('generated'):''}</article>`).join('')+act('back','← '+fw('back'))
}
function beginImport(items){
 const s=study;
 const pool=items||s.items.filter(x=>s.format!=='opt'||x.o);
 s.run=(s.shuffle?shuffle(pool):pool).map(x=>({x,order:x.o&&s.format!=='type'?shuffle(x.o.map((_,i)=>i)):null,selected:[],text:'',state:'',locked:false}));
 s.index=0;s.screen='run';drawImport();window.scrollTo(0,0)
}
const normalizeAnswer=v=>v.normalize('NFKC').toLowerCase().replace(/i\u0307/g,'i').replace(/ё/g,'е').replace(/\s+/gu,' ').trim().replace(/[.!?。]+$/u,'').replace(/(\d),(?=\d)/g,'$1.');
const attemptText=r=>r.order?r.selected.map(i=>r.x.o[i]).join(' · '):r.text;
function gradeImport(r,skip){
 const x=r.x,key=keyOf(x);
 r.locked=true;
 if(skip){r.state='skipped';return}
 if(!key){r.state='ungraded';return}
 if(r.order){
  const expected=x.multi||[x.a];
  r.state=r.selected.length===expected.length&&expected.every(i=>r.selected.includes(i))?'right':'wrong';
 }else{
  const answers=x.multi?x.multi.map(i=>x.o[i]):key.split(/\s*\|\s*/);
  const typed=x.multi?r.text.split(/\s*[;\n]\s*/):[r.text];
  const match=x.multi?typed.length===answers.length&&answers.every(a=>typed.some(t=>normalizeAnswer(t)===normalizeAnswer(a))):answers.some(a=>normalizeAnswer(a)===normalizeAnswer(r.text));
  r.state=match?'right':key.length>65||key.split(/\s+/).length>7||x.multi?'manual':'wrong'
 }
}
function responseBlock(r,i){
 const canRate=r.state==='manual'||(!r.order&&r.state==='wrong')||r.self;
 return `<div class="fileFeedback ${r.state}" role="status"><b>${r.state==='right'?'✓ ':r.state==='wrong'?'✕ ':''}${fw(r.state)}${r.self?' · '+fw('manual'):''}</b>
 <p>${fw('your')} · ${esc(attemptText(r)||'—')}</p>
 <p>${keyOf(r.x)?fw('ref')+' · '+esc(keyOf(r.x)):fw('no')}${r.x.ai?' · '+fw('generated'):''}</p>
 ${canRate?'<div class="fileChoices">'+act('yes:'+i,fw(r.state==='wrong'?'accept':'right'))+act('no:'+i,fw('wrong'))+'</div>':''}</div>`
}

function runImport(){
 const s=study,r=s.run[s.index],x=r.x,n=s.run.length;
 const opts=r.order?r.order.map((j,k)=>{
  const on=r.selected.includes(j),correct=(x.multi||[x.a]).includes(j);
  const cls=r.locked&&keyOf(x)?correct?'ok':on?'bad':'':on?'sel':'';
  return `<button class="opt ${cls}" data-action="pick:${j}" aria-pressed="${on}" ${r.locked?'disabled':''}><span class="k">${k+1}</span><span>${esc(x.o[j])}</span>${r.locked&&correct?'<b>✓</b>':on?r.locked&&keyOf(x)?'<b>✕</b>':'<b>●</b>':''}</button>`
 }).join(''):`<textarea id="fileWrite" rows="4" aria-label="${fw('write')}" placeholder="${fw('write')}" ${r.locked?'disabled':''}>${esc(r.text)}</textarea>`;
 return `<div class="note">${s.index+1} / ${n}　·　${fw(s.feedback)}</div>
 <div class="bar"><i style="width:${100*(s.index+Number(r.locked))/n}%"></i></div>
 <h2 class="fileQuestion">${esc(x.q)}</h2>
 <p class="note">${r.order?fw(x.multi?'multi':'single'):fw('write')}</p>${opts}
 ${r.locked?responseBlock(r,s.index):''}
 <div class="fileActions">${r.locked?act('next',fw(s.index===n-1?'end':'next')+' →',''):act('skip',fw('skip'),'ghost')+act('check',fw(s.feedback==='now'?'check':s.index===n-1?'end':'send'),'','id="fileCheck" '+(!attemptText(r).trim()?'disabled':''))}</div>`
}
function resultsImport(){
 const run=study.run,num=k=>run.filter(r=>r.state===k).length;
 const done=num('right')+num('wrong');
 return `<h1>${fw('end')} · ${done?Math.round(num('right')/done*100)+'%':'—'}</h1>
 <div class="fileCounts">${['right','wrong','skipped','manual','ungraded'].map(k=>'<span>'+fw(k)+' <b>'+num(k)+'</b></span>').join('')}</div>
 <p class="note">${fw('scored')} · ${done} / ${run.length}</p>
 <div class="fileActions">${act('repeat',fw('repeat'),'')}${num('wrong')+num('skipped')?act('retry',fw('retry')):''}</div>
 <h2>${fw('review')}</h2>${run.map((r,i)=>`<article id="review${i}" class="fileReview"><b>${i+1}. ${esc(r.x.q)}</b>${responseBlock(r,i)}</article>`).join('')}${act('back','← '+fw('back'))}`
}
function stepImport(){
 const s=study;
 if(s.index+1===s.run.length)s.screen='results';else s.index++;
 drawImport();window.scrollTo(0,0)
}
function importAction(action){
 const [a,val]=action.split(':'),s=study,i=Number(val),r=s.run?.[s.index];
 if(s.busy)return;
 if(a==='new'){pending=null;study=null;go('upload');return}
 if(a==='edit'){renderPreview();show('preview');return}
 if(a==='format'||a==='feedback'){s[a]=val;drawImport();return}
 if(a==='start'||a==='repeat')return beginImport();
 if(a==='retry')return beginImport(s.run.filter(x=>['wrong','skipped'].includes(x.state)).map(x=>x.x));
 if(a==='solve'||a==='generate')return supplementImport(a);
 if(a==='back'||a==='sheet'){s.screen=a==='back'?'setup':'sheet';drawImport();window.scrollTo(0,0);return}
 if(a==='pick'&&!r.locked){
  r.selected=r.x.multi?r.selected.includes(i)?r.selected.filter(j=>j!==i):[...r.selected,i]:[i];
  drawImport();imported.querySelector('[data-action="pick:'+i+'"]').focus({preventScroll:true});return
 }
 if(a==='check'||a==='skip'){
  if(r.locked||a==='check'&&!attemptText(r).trim())return;
  gradeImport(r,a==='skip');
  if(s.feedback==='later'||a==='skip')return stepImport();
  drawImport();imported.querySelector('.fileFeedback').scrollIntoView({block:'nearest'});return
 }
 if(a==='yes'||a==='no'){
  const item=s.run[i];item.self=true;item.state=a==='yes'?'right':'wrong';
  drawImport();return
 }
 if(a==='next')stepImport()
}
async function supplementImport(a){
 if(!confirm(fw('warn')))return;
 const s=study,p=s.p;
 s.busy=true;$('fileStatus').textContent=fw('loading');
 try{
  const lang=guessLang(s.items);
  if(a==='generate'){
   const out=await aiOptions(p.list,lang,()=>{});
   if(out.length!==p.list.length||out.some(x=>x.a<0))throw Error();
   let i=0;s.items=s.items.map(x=>x.o?x:out[i++]);p.mc=s.items;p.list=[];p.type='mc';s.format='opt'
  }else{
   if(p.mc.some(x=>!keyOf(x)))await aiSolve(p.mc,()=>{});
   if(p.list.some(x=>!keyOf(x)))await aiAnswers(p.list,lang,()=>{},false);
  }
  s.status=fw('generated')+' · '+s.items.filter(x=>x.ai).length
 }catch(e){s.status=aiErrText(e)}
 finally{s.busy=false;if(study===s&&!imported.classList.contains('hide'))drawImport()}
}
function askExtraction(source){
 const st=$('status');if(!FB_CONFIG){st.textContent=t('parse_fail')+' '+fw('local');return}st.innerHTML='<p>'+esc(fw('warn'))+'</p>'+act('read',fw('aiRead'));
 st.querySelector('button').onclick=()=>aiFromSource(source,true)
}

