// Read explicit keys only. Keep unanswered and mixed items instead of discarding them.
function readStudyFile(text){
 const rows=[],keys=new Map();
 const heading=/^(?:ответы|ключ(?:и)?(?: ответов)?|answers|answer key|cavablar|cavab açarı)\s*:?\s*(.*)$/iu;
 const answer=/^(?:(?:правильн(?:ый|ые)\s+)?ответ(?:ы)?|(?:correct )?answers?|(?:düzgün )?cavab|javob)\s*[:=–-]\s*(.*)$/iu;
 const question=/^(?:(?:вопрос|question|sual)\s*№?\s*)?(\d{1,4})\s*[.)\]:-]\s*(?:Sual\s*:\s*)?(.+)$/iu;
 const opt=/^([A-HА-Ж])\s*(\)\)|[.):])\s*(.+)$/iu;
 const mark=/^[√✓✔✅☑*+]\s*|^\[x\]\s*|\s*(?:[√✓✔✅☑•]|\[x\])$/giu;
 const lines=text.replace(/\r\n?/g,'\n')
  .replace(/(\S)[ \t]+(?=(?:правильный\s+ответ|ответ|correct answer|answer|cavab)\s*[:=])/giu,'$1\n')
  .replace(/([?])[ \t]+(?=A[).]\s)/g,'$1\n')
  .replace(/(\S)[ \t]+(?=[B-HБ-Ж][)]\s)/gu,(m,c)=>/[√✓✔✅☑+*]/u.test(c)?m:c+'\n')
  .split('\n').map(normLine).filter(Boolean);
 const numeric=lines.some(l=>/^\d+\.\s+\S/.test(l))&&lines.some(l=>/^1\)\s+\S/.test(l))&&lines.some(l=>/^2\)\s+\S/.test(l));
 let block,table=false;
 const dropMark=s=>s.replace(mark,'').trim();
 const open=(q,n)=>{block={q,n,o:[],labels:[],indices:[],key:''};rows.push(block)};
 for(let line of lines){
  if(/^\d+\/\d+$/.test(line))continue;
  const head=line.match(heading);
  if(head&&(!head[1]||/^\d+\s*[.):-]?\s*[A-HА-Ж]/iu.test(head[1]))){table=true;line=head[1]}
  if(table){
   for(const m of line.matchAll(/(\d+)\s*[.):–-]?\s*([A-HА-Ж])(?=[,;\s]|$)/giu))keys.set(+m[1],m[2]);
   continue
  }
  if(numeric&&block&&/^[1-8]\)\s+/.test(line))line=String.fromCharCode(64+Number(line[0]))+line.slice(1);
  const start=line.match(question);
  if(start){open(start[2],+start[1]);continue}
  const ref=line.match(answer);
  if(ref&&block){block.key=ref[1];block.after=true;continue}
  const plain=line.replace(/^(?:вопрос|sual|question)\s*:\s*/iu,'');
  const stripped=dropMark(line),letter=stripped.match(opt);
  const bullet=line.match(/^(?:[•●▪◦√✓✔✅☑+]|[-–]\s|\[[ xX]\])\s*(.+)$/u);
  if(block&&(letter||bullet)&&!block.after){
   const value=letter?letter[3]:bullet[1],clean=dropMark(value);
   if(stripped!==line||value!==clean||letter?.[2]==='))')block.indices.push(block.o.length);
   block.labels.push(letter?letter[1].toUpperCase():String.fromCharCode(65+block.o.length));
   block.o.push(clean);block.after=false;continue
  }
  if(plain!==line||line.endsWith('?')&&(!block||block.after||block.o.length||block.q.endsWith('?'))){open(plain,rows.length+1);continue}
  if(!block)continue;
  if(block.after)block.key+=' '+line;
  else if(block.o.length)block.o[block.o.length-1]+=' '+line;
  else block.q+=' '+line
 }
 const parsed=rows.map(b=>{
  const parts=b.q.split(/\s+(?:(?:правильный )?ответ|answer|cavab)\s*:\s*/iu);
  const q=parts[0].trim(),key=(keys.get(b.n)||b.key||parts[1]||'').trim();
  if(b.o.length<2)return {q,ans:key};
  let indices=b.indices;
  if(key){
   const direct=b.o.findIndex(s=>s.toLowerCase()===key.toLowerCase());
   const refs=key.toUpperCase().replace(/[.)]/g,'').split(/[\s,;/]+/).map(s=>{
    const i=b.labels.indexOf(s);
    if(i>=0)return i;
    if(/^[1-8]$/.test(s)&&+s<=b.o.length)return +s-1;
    return b.labels.indexOf(({А:'A',В:'B',С:'C',Е:'E',A:'А',B:'В',C:'С',E:'Е'})[s])
   });
   indices=direct>=0?[direct]:refs.every(i=>i>=0)?refs:[];
  }
  indices=[...new Set(indices)];
  return {q,o:b.o,a:indices[0]??-1,...(indices.length>1?{multi:indices}:{})}
 });
 if(!parsed.some(x=>x.o)&&/•\s*$/m.test(text)){
  const legacy=parseBank(text);if(legacy.length>=parsed.length&&legacy.length)return legacy
 }
 return parsed
}
