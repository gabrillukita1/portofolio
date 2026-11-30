import { useEffect, useRef, useState } from "react";
import { naturalPortrait, illustratedPortrait } from "./portraitAssets";
import { useTranslation } from "react-i18next";
import type { attachPortrait } from "./portraitEngine";
import { attachPortraitCircles } from "./portraitCircles";
type Engine = Awaited<ReturnType<typeof attachPortrait>>;

export function PortraitReveal() {
  const { t } = useTranslation();
  const host = useRef<HTMLDivElement>(null),
    engine = useRef<Engine | null>(null),
    selected = useRef(false);
  const [illustrated, setIllustrated] = useState(false),
    [ready, setReady] = useState(false);
  const circles = useRef<ReturnType<typeof attachPortraitCircles>>(undefined);
  useEffect(() => {
    circles.current = attachPortraitCircles(host.current!, () => selected.current);
    return () => circles.current?.dispose();
  }, []);
  useEffect(() => {
    const node = host.current!,
      media = matchMedia("(prefers-reduced-motion: reduce)");
    let version = 0;
    function stop() {
      version++;
      engine.current?.dispose();
      engine.current = null;
      setReady(false);
    }
    async function initialize() {
      stop();
      const active = version;
      if (media.matches) return;
      try {
        const { attachPortrait } = await import("./portraitEngine");
        if (active !== version) return;
        const instance = await attachPortrait(node, selected.current);
        if (active !== version) {
          instance.dispose();
          return;
        }
        engine.current = instance;
        instance.switchTo(selected.current);
        setReady(true);
      } catch {
        /* The image and switch remain usable without WebGL. */
      }
    }
    initialize();
    media.addEventListener("change", initialize);
    node.addEventListener("webglcontextlost", stop, true);
    return () => {
      stop();
      media.removeEventListener("change", initialize);
      node.removeEventListener("webglcontextlost", stop, true);
    };
  }, []);
  function toggle() {
    selected.current = !selected.current;
    setIllustrated(selected.current);
    engine.current?.switchTo(selected.current);
    circles.current?.refresh();
  }
  return (
    <div className="portrait-stage">
      <div className="portrait" ref={host}>
        <img
          className={ready ? "behind" : ""}
          src={illustrated ? illustratedPortrait : naturalPortrait}
          alt={t(illustrated ? "drawing" : "natural")}
          fetchPriority="high"
        />
      </div>
      <button className="switch" aria-pressed={illustrated} onClick={toggle}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="m3 7 4-4m-4 4 4 4M3 7h12a5 5 0 0 1 5 5M21 17l-4 4m4-4-4-4m4 4H9a5 5 0 0 1-5-5" />
        </svg>
        {t("switch")}
      </button>
    </div>
  );
}
