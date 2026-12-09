import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';import assert from 'node:assert/strict';import {writeFile} from 'node:fs/promises';
const {chromium,devices}=await import(process.env.PLAYWRIGHT_MODULE?pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href:'playwright');
const b=await chromium.launch({executablePath:process.env.CHROME_PATH}),results=[];
for(const [name,base] of [...(process.env.BASELINE_URL ? [['baseline',process.env.BASELINE_URL]] : []),['candidate',process.env.TEST_URL||'http://127.0.0.1:5189']]){
 const p=await b.newPage(devices['Pixel 7']),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='2d'?null:original.call(this,type,...args)}});
 await p.goto(base+'/contact/');await p.locator('main h1').waitFor();
 const durations=[];for(const route of ['About','Events','Contact']){const start=Date.now();await p.getByRole('link',{name:route,exact:true}).click();await p.waitForURL(new RegExp('/'+(route==='About'?'aboutus':route.toLowerCase())+'$'));await p.locator('.tx').waitFor({state:'detached',timeout:15000});durations.push(Date.now()-start)}
 if(name==='candidate'){
  assert.ok(Math.max(...durations)<3000,JSON.stringify(durations));
  await p.setViewportSize({width:844,height:390});await p.getByRole('link',{name:'About',exact:true}).click();await p.getByRole('link',{name:'Events',exact:true}).click({force:true});await p.waitForTimeout(500);await p.locator('.tx').waitFor({state:'detached',timeout:3000});
  await p.goBack();await p.locator('main h1').waitFor();await p.goForward();await p.locator('main h1').waitFor();await p.setViewportSize({width:390,height:844});await p.getByRole('link',{name:'Contact',exact:true}).click();await p.waitForURL(/\/contact$/);await p.locator('.tx').waitFor({state:'detached',timeout:3000});
 }
 assert.deepEqual(errors,[]);results.push({name,durations,errors});await p.close();
}await b.close();console.log(results);await writeFile('tmp/canvas-recovery-results.json',JSON.stringify(results,null,2));
