const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const context=await browser.newContext({offline:true});
  const page=await context.newPage(); const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>d.accept());
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  await page.waitForSelector('#clubResults .clubbtn',{timeout:60000});
  const counts=await page.evaluate(()=>({clubs:base.clubs.length,players:base.players.length,leagues:new Set(base.clubs.map(leagueKey)).size}));
  assert.ok(counts.clubs>20&&counts.players>380&&counts.leagues>1,JSON.stringify(counts));
  await page.evaluate(()=>{setupCountry='Brasil';setupLeague='Todas';setup()});
  await page.locator('#clubResults .clubbtn').first().click();
  await page.waitForSelector('aside nav',{timeout:60000});
  const before=await page.evaluate(()=>({club:team().name,roster:roster().length,line:S.line.filter(Boolean).length,round:S.round,errors:wt8Integrity(S).errors}));
  assert.ok(before.roster>=11);assert.equal(before.line,11);assert.deepEqual(before.errors,[]);
  await page.evaluate(()=>{autoLine();quick()});
  const after=await page.evaluate(async()=>{await saveQueue;return {round:S.round,errors:wt8Integrity(S).errors}});
  assert.equal(after.round,before.round+1);assert.deepEqual(after.errors,[]);
  await page.reload();await page.waitForSelector('aside nav',{timeout:60000});
  assert.equal(await page.evaluate(()=>S.round),after.round);
  assert.deepEqual(errors,[]);
  console.log('Offline browser: '+JSON.stringify({counts,before,after,reload:true}));
  await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
