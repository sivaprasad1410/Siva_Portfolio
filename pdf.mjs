import binary from "@sparticuz/chromium";
import { chromium } from "playwright-core";
import fs from "node:fs";
import { server } from "./serve.mjs";
const browser = await chromium.launch({
  executablePath: await binary.executablePath(),
  args: [...binary.args, "--no-sandbox", "--enable-unsafe-swiftshader"],
});
const p = await browser.newPage();
await p.goto(new URL("./case.html", import.meta.url).href);
await p.pdf({
  path: "public/SafeBank-Case.pdf",
  preferCSSPageSize: true,
  printBackground: true,
});
await browser.close();
server.close();
