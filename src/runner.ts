import initSqlJs from "sql.js";
import wasm from "sql.js/dist/sql-wasm.wasm?url";
import { getQuickJS, shouldInterruptAfterDeadline } from "quickjs-emscripten";
import { Query, aggregate } from "mingo";
const students = [
  { id: 1, name: "Asha", score: 92 },
  { id: 2, name: "Mira", score: 72 },
  { id: 3, name: "Dev", score: 84 },
];
async function run({ mode, code, tests }) {
  if (code.length > 50000) throw Error("Code exceeds 50 KB");
  if (mode === "mongodb") {
    const expr = JSON.parse(code);
    if (
      /"\$(where|function|accumulator|out|merge)"/i.test(JSON.stringify(expr))
    )
      throw Error("Unsupported operator");
    return JSON.stringify(
      Array.isArray(expr)
        ? aggregate(students, expr, { scriptEnabled: false })
        : new Query(expr, { scriptEnabled: false }).find(students).all(),
      null,
      2,
    );
  }
  if (mode === "sql" || mode === "detective") {
    const SQL = await initSqlJs({ locateFile: () => wasm }),
      db = new SQL.Database();
    db.run(
      "CREATE TABLE students(id INTEGER PRIMARY KEY,name TEXT,score INTEGER);INSERT INTO students VALUES (1,'Asha',92),(2,'Mira',72),(3,'Dev',84); CREATE TABLE suspects(name TEXT,city TEXT,age INTEGER); INSERT INTO suspects VALUES ('Asha','Delhi',22),('Ravi','Delhi',30),('Mira','Pune',19),('Dev','Agra',44)",
    );
    if (
      mode === "detective" &&
      !/^\s*select\s+name\s+from\s+suspects\s+(where|order by)[^;]+;?\s*$/i.test(
        code,
      )
    )
      throw Error("Select name from suspects");
    let out = [];
    for (const statement of db.iterateStatements(code)) {
      const rows = [],
        cols = statement.getColumnNames();
      while (statement.step()) {
        rows.push(statement.get());
        if (rows.length > 300) throw Error("Use LIMIT 300 or smaller");
      }
      if (mode === "detective") return rows.flat().sort().join(",");
      out.push(
        cols.length
          ? [cols, ...rows].map((line) => line.join(" | ")).join("\n")
          : "OK",
      );
    }
    db.close();
    return out.join("\n\n");
  }
  const engine = await getQuickJS(),
    ctx = engine.newContext();
  ctx.runtime.setMemoryLimit(24 * 1024 * 1024);
  ctx.runtime.setMaxStackSize(512 * 1024);
  ctx.runtime.setInterruptHandler(
    shouldInterruptAfterDeadline(Date.now() + 1200),
  );
  let output = [];
  const log = ctx.newFunction("log", (...args) => {
    if (output.length < 120)
      output.push(
        args
          .map((a) => {
            const val = ctx.dump(a);
            return typeof val === "string"
              ? val
              : (JSON.stringify(val) ?? String(val));
          })
          .join(" ")
          .slice(0, 2000),
      );
  });
  ctx.setProp(ctx.global, "print", log);
  log.dispose();
  function evaluate(js: string) {
    const r = ctx.evalCode(js);
    if ("error" in r) {
      const err = ctx.dump(r.error);
      r.error.dispose();
      throw Error(err.message || String(err));
    }
    const value = ctx.dump(r.value);
    r.value.dispose();
    return value;
  }
  try {
    evaluate("globalThis.console={log:print,warn:print,error:print}");
    const value = evaluate(code);
    if (tests) {
      return JSON.stringify(
        tests.map((input) => {
          const value = evaluate("solve(" + JSON.stringify(input) + ")");
          return value === undefined ? { error: "No return value" } : value;
        }),
      );
    }
    const pending = ctx.runtime.executePendingJobs();
    if (pending.error) {
      const msg = ctx.dump(pending.error);
      pending.error.dispose();
      throw Error(msg.message);
    }
    if (!output.length)
      output.push(
        typeof value === "object"
          ? JSON.stringify(value, null, 2)
          : String(value),
      );
    return output.join("\n");
  } finally {
    ctx.dispose();
  }
}
self.onmessage = async (e) => {
  try {
    postMessage({ result: String(await run(e.data)).slice(0, 80000) });
  } catch (err) {
    postMessage({ error: String(err) });
  }
};
