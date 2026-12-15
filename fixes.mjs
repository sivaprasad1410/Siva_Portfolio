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
p.setDefaultTimeout(22000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
await p.emulateMedia({ reducedMotion: "reduce" });
await p.goto(host);
await p.route("**/Siva-Prasad.pdf", (r) => r.abort());
await p.goto(host);
const bytes = fs.readFileSync("public/Siva-Prasad.pdf");
async function download(loc) {
  const [d] = await Promise.all([p.waitForEvent("download"), loc.click()]);
  assert.equal(d.suggestedFilename(), "Siva-Prasad.pdf");
  assert.deepEqual(fs.readFileSync(await d.path()), bytes);
  await p.locator(".savehelp button").click();
}
for (const width of [390, 1366]) {
  await p.setViewportSize({ width, height: 730 });
  await download(p.locator(".copy .cta"));
  await p.locator(".orb").click();
  const answer = p.locator(".answers p"),
    q = p.locator(".askform input");
  for (const [query, expect] of [
    ["Hi", "Nagercoil"],
    ["Siva pathi sollu", "Nagercoil"],
    ["What projects has Siva worked on?", "SafeBank"],
    ["Which frameworks?", "Spring Boot"],
    ["Where did Siva study?", "Hindu College"],
    ["Does SafeBank use AI?", "rule-based"],
    ["How do you handle authentication?", "BCrypt"],
    ["resume venum", "résumé"],
  ]) {
    await q.fill(query);
    await q.press("Enter");
    await answer.filter({ hasText: expect }).waitFor();
  }
  await download(p.locator(".answers a[download]"));
  await p.locator(".orb").click();
  for (const btn of await p.locator(".answers button").all()) {
    await btn.click();
    await p.waitForTimeout(80);
    assert.ok(!(await answer.innerText()).includes("don’t have"));
  }
  await p.keyboard.press("Escape");
}
assert.deepEqual(errors, []);
console.log(
  "PASS: both sizes, 18 shortcuts, 8 questions and byte-identical PDFs with direct PDF blocked",
);
await browser.close();
server.close();
