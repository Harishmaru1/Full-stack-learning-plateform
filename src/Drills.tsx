import React, { useState } from "react";
import { get, useApp, Code, Prog, shuffle, today } from "./core";
const drills = [
  [
    "blank",
    "Fill the blank with the array method that keeps matching items.",
    "शर्त वाले items रखने का array method भरें।",
    "[1,2,3].___(n=>n>1)",
    "filter",
    "filter|[2,3]",
    "javascript-16",
  ],
  [
    "blank",
    "Complete the SQL filter.",
    "SQL की शर्त पूरी करें।",
    "SELECT * FROM students ___ score>80",
    "WHERE",
    "WHERE|score > 80",
    "backend-29",
  ],
  [
    "blank",
    "Fill in the React state hook.",
    "React में state का hook भरें।",
    "const [n,setN] = ___(0)",
    "useState",
    "useState|[value, setter]",
    "react-11",
  ],
  [
    "blank",
    "Choose the HTML attribute that connects a label to an id.",
    "Label को id से जोड़ने वाला HTML attribute लिखें।",
    '<label ___="city">City</label>',
    "for",
    'for|id="city"',
    "html-11",
  ],
  [
    "blank",
    "Complete the MongoDB comparison for at least 18.",
    "MongoDB में कम से कम 18 की शर्त लिखें।",
    "{age:{___:18}}",
    "$gte",
    "$gte|≥ 18",
    "mongodb-query-operators",
  ],
  [
    "boolean",
    "A class can be reused across elements.",
    "एक class कई elements पर लग सकती है।",
    "",
    "true",
    'class="sale"',
    "html-4",
  ],
  [
    "boolean",
    "A foreign key must always be unique.",
    "Foreign key हमेशा अलग होनी चाहिए।",
    "",
    "false",
    "Many orders → one user",
    "backend-26",
  ],
  [
    "boolean",
    "Two empty arrays are strictly equal.",
    "दो खाली arrays पूरी तरह बराबर हैं।",
    "[] === []",
    "false",
    "[] === [] → false",
    "javascript-2",
  ],
  [
    "boolean",
    "A React state setter changes the current render snapshot.",
    "React setter मौजूदा render की copy बदलता है।",
    "",
    "false",
    "setN(2) → next render",
    "react-11",
  ],
  [
    "boolean",
    "An Express middleware can finish a response itself.",
    "Express middleware खुद जवाब पूरा कर सकता है।",
    "",
    "true",
    'res.send("Hello")',
    "backend-17",
  ],
  [
    "multi",
    "Select every primitive JavaScript type.",
    "सभी primitive JS types चुनें।",
    "string|object|bigint|symbol",
    "string|bigint|symbol",
    "string · bigint · symbol",
    "javascript-1",
  ],
  [
    "multi",
    "Select the relational constraints.",
    "Relational constraints चुनें।",
    "PRIMARY KEY|ORDER BY|CHECK|UNIQUE",
    "PRIMARY KEY|CHECK|UNIQUE",
    "PRIMARY KEY · CHECK · UNIQUE",
    "backend-25",
  ],
  [
    "multi",
    "Select all HTTP methods.",
    "सभी HTTP methods चुनें।",
    "PATCH|JSON|POST|GET",
    "PATCH|POST|GET",
    "PATCH · POST · GET",
    "backend-18",
  ],
  [
    "multi",
    "Select every CSS length unit.",
    "लंबाई की सभी CSS units चुनें।",
    "px|rem|vw|s",
    "px|rem|vw",
    "px · rem · vw",
    "css-7",
  ],
  [
    "multi",
    "Which are React hooks?",
    "इनमें React hooks कौन से हैं?",
    "useEffect|useState|setState|useRef",
    "useEffect|useState|useRef",
    "useEffect · useState · useRef",
    "react-17",
  ],
];
export default function Drills({ kind, exit }) {
  const { s, t, award, update } = useApp(),
    [round] = useState(() => shuffle(drills.filter((r) => r[0] === kind))),
    [selected, select] = useState<string[]>([]),
    [index, next] = useState(0),
    [checked, mark] = useState(false),
    [score, add] = useState(0);
  if (index === round.length)
    return (
      <div className="panel column">
        <h2>
          {score} / {round.length}
        </h2>
        <button className="primary" onClick={exit}>
          {t("More quizzes", "और क्विज़")}
        </button>
      </div>
    );
  const [, en, hi, raw, correct, info, id] = round[index];
  const solution = correct.split("|"),
    won =
      solution.length === selected.length &&
      solution.every(
        (x) =>
          selected.includes(x) ||
          (id === "backend-29" && selected[0].toUpperCase() === x),
      );
  function check() {
    mark(true);
    if (won) {
      add(score + 1);
      award(kind + id, 5);
    }
  }
  function advance() {
    if (index === round.length - 1)
      update({
        attempts: [
          { score, total: round.length, g: "", day: today() },
          ...s.attempts,
        ].slice(0, 100),
      });
    next(index + 1);
    select([]);
    mark(false);
  }
  return (
    <div className="panel column">
      <div className="split">
        <small>
          {index + 1} / {round.length}
        </small>
        <button className="pill" onClick={exit}>
          {t("Exit", "बाहर")}
        </button>
      </div>
      <Prog a={index + 1} b={round.length} />
      <h2>{t(en, hi)}</h2>
      {kind !== "multi" && raw && <Code text={raw} />}
      {kind === "blank" ? (
        <input
          placeholder="___"
          value={selected[0] || ""}
          disabled={checked}
          onChange={(e) => select([e.target.value.trim()])}
        />
      ) : (
        (kind === "multi" ? raw.split("|") : ["true", "false"]).map((x) => (
          <button
            key={x}
            className={
              "option " +
              (checked
                ? solution.includes(x)
                  ? "win"
                  : selected.includes(x)
                    ? "lose"
                    : ""
                : selected.includes(x)
                  ? "chosen"
                  : "")
            }
            disabled={checked}
            onClick={() =>
              select(
                kind === "boolean"
                  ? [x]
                  : selected.includes(x)
                    ? selected.filter((y) => y !== x)
                    : [...selected, x],
              )
            }
          >
            {kind === "multi"
              ? x
              : x === "true"
                ? t("True", "सही")
                : t("False", "गलत")}
          </button>
        ))
      )}
      {checked ? (
        <>
          <b>{won ? t("Correct!", "सही!") : t("Answer", "उत्तर")}</b>
          <Code text={info.replace("|", " → ")} />
          <p>{get(id)?.[s.lang]}</p>
          <button className="primary" onClick={advance}>
            {t("Next", "अगला")}
          </button>
        </>
      ) : (
        <button className="primary" disabled={!selected.length} onClick={check}>
          {t("Check answer", "उत्तर जाँचें")}
        </button>
      )}
    </div>
  );
}
