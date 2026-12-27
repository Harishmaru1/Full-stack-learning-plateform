import { chromium } from "playwright-core";
import { preview } from "vite";
const srv = await preview({ preview: { port: 4198, host: "127.0.0.1" } });
try {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => console.log("ERROR", e.message));
    await page.goto("http://127.0.0.1:4198/");
    for (const width of [1440, 390, 1280]) {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 930 });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: "view" + width + ".png" });
    }
  } finally {
    await browser.close();
  }
} finally {
  await srv.close();
}
