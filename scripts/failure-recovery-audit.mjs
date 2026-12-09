import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium,devices } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright');
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const base=process.env.TEST_URL||'http://127.0.0.1:5185/supragna2k27-website';
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH});const results=[];
for(const scenario of ['stalled-model','failed-transition-chunk','no-canvas2d','no-webgl','failed-image-decode','stopped-transition-frames','back-during-transition','failed-route-chunk','rapid-navigation']){
 const p=await b.newPage(scenario==='failed-image-decode'?devices['Pixel 7']:{viewport:{width:1440,height:900}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 if(scenario==='stalled-model')await p.route('**/*.glb*',()=>new Promise(()=>{}));
 else if(scenario==='failed-transition-chunk')await p.route('**/FireDragonTransition-*.js',r=>r.abort());
 else if(scenario==='failed-route-chunk')await p.route('**/Brochure-*.js',r=>r.abort());
 if(scenario==='no-canvas2d'||scenario==='no-webgl')await p.addInitScript(kind=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(kind==='no-canvas2d'?type==='2d':type.startsWith('webgl'))return null;return original.call(this,type,...args)}},scenario);
 if(scenario==='failed-image-decode')await p.addInitScript(()=>{HTMLImageElement.prototype.decode=()=>Promise.reject(Error('decode unavailable'))});
 if(scenario==='stopped-transition-frames')await p.addInitScript(()=>{const raf=requestAnimationFrame;window.requestAnimationFrame=callback=>raf(t=>{if(!document.querySelector('.tx'))callback(t)})});
 if(scenario==='no-canvas2d'){
  await p.goto(base+'/');await p.getByRole('button',{name:'Enter',exact:true}).click();await p.getByRole('link',{name:'Contact',exact:true}).click();await p.waitForURL(/\/contact$/,{timeout:15000});
 }else{
  await p.goto(base+'/contact/');await p.locator('main h1').waitFor();
  if(scenario==='failed-route-chunk'){
   await p.getByRole('link',{name:'Brochure',exact:true}).click();await p.getByRole('alert').first().waitFor({timeout:16000});assert.equal(await p.locator('.tx').count(),0);
  }else if(scenario==='back-during-transition'){
   await p.getByRole('link',{name:'Sponsors',exact:true}).click();await p.waitForURL(/\/sponsors$/);await p.locator('.tx').waitFor({state:'detached'});
   await p.getByRole('link',{name:'About',exact:true}).click();await p.waitForTimeout(100);await p.goBack();await p.waitForURL(/\/contact\/$/);await p.locator('.tx').waitFor({state:'detached',timeout:5000});await p.waitForTimeout(4500);assert.match(p.url(),/\/contact\/$/);
  }else if(scenario==='rapid-navigation'){
   await p.getByRole('link',{name:'About',exact:true}).click();await p.getByRole('link',{name:'Events',exact:true}).click({force:true});await p.waitForURL(/\/(aboutus|events)$/);await p.locator('.tx').waitFor({state:'detached',timeout:15000});
  }else{
   const start=Date.now();await p.getByRole('link',{name:'About',exact:true}).click();await p.waitForURL(/\/aboutus$/,{timeout:15000});await p.locator('.tx').waitFor({state:'detached',timeout:15000});results.push({scenario,navigationMs:Date.now()-start});
  }
 }
 assert.deepEqual(errors,[],`${scenario}: uncaught errors`);results.push({scenario,passed:true,url:p.url()});await p.close();console.log(scenario,'passed');
}
// A failed lazy page rendered directly is contained by the route boundary.
const p=await b.newPage();await p.route('**/Brochure-*.js',r=>r.abort());await p.goto(base+'/brochure/');await p.getByRole('alert').waitFor();results.push({scenario:'direct-lazy-failure',passed:true});await p.close();
await b.close();await writeFile('tmp/production-audit/failure-recovery.json',JSON.stringify(results,null,2));
