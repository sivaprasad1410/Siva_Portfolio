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
await p.locator("#projects").screenshot({ path: "previews/Bank.png" });
await p.locator("#about").screenshot({ path: "previews/About.png" });
await p
  .locator("#achievements")
  .screenshot({ path: "previews/Certificate.png" });
await p.goto(url + "/projects/safebank");
for (const opt of ["Review required", "Approved", "Frozen account"]) {
  await p.locator("#engineering select").selectOption(opt);
  await p.getByText("Simulate transfer").click();
  await p.waitForTimeout(100);
  console.log(await p.locator("#engineering output").textContent());
}
await p.goto(url + "/projects/safebank");
await p.locator("h1").getByText("SafeBank AI").waitFor();
await p.getByText("Explore Architecture").click();
await p.locator(".step").nth(4).click();
await p
  .getByText("Allow, block, request OTP or route to review.")
  .last()
  .waitFor();
console.log("SafeBank case PASS");
await browser.close();
server.close();
