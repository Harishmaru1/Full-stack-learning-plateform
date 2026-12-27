import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright-core";
import { preview } from "vite";
const port = 4219,
  base = "http://127.0.0.1:" + port;
const srv = await preview({
  preview: { port, host: "127.0.0.1", strictPort: true },
});
const bank = JSON.parse(fs.readFileSync("src/bank.json")),
  problems = JSON.parse(fs.readFileSync("src/problems.json"));
const errors = [];
try {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 860 },
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (err) => errors.push(err.message));
    await page.route("https://**/*", (r) => r.abort());
    const go = async (path) => {
      await page.goto(base + path);
      await page.locator(".body h1,.body h2,.body h3").first().waitFor();
      assert(!(await page.getByRole("heading", { name: "404" }).count()), path);
    };
    const click = async (text) =>
      page.getByText(text, { exact: true }).first().click();
    const lang = (code) => page.locator("header select").selectOption(code);
    const has = async (text) =>
      page.getByText(text, { exact: false }).first().waitFor();
    const storage = () =>
      page.evaluate(() => JSON.parse(localStorage.stackpath));
    await go("/");
    await click("Start learning");
    await has("Computer basics");
    await go("/learn/html/html-1");
    for (const l of ["hi", "hing", "en"]) {
      await lang(l);
      await has(bank[0][l]);
    }
    await page.getByRole("button", { name: "Bookmark", exact: true }).click();
    await click("Mark complete");
    await page.locator("textarea").fill("Saved note");
    await page.waitForTimeout(100);
    await page.reload();
    await has("Completed");
    assert((await storage()).saved.includes("html-1"));
    assert.equal((await storage()).notes["html-1"], "Saved note");
    await go("/interview");
    await click("Flashcards");
    await click("Reveal answer");
    await page.locator(".code").waitFor();
    await click("Question list");
    await click("FULL STACK.txt · 241");
    await has("241 questions");
    while (await page.getByText("Load more", { exact: true }).count())
      await click("Load more");
    assert.equal(await page.locator("details").count(), 241);
    await click("Expand answers");
    for (const l of ["hi", "hing", "en"]) {
      await lang(l);
      await page.waitForTimeout(150);
      const answers = await page.locator("details p").allTextContents();
      assert.equal(answers.length, 241);
      for (const b of bank.filter((x) => x.q))
        assert(answers.includes(b[l]), b.id + " " + l);
    }
    console.log(
      "Verified 241 × 3 answers, notes, completion and bookmark persistence.",
    );
    await go("/quiz/mern");
    await click("Start quiz");
    for (let i = 0; i < 5; i++) {
      await page.locator("button.option").first().click();
      await click(i === 4 ? "Finish" : "Next");
    }
    await has("Quiz complete");
    assert.equal((await storage()).attempts.length, 1);
    await go("/playground");
    for (const [label, expected] of [
      ["JavaScript", "[24,72,102]"],
      ["SQL", "Asha | 92"],
      ["MongoDB", '"score": 92'],
    ]) {
      await click(label);
      await click("Run");
      try {
        await has(expected);
      } catch (e) {
        console.log(await page.locator("pre").allTextContents());
        throw e;
      }
    }
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await page.getByLabel("Version history").waitFor();
    for (const mode of [
      "True or false",
      "Fill in the blank",
      "Select all that apply",
    ]) {
      await go("/quiz");
      await click(mode);
      if (mode === "Fill in the blank")
        await page.getByPlaceholder("___").fill("filter");
      else await page.locator("button.option").first().click();
      await click("Check answer");
      await click("Next");
      await has("2 / 5");
    }
    console.log("Quiz, QuickJS, SQLite and MongoDB practice passed.");
    await go("/games/sql");
    await page
      .locator("textarea")
      .fill("select name from suspects where city='Delhi'");
    await click("Run query");
    await has("Level complete!");
    for (const game of [
      "api",
      "bug",
      "dom",
      "grid",
      "flex",
      "puzzle",
      "battle",
      "memory",
      "output",
    ]) {
      await go("/games/" + game);
      await has("Level 1 / 5");
    }
    await go("/games/output");
    await click('"23"');
    await has("Level complete!");
    await go("/challenges/1");
    await page.locator("textarea").fill("function solve(x){while(true){}}");
    await click("Run tests");
    await has("interrupted");
    await page.locator("textarea").fill("function solve(x){return x}");
    await click("Run tests");
    await has("passed");
    assert.equal((await storage()).passed.length, 0);
    for (const x of process.env.QUICK ? problems.slice(0, 1) : problems) {
      if (x.id > 1) await go("/challenges/" + x.id);
      await page
        .locator("textarea")
        .fill("function solve(x){return " + x.expr + "}");
      await click("Run tests");
      try {
        await has(x.tests.length + "/" + x.tests.length + " passed");
      } catch (err) {
        console.error(x.id, await page.locator(".body").innerText());
        throw err;
      }
    }
    console.log(
      process.env.QUICK
        ? "Quick checks passed"
        : "100 reference solutions passed, invalid code failed and infinite loop interrupted.",
    );
    for (let i = 1; i <= 30; i++) {
      await go("/projects/" + i);
      await page.frameLocator("iframe").locator("h2").first().waitFor();
    }
    const dl = page.waitForEvent("download");
    await click("Starter ZIP");
    assert((await dl).suggestedFilename().endsWith(".zip"));
    console.log("30 project previews and ZIP download passed.");
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 840 });
      for (const path of [
        "/",
        "/dashboard",
        "/resources",
        "/achievements",
        "/projects",
        "/interview",
        "/learn",
        "/learn/javascript",
        "/learn/html/html-1",
        "/games",
        "/study-plan",
        "/quiz",
        "/challenges",
        "/playground",
        "/roadmap",
        "/settings",
        "/cheatsheets",
        "/notes",
        "/bookmarks",
        "/mock-interview",
        "/about",
      ]) {
        await go(path);
        await page.evaluate(() => document.fonts.ready);
        if (width === 390) {
          for (const l of ["hi", "hing", "en"]) {
            await lang(l);
            await page.waitForTimeout(35);
            if (
              await page.evaluate(
                () =>
                  document.documentElement.scrollWidth > window.innerWidth + 1,
              )
            )
              errors.push("overflow " + path + " " + l);
          }
        }
        if (
          await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth + 1,
          )
        )
          errors.push("overflow " + path + " " + width);
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      "Responsive checks and direct route loads passed. No browser exceptions.",
    );
  } finally {
    await browser.close();
  }
} finally {
  await srv.close();
}
