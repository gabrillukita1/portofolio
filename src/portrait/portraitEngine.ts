import * as T from "three";
import { naturalPortrait, illustratedPortrait } from "./portraitAssets";

const fragmentShader = `
varying vec2 uvPoint;
uniform sampler2D naturalTex, illustratedTex, trailTex;
uniform float progress;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
}
void main(){
  vec4 a=texture2D(naturalTex,uvPoint), b=texture2D(illustratedTex,uvPoint);
  float n=.62*noise(uvPoint*20.)+.28*noise(uvPoint*68.)+.1*noise(uvPoint*240.);
  float base=smoothstep(n-.035,n+.035,mix(-.05,1.05,progress));
  float mask=texture2D(trailTex,uvPoint).r;
  float trail=smoothstep(.10,.45,mask + (n-.5)*.19);
  gl_FragColor=mix(a,b,mix(base,1.-base,trail));
}`;

export async function attachPortrait(host: HTMLElement, initial: boolean) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  const loader = new T.TextureLoader();
  let textures: T.Texture[] = [];
  try {
    textures = await Promise.all(
      [naturalPortrait, illustratedPortrait].map((url) =>
        loader.loadAsync(url),
      ),
    );
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  // Interpolate premultiplied colors so pixels unique to either silhouette fade cleanly.
  textures.forEach((texture) => {
    texture.premultiplyAlpha = true;
  });
  const mask = document.createElement("canvas");
  mask.width = 180;
  mask.height = Math.round(
    (180 * textures[0].image.height) / textures[0].image.width,
  );
  const ctx = mask.getContext("2d")!;
  const trailTex = new T.CanvasTexture(mask);
  const uniforms = {
    naturalTex: { value: textures[0] },
    illustratedTex: { value: textures[1] },
    trailTex: { value: trailTex },
    progress: { value: Number(initial) },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    premultipliedAlpha: true,
    depthTest: false,
    fragmentShader,
    vertexShader:
      "varying vec2 uvPoint; void main(){uvPoint=uv;gl_Position=vec4(position.xy,0.,1.);}",
  });
  const scene = new T.Scene(),
    camera = new T.Camera(),
    geometry = new T.PlaneGeometry(2, 2);
  scene.add(new T.Mesh(geometry, mat));
  let target = Number(initial),
    frame = 0,
    visible = true,
    last = performance.now(),
    paintTime = -Infinity;
  let prior: { x: number; y: number } | null = null;
  function wake() {
    if (!frame && visible) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }
  function draw(now: number) {
    frame = 0;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const progress = uniforms.progress;
    progress.value +=
      Math.sign(target - progress.value) *
      Math.min(Math.abs(target - progress.value), dt * 1.65);
    const age = now - paintTime;
    if (age < 1600) {
      ctx.fillStyle = "rgba(0,0,0," + (1 - Math.exp(-dt * 3.6)) + ")";
      ctx.fillRect(0, 0, mask.width, mask.height);
    } else {
      ctx.clearRect(0, 0, mask.width, mask.height);
      prior = null;
    }
    trailTex.needsUpdate = true;
    renderer.render(scene, camera);
    // The static image owns idle frames, including when the browser captures the full page.
    host.classList.toggle("painting", age < 1600 || progress.value !== target);
    if (visible && (age < 1600 || progress.value !== target))
      frame = requestAnimationFrame(draw);
  }
  function move(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    const r = host.getBoundingClientRect(),
      x = ((e.clientX - r.left) / r.width) * mask.width,
      y = ((e.clientY - r.top) / r.height) * mask.height;
    const from = prior ?? { x, y },
      steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / 4));
    for (let i = 1; i <= steps; i++) {
      const cx = from.x + ((x - from.x) * i) / steps,
        cy = from.y + ((y - from.y) * i) / steps;
      const brush = ctx.createRadialGradient(cx, cy, 1, cx, cy, 18);
      brush.addColorStop(0, "white");
      brush.addColorStop(0.53, "rgba(255,255,255,.83)");
      brush.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = brush;
      ctx.fillRect(cx - 18, cy - 18, 36, 36);
    }
    prior = { x, y };
    paintTime = performance.now();
    wake();
  }
  function leave() {
    prior = null;
  }
  function size() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    wake();
  }
  const resize = new ResizeObserver(size),
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        prior = null;
      }
    });
  size();
  renderer.render(scene, camera);
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.append(renderer.domElement);
  resize.observe(host);
  observer.observe(host);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  return {
    switchTo(value: boolean) {
      target = Number(value);
      wake();
    },
    dispose() {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.classList.remove("painting");
      renderer.domElement.remove();
      geometry.dispose();
      mat.dispose();
      trailTex.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
