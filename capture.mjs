import binary from "@sparticuz/chromium";
import { chromium } from "playwright-core";
import fs from "node:fs";
import { server } from "./serve.mjs";
const browser = await chromium.launch({
  executablePath: await binary.executablePath(),
  args: [...binary.args, "--no-sandbox", "--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", console.error);
p.on("console", (m) => console.log(m.text().slice(0, 140)));
await p.goto("http://127.0.0.1:4237");
for (const name of ["crimson", "pearl"]) {
  await p.waitForSelector("canvas", { timeout: 6000 });
  await p.waitForTimeout(1200);
  const img = await p.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          resolve(
            document.querySelector("canvas").toDataURL("image/webp", 0.93),
          ),
        ),
      ),
  );
  fs.writeFileSync(
    "public/" + name + ".webp",
    Buffer.from(img.split(",")[1], "base64"),
  );
  await p.screenshot({ path: "/tmp/" + name + ".png" });
  await p.getByLabel("Switch theme").click();
}
await browser.close();
server.close();
