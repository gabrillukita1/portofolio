import { useTranslation } from "react-i18next";
import { company, github, linkedin } from "../data";
import { PortraitReveal } from "../portrait/PortraitReveal";

export function Hero() {
  const { t } = useTranslation();
  return (
    <section id="home" className="hero" aria-label={t("intro")}>
      <div className="stage">
        <div className="intro">
          <div className="role">{t("portfolio:role")}</div>
          <h1>
            <span>Gabril</span>
            <span>Cahya Lukita.</span>
          </h1>
          <p>{t("portfolio:intro")}</p>
          <a href="#projects" className="work-link">
            {t("work")} ↘
          </a>
        </div>
        <PortraitReveal />
        <aside className="job-ticket">
          <div className="label">{t("currently")}</div>
          <strong>{company}</strong>
          <span>IT–IDSI</span>
          <div className="ticket-stub">{t("since")}</div>
        </aside>
      </div>
      <div className="hero-foot">
        <a href="#about">↓ {t("scroll")}</a>
        <div>
          <a href={github}>GitHub ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
        </div>
      </div>
      <ul className="press-strip" aria-label={t("ticker")}>
        {["Fullstack", "Flutter", "Spring Boot", "PostgreSQL"].map((word) => (
          <li key={word}>
            {word} <span aria-hidden="true">✱</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
