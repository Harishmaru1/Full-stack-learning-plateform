import { Lab } from "./labs";
import React, { useState, useEffect, useRef } from "react";
import {
  Link,
  useSearchParams,
  useParams,
  useNavigate,
} from "react-router-dom";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Check,
  Download,
  Printer,
  BookOpen,
  Star,
  Flame,
  Trophy,
  Zap,
  Lightbulb,
  Bookmark,
  ArrowUpRight,
  CodeXml,
  Folder,
  BrainCircuit,
} from "lucide-react";
import {
  useApp,
  bank,
  names,
  groups,
  paths,
  pathNames,
  slice,
  url,
  get,
  Go,
  Back,
  Prog,
  Head,
  Title,
  Save,
  Mark,
  Code,
  Filter,
  TopicList,
  NotFound,
  Empty,
  pct,
  initial,
  ago,
  today,
  shuffle,
} from "./core";
const flows = {
  internet: "Device → Router → Server → Response",
  "internet-domains-and-dns": "Domain → Resolver → DNS record → IP address",
  "internet-browser-rendering":
    "HTML + CSS → DOM + CSSOM → Layout → Paint → Composite",
  "internet-editor-and-terminal": "VS Code → index.html → Browser → Inspect",
  html: "Document → html → body → Element → Text",
  "html-1": '<p> → class="intro" → Hi → </p>',
  "html-11": "Form → Input name → Submit → Server validation",
  "html-18": "Object → JSON.stringify → Storage → JSON.parse",
  css: "Selector → Match → Cascade → Computed style",
  "css-8": "Content → Padding → Border → Margin",
  "css-23": "Container → Rows + columns → Grid cells → Items",
  "css-36": "Flex container → Main axis → Cross axis → Aligned items",
  "css-9": "Positioned parent → Absolute child → Offsets → Final location",
  javascript: "Source → Parse → Context → Execute → Result",
  "javascript-23": "counter() → n = 0 → return function → c() = 1 → c() = 2",
  "javascript-31": "Pending → Fulfilled → then → Result",
  "javascript-32": "main() → a() → b() → a() resumes → main() resumes",
  "javascript-38": "Instance → Prototype → Object.prototype → null",
  "javascript-57": "Capture → Target → Bubble",
  git: "Edit → Stage → Commit → Push → Review",
  react: "State → Render → Compare → Commit → Effects",
  "react-11": "Parent → Props → Child → Event → State update",
  "react-15": "App → Layout → Sidebar → Avatar",
  "react-18": "Commit → Setup → Dependency change → Cleanup → Setup",
  "react-41": "Action → Dispatch → Reducer → Store → View",
  "react-14": "New JSX → Virtual tree → Diff → DOM patches",
  nodejs: "Request → V8 → libuv → I/O → Callback",
  "backend-8":
    "Call stack → Microtasks → Timer callback → I/O poll → Check phase",
  "backend-17": "Request → JSON parser → Auth → Handler → Response",
  "backend-55": "Sign in → Access token → Expiry → Refresh → New access",
  express: "Client → Router → Middleware → Handler → JSON",
  "express-jwt-validation": "Token → Signature → Claims → Permissions",
  mysql: "SQL → Planner → Index or scan → Rows",
  "backend-27": "Users → Match keys → Orders → Joined rows",
  "backend-31": "Repeated rows → Identify keys → Split tables → References",
  "backend-43": "Begin → Debit → Credit → Commit",
  "backend-30": "Students → Enrollments → Courses",
  mongodb: "Cluster → Database → Collection → Document",
  "mongodb-aggregation": "Documents → $match → $group → Result",
  "backend-44": "Document → Shard key → Router → Target shard",
  mern: "React → Express → Node.js → MongoDB → JSON",
  typescript: "Source → Type check → Emit JS → Runtime",
  "system-design": "Client → Load balancer → Service → Storage",
  "backend-42": "Read → Cache miss → Database → Populate → Return",
  "backend-62": "Producer → Queue → Worker → Acknowledge",
  "backend-59": "Client → Gateway → Orders → Payment service",
  dsa: "Input → Algorithm → Output → Complexity",
  career: "Skills → Project → Portfolio → Interview",
};
function Diagram({ b }) {
  const { t, s } = useApp(),
    steps = (flows[b.id] || flows[b.group]).split(" → "),
    [pos, at] = useState(0),
    [playing, play] = useState(false),
    [speed, set] = useState(1);
  useEffect(() => {
    if (playing) {
      let timer = setTimeout(() => {
        if (pos === steps.length - 1) play(false);
        else at(pos + 1);
      }, 1550 / speed);
      return () => clearTimeout(timer);
    }
  }, [playing, pos, speed]);
  return (
    <div className="panel column">
      <div className="split">
        <h3>
          {flows[b.id] ? b.title : names[b.group]} ·{" "}
          {t("Visual guide", "चित्र से समझें")}
        </h3>
        <small>
          {pos + 1} / {steps.length}
        </small>
      </div>
      <div className="flow">
        {steps.map((step, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ArrowRight />}
            <button
              onClick={() => {
                play(false);
                at(i);
              }}
              className={i === pos ? "on" : ""}
            >
              {step}
            </button>
          </React.Fragment>
        ))}
      </div>
      {b.id === "css-8" && (
        <div className="boxDiagram">
          {steps.reduce(
            (inner, name, i) => (
              <div key={i} className={pos === i ? "on" : ""}>
                {name}
                {inner}
              </div>
            ),
            null,
          )}
        </div>
      )}
      <div className="split wrap">
        <div className="row">
          <button
            className="icon"
            aria-label="Reset"
            onClick={() => {
              at(0);
              play(false);
            }}
          >
            <RotateCcw />
          </button>
          <button
            className="icon"
            aria-label="Previous step"
            disabled={!pos}
            onClick={() => at(pos - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            className="secondary"
            aria-label="Play or pause"
            onClick={() => {
              if (pos === steps.length - 1) at(0);
              play(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
            {playing ? t("Pause", "रोकें") : t("Play", "चलाएँ")}
          </button>
          <button
            className="icon"
            aria-label="Next step"
            disabled={pos === steps.length - 1}
            onClick={() => at(pos + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <select
          aria-label="Speed"
          value={speed}
          onChange={(e) => set(+e.target.value)}
        >
          {[0.5, 1, 2].map((n) => (
            <option key={n} value={n}>
              {n}×
            </option>
          ))}
        </select>
      </div>
      <small>
        {t("Current step", "अभी का चरण")} · {steps[pos]}{" "}
        {steps[pos + 1] ? " → " + steps[pos + 1] : "✓"}
      </small>
    </div>
  );
}
export function Roadmap() {
  const { s, t } = useApp();
  return (
    <>
      <Title
        title={t("Full stack roadmap", "फुल स्टैक रोडमैप")}
        desc={t(
          "Follow the phases in order, or jump to any topic.",
          "क्रम से चलें या कोई भी विषय चुनें।",
        )}
      >
        <Go to="/study-plan">{t("Study plan", "पढ़ाई की योजना")}</Go>
      </Title>
      <div className="road">
        {groups
          .filter((g) => g !== "typescript")
          .map((g, i) => (
            <div className="row" key={g}>
              <span className="num">{i + 1}</span>
              <div className="column grow">
                {(g === "system-design" ? ["typescript", g] : [g]).map(
                  (key) => (
                    <Course key={key} g={key} />
                  ),
                )}
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
function Course({ g }) {
  const { s, t } = useApp(),
    bs = slice(g),
    a = bs.filter((b) => s.done.includes(b.id)).length;
  return (
    <Link to={"/learn/" + g} className="panel column">
      <div className="split">
        <h3>{names[g]}</h3>
        <ArrowUpRight />
      </div>
      <p>
        {bs
          .slice(0, 3)
          .map((b) => b.title)
          .join(" · ")}
      </p>
      <small>
        {a} / {bs.length} {t("lessons", "पाठ")}
      </small>
      <Prog a={a} b={bs.length} />
    </Link>
  );
}
export function Learn() {
  const { s, t } = useApp(),
    { group, slug } = useParams(),
    [params] = useSearchParams(),
    p = params.get("path"),
    i = p === null ? -1 : +p;
  if (slug) {
    const b = get(slug);
    return b && group === b.group ? <Lesson b={b} /> : <NotFound />;
  }
  if (group) {
    if (!groups.includes(group)) return <NotFound />;
    const list = slice(group);
    return (
      <>
        <Back to="/learn">{t("Courses", "कोर्स")}</Back>
        <Title
          title={names[group]}
          desc={list.length + " " + t("lessons", "पाठ")}
        >
          <Link className="secondary" to={"/resources?group=" + group}>
            {t("Videos", "वीडियो")}
          </Link>
          <Go to={"/quiz/" + group}>{t("Take quiz", "क्विज़ दें")}</Go>
        </Title>
        <TopicList items={list} />
      </>
    );
  }
  return (
    <>
      <Title
        title={pathNames[i] || t("All courses", "सभी कोर्स")}
        desc={t(
          "Read a lesson, try the example and check your understanding.",
          "पाठ पढ़ें, उदाहरण आज़माएँ और अपनी समझ जाँचें।",
        )}
      >
        <Link className="secondary" to={i >= 0 ? "/learn" : "/cheatsheets"}>
          {i >= 0
            ? t("All courses", "सभी कोर्स")
            : t("Cheat sheets", "रिवीज़न शीट")}
        </Link>
      </Title>
      <div className="grid3">
        {(paths[i] || groups).map((g) => (
          <Course key={g} g={g} />
        ))}
      </div>
    </>
  );
}
function Note({ b }) {
  const { s, update, t } = useApp();
  return (
    <label className="column">
      <b>{t("My notes", "मेरे नोट्स")}</b>
      <textarea
        value={s.notes[b.id] || ""}
        onChange={(e) =>
          update({ notes: { ...s.notes, [b.id]: e.target.value } })
        }
        placeholder={t(
          "Explain this idea in your own words. Saved automatically.",
          "अपने शब्दों में लिखें। अपने आप सहेजा जाएगा।",
        )}
      />
    </label>
  );
}
function Lesson({ b }) {
  const { s, t, q, level, update } = useApp(),
    prev = bank[b.index - 1],
    next = bank[b.index + 1],
    list = slice(b.group);
  useEffect(() => {
    update({
      last: b.id,
      recent: [b.id, ...s.recent.filter((id) => id !== b.id)].slice(0, 6),
    });
  }, []);
  return (
    <>
      <Back to={"/learn/" + b.group}>{names[b.group]}</Back>
      <Title
        title={b.title}
        desc={
          level(b.level) + " · " + (list.indexOf(b) + 1) + " / " + list.length
        }
      >
        <Save id={b.id} />
        <Mark id={b.id} />
      </Title>
      <div className="study">
        <article className="column">
          <div className="panel column">
            <h3>{q(b)}</h3>
            {b.q && s.lang !== "en" && <small>{b.q}</small>}
            <p className="lead">{b[s.lang]}</p>
            <Code text={b.code} />
            <div className="row">
              <Link className="more" to={"/playground?lesson=" + b.id}>
                <CodeXml />
                {t("Open playground", "अभ्यास करें")}
              </Link>
              <Link className="more" to={"/resources?group=" + b.group}>
                {t("Videos & docs", "वीडियो और गाइड")} <ArrowUpRight />
              </Link>
            </div>
          </div>
          <Diagram b={b} />
          <Lab b={b} />
          <div className="panel column">
            <h3>{t("Check your understanding", "अपनी समझ जाँचें")}</h3>
            <p>
              {t(
                "Explain the example without looking at the definition. Can you identify the concept in a new question?",
                "परिभाषा देखे बिना उदाहरण समझाएँ। क्या आप अगले सवाल में यह concept पहचान सकते हैं?",
              )}
            </p>
            <div className="row">
              <Go to={"/quiz/" + b.group + "?topic=" + b.id}>
                {t("Practice quiz", "अभ्यास क्विज़")}
              </Go>
              <Link to={"/interview/" + b.id} className="secondary">
                {t("Interview practice", "इंटरव्यू अभ्यास")}
              </Link>
            </div>
          </div>
          <Note b={b} />
          <div className="split wrap">
            {prev && (
              <Link to={url(prev)} className="back">
                <ArrowLeft />
                {prev.title}
              </Link>
            )}
            {next && <Go to={url(next)}>{next.title}</Go>}
          </div>
        </article>
        <div className="panel column syllabus">
          <h3>{names[b.group]}</h3>
          <Prog
            a={list.filter((x) => s.done.includes(x.id)).length}
            b={list.length}
          />
          {list.map((x) => (
            <Link key={x.id} className={b === x ? "accent" : ""} to={url(x)}>
              {s.done.includes(x.id) ? <Check /> : <ChevronRight />}
              {x.title}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
export function Interview({ mock = false }) {
  const { s, t, q, level, flip } = useApp(),
    { id } = useParams(),
    nav = useNavigate(),
    [g, group] = useState(""),
    [v, set] = useState(""),
    [lv, diff] = useState(""),
    [mode, filter] = useState(
      id ? "one" : location.search.includes("revision=1") ? "revision" : "all",
    ),
    [limit, more] = useState(18),
    [random] = useState(() => shuffle(bank).slice(0, 10)),
    [idx, step] = useState(0),
    [reveal, show] = useState(false),
    [score, add] = useState(0),
    [start] = useState(Date.now);
  const list = bank.filter(
    (b) =>
      (!g || g === b.group) &&
      (!lv || lv === String(b.level)) &&
      (!v ||
        [b.title, b.q, b.qhi, b.qhing, b.en, b.hi, b.hing]
          .join(" ")
          .toLowerCase()
          .includes(v.toLowerCase())) &&
      (mode === "one"
        ? b.id === id
        : mode === "sheet"
          ? b.q
          : mode === "revision"
            ? s.rev.includes(b.id)
            : mode === "learned"
              ? s.done.includes(b.id)
              : true),
  );
  const [opened, expand] = useState(false),
    [flash, cards] = useState(false),
    [card, turn] = useState(0),
    [flipped, reverse] = useState(false);
  const current = list[card % list.length];
  const items: any[][] = list.flatMap((b) =>
    mode === "one" ||
    mode === "sheet" ||
    mode === "revision" ||
    mode === "learned"
      ? [[b, false]]
      : mode === "applied"
        ? [[b, true]]
        : [
            [b, false],
            [b, true],
          ],
  );
  if (mock) {
    const b = random[idx];
    return (
      <>
        <Back to="/interview">{t("Interview prep", "इंटरव्यू तैयारी")}</Back>
        <Title
          title={t("Mock interview", "मॉक इंटरव्यू")}
          desc={t(
            "Answer aloud, then compare and rate your recall.",
            "पहले बोलकर जवाब दें फिर मिलाएँ और खुद जाँचें।",
          )}
        />
        {!b ? (
          <div className="panel column">
            <h2>
              {score} / 10 · {Math.round((Date.now() - start) / 1000)}s
            </h2>
            <Go to="/interview?revision=1">
              {t("Review questions", "दोहराएँ")}
            </Go>
          </div>
        ) : (
          <div className="panel column">
            <Prog a={idx + 1} b={10} />
            <small>
              {idx + 1}/10 · {names[b.group]}
            </small>
            <h2>{q(b)}</h2>
            {!reveal ? (
              <button className="secondary" onClick={() => show(true)}>
                {t("Reveal answer", "जवाब देखें")}
              </button>
            ) : (
              <>
                <p>{b[s.lang]}</p>
                <Code text={b.code} />
                <div className="row">
                  <button
                    className="secondary"
                    onClick={() => {
                      if (!s.rev.includes(b.id)) flip("rev", b.id);
                      step(idx + 1);
                      show(false);
                    }}
                  >
                    {t("Revise later", "बाद में दोहराएँ")}
                  </button>
                  <button
                    className="primary"
                    onClick={() => {
                      add(score + 1);
                      step(idx + 1);
                      show(false);
                    }}
                  >
                    {t("Got it", "समझ गया")}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </>
    );
  }
  return (
    <>
      <Title
        title={t("Interview prep", "इंटरव्यू की तैयारी")}
        desc={t(
          "241 original questions, extra topics and applied examples.",
          "241 मूल प्रश्न, अतिरिक्त विषय और उदाहरण आधारित सवाल।",
        )}
      >
        <button
          className="secondary"
          disabled={!list.length}
          onClick={() => nav("/interview/" + shuffle(list)[0].id)}
        >
          <Shuffle />
          {t("Random", "कोई भी")}
        </button>
        <Go to="/mock-interview">{t("Mock interview", "मॉक इंटरव्यू")}</Go>
      </Title>
      <div className="row">
        <input
          placeholder={t("Search questions…", "प्रश्न खोजें…")}
          value={v}
          onChange={(e) => set(e.target.value)}
        />
        <Filter group={g} setGroup={group} />
        <select aria-label="Level" onChange={(e) => diff(e.target.value)}>
          <option value="">{t("All levels", "सभी स्तर")}</option>
          {[0, 1, 2].map((i) => (
            <option key={i} value={i}>
              {level(i)}
            </option>
          ))}
        </select>
      </div>
      <div className="row gapTop">
        {[
          ["all", t("All", "सभी")],
          ["sheet", "FULL STACK.txt · 241"],
          ["applied", t("Examples", "उदाहरण")],
          ["revision", t("Revise", "दोहराएँ")],
          ["learned", t("Learned", "सीखे")],
        ].map(([key, label]) => (
          <button
            className={mode === key ? "pill accent" : "pill"}
            key={key}
            onClick={() => {
              filter(key);
              more(18);
            }}
          >
            {label}
          </button>
        ))}
        <small>
          {items.length} {t("questions", "प्रश्न")}
        </small>
      </div>
      <div className="row gapTop">
        <button
          className="secondary"
          onClick={() => {
            cards(!flash);
            turn(0);
            reverse(false);
          }}
        >
          {flash ? t("Question list", "प्रश्न सूची") : t("Flashcards", "फ्लैशकार्ड")}
        </button>
        {!flash && (
          <button
            className="secondary"
            onClick={() => {
              document
                .querySelectorAll<HTMLDetailsElement>(".interviews details")
                .forEach((x) => (x.open = !opened));
              expand(!opened);
            }}
          >
            {opened
              ? t("Collapse answers", "जवाब छिपाएँ")
              : t("Expand answers", "जवाब दिखाएँ")}
          </button>
        )}
      </div>
      {flash && current ? (
        <div className="panel gapTop column">
          <div className="split">
            <small>
              {(card % list.length) + 1} / {list.length} ·{" "}
              {names[current.group]}
            </small>
            <Save id={current.id} />
          </div>
          <h2>{q(current)}</h2>
          {flipped && (
            <>
              <p>{current[s.lang]}</p>
              <Code text={current.code} />
            </>
          )}
          <div className="row">
            <button
              className="secondary"
              onClick={() => {
                turn((card + list.length - 1) % list.length);
                reverse(false);
              }}
            >
              <ArrowLeft />
            </button>
            <button className="primary" onClick={() => reverse(!flipped)}>
              {flipped ? t("Hide", "छिपाएँ") : t("Reveal answer", "जवाब देखें")}
            </button>
            <button
              className="secondary"
              onClick={() => {
                turn((card + 1) % list.length);
                reverse(false);
              }}
            >
              <ArrowRight />
            </button>
            <Mark id={current.id} />
          </div>
        </div>
      ) : (
        <div className="gapTop interviews">
          {!items.length && <Empty />}
          {items.slice(0, limit).map(([b, ap]) => (
            <details
              key={b.id + ap}
              open={mode === "one" || opened || undefined}
            >
              <summary>
                <small>
                  {names[b.group]} · {level(b.level)}{" "}
                  {b.q && !ap ? " · #" + b.number : ""}
                </small>
                <br />
                {q(b, ap)}
                {ap && (
                  <div className="gapTop">
                    <pre>{b.code}</pre>
                  </div>
                )}
              </summary>
              <div className="column">
                <strong className="accent">{b.title}</strong>
                {s.lang !== "en" && b.q && !ap && <small>{b.q}</small>}
                <p>{b[s.lang]}</p>
                {!ap && <Code text={b.code} />}
                <div className="row">
                  <Save id={b.id} />
                  <button
                    className="secondary"
                    onClick={() => flip("rev", b.id)}
                  >
                    {s.rev.includes(b.id) ? "✓ " : ""}
                    {t("Revise later", "दोहराएँ")}
                  </button>
                  <Mark id={b.id} />
                  <Link className="more" to={url(b)}>
                    {t("Lesson", "पाठ")}
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </details>
          ))}
          {items.length > limit && (
            <button className="secondary" onClick={() => more(limit + 24)}>
              {t("Load more", "और देखें")}
            </button>
          )}
        </div>
      )}
    </>
  );
}
export function Dashboard() {
  const { s, t, xp, streak } = useApp(),
    a = bank.filter((b) => s.done.includes(b.id)).length,
    solved = s.passed.length,
    daily = Object.values(s.activity).filter((x) => x[0] === today()).length;
  const badges = [
    [a >= 1, "First steps"],
    [a >= 10, "Curious mind"],
    [solved > 0, "Problem solver"],
    [streak >= 3, "On fire"],
    [s.attempts.some((x) => x.score === x.total), "Perfect quiz"],
    [Object.keys(s.games).length >= 3, "Arcade explorer"],
    [s.done.some((x) => x.startsWith("project-")), "Builder"],
  ];
  const tier = Math.min(9, Math.floor((a / bank.length) * 9));
  const ranks = [
    "Coding Newbie",
    "HTML Explorer",
    "CSS Designer",
    "JavaScript Developer",
    "React Developer",
    "Backend Developer",
    "Database Specialist",
    "MERN Developer",
    "Full Stack Developer",
    "Full Stack Master",
  ];
  const weak = bank.filter((b) => s.missed.includes(b.id));
  return (
    <>
      <Title
        title={t("Your dashboard", "आपका डैशबोर्ड")}
        desc={"Level " + (tier + 1) + " · " + ranks[tier]}
      >
        <Go to={url(get(s.last) || bank[0])}>
          {t("Continue learning", "आगे पढ़ें")}
        </Go>
      </Title>
      <div className="grid4">
        {[
          [t("Lessons", "पाठ"), a + " / " + bank.length],
          [t("Day streak", "लगातार दिन"), streak],
          ["XP", xp],
          [t("Problems solved", "हल सवाल"), solved],
        ].map(([label, value]) => (
          <div className="panel" key={label}>
            <small>{label}</small>
            <h2 className="accent">{value}</h2>
          </div>
        ))}
      </div>
      <div className="panel column gapTop">
        <div className="split wrap">
          <h3>
            {t("Daily goal", "आज का लक्ष्य")} · {daily}/{s.goal}
          </h3>
          <small>
            {t("Completed projects", "पूरे प्रोजेक्ट")} ·{" "}
            {s.done.filter((x) => x.startsWith("project-")).length}/30
          </small>
        </div>
        <Prog a={Math.min(daily, s.goal)} b={s.goal} />
        <small>
          {t(
            "Complete a new activity to advance. Set your goal in Settings.",
            "नया काम पूरा करें। Settings में लक्ष्य बदलें।",
          )}
        </small>
      </div>
      <Head
        title={t("Activity this week", "इस हफ्ते की प्रगति")}
        to="/study-plan"
        more={t("Study plan", "पढ़ाई की योजना")}
      />
      <div className="panel split">
        {[6, 5, 4, 3, 2, 1, 0].map((i) => {
          const n = Object.values(s.activity).filter(
            (x) => x[0] === ago(i),
          ).length;
          return (
            <div className="bar column" key={i}>
              <small>{n}</small>
              <i style={{ height: Math.min(100, 4 + n * 10) }} />
              <small>{ago(i).slice(8)}</small>
            </div>
          );
        })}
      </div>
      <Head title={t("Recent lessons", "हाल के पाठ")} />
      <TopicList items={s.recent.map(get).filter(Boolean)} />
      <Head title={t("Badges", "बैज")} />
      <div className="row">
        {badges.map(([on, name]) => (
          <span
            className={"pill row " + (on ? "accent" : "muted")}
            key={String(name)}
          >
            <Trophy />
            {name}
            {on ? " ✓" : ""}
          </span>
        ))}
      </div>
      <Head
        title={t("Quiz history", "क्विज़ इतिहास")}
        to="/quiz"
        more={t("Practice", "अभ्यास")}
      />
      <div className="panel column">
        {s.attempts.slice(0, 10).map((x, i) => (
          <div key={i} className="split">
            <small>
              {x.day} · {names[x.g] || "Mixed"}
            </small>
            <b>
              {x.score} / {x.total}
            </b>
          </div>
        ))}
        {!s.attempts.length && (
          <p>
            {t(
              "Complete a quiz to see your results.",
              "नतीजे देखने के लिए क्विज़ पूरा करें।",
            )}
          </p>
        )}
      </div>
      {weak.length > 0 && (
        <>
          <Head title={t("Focus topics", "दोहराने के विषय")} />
          <TopicList items={weak} />
        </>
      )}
      <Head title={t("Course progress", "कोर्स की प्रगति")} />
      <div className="grid3">
        {groups.map((g) => (
          <div className="column" key={g}>
            <Course g={g} />
            {slice(g).every((b) => s.done.includes(b.id)) && (
              <button
                className="secondary"
                onClick={() => {
                  document.body.dataset.certificate =
                    (s.name || "StackPath learner") +
                    " • " +
                    names[g] +
                    " • " +
                    today();
                  window.print();
                  delete document.body.dataset.certificate;
                }}
              >
                Certificate <Printer />
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
export function Library({ type }) {
  const { s, t } = useApp(),
    [g, group] = useState(""),
    [term, set] = useState("");
  const list = bank.filter(
    (b) =>
      (!g || g === b.group) &&
      (type === "bookmarks"
        ? s.saved.includes(b.id)
        : type === "notes"
          ? s.notes[b.id]
          : true) &&
      [b.title, s.notes[b.id], b[s.lang]]
        .join(" ")
        .toLowerCase()
        .includes(term.toLowerCase()),
  );
  return (
    <>
      <Title
        title={
          type === "notes"
            ? t("My notes", "मेरे नोट्स")
            : type === "bookmarks"
              ? t("Bookmarks", "बुकमार्क")
              : t("Cheat sheets", "रिवीज़न शीट")
        }
      >
        <button className="secondary" onClick={() => window.print()}>
          <Printer />
          {t("Print / PDF", "प्रिंट / PDF")}
        </button>
      </Title>
      <div className="row noprint">
        <input
          placeholder={t("Search…", "खोजें…")}
          onChange={(e) => set(e.target.value)}
        />
        <Filter group={g} setGroup={group} />
      </div>
      <div className="column gapTop">
        {type === "bookmarks" && (
          <Link className="more" to="/resources?saved=1">
            {t("Saved videos", "सहेजे वीडियो")}
            <ArrowRight />
          </Link>
        )}
        {list.length === 0 && <Empty />}
        {list.map((b) => (
          <div className="panel column" key={b.id}>
            <div className="split">
              <Link to={url(b)}>
                {b.title}
                <ArrowUpRight />
              </Link>
              <Save id={b.id} />
            </div>
            {type === "notes" ? (
              <Note b={b} />
            ) : (
              <>
                <p>{b[s.lang]}</p>
                <Code text={b.code} />
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
export function Plan() {
  const { s, t, update } = useApp(),
    [page, set] = useState(0);
  const plan = Math.max(1, s.plan),
    n = Math.max(
      1,
      Math.min(Math.floor(s.mins / 12), Math.ceil(bank.length / plan)),
    ),
    duration = Math.max(plan, Math.ceil(bank.length / n)),
    daily = Array.from(
      { length: Math.min(14, duration - page) },
      (_, j) => page + j,
    );
  return (
    <>
      <Title
        title={t("Study plan", "पढ़ाई की योजना")}
        desc={t(
          "Allow about 12 minutes per topic. Short daily sessions extend the timeline.",
          "हर विषय को करीब 12 मिनट दें। कम समय में योजना के दिन बढ़ेंगे।",
        )}
      />
      <div className="panel row">
        <select
          aria-label="Plan"
          value={s.plan}
          onChange={(e) => {
            update({ plan: +e.target.value });
            set(0);
          }}
        >
          {[30, 60, 90, 180].map((n) => (
            <option key={n} value={n}>
              {n} {t("days", "दिन")}
            </option>
          ))}
          <option value={s.custom || 120}>{t("Custom", "अपना")}</option>
        </select>
        <input
          aria-label="Custom days"
          type="number"
          min="1"
          max="365"
          value={s.plan}
          onChange={(e) => {
            const val = Math.min(365, Math.max(1, +e.target.value));
            update({ plan: val, custom: val });
            set(0);
          }}
        />
        <select
          aria-label="Daily time"
          value={s.mins}
          onChange={(e) => {
            update({ mins: +e.target.value });
            set(0);
          }}
        >
          {[30, 60, 120, 240, 360].map((n) => (
            <option key={n} value={n}>
              {n} min / {t("day", "दिन")}
            </option>
          ))}
        </select>
      </div>
      <Head title={duration + " " + t("days", "दिन")} />
      {daily.map((i) => {
        const bs = bank.slice(
            Math.floor((i * bank.length) / duration),
            Math.floor(((i + 1) * bank.length) / duration),
          ),
          g = bs[0]?.group || "javascript";
        return (
          <details key={i} open={i === page || undefined}>
            <summary>
              {t("Day", "दिन")} {i + 1} ·{" "}
              {bs[0]?.title || t("Review", "दोहराएँ")} ·{" "}
              {bs.filter((b) => s.done.includes(b.id)).length}/{bs.length}
            </summary>
            <div className="column">
              {bs.map((b) => (
                <Link to={url(b)} key={b.id}>
                  {b.title} {s.done.includes(b.id) && "✓"}
                </Link>
              ))}
              <div className="row">
                {[
                  ["/resources?group=" + g, "Video"],
                  ["/quiz/" + g, "Quiz"],
                  ["/challenges/" + ((i % 100) + 1), "Code"],
                  [
                    "/projects/" + (Math.floor((i * 30) / duration) + 1),
                    "Project",
                  ],
                  ["/cheatsheets", "Revision"],
                ].map(([to, name]) => (
                  <Link key={name} className="pill" to={to}>
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          </details>
        );
      })}
      <div className="split">
        <button
          className="secondary"
          disabled={!page}
          onClick={() => set(page - 14)}
        >
          <ArrowLeft />
        </button>
        <button
          className="secondary"
          disabled={page + 14 >= duration}
          onClick={() => set(page + 14)}
        >
          <ArrowRight />
        </button>
      </div>
    </>
  );
}
export function SettingsPage() {
  const { t, s, update, msg } = useApp();
  async function restore(e) {
    try {
      const file = e.target.files[0];
      if (!file) return;
      const obj = JSON.parse(await file.text());
      if (obj.version !== 1) throw Error();
      const a = obj.data;
      for (const key in initial) {
        if (
          !(key in a) ||
          a[key] === null ||
          typeof a[key] !== typeof initial[key] ||
          Array.isArray(a[key]) !== Array.isArray(initial[key])
        )
          throw Error();
      }
      if (
        !["en", "hi", "hing"].includes(a.lang) ||
        a.plan < 1 ||
        a.plan > 365 ||
        !Object.values(a.notes).every((x) => typeof x === "string") ||
        !Object.values(a.activity).every(
          (x) => Array.isArray(x) && typeof x[1] === "number",
        ) ||
        !a.attempts.every(
          (x) =>
            typeof x?.score === "number" &&
            typeof x?.total === "number" &&
            typeof x?.day === "string",
        ) ||
        ![a.done, a.saved, a.recent, a.rev, a.passed, a.missed].every((xs) =>
          xs.every((x) => typeof x === "string"),
        )
      )
        throw Error();
      if (
        confirm(
          t(
            "Replace this browser’s progress with the backup?",
            "इस browser की प्रगति को backup से बदलें?",
          ),
        )
      ) {
        update(a);
        msg("✓");
      }
    } catch {
      msg(t("Invalid backup", "गलत backup"));
    } finally {
      e.target.value = "";
    }
  }
  return (
    <>
      <Title title={t("Settings", "सेटिंग्स")} />
      <div className="panel column">
        <label>{t("Display name", "नाम")}</label>
        <input
          maxLength={50}
          value={s.name}
          onChange={(e) => update({ name: e.target.value })}
        />
        <button
          className="secondary"
          onClick={() => update({ light: !s.light })}
        >
          {t("Switch theme", "थीम बदलें")}
        </button>
        <label>{t("Daily activity goal", "रोज़ के काम का लक्ष्य")}</label>
        <input
          type="number"
          min={1}
          max={100}
          value={s.goal}
          onChange={(e) =>
            update({ goal: Math.min(100, Math.max(1, +e.target.value)) })
          }
        />
        <h3>{t("Local progress", "स्थानीय प्रगति")}</h3>
        <p>
          {t(
            "Export lessons, notes, scores and preferences as JSON. Editor drafts are stored separately.",
            "पाठ, नोट्स, अंक और पसंद JSON में लें। Editor का code अलग रहता है।",
          )}
        </p>
        <a
          download="stackpath-backup.json"
          className="primary"
          href={
            "data:application/json;charset=utf-8," +
            encodeURIComponent(JSON.stringify({ version: 1, data: s }))
          }
        >
          <Download />
          {t("Export progress", "प्रगति डाउनलोड करें")}
        </a>
        <label>{t("Restore backup", "बैकअप लाएँ")}</label>
        <input type="file" accept=".json" onChange={restore} />
      </div>
    </>
  );
}
