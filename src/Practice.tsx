import Drills from "./Drills";
import { execute } from "./execute";
import React, { useState, useEffect, useRef } from "react";
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  Timer,
  Check,
  X,
  Star,
  Gamepad2,
  Shuffle,
  RotateCcw,
  Lightbulb,
} from "lucide-react";
import {
  useApp,
  bank,
  slice,
  get,
  names,
  groups,
  Go,
  Code,
  Filter,
  Title,
  Head,
  Back,
  Prog,
  NotFound,
  shuffle,
  today,
  url,
} from "./core";
const seed = () => Math.floor(Math.random() * 1e8);
export function Quiz() {
  const { group } = useParams(),
    [params] = useSearchParams(),
    { s, t, level, award, update } = useApp();
  const [g, choose] = useState(group || ""),
    [lv, diff] = useState(""),
    [mode, setMode] = useState("mixed"),
    [timed, timer] = useState(false),
    [session, run] = useState<any[]>([]),
    [i, step] = useState(0),
    [answers, mark] = useState<number[]>([]),
    [done, end] = useState(false),
    [seconds, time] = useState(0),
    [nonce, key] = useState(1);
  const [drill, practice] = useState("");
  const pool = bank.filter(
    (b) => (!g || b.group === g) && (!lv || b.level === +lv),
  );
  const qs = session[i],
    b = qs?.b;
  function start(list = pool, random = seed(), retry = false) {
    let source = shuffle(list, random).slice(0, 10);
    const first = get(params.get("topic"));
    if (first && !retry && list.includes(first))
      source = [first, ...source.filter((x) => x !== first)].slice(0, 10);
    run(
      source.map((b, k) => {
        let same = slice(b.group).filter((x) => x !== b && x.code !== b.code);
        return {
          b,
          kind:
            mode === "mixed"
              ? (random + k) % 3
              : mode === "concept"
                ? 0
                : mode === "example"
                  ? 1
                  : 2,
          order: shuffle(
            [b, ...shuffle(same, random + k).slice(0, 3)],
            random + k * 87 + 211,
          ),
        };
      }),
    );
    key(random);
    step(0);
    mark([]);
    end(false);
    time(timed ? source.length * 45 : 0);
  }
  const score = session.filter((q, n) => q.order[answers[n]] === q.b).length;
  const wrong = session
    .filter((q, n) => q.order[answers[n]] !== q.b)
    .map((q) => q.b);
  function finish() {
    end(true);
    update((old) => ({
      attempts: [
        { day: today(), score, total: session.length, g },
        ...old.attempts,
      ].slice(0, 100),
      missed: [
        ...new Set([
          ...old.missed.filter((id) => !session.some((x) => x.b.id === id)),
          ...wrong.map((x) => x.id),
        ]),
      ],
    }));
  }
  useEffect(() => {
    if (!done && timed && session.length) {
      if (seconds <= 0) {
        finish();
        return;
      }
      const id = setTimeout(() => time(seconds - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [seconds, done, session]);
  if (drill) return <Drills kind={drill} exit={() => practice("")} />;
  if (group && !groups.includes(group)) return <NotFound />;
  if (!session.length)
    return (
      <>
        <Title
          title={t("Quizzes", "क्विज़")}
          desc={t(
            "Choose a topic or take a mixed round. Each correct question earns 5 XP once.",
            "विषय चुनें या मिले सवाल खेलें। हर सही सवाल के पहली बार 5 XP मिलते हैं।",
          )}
        />
        <div className="panel column">
          <h2>{t("Build your quiz", "अपना क्विज़ बनाएँ")}</h2>
          <div className="row">
            <Filter group={g} setGroup={choose} />
            <select
              aria-label="Difficulty"
              value={lv}
              onChange={(e) => diff(e.target.value)}
            >
              <option value="">{t("All levels", "सभी स्तर")}</option>
              {[0, 1, 2].map((j) => (
                <option key={j} value={j}>
                  {level(j)}
                </option>
              ))}
            </select>
            <select
              aria-label="Format"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              {["mixed", "concept", "example", "definition"].map((m, k) => (
                <option key={m} value={m}>
                  {
                    [
                      t("Mixed", "मिश्रित"),
                      t("Identify concept", "विषय पहचानें"),
                      t("Read code", "उदाहरण पढ़ें"),
                      t("Match definition", "अर्थ मिलाएँ"),
                    ][k]
                  }
                </option>
              ))}
            </select>
          </div>
          <label className="row">
            <input
              type="checkbox"
              style={{ minWidth: 0, flex: "none" }}
              checked={timed}
              onChange={(e) => timer(e.target.checked)}
            />
            {t("Timed round", "समय सीमा")} · 45s / {t("question", "प्रश्न")}
          </label>
          <small>
            {pool.length * 3} {t("practice prompts", "अभ्यास प्रश्न")} ·{" "}
            {Math.min(pool.length, 10)} {t("per round", "हर बार")}
          </small>
          <div className="row">
            <button
              className="primary"
              disabled={!pool.length}
              onClick={() => start()}
            >
              {t("Start quiz", "क्विज़ शुरू करें")}
              <ArrowRight />
            </button>
            <button
              className="secondary"
              disabled={!pool.length}
              onClick={() => start(pool, +today().replaceAll("-", ""))}
            >
              {t("Daily quiz", "आज का क्विज़")}
            </button>
            {s.missed.length > 0 && (
              <button
                className="secondary"
                onClick={() =>
                  start(s.missed.map(get).filter(Boolean), seed(), true)
                }
              >
                {t("Review mistakes", "गलतियाँ सुधारें")}
              </button>
            )}
          </div>
        </div>
        <Head title={t("More ways to practice", "अभ्यास के और तरीके")} />
        <div className="grid3">
          {["blank", "boolean", "multi"].map((k, j) => (
            <button className="panel split" key={k} onClick={() => practice(k)}>
              {
                [
                  t("Fill in the blank", "खाली जगह भरें"),
                  t("True or false", "सही या गलत"),
                  t("Select all that apply", "सभी सही चुनें"),
                ][j]
              }
              <ArrowRight />
            </button>
          ))}
          {["output", "bug", "puzzle"].map((id, i) => (
            <Link key={id} to={"/games/" + id} className="panel">
              {["Output Predictor", "Bug Hunter", "Code Puzzle"][i]}
              <ArrowRight />
            </Link>
          ))}
        </div>
      </>
    );
  if (done)
    return (
      <div className="panel column">
        <h1>
          {score} / {session.length} ·{" "}
          {Math.round((100 * score) / session.length)}%
        </h1>
        <h3>{t("Quiz complete", "क्विज़ पूरा हुआ")}</h3>
        <div className="row">
          {wrong.length > 0 && (
            <button
              className="primary"
              onClick={() => start(wrong, seed(), true)}
            >
              {t("Retry mistakes", "गलतियाँ सुधारें")}
            </button>
          )}
          <button className="secondary" onClick={() => run([])}>
            {t("New quiz", "नया क्विज़")}
          </button>
        </div>
        {session.map((x, j) => (
          <Link key={j} to={url(x.b)}>
            {wrong.includes(x.b) ? <X /> : <Check />}
            {x.b.title} <ArrowRight />
          </Link>
        ))}
      </div>
    );
  const has = answers[i] !== undefined,
    correct = qs.order[answers[i]] === b;
  return (
    <div className="panel column">
      <div className="split">
        <b>
          {i + 1}/{session.length} · {names[b.group]}
        </b>
        {timed && <span>{seconds}s</span>}
        <button className="pill" onClick={() => run([])}>
          {t("Exit", "बाहर")}
        </button>
      </div>
      <Prog
        a={answers.filter((a) => a !== undefined).length}
        b={session.length}
      />
      <h2>
        {qs.kind === 2
          ? b.title
          : t("Which concept is this?", "यह कौन सा concept है?")}
      </h2>
      {qs.kind === 1 ? (
        <Code text={b.code} />
      ) : (
        <p>
          {qs.kind === 2
            ? t("Pick the correct explanation.", "सही अर्थ चुनें।")
            : b[s.lang]}
        </p>
      )}
      {qs.order.map((x, j) => (
        <button
          disabled={has}
          className={
            "option " +
            (has ? (b === x ? "win" : answers[i] === j ? "lose" : "") : "")
          }
          key={x.id}
          onClick={() => {
            const next = answers.slice();
            next[i] = j;
            mark(next);
            if (x === b) award("quiz-" + b.id + "-" + qs.kind, 5);
          }}
        >
          <span>{"ABCD"[j]}</span>
          {qs.kind === 2 ? x[s.lang] : x.title}
        </button>
      ))}
      {has && (
        <>
          <b>
            {correct
              ? t("Correct!", "सही!")
              : t("Review the answer", "सही जवाब समझें")}
          </b>
          <p>{b[s.lang]}</p>
          <Code text={b.code} />
        </>
      )}
      <div className="split wrap">
        <div className="row">
          {session.map((x, j) => (
            <button
              key={j}
              className={
                "num " +
                (i === j ? "chosen" : answers[j] != null ? "accent" : "")
              }
              onClick={() => step(j)}
            >
              {j + 1}
            </button>
          ))}
        </div>
        <button
          className="primary"
          onClick={() => {
            const empty = session.findIndex((x, j) => answers[j] === undefined);
            if (empty === -1) finish();
            else
              step(
                i === session.length - 1 || answers[i + 1] !== undefined
                  ? empty
                  : i + 1,
              );
          }}
          disabled={!has}
        >
          {session.every((_, j) => answers[j] != null)
            ? t("Finish", "पूरा करें")
            : t("Next", "अगला")}
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
const games = [
  [
    "flex",
    "Flexbox Master",
    "Move the blocks with flex properties.",
    "Flex से blocks सही जगह लगाएँ।",
  ],
  [
    "grid",
    "Grid Builder",
    "Match the target grid layout.",
    "Grid को नमूने की तरह बनाएँ।",
  ],
  [
    "bug",
    "Bug Hunter",
    "Pick the fix for the broken snippet.",
    "गलत code का सही सुधार चुनें।",
  ],
  [
    "output",
    "Output Predictor",
    "Read JavaScript and predict its output.",
    "JavaScript पढ़कर नतीजा बताएँ।",
  ],
  [
    "sql",
    "SQL Detective",
    "Query the clues to find a suspect.",
    "Query से सुराग खोजें।",
  ],
  [
    "dom",
    "DOM Explorer",
    "Find a selector for the highlighted element.",
    "दिए element का selector खोजें।",
  ],
  [
    "api",
    "API Builder",
    "Connect requests to correct responses.",
    "Request का सही जवाब चुनें।",
  ],
  [
    "puzzle",
    "Code Puzzle",
    "Put the lines into a working order.",
    "Lines को सही क्रम में रखें।",
  ],
  [
    "memory",
    "Memory Match",
    "Pair each concept with its definition.",
    "हर नाम का अर्थ मिलाएँ।",
  ],
  [
    "battle",
    "Interview Battle",
    "Answer before the countdown ends.",
    "समय खत्म होने से पहले जवाब दें।",
  ],
];
const choices = {
  bug: [
    ["const x=1; x++;", "let x=1;", "const x=0;", "x:1;", "const → let"],
    ['<img href="a.png">', "src", "url", "ref", "image source"],
    [".card { colour: red; }", "color", "text", "font", "US spelling"],
    ["[1,2].map(x=>{x*2})", "x=>x*2", "x=>{x+x}", "x=>{x*2;}", "return"],
    [
      'app.get("/",(req,res)=>"hi")',
      'res.send("hi")',
      'req.send("hi")',
      "return req",
      "response",
    ],
  ],
  output: [
    ['2 + "3"', '"23"', "5", "NaN", "string +"],
    ["typeof null", '"object"', '"null"', "undefined", "typeof"],
    ["[1,2,3].slice(-2)", "[2,3]", "[1,2]", "3", "end − 2"],
    ["Boolean([])", "true", "false", "TypeError", "object"],
    [
      "console.log(1);Promise.resolve().then(()=>console.log(2));console.log(3)",
      "1 3 2",
      "1 2 3",
      "2 1 3",
      "microtasks",
    ],
  ],
  dom: [
    ['<div id="app">', "#app", ".app", "app", "id"],
    ['<p class="red">', ".red", "#red", "red", "class"],
    ["<nav><a>Go</a></nav> → a", "nav > a", "a > nav", "nav.a", "child"],
    [
      '<input type="email">',
      "input[type=email]",
      "input.email",
      "input:email",
      "attribute",
    ],
    [
      "<ul><li>A</li><li>B</li></ul> → B",
      "li:nth-child(2)",
      "li:first-child",
      "li:2",
      "position",
    ],
  ],
  api: [
    ["Read /books", "GET", "POST", "PATCH", "read"],
    ["New resource created", "201", "404", "204", "2xx"],
    ["Partial update", "PATCH", "GET", "DELETE", "partial"],
    [
      "Valid identity, insufficient permission",
      "403",
      "401",
      "503",
      "forbidden",
    ],
    ["Rate limit exceeded", "429", "409", "400", "too many requests"],
  ],
  flex: [
    ["justify-content", "center", "flex-start", "flex-end"],
    ["justify-content", "space-between", "space-around", "center"],
    ["align-items", "flex-end", "flex-start", "center"],
    ["flex-direction", "row-reverse", "column", "row"],
    ["justify-content", "space-evenly", "space-around", "space-between"],
  ],
  grid: [
    ["grid-template-columns", "1fr 1fr", "1fr", "1fr 1fr 1fr"],
    ["grid-template-columns", "2fr 1fr", "1fr 2fr", "1fr 1fr"],
    ["gap", "12px", "0px", "30px"],
    ["grid-template-columns", "1fr 2fr 1fr", "2fr 1fr 1fr", "1fr 1fr 2fr"],
    [
      "grid-template-columns",
      "repeat(4,1fr)",
      "repeat(3,1fr)",
      "repeat(2,1fr)",
    ],
  ],
};
const puzzles = [
  "const x = 5;|const y = x + 2;|console.log(y);",
  "const a = [2];|a.push(3);|const z = a.pop();|console.log(z);",
  "function sum(a,b){|  return a+b;|}|console.log(sum(1,2));",
  "const obj = {};|obj.n = 1;|obj.n++;|console.log(obj.n);",
  'async function load(){|  const res = await fetch("/api");|  return res.json();|}|load();',
];
function Blocks({ id, row, value }) {
  const prop = row[0].replace(/-([a-z])/g, (_, x) => x.toUpperCase());
  return (
    <div
      style={{
        display: id === "flex" ? "flex" : "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 4,
        background: "var(--bg)",
        padding: 10,
        borderRadius: 10,
        height: 116,
        [prop]: value,
      }}
    >
      {[1, 2, 3, 4].map((i) => (
        <span
          className="tile"
          style={{ width: id === "flex" ? 29 : "auto", height: 24 }}
          key={i}
        >
          {i}
        </span>
      ))}
    </div>
  );
}
export function Games() {
  const { id } = useParams(),
    { s, t } = useApp(),
    game = games.find((x) => x[0] === id);
  if (id && !game) return <NotFound />;
  if (!game)
    return (
      <>
        <Title
          title={t("Coding games", "कोडिंग खेल")}
          desc={t(
            "10 games · 5 levels each · 15 XP per new level",
            "10 खेल · हर खेल में 5 स्तर · हर नए स्तर पर 15 XP",
          )}
        />
        <div className="grid3">
          {games.map(([id, name, en, hi], i) => (
            <Link
              key={id}
              className={"panel column p" + (i % 3)}
              to={"/games/" + id}
            >
              <div className="split">
                <span className="tile">
                  <Gamepad2 />
                </span>
                <small>{s.games[id] || 0} / 5</small>
              </div>
              <h3>{name}</h3>
              <p>{t(en, hi)}</p>
              <Prog a={s.games[id] || 0} b={5} />
            </Link>
          ))}
        </div>
      </>
    );
  return <Game game={game} />;
}
function Game({ game }) {
  const [id, name, en, hi] = game,
    { t, s, award, update } = useApp(),
    [lvl, set] = useState(Math.min(4, s.games[id] || 0)),
    [status, answer] = useState(""),
    [hint, toggle] = useState(false),
    [round, again] = useState(seed),
    [picked, pick] = useState<string[]>([]),
    [sql, type] = useState("SELECT name FROM suspects WHERE "),
    [clock, tick] = useState(30),
    [busy, wait] = useState(false);
  const b = shuffle(bank, round)[lvl],
    matching = shuffle(bank, round).slice(0, 3),
    row = choices[id]?.[lvl] || [
      b[s.lang],
      b.title,
      ...shuffle(
        slice(b.group).filter((x) => x !== b),
        round,
      )
        .slice(0, 2)
        .map((x) => x.title),
      names[b.group],
    ];
  const puzzle = puzzles[lvl].split("|"),
    layout = id === "grid" || id === "flex",
    win = status === "win",
    fail = status === "lose";
  const test = (ok) => {
    answer(ok ? "win" : "lose");
    if (ok) {
      award("game-" + id + lvl, 15);
      update((old) => ({
        games: { ...old.games, [id]: Math.max(lvl + 1, old.games[id] || 0) },
      }));
    }
  };
  useEffect(() => {
    if (id === "battle" && !status) {
      if (clock <= 0) {
        answer("lose");
        return;
      }
      const timer = setTimeout(() => tick(clock - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [id, clock, status]);
  function reset(n) {
    again(seed());
    set(n);
    answer("");
    toggle(false);
    pick([]);
    tick(30);
    type("SELECT name FROM suspects WHERE ");
  }
  const clues = [
      "city = Delhi",
      "age < 20",
      "city = Delhi AND age > 25",
      "name starts with M",
      "maximum age",
    ],
    solutions = ["Asha,Ravi", "Mira", "Ravi", "Mira", "Dev"];
  return (
    <>
      <Back to="/games">{t("Games", "खेल")}</Back>
      <Title title={name} desc={t(en, hi)} />
      <div className="panel column">
        <div className="split">
          <b>
            {t("Level", "स्तर")} {lvl + 1} / 5 · {(s.games[id] || 0) * 15} XP
          </b>
          {id === "battle" && <span>{clock}s</span>}
          <button className="pill" onClick={() => toggle(!hint)}>
            <Lightbulb />
            {t("Hint", "संकेत")}
          </button>
        </div>
        <Prog a={lvl + Number(win)} b={5} />
        {layout && (
          <>
            <h3>{row[0]}</h3>
            <div className="grid2">
              <div>
                <small>{t("Target", "लक्ष्य")}</small>
                <Blocks id={id} row={row} value={row[1]} />
              </div>
              <div>
                <small>{t("Your layout", "आपका layout")}</small>
                <Blocks id={id} row={row} value={picked[0] || "initial"} />
              </div>
            </div>
          </>
        )}
        {(choices[id] || id === "battle") && (
          <>
            {!layout && <Code text={row[0]} />}
            {shuffle(row.slice(1, 4) as string[], round).map((x) => (
              <button
                disabled={!!status}
                className={"option " + (picked.includes(x) ? status : "")}
                key={x}
                onClick={() => {
                  pick([x]);
                  test(x === row[1]);
                }}
              >
                {x}
              </button>
            ))}
          </>
        )}
        {id === "puzzle" && (
          <>
            <Code text={picked.join("\n") || "…"} />
            {shuffle(puzzle, round).map((x) => (
              <button
                key={x}
                disabled={!!status || picked.includes(x)}
                className="option"
                onClick={() => {
                  pick([...picked, x]);
                  if (x !== puzzle[picked.length]) test(false);
                  else if (picked.length === puzzle.length - 1) test(true);
                }}
              >
                {picked.includes(x) ? "✓ " : ""}
                {x}
              </button>
            ))}
          </>
        )}
        {id === "memory" && (
          <div className="grid2">
            <div className="column">
              {matching.map((x) => (
                <button
                  className={"option " + (picked.includes(x.id) ? "win" : "")}
                  key={x.id}
                  disabled={
                    !!status || picked.includes(x.id) || picked.length % 2 === 1
                  }
                  onClick={() => pick([...picked, x.id])}
                >
                  {x.title}
                </button>
              ))}
            </div>
            <div className="column">
              {shuffle(matching, round + 33).map((x) => (
                <button
                  className="option"
                  key={x.id}
                  disabled={
                    !!status ||
                    picked.includes("ok" + x.id) ||
                    picked.length % 2 === 0
                  }
                  onClick={() => {
                    if (x.id !== picked.at(-1)) test(false);
                    else {
                      if (picked.length === 5) test(true);
                      pick([...picked, "ok" + x.id]);
                    }
                  }}
                >
                  {x[s.lang]}
                </button>
              ))}
            </div>
          </div>
        )}
        {id === "sql" && (
          <>
            <Code
              text={
                "suspects(name, city, age)\nAsha  Delhi 22\nRavi  Delhi 30\nMira  Pune  19\nDev   Agra  44"
              }
            />
            <p>
              {t("Return the name column only", "सिर्फ name column दें")} ·{" "}
              {clues[lvl]}
            </p>
            <textarea value={sql} onChange={(e) => type(e.target.value)} />
            <button
              className="primary"
              disabled={busy || !!status}
              onClick={async () => {
                wait(true);
                try {
                  let result = await execute("detective", sql);
                  test(result === solutions[lvl]);
                } catch {
                  test(false);
                } finally {
                  wait(false);
                }
              }}
            >
              {t("Run query", "Query चलाएँ")}
            </button>
          </>
        )}
        {hint && (
          <p>
            {id === "puzzle"
              ? puzzle[picked.length]
              : id === "sql"
                ? ["WHERE city", "age <", "AND", "LIKE", "MAX(age)"][lvl]
                : id === "memory"
                  ? matching.find((x) => x.id === picked.at(-1))?.[s.lang] ||
                    t("Select a term first", "पहले नाम चुनें")
                  : row[4] || row[1]}
          </p>
        )}
        {status && (
          <div className="column">
            <h3>
              {win
                ? t("Level complete!", "स्तर पूरा!")
                : t("Try again", "फिर कोशिश करें")}
            </h3>
            <p>
              {id === "puzzle"
                ? puzzle.join(" ")
                : id === "memory"
                  ? matching.map((x) => x.title + " — " + x[s.lang]).join(" • ")
                  : id === "sql"
                    ? solutions[lvl]
                    : row[1] + " · " + (row[4] || row[0])}
            </p>
            <div className="row">
              <button className="secondary" onClick={() => reset(lvl)}>
                <RotateCcw />
                {t("Retry", "फिर खेलें")}
              </button>
              {win &&
                (lvl === 4 ? (
                  <Go to="/games">{t("More games", "और खेल")}</Go>
                ) : (
                  <button className="primary" onClick={() => reset(lvl + 1)}>
                    {t("Next level", "अगला स्तर")}
                    <ArrowRight />
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
