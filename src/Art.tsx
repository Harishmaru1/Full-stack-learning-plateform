import React from "react";
export function Stack() {
  return (
    <svg className="stack" viewBox="0 0 510 350" aria-hidden="true" fill="none">
      <defs>
        <pattern width="44" height="24" id="wire" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L44 24M44 0 0 24"
            stroke="#599c9f"
            strokeWidth=".65"
            opacity=".24"
          />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".44" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fall">
          <ellipse cx="260" cy="202" rx="268" ry="194" fill="url(#fade)" />
        </mask>
        <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="soft" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        {["#aa7aff", "#529eff", "#37faca"].map((c, i) => (
          <g key={c}>
            <linearGradient id={"side" + i}>
              <stop stopColor={c} />
              <stop offset=".04" stopColor={c} stopOpacity=".28" />
              <stop offset=".45" stopColor={c} stopOpacity=".7" />
              <stop offset=".5" stopColor="#e4ffff" />
              <stop offset=".54" stopColor={c} stopOpacity=".46" />
              <stop offset=".95" stopColor={c} stopOpacity=".18" />
              <stop offset="1" stopColor={c} />
            </linearGradient>
            <linearGradient id={"face" + i} x2=".65" y2="1">
              <stop stopColor={c} stopOpacity=".61" />
              <stop offset=".65" stopColor={c} stopOpacity=".12" />
              <stop offset="1" stopColor={c} stopOpacity=".37" />
            </linearGradient>
          </g>
        ))}
        <path
          id="plate"
          d="M-109 -6 -13 -58 Q0 -65 13 -58 L109 -6 Q121 0 109 7 L13 59 Q0 66 -13 59 L-109 7 Q-121 0 -109 -6Z"
        />
      </defs>
      <rect width="510" height="350" fill="url(#wire)" mask="url(#fall)" />
      {[
        [42, 125],
        [183, 45],
        [436, 178],
        [315, 307],
        [82, 257],
        [384, 55],
        [335, 30],
        [461, 113],
        [150, 300],
        [218, 77],
        [89, 73],
        [69, 210],
        [403, 290],
        [462, 235],
      ].map(([x, y], i) => (
        <g
          key={i}
          transform={"translate(" + x + " " + y + ")"}
          stroke={["#53fcd2", "#9295ff", "#56aaff"][i % 3]}
        >
          <path
            d={i % 3 ? "M-1 0H1" : "M-3 0H3M0 -3V3"}
            strokeWidth={i % 3 ? 2 : 1.4}
          />
        </g>
      ))}
      <g strokeWidth="1.3" strokeDasharray="4 4" strokeLinejoin="round">
        <path
          d="M220 168 101 104 44 136 44 171 97 200 97 241 167 279 224 248"
          stroke="#39efba"
          opacity=".65"
        />
        <path
          d="M287 164 403 100 462 133 462 166 405 197 405 248 333 287 299 268"
          stroke="#53bcfc"
          opacity=".8"
        />
        <path
          d="M153 208 123 224 123 267 225 323 267 300"
          stroke="#ac78ff"
          opacity=".8"
        />
        <path d="M340 107 375 88V52L330 27" stroke="#33ddb3" opacity=".7" />
      </g>
      {[
        [101, 104],
        [44, 171],
        [97, 241],
        [403, 100],
        [462, 166],
        [405, 248],
        [123, 267],
        [225, 323],
        [375, 52],
        [340, 287],
      ].map(([cx, cy], i) => (
        <g
          key={i}
          fill={i === 8 || i < 3 ? "#3dffd5" : i < 6 ? "#66c6ff" : "#bf93ff"}
        >
          <circle cx={cx} cy={cy} r="7" opacity=".7" filter="url(#soft)" />
          <circle cx={cx} cy={cy} r="3" stroke="white" strokeWidth=".6" />
        </g>
      ))}
      {["#a876ff", "#47a6ff", "#48ffcc"].map((c, i) => (
        <g key={i} transform={"translate(256 " + (225 - i * 59) + ")"}>
          <use
            href="#plate"
            y="18"
            fill={c}
            filter="url(#bloom)"
            opacity=".47"
          />
          <path
            d="M-115 0v15q0 5 7 9l95 52q13 7 26 0l95-52q7-4 7-9V0"
            fill="#0c1427"
            stroke={c}
            strokeWidth="2"
          />
          <path
            d="M-115 0v15q0 5 7 9l95 52q13 7 26 0l95-52q7-4 7-9V0"
            fill={"url(#side" + i + ")"}
          />
          <use href="#plate" fill="#0b1626" />
          <use href="#plate" stroke={c} strokeWidth="3" filter="url(#soft)" />
          <use
            href="#plate"
            fill={"url(#face" + i + ")"}
            stroke={c}
            strokeWidth="1.9"
          />
          <use href="#plate" transform="scale(.91)" stroke={c} opacity=".52" />
          <use
            href="#plate"
            transform="scale(.82)"
            stroke={c}
            opacity=".28"
            strokeDasharray="2 3"
          />
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              cx={-96 + n * 9}
              cy={24 + n * 4.9}
              r="2"
              fill="#ecffff"
            />
          ))}
          <path
            stroke="white"
            opacity=".9"
            strokeWidth="1.2"
            d="M-88 18 -45 42M37 46 87 19"
          />
          {i === 2 && (
            <g
              transform="matrix(1 .54 -1 .54 0 1)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                id="glyph"
                d="M-21 -16 -39 0 -21 16M21 -16 39 0 21 16M9 -26 -9 26"
                stroke={c}
                strokeWidth="12"
                filter="url(#soft)"
              />
              <path
                d="M-21 -16 -39 0 -21 16M21 -16 39 0 21 16M9 -26 -9 26"
                stroke="#edfffc"
                strokeWidth="7.5"
              />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
export function TechArt({ n }: { n: number }) {
  const color = ["#b493ff", "#65afff", "#ffbe63", "#40e5b4"][n];
  return (
    <svg
      viewBox="0 0 100 82"
      width="98"
      height="80"
      fill="none"
      style={{ color }}
      aria-hidden
    >
      <defs>
        <linearGradient id={"a" + n} x2=".85" y2="1">
          <stop stopColor={color} />
          <stop
            offset="1"
            stopColor={["#6033b5", "#2464ba", "#bd6423", "#068776"][n]}
          />
        </linearGradient>
        <linearGradient id={"s" + n}>
          <stop stopColor={color} />
          <stop offset=".2" stopColor={color} stopOpacity=".64" />
          <stop offset=".86" stopColor={color} stopOpacity=".25" />
          <stop offset="1" stopColor={color} stopOpacity=".7" />
        </linearGradient>
      </defs>
      {n === 0 ? (
        <g transform="translate(7,3) skewY(-9)">
          <rect
            x="22"
            y="21"
            width="64"
            height="54"
            rx="6"
            fill="#31215b"
            stroke="#9760ea"
          />
          <rect
            x="11"
            y="15"
            width="66"
            height="55"
            rx="6"
            fill="#56339a"
            stroke="#c8a6ff"
          />
          <rect
            x="1"
            y="10"
            width="67"
            height="54"
            rx="6"
            fill="url(#a0)"
            stroke="#d8bfff"
            strokeWidth="1.5"
          />
          <path d="M1 22h67" stroke="#d6bfff" />
          {[8, 14, 20].map((x) => (
            <circle key={x} cx={x} cy="16" r="1.65" fill="#fff" />
          ))}
          <path
            d="m25 35-9 7 9 7m19-14 9 7-9 7m-6-18-7 22"
            stroke="#fff"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : n === 1 ? (
        [40, 22, 4].map((y) => (
          <g
            key={y}
            transform={"translate(0 " + y + ")"}
            stroke="#8dcbff"
            strokeLinejoin="round"
          >
            <path d="M10 13v13l48 14 31-14V13" fill="#12336c" />
            <path d="M10 13v13l48 14 31-14V13" fill="url(#s1)" />
            <path d="M10 13 41 1l48 12-31 14Z" fill="url(#a1)" />
            <path d="M58 27v13M20 23l19 5" strokeWidth="1.6" />
            <circle cx="48" cy="31" r="2" fill="#dcffff" />
          </g>
        ))
      ) : (
        [43, 25, 7].map((y) => (
          <g key={y} transform={"translate(0 " + y + ")"} stroke={color}>
            <path d="M17 10v16a32 11 0 0 0 64 0V10" fill="#4c2f19" />
            <path d="M17 10v16a32 11 0 0 0 64 0V10" fill={"url(#s" + n + ")"} />
            <ellipse
              cx="49"
              cy="10"
              rx="32"
              ry="10"
              fill={"url(#a" + n + ")"}
              stroke="#ffe0a5"
            />
            <circle cx="65" cy="26" r="2" fill="white" />
          </g>
        ))
      )}
    </svg>
  );
}
