const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');

if (process.env.MULTIRESUME_QA_DISPOSABLE !== '1' || !process.env.ORCA_OUTPUT)
  throw new Error('Temporary smoke must use the isolated runner only.');
const origin='http://127.0.0.1:8123', output=process.env.ORCA_OUTPUT, log=path.join(output,'orca.debug');
const evidence=[];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function readLog(){try{return await fs.readFile(log,'utf8')}catch{return ''}}
function speechLines(s){return s.split('\n').filter(l=>/SPEECH OUTPUT:|SPEECH DISPATCHER: (Speaking|speak)/i.test(l))}
function key(...keys){execFileSync('xdotool',['key','--clearmodifiers',...keys],{timeout:5000});}
async function active(page) {
  await page.bringToFront();
  await sleep(600);
  const title=await page.title();
  const ids=execFileSync('xdotool',['search','--onlyvisible','--class','chromium'],{encoding:'utf8',timeout:5000}).trim().split('\n');
  const matches=ids.filter(id=>execFileSync('xdotool',['getwindowname',id],{encoding:'utf8',timeout:5000}).trim().startsWith(title));
  assert.equal(matches.length,1,'expected exactly one visible window for actual current page title: '+title);
  execFileSync('xdotool',['windowactivate','--sync',matches[0]],{timeout:5000});
  const foreground=execFileSync('xdotool',['getactivewindow','getwindowname'],{encoding:'utf8',timeout:5000}).trim();
  assert.ok(foreground.startsWith(title),'wrong foreground window '+foreground+' expected '+title);
  console.log('X11 active actual window',foreground);
  await sleep(800);
}

async function state(page){
 return await page.evaluate(()=>({tag:document.activeElement?.tagName,text:document.activeElement?.innerText?.trim().slice(0,100),id:document.activeElement?.id,href:document.activeElement?.getAttribute('href'),open:document.querySelector('#resume-section-basic')?.open,hash:location.hash,focused:document.hasFocus()}));
}

const DAY=86400000;
function elapsed(start,time){return (time-start+DAY)%DAY}
function utteranceTime(line){
 const m=line.match(/^(\d\d):(\d\d):(\d\d)\.(\d{3})\d* - /);
 return m?((Number(m[1])*60+Number(m[2]))*60+Number(m[3]))*1000+Number(m[4]):-1;
}
async function tabUntil(page,predicate,label,patterns){
 for(let i=0;i<35;i++){
  const start=Date.now()%DAY;
  key('Tab');await sleep(1000);
  const current=await state(page);
  console.log('TAB_TRANSCRIPT '+JSON.stringify({label,i,current,start}));
  if(predicate(current)){
   // Orca debug file is buffered. Keep this focus on screen for speech, then
   // use the completed transcript, correlated by its actual UTC timestamps.
   await sleep(2200);
   const end=Date.now()%DAY;
   evidence.push({stage:label,required:true,expected:patterns.map(p=>p.source),start,end,current});
   return true;
  }
 }
 evidence.push({stage:label,required:true,matched:false,reason:'physical Tab did not reach target'});
 return false;
}
async function finalizeSpeech(){
 // Browser close and an extra physical focus change above generate events
 // that flush the debug writer. Evaluate exact prior intervals, never a
 // delayed line from a different target.
 await sleep(1500);
 const lines=speechLines(await readLog());
 for(const e of evidence.filter(e=>e.expected)){
  const duration=elapsed(e.start,e.end);
  const observed=lines.filter(line=>{const t=utteranceTime(line);return t!==-1&&elapsed(e.start,t)<=duration});
  const spoken=observed.filter(line=>line.includes('SPEECH OUTPUT:'));
  const dispatcher=observed.filter(line=>line.includes('SPEECH DISPATCHER: Speaking'));
  const matches=line=>e.expected.every(p=>new RegExp(p,'i').test(line));
  e.matched=spoken.some(matches)&&dispatcher.some(matches);
  e.utterances=observed;
  console.log('ORCA_TARGET '+JSON.stringify(e));
 }
}
(async()=>{
 assert.match(process.env.QA_CHECKOUT_SHA||'',/^[a-f0-9]{40}$/,'exact source checkout required');
 const browser=await chromium.launch({headless:false,args:['--force-renderer-accessibility','--no-sandbox','--disable-dev-shm-usage','--start-maximized','--window-size=1280,900']});
 const context=await browser.newContext({viewport:null});
 await context.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 const page=await context.newPage();
 try{
  await page.goto(origin+'/login');await active(page);
  await page.locator('#email').fill('orca-owner@example.test');
  await page.locator('#password').fill('password');
  await page.getByRole('button',{name:/Sign in/}).click();
  await page.waitForURL(origin+'/user/dashboard');
  await active(page);await sleep(2500);
  console.log('DASHBOARD_START '+JSON.stringify(await state(page)));
  if(await tabUntil(page,s=>s.tag==='A' && s.text==='My Resumes','My Resumes',[/my resumes/i,/link/i])){
   key('Return');try{await page.waitForURL(origin+'/user/resumes',{timeout:5000})}catch{}
   evidence.push({stage:'My Resumes physical Return opens route',required:true,matched:page.url()===origin+'/user/resumes'});
   console.log('MY_RESUMES_ROUTE '+page.url());
  }
  await page.goto(origin+'/user/resumes/create');await active(page);await sleep(2500);
  console.log('EDITOR_START '+JSON.stringify(await state(page)));
  if(await tabUntil(page,s=>s.tag==='A' && s.href==='#resume-section-basic','Basic Information',[/basic information/i,/link/i])){
   assert.equal((await state(page)).open,false,'section must start closed');
   key('Return');try{await page.waitForFunction(()=>document.querySelector('#resume-section-basic').open,{},{timeout:5000})}catch{}
   console.log('EDITOR_AFTER_RETURN '+JSON.stringify(await state(page)));
   const expanded=await page.locator('#resume-section-basic').evaluate(e=>e.open);
   evidence.push({stage:'section activation expanded',required:true,matched:expanded});
   if(expanded){await tabUntil(page,s=>s.id==='title','Title field',[/resume title/i,/entry|edit|text/i]);key('Tab');await sleep(1400);}
  }
  await browser.close();await finalizeSpeech();
  const required=evidence.filter(e=>e.required===true);
  console.log('ORCA_REQUIRED_RESULTS '+JSON.stringify(required.map(e=>({stage:e.stage,matched:e.matched}))));
  assert.ok(required.length===5&&required.every(e=>e.matched),'Focused navigation not fully verified; inspect evidence');
 }finally{
  await fs.writeFile(path.join(output,'screen-reader-observations.json'),JSON.stringify({testedSource:process.env.QA_CHECKOUT_SHA,browser:browser.version(),evidence},null,2));
  await browser.close().catch(()=>{});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
