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
p.setDefaultTimeout(45000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.emulateMedia({ reducedMotion: "reduce" });
p.setDefaultTimeout(15000);
p.setDefaultTimeout(35000);
for (const width of [1400, 375]) {
  await p.setViewportSize({ width, height: 860 });
  await p.goto(host);
  for (let [name, sel] of Object.entries({
    Hero: ".hero",
    Rain: ".nightArt",
    Rail: ".rail",
    Tree: ".grove",
    Sun: ".sunrise",
    Trophy: ".awards",
    Sky: ".world",
  })) {
    let el = p.locator(sel);
    await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await el.evaluate((e) =>
      Promise.all(Array.from(e.querySelectorAll("img")).map((i) => i.decode())),
    );
    await el.screenshot({ path: "previews/" + name + width + ".png" });
  }
  console.log("scenes", width, errors);
}
await browser.close();
server.close();
