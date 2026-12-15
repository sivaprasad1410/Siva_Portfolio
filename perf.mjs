import { chromium } from "playwright-core";
import { server } from "./serve.mjs";
import binary from "@sparticuz/chromium";
const browser = await chromium.launch({
  executablePath: await binary.executablePath(),
  args: [...binary.args, "--no-sandbox", "--disable-gpu"],
});
try {
  for (const width of [1366, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 800 },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    const c = await p.context().newCDPSession(p);
    await c.send("Performance.enable");
    const metrics = async () =>
      Object.fromEntries(
        (await c.send("Performance.getMetrics")).metrics.map((m) => [
          m.name,
          m.value,
        ]),
      );
    await p.goto("http://localhost:" + process.env.PORT);
    await p.locator(".face").waitFor();
    await p.waitForTimeout(1500);
    console.log(
      width,
      await p.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .map((e) => e.name.split("/").pop()),
      ),
    );
    for (const test of width < 500
      ? ["scroll", "rain"]
      : ["pointer", "scroll", "rain"]) {
      const m = await metrics();
      const timing = await p.evaluate(async (test) => {
        const wait = () => new Promise(requestAnimationFrame);
        let prev = await wait(),
          times = [];
        const el = document.querySelector(".heroArt"),
          r = el.getBoundingClientRect();
        if (test === "rain")
          document
            .querySelector(".nightArt")
            .scrollIntoView({ block: "center", behavior: "instant" });
        for (let i = 0; i < 60; i++) {
          if (test === "pointer")
            for (let j = 0; j < 3; j++)
              el.dispatchEvent(
                new PointerEvent("pointermove", {
                  bubbles: true,
                  isPrimary: true,
                  pointerType: "mouse",
                  clientX: r.left + 50 + i * 5 + j,
                  clientY: r.top + 180 + j,
                }),
              );
          if (test === "scroll") scrollTo({ top: i * 35, behavior: "instant" });
          const now = await wait();
          times.push(now - prev);
          prev = now;
        }
        return {
          slow: times.filter((t) => t > 34).length,
          ms: Math.round(times.reduce((a, b) => a + b)),
        };
      }, test);
      const end = await metrics();
      console.log(
        width,
        test,
        timing,
        Object.fromEntries(
          [
            "ScriptDuration",
            "LayoutDuration",
            "RecalcStyleDuration",
            "LayoutCount",
            "RecalcStyleCount",
            "TaskDuration",
          ].map((k) => [
            k,
            Math.round((end[k] - m[k]) * (k.endsWith("Count") ? 1 : 1000)),
          ]),
        ),
      );
    }
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
