
const copy={
 az:['İmtahana hazırlıq','Bu gün nə öyrənək?','Fənn seç və ya beş suallıq məşqlə başla.','5 sualla başla','Son 7 gün','Davam et','Düzgün','Səhv','Cavabsız','Məşqi saxla','Doğru cavab','Sual','Nəticə','Yerli versiya'],
 ru:['Подготовка к экзаменам','Что изучим сегодня?','Выбери предмет или начни с короткой разминки.','Разминка из 5 вопросов','Последние 7 дней','Продолжить','Верно','Ошибки','Без ответа','Сохранить и выйти','Правильный ответ','Вопрос','Результат','Локальная версия'],
 en:['Exam preparation','What will you study today?','Choose a subject or start with a short warm-up.','Start a 5-question warm-up','Last 7 days','Continue','Correct','Incorrect','Unanswered','Save and exit','Correct answer','Question','Result','Local version']
};
const label=i=>(copy[LANG]||copy.az)[i];
const art=`<svg viewBox="0 0 360 250" aria-hidden="true">
<g fill="none" stroke="#b2daff" opacity=".33"><ellipse cx="180" cy="130" rx="179" ry="75" transform="rotate(-24 180 130)"/><circle cx="180" cy="130" r="118" stroke-dasharray="3 9"/></g>
<g transform="translate(11 5)"><path fill="#061d5a" opacity=".4" d="M21 176l130-53 159 42-121 78Z"/>
<path fill="#74f6cd" d="M40 151l138-47 115 48v22l-128 56-125-52Z"/>
<path fill="#d9fffc" d="M49 158l115 46 121-49v14l-121 53-115-48Z"/>
<path fill="#5587fd" d="M30 128l132-50 140 44v23l-132 58-140-51Z"/>
<path fill="#fff" d="M41 132l128 49 123-51v12l-123 55-128-49Z"/>
<path fill="#afcaff" d="M30 128l132-50 140 44-133 60Z"/>
<path fill="#0e2a63" d="M89 78v47q71 60 152 2V76Z"/>
<path fill="#8bf9df" d="M30 70l136-54 140 52-141 60Z"/>
<path fill="#0f376e" d="M30 70v8l135 59 141-61v-8l-141 60Z"/>
<path fill="none" stroke="#fff8d9" stroke-width="5" d="M164 70l104 15v56"/>
<circle cx="164" cy="70" r="8" fill="#fff"/><path fill="#ffce68" d="M267 118q-11 9-9 33h19q3-24-10-33"/>
</g><path fill="#ffcf61" d="M44 22l4 13 14 4-14 4-4 14-4-14-14-4 14-4ZM317 145l5 16 16 5-16 4-5 17-4-17-16-4 16-5Z"/>
<circle cx="297" cy="30" r="6" fill="#79ffda"/></svg>`;
const symbols=['M3 4h14v16H3zM7 9h6M7 14h5M21 6v12','M12 16V3m-6 6 6-6 6 6M3 15v6h18v-6','M4 3h16v18H4zM8 7h8M8 12h1m5 0h1m-7 5h1m5 0h1','M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v6m-5 1h10','M3 3l4 1 13 14-2 2L4 7zM21 3l-4 1-4 4m-5 5-5 6 2 2 6-6m3 4 5-5m-14 0 5 5','M3 10l9-7 9 7v11h-7v-7h-4v7H3Z','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0'];
function icon(n){return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[n]}"/></svg>`}
document.querySelectorAll('.hub .hi').forEach((e,i)=>e.innerHTML=icon(i));
document.querySelectorAll('#tabbar .ti').forEach((e,i)=>e.innerHTML=icon([5,0,4,2,6][i]));
document.querySelectorAll('a[data-h],a[data-go]').forEach(a=>a.href='#'+(a.dataset.h||a.dataset.go));
$('gateArt').innerHTML=art;
function weekly(){
 const days=getAct().days;
 const vals=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-6);return [d.toLocaleDateString(LANG,{weekday:'short'}),days[dayKey(d)]||0]});
 const peak=Math.max(1,...vals.map(v=>v[1]));
 return '<b style="display:block;margin-top:20px;font-size:14px">'+label(4)+'</b><div class="week">'+vals.map(([d,n])=>`<div><b>${n}</b><i style="height:${Math.round(52*n/peak)}px"></i>${d}</div>`).join('')+'</div>'
}
function resumeKey(){return 'sp_practice_'+(FB.user?.uid||'local')}
function checkpoint(){
 if(!Q?.persistent)return;
 store.set(resumeKey(),{bank:curBank.id,ids:Q.ids,i:Q.i,answers:Q.answers,picked:Q.picked,elapsed:Date.now()-Q.start,question:curBank.qs[Q.ids[Q.i]].q});
}
function studio(){
 const saved=store.get(resumeKey(),null),meta=Cat.staticMetas.find(m=>m.id===saved?.bank);
 $('welcome').innerHTML=art+'<div class="kicker">'+label(0)+'</div><h1>'+label(1)+'</h1><p class="intro">'+label(2)+'</p><button class="btn" id="quick">'+label(3)+'　→</button>';
 $('quick').onclick=()=>{startWarmup()};sprint();
 $('resume').classList.toggle('hide',!meta);
 if(!meta)return;
 $('resume').textContent=label(5)+'　·　'+meta.name+'　'+(saved.i+1)+' / '+saved.ids.length+' →';
 $('resume').onclick=async()=>{
  const btn=$('resume');btn.disabled=true;
  try{
   const qs=await Cat.loadQs(meta);
   if($('v-home').classList.contains('hide'))return;
   if(!saved.ids.every(i=>qs[i])||qs[saved.ids[saved.i]].q!==saved.question)throw Error();
   curBank={...meta,shared:true,qs};
   startQuiz('practice',saved.ids,0,saved)
  }catch{btn.textContent=t('load_fail')}finally{btn.disabled=false}
 }
}
async function startWarmup(){
 const btn=$('quick');btn.disabled=true;
 if(!Cat.ready){btn.disabled=false;btn.textContent=t('loading');return}
 try{
  const options=Cat.staticMetas.filter(b=>b.type==='mc'&&b.lang===LANG&&b.count>=5);
  const m=shuffle(options)[0];
  const bank=m?{...m,qs:await Cat.loadQs(m)}:chooseFallback();
  if($('v-home').classList.contains('hide')||!btn.isConnected)return;
  if(bank.qs.length<5)throw Error();
  curBank={...bank,warm:true};
  startQuiz('practice',shuffle(bank.qs.map((_,i)=>i)).slice(0,5))
 }catch{btn.textContent=t('load_fail')}finally{btn.disabled=false}
}
function chooseFallback(){return shuffle(READY_SETS.filter(b=>b.qs?.length>=5&&b.qs[0].o))[0]}
function showFeedback(){
 if(Q.mode!=='practice'||Q.picked===null)return;
 const x=curBank.qs[Q.ids[Q.i]];
 $('feedback').textContent=Q.picked===x.a?'✓ '+label(6):label(10)+' · '+x.o[x.a]
}
$('leavePractice').onclick=()=>{checkpoint();go('home')};
function resultText(){
 const {ok,total,done,secs,early,wrongIdx}=Q.summary;
 drawErrors(wrongIdx);
 $('rsDetail').textContent=t('rs_detail',ok,total,Math.floor(secs/60),secs%60)+(Q.mode==='exam'&&!early?' · '+t('rs_scale',Math.round(ok/total*50),Math.round(ok/total*50)>=17?t('rs_pass'):t('rs_fail')):'');
 $('breakdown').innerHTML=[ok,done-ok,total-done].map((n,i)=>'<span>'+label(6+i)+' <b>'+n+'</b></span>').join('');
 $('rsScore').style.setProperty('--pct',Math.round(ok/total*100)+'%');
 $('rsBack').textContent=curBank.daily||curBank.review||curBank.warm?t('nav_home'):t('back_bank');
}


