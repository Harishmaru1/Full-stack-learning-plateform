import { projects } from "./projects";
import React, { useEffect, useState, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  House,
  Map,
  BookOpen,
  MessagesSquare,
  LayoutDashboard,
  SquareTerminal,
  CodeXml,
  BrainCircuit,
  Gamepad2,
  FolderKanban,
  LibraryBig,
  Bookmark,
  NotebookPen,
  Settings,
  Search,
  Languages,
  Globe2,
  ChevronDown,
  Sun,
  Moon,
  Flame,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Waypoints,
  Layers,
  CalendarDays,
  GraduationCap,
  Trophy,
  Play,
  Timer,
  Target,
  ChevronRight,
  Route as Road,
  MonitorPlay,
  BookMarked,
  Files,
  Zap,
  Star,
} from "lucide-react";
import {
  State,
  useApp,
  useStore,
  Title,
  Prog,
  bank,
  paths,
  pathNames,
  get,
  url,
  Head,
  NotFound,
  today,
  names,
  pct,
  Go,
} from "./core";
import { Stack, TechArt } from "./Art";
import {
  Learn,
  Interview,
  Roadmap,
  Dashboard,
  Library,
  Plan,
  SettingsPage,
} from "./Study";
import { Quiz, Games } from "./Practice";
import { Resources, Projects } from "./Library";
import { Challenges } from "./Challenges";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/jetbrains-mono/400.css";
import "./style.css";
const Playground = lazy(() => import("./Playground"));
function menu(t) {
  return [
    [
      "",
      [
        ["/", House, t("Home", "होम")],
        ["/dashboard", LayoutDashboard, t("Dashboard", "डैशबोर्ड")],
        ["/roadmap", Map, t("Roadmap", "रोडमैप")],
      ],
    ],
    [
      t("Learn", "सीखें"),
      [
        ["/learn", BookOpen, t("Courses", "कोर्स")],
        ["/projects", FolderKanban, t("Projects", "प्रोजेक्ट")],
        ["/interview", MessagesSquare, t("Interview Prep", "इंटरव्यू तैयारी")],
        ["/resources", LibraryBig, t("Resources", "संसाधन")],
      ],
    ],
    [
      t("Practice", "अभ्यास"),
      [
        ["/playground", SquareTerminal, t("Playground", "प्लेग्राउंड")],
        ["/challenges", CodeXml, t("Challenges", "चुनौतियाँ")],
        ["/quiz", BrainCircuit, t("Quizzes", "क्विज़")],
        ["/games", Gamepad2, t("Games", "खेल")],
      ],
    ],
    [
      t("Personal", "निजी"),
      [
        ["/bookmarks", Bookmark, t("Bookmarks", "बुकमार्क")],
        ["/notes", NotebookPen, t("My Notes", "मेरे नोट्स")],
        ["/study-plan", CalendarDays, t("Study Plan", "पढ़ाई की योजना")],
      ],
    ],
  ] as any[];
}
function Sidebar({ open, close }) {
  const { t } = useApp();
  return (
    <>
      {open && <button className="shade" onClick={close} aria-label="Close" />}
      <aside className={open ? "open" : ""}>
        <Link to="/" className="brand">
          <img src="/stack.svg" alt="" />
          Stack<span>Path</span>
        </Link>
        <nav>
          {menu(t).map(([label, items]) => (
            <div key={label}>
              {label && <h6>{label}</h6>}
              {items.map(([to, I, name]) => (
                <NavLink key={to} to={to} onClick={close}>
                  <I />
                  {name}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sideEnd">
          <NavLink to="/settings">
            <Settings />
            {t("Settings", "सेटिंग्स")}
          </NavLink>
        </div>
      </aside>
    </>
  );
}
function SearchBar({ close }) {
  const { t, s } = useApp(),
    nav = useNavigate();
  const [v, set] = useState("");
  const hits = bank
    .filter((b) =>
      [b.title, b.q, b.qhi, b.qhing, names[b.group], b[s.lang]]
        .join(" ")
        .toLowerCase()
        .includes(v.toLowerCase()),
    )
    .slice(0, 12);
  const pages = menu(t)
    .flatMap((x) => x[1])
    .concat(
      projects.map((x, i) => ["/projects/" + (i + 1), FolderKanban, x[0]]),
    )
    .filter(([, , name]) => name.toLowerCase().includes(v.toLowerCase()))
    .slice(0, 4);
  return (
    <div className="overlay" onMouseDown={close}>
      <div
        className="dialog"
        role="dialog"
        aria-label="Search"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="row">
          <Search />
          <input
            autoFocus
            placeholder={t("Search lessons and questions…", "पाठ और प्रश्न खोजें…")}
            value={v}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (pages.length || hits.length)) {
                nav(pages[0]?.[0] || url(hits[0]));
                close();
              }
            }}
          />
          <button onClick={close} className="icon">
            <X />
          </button>
        </div>
        {pages.map(([to, I, name]) => (
          <Link onClick={close} key={to} to={to}>
            <I />
            {name}
          </Link>
        ))}
        {hits.map((b) => (
          <Link key={b.id} to={url(b)} onClick={close}>
            <BookOpen />
            {b.title}
            <small>{names[b.group]}</small>
          </Link>
        ))}
        {!pages.length && !hits.length && (
          <p>{t("No results", "कुछ नहीं मिला")}</p>
        )}
      </div>
    </div>
  );
}
function Topbar({ toggle, search }) {
  const { s, t, update, streak } = useApp();
  return (
    <header>
      <button className="icon mobile" onClick={toggle} aria-label="Menu">
        <Menu />
      </button>
      <button className="search" onClick={search}>
        <Search />
        <span>
          {t("Search topics, questions, projects…", "विषय, प्रश्न, प्रोजेक्ट खोजें…")}
        </span>
        <kbd>Ctrl K</kbd>
      </button>
      <div className="tools">
        <label className="language">
          <Globe2 />
          {s.lang === "en" ? "English" : s.lang === "hi" ? "हिंदी" : "Hinglish"}
          <ChevronDown />
          <select
            aria-label="Language"
            value={s.lang}
            onChange={(e) => update({ lang: e.target.value })}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="hing">Hinglish</option>
          </select>
        </label>
        <button
          className="icon"
          aria-label="Theme"
          onClick={() => update({ light: !s.light })}
        >
          {s.light ? <Moon /> : <Sun />}
        </button>
        <i />
        <Link
          to="/achievements"
          className="fire"
          title={t("Learning streak", "लगातार पढ़ाई")}
        >
          <Flame fill="#ff983d" stroke="#ff983d" />
          {streak}
        </Link>
        <Link to="/settings" aria-label="Profile" className="avatar">
          {(s.name || "S")[0].toUpperCase()}
        </Link>
      </div>
    </header>
  );
}
export function Paths() {
  const { t, s } = useApp();
  return (
    <div className="grid3 paths">
      {paths.map((gs, i) => {
        const list = bank.filter((b) => gs.includes(b.group)),
          n = list.filter((b) => s.done.includes(b.id)).length;
        return (
          <Link key={i} className={"panel path p" + i} to={"/learn?path=" + i}>
            <div className="split">
              <TechArt n={i} />
              <ArrowUpRight />
            </div>
            <h3>
              {pathNames[i]} {i < 2 ? t("Development", "डेवलपमेंट") : ""}
            </h3>
            <p>
              {
                [
                  "HTML, CSS, JavaScript, React",
                  "Node.js, Express.js, REST APIs",
                  "MySQL, MongoDB, Mongoose",
                ][i]
              }
            </p>
            <div className="split counts">
              <span>
                <BookOpen />
                {list.length} {t("lessons", "पाठ")}
              </span>
              <span>{pct(n, list.length)}%</span>
            </div>
            <Prog a={n} b={list.length} />
          </Link>
        );
      })}
    </div>
  );
}
function Home() {
  const { s, t } = useApp(),
    recent = get(s.last),
    next =
      recent && s.done.includes(recent.id)
        ? bank.find((x) => x.index > recent.index && !s.done.includes(x.id))
        : recent;
  return (
    <>
      <section className="hero">
        <div className="heroText">
          <div className="eyebrow">
            <span />{" "}
            {t(
              "Full stack learning path",
              "फुल स्टैक कोर्स",
              "Full stack learning path",
            )}
          </div>
          <h1>
            {t("From Zero to", "शून्य से बनें", "Zero se bano")}
            <br />
            <em>Full Stack Developer</em>
          </h1>
          <p>
            {t(
              "Master frontend, backend, and databases with interactive lessons, real projects, and interview prep.",
              "आसान पाठ, असली प्रोजेक्ट और इंटरव्यू की तैयारी से frontend, backend और databases सीखें।",
              "Interactive lessons, real projects aur interview prep ke saath frontend, backend aur databases seekho.",
            )}
          </p>
          <div className="row">
            <Go to={url(next || bank[0])}>
              {recent
                ? t("Continue learning", "आगे पढ़ें")
                : t("Start learning", "सीखना शुरू करें")}
            </Go>
            <Link className="secondary" to="/roadmap">
              <Map />
              {t("View roadmap", "रोडमैप देखें")}
            </Link>
          </div>
        </div>
        <Stack />
      </section>
      <Head
        title={t("Learning paths", "सीखने के रास्ते")}
        to="/learn"
        more={t("View all courses", "सभी कोर्स")}
      />
      <Paths />
      <Head
        title={t("Practice zone", "अभ्यास क्षेत्र")}
        to="/challenges"
        more={t("All challenges", "सभी चुनौतियाँ")}
      />
      <div className="grid3 practice">
        {(
          [
            [
              CodeXml,
              t("Coding challenges", "कोडिंग चुनौतियाँ"),
              "/challenges",
              t("Solve real problems", "सवाल हल करें"),
            ],
            [
              BrainCircuit,
              t("Quick quiz", "छोटा क्विज़"),
              "/quiz",
              t("Test your knowledge", "अपना ज्ञान जाँचें"),
            ],
            [
              Gamepad2,
              t("Coding games", "कोडिंग खेल"),
              "/games",
              t("Learn through play", "खेलते हुए सीखें"),
            ],
          ] as any[]
        ).map(([I, title, to, desc], i) => (
          <Link className={"panel row p" + i} key={to} to={to}>
            <div className="tile">
              <I />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
            <ChevronRight />
          </Link>
        ))}
      </div>
      <Head title={t("Today’s challenge", "आज की चुनौती")} />
      <div className="panel split wrap">
        <div>
          <h3>{t("Daily coding practice", "रोज़ का अभ्यास")}</h3>
          <p>JavaScript · 20 XP</p>
        </div>
        <Go
          to={"/challenges/" + ((Math.floor(Date.now() / 86400000) % 100) + 1)}
        >
          {t("Solve now", "हल करें")}
        </Go>
      </div>
      <Head title={t("Build and prepare", "बनाएँ और तैयारी करें")} />
      <div className="grid3">
        {[
          ["/projects", "MERN E-Commerce Platform"],
          ["/interview", t("Interview questions", "इंटरव्यू प्रश्न")],
          ["/resources", t("Video courses", "वीडियो कोर्स")],
        ].map(([to, title]) => (
          <Link to={to} key={to} className="panel split">
            {title}
            <ArrowUpRight />
          </Link>
        ))}
      </div>
      <Head title={t("Frequently asked questions", "आम सवाल")} />
      {[
        [
          t("Where do I begin?", "शुरू कहाँ करें?"),
          t(
            "Start with Web Fundamentals. Use the roadmap to move into HTML, CSS and JavaScript before React.",
            "Web Fundamentals से शुरू करें। React से पहले roadmap से HTML, CSS और JavaScript सीखें।",
          ),
        ],
        [
          t("Is my progress saved?", "प्रगति कहाँ रहती है?"),
          t(
            "Progress stays in this browser. Export a backup from Settings before clearing site data.",
            "प्रगति इसी browser में रहती है। Data हटाने से पहले Settings से backup लें।",
          ),
        ],
        [
          t("Is this free?", "क्या यह मुफ्त है?"),
          t(
            "All learning activities here are free and need no account.",
            "यहाँ सभी पाठ और अभ्यास मुफ्त हैं और account नहीं चाहिए।",
          ),
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <footer>
        StackPath <Link to="/about">About</Link>
        <Link to="/cheatsheets">Cheat sheets</Link>
        <Link to="/study-plan">Study plan</Link>
      </footer>
    </>
  );
}
function App() {
  const store = useStore(),
    { notice, t } = store,
    loc = useLocation(),
    [open, toggle] = useState(false),
    [search, find] = useState(false);
  useEffect(() => {
    toggle(false);
    find(false);
    window.scrollTo(0, 0);
    document.title =
      (loc.pathname.split("/")[1]?.replaceAll("-", " ") ||
        "Zero to Full Stack") + " • StackPath";
  }, [loc.pathname, loc.search]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        find(true);
      }
      if (e.key === "Escape") {
        toggle(false);
        find(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <State.Provider value={store}>
      <Sidebar open={open} close={() => toggle(false)} />
      <main>
        <Topbar toggle={() => toggle(true)} search={() => find(true)} />
        <div className="body">
          <Suspense fallback={<p>Loading…</p>}>
            <Routes key={loc.pathname + loc.search}>
              <Route path="/" element={<Home />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/learn/:group?/:slug?" element={<Learn />} />
              <Route path="/interview/:id?" element={<Interview />} />
              <Route path="/mock-interview" element={<Interview mock />} />
              <Route path="/quiz/:group?" element={<Quiz />} />
              <Route path="/games/:id?" element={<Games />} />
              <Route path="/challenges/:id?" element={<Challenges />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/projects/:id?" element={<Projects />} />
              {["dashboard", "achievements"].map((k) => (
                <Route key={k} path={"/" + k} element={<Dashboard />} />
              ))}
              {["notes", "bookmarks", "cheatsheets"].map((k) => (
                <Route key={k} path={"/" + k} element={<Library type={k} />} />
              ))}
              <Route path="/study-plan" element={<Plan />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route
                path="/about"
                element={
                  <>
                    <Title
                      title="StackPath"
                      desc={t(
                        "A free, browser-based learning space for full stack developers. Study in English, Hindi or Hinglish. Your progress stays in this browser.",
                        "Full stack सीखने के लिए मुफ्त पाठ और अभ्यास। English, Hindi या Hinglish में पढ़ें। प्रगति आपके browser में रहती है।",
                      )}
                    />
                    <Go to="/roadmap">Roadmap</Go>
                  </>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      {search && <SearchBar close={() => find(false)} />}
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </State.Provider>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
