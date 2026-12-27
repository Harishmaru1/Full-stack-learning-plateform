import React, { createContext, useContext, useState, useEffect } from "react";
import data from "./bank.json";
import { roman } from "./roman";
import {
  Check,
  Copy,
  Bookmark,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
export const days = (d = new Date()) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const today = () => days();
export function ago(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return days(d);
}
export const names = {
  internet: "Web Fundamentals",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  git: "Git & GitHub",
  react: "React",
  nodejs: "Node.js",
  express: "Express.js",
  mysql: "MySQL",
  mongodb: "MongoDB",
  mern: "MERN Stack",
  typescript: "TypeScript",
  "system-design": "System Design",
  dsa: "DSA",
  career: "Job Preparation",
};
export const groups = Object.keys(names);
export const paths = [
  ["html", "css", "javascript", "react"],
  ["nodejs", "express", "mern"],
  ["mysql", "mongodb"],
];
export const pathNames = ["Frontend", "Backend", "Databases"];
const first = [
  "internet-computer-basics",
  "internet-how-the-internet-works",
  "internet-domains-and-dns",
  "internet-http-and-https",
  "html-document-skeleton",
  "javascript-variables-and-operators",
  "javascript-decisions",
  "javascript-loops",
  "javascript-arrays-and-strings",
  "express-crud-endpoints",
  "mysql-sql-crud",
  "mongodb-atlas-and-collections",
  "mern-mern-architecture",
];
const priority = (x) => (first.includes(x.id) ? first.indexOf(x.id) : 100);
export const bank = groups
  .flatMap((group) =>
    data
      .filter((x) => x.group === group)
      .sort((a, b) => priority(a) - priority(b)),
  )
  .map((x, i) => ({
    ...x,
    level:
      ["system-design", "typescript", "mern"].includes(x.group) ||
      /Weak|prototype|Aggregation|dynamic programming|Generator|Middleware types|optimization|Sharding/i.test(
        x.title,
      )
        ? 2
        : ["nodejs", "react", "mongodb", "express", "mysql", "dsa"].includes(
              x.group,
            ) || Number(x.number) > 14
          ? 1
          : 0,
    index: i,
  }));
export type Topic = (typeof bank)[number];
export const get = (id: string) => bank.find((x) => x.id === id);
export const url = (b: Topic) => "/learn/" + b.group + "/" + b.id;
export const slice = (g: string) => bank.filter((b) => b.group === g);
export const types = ["Beginner", "Intermediate", "Advanced"];
export const initial = {
  lang: "en",
  light: false,
  done: [],
  saved: [],
  rev: [],
  notes: {},
  attempts: [],
  activity: {},
  last: "",
  recent: [],
  plan: 90,
  mins: 60,
  name: "",
  games: {},
  joined: today(),
  passed: [],
  missed: [],
  goal: 3,
};
export const State = createContext<any>(null);
export const useApp = () => useContext(State);
export const pct = (a: number, b: number) =>
  b ? Math.round((100 * a) / b) : 0;
export function read() {
  try {
    return {
      ...initial,
      ...JSON.parse(localStorage.getItem("stackpath") || "{}"),
    };
  } catch {
    return initial;
  }
}
export function useStore() {
  const [s, set] = useState<any>(read),
    [notice, msg] = useState("");
  const update = (patch: any) =>
    set((old) => ({
      ...old,
      ...(typeof patch === "function" ? patch(old) : patch),
    }));
  const t = (en: string, hi: string, hing?: string) =>
    s.lang === "en" ? en : s.lang === "hi" ? hi : hing || roman(hi);
  const q = (b: Topic, applied = false) =>
    applied
      ? t(
          "Which concept explains this example?",
          "इस उदाहरण में कौन सा concept है?",
        )
      : t(
          b.q || "How does " + b.title + " work?",
          b.qhi ||
            (b.title.includes(" vs ")
              ? b.title + " में क्या अंतर है?"
              : b.title + " को उदाहरण से कैसे समझाएँ?"),
          b.qhing,
        );
  const level = (i: number) =>
    [t("Beginner", "शुरुआती"), t("Intermediate", "मध्यम"), t("Advanced", "उन्नत")][
      i
    ];
  const flip = (key, id) =>
    update((old) => ({
      [key]: old[key].includes(id)
        ? old[key].filter((x) => x !== id)
        : [...old[key], id],
    }));
  const award = (id: string, xp = 10) =>
    update((old) =>
      old.activity[id]
        ? {}
        : { activity: { ...old.activity, [id]: [today(), xp] } },
    );
  const complete = (id: string) => {
    flip("done", id);
    if (!s.done.includes(id)) {
      award(id);
      msg(t("Progress saved", "प्रगति सहेजी गई"));
    }
  };
  const xp = Object.values(s.activity).reduce<number>((n, x) => n + x[1], 0);
  const dates = new Set(Object.values(s.activity).map((x) => x[0]));
  let streak = 0,
    offset = dates.has(today()) ? 0 : 1;
  while (dates.has(ago(streak + offset)) && streak < 5000) streak++;
  useEffect(() => {
    try {
      localStorage.setItem("stackpath", JSON.stringify(s));
    } catch {
      msg("Storage full. Export your progress.");
    }
    document.documentElement.classList.toggle("light", s.light);
    document.documentElement.lang =
      s.lang === "hi" ? "hi" : s.lang === "hing" ? "hi-Latn" : "en";
  }, [s]);
  useEffect(() => {
    const timer = setTimeout(() => msg(""), 2700);
    return () => clearTimeout(timer);
  }, [notice]);
  return {
    s,
    update,
    t,
    level,
    q,
    flip,
    complete,
    award,
    xp,
    streak,
    notice,
    msg,
  };
}
export function Save({ id }: { id: string }) {
  const { s, t, flip } = useApp();
  return (
    <button
      className={"icon " + (s.saved.includes(id) ? "accent" : "")}
      aria-label={t("Bookmark", "सहेजें")}
      onClick={() => flip("saved", id)}
    >
      <Bookmark fill={s.saved.includes(id) ? "currentColor" : "none"} />
    </button>
  );
}
export function Mark({ id }: { id: string }) {
  const { s, t, complete } = useApp();
  return (
    <button
      className={s.done.includes(id) ? "secondary accent" : "primary"}
      onClick={() => complete(id)}
    >
      <Check />
      {s.done.includes(id)
        ? t("Completed", "पूरा हुआ")
        : t("Mark complete", "पूरा करें")}
    </button>
  );
}
export function Prog({ a, b }: { a: number; b: number }) {
  return (
    <div className="prog" title={pct(a, b) + "%"}>
      <i style={{ width: pct(a, b) + "%" }} />
    </div>
  );
}
export function Title({ title, desc = "", children = null as any }) {
  return (
    <div className="pageTitle">
      <div>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
      </div>
      <div className="row">{children}</div>
    </div>
  );
}
export function Head({ title, to = "", more = "" }) {
  const { t } = useApp();
  return (
    <div className="sectionHead">
      <h2>{title}</h2>
      {to && (
        <Link to={to} className="more">
          {more || t("View all", "सभी देखें")}
          <ArrowRight />
        </Link>
      )}
    </div>
  );
}
export function Back({ to, children }) {
  return (
    <Link to={to} className="back">
      <ArrowLeft />
      {children}
    </Link>
  );
}
export function Code({ text }) {
  const { msg, t } = useApp();
  return (
    <div className="code">
      <pre>
        {text
          .split(
            /(\b(?:const|let|var|return|async|import|export|from|function|await|class|SELECT|WHERE|FROM)\b|"[^"]*"|→)/g,
          )
          .map((x, i) => (
            <span
              key={i}
              style={{
                color: i % 2 ? (x.startsWith('"') ? "#ffc990" : "#ba9aff") : "",
              }}
            >
              {x}
            </span>
          ))}
      </pre>
      <button
        className="icon"
        aria-label="Copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            msg(t("Copied", "कॉपी किया"));
          } catch {
            msg("Select the text and copy");
          }
        }}
      >
        <Copy />
      </button>
    </div>
  );
}
export function Filter({ group, setGroup }) {
  const { t } = useApp();
  return (
    <select
      aria-label="Technology"
      value={group}
      onChange={(e) => setGroup(e.target.value)}
    >
      <option value="">{t("All technologies", "सभी विषय")}</option>
      {groups.map((g) => (
        <option value={g} key={g}>
          {names[g]}
        </option>
      ))}
    </select>
  );
}
export function Empty() {
  const { t } = useApp();
  return (
    <div className="panel muted">
      {t(
        "Nothing here yet. Explore the lessons or try another filter.",
        "अभी यहाँ कुछ नहीं है। पाठ देखें या दूसरा filter चुनें।",
      )}
    </div>
  );
}
export function TopicList({ items }) {
  const { s, level } = useApp();
  return (
    <div className="list">
      {items.length === 0 && <Empty />}
      {items.map((b: Topic, i) => (
        <Link to={url(b)} key={b.id}>
          <span className={"num " + (s.done.includes(b.id) ? "accent" : "")}>
            {s.done.includes(b.id) ? <Check /> : String(i + 1).padStart(2, "0")}
          </span>
          <b>{b.title}</b>
          <small>{level(b.level)}</small>
          <ChevronRight />
        </Link>
      ))}
    </div>
  );
}
export function shuffle<T>(items: T[], seed = Date.now()) {
  const out = items.slice();
  let n = seed % 2147483647 || 1;
  for (let i = out.length - 1; i > 0; i--) {
    n = (n * 16807) % 2147483647;
    const j = n % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function NotFound() {
  const { t } = useApp();
  return (
    <section>
      <Title
        title="404"
        desc={t("This page could not be found.", "यह पेज नहीं मिला।")}
      />
      <Link className="primary" to="/">
        {t("Home", "होम")}
      </Link>
    </section>
  );
}
export function Go({ to, children }) {
  return (
    <Link className="primary" to={to}>
      {children}
      <ArrowRight />
    </Link>
  );
}
