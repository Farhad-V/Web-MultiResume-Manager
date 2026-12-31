const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const origin = process.env.MULTIRESUME_QA_URL || 'http://127.0.0.1:8123';
if (process.env.MULTIRESUME_QA_DISPOSABLE !== '1' || origin !== 'http://127.0.0.1:8123')
  throw new Error('Browser acceptance is restricted to the designated disposable localhost instance.');
const owner = 'owner-browser-qa@example.test';
const admin = 'admin-browser-qa@example.test';
const inactive = 'inactive-browser-qa@example.test';
const fixturePassword = 'password';
const publicPassword = 'synthetic-sharing-password';
const replacementPassword = 'synthetic-replacement-password';
const resumeTitle = 'Synthetic Browser QA Resume';
const editedTitle = 'Synthetic Browser QA Updated Resume';
const findings = [];
const evidence = [];

function note(check, details, status = 'observed') {
  const item = { check, status, ...details };
  evidence.push(item);
  console.log('QA_EVIDENCE ' + JSON.stringify(item));
}
function finding(check, details) {
  findings.push({ check, ...details });
  console.log('QA_FINDING ' + JSON.stringify({check, ...details}));
}
async function restrict(context, page) {
  await context.route('**/*', route =>
    route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  return errors;
}
async function login(page, email) {
  await page.goto(origin + '/login');
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(fixturePassword);
  await page.getByRole('button', { name: /Sign in/ }).click();
}
async function theme(page, mode, colorScheme) {
  await page.emulateMedia({ colorScheme });
  await page.locator('select[data-appearance]:visible').selectOption(mode);
  const target = mode === 'system' ? colorScheme : mode;
  await expect(page.locator('html')).toHaveAttribute('data-theme', target);
  // A data-theme attribute change precedes CSS transition completion. Scan
  // actual settled colors instead of an arbitrary intermediate animation frame.
  // Never suppress axe findings or disable normal motion for the audit.
  const settled = await page.evaluate(async () => {
    const sample = () => [...document.querySelectorAll('.bg-surface.shadow-xs.transition, .rf-navigation button.bg-surface')]
      .filter(el => el.getBoundingClientRect().width && el.getBoundingClientRect().height)
      .map(el => ({background:getComputedStyle(el).backgroundColor, foreground:getComputedStyle(el).color}));
    const immediate = sample();
    // Force style evaluation, then allow transitions to be registered.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    // Closed details can retain unresolved animations on nonrendered
    // descendants; axe evaluates the rendered UI. Poll live finite
    // transitions on visible targets, not a stale array of finished promises.
    const active = () => document.getAnimations().filter(animation => {
      if (!Number.isFinite(animation.effect?.getComputedTiming().endTime) ||
          !(animation.playState === 'running' || animation.pending)) return false;
      const element = animation.effect?.target;
      if (!(element instanceof Element) || !element.isConnected) return false;
      const closed = element.closest('details:not([open])');
      if (closed && element !== closed && !element.closest('summary')) return false;
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 &&
        element.checkVisibility({checkVisibilityCSS:true,contentVisibilityAuto:true});
    });
    let moving = active();
    const finiteTransitions = moving.length;
    const deadline = performance.now() + 2000;
    while (moving.length && performance.now() < deadline) {
      await new Promise(resolve => setTimeout(resolve, 16));
      moving = active();
    }
    await new Promise(resolve => requestAnimationFrame(resolve));
    moving = active();
    const completed = moving.length === 0;
    const pending = moving.map(animation => ({
      target: animation.effect?.target?.tagName,
      classes: animation.effect?.target?.getAttribute('class'),
      property: animation.transitionProperty || animation.animationName,
      state: animation.playState
    }));
    const final = sample();
    const surface = getComputedStyle(document.documentElement).getPropertyValue('--rf-surface').trim();
    // Resolve the CSS token through the browser's own serialization (the
    // production minifier can shorten #ffffff to #fff).
    const probe = document.createElement('span');
    probe.style.cssText = 'position:fixed;visibility:hidden;background-color:var(--rf-surface)';
    document.body.append(probe);
    const expectedBackground = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return {immediate, final, surface, expectedBackground, finiteTransitions, completed, pending};
  });
  note('theme-settle', {mode,scheme:colorScheme,target,...settled});
  expect(settled.completed, 'finite theme transitions must settle within 2 seconds').toBe(true);
  // All sampled controls/cards use the actual theme surface token.
  for (const control of settled.final) expect(control.background).toBe(settled.expectedBackground);
}
async function focusEvidence(page, label, count = 8) {
  const order = [];
  await page.evaluate(() => document.activeElement?.blur());
  for (let i = 0; i < count; i++) {
    await page.keyboard.press('Tab');
    order.push(await page.evaluate(() => {
      const el = document.activeElement, r = el.getBoundingClientRect(), s = getComputedStyle(el);
      return { tag: el.tagName, id: el.id, name: el.getAttribute('aria-label') || el.innerText?.trim().slice(0,100) || el.getAttribute('name'),
        visible: r.width > 0 && r.height > 0, focusVisible: el.matches(':focus-visible'),
        outline: s.outline, shadow: s.boxShadow, border: s.borderColor };
    }));
  }
  note('keyboard-focus:' + label, { order });
  if (order.some(o => !o.visible)) finding('keyboard-focus:' + label, {severity:'review', reason:'Tab reached an element without a visible bounding box', order});
}
async function checkInputBoundaries(page,label,mode,scheme) {
  // Scope to actual rendered text/password fields whose fill and surrounding
  // surface do not independently provide a 3:1 visible field boundary.
  const selectors=label==='login'?['#email','#password']:label==='editor'?['#title','#email','#resume_password']:[];
  if(!selectors.length)return;
  const samples=await page.evaluate(selectors=>{
    const canvas=document.createElement('canvas');canvas.width=1;canvas.height=1;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const rgb=color=>{
      ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);
      return [...ctx.getImageData(0,0,1,1).data];
    };
    const lum=color=>rgb(color).slice(0,3).map(v=>{
      v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
    }).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
    const contrast=(a,b)=>{const x=lum(a),y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
    const surface=element=>{
      for(let node=element;node;node=node.parentElement){
        const color=getComputedStyle(node).backgroundColor;
        if(rgb(color)[3]===255)return color;
      }
      throw Error('No opaque surrounding surface');
    };
    return selectors.map(selector=>{
      const element=document.querySelector(selector);
      if(!element||!element.checkVisibility({checkVisibilityCSS:true,contentVisibilityAuto:true})||!element.getBoundingClientRect().width)
        throw Error('Expected rendered field: '+selector);
      if(element.matches(':focus'))element.blur();
      const style=getComputedStyle(element), border=style.borderTopColor, fill=surface(element), adjacent=surface(element.parentElement);
      return {selector,border,fill,adjacent,borderWidth:style.borderTopWidth,
        boundaryRatio:contrast(border,adjacent),fillRatio:contrast(fill,adjacent)};
    });
  },selectors);
  note('input-boundary-contrast:'+label,{mode,scheme,samples});
  for(const sample of samples){
    expect(parseFloat(sample.borderWidth)).toBeGreaterThan(0);
    expect(sample.boundaryRatio, sample.selector+' actual border versus surrounding surface').toBeGreaterThanOrEqual(3);
  }
}
async function audit(page, label, outputDir, modes = true) {
  const modesToCheck = modes ? [['light','light'],['dark','dark'],['system','dark'],['system','light']] : [['light','light']];
  for (const [mode, scheme] of modesToCheck) {
    await theme(page, mode, scheme);
    await checkInputBoundaries(page,label,mode,scheme);
    await page.addScriptTag({path: require.resolve('axe-core')});
    const axe = await page.evaluate(async () => window.axe.run({
      runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
    }));
    const result = {
      page: label, mode, scheme, axeVersion: axe.testEngine.version,
      violations: axe.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,
        nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html}))})),
      incomplete: axe.incomplete.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),
      passedRules: axe.passes.length
    };
    await fs.writeFile(path.join(outputDir, label+'-'+mode+'-'+scheme+'.json'), JSON.stringify(result,null,2));
    note('axe:'+label, {mode,scheme,passedRules:result.passedRules,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),incomplete:result.incomplete.map(v=>v.id)});
    if (['dashboard','public-password'].includes(label)) expect(result.violations.filter(v=>v.id==='color-contrast')).toEqual([]);
    for (const v of result.violations) finding('axe:'+label+':'+mode+':'+scheme, {severity:v.impact,rule:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.summary}))});
  }
  await theme(page,'light','light');
  // Chromium accessibility tree is useful semantic evidence, not a screen-reader audio test.
  const cdp = await page.context().newCDPSession(page);
  const ax = await cdp.send('Accessibility.getFullAXTree');
  const semanticNodes = ax.nodes.filter(n=>!n.ignored && ['heading','navigation','main','link','button','textbox','combobox','alert','status','checkbox'].includes(n.role?.value))
    .map(n=>({role:n.role?.value,name:n.name?.value,description:n.description?.value}));
  await fs.writeFile(path.join(outputDir,label+'-accessibility-tree.json'),JSON.stringify(semanticNodes,null,2));
  await cdp.detach();
  note('chromium-ax:'+label,{semanticNodes:semanticNodes.length,unnamedControls:semanticNodes.filter(n=>['textbox','button','combobox','checkbox'].includes(n.role)&&!n.name).length});
}
async function reflow(page, label, outputDir) {
  for (const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    const sample = await page.evaluate(() => ({
      client:document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth,
      viewport:innerWidth, controls:[...document.querySelectorAll('button,a,input,select,summary')].filter(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&getComputedStyle(el).visibility!=='hidden')
      .map(el=>({tag:el.tagName,name:el.getAttribute('aria-label')||el.innerText?.trim().slice(0,80)||el.getAttribute('name'),w:Math.round(el.getBoundingClientRect().width),h:Math.round(el.getBoundingClientRect().height)}))
    }));
    const smallTargets=sample.controls.filter(c=>c.w<24||c.h<24);
    note('reflow:'+label,{width,client:sample.client,scroll:sample.scroll,smallTargets});
    if(sample.scroll>sample.client+1) finding('reflow:'+label,{severity:'major',width,client:sample.client,scroll:sample.scroll});
    await page.screenshot({path:path.join(outputDir,label+'-'+width+'.png'),fullPage:true});
  }
  // 320 CSS px is representative reflow at a 1280px window under 400% zoom;
  // this headless CDP check is pinch zoom, not OS/browser UI zoom.
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:2});
  const zoom = await page.evaluate(()=>({scale:visualViewport.scale,width:visualViewport.width,documentWidth:document.documentElement.clientWidth}));
  note('pinch-zoom:'+label,zoom);
  await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1});
  await cdp.detach();
}
async function download(page, link, compareBytes) {
  const [file] = await Promise.all([page.waitForEvent('download'), link.click()]);
  const bytes = await fs.readFile(await file.path());
  expect(bytes.subarray(0,5).toString()).toBe('%PDF-');
  expect(bytes.length).toBeGreaterThan(100);
  if(compareBytes) expect(bytes.equals(compareBytes)).toBe(true);
  note('download',{filename:file.suggestedFilename(),bytes:bytes.length,exactFixture:!!compareBytes},'pass');
}
async function noFollow(page,url,status) {
  const response=await page.request.get(url,{maxRedirects:0});
  expect(response.status()).toBe(status);
  return response;
}
async function openSection(page, name) {
  await page.getByRole('navigation',{name:'Resume sections'}).getByRole('link',{name,exact:true}).click();
}
async function closeContext(context) { await context.close(); }

