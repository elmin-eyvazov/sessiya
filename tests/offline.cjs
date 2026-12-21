const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('http'),fs=require('fs'),path=require('path');
const base=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const rel=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html',file=path.resolve(base,rel);
 if(!file.startsWith(base+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html','.json':'application/json'})[path.extname(file)]||'application/octet-stream');
 res.end(fs.readFileSync(file))
});
server.listen(0,'127.0.0.1',async()=>{
 let b;
 try{
 b=await chromium.launch({channel:'chrome',headless:true,args:['--host-resolver-rules=MAP localhost 127.0.0.1, MAP *.googleapis.com ~NOTFOUND, MAP www.gstatic.com ~NOTFOUND']});
 const p=await b.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>console.error(e));
 const url='http://localhost:'+server.address().port+'/';
 await p.addInitScript(()=>caches.open('independent-project'));
 await p.goto(url);
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const start=await p.evaluate(async()=>{const pack=await Cat.loadPack();return [Object.keys(pack).length, Object.values(pack).flat().length,await caches.keys()]});
 console.log(start);assert(start[2].includes('independent-project'));
 await p.waitForFunction(async()=>!!(await caches.match('data/practice.json')));
 await p.context().setOffline(true);await p.reload();await p.waitForFunction(()=>Cat.ready);
 const offline=await p.evaluate(async()=>{const m=Cat.staticMetas[0];return [Cat.staticMetas.length,(await Cat.loadQs(m)).length]});
 assert.deepEqual(offline,[20,25]);console.log('Offline data PASS',offline)
 }catch(e){console.error(e);process.exitCode=1}finally{await b?.close();server.close()}
})
