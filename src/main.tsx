import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import { PortraitReveal } from "./PortraitReveal";

const github = "https://github.com/gabrillukita1",
  linkedin = "https://www.linkedin.com/in/gabrilcahyalukita/",
  email = "mailto:gabrillukita@gmail.com";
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
function CassetteSticker() {
  return (
    <svg className="cassette" viewBox="0 0 144 90" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="138" height="84" rx="9" fill="#202538" stroke="#fff9ed" strokeWidth="5" />
      <rect x="12" y="13" width="120" height="48" rx="5" fill="#ffe23c" />
      <path d="M19 23h106m-106 5h65" stroke="#152035" strokeWidth="2" />
      <rect x="25" y="33" width="94" height="24" rx="12" fill="#10182c" />
      {[44,100].map(x => <g key={x}><circle cx={x} cy="45" r="9" fill="#faf7ef" /><circle cx={x} cy="45" r="5" stroke="#172034" strokeWidth="4" strokeDasharray="3 3" /></g>)}
      <path d="M61 42h22v6H61z" fill="#b97b60" />
      <path d="m28 80 8-14h72l8 14z" fill="#45495b" stroke="#090d19" />
      {[14,130].map(x => <circle key={x} cx={x} cy="76" r="2" fill="#eee6cc" />)}
    </svg>
  );
}

const sections = ["About", "Experience", "Skills", "Projects"];