test('representative isolated desktop/mobile, role, resume and sharing journeys, with accessibility observations', async ({ browser }, testInfo) => {
  test.setTimeout(240000);
  const outputDir = testInfo.outputPath('observations');
  await fs.mkdir(outputDir,{recursive:true});
  const ownerContext=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
  const page=await ownerContext.newPage();
  const errors=await restrict(ownerContext,page);
  const visitorContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
  const visitor=await visitorContext.newPage();
  const visitorErrors=await restrict(visitorContext,visitor);
  const adminContext=await browser.newContext({viewport:{width:1280,height:900}});
  const adminPage=await adminContext.newPage();
  const adminErrors=await restrict(adminContext,adminPage);
  const inactiveContext=await browser.newContext();
  const inactivePage=await inactiveContext.newPage();
  const inactiveErrors=await restrict(inactiveContext,inactivePage);
  const fixture = process.env.MULTIRESUME_QA_PDF;
  assert.ok(fixture,'Synthetic PDF fixture is required');
  const bytes = await fs.readFile(fixture);
  let publicUrl, resumeId;
  try {
    await test.step('guest redirects, authentication keyboard, synthetic owner/admin/inactive and role restrictions', async()=>{
      await page.goto(origin+'/user/resumes');
      await expect(page).toHaveURL(origin+'/login');
      await expect(page.getByRole('heading',{name:'Sign in to your workspace'})).toBeVisible();
      await expect.poll(()=>page.evaluate(()=>!!window.Alpine&&!!window.axios)).toBe(true);
      await page.locator('#email').focus();
      await page.keyboard.press('Tab');
      await expect(page.locator('#password')).toBeFocused();
      await expect(page.locator('#password')).toHaveCSS('outline-width','3px');
      await expect(page.locator('#password')).toHaveCSS('outline-style','solid');
      await page.keyboard.press('Shift+Tab');
      await expect(page.locator('#email')).toBeFocused();
      await expect(page.locator('#email')).toHaveCSS('outline-width','3px');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button',{name:'Show password'})).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('#password')).toHaveAttribute('type','text');
      await page.keyboard.press('Enter');
      await expect(page.locator('#password')).toHaveAttribute('type','password');
      await focusEvidence(page,'login');
      await audit(page,'login',outputDir);
      await reflow(page,'login',outputDir);
      await page.setViewportSize({width:1280,height:900});
      await page.locator('#email').fill(owner);
      await page.locator('#password').fill(fixturePassword);
      await page.getByRole('button',{name:/Sign in/}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
      await noFollow(page,origin+'/admin/dashboard',403);
      await page.getByRole('link',{name:'Dashboard',exact:true}).click();
      await expect(page).toHaveURL(origin+'/user/dashboard');
      await expect(page.getByRole('heading',{name:'User Dashboard'})).toBeVisible();
      await login(adminPage,admin);
      await expect(adminPage).toHaveURL(origin+'/admin/dashboard');
      await expect(adminPage.getByRole('heading',{name:'Admin Dashboard'})).toBeVisible();
      await noFollow(adminPage,origin+'/user/resumes',403);
      await adminPage.getByRole('link',{name:'Manage Users',exact:true}).first().click();
      await expect(adminPage.getByText('Browser QA Owner',{exact:true})).toBeVisible();
      await expect(adminPage.getByText('Browser QA Inactive',{exact:true})).toBeVisible();
      await login(inactivePage,inactive);
      await expect(inactivePage).toHaveURL(origin+'/login');
      await expect(inactivePage.getByText(/credentials|match/i)).toBeVisible();
      await expect.poll(async()=> (await inactivePage.request.get(origin+'/user/dashboard',{maxRedirects:0})).status()).toBe(302);
      const loginError=await inactivePage.locator('#email').getAttribute('aria-invalid');
      await expect(inactivePage.locator('#email')).toHaveAttribute('aria-describedby','login-email-error');
      await expect(inactivePage.locator('#login-email-error')).toHaveAttribute('role','alert');
      note('inactive-login',{ariaInvalid:loginError,alertCount:await inactivePage.getByRole('alert').count()},'pass');
      await focusEvidence(page,'dashboard');
      const ownerMenu=page.getByRole('button',{name:'Browser QA Owner'});
      await ownerMenu.focus();
      await expect(ownerMenu).toHaveCSS('outline-width','3px');
      await expect(ownerMenu).toHaveCSS('outline-style','solid');
      await audit(page,'dashboard',outputDir);
      // Verify the actual reduced-motion media query suppresses these
      // transitions; normal-mode axe scans above retain genuine motion.
      await page.emulateMedia({reducedMotion:'reduce'});
      await theme(page,'dark','dark');
      const reduced = await page.evaluate(() => ({
        media: matchMedia('(prefers-reduced-motion: reduce)').matches,
        durations:[...document.querySelectorAll('.bg-surface.shadow-xs.transition, .rf-navigation button.bg-surface')]
          .filter(el => el.getBoundingClientRect().width && el.getBoundingClientRect().height)
          .map(el => ({transition:getComputedStyle(el).transitionDuration,animation:getComputedStyle(el).animationDuration}))
      }));
      expect(reduced.media).toBe(true);
      expect(reduced.durations.length).toBeGreaterThan(0);
      for(const value of reduced.durations) {
        expect(value.transition).toBe('0s');
        expect(value.animation).toBe('0s');
      }
      note('reduced-motion:dashboard',reduced,'pass');
      await page.emulateMedia({reducedMotion:'no-preference'});
      await theme(page,'light','light');
      await reflow(page,'dashboard',outputDir);
      await page.setViewportSize({width:390,height:844});
      await page.getByRole('button',{name:'Toggle navigation'}).click();
      await expect(page.getByRole('button',{name:'Toggle navigation'})).toHaveAttribute('aria-expanded','true');
      await page.locator('#mobile-navigation').getByRole('link',{name:'My Resumes',exact:true}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
    });
    await test.step('create resume, invalid collapsed section reveal/focus, real form upload and dynamic skill fields', async()=>{
      await page.getByRole('link',{name:'Create your first resume'}).click();
      await expect(page).toHaveURL(origin+'/user/resumes/create');
      await expect(page.getByRole('heading',{name:'Create New Resume'})).toBeVisible();
      await expect(page.locator('#resume-section-basic')).not.toHaveAttribute('open','');
      await page.getByRole('button',{name:'Create Resume',exact:true}).click();
      await expect(page.locator('#resume-section-basic')).toHaveAttribute('open','');
      await expect(page.locator('#title')).toBeFocused();
      note('collapsed-invalid-reveal',{field:'title',section:'Basic Information'},'pass');
      await focusEvidence(page,'editor');
      await audit(page,'editor',outputDir);
      await reflow(page,'editor',outputDir);
      // A server-side validation error and semantic announcement, not a fake injected DOM error.
      await page.setViewportSize({width:390,height:844});
      await page.locator('#title').fill(resumeTitle);
      await page.locator('#full_name').fill('Synthetic Applicant');
      await page.locator('#job_position').fill('Synthetic Developer');
      await page.locator('#download_resume_type').selectOption('both');
      await page.getByRole('button',{name:'Create Resume',exact:true}).click();
      await expect(page.getByRole('alert').filter({hasText:'Please review the highlighted fields.'})).toBeVisible();
      await expect(page.getByText(/Please upload a PDF resume file/).first()).toBeVisible();
      note('server-validation-announcement',{role:'alert',error:'missing uploaded PDF in both mode'},'pass');
      await page.locator('#uploaded_resume_file').setInputFiles(fixture);
      await openSection(page,'Skills');
      await expect(page.locator('#resume-section-skills')).toHaveAttribute('open','');
      await page.getByRole('button',{name:/Add Skill/}).click();
      await expect(page.locator('.skill-item')).toHaveCount(2);
      await page.locator('.skill-item').first().getByLabel('Skill Name',{exact:true}).fill('Synthetic Skill A');
      await page.locator('.skill-item').last().getByLabel('Skill Name',{exact:true}).fill('Synthetic Skill B');
      await page.getByRole('button',{name:'Create Resume',exact:true}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
      await expect(page.getByText('Resume created successfully.')).toBeVisible();
      const card=page.locator('[data-resume-card]').filter({hasText:resumeTitle});
      await expect(card).toBeVisible();
      publicUrl=await card.getByRole('link',{name:/View .* in a new tab/}).getAttribute('href');
      const editUrl=await card.getByRole('link',{name:'Edit '+resumeTitle}).getAttribute('href');
      resumeId=editUrl.match(/\/resumes\/(\d+)\/edit$/)?.[1];
      assert.ok(publicUrl?.startsWith(origin+'/resume/')&&resumeId);
      const ownerFile=await noFollow(page,origin+'/resume-files/'+resumeId+'/uploaded',200);
      expect((await ownerFile.body()).equals(bytes)).toBe(true);
      await page.reload();
      await page.getByRole('link',{name:'Edit '+resumeTitle}).click();
      await openSection(page,'Basic Information');
      await expect(page.locator('#full_name')).toHaveValue('Synthetic Applicant');
      await page.locator('#title').fill(editedTitle);
      await openSection(page,'Skills');
      await expect(page.locator('.skill-item').first().getByLabel('Skill Name',{exact:true})).toHaveValue('Synthetic Skill A');
      await page.locator('.skill-item').last().getByLabel('Skill Name',{exact:true}).fill('Synthetic Skill Updated');
      await page.getByRole('button',{name:'Update Resume',exact:true}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
      await expect(page.getByText('Resume updated successfully.')).toBeVisible();
      await page.locator('[data-resume-search]').fill('No such resume');
      await expect(page.getByText('No matching resumes')).toBeVisible();
      await page.getByRole('button',{name:'Clear filters'}).click();
      await expect(page.getByRole('heading',{name:editedTitle})).toBeVisible();
      await page.reload();
      await page.getByRole('link',{name:'Edit '+editedTitle}).click();
      await openSection(page,'Skills');
      await expect(page.locator('.skill-item').last().getByLabel('Skill Name',{exact:true})).toHaveValue('Synthetic Skill Updated');
      await page.getByRole('link',{name:'Back to My Resumes'}).click();
      note('resume-crud',{ownerFileBytes:bytes.length,personalAndSkillsPersisted:true},'pass');
    });
    await test.step('public sharing, mobile touch, generated/uploaded PDF endpoints, and accessibility observations', async()=>{
      await visitor.goto(publicUrl);
      await expect(visitor).toHaveURL(publicUrl+'/view');
      await expect(visitor.getByRole('heading',{name:'Synthetic Applicant'})).toBeVisible();
      await expect(visitor.getByText('Synthetic Skill Updated',{exact:true})).toBeVisible();
      await focusEvidence(visitor,'public-resume');
      await audit(visitor,'public-resume',outputDir);
      // Mobile touchscreen actual UI activation.
      const sectionNav=visitor.getByRole('navigation',{name:'Resume sections'});
      if(await sectionNav.getByRole('link',{name:'Skills',exact:true}).count()) {
        await sectionNav.getByRole('link',{name:'Skills',exact:true}).tap();
        await expect(visitor).toHaveURL(/#skills$/);
        note('touch-section-navigation',{target:'Skills'},'pass');
      }
      await reflow(visitor,'public-resume',outputDir);
      await download(visitor,visitor.getByRole('link',{name:'Download resume PDF',exact:true}));
      await download(visitor,visitor.getByRole('link',{name:'Original resume PDF',exact:true}),bytes);
      await page.locator('[data-resume-card]').filter({hasText:editedTitle}).getByText('Sharing & settings',{exact:true}).click();
      await page.getByRole('link',{name:'Set password'}).click();
      await page.locator('[name=resume_password]').fill(publicPassword);
      await page.locator('[name=resume_password_confirmation]').fill(publicPassword);
      await page.getByRole('button',{name:'Save Password'}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
      await visitor.goto(publicUrl+'/view');
      await expect(visitor).toHaveURL(publicUrl);
      await expect(visitor.getByRole('heading',{name:'Protected Resume Access'})).toBeVisible();
      await noFollow(visitor,publicUrl+'/download-generated-pdf',302);
      await noFollow(visitor,publicUrl+'/download-uploaded-pdf',302);
      await noFollow(visitor,origin+'/resume-files/'+resumeId+'/uploaded',403);
      await visitor.locator('#resume_password').fill('incorrect-password');
      await visitor.getByRole('button',{name:'Unlock Resume'}).click();
      await expect(visitor.getByText('Incorrect password.')).toBeVisible();
      const publicErrorAlerts=await visitor.getByRole('alert').count();
      note('public-password-error',{alertCount:publicErrorAlerts,visible:true});
      await expect(visitor.getByRole('alert').filter({hasText:'Incorrect password.'})).toBeVisible();
      await expect(visitor.locator('#resume_password')).toHaveAttribute('aria-describedby','resume-password-error');
      await audit(visitor,'public-password',outputDir);
      await visitor.locator('#resume_password').fill(publicPassword);
      await visitor.getByRole('button',{name:'Unlock Resume'}).click();
      await expect(visitor).toHaveURL(publicUrl+'/view');
      const visitorFile=await noFollow(visitor,origin+'/resume-files/'+resumeId+'/uploaded',200);
      expect((await visitorFile.body()).equals(bytes)).toBe(true);
      await download(visitor,visitor.getByRole('link',{name:'Download resume PDF',exact:true}));
      await download(visitor,visitor.getByRole('link',{name:'Original resume PDF',exact:true}),bytes);
    });
    await test.step('password rotation revokes visitor, admin inspection, delete and session logout',async()=>{
      await page.locator('[data-resume-card]').filter({hasText:editedTitle}).getByText('Sharing & settings',{exact:true}).click();
      await page.getByRole('link',{name:'Change password'}).click();
      await page.locator('[name=resume_password]').fill(replacementPassword);
      await page.locator('[name=resume_password_confirmation]').fill(replacementPassword);
      await page.getByRole('button',{name:'Save Password'}).click();
      await expect(page).toHaveURL(origin+'/user/resumes');
      await noFollow(visitor,publicUrl+'/download-generated-pdf',302);
      await noFollow(visitor,publicUrl+'/download-uploaded-pdf',302);
      await noFollow(visitor,origin+'/resume-files/'+resumeId+'/uploaded',403);
      await visitor.goto(publicUrl+'/view');
      await expect(visitor).toHaveURL(publicUrl);
      await visitor.locator('#resume_password').fill(publicPassword);
      await visitor.getByRole('button',{name:'Unlock Resume'}).click();
      await expect(visitor.getByText('Incorrect password.')).toBeVisible();
      await visitor.locator('#resume_password').fill(replacementPassword);
      await visitor.getByRole('button',{name:'Unlock Resume'}).click();
      await expect(visitor).toHaveURL(publicUrl+'/view');
      await adminPage.getByRole('link',{name:'Manage Resumes',exact:true}).first().click();
      await expect(adminPage.getByText(editedTitle,{exact:true})).toBeVisible();
      await noFollow(adminPage,origin+'/resume-files/'+resumeId+'/uploaded',200);
      await page.locator('[data-resume-card]').filter({hasText:editedTitle}).getByText('Sharing & settings',{exact:true}).click();
      page.once('dialog',dialog=>dialog.accept());
      await page.getByRole('button',{name:'Delete resume',exact:true}).click();
      await expect(page.getByText('Resume deleted successfully.')).toBeVisible();
      await expect(page.getByRole('heading',{name:editedTitle})).toHaveCount(0);
      await noFollow(visitor,publicUrl+'/view',404);
      await noFollow(visitor,publicUrl+'/download-generated-pdf',404);
      await noFollow(visitor,publicUrl+'/download-uploaded-pdf',404);
      await noFollow(page,origin+'/resume-files/'+resumeId+'/uploaded',404);
      await page.getByRole('button',{name:'Toggle navigation'}).click();
      await page.locator('#mobile-navigation').getByText('Log Out',{exact:true}).click();
      await expect(page).toHaveURL(origin+'/login');
      await page.goto(origin+'/user/resumes');
      await expect(page).toHaveURL(origin+'/login');
      note('cleanup-and-revocation',{deleted:true,oldPublicPasswordDenied:true,logoutRevokesSession:true},'pass');
    });
    expect([...errors,...visitorErrors,...adminErrors,...inactiveErrors]).toEqual([]);
  } finally {
    await fs.writeFile(path.join(outputDir,'evidence-summary.json'),JSON.stringify({revision:process.env.GITHUB_SHA||'local',browser:browser.version(),evidence,findings},null,2));
    await Promise.all([ownerContext,visitorContext,adminContext,inactiveContext].map(closeContext));
  }
});
