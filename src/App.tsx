import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Header } from "./components/Header";
import { OpeningSplash } from "./components/OpeningSplash";
import { Hero } from "./sections/Hero";
import { About, Experience } from "./sections/Background";
import { Skills } from "./sections/Skills";
import { Projects, Contact } from "./sections/Work";

export function App() {
  const { t } = useTranslation();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          observer.unobserve(entry.target);
        }
      }
    });
    document
      .querySelectorAll(".reveal")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <OpeningSplash />
      <a className="skip" href="#about">
        {t("skip")}
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