function Nav() {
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
      <nav aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Mark />
          Gabril Cahya Lukita
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="section-links"
          onClick={() => setOpen(!open)}
        >
          <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} /></svg>
        </button>
        <div
          className={open ? "nav-items open" : "nav-items"}
          id="section-links"
        >
          <div className="section-links">
            {sections.map((label) => (
              <a
                key={label}
                href={"#" + label.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="contact-pill">
            <a
              className="contact-link"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              Contact ↗
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Nav />
      <main>
        <section className="hero" id="home" aria-label="Introduction">
          <div className="stage">
            <div className="plot" aria-hidden="true" />
            <i className="corner c1" />
            <i className="corner c2" />
            <i className="corner c3" />
            <i className="corner c4" />
            <div className="intro">
              <div className="role">
                <span />
                Software Engineer
              </div>
              <h1>
                <span>Gabril</span>
                <span>
                  Cahya Lukita<span className="period">.</span>
                </span>
              </h1>
              <p>
                I build and improve web and mobile applications, from insurance systems to tools for my family’s business. My work spans Flutter interfaces, Java services, and database migrations.
              </p>
              <a className="work-link" href="#projects">
                Explore my work <span>↘</span>
              </a>
            </div>
            <PortraitReveal />
            <aside>
              <div className="info">
                <div className="label">
                  <b className="dot" />
                  Currently
                </div>
                <strong>PT AJ Central Asia Raya</strong>
                <p>· IT–IDSI</p>
              </div>
            </aside>
          </div>
          <div className="hero-foot">
            <a href="#about">
              <b>↓</b> Scroll to explore
            </a>
            <ul className="press-strip" aria-label="Technology highlights">
              {["Fullstack", "Flutter", "Spring Boot", "PostgreSQL"].map(word => <li key={word}>{word}<span aria-hidden="true">✱</span></li>)}
            </ul>
            <div>
              <a href={github}>GitHub ↗</a>
              <a href={linkedin}>LinkedIn ↗</a>
            </div>
          </div>
        </section>
        <div className="content">
          <section id="about" className="section split reveal">
            <h2>About</h2>
            <div>
              <p className="lead">
                My background in <em>Information Systems</em> helps me connect user needs with the way a system works.
              </p>
              <p>
                I map the steps people take, clarify what they need at each step, and document the decisions that guide development.
              </p>
              <div className="education">
                <div className="label">Education · 2019–2024</div>
                <strong>Information Systems</strong>
                <p>
                  Universitas Pembangunan Nasional “Veteran” Yogyakarta
                  <br />
                  GPA 3.70/4.00
                </p>
              </div>
            </div>
          </section>
          <section id="experience" className="section split reveal">
            <h2>Experience</h2>
            <div>
              <article>
                <div className="label">Mar 2025–Present · Surakarta</div>
                <h3>Software Developer (Fullstack)</h3>
                <strong>PT AJ Central Asia Raya</strong>
                <div className="division">
                  IT, Individual Digital System Innovation (IDSI)
                </div>
                <p>
                  I proposed and implemented a redesign of most of the i-Care
                  home screen using Flutter and GetX. I also worked with the
                  team to migrate Precentia Life, the core insurance
                  application, from IBM Db2 to PostgreSQL and supported the
                  i-Care database migration.
                </p>
                <p>
                  I maintain i-Care features that use Firebase, build Spring
                  Boot services and Java Struts web modules, and collaborate
                  through Gitblit.
                </p>
              </article>
              <article>
                <div className="label">Feb–Aug 2022</div>
                <h3>Frontend Engineer Intern</h3>
                <strong>Generasi GIGIH 2.0 by GoTo Impact</strong>
                <p>
                  I gathered requirements and designed user workflows for a
                  flood insurance and disaster management platform. I developed
                  web interfaces with React and deployed them to Vercel.
                </p>
              </article>
            </div>
          </section>
          <section id="skills" className="section split reveal">
            <h2>Skills</h2>
            <CassetteSticker />
            <div className="skills">
              {[
                ["Mobile", "Flutter, Dart, GetX, Firebase"],
                [
                  "Web & Backend",
                  "React, Vite, Java, Spring Boot, Java Struts",
                ],
                ["Data", "SQL, PostgreSQL, IBM Db2, database migration"],
                [
                  "Systems Analysis",
                  "Requirements gathering, process mapping, UML, functional specifications",
                ],
              ].map(([group, list]) => (
                <div key={group}>
                  <div className="label">{group}</div>
                  <p>{list}</p>
                </div>
              ))}
            </div>
          </section>
          <section id="projects" className="section reveal">
            <div className="project-banner">
              <h2>Selected projects</h2>
              <svg className="print-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path fill="currentColor" d="m44 4 10-2 2 32 24-24 8 8-26 25 34-6 2 12-33 6 28 16-6 10-30-18 9 32-12 3-9-32-13 30-12-5 17-31-33 14-4-10 33-15L3 40l4-11 32 11-16-30 11-4 14 28z"/></svg>
            </div>
            <div className="projects">
              {[
                {
                  id: "cico",
                  name: "CiCo",
                  type: "Mobile application",
                  body: "I’m working on the revitalization of a driver check-in app. I reviewed the mobile and admin codebases and documented the APIs behind check-in, payments, and dispatch.",
                  stack: "Flutter · Dart · Firebase",
                  repo: "CiCo",
                },
                {
                  id: "buku",
                  name: "Buku Usaha Ibu",
                  type: "Progressive web app",
                  body: "I built a bilingual PWA for my family’s business. It calculates onion-processing wages using historical rates, tracks restaurant orders, and shows which invoices are unpaid. Large controls and clear navigation make the app easier for older users.",
                  stack: "React · Vite · Tailwind CSS · shadcn/ui · i18next",
                  repo: "buku-usaha-ibu",
                },
              ].map((p) => (
                <article key={p.id} id={p.id}>
                  <a
                    className="project-card"
                    href={github + "/" + p.repo}
                    aria-label={p.name + " on GitHub"}
                  >
                    <div className={"cover " + p.id}>
                      <h3>{p.name}</h3>
                      <img className="product-screen" src={`/images/${p.id}-screen.webp`} alt={p.id === "cico" ? "Driver check-in screen with a swipe control" : "Wage recap with two sample transactions"} width="780" height="1480" />
                    </div>
                    <div className="label">{p.type}</div>
                    <p>{p.body}</p>
                    <small>{p.stack}</small>
                    <span className="work-link">View repository ↗</span>
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>
        <footer id="contact">
          <div className="contact-panel">
            <div className="label">Contact</div>
            <h2 className="cut-title" aria-label="Get in touch.">
              <span aria-hidden="true"><i>G</i>et in <i>t</i>ou<i>c</i>h.</span>
            </h2>
            <a className="mail" href={email}>
              gabrillukita@gmail.com ↗
            </a>
            <div className="footer-base">
              <strong>Gabril Cahya Lukita</strong>
              <div>
                <a href={linkedin}>LinkedIn ↗</a>
                <a href={github}>GitHub ↗</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
