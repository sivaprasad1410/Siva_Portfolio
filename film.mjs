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
p.setDefaultTimeout(15000);
for (let width of [1440, 390, 320]) {
  await p.setViewportSize({ width, height: 850 });
  await p.goto(host);
  await p.locator(".fast button").first().click();
  await p.locator(".controls button").first().click();
  await p.getByRole("button", { name: "SafeBank", exact: true }).click();
  await p.locator(".screening .credit").waitFor();
  await p.locator(".film").screenshot({ path: "/tmp/film" + width + ".png" });
  await p.locator(".film input").press("End");
  await p.locator(".film a[download]").waitFor();
  await p.locator(".controls button").first().click();
  await p.locator(".headshot").waitFor();
  await p.keyboard.press("Escape");
  await p.locator(".bankStage button").click();
  await p.locator(".film input").press("End");
  await p.getByText("₹7,500", { exact: true }).first().waitFor();
  await p.keyboard.press("Escape");
  if (!(await p.locator("#inspect").count()))
    await p.locator(".devSwitch").click();
  await p.locator("#inspect button").last().click();
  await p
    .getByText(/sender.setBalance/)
    .first()
    .waitFor();
  await p
    .locator("#skills")
    .screenshot({ path: "/tmp/skills" + width + ".png" });
  await p.locator("#home").screenshot({ path: "/tmp/hero" + width + ".png" });
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    "overflow " + width,
  );
  await p.locator(".bankStage a").nth(4).click();
  await p.locator(".engine input[type=range]").press("End");
  await p.getByText("Stop before posting").waitFor();
  console.log(width, "ok");
}
assert.deepEqual(errors, []);
await browser.close();
server.close();
