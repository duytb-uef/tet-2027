const {chromium}=require('playwright-core');
const {PNG}=require('pngjs');
const scan=require('jsqr');
const assert=require('node:assert/strict');
const path=require('node:path');
const root='https://tet.test/';
const midnight=Date.parse('2027-02-06T00:00:00+07:00');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
  try{
    const errors=[];
    const context=await browser.newContext({reducedMotion:'reduce',timezoneId:'America/New_York',hasTouch:true});
    await context.route('**/*',route=>{
      const url=new URL(route.request().url());
      const name=url.pathname.slice(1)||'index.html';
      if(url.origin+'/'!==root || !/^(vendor\/)?[\w.-]+$/.test(name))return route.abort();
      return route.fulfill({path:path.resolve(name)});
    });
    const p=await context.newPage();
    const cdp=await context.newCDPSession(p);
    p.setDefaultTimeout(5000);
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    const click=s=>p.locator(s).first().click();
    const esc=()=>p.keyboard.press('Escape');
    const open=name=>click('[data-open="'+name+'"]');
    const visible=s=>p.locator(s).isVisible();
    const fits=async s=>assert(await p.locator(s).evaluate(e=>e.scrollWidth<=e.clientWidth+1),s+' overflow');
    await p.clock.setFixedTime(new Date(midnight-86400000));
    await p.goto(root);
    await p.waitForFunction(()=>!document.querySelector('audio').paused);
    await p.locator('#volume').focus();
    await p.keyboard.press('ArrowRight');
    await click('#music');
    await p.reload();
    assert.equal(await p.inputValue('#volume'),'39');
    await p.waitForFunction(()=>Number.isFinite(document.querySelector('audio').duration));
    assert.equal(await p.locator('audio').evaluate(e=>e.duration),60);
    for(const [width,height] of [[1280,800],[844,390],[360,740]]){
      await p.setViewportSize({width,height});
      await fits('html');
      if(process.env.TET_SHOTS && width===360){
        await p.evaluate(()=>window.scrollTo(0,0));
        await p.screenshot({path:'test-home.png'});
      }
      await click('.discover');
      assert(await p.evaluate(()=>document.activeElement.id==='explore'));
      await open('dates');
      assert.equal(await p.locator('[aria-current=date]').getAttribute('data-date'),'2027-02-05');
      await fits('#dates');
      await esc();
      await open('compose');
      await fits('#studio');
      assert(await p.locator('audio').evaluate(e=>e.volume<0.2));
      await click('[data-panel=design]');
      await fits('.themes');
      if(process.env.TET_SHOTS && width===360) await p.screenshot({path:'test-studio.png'});
      assert.equal(await p.locator('.themes canvas').count(),8);
      await click('[data-theme="3"]');
      await p.locator('#card').scrollIntoViewIfNeeded();
      const box=await p.locator('#card').boundingBox();
      for(const [type,offset] of [['touchStart',.85],['touchMove',.15],['touchEnd',0]]){
        const touchPoints=offset?[{x:box.x+box.width*offset,y:box.y+box.height/2}]:[];
        await cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
      }
      assert.equal(await p.getAttribute('[data-theme="4"]','aria-pressed'),'true');
      await click('[data-panel=content]');
      await esc();
      console.log('Layout OK',width,height);
    }
    assert(await p.locator('audio').evaluate(e=>e.paused));
    await click('#music');
    await p.reload();
    await p.waitForFunction(()=>!document.querySelector('audio').paused);
    console.log('Music OK');
    await open('dream');
    await p.fill('#dreamText','Bình an');
    await click('#release');
    await esc();
    assert(!await visible('#flight'));
    for(const game of ['draw','oracle','spin']){
      await open(game);
      await click(game==='draw'?'.packet':'#'+game+' .play');
      const btn=game==='draw'?'#fromWish':'#'+game+' .fromGame';
      const text=game==='draw'?await p.textContent('#wish'):await p.locator(btn).evaluate(e=>e.value);
      await click(btn);
      assert(text && await p.inputValue('#message')===text);
      await click('#suggest');await click('#undoWish');
      assert.equal(await p.inputValue('#message'),text);
      await esc();
    }
    console.log('Activities OK');
    await open('compose');
    await p.fill('#sender','Duy');
    await p.fill('#recipient','Mẹ');
    await p.fill('#message','Chúc mẹ năm mới an vui 🌸');
    await click('#saveDraft');
    await p.reload();
    await open('compose');
    assert.equal(await p.inputValue('#message'),'Chúc mẹ năm mới an vui 🌸');
    assert(await visible('#saveDraft'));
    assert(await p.isChecked('#saveDraft'));
    await click('#saveDraft');
    assert.equal(await p.evaluate(()=>localStorage.getItem('tet-2027.draft')),null);
    await click('#qrCard');
    await p.waitForSelector('#qrImage');
    const png=PNG.sync.read(Buffer.from((await p.getAttribute('#qrImage','src')).split(',')[1],'base64'));
    const link=scan(new Uint8ClampedArray(png.data),png.width,png.height).data;
    assert(link.startsWith(root+'#t'));
    await esc();await esc();
    await p.goto(link);
    await click('#openEnvelope');
    assert.match(await p.getAttribute('#gift','alt'),/Chúc mẹ năm mới an vui/);
    await click('#reply');
    assert.equal(await p.inputValue('#recipient'),'Duy');
    assert.equal(await p.inputValue('#sender'),'Mẹ');
    await esc();
    await p.goto(root+'#thiep=0&recipient=An&sender=Duy&message=Chuc+Tet');
    await click('#openEnvelope');
    assert.match(await p.getAttribute('#gift','alt'),/Chuc Tet/);
    console.log('Draft, QR, reply and legacy link OK');
    await esc();
    // Round-trip a media link without uploading a personal photo.
    let payload;
    await context.route('https://*.supabase.co/rest/v1/rpc/**',async route=>{
      const req=route.request();
      const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'};
      if(req.method()==='OPTIONS')return route.fulfill({headers,status:204});
      if(req.url().endsWith('_save')){
        payload=req.postDataJSON().payload;
        return route.fulfill({headers,json:'12345678-1234-1234-1234-123456789abc'});
      }
      return route.fulfill({headers,json:payload});
    });
    await open('compose');
    await click('[data-panel=personal]');
    await p.setInputFiles('#portraitFile','tet-viet.jpg');
    await p.waitForSelector('#clearPortrait');
    await click('#qrCard');
    await p.waitForSelector('#qrImage');
    const photo=PNG.sync.read(Buffer.from((await p.getAttribute('#qrImage','src')).split(',')[1],'base64'));
    const mediaLink=scan(new Uint8ClampedArray(photo.data),photo.width,photo.height).data;
    assert(mediaLink.startsWith(root+'#m1/') && payload);
    await esc();await esc();
    await p.goto(mediaLink);
    await click('#openEnvelope');
    assert(await visible('#gift'));
    console.log('Media QR OK (mock storage)');
    await p.emulateMedia({reducedMotion:'no-preference'});
    for(const t of [61,60,10,1,0,-12]){
      await p.clock.setFixedTime(new Date(midnight-t*1000));
      await p.goto(root+'?time='+t);
      assert.equal(await visible('.last-minute'),t>0&&t<=60);
      assert.equal(await visible('#finalSeconds'),t>0&&t<=10);
      if(t===1||t===10)assert.equal(await p.textContent('#finalSeconds strong'),String(t));
      assert.equal(await visible('#midnightShow'),t===0);
      if(t<=0)assert.match(await p.textContent('#caption'),/Chúc mừng/);
    }
    await p.clock.setFixedTime(new Date(midnight-11000));
    await p.goto(root+'?live');
    await p.evaluate(()=>{
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await p.clock.setFixedTime(new Date(midnight-10000));
    await p.evaluate(()=>{
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await p.waitForSelector('#finalSeconds');
    await p.clock.setFixedTime(new Date(midnight));
    await p.waitForSelector('#midnightShow');
    assert(!await visible('#finalSeconds'));
    console.log('Midnight OK');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
