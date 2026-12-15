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
p.setDefaultTimeout(55000);
await p.goto(host);
const mode = (i) => p.locator(".modes button").nth(i).click();
await p.locator(".face").waitFor();
assert.equal(await p.locator("canvas").count(), 0);
const b = await p.locator(".heroArt").boundingBox();
await p.mouse.move(b.x + b.width * 0.6, b.y + b.height * 0.4);
await p.waitForFunction(
  () => document.querySelector(".scanface").style.transform,
);
await p.waitForTimeout(700);
await p.screenshot({ path: "/tmp/smoothhover.png" });
for (let i = 0; i < 2; i++) {
  await mode(3);
  await p.waitForSelector('canvas[style*="opacity: 1"]');
  assert.equal(await p.locator("canvas").count(), 1);
  await mode(i + 1);
  await p.waitForSelector("canvas", { state: "detached" });
}
await p.locator(".orb").click();
await p.locator(".askform input").fill("resume");
await p.locator(".askform button").click();
await p.locator(".answers a[download]").waitFor();
await p.keyboard.press("Escape");
await p.locator("#classifier input").fill("duplicate");
await p.locator(".research output").filter({ hasText: "Duplicate" }).waitFor();
await p.locator(".stations button").last().click();
await p.waitForFunction(() => {
  const a = document.querySelector(".rail").getBoundingClientRect(),
    t = document.querySelector(".train").getBoundingClientRect();
  return Math.abs((t.left + t.width / 2 - a.left) / a.width - 0.875) < 0.02;
});
const dest = await p.locator(".rail").evaluate((e) => {
  const a = e.getBoundingClientRect(),
    t = e.querySelector(".train").getBoundingClientRect();
  return (t.left + t.width / 2 - a.left) / a.width;
});
assert.ok(Math.abs(dest - 0.875) < 0.02, dest);
assert.deepEqual(errors, []);
console.log("PASS hero lens, Core remounts, assistant, classifier, station");
await browser.close();
server.close();
