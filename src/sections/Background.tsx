import { Trans, useTranslation } from "react-i18next";
import { company } from "../data";

export function About() {
  const { t } = useTranslation();
  return (
    <section id="about" className="section spread reveal">
      <div className="tear-top" aria-hidden="true" />
      <span className="print-mark about-asterisk" aria-hidden="true">
        ✱
      </span>

      <div>
        <h2>{t("nav.about")}</h2>
        <span className="roundel about-roundel" aria-hidden="true" />
      </div>

      <div>
        <p className="lead">
          <Trans
            ns="portfolio"
            i18nKey="about.lead"
            components={{ em: <em /> }}
          />
        </p>
        <p>{t("portfolio:about.body")}</p>
        <div className="education">
          <div className="label">{t("portfolio:about.education")}</div>
          <strong>{t("portfolio:about.degree")}</strong>
          <p>
            Universitas Pembangunan Nasional Veteran Yogyakarta
            <br />
            {t("portfolio:about.gpa")}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useTranslation();
  return (
    <section id="experience" className="section spread reveal">
      <h2>{t("nav.experience")}</h2>

      {/* Kolom kanan: artikel */}
      <div>
        <article>
          <div className="label">{t("portfolio:car.date")}</div>
          <h3>{t("portfolio:car.role")}</h3>
          <strong>{company}</strong>
          <div>IT, Individual Digital System Innovation (IDSI)</div>
          <ul>
            <li>
              <Trans
                ns="portfolio"
                i18nKey="car.home"
                components={{ mark: <mark /> }}
              />
            </li>
            <li>{t("portfolio:car.migration")}</li>
            <li>{t("portfolio:car.services")}</li>
          </ul>
        </article>
        <article>
          <div className="label">{t("portfolio:gigih.date")}</div>
          <h3>{t("portfolio:gigih.role")}</h3>
          <strong>Generasi GIGIH 2.0 by GoTo Impact</strong>
          <ul>
            <li>{t("portfolio:gigih.workflow")}</li>
            <li>{t("portfolio:gigih.react")}</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
