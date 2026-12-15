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
await p.locator(".fast button").first().click();
for (let chapter of ["Profile", "Skills", "SafeBank", "Education", "Contact"]) {
  await p
    .locator(".film small")
    .first()
    .filter({ hasText: chapter })
    .waitFor({ timeout: 25000 });
  console.log(chapter, await p.locator(".controls span").innerText());
}
await p
  .getByRole("button", { name: "Replay", exact: true })
  .waitFor({ timeout: 14000 });
console.log("60s completed", errors);
await browser.close();
server.close();
