import React, { useState } from "react";
import problems from "./problems.json";
import { Link, useParams } from "react-router-dom";
import { useApp, Title, Back, Code, NotFound, Go, Empty } from "./core";
import { execute } from "./execute";
export function Challenges() {
  const { id } = useParams(),
    { s, t, level, award, update } = useApp(),
    [v, set] = useState(""),
    [filter, choose] = useState(""),
    [busy, wait] = useState(false),
    [result, show] = useState<any>(null);
  const [code, edit] = useState(
    () =>
      localStorage.getItem("solve-" + id) ||
      "function solve(x) {\n  // return your answer\n  \n}",
  );
  const tier = (n) => (n <= 30 ? 0 : n < 76 ? 1 : 2);
  const p = problems[+id - 1];
  if (!id) {
    const list = problems.filter(
      (x) =>
        (filter === "" || tier(x.id) === +filter) &&
        [x.en, x.hi, t(x.en, x.hi)]
          .join(" ")
          .toLowerCase()
          .includes(v.toLowerCase()),
    );
    return (
      <>
        <Title
          title={t("Coding challenges", "कोडिंग चुनौतियाँ")}
          desc={s.passed.length + " / 100 · JavaScript"}
        >
          <Go
            to={
              "/challenges/" + (1 + (Math.floor(Date.now() / 86400000) % 100))
            }
          >
            {t("Daily challenge", "आज की चुनौती")}
          </Go>
        </Title>
        <div className="row">
          <input
            placeholder={t("Search problems", "प्रश्न खोजें")}
            value={v}
            onChange={(e) => set(e.target.value)}
          />
          <select aria-label="Level" onChange={(e) => choose(e.target.value)}>
            <option value="">{t("All levels", "सभी स्तर")}</option>
            {[0, 1, 2].map((n) => (
              <option key={n} value={n}>
                {level(n)}
              </option>
            ))}
          </select>
        </div>
        <div className="list gapTop">
          {!list.length && <Empty />}
          {list.map((x) => (
            <Link to={"/challenges/" + x.id} key={x.id}>
              <span className="num">
                {s.passed.includes(String(x.id)) ? "✓" : x.id}
              </span>
              {t(x.en, x.hi)}
              <small>{level(tier(x.id))}</small>
            </Link>
          ))}
        </div>
      </>
    );
  }
  if (!p) return <NotFound />;
  async function run() {
    wait(true);
    try {
      const answers = JSON.parse(await execute("javascript", code, p.tests));
      const checks = p.expected.map(
        (x, i) => JSON.stringify(x) === JSON.stringify(answers[i]),
      );
      show({ answers, checks });
      if (checks.every(Boolean)) {
        award("challenge-" + id, 20);
        update((old) => ({ passed: [...new Set([...old.passed, id])] }));
      }
    } catch (e) {
      show(String(e));
    } finally {
      wait(false);
    }
  }
  const hint =
    p.expr.match(/\.(\w+)\(/g)?.join(" ") || p.expr.replace(/\d/g, "?");
  const n = p.id,
    space =
      n <= 13 ||
      [24, 25, 46, 47, 48, 49, 50, 51, 67, 68, 69, 70, 88, 91, 94].includes(n)
        ? "O(1)"
        : n === 87
          ? "O(n²)"
          : "O(n)",
    complexity =
      n <= 12 || n === 13
        ? "O(1)"
        : [36, 59, 60, 78, 79].includes(n)
          ? "O(n log n)"
          : n === 99
            ? "O(n³)"
            : [77, 81, 87, 90, 92, 93, 96, 97, 98, 100].includes(n)
              ? "O(n²)"
              : "O(n)";
  return (
    <>
      <Back to="/challenges">{t("Challenges", "चुनौतियाँ")}</Back>
      <Title
        title={p.id + ". " + t(p.en, p.hi)}
        desc={level(tier(p.id)) + " · 20 XP"}
      />
      <div className="grid2">
        <div className="column">
          <div className="panel column">
            <h3>{t("Examples", "उदाहरण")}</h3>
            <small>
              {n <= 12
                ? "x ∈ [-100,100], integer"
                : n <= 20
                  ? "1 ≤ x ≤ 12, integer"
                  : n <= 45
                    ? "ASCII · 0–100 characters"
                    : "2–50 integers · -10 ≤ x[i] ≤ 10"}
            </small>
            {p.tests.slice(0, 2).map((x, i) => (
              <Code
                key={i}
                text={JSON.stringify(x) + " → " + JSON.stringify(p.expected[i])}
              />
            ))}
          </div>
          <details>
            <summary>{t("Hint", "संकेत")}</summary>
            <code>{hint}</code>
          </details>
          <details>
            <summary>{t("Reference solution", "एक हल")}</summary>
            <Code text={"function solve(x) { return " + p.expr + "; }"} />
            <p>
              {t("Time estimate", "समय का अनुमान")} · {complexity}
            </p>
            <p>
              {t("Space including output", "नतीजे सहित जगह")} · {space}
            </p>
          </details>
        </div>
        <div className="column">
          <textarea
            aria-label="JavaScript"
            spellCheck={false}
            value={code}
            style={{ fontFamily: "JetBrains Mono", minHeight: 260 }}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault();
                document.execCommand("insertText", false, "  ");
              }
            }}
            onChange={(e) => {
              edit(e.target.value);
              show(null);
              localStorage.setItem("solve-" + id, e.target.value);
            }}
          />
          <button className="primary" onClick={run} disabled={busy}>
            {busy ? "…" : t("Run tests", "टेस्ट चलाएँ")}
          </button>
          {typeof result === "string" ? (
            <Code text={result} />
          ) : (
            result && (
              <>
                <h3>
                  {result.checks.filter(Boolean).length}/{p.tests.length}{" "}
                  {t("passed", "सही")}
                </h3>
                {result.checks.map((ok, i) => (
                  <small key={i}>
                    {ok ? "✓" : "✗"} {JSON.stringify(p.tests[i])} →{" "}
                    {JSON.stringify(result.answers[i])}{" "}
                    {!ok && " ≠ " + JSON.stringify(p.expected[i])}
                  </small>
                ))}
                {n < 100 && (
                  <Go to={"/challenges/" + (n + 1)}>{t("Next", "अगला")}</Go>
                )}
              </>
            )
          )}
        </div>
      </div>
    </>
  );
}
