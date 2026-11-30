import { useTranslation } from "react-i18next";
import { email, github, linkedin, owner, projects } from "../data";
const RANSOM_VARIANTS = [
  { font: "'Archivo Black', Arial Black, sans-serif",    bg: "#ffe23c",  color: "#10182c", r: "-3deg"  }, // A
  { font: "'Playfair Display', Georgia, serif",          bg: "#fffdf2",  color: "#10182c", r: "2deg"   }, // B
  { font: "'Special Elite', 'Courier New', monospace",   bg: "#ee438a",  color: "#10182c", r: "-2deg"  }, // C
  { font: "italic 'Playfair Display', Georgia, serif",   bg: "transparent", color: "#ffffff", r: "3deg", noBox: true }, // D 
  { font: "'Anton', 'Arial Black', sans-serif",          bg: "#fff3a0",  color: "#10182c", r: "-1.5deg" }, // E
  { font: "'Archivo Black', Arial Black, sans-serif",    bg: "#4a6de8",  color: "#ffffff", r: "2.5deg" }, // F
] as const;

function RansomTitle({ text, ariaLabel }: { text: string; ariaLabel: string }) {
  const words = text.split(/\s+/).filter(Boolean);

  let variantIdx = 0;

  return (
    <h2 className="cut-title" aria-label={ariaLabel}>
      <span className="rn-container" aria-hidden="true">
        {words.map((word, wi) => {
          if (word.toLowerCase() === "in") {
            return (
              <span key={wi} className="ransom-word-in rn-word">
                {word}
              </span>
            );
          }
          return (
            <span key={wi} className="rn-word">
              {Array.from(word).map((letter, li) => {
                const safeIdx = variantIdx % 5; // 0–4
                const realIdx = safeIdx < 3 ? safeIdx : safeIdx + 1; // 0,1,2,4,5
                const v = RANSOM_VARIANTS[realIdx];
                variantIdx++;
                return (
                  <span
                    key={li}
                    className="ransom-letter"
                    style={{
                      fontFamily: v.font.startsWith("italic")
                        ? v.font.replace("italic ", "")
                        : v.font,
                      fontStyle: v.font.startsWith("italic") ? "italic" : undefined,
                      background: v.bg,
                      color: v.color,
                      "--r": v.r,
                    } as React.CSSProperties}
                  >
                    {letter}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </h2>
  );
}

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" className="section reveal">
      <div className="project-banner">
        <h2>{t("portfolio:projects.heading")}</h2>
        <span className="roundel banner-roundel" aria-hidden="true" />
        <span aria-hidden="true" className="print-mark banner-asterisk">
          ✱
        </span>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.id} id={project.id}>
            <a
              className="project-card"
              href={project.url}
              aria-label={t("repoLabel", { name: project.name })}
            >
              <div className="artwork">
                <div className={"cover " + project.id}>
                  <h3>{project.name}</h3>
                </div>
                <img
                  className="product-screen"
                  src={`/images/${project.id}-screen.webp`}
                  alt={t(`portfolio:projects.${project.id}.alt`)}
                  width="780"
                  height="1480"
                />
              </div>
              <div className="label">
                {t(`portfolio:projects.${project.id}.type`)}
              </div>
              <p>{t(`portfolio:projects.${project.id}.body`)}</p>
              <ul className="chips">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <span className="work-link">{t("repo")} ↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useTranslation();
  const heading = t("portfolio:contact");
  return (
    <footer id="contact">
      <div className="contact-panel">
        <div className="label">{t("nav.contact")}</div>
        <RansomTitle text={heading} ariaLabel={heading} />
        <a className="mail" href={"mailto:" + email}>
          {email} ↗
        </a>
        <div className="contact-status">{t("portfolio:openForWork")}</div>
        <div className="footer-base">
          <strong>{owner}</strong>
          <div>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href={github}>GitHub ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
