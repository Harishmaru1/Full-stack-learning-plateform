import { chromium } from "playwright-core";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const bank = JSON.parse(fs.readFileSync("src/bank.json"));
const server = await preview({
  preview: { port: 4321, host: "127.0.0.1", strictPort: true },
});
const errors = [];
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => errors.push(e.message));
  const answers = {
    flex: [
      "center",
      "space-between",
      "flex-end",
      "row-reverse",
      "space-evenly",
    ],
    grid: ["1fr 1fr", "2fr 1fr", "12px", "1fr 2fr 1fr", "repeat(4,1fr)"],
    bug: ["let x=1;", "src", "color", "x=>x*2", 'res.send("hi")'],
    dom: ["#app", ".red", "nav > a", "input[type=email]", "li:nth-child(2)"],
    api: ["GET", "201", "PATCH", "403", "429"],
    output: ['"23"', '"object"', "[2,3]", "true", "1 3 2"],
    sql: [
      "city='Delhi'",
      "age<20",
      "city='Delhi' AND age>25",
      "name LIKE 'M%'",
      "age=(select max(age) from suspects)",
    ],
    puzzle: [
      ["const x = 5;", "const y = x + 2;", "console.log(y);"],
      ["const a = [2];", "a.push(3);", "const z = a.pop();", "console.log(z);"],
      ["function sum(a,b){", "return a+b;", "}", "console.log(sum(1,2));"],
      ["const obj = {};", "obj.n = 1;", "obj.n++;", "console.log(obj.n);"],
      [
        "async function load(){",
        'const res = await fetch("/api");',
        "return res.json();",
        "}",
        "load();",
      ],
    ],
    memory: [],
    battle: [],
  };
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  for (const [name, solutions] of Object.entries(answers)) {
    await page.goto("http://127.0.0.1:4321/games/" + name);
    for (let i = 0; i < 5; i++) {
      await page
        .getByText("Level " + (i + 1) + " / 5", { exact: false })
        .first()
        .waitFor();
      if (name === "sql") {
        await page
          .locator("textarea")
          .fill("SELECT name FROM suspects WHERE " + solutions[i]);
        await click("Run query");
      } else if (name === "memory") {
        const names = await page
          .locator(".grid2 .column")
          .first()
          .locator("button")
          .allTextContents();
        for (const title of names) {
          await click(title);
          await click(bank.find((x) => x.title === title).en);
        }
      } else if (name === "battle") {
        const desc = await page.locator("pre").textContent();
        await click(bank.find((x) => x.en === desc).title);
      } else if (name === "puzzle") {
        for (const x of solutions[i]) await click(x);
      } else await click(solutions[i]);
      await page.getByText("Level complete!", { exact: true }).waitFor();
      if (i < 4) await click("Next level");
    }
    console.log(name, 5);
  }
  assert.deepEqual(errors, []);
  assert.equal(
    await page.evaluate(() =>
      Object.values(JSON.parse(localStorage.stackpath).activity).reduce(
        (sum, v) => sum + v[1],
        0,
      ),
    ),
    750,
  );
  console.log("50 game levels passed, including SQL and XP checks");
} finally {
  await browser.close();
  await server.close();
}
