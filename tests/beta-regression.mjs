import assert from 'node:assert/strict';
import { chromium, firefox, webkit, devices } from 'playwright';

const profile=process.argv[2]||'chromium-desktop';
const profiles={
 'chromium-desktop':[chromium,{viewport:{width:1280,height:800}}],
 'firefox-desktop':[firefox,{viewport:{width:1280,height:800}}],
 'webkit-desktop':[webkit,{viewport:{width:1280,height:800}}],
 'android-emulated':[chromium,{...devices['Pixel 7']}],
 'ios-emulated':[webkit,{...devices['iPhone 13']}],
};
assert(profiles[profile],'Unknown profile');
const [engine,settings]=profiles[profile];
const browser=await engine.launch({headless:true});
const context=await browser.newContext(settings);
const page=await context.newPage();
page.setDefaultTimeout(15000);
const base=process.env.GAME_URL||'http://127.0.0.1:8000/';
const errors=[],requests=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)requests.push(r.status()+' '+r.url());});
page.on('requestfailed',r=>{if(r.url().startsWith(base)&&r.failure()?.errorText!=='net::ERR_ABORTED')requests.push(r.failure()?.errorText+' '+r.url());});
page.on('dialog',d=>d.accept());
const key='museo.story.v1';
const click=async s=>{await page.locator(s).click();};
const state=async()=>page.evaluate(()=>({scene,remember,modalType,started,dialog:!!dlg,fragments:document.getElementById('progress').textContent}));
const stored=async()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),key);
async function boot(){await page.goto(base);await page.locator('#intro.title-screen').waitFor();assert.equal(await page.evaluate(()=>window.MuseoRelease.version),'1.2.2-beta');}
async function reload(){await page.reload();await page.locator('#intro.title-screen').waitFor();}
async function drain(){for(let i=0;i<40;i++){if(!(await state()).dialog)return;if(await page.locator('#choices button').first().isVisible())await page.locator('#choices button').first().click();else await click('#next');}throw Error('Dialogue loop');}
async function use(name){await page.evaluate(n=>{const o=layouts[scene].find(v=>v.name===n);if(!o)throw Error('Missing object: '+n);interact(o);},name);await drain();}
async function useType(type){await page.evaluate(t=>{const o=layouts[scene].find(v=>v.type===t);if(!o)throw Error('Missing type: '+t);interact(o);},type);await drain();}
async function resume(){await click('#intro .title-resume');}
async function memory(room){
 assert.equal((await state()).remember,true,room+' memory started');
 assert.equal((await stored()).pendingMemory,room,room+' memory saved');
 await reload();await resume();
 assert.equal((await state()).scene,room);
 assert.equal((await state()).remember,true,room+' memory recovered');
 await page.keyboard.press('e');
 assert.equal((await state()).dialog,true,room+' debrief visible');
 assert.equal((await stored()).pendingMemory,room,room+' debrief checkpoint');
 await reload();await resume();
 assert.equal((await state()).remember,true,room+' debrief recovered');
 await page.keyboard.press('e');await drain();
 assert.equal((await stored()).pendingMemory,'',room+' checkpoint cleared');
 console.log('PASS memory + reload during debrief: '+room);
}
async function routeCheck(){const r=await page.evaluate(()=>layouts[scene].filter(o=>o.name).map(o=>[o.name,dirs.some(([x,y])=>route(o.x+x,o.y+y)!==null)]));assert(r.every(x=>x[1]),'Unreachable: '+JSON.stringify(r));}
async function orderCards(container,count,order){
 for(let i=0;i<count;i++)while(order.indexOf(i)>i){const pos=order.indexOf(i);await click(container+' [data-pos="'+pos+'"] [data-dir="-1"]');order.splice(pos-1,0,order.splice(pos,1)[0]);}
}
async function sizeCheck(){
 const d=await page.evaluate(()=>({width:innerWidth,doc:document.documentElement.scrollWidth}));
 assert(d.doc<=d.width+2,'Horizontal page overflow '+JSON.stringify(d));
}
try{
 await boot();await sizeCheck();
 assert.match(await page.locator('.title-footer').innerText(),/V1\.2\.2 BETA/);
 assert.equal(await page.locator('.title-actions button').count(),7);
 const beforeHistory=await stored();await click('#titleChangelog');await page.locator('.changelog-entry.current-release').waitFor();
 assert.equal(await page.locator('.changelog-entry').count(),19);assert.match(await page.locator('.current-release').innerText(),/V1\.2\.2 Beta/);await sizeCheck();
 await page.locator('.changelog-entry summary').filter({hasText:'V1.0 Beta'}).click();assert.equal(await page.locator('.changelog-entry').filter({has:page.locator('summary').filter({hasText:'V1.0 Beta'})}).getAttribute('open'),'');
 await page.keyboard.press('Escape');assert.equal((await state()).modalType,'');assert.equal(await page.evaluate(()=>document.activeElement.id),'titleChangelog');assert.deepEqual(await stored(),beforeHistory);
 await click('#titleChangelog');await page.locator('.current-release').waitFor();await click('#changelogClose');assert.equal((await state()).modalType,'');assert.deepEqual(await stored(),beforeHistory);
 console.log('PASS public changelog + close + save isolation');
 await click('#titleCredits');assert.equal(await page.locator('.team-card').count(),5);
 await sizeCheck();await click('#close');
 await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({version:1,scene:'nature',player:{x:8,y:10,dir:0},entered:true,katia:true,ramon:true,samuel:false,flash:true,solved:['sierra']})),key);
 await reload();await resume();assert.equal((await state()).scene,'lobby');assert.deepEqual((await stored()).solved,['sierra']);
 await use('Ascensor');assert.equal((await state()).scene,'lobby');
 console.log('PASS legacy save repair + premature elevator');
 await reload();await click('#start');await click('#arrivalGo');
 await routeCheck();await use('Estatua de Gabriel García Márquez');assert.equal((await state()).modalType,'gaboStatue');await click('#close');await page.evaluate(()=>document.querySelector('.ux-tools button').click());assert.equal((await state()).modalType,'uxMap');await click('#close');await use('Katia');await use('Ramón');await use('Acceso lateral');await routeCheck();
 await use('Ascensor');assert.equal((await state()).scene,'lobby');await use('Samuel');await use('Ascensor');assert.equal((await state()).scene,'nature');await routeCheck();await use('Samuel');await useType('map');
 await click('.piece[data-id="sierra"]');await click('.target[data-id="sierra"]');assert.deepEqual((await stored()).solved,['sierra']);
 await reload();await resume();assert.deepEqual((await stored()).solved,['sierra']);await useType('map');
 for(const id of ['cienaga','guajira','manglar','rio','mar']){await click('.piece[data-id="'+id+'"]');await click('.target[data-id="'+id+'"]');}
 await memory('nature');await use('Hoja de mangle');await use('Sala de la Gente');await routeCheck();await use('Paula');await useType('timeline');
 await orderCards('#timeCards',5,[3,0,4,1,2]);await click('#verifyTime');await memory('gente');await useType('mask');await use('Sala de la Palabra');await routeCheck();await use('Samuel');await useType('recorder');
 await orderCards('#wordCards',4,[2,0,3,1]);await click('#wordVerify');await click('#wordRemember');await memory('palabra');await useType('tape');await use('Sala de la Acción');await routeCheck();await use('Ramón');await useType('logbook');
 for(let i=0;i<4;i++){await click('#logRecords [data-record="'+i+'"]');await click('#logYears [data-year="'+i+'"]');}
 await click('#logCheck');await click('#logMemory');await memory('accion');await useType('key');await use('Sala de la Expresión');await routeCheck();await use('Fabio');await useType('cablepanel');
 for(let i=0;i<4;i++){await click('#cableLeft [data-wire="'+i+'"]');await click('#cableRight [data-terminal="'+i+'"]');}
 await click('#cableCheck');await useType('mix');await click('#rhythmAssist');for(const k of [0,2,1,2,0,2,1,2,0,2,1,2])await click('#modal [data-pad="'+k+'"]');
 await memory('expresion');await useType('drum');await use('Sala García Márquez');await routeCheck();await use('Marcela');await useType('document');
 for(let i=0;i<4;i++){await click('#docTabs [data-doc="'+i+'"]');if((await page.locator('#docLight').getAttribute('aria-pressed'))!=='true')await click('#docLight');await click('#docInspect');}
 await click('#docClose');await use('Carpeta de Marcela');await click('#gaboMemory');await memory('gabo');await useType('typewriter');await use('Vestíbulo · Reconstrucción');await routeCheck();await useType('altar');assert(await page.locator('#altarWake').isDisabled());
 for(let i=0;i<6;i++)await click('#altarSlots [data-slot="'+i+'"]');
 await click('#altarWake');await memory('reconstruccion');await use('Marcela');await use('Salida al parque');await use('Katia');assert.equal((await state()).modalType,'ending');assert.match((await state()).fragments,/6 \/ 6/);
 await click('#endCredits');assert.equal(await page.locator('.team-card').count(),5);await click('#close');assert.equal((await state()).modalType,'ending');
 await click('#endCredits');await page.keyboard.press('Escape');assert.equal((await state()).modalType,'ending');
 await click('#endMenu');await page.locator('#intro.title-screen').waitFor();assert.match(await page.locator('.title-resume').innerText(),/Historia completada/);
 const before=await stored();assert(before.endingDone&&before.typewriterCollected);
 await resume();assert.equal((await state()).scene,'exterior');assert.match((await state()).fragments,/6 \/ 6/);
 if(settings.hasTouch){assert(await page.locator('.touch button').first().isVisible(),'Touch controls missing');await page.locator('.touch [data-move="up"]').tap();}
 await reload();const beforeDev=await stored();await click('.title-extras .title-extra:nth-child(3)');await page.locator('#devOptions').waitFor();await page.locator('#devOptions button').filter({hasText:'Naturaleza'}).click();await use('Samuel');await useType('map');await click('.piece[data-id="sierra"]');await click('.target[data-id="sierra"]');
 assert.deepEqual(await stored(),beforeDev,'Developer mode modified save');
 assert.deepEqual(errors,[],'Uncaught JS errors');assert.deepEqual(requests,[],'Asset failures');
 console.log('PASS complete regression: '+profile);
}catch(e){await page.screenshot({path:'beta-'+profile+'-failure.png',fullPage:true}).catch(()=>{});console.error({profile,errors,requests});throw e;}
finally{await browser.close();}
