import { illustratedPortrait, naturalPortrait } from "./portraitAssets";

// Radius in the original brush coordinate system (180 units across the portrait).
const HOVER_RADIUS = 38;
const HOVER_DURATION = 220;
const TAP_GROW = 280;
const TAP_HOLD = 450;
const TAP_SHRINK = 160;
const REDUCED_HOLD = 1200;

type Point = { x: number; y: number };

export function attachPortraitCircles(
  host: HTMLElement,
  illustrated: () => boolean,
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.className = "portrait-circles";
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const style = getComputedStyle(host);
  const color = (name: string) => style.getPropertyValue("--" + name).trim();
  const paper = color("paper");
  const yellow = color("yellow") || "#ffe23b";
  const images = [naturalPortrait, illustratedPortrait].map((src) => {
    const image = new Image();
    image.onload = wake;
    image.src = src;
    return image;
  });
  let frame = 0,
    timer = 0;
  let width = 0,
    height = 0;
  let hover: Point | null = null;
  let from = 0,
    target = 0,
    changed = 0;
  let tap: (Point & { start: number }) | null = null;
  let press: (Point & { id: number }) | null = null;

  function wake() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function hoverScale(now: number) {
    const t = Math.min(1, (now - changed) / HOVER_DURATION);
    return target + (from - target) * (1 - t) ** 3;
  }
  function setHover(value: number) {
    if (value === target) return;
    const now = performance.now();
    from = hoverScale(now);
    changed = now;
    target = value;
    wake();
  }
  function circle(point: Point, radius: number) {
    if (!ctx || radius <= 0) return;
    const img = images[illustrated() ? 0 : 1];
    if (!img.complete || !img.naturalWidth) return;
    const dpr = Math.min(devicePixelRatio, 2);
    const edge = Math.min(1, radius / 6);

    // isi lingkaran dengan potret kedua
    ctx.save();
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = paper;
    ctx.fill();
    ctx.clip();
    ctx.drawImage(img, 0, 0, width, height);
    ctx.restore();

    // cincin kuning
    ctx.save();
    ctx.globalAlpha = edge;
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = yellow;
    ctx.shadowColor = "rgba(255, 226, 59, 0.65)";
    ctx.shadowBlur = 14 * dpr;
    ctx.stroke();
    ctx.restore();
  }
  function draw(now: number) {
    frame = 0;
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const radius = (HOVER_RADIUS * width) / 180;
    if (hover && !media.matches) circle(hover, radius * hoverScale(now));
    if (!media.matches && now - changed < HOVER_DURATION) wake();
    if (!tap) return;
    const age = now - tap.start;
    const holdEnd = TAP_GROW + TAP_HOLD;
    const end = media.matches ? REDUCED_HOLD : holdEnd + TAP_SHRINK;
    if (age >= end) {
      tap = null;
      return;
    }
    let scale = 1;
    if (!media.matches && age < TAP_GROW) {
      const t = age / TAP_GROW - 1;
      scale = 1 + 2.70158 * t ** 3 + 1.70158 * t ** 2;
    } else if (!media.matches && age > holdEnd) {
      scale = 1 - ((age - holdEnd) / TAP_SHRINK) ** 2;
    }
    circle(tap, radius * scale);
    if (media.matches || (age >= TAP_GROW && age < holdEnd)) {
      clearTimeout(timer);
      timer = window.setTimeout(wake, (media.matches ? end : holdEnd) - age);
    } else wake();
  }
  function point(e: PointerEvent) {
    const box = host.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  }
  function moved(e: PointerEvent) {
    return press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10;
  }
  function move(e: PointerEvent) {
    if (press?.id === e.pointerId && moved(e)) press = null;
    if (e.pointerType === "touch" || media.matches) return;
    hover = point(e);
    setHover(1);
    wake();
  }
  function leave() {
    setHover(0);
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    press = { x: e.clientX, y: e.clientY, id: e.pointerId };
    host.setPointerCapture(e.pointerId);
  }
  function up(e: PointerEvent) {
    if (press?.id !== e.pointerId) return;
    if (e.pointerType === "mouse") {
      press = null;
      return;
    }
    if (!moved(e)) {
      tap = { ...point(e), start: performance.now() };
      clearTimeout(timer);
      wake();
    }
    press = null;
  }
  function cancel(e: PointerEvent) {
    if (press?.id === e.pointerId) press = null;
  }
  function reset() {
    hover = tap = press = null;
    target = from = 0;
    clearTimeout(timer);
    wake();
  }
  const resize = new ResizeObserver(() => {
    width = host.clientWidth;
    height = host.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    reset();
  });
  resize.observe(host);
  const events = new AbortController();
  const options = { signal: events.signal };
  host.addEventListener("pointerenter", move, options);
  host.addEventListener("pointermove", move, options);
  host.addEventListener("pointerleave", leave, options);
  host.addEventListener("pointerdown", down, options);
  host.addEventListener("pointerup", up, options);
  host.addEventListener("lostpointercapture", cancel, options);
  host.addEventListener("pointercancel", cancel, options);
  media.addEventListener("change", reset, options);
  return {
    refresh: wake,
    dispose() {
      events.abort();
      resize.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      images.forEach((image) => {
        image.onload = null;
      });
      canvas.remove();
    },
  };
}
