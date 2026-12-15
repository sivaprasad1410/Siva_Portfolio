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
p.setDefaultTimeout(30000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(host);
p.setDefaultTimeout(30000);
const l = (s) => p.locator(s),
  shot = async (s, n) => {
    if (process.env.CAPTURE)
      await l(s).screenshot({ path: "previews/" + n + ".png" });
  };
for (let w of [1440, 390, 320, 820]) {
  await p.setViewportSize({ width: w, height: 900 });
  await p.goto(host);
  await l(".face").waitFor();
  await p.waitForTimeout(400);
  await shot("#home", "Night" + w);
  await l(".modes button").nth(1).click();
  await l(".heroArt").dblclick();
  await l('[data-mode="2"]').waitFor();
  await l(".modes button").last().click();
  await l(".modes button").first().click();
  await shot("#skills", "City" + w);
  for (const el of await l(".mapinside button").all()) {
    await el.click();
    await l("#skills article h3")
      .filter({ hasText: (await el.innerText()).trim() })
      .waitFor();
  }
  await l(".deskLinks button[aria-haspopup]").first().click();
  await p.keyboard.press("Escape");
  await l(".award").click();
  await l(".gallery7[open]").waitFor();
  await p.keyboard.press("Escape");
  await l(".stations button").last().click();
  await l(".stop p").filter({ hasText: "2027" }).waitFor();
  await l(".tree button").last().click();
  await l(".grove article").filter({ hasText: "Planned" }).waitFor();
  console.log(w, await p.evaluate(() => document.documentElement.scrollWidth));
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
}
await p.keyboard.press("n");
await p.locator("app-root.light").waitFor();
await p.keyboard.press("t");
await l(".film[open]").waitFor();
await p.keyboard.press("Escape");
await p.keyboard.press("d");
await l("#inspect").waitFor();
await l(".bar>a").click({ clickCount: 5 });
await l(".easter").waitFor();
console.log(errors);
assert.deepEqual(errors, []);
await browser.close();
server.close();
