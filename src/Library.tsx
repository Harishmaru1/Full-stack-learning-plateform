import React, { useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import {
  BookOpen,
  Play,
  ExternalLink,
  Download,
  CodeXml,
  Folder,
  ArrowRight,
} from "lucide-react";
import {
  useApp,
  Title,
  names,
  Filter,
  Head,
  Save,
  Mark,
  Back,
  Code,
  NotFound,
  Empty,
  Go,
} from "./core";
import { projects, sample, download } from "./projects";
const sources = {
  internet: [
    "developer.mozilla.org/en-US/docs/Learn_web_development",
    "-Z1KoNh4wUA",
    "zN8YNNHcaZc",
    "How the internet works",
  ],
  html: [
    "developer.mozilla.org/en-US/docs/Web/HTML",
    "HcOc7P5BMi4",
    "G3e-cpL7ofc",
    "HTML & CSS",
  ],
  css: [
    "developer.mozilla.org/en-US/docs/Web/CSS",
    "ESnrn1kAD4E",
    "G3e-cpL7ofc",
    "CSS with projects",
  ],
  javascript: [
    "developer.mozilla.org/en-US/docs/Web/JavaScript",
    "hKB-YGF14SY",
    "EerdGm-ehJQ",
    "JavaScript for beginners",
  ],
  git: [
    "docs.github.com/en/get-started",
    "Ez8F0nW6S-w",
    "mAFoROnOfHs",
    "Git & GitHub",
  ],
  react: [
    "react.dev/learn",
    "GiyL4KFRNBA",
    "nTeuhbP7wdE",
    "React fundamentals",
  ],
  nodejs: [
    "nodejs.org/en/learn",
    "ChVE-JbtYbM",
    "Oe421EPjeBE",
    "Node.js & Express",
  ],
  express: [
    "expressjs.com/",
    "ChVE-JbtYbM",
    "Oe421EPjeBE",
    "Server development",
  ],
  mysql: ["dev.mysql.com/doc/", "hlGoQC332VM", "ER8oKX5myE0", "SQL with MySQL"],
  mongodb: ["www.mongodb.com/docs/", "rU9ZODw5yvU", "c2M-rlkkT5o", "MongoDB"],
  mern: [
    "www.mongodb.com/resources/languages/mern-stack",
    "4QhoYUsyHw8",
    "CvCiNeLnZ00",
    "MERN project",
  ],
  typescript: [
    "www.typescriptlang.org/docs/",
    "kvP6hDXWy88",
    "iJkaAJUzeWQ",
    "TypeScript",
  ],
  "system-design": [
    "aws.amazon.com/architecture/",
    "Edd1f0eJWy8",
    "Vnm-ycSfJx4",
    "System Design",
  ],
  dsa: [
    "developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
    "wZHtZ_VJGKI",
    "t2CEgPsws3U",
    "DSA in JavaScript",
  ],
  career: [
    "docs.github.com/en/account-and-profile",
    "Ez8F0nW6S-w",
    "mAFoROnOfHs",
    "Portfolio basics · GitHub",
  ],
};
const channels = {
  HcOc7P5BMi4: "Apna College",
  ESnrn1kAD4E: "Apna College",
  G3e_cpL7ofc: "SuperSimpleDev",
  hlGoQC332VM: "Apna College",
  Ez8F0nW6S_w: "Apna College",
  EerdGm_ehJQ: "SuperSimpleDev",
  c2M_rlkkT5o: "Bro Code",
  CvCiNeLnZ00: "Dave Gray",
  hKB_YGF14SY: "CodeWithHarry",
  Oe421EPjeBE: "freeCodeCamp.org",
  nTeuhbP7wdE: "freeCodeCamp.org",
  ER8oKX5myE0: "freeCodeCamp.org",
  t2CEgPsws3U: "freeCodeCamp.org",
};
export function Resources() {
  const [params] = useSearchParams(),
    { s, t } = useApp(),
    [g, choose] = useState(params.get("group") || ""),
    [saved, only] = useState(!!params.get("saved")),
    [playing, play] = useState("");
  const list = Object.keys(sources).filter(
    (x) =>
      (!g || g === x) &&
      (!saved ||
        sources[x].slice(1, 3).some((id) => s.saved.includes("yt-" + id))),
  );
  return (
    <>
      <Title
        title={t("Resources", "संसाधन")}
        desc={t(
          "Hindi and English video courses with documentation for each track.",
          "हर विषय के लिए हिंदी और English वीडियो और गाइड।",
        )}
      >
        <Filter group={g} setGroup={choose} />
        <button
          className={"secondary " + (saved ? "accent" : "")}
          onClick={() => only(!saved)}
        >
          {t("Saved videos", "सहेजे वीडियो")}
        </button>
      </Title>
      {!list.length && <Empty />}
      {list.map((x) => {
        const [doc, hi, en, label] = sources[x];
        return (
          <section key={x}>
            <div className="sectionHead">
              <h2>{names[x]}</h2>
              <a
                href={"https://" + doc}
                target="_blank"
                rel="noreferrer"
                className="more"
              >
                {t("Documentation", "गाइड")}
                <ExternalLink />
              </a>
            </div>
            <div className="grid2">
              {[hi, en].map((id, i) =>
                saved && !s.saved.includes("yt-" + id) ? null : (
                  <div className="panel column" key={id}>
                    {playing === id + x ? (
                      <iframe
                        title={label}
                        className="video"
                        src={"https://www.youtube-nocookie.com/embed/" + id}
                        allowFullScreen
                      />
                    ) : (
                      <button
                        className="video"
                        style={{
                          backgroundImage:
                            "linear-gradient(#0002,#0006),url(https://i.ytimg.com/vi/" +
                            id +
                            "/hqdefault.jpg)",
                        }}
                        aria-label="Play"
                        onClick={() => play(id + x)}
                      >
                        <Play fill="white" />
                      </button>
                    )}
                    <div className="split">
                      <div>
                        <small className="accent">
                          {i ? "English" : "हिंदी"} ·{" "}
                          {channels[id.replaceAll("-", "_")] || "YouTube"}
                        </small>
                        <h3>{label}</h3>
                      </div>
                      <Save id={"yt-" + id} />
                    </div>
                    <a
                      className="more"
                      href={"https://www.youtube.com/watch?v=" + id}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("Watch on YouTube", "YouTube पर देखें")}
                      <ExternalLink />
                    </a>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={
                        "https://www.youtube.com/results?search_query=" +
                        encodeURIComponent(
                          names[x] +
                            " full course playlist " +
                            (i ? "English" : "Hindi"),
                        )
                      }
                    >
                      <small>
                        {t(
                          "Find playlists on YouTube",
                          "YouTube पर playlist खोजें",
                        )}
                      </small>
                      <ExternalLink />
                    </a>
                  </div>
                ),
              )}
            </div>
          </section>
        );
      })}
      <Head title={t("Practice and reference", "अभ्यास और गाइड")} />
      <div className="row">
        {[
          "www.freecodecamp.org/learn/",
          "javascript.info",
          "github.com/public-apis/public-apis",
          "sqlbolt.com",
          "cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
          "cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
        ].map((x) => (
          <a
            className="pill"
            key={x}
            href={"https://" + x}
            rel="noreferrer"
            target="_blank"
          >
            {x.split("/")[0]} {x.includes("Storage") ? "· Passwords" : ""}
            <ExternalLink />
          </a>
        ))}
      </div>
    </>
  );
}
export function Projects() {
  const { id } = useParams(),
    { s, t, level } = useApp(),
    [lv, set] = useState(-1),
    n = +id - 1,
    item = projects[n],
    tier = Math.floor(n / 10);
  if (!id)
    return (
      <>
        <Title
          title={t("Project library", "प्रोजेक्ट लाइब्रेरी")}
          desc={t(
            "30 builds with working starter examples and milestones.",
            "30 प्रोजेक्ट के लिए चलते उदाहरण और काम के चरण।",
          )}
        >
          <select
            aria-label="Difficulty"
            value={lv}
            onChange={(e) => set(+e.target.value)}
          >
            <option value="-1">{t("All levels", "सभी स्तर")}</option>
            {[0, 1, 2].map((x) => (
              <option key={x} value={x}>
                {level(x)}
              </option>
            ))}
          </select>
        </Title>
        <div className="grid3">
          {projects.map(([name, en, hi, stack], i) =>
            lv !== -1 && Math.floor(i / 10) !== lv ? null : (
              <Link
                className={"panel column p" + (i % 3)}
                to={"/projects/" + (i + 1)}
                key={name}
              >
                <div className="split">
                  <span className="tile">
                    <Folder />
                  </span>
                  <small>
                    {level(Math.floor(i / 10))}{" "}
                    {s.done.includes("project-" + (i + 1)) ? " ✓" : ""}
                  </small>
                </div>
                <h3>{name}</h3>
                <small>{stack}</small>
                <p>{t(en, hi)}</p>
              </Link>
            ),
          )}
        </div>
      </>
    );
  if (!item) return <NotFound />;
  const [name, en, hi, stack, model, extension, more] = item;
  return (
    <>
      <Back to="/projects">{t("Project library", "प्रोजेक्ट लाइब्रेरी")}</Back>
      <Title
        title={name}
        desc={
          level(tier) +
          " · " +
          ["2–5 h", "6–14 h", "20–50 h"][tier] +
          " · " +
          stack
        }
      >
        <Mark id={"project-" + id} />
      </Title>
      <div className="column">
        <div className="panel column">
          <h3>{t("Build brief", "लक्ष्य")}</h3>
          <p>{t(en, hi)}</p>
          <Code text={model} />
          {n >= 10 && (
            <p>
              {t(
                "The ZIP also includes a local workshop. Open workshop/README.md for setup. Use fictional data only.",
                "ZIP में local project भी है। शुरू करने के लिए workshop/README.md पढ़ें। सिर्फ काल्पनिक data लें।",
              )}
            </p>
          )}
          <div className="row">
            <button className="primary" onClick={() => download(n)}>
              <Download />
              {t("Starter ZIP", "शुरुआती ZIP")}
            </button>
            <Go to={"/learn/" + ["javascript", "react", "mern"][tier]}>
              {t("Prerequisites", "पहले सीखें")}
            </Go>
          </div>
        </div>
        <h2>{t("Working prototype", "चलता उदाहरण")}</h2>
        <p>
          {t(
            "Try the core interaction below. The starter demonstrates the data flow with sample data. Extend it into the complete project using the brief.",
            "नीचे मुख्य काम आज़माएँ। शुरुआती code में नमूने का data है। इसे दिए लक्ष्य तक आगे बढ़ाएँ।",
          )}
        </p>
        <iframe
          title={name}
          sandbox="allow-scripts"
          className="preview"
          srcDoc={sample(n)}
        />
        <details>
          <summary>{t("View prototype code", "उदाहरण का code देखें")}</summary>
          <Code text={sample(n)} />
        </details>
        <h2>{t("Build steps", "बनाने के चरण")}</h2>
        {[
          t(
            "Run the downloaded index.html. Trace each input to its output and sketch your own layout.",
            "index.html चलाएँ। हर input से नतीजे तक का रास्ता देखकर अपना layout बनाएँ।",
          ),
          t(en, hi),
          t(extension, more),
          t(
            "Test empty input, repeated actions and a small screen. Verify that changes survive refresh when persistence is required.",
            "खाली input, दो बार click और छोटी screen पर जाँचें। जहाँ data बचना चाहिए वहाँ refresh पर भी जाँचें।",
          ),
          t(
            "Publish static files on Netlify. For a full stack app, deploy the server separately and connect its API URL. Keep all credentials on the server.",
            "Static files Netlify पर डालें। Full stack app का server अलग लगाकर API URL जोड़ें। Keys server पर रखें।",
          ),
        ].map((x, i) => (
          <div className="panel row" key={i}>
            <span className="num">{i + 1}</span>
            <div className="grow">{x}</div>
          </div>
        ))}
        <h3>{t("Explain in an interview", "इंटरव्यू में समझाएँ")}</h3>
        <p>
          {t(
            "Trace a user action through this data model. What happens when the operation fails, and which test proves the fix?",
            "एक action से data तक का रास्ता बताएँ। गलती पर क्या होगा और कौन सा test सुधार साबित करेगा?",
          )}
        </p>
      </div>
    </>
  );
}