const examWords={
 ru:['Назад','Пропустить','Ответов','Сдать экзамен?','К вопросам','Сдать','Последние результаты','На этом устройстве','Без ответа','Разминка','Повторение','Тест дня'],
 az:['Geri','Keç','Cavab sayı','İmtahanı bitirək?','Suallara qayıt','Bitir','Son nəticələr','Bu cihazda','Cavabsız','Məşq','Təkrar','Günün testi'],
 en:['Back','Skip','Answered','Submit exam?','Review questions','Submit','Recent results','On this device','Unanswered','Warm-up','Review','Daily test']
};
function examControls(){
 const map=$('examMap'),prev=$('examPrev'),exam=Q.mode==='exam';
 for(const el of [map,prev])el.classList.toggle('hide',!exam);
 if(!exam)return;
 const w=examWords[LANG], n=Q.ids.length, done=Q.answers.filter(a=>a!=null).length;
 prev.disabled=!Q.i;prev.textContent=w[0];
 $('qzNext').disabled=false;
 $('qzNext').textContent=Q.i===n-1?t('finish'):Q.picked==null?w[1]:t('next');
 $('qzBar').style.width=100*done/n+'%';
 map.firstElementChild.textContent=w[2]+' · '+done+' / '+n+'   ·   '+w[8]+' '+(n-done);
 if(map.open)map.lastElementChild.innerHTML=Q.ids.map((_,i)=>
   `<button data-index="${i}" aria-current="${i===Q.i}" aria-label="${label(11)} ${i+1} ${Q.answers[i]==null?w[8]:'✓'}">${i+1}${Q.answers[i]==null?'':' ✓'}</button>`).join('');
}
$('examMap').ontoggle=()=>{if($('examMap').open)examControls()};
$('examMap').lastElementChild.onclick=e=>{
 const b=e.target.closest('button');if(!b||Q.closed)return;
 Q.i=Number(b.dataset.index);renderQ()
};
$('examPrev').onclick=()=>{if(Q.i&&!Q.closed){Q.i--;renderQ()}};
function checkExam(){
 if(Q.closed)return;
 const w=examWords[LANG],dialog=$('examCheck');
 $('examTitle').textContent=w[3];
 dialog.querySelector('p').textContent=$('examMap').firstElementChild.textContent;
 $('examReturn').textContent=w[4];$('examSubmit').textContent=w[5];
 dialog.showModal()
}
$('examReturn').onclick=()=>{
 $('examCheck').close();
 const i=Q.ids.findIndex((_,i)=>Q.answers[i]==null);
 if(i>=0){Q.i=i;renderQ()}
};
$('examSubmit').onclick=()=>finish();
function runKey(){return 'sp_runs_'+(FB.user?.uid||'local')}
function saveRun(){
 const {ok,total,secs,done}=Q.summary;
 if(!done)return;
 const run={ok,total,secs,at:Date.now(),mode:Q.mode,name:curBank.name||'',kind:curBank.warm?9:curBank.review?10:curBank.daily?11:0};
 store.set(runKey(),[run,...store.get(runKey(),[])].slice(0,5))
}
function renderRuns(){
 const box=$('recentRuns'),runs=store.get(runKey(),[]),w=examWords[LANG];
 box.classList.toggle('hide',!runs.length);
 box.innerHTML='<h2>'+w[6]+'</h2><div class="note">'+w[7]+'</div>'+runs.map(r=>{
  const score=Math.round(100*r.ok/r.total);
  const date=new Date(r.at).toLocaleString(LANG,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  return `<div class="runLine"><b style="--score:${score}%">${score}%</b><div><strong>${esc(w[r.kind]||r.name)}</strong><div class="note">${t(r.mode==='exam'?'exam_l':'practice_l')} · ${date}</div></div><div>${r.ok} / ${r.total}<div class="note">${Math.floor(r.secs/60)}:${String(r.secs%60).padStart(2,'0')}</div></div></div>`
 }).join('')
}

// A self-contained round keeps practice checkpoints and exam scores intact.
const sprint=(()=>{
 const words={
 ru:['Спринт · 60 секунд','Один','Вдвоём','Предмет','Старт','За минуту набери как можно больше верных ответов.','У каждого по минуте на одни и те же вопросы. Передайте устройство после первого раунда.','Игрок','Передай устройство второму игроку','Готов','Рекорд','Верно','Лучшая серия','Итоги','Ничья','Победитель','Повторить','Сменить предмет','Разбор ошибок','Твой ответ','Правильный ответ','Закрыть','Новый рекорд!','Нет ошибок','Пропустить','Без ответа','Попробовать ещё','Сначала выбери предмет','Завершить раунд','Скопировать результат','Скопировано','Результат для отправки','Пройти ошибки','Все ошибки исправлены!','Дальше'],
 az:['Sprint · 60 saniyə','Tək','İki nəfər','Fənn','Başla','Bir dəqiqəyə mümkün qədər çox suala düzgün cavab ver.','Eyni suallar üçün hər oyunçuya bir dəqiqə verilir. İlk raunddan sonra cihazı ötürün.','Oyunçu','Cihazı ikinci oyunçuya ver','Hazıram','Rekord','Düzgün','Ən uzun seriya','Nəticələr','Heç-heçə','Qalib','Yenidən oyna','Fənni dəyiş','Səhvlərin təhlili','Cavabın','Düzgün cavab','Bağla','Yeni rekord!','Səhv yoxdur','Keç','Cavabsız','Yenidən cəhd et','Əvvəlcə fənn seç','Raundu bitir','Nəticəni kopyala','Kopyalandı','Paylaşmaq üçün nəticə','Səhvləri təkrarla','Bütün səhvlər düzəldildi!','Növbəti'],
 en:['Sprint · 60 seconds','Solo','Two players','Subject','Start','Get as many answers right as you can in one minute.','Each player gets one minute with the same questions. Pass the device after round one.','Player','Pass the device to player two','Ready','Personal best','Correct','Best streak','Results','Draw','Winner','Play again','Change subject','Review mistakes','Your answer','Correct answer','Close','New record!','No mistakes','Skip','Unanswered','Try again','Choose a subject first','End round','Copy score','Copied','Score to share','Retry mistakes','All mistakes corrected!','Next']
 };
 const panel=document.createElement('dialog');
 panel.id='sprint';panel.setAttribute('aria-labelledby','spTitle');
 document.body.append(panel);
 let w,topic,duo=false,deck,players,round,deadline,clock,delay,phase,epoch=0,record,recordKey;
 const button=(id,text,secondary=false)=>`<button type="button" id="${id}" class="btn ${secondary?'sec':''}">${text}</button>`;
 function clear(){clearInterval(clock);clearTimeout(delay);epoch++}
 function paint(title,body){
  panel.innerHTML=`<div class="spTop"><h2 id="spTitle" tabindex="-1">${esc(title)}</h2><button id="spClose" aria-label="${w[21]}">×</button></div>${body}`;
  $('spClose').onclick=()=>panel.close();
  panel.scrollTop=0;
  if(panel.open)$('spTitle').focus({preventScroll:true})
 }
 Cat.on(()=>{if(panel.open&&phase==='setup'&&!topic)setup()});
 panel.onclose=()=>{clear();phase='closed';panel.replaceChildren()};
 function setup(){
  clear();phase='setup';w=words[LANG]||words.az;
  const banks=Cat.staticMetas.filter(b=>b.type==='mc'&&b.count).sort((a,b)=>Number(b.lang===LANG)-Number(a.lang===LANG));
  paint(w[0],`<div class="spModes">${[1,2].map(i=>`<button aria-pressed="${duo===(i===2)}">${w[i]}</button>`).join('')}</div>
   <p id="spHint"></p><label for="spTopic">${w[3]}</label><select id="spTopic"></select>
   <div class="spLine"><span id="spBest"></span>${button('spStart',w[4])}</div><div role="status" id="spError"></div>`);
  const select=$('spTopic');
  banks.forEach(b=>select.add(new Option(b.name+' · '+b.lang.toUpperCase(),b.id)));
  const topicKey='sp_topic_'+(FB.user?.uid||'local')+'_'+LANG;
  const last=store.get(topicKey,null);
  if(banks.some(b=>b.id===last))select.value=last;
  function update(){
   topic=banks.find(b=>b.id===select.value);
   recordKey='sp_sprint_'+(FB.user?.uid||'local')+'_'+topic?.id;
   record=store.get(recordKey,0);
   $('spBest').textContent=duo?'':w[10]+' · '+record;
   $('spHint').textContent=w[duo?6:5];
   panel.querySelectorAll('.spModes button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(duo===!!i));b.onclick=()=>{duo=!!i;update()}
   })
  }
  select.onchange=()=>{store.set(topicKey,select.value);update()};update();
  if(!banks.length){
   $('spStart').disabled=true;
   $('spError').textContent=t(Cat.ready?'load_fail':'loading');
  }
  $('spStart').onclick=async()=>{
   if(!topic){setup();$('spError').textContent=t('loading');return}
   const token=++epoch;
   panel.querySelectorAll('select,button:not(#spClose)').forEach(el=>el.disabled=true);
   $('spStart').textContent=t('loading');
   try{
    const list=await Cat.loadQs(topic);
    if(epoch!==token||!panel.open)return;
    store.set(topicKey,topic.id);
    deck=list.filter(q=>q.o?.length>=2&&q.o[q.a]!=null);
    if(!deck.length)throw Error();
    start()
   }catch{if(epoch===token){setup();$('spError').textContent=t('load_fail')}}
  }
 }
 function start(){
  clear();deck=shuffle(deck);players=[];begin()
 }
 function begin(){
  round={right:0,streak:0,best:0,answers:[]};players.push(round);
  deadline=Date.now()+60000;ask();clock=setInterval(tick,120)
 }
 function tick(){
  if(!panel.open)return clear();
  const left=Math.max(0,deadline-Date.now());
  if(!left)return end();
  $('spTime').textContent=Math.ceil(left/1000)+' s';
  $('spFill').style.width=left/600+'%';
  $('spFill').style.background=left<10000?'#ff9865':'#68f6d5'
 }
 const player=i=>w[7]+' '+(i+1);
 function ask(){
  const i=round.answers.length;
  if(i>=deck.length||Date.now()>=deadline)return end();
  phase='playing';
  paint(duo?player(players.length-1):w[0],`<div class="spMeter"><div><span>${esc(topic.name)}</span><b id="spTime"></b></div><div class="spTrack"><i id="spFill"></i></div></div>
   <p class="note">${label(11)} ${i+1} / ${deck.length} ${duo?'':' · '+w[11]+' '+round.right+' · ⚡ '+round.streak}</p>
   <div id="spTask"></div><div class="spLine">${button('spStop',w[28],true)}${button('spSkip',w[24],true)}</div>`);
  $('spStop').onclick=end;$('spSkip').onclick=()=>answer(null);
  options(deck[i],answer);tick()
 }
 function options(q,onPick){
  $('spTask').innerHTML='<h3>'+esc(q.q)+'</h3>'+shuffle(q.o.map((_,j)=>j)).map((j,k)=>`<button class="spOption" data-j="${j}"><b>${k+1}</b>${esc(q.o[j])}</button>`).join('');
  panel.querySelectorAll('.spOption').forEach(b=>b.onclick=()=>onPick(+b.dataset.j))
 }
 function mark(q,j){
  panel.querySelectorAll('.spOption').forEach(b=>{
   b.disabled=true;
   if(+b.dataset.j===q.a)b.classList.add('spYes');
   else if(+b.dataset.j===j)b.classList.add('spNo')
  })
 }
 function answer(j){
  if(phase!=='playing')return;
  if(Date.now()>=deadline)return end();
  phase='feedback';
  const q=deck[round.answers.length];round.answers.push({q,j});
  if(j===q.a){round.right++;round.best=Math.max(round.best,++round.streak)}else round.streak=0;
  if(duo)return ask();
  mark(q,j);$('spSkip').disabled=true;delay=setTimeout(ask,480)
 }
 panel.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||!['playing','retry'].includes(phase))return;
  if(/^[1-9]$/.test(e.key))panel.querySelectorAll('.spOption')[+e.key-1]?.click()
 });
 function end(){
  clear();phase='end';
  if(duo&&players.length===1){
   paint(w[8],`<p>${esc(topic.name)}</p>${button('spGo',w[9])}`);
   $('spGo').onclick=begin;return
  }
  const fresh=!duo&&round.right>record;
  if(fresh){record=round.right;store.set(recordKey,record)}
  const diff=duo?players[0].right-players[1].right:0;
  const title=duo?(diff?w[15]+' · '+player(diff>0?0:1):w[14]):fresh?w[22]:w[13];
  const scores=players.map((p,i)=>`${duo?player(i):w[11]} · ${p.right}/${p.answers.length} · ${w[12]} ${p.best}`);
  const share='Sessiya+ ⚡ '+w[0]+' · '+topic.name+'\n'+scores.join('\n')+'\nhttps://elmin-eyvazov.github.io/sessiya/#b-'+topic.id;
  const wrong=p=>p.answers.filter(({q,j})=>j!==q.a);
  const queue=[...new Set(players.flatMap(p=>wrong(p).map(a=>a.q)))];
  paint(title,`<div class="spMeter">${esc(topic.name)}${scores.map(s=>'<p>'+esc(s)+'</p>').join('')}${duo?'':w[10]+' · '+record}</div>
   <div class="spActions">${button('spAgain',w[16])}${button('spSetup',w[17],true)}${button('spCopy',w[29],true)}</div>
   <div id="spShare"></div>${queue.length?button('spRetry',w[32]+' · '+queue.length):''}
   ${players.map((p,i)=>`<details><summary>${duo?player(i)+' · ':''}${w[18]} (${wrong(p).length})</summary>${wrong(p).map(({q,j})=>`<p><strong>${esc(q.q)}</strong><br>${w[19]} · ${esc(q.o[j]??w[25])}<br><b>${w[20]} · ${esc(q.o[q.a])}</b></p>`).join('')}</details>`).join('')}`);
  $('spAgain').onclick=start;$('spSetup').onclick=setup;
  $('spCopy').onclick=async e=>{
   const dest=$('spShare');
   try{await navigator.clipboard.writeText(share);e.target.textContent=w[30]}
   catch{dest.innerHTML='<textarea readonly aria-label="'+w[31]+'"></textarea>';dest.firstChild.value=share;dest.firstChild.select()}
  };
  if(queue.length)$('spRetry').onclick=()=>retry(queue)
 }
 function retry(queue){
  phase='retry';
  if(!queue.length){
   phase='done';paint(w[33],button('spSetup',w[17]));$('spSetup').onclick=setup;return
  }
  const q=queue[0];
  paint(w[32]+' · '+queue.length,'<div id="spTask"></div><div id="spAfter"></div>');
  options(q,j=>{
   phase='marked';mark(q,j);queue.shift();if(j!==q.a)queue.push(q);
   $('spAfter').innerHTML=button('spContinue',w[34]);$('spContinue').onclick=()=>retry(queue)
  })
 }
 return function(){
  const b=document.createElement('button');b.id='spOpen';b.className='btn';
  b.textContent='⚡ '+words[LANG][0];b.onclick=()=>{setup();panel.showModal()};
  $('welcome').append(b)
 }
})();
