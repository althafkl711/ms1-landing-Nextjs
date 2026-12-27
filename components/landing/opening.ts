// The three films and the camera movement follow the scroll positions from preview 10.
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const ramp = (v: number, a: number, b: number) => smooth(clamp((v - a) / (b - a), 0, 1));

// Front edge of the truck at six points in the 1600 x 900 shot.
const LEFT = [333, 260, 283, 350, 423, 473];

function follow(truck: HTMLVideoElement, wide: boolean) {
  const cw = truck.clientWidth;
  const seen = cw / Math.max(cw / 1600, truck.clientHeight / 900);
  const slack = 1600 - seen;
  if (slack < 1) return;
  const p = 0.5 - 0.5 * Math.cos((truck.currentTime / (truck.duration || 15)) * 2 * Math.PI);
  const i = Math.min(4, Math.floor(p * 5));
  const front = lerp(LEFT[i], LEFT[i + 1], p * 5 - i);
  const back = 1107 + 443 * p;
  const x = !wide
    ? (front + back - seen) / 2
    : document.documentElement.dir === "rtl"
      ? front - 30
      : back + 30 - seen;
  truck.style.objectPosition = `${clamp(x / slack, 0, 1) * 100}% 60%`;
}

function fetchFilm(film: HTMLVideoElement) {
  if (film.preload === "none") {
    film.preload = "auto";
    film.load();
  }
}

export function startOpening() {
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches) return;

  const journey = document.getElementById("journey")!;
  const world = document.getElementById("world")!;
  const hero = document.getElementById("top")!;
  const acts = hero.querySelector(".acts")!;
  const films = Array.from(journey.querySelectorAll("video"));
  const [reel, truck, express] = films;
  const steps = Array.from(journey.querySelectorAll<HTMLElement>("[data-stop]"));
  const chips = journey.querySelectorAll("#stops a");
  const asked = new Set<HTMLVideoElement>();
  const controller = new AbortController();
  const { signal } = controller;

  let wide = true,
    shown = 0,
    target = 0,
    last = 0,
    visible = true,
    under = 0;
  let px = 0,
    py = 0,
    mx = 0,
    my = 0,
    frameId = 0;

  function readScroll() {
    const mid = scrollY + innerHeight / 2;
    const centres = steps.map((el, i) => {
      const r = el.getBoundingClientRect();
      return i ? r.top + scrollY + r.height / 2 : innerHeight / 2;
    });
    let u = 0;
    for (let i = 0; i < centres.length - 1; i++) {
      if (mid > centres[i]) u = i + clamp((mid - centres[i]) / (centres[i + 1] - centres[i]), 0, 1);
    }
    target = u;
    const near = Math.round(u);
    steps.forEach((el, i) =>
      el.style.setProperty("--o", clamp(1 - (Math.abs(u - i) - 0.3) / 0.16, 0, 1).toFixed(2)),
    );
    root.style.setProperty("--foot", String(clamp(u * 1.6, 0, 1)));
    chips.forEach((c, i) =>
      i + 1 === near ? c.setAttribute("aria-current", "step") : c.removeAttribute("aria-current"),
    );
  }

  function resize() {
    if (!world.clientWidth || !world.clientHeight || signal.aborted) return;
    wide = world.clientWidth > 960;
    // On phones the first shot begins just below the buttons.
    under = Math.max(
      world.clientHeight * 0.3,
      acts.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 18,
    );
    readScroll();
  }

  function show(film: HTMLVideoElement, light: number) {
    film.style.opacity = String(light);
    if (!light) {
      if (!film.paused) film.pause();
    } else if (film.paused && !document.hidden && !asked.has(film)) {
      asked.add(film);
      film.muted = true;
      film.play().then(
        () => asked.delete(film),
        () => {
          // Retry on the next touch if low power mode blocked autoplay.
          window.addEventListener("touchend", () => asked.delete(film), {
            once: true,
            passive: true,
            signal,
          });
        },
      );
    }
  }

  function frame(now: number) {
    if (!visible || signal.aborted) return;
    frameId = requestAnimationFrame(frame);
    const dt = Math.min(0.25, (now - last) / 1000 || 0);
    last = now;
    shown += (target - shown) * (1 - Math.exp(-dt * 5));
    if (Math.abs(target - shown) < 0.0004) shown = target;
    mx += (px - mx) * 0.05;
    my += (py - my) * 0.05;
    const u = shown,
      drift = `translate(${mx * -8}px,${my * -5}px) scale(`;
    show(reel, 1 - ramp(u, 1.36, 1.5));
    show(truck, ramp(u, 1.5, 1.64) * (1 - ramp(u, 2.36, 2.5)));
    show(express, ramp(u, 2.5, 2.64));
    if (u > 0.4) fetchFilm(truck);
    if (u > 1.4) fetchFilm(express);
    reel.style.transform = wide
      ? `${drift}${1.03 + u * 0.05})`
      : `translateY(${lerp(under, 64, smooth(clamp(u * 1.35, 0, 1)))}px)`;
    truck.style.transform = wide ? "" : "translateY(76px)";
    express.style.transform = wide ? `${drift}1.03)` : "translateY(64px)";
    if (u > 1.5 && u < 2.5) follow(truck, wide);
  }

  const sizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    if (visible === entry.isIntersecting) return;
    visible = entry.isIntersecting;
    if (visible) frameId = requestAnimationFrame(frame);
    else {
      cancelAnimationFrame(frameId);
      films.forEach((f) => f.pause());
    }
  });

  function stop() {
    controller.abort();
    cancelAnimationFrame(frameId);
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    films.forEach((f) => f.pause());
    root.classList.remove("is3d", "ready");
    root.style.removeProperty("--foot");
  }

  root.classList.add("is3d");
  resize();
  shown = target;
  document.fonts.ready.then(resize);
  document.fonts.addEventListener("loadingdone", resize, { signal });
  window.addEventListener("languagechanged", resize, { signal });
  window.addEventListener("scroll", readScroll, { passive: true, signal });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse") {
        px = (e.clientX / innerWidth) * 2 - 1;
        py = (e.clientY / innerHeight) * 2 - 1;
      }
    },
    { passive: true, signal },
  );
  calm.addEventListener("change", stop, { signal });
  sizeObserver.observe(world);
  visibilityObserver.observe(journey);
  reel.preload = "auto";
  root.classList.add("ready");
  frameId = requestAnimationFrame(frame);
  return stop;
}
