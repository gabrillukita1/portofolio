import { useTranslation } from "react-i18next";

function CassetteSticker() {
  return (
    <svg
      className="cassette"
      viewBox="0 0 144 90"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="3"
        y="3"
        width="138"
        height="84"
        rx="9"
        fill="#202538"
        stroke="#fff9ed"
        strokeWidth="5"
      />
      <rect x="12" y="13" width="120" height="48" rx="5" fill="#ffe23c" />
      <path d="M19 23h106m-106 5h65" stroke="#152035" strokeWidth="2" />
      <rect x="25" y="33" width="94" height="24" rx="12" fill="#10182c" />
      {[44, 100].map((x) => (
        <g key={x}>
          <circle cx={x} cy="45" r="9" fill="#faf7ef" />
          <circle
            cx={x}
            cy="45"
            r="5"
            stroke="#172034"
            strokeWidth="4"
            strokeDasharray="3 3"
          />
        </g>
      ))}
      <path d="M61 42h22v6H61z" fill="#b97b60" />
      <path d="m28 80 8-14h72l8 14z" fill="#45495b" stroke="#090d19" />
      {[14, 130].map((x) => (
        <circle key={x} cx={x} cy="76" r="2" fill="#eee6cc" />
      ))}
    </svg>
  );
}

export function Skills() {
  const { t } = useTranslation();
  const tracks = [
    ["mobile", "Flutter, Dart, GetX, Firebase"],
    ["web", "React, Vite, Java, Spring Boot, Java Struts"],
    ["data", "SQL, PostgreSQL, IBM Db2, " + t("portfolio:skills.migration")],
    ["systems", t("portfolio:skills.analysis")],
  ];
  return (
    <section id="skills" className="section spread reveal">
      <div className="cassette-column">
        <h2>{t("nav.skills")}</h2>
        <span className="cassette-label" aria-hidden="true">
          SIDE A · TRACKLIST
        </span>
        <CassetteSticker />
      </div>
      <ol className="tracklist">
        {tracks.map(([id, list], index) => (
          <li key={id}>
            <span className="track-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{t("portfolio:skills." + id)}</h3>
              <p>{list}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
