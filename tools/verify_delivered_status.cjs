// Reader's view: every material marked delivered in procurement.json shows as delivered on each page that
// lists materials, for any visitor, with nothing kept in the browser.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.env.CHECK_URL||'http://127.0.0.1:8770/';
const bom=JSON.parse(fs.readFileSync(path.join(__dirname,'..','procurement.json')));
(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(base);
  const total=bom.items.length,delivered=bom.items.filter(p=>p.delivered===true);
  assert.equal(await page.locator('#delivery-summary').innerText(),`${delivered.length} of ${total} materials delivered`);
  assert.equal(await page.locator('.materials tbody tr').count(),total);
  for(const p of bom.items){
   const row=page.locator('#material-'+p.id),badge=await row.locator('.inventory-badge').textContent();
   if(p.delivered===true){
    assert.equal(badge,'✓ Delivered',p.id);
    assert.match(await row.getAttribute('class'),/is-delivered/,p.id);
   }else assert.doesNotMatch(badge,/Delivered/,p.id);
  }
  // Delivery is data now. A leftover tick box would let one browser disagree with the published list.
  assert.equal(await page.locator('.materials input[type=checkbox]').count(),0);
  assert.equal(await page.evaluate(()=>localStorage.getItem('printer-energy-monitor:delivered')),null);
  for(const [width,height] of [[1440,1100],[768,1024],[390,844]]){
   await page.setViewportSize({width,height});
   assert.ok(await page.locator('.materials').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+2)),'Materials overflow at '+width);
  }
  const counts={};
  for(const file of ['materials.html','installation.html']){
   await page.goto(new URL(file,base).href);
   const body=await page.locator('body').innerText();
   counts[file]=(body.match(/✓ Delivered/g)||[]).length;
   assert.equal(counts[file],delivered.length,file+' should show every delivered material as delivered');
   if(delivered.length===total)assert.doesNotMatch(body,/□ To buy|◇ Reuse \/ fabricate/,file+' still shows an undelivered badge');
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({base,materials:total,delivered:delivered.length,pages:counts,viewportWidths:[1440,768,390],errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
