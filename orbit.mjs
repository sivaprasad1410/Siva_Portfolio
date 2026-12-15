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
p.setDefaultTimeout(3000);
for (let width of [320, 360, 390, 768, 820, 1024, 1280, 1920]) {
  await p.setViewportSize({ width, height: 844 });
  await p.locator(".mapinside").waitFor();
  await p.waitForTimeout(170);
  console.log(
    width,
    await p.evaluate(() => [
      document.documentElement.scrollWidth,
      Array.from(document.querySelectorAll("body *"))
        .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
        .map((e) => [
          e.tagName,
          e.className,
          Math.round(e.getBoundingClientRect().right),
        ])
        .slice(0, 4),
    ]),
  );
  await p
    .locator(".mapinside")
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  for (let el of await p.locator(".mapinside button").all()) {
    await el.click();
    assert.equal(
      await p.locator("#skills article h3").innerText(),
      (await el.innerText()).trim(),
    );
  }
}
console.log(errors);
await browser.close();
server.close();
