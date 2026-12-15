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
await p.goto(host);
import { replay } from "./src/replay.ts";
import { predict } from "./src/intent.ts";
for (const [i, expected] of [
  7500, 7500, 10000, 3000, 10000, 7600, 7500, 10000,
].entries()) {
  const frames = replay(i);
  assert.equal(frames.at(-1).sender, expected);
  for (const f of frames)
    if (f.status !== "Mismatch") assert.equal(f.sender + f.receiver, 12000);
}
for (const [q, label] of [
  ["academic qualifications", "Education"],
  ["programming languages", "Tech stack"],
  ["how do I reach him", "Contact"],
  ["duplicate", "Duplicate payments"],
  ["where is his hometown", "About Siva"],
])
  assert.equal(predict(q), label);
await p.locator(".watch").click();
await p.waitForURL("**/engine");
const step = p.locator(".timelinebar");
await step.getByText("Play", { exact: true }).click();
await step.getByText("Pause", { exact: true }).click();
for (let i = 0; i < 8; i++) {
  await p.locator("select").selectOption({ index: i });
  await p.locator("input[type=range]").press("End");
  await p
    .locator(".readout strong")
    .first()
    .filter({ hasText: replay(i).at(-1).status })
    .waitFor();
  await step.getByText("Rewind").click();
  await p.locator(".readout h3").filter({ hasText: "Preview" }).waitFor();
}
await p.locator("select").selectOption({ index: 1 });
await p.locator("input[type=range]").press("End");
await p.screenshot({ path: "previews/Replay.png", fullPage: true });
for (const width of [320, 390, 768, 1024, 1440]) {
  await p.setViewportSize({ width, height: 840 });
  await p.locator(".stack button").nth(3).click();
  await p.locator(".readout h3").filter({ hasText: "Ledger" }).waitFor();
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    String(width),
  );
  if (width === 390)
    await p.screenshot({ path: "previews/Layers.png", fullPage: true });
}
await p.goto(host + "/engine?scenario=1");
await p.locator(".engine select").waitFor();
assert.equal(
  await p.locator(".engine select").inputValue(),
  "Duplicate request",
);
await p.locator(".orb").click();
await p.locator(".answers button").filter({ hasText: "Ledger" }).click();
await p.getByText("Inspect a mismatch").click();
await p.waitForURL("**/engine?scenario=5");
assert.equal(await p.locator(".engine select").inputValue(), "Ledger mismatch");
assert.deepEqual(errors, []);
console.log(
  "PASS: snapshots, classifier, replay, rewind, layer inspection, widths",
);
await browser.close();
server.close();
