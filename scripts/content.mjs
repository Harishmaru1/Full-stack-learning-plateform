import fs from "node:fs";
import assert from "node:assert/strict";
import { roman } from "../src/roman.js";
const read = (name, enc = "utf8") =>
  fs.readFileSync("content/" + name + ".txt", enc).trim();
const original = read("original", "latin1")
  .replace(/[\x93\x94]/g, '"')
  .replace(/\x92/g, "")
  .split(/^## .+$/m)
  .slice(1);
const bank = [],
  titles = new Set();
const hindi = read("questions-hi").split(/\r?\n/);
assert.equal(hindi.length, 241);
let cursor = 0;
function push(group, id, line, q, number) {
  let [title, en, hi, ...eg] = line.trim().split("|"),
    code = eg.join("|");
  assert(en && hi && code && title && !titles.has(id), id);
  titles.add(id);
  const hing = roman(hi);
  assert(hing !== hi && !/[\u0900-\u097f]/.test(hing), id + " " + hing);
  const qhi = q ? hindi[cursor++] : undefined;
  bank.push({
    id,
    group,
    title,
    en,
    hi,
    hing,
    code,
    q,
    number,
    qhi,
    qhing: qhi ? roman(qhi) : undefined,
  });
}
for (const [index, group] of [
  "html",
  "css",
  "javascript",
  "react",
  "backend",
].entries()) {
  const raw = Array.from(
    original[index].matchAll(/^[ \t\xa0]*(\d+)[.:] +(.+)/gm),
  );
  const rows = read(group).split("\n");
  if (group === "backend")
    push("express", "express-middleware", rows.splice(17, 1)[0]);
  assert.equal(raw.length, [30, 40, 60, 45, 66][index]);
  assert.equal(raw.length, rows.length);
  raw.forEach(([, n, q], i) => {
    const k = +n;
    let cat =
      group === "backend"
        ? k === 1
          ? "internet"
          : k <= 11 || [14, 48, 54].includes(k)
            ? "nodejs"
            : k <= 19 || (k >= 33 && k <= 40) || [46, 47, 55, 57].includes(k)
              ? "express"
              : (k >= 21 && k <= 23) || k === 44
                ? "mongodb"
                : k <= 32 || [43, 45, 66].includes(k)
                  ? "mysql"
                  : "system-design"
        : group;
    push(
      cat,
      group + "-" + (group === "javascript" && i === 39 ? "40-es6" : n),
      rows[i],
      q
        .trim()
        .replace(/Sematic/g, "Semantic")
        .replace(/Pesudo/g, "Pseudo")
        .replace(/package.lock.json/g, "package-lock.json")
        .replace(/What is differences/g, "What is the difference")
        .replace("What is forms", "What are forms")
        .replace("What is component is", "What is a component in")
        .replace("What is the advantages", "What are the advantages")
        .replace("What is difference", "What is the difference")
        .replace("ModuleJS", "ES modules"),
      n,
    );
  });
}
for (const row of read("extra").split(/\r?\n/)) {
  let [g, ...cols] = row.split("|");
  push(
    g,
    g + "-" + cols[0].toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    cols.join("|"),
  );
}
assert.equal(bank.filter((x) => x.q).length, 241);
fs.writeFileSync("src/bank.json", JSON.stringify(bank));
console.log(
  bank.length,
  "topics, 241 source questions. All have English, Hindi, Roman Hindi and an example.",
);
console.log(bank[1].hing);
const problems = read("problems")
  .split(/\r?\n/)
  .map((line, i) => {
    const [en, hi, ...rest] = line.split("|"),
      expr = rest.join("|"),
      id = i + 1;
    const solve = new Function("x", "return " + expr);
    const tests =
      id < 13
        ? [0, -3, 5, 15, 24, 2]
        : id <= 20
          ? [1, 2, 4, 7, 10, 12]
          : id <= 45
            ? ["Stack Path", "aba", "a12 bd!", "  hello YOU  ", "123", ""]
            : [
                [3, 1, 2, 0],
                [0, 0, 2, -2, 2],
                [1, 2, 3, 4],
                [-4, -2, -5],
                [-1, 1],
                [4, 4, 4, 1, 1, 2],
                [10, 2, 0, 3],
              ];
    return { en, hi, id, expr, tests, expected: tests.map(solve) };
  });
assert.equal(problems.length, 100);
fs.writeFileSync("src/problems.json", JSON.stringify(problems));
