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
const click = async (text) =>
  p.getByText(text, { exact: false }).first().click();
await p.locator(".workspaceLink").click();
await p.screenshot({ path: "previews/Workspace.png" });
await p.locator(".desk .screen").click();
await p.waitForURL("**/#projects");
await p.locator(".orb").click();
await p.locator("dialog[open] input").fill("authentication");
await p.keyboard.press("Enter");
await p
  .locator("dialog[open]")
  .getByText(/BCrypt/)
  .waitFor();
await p.keyboard.press("Escape");
await click("Try SafeBank");
await click("Sign in as demo");
await click("Send demo");
await p.locator(".demo input").fill("1111");
await click("Verify OTP");
await p.getByText(/Use the sample code 246810/).waitFor();
await p.locator(".demo input").fill("246810");
await click("Verify OTP");
await p.getByText("₹4250 available").waitFor();
await p.locator(".demo select").last().selectOption("review");
await click("Send demo");
await click("Reject");
await p.getByText("₹4250 available").waitFor();
await p.locator(".demo input").fill("-10");
await click("Send demo");
await p.getByText(/whole rupee/).waitFor();
await p.locator("#trace .step").nth(4).click();
await p.locator("code").filter({ hasText: "fraudCheckService" }).waitFor();
await p.screenshot({ path: "previews/Trace.png" });
for (const width of [320, 390, 820, 1280]) {
  await p.setViewportSize({ width, height: 810 });
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    true,
  );
}
await p.goto(host + "/missing");
await p.getByText("This page is missing", { exact: false }).waitFor();
assert.deepEqual(errors, []);
console.log("V3 PASS");
await browser.close();
server.close();
