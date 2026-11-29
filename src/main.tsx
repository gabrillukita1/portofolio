import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./i18n";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/sections.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);
