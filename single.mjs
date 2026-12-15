import binary from "@sparticuz/chromium";
import { chromium } from "playwright-core";
import fs from "node:fs";
import { server } from "./serve.mjs";
const browser = await chromium.launch({
  executablePath: await binary.executablePath(),
  args: [...binary.args, "--no-sandbox", "--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
import assert from "node:assert/strict";
const url = "http://127.0.0.1:4250";
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(url);
await p.locator("#projects").waitFor();
for (const width of [390,1440]){
 await p.setViewportSize({width,height:880})
 const feature=p.locator('#projects')
 await feature.screenshot({path:'previews/Featured-'+width+'.png'})
 assert.equal(await feature.locator('h2').textContent(),'SafeBank AI.')
 assert.equal(await p.locator('#lab').count(),0)
 await p.locator('#skills button').filter({hasText:'Spring Data JPA'}).click()
 await p.locator('.evidence code').getByText('findByIdempotencyKey()').waitFor()
 await p.locator('#skills').screenshot({path:'previews/Skills-'+width+'.png'})
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}
await p.locator('video').evaluate(v=>v.play())
await p.waitForFunction(()=>document.querySelector('video').currentTime>0.1)
for (const path of ['exam-prep','support-desk']){
 await p.goto(url+'/projects/'+path)
 await p.locator('h2').filter({hasText:'missing'}).waitFor()
}
console.log('Single project, skills, video and former routes PASS')
await browser.close();server.close()
