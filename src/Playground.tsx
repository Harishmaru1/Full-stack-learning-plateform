import { drafts } from "./history";
import { labCode } from "./labs";
import React, { useState } from "react";
import Editor from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { sql } from "@codemirror/lang-sql";
import { useSearchParams } from "react-router-dom";
import { Play, RotateCcw, Save, Maximize, Copy, Minimize } from "lucide-react";
import { Title, useApp, get, Code } from "./core";
import { execute } from "./execute";
const templates = {
  html: "<h1>Hello, StackPath!</h1>\n<p>Change the styles in the CSS tab.</p>",
  css: "body { font: 18px system-ui; padding: 20px; }\nh1 { color: teal; }",
  javascript:
    "const scores = [12, 36, 51];\nconsole.log(scores.map(n => n * 2));",
  sql: "SELECT name, score FROM students\nWHERE score >= 80 ORDER BY score DESC;",
  mongodb: '{ "score": { "$gte": 80 } }',
};
export default function Playground() {
  const { s, t, msg } = useApp(),
    [params] = useSearchParams(),
    lab = params.get("lab"),
    b = get(params.get("lesson")),
    initial =
      lab && labCode(lab)
        ? lab === "mysql"
          ? "sql"
          : lab
        : b?.group === "mysql"
          ? "sql"
          : b && b.group in templates
            ? b.group
            : "javascript";
  const [mode, set] = useState(initial),
    [draft, change] = useState(() => {
      let x = { ...templates };
      try {
        Object.assign(x, JSON.parse(localStorage.getItem("drafts")));
      } catch {}
      if (lab && labCode(lab)) x[initial] = labCode(lab);
      if (b) {
        let code = b.code.split(" → ")[0];
        if (
          (initial === "html" &&
            code.startsWith("<") &&
            !code.includes(" · ")) ||
          (initial === "css" && code.includes("{")) ||
          (initial === "sql" && code.includes("students")) ||
          (initial === "mongodb" && /^[{[]/.test(code)) ||
          (initial === "javascript" &&
            b.group === "javascript" &&
            !code.includes(" · ") &&
            !code.includes(" ↔ "))
        )
          x[initial] = code;
      }
      return x;
    }),
    [full, toggle] = useState(false),
    [out, result] = useState(""),
    [busy, wait] = useState(false),
    [nonce, reset] = useState(0);
  const [versions, history] = useState<any[]>([]);
  React.useEffect(() => {
    let alive = true;
    drafts(mode)
      .then((x) => {
        if (alive) history(x);
      })
      .catch(() => history([]));
    return () => {
      alive = false;
    };
  }, [mode]);
  const web = ["html", "css"].includes(mode);
  async function run() {
    if (web) {
      reset(nonce + 1);
      return;
    }
    wait(true);
    try {
      result(await execute(mode, draft[mode]));
    } catch (e) {
      result(String(e));
    } finally {
      wait(false);
    }
  }
  return (
    <div className={full ? "full" : ""}>
      <Title
        title={t("Code playground", "कोडिंग अभ्यास")}
        desc={t(
          "HTML and CSS share a live preview. JavaScript runs separately in QuickJS without browser or network APIs.",
          "HTML और CSS का साथ में preview है। JavaScript अलग QuickJS में चलती है जहाँ browser और network API नहीं हैं।",
        )}
      >
        <button
          className="icon"
          aria-label="Fullscreen"
          onClick={() => toggle(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </Title>
      {b && (
        <div className="column" style={{ marginBottom: 15 }}>
          <small>
            {t("Lesson reference", "पाठ का उदाहरण")} · {b.title}
          </small>
          <Code text={b.code} />
        </div>
      )}
      <div className="split wrap">
        <div className="row">
          {Object.keys(templates).map((m, i) => (
            <button
              className={"pill " + (mode === m ? "chosen" : "")}
              key={m}
              disabled={busy}
              onClick={() => {
                set(m);
                result("");
              }}
            >
              {["HTML", "CSS", "JavaScript", "SQL", "MongoDB"][i]}
            </button>
          ))}
        </div>
        <div className="row">
          <button
            aria-label="Copy"
            className="icon"
            onClick={async () => {
              await navigator.clipboard.writeText(draft[mode]);
              msg("✓");
            }}
          >
            <Copy />
          </button>
          <button
            className="icon"
            aria-label="Reset"
            onClick={() => {
              change({ ...draft, [mode]: templates[mode] });
              result("");
            }}
          >
            <RotateCcw />
          </button>
          <button
            className="icon"
            aria-label="Save"
            onClick={() => {
              localStorage.setItem("drafts", JSON.stringify(draft));
              drafts(mode, draft[mode])
                .then(history)
                .catch(() => {});
              msg(t("Saved", "सहेजा गया"));
            }}
          >
            <Save />
          </button>
          <button className="primary" onClick={run} disabled={busy}>
            <Play />
            {busy ? "…" : t("Run", "चलाएँ")}
          </button>
        </div>
      </div>
      {["sql", "mongodb"].includes(mode) && (
        <p>
          {mode === "sql"
            ? t(
                "SQLite in memory, not MySQL. AUTO_INCREMENT and stored procedures differ. Every run starts fresh.",
                "यह SQLite है। MySQL के AUTO_INCREMENT और procedures अलग हैं। हर बार नया data मिलता है।",
              )
            : t(
                "Enter a JSON filter or aggregation array. Uses an in-memory MongoDB query simulator.",
                "JSON filter या aggregation array दें। यहाँ MongoDB जैसा अभ्यास होता है।",
              )}{" "}
          · students (id, name, score) · 1 Asha 92 / 2 Mira 72 / 3 Dev 84
        </p>
      )}
      {versions.length > 0 && (
        <select
          aria-label="Version history"
          className="gapTop"
          value=""
          onChange={(e) => {
            if (e.target.value !== "")
              change({ ...draft, [mode]: versions[+e.target.value].body });
          }}
        >
          <option value="">{t("Restore saved version", "पुरानी copy लें")}</option>
          {versions.map((v, i) => (
            <option key={i} value={i}>
              {new Date(v.at).toLocaleString()}
            </option>
          ))}
        </select>
      )}
      <div className="grid2 gapTop">
        <div className="panel editor">
          <Editor
            key={mode}
            height={full ? "68vh" : "420px"}
            theme={s.light ? "light" : "dark"}
            value={draft[mode]}
            extensions={[
              mode === "sql"
                ? sql()
                : mode === "html"
                  ? html()
                  : mode === "css"
                    ? css()
                    : javascript(),
            ]}
            onChange={(v) => change({ ...draft, [mode]: v })}
          />
        </div>
        <div className="panel column">
          <h3>
            {web ? t("Live preview", "लाइव नतीजा") : t("Output", "नतीजा")}
          </h3>
          {web ? (
            <iframe
              title="Preview"
              key={nonce}
              sandbox=""
              referrerPolicy="no-referrer"
              style={{
                width: "100%",
                flex: 1,
                minHeight: 300,
                background: "white",
              }}
              srcDoc={
                '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; style-src &#39;unsafe-inline&#39;; img-src data:; form-action &#39;none&#39;"><style>' +
                draft.css +
                "</style>" +
                draft.html
              }
            />
          ) : (
            <pre>
              {out ||
                t("Run your code to see results.", "नतीजे के लिए code चलाएँ।")}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
