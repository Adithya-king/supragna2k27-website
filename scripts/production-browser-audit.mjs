import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium, firefox, webkit, devices } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright');
import { writeFile,mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base=process.env.TEST_URL||'http://127.0.0.1:5185/supragna2k27-website';
const output=process.env.AUDIT_OUTPUT||'tmp/production-audit';await mkdir(output,{recursive:true});const rows=[];
const engines=process.env.TEST_ENGINES?.split(',')||['chromium'];
for(const name of engines){
 const engine={chromium,firefox,webkit}[name];let browser;
 try{browser=await engine.launch(name==='chromium'?{headless:true,executablePath:process.env.CHROME_PATH}:{headless:true})}catch(e){rows.push({engine:name,unavailable:e.message});continue}
 const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*.glb*',r=>r.abort()); // Layout coverage is independent of decorative model downloads.
 const paths=['','events','aboutus','register','register?for=sponsorship','contact','sponsors','mediaPartners','brochure','schools','school-of-engineering','school-of-science','school-of-management','school-of-arts-and-commerce','school-of-law','unknown-audit-path'];
 for(const width of [320,360,390,430,768,1024,1440,1920]){
  await p.setViewportSize({width,height:900});
  for(const path of paths){
   const [route,query]=path.split('?');const r=await p.goto(`${base}/${route ? `${route}/` : ''}${query ? `?${query}` : ''}`);if(!path){await p.getByRole('button',{name:'Enter',exact:true}).click();await p.waitForTimeout(1600)}
   await p.locator('main h1').first().waitFor();
   const detail=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,canonical:document.querySelector('link[rel="canonical"]')?.href,noindex:document.querySelector('meta[name="robots"]')?.content,title:document.title}));
   assert.equal(detail.overflow,false,`${name}/${width}/${path}: overflow`);
   if(path==='unknown-audit-path')assert.equal(detail.noindex,'noindex');
   else assert.equal(detail.canonical,`https://supragna.in/${path.split('?')[0]?path.split('?')[0]+'/':''}`);
   rows.push({engine:name,width,path,status:r.status(),...detail});
  }
  await writeFile(output+'/browser-layout-partial.json',JSON.stringify(rows,null,2));
 }
 // Same-page query removal and context retention; Back/Forward and ordinary cinematic navigation.
 await p.goto(base+'/register?school=engineering&dept=ce&event=ce-1');await p.getByText(/Bridge It · Civil Engineering/).waitFor();
 assert.equal(await p.locator('a[href="https://vrsec.campx.in/sahe/events/public/register/b-HCbDtPbE"]').count(),1);
 await p.getByRole('link',{name:'Register',exact:true}).click();await p.waitForURL(base+'/register');
 await p.getByRole('button',{name:'Sponsorship',exact:true}).click();await p.waitForURL(base+'/register?for=sponsorship');
 await p.getByRole('link',{name:'Events',exact:true}).click();await p.waitForURL(/\/events$/,{timeout:12000});await p.locator('.tx').waitFor({state:'detached',timeout:12000});
 await p.goBack();await p.waitForURL(base+'/register?for=sponsorship');await p.goForward();await p.waitForURL(/\/events$/);
 await p.getByRole('button',{name:'CE CIVIL ENGINEERING',exact:false}).count();
 rows.push({engine:name,functional:true,errors});assert.deepEqual(errors,[]);
 await browser.close();
}
await writeFile(output+`/browser-layout-${engines.join('-')}.json`,JSON.stringify(rows,null,2));console.log({visits:rows.filter(r=>r.path!==undefined).length,engines,results:rows.filter(r=>r.unavailable||r.functional)});
