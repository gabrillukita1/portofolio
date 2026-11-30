import { useLayoutEffect, useRef, useState } from "react";
import { owner } from "../data";
import "../styles/splash.css";

const SPLASH_DURATION = 2200;
const CURTAIN_DURATION = 700;
const DECODE_TIMEOUT = 3000;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function shouldShow() {
  if (location.hash || matchMedia(reducedQuery).matches) return false;
  try {
    return sessionStorage.getItem("splash-seen") !== "1";
  } catch {
    return true;
  }
}

export function OpeningSplash() {
  const [visible, setVisible] = useState(shouldShow);
  const panel = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLOutputElement>(null);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.classList.add("splash-done");
      return;
    }
    root.classList.remove("splash-done");
    if (window.innerWidth > root.clientWidth)
      root.classList.add("splash-gutter");
    root.classList.add("splash-active");
    try {
      sessionStorage.setItem("splash-seen", "1");
    } catch {
      /* Storage can be disabled. */
    }

    const media = matchMedia(reducedQuery);
    const start = performance.now();
    const hold = SPLASH_DURATION - CURTAIN_DURATION;
    let frame = 0;
    let active = true;
    let decoded = false;
    const portrait = document.querySelector<HTMLImageElement>(".portrait img");
    portrait
      ?.decode()
      .catch(() => {})
      .then(() => {
        decoded = true;
      });
    const finish = () => {
      if (active) setVisible(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    function tick(now: number) {
      const elapsed = now - start;
      counter.current!.textContent = String(
        Math.min(100, Math.floor((elapsed / hold) * 100)),
      ).padStart(3, "0");
      if (
        elapsed >= hold &&
        (decoded || elapsed >= DECODE_TIMEOUT - CURTAIN_DURATION)
      ) {
        panel.current!.animate(
          [
            { transform: "translateY(0)" },
            { transform: "translateY(calc(-100% - 16px))" },
          ],
          {
            duration: CURTAIN_DURATION,
            easing: "cubic-bezier(.76,0,.24,1)",
            fill: "forwards",
          },
        ).onfinish = finish;
      } else {
        frame = requestAnimationFrame(tick);
      }
    }
    frame = requestAnimationFrame(tick);
    const deadline = window.setTimeout(finish, DECODE_TIMEOUT);
    document.addEventListener("keydown", escape);
    window.addEventListener("hashchange", finish);
    media.addEventListener("change", finish);
    return () => {
      active = false;
      clearTimeout(deadline);
      cancelAnimationFrame(frame);
      root.classList.remove("splash-active", "splash-gutter");
      root.classList.add("splash-done");
      document.removeEventListener("keydown", escape);
      window.removeEventListener("hashchange", finish);
      media.removeEventListener("change", finish);
    };
  }, [visible]);

  if (!visible) return null;
  const split = owner.indexOf(" ");
  return (
    <div
      className="opening-splash"
      ref={panel}
      aria-hidden="true"
      onClick={() => setVisible(false)}
    >
      <div className="splash-title">
        <i className="splash-star" />
        <span>{owner.slice(0, split)}</span>
        <span>{owner.slice(split + 1)}.</span>
      </div>
      <div className="splash-count">
        <output ref={counter}>000</output>
        <b>✱</b>
      </div>
    </div>
  );
}
