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
await p.locator(".modes button").last().click();
await p.waitForSelector('canvas[style*="opacity: 1"]');
await p.waitForTimeout(2500);
await p.screenshot({ path: "previews/Living.png", timeout: 55000 });
await p.locator(".enter").click();
await p.waitForTimeout(1200);
await p.getByLabel("Add one rupee").click();
await p.locator(".meter b").filter({ hasText: "required" }).waitFor();
await p.locator(".switches button").nth(1).click();
await p.locator(".parts button").first().click();
await p.locator(".tower .placed").waitFor();
assert.deepEqual(errors, []);
console.log("3D and interactive route passed");
await browser.close();
server.close();
