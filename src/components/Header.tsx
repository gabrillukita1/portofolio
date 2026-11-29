import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { owner, sections } from "../data";

function Mark() {
  return (
    <svg width="33" height="34" viewBox="0 0 36 36" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 45} 18 18)`}
          d="M15 2h6l-1.2 12.4L18 18l-2-4z"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
export function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [split, setSplit] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function scroll() {
      if (scrollY >= 64) setSplit(true);
      else if (scrollY <= 16) setSplit(false);
    }
    const mobile = matchMedia("(max-width: 980px)");
    function resetMenu() {
      setOpen(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    mobile.addEventListener("change", resetMenu);
    return () => {
      window.removeEventListener("scroll", scroll);
      mobile.removeEventListener("change", resetMenu);
    };
  }, []);

  async function changeLanguage(language: string) {
    const landmarks = document.querySelectorAll<HTMLElement>(
      "main section[id], main footer[id]",
    );
    const readingLine = Math.max(120, window.innerHeight * 0.25);
    const reading = Array.from(landmarks).find(
      (section) => section.getBoundingClientRect().bottom > readingLine,
    );
    const top = reading?.getBoundingClientRect().top;
    await i18n.changeLanguage(language);
    if (reading && top !== undefined && scrollY > 16) {
      requestAnimationFrame(() =>
        window.scrollBy({
          top: reading.getBoundingClientRect().top - top,
          behavior: "instant",
        }),
      );
    }
  }

  return (
    <header
      className={split ? "masthead split-nav" : "masthead"}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav aria-label={t("navigation")}>
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Mark />
          {owner}
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={t(open ? "close" : "open")}
          aria-controls="section-links"
          onClick={() => setOpen(!open)}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
            />
          </svg>
        </button>
        <div
          className={open ? "nav-items open" : "nav-items"}
          id="section-links"
        >
          <div className="section-links">
            {sections.map((label) => (
              <a key={label} href={"#" + label} onClick={() => setOpen(false)}>
                {t("nav." + label)}
              </a>
            ))}
          </div>
          <div className="contact-pill">
            <select
              aria-label={t("language")}
              value={i18n.language}
              onChange={(event) => changeLanguage(event.target.value)}
            >
              <option lang="en" value="en">
                English
              </option>
              <option lang="id" value="id">
                Bahasa Indonesia
              </option>
            </select>
            <a
              className="contact-link"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              {t("nav.contact")} ↗
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
