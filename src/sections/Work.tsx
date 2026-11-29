import { useTranslation } from "react-i18next";
import { email, github, linkedin, owner, projects } from "../data";

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects" className="section reveal">
      <div className="project-banner">
        <h2>{t("portfolio:projects.heading")}</h2>
        <span aria-hidden="true" className="print-mark">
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
  const { t, i18n } = useTranslation();
  const heading = t("portfolio:contact");
  const accents = i18n.language === "id" ? [0, 3, 8] : [0, 7, 10];
  return (
    <footer id="contact">
      <div className="contact-panel">
        <div className="label">{t("nav.contact")}</div>
        <h2 className="cut-title" aria-label={heading}>
          <span aria-hidden="true">
            {Array.from(heading).map((letter, index) =>
              accents.includes(index) ? <i key={index}>{letter}</i> : letter,
            )}
          </span>
        </h2>
        <a className="mail" href={"mailto:" + email}>
          {email} ↗
        </a>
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
