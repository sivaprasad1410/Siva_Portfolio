import { chromium } from "playwright-core";
import binary from "@sparticuz/chromium";
import assert from "node:assert/strict";
import { server } from "./serve.mjs";
const port = process.env.PORT || "4237";
const b = await chromium.launch({
  executablePath: await binary.executablePath(),
  args: binary.args,
});
try {
  const p = await b.newPage({ viewport: { width: 1903, height: 900 } });
  p.setDefaultTimeout(30000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("console", (m) => {
    if (m.type() === "warning") console.log(m.text().slice(0, 100));
  });
  await p.goto("http://127.0.0.1:" + port, { waitUntil: "domcontentloaded" });
  await p.locator("h1").first().waitFor();
  const show = async (sel) => {
    await p
      .locator(sel)
      .first()
      .evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
    await p.waitForTimeout(500);
  };
  for (const sel of [
    ".visual",
    ".nightArt",
    ".world",
    ".bankStage",
    ".awards",
    ".rail",
    ".grove",
    ".sunrise",
    ".finish",
  ]) {
    await show(sel);
    const list = await p
      .locator(sel)
      .first()
      .evaluate((el) =>
        el
          .getAnimations({ subtree: true })
          .filter((a) => a.playState === "running")
          .map((a) => a.animationName || a.transitionProperty),
      );
    const required = {
      ".visual": "float7",
      ".nightArt": "vapor",
      ".world": "trail7",
      ".bankStage": "levitate",
      ".awards": "spin7",
      ".grove": "bud7",
      ".sunrise": "drift7",
      ".finish": "orbitSP",
    };
    if (required[sel])
      assert.ok(list.includes(required[sel]), sel + " motion missing");
  }
  for (const width of [1903, 1280, 820, 390, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await show(".finish");
    await p.waitForFunction(() =>
      document.querySelector(".finish").classList.contains("inView"),
    );
    const rotation = () =>
      p.locator(".stardust").evaluate((el) => getComputedStyle(el).rotate);
    const start = await rotation();
    await p.waitForTimeout(650);
    assert.notEqual(start, await rotation());
    const image = p.locator(".monogram img");
    await image.evaluate((el) => el.decode());
    assert.ok((await image.boundingBox()).width > 70);
    const mark = await p.locator(".finish").boundingBox(),
      copy = await p.locator(".contactCopy").boundingBox();
    assert.ok(
      mark.x >= copy.x + copy.width - 1 || mark.y >= copy.y + copy.height - 1,
    );
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (process.env.CAPTURE)
      await p
        .locator(".contactStage")
        .screenshot({ path: "/tmp/sp" + width + ".png", animations: "allow" });
    console.log(width, "SP passed");
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(250);
  assert.equal(
    await p
      .locator(".stardust")
      .evaluate((el) => getComputedStyle(el).animationName),
    "none",
  );
  assert.ok(await p.locator(".monogram img").isVisible());
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  server.close();
}
