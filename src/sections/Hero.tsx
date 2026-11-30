import { useTranslation } from "react-i18next";
import { company, github, linkedin } from "../data";
import { PortraitReveal } from "../portrait/PortraitReveal";

const TICKER_ITEMS = ["Fullstack", "Flutter", "Spring Boot", "PostgreSQL"] as const;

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
          <ul className="hero-facts">
            {(t("portfolio:facts", { returnObjects: true }) as string[]).map(
              (fact) => (
                <li key={fact}>
                  <span aria-hidden="true">✱</span>
                  {fact}
                </li>
              ),
            )}
          </ul>
          <a href="#projects" className="work-link">
            {t("work")} ↘
          </a>
        </div>
        <PortraitReveal />
        <aside className="job-ticket">
          <span className="ticket-asterisk" aria-hidden="true">
            ✱
          </span>
          <div className="label">{t("currently")}</div>
          <strong>{company}</strong>
          <span>IT–IDSI</span>
          <div className="ticket-stub">{t("since")}</div>
        </aside>
        <div className="hero-foot">
          <a href="#about">↓ {t("scroll")}</a>
          <div>
            <a href={github}>GitHub ↗</a>
            <a href={linkedin}>LinkedIn ↗</a>
          </div>
        </div>
      </div>
      <div className="strip-wrap">
        <div className="press-strip" aria-label={t("ticker")} role="group">
          <span className="sr-only">{TICKER_ITEMS.join(" · ")}</span>
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((half) => (
              <div className="ticker-half" key={half}>
                {Array.from({ length: 4 }, (_, repeat) =>
                  TICKER_ITEMS.map((word) => (
                    <span key={repeat + word}>{word}<b>✱</b></span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
        <span className="tape" aria-hidden="true" />
      </div>
    </section>
  );
}
