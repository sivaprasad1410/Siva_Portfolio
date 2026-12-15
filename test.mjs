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
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
p.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
await p.addInitScript(() => {
  window.cls = 0;
  new PerformanceObserver((l) =>
    l.getEntries().forEach((e) => {
      if (!e.hadRecentInput) window.cls += e.value;
    }),
  ).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver(
    (l) => (window.lcp = l.getEntries().at(-1).startTime),
  ).observe({ type: "largest-contentful-paint", buffered: true });
});
p.setDefaultTimeout(45000);
const url = "http://127.0.0.1:4237";
// Reproduce the headers used on Vercel, including the ban on inline scripts.
const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
const headers = Object.fromEntries(
  config.headers.find((rule) => rule.source === "/(.*)").headers
    .map(({ key, value }) => [key.toLowerCase(), value]),
);
await p.route(url + "/", async (route) => {
  const response = await route.fetch();
  await route.fulfill({ response, headers: { ...response.headers(), ...headers } });
});
await p.goto(url);
await p.locator("h1").first().waitFor();
assert.ok(
  await p.evaluate(() =>
    Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
      (link) => link.sheet && !link.disabled && matchMedia(link.media || "all").matches,
    ),
  ),
  "The screen stylesheet must be active under the production CSP",
);
await p.locator(".modes button").last().click();
await p.waitForSelector('canvas[style*="opacity: 1"]');
await p.waitForTimeout(2200);
console.log(await p.evaluate(() => ({ LCP: window.lcp, CLS: window.cls })));
const shot = (name) =>
  process.env.CAPTURE && p.screenshot({ path: "previews/" + name + ".png" });
await p.getByLabel("Graphics quality").selectOption("Static");
await shot("Desktop");
await p.locator("#achievements").scrollIntoViewIfNeeded();
await p.waitForTimeout(1750);
assert.equal(await p.locator(".score").textContent(), "97");
await p.evaluate(() => scrollTo(0, 0));
await p.getByLabel("Graphics quality").selectOption("Static");
await p.waitForSelector("canvas", { state: "detached" });
await p.getByLabel("Switch theme").click();
await p.waitForTimeout(350);
await shot("Pearl");
await p.locator(".mode").click();
await p.reload();
await p.waitForSelector("app-root.quick.light");
await p.locator(".mode").click();
await p.getByLabel("Switch theme").click();
await p.keyboard.press("Control+k");
await p.locator("dialog[open] input").fill("console");
await p.keyboard.press("Enter");
await p.locator("dialog[open] input").fill("skills");
await p.keyboard.press("Enter");
await p.getByText(/Java · Spring Boot · Spring Data/).waitFor();
await p.keyboard.press("Escape");
await p.locator(".copy .primary").click();
await p.waitForTimeout(350);
assert.ok(await p.evaluate(() => scrollY > 300));
if (process.env.CAPTURE)
  await p.locator("#projects").screenshot({ path: "previews/Featured.png" });
if (process.env.CAPTURE)
  await p.locator("#achievements").screenshot({ path: "previews/Elite.png" });
await p.getByText("Read case study").click();
await p.waitForURL("**/projects/safebank");
await p.getByRole("button", { name: "Risk review" }).click();
await p.locator(".vault.unlocked").waitFor();
await p.waitForTimeout(1200);
if (process.env.CAPTURE)
  await p.locator("#modules").screenshot({ path: "previews/Vault.png" });
await p.locator("#engineering select").selectOption("Frozen account");
await p.getByText("Simulate transfer").click();
await p.locator("output").filter({ hasText: "403" }).waitFor();
await p.locator("#engineering select").selectOption("Approved");
await p.getByText("Simulate transfer").click();
await p.locator("output").filter({ hasText: "201" }).waitFor();
await p.getByText("Explore Architecture").click();
await p.getByText("Trace transfer", { exact: false }).first().click();
await p.waitForTimeout(1500);
assert.match(await p.locator(".step.active").innerText(), /REST/);
if (process.env.CAPTURE)
  await p.locator(".layers").screenshot({ path: "previews/X-Ray.png" });
await p.emulateMedia({ reducedMotion: "reduce" });
await p.evaluate(() => localStorage.clear());
await p.goto(url);
for (const width of [320, 360, 390, 768, 820, 1024, 1280, 1920]) {
  await p.setViewportSize({ width, height: 844 });
  await p.waitForTimeout(150);
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    String(width),
  );
  if (width === 390) {
    await shot("Mobile");
    await p.locator(".hamb").click();
    await p.locator("nav a").nth(2).click();
    await p.getByText("Angular", { exact: true }).first().click();
    await p.locator("#skills article h3").getByText("Angular").waitFor();
    assert.equal(await p.locator("#practice").count(), 0);
    await p.evaluate(() => scrollTo(0, 0));
  }
}
assert.equal(await p.locator("canvas").count(), 0);
const [download] = await Promise.all([
  p.waitForEvent("download"),
  p.locator(".copy .cta").click(),
]);
assert.equal(download.suggestedFilename(), "Siva-Prasad.pdf");
assert.deepEqual(errors, []);
console.log("PASS");
await browser.close();
server.close();
