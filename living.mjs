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
const host = "http://127.0.0.1:" + process.env.PORT;
p.setDefaultTimeout(5500);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(host);
p.setDefaultTimeout(24000);
const l = (s) => p.locator(s);
const tab = async (n) => l(".switches button").nth(n).click();
const verify = async () =>
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    await p.evaluate(() => innerWidth),
  );
for (const width of [1440, 390, 320, 820]) {
  await p.setViewportSize({ width, height: 880 });
  await p.goto(host);
  await l(".enter").click();
  await l(".meter b").waitFor();
  await verify();
  await l(".meter b").filter({ hasText: "No OTP" }).waitFor();
  await p.getByLabel("Add one rupee").click();
  await l(".meter b").filter({ hasText: "OTP required" }).waitFor();
  await l("#system").screenshot({ path: "previews/Rule" + width + ".png" });
  await l(".dual input[type=checkbox]").click();
  await l(".meter b").filter({ hasText: "No OTP" }).waitFor();
  await l(".dual input[type=checkbox]").click();
  await l(".limits button").first().click();
  await l(".meter b").filter({ hasText: "No OTP" }).waitFor();
  await l(".buildLink").click();
  await l(".launch button").first().click();
  await l(".parts button").last().click();
  await verify();
  await l("#system").screenshot({ path: "previews/Build" + width + ".png" });
  await l(".launch .primary").click();
  if (width !== 1440) await l(".tower .hot").waitFor();
  if (width === 1440)
    await l(".tower b").filter({ hasText: "Complete" }).waitFor();
  await tab(2);
  for (const choice of await l(".choice").all()) {
    await choice.click();
    await verify();
  }
  await l(".choice").nth(1).click();
  await l(".receipt strong").filter({ hasText: "₹7,500" }).waitFor();
  await tab(3);
  for (const item of await l(".notes summary").all()) await item.click();
  await verify();
  await l(".research input").fill("resume");
  await l(".research output").filter({ hasText: "Résumé" }).waitFor();
  console.log(width, "pass");
}
assert.deepEqual(errors, []);
await browser.close();
server.close();
