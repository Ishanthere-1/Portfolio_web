// Night Mode 
(() => {
  const button = document.querySelector("#theme-toggle");
  if (!button) return;
  let saved = null;
  try {saved = localStorage.getItem("theme"); } catch {}
  const apply = (dark) => {
    document.body.classList.toggle("dark", dark);
    button.textContent = dark ? "Day" : "Night";
  };
  apply(saved ? saved === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches);
    button.addEventListener("click", () => {
      const dark = !document.body.classList.contains("dark");
      apply(dark);
      try {localStorage.setItem("theme", dark ? "dark": "light"); } catch {}
    });
})();














// -------------------------
// Hero photo slideshow
// -------------------------

(() => {
  const slides = [...document.querySelectorAll(".photo-frame .slide")];
  const count = document.querySelector("#photo-count");
  const toggle = document.querySelector("#photo-toggle");
  const next = document.querySelector("#photo-next");

  if (!slides.length || !count || !toggle || !next) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let current = 0;
  let playing = !reducedMotion.matches && slides.length > 1;
  let timer;

  function showPhoto(index) {
    current = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
    });

    count.textContent =
      `${String(current + 1).padStart(2, "0")} / ` +
      String(slides.length).padStart(2, "0");
  }

  function restartTimer() {
    clearInterval(timer);
    toggle.textContent = playing ? "Pause" : "Play";

    if (playing && !document.hidden) {
      timer = setInterval(() => {
        showPhoto((current + 1) % slides.length);
      }, 5000);
    }
  }

  toggle.addEventListener("click", () => {
    playing = !playing;
    restartTimer();
  });

  next.addEventListener("click", () => {
    showPhoto((current + 1) % slides.length);
    restartTimer();
  });

  document.addEventListener("visibilitychange", restartTimer);

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) playing = false;
    restartTimer();
  });

  if (slides.length < 2) {
    toggle.hidden = true;
    next.hidden = true;
  }

  showPhoto(0);
  restartTimer();
})();


// -------------------------
// GSAP hero entrance
// -------------------------

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (window.gsap && !reduceMotion) {
  const intro = gsap.timeline({
    defaults: { ease: "power3.out" }
  });

  intro
    .from(".hero-copy .eyebrow", {
      y: 12,
      opacity: 0,
      duration: 0.5
    })
    .from(".hero-copy h1", {
      y: 35,
      opacity: 0,
      duration: 0.9
    }, "-=0.25")
    .from(".hero-description", {
      y: 16,
      opacity: 0,
      duration: 0.6
    }, "-=0.45")
    .from(".hero-button", {
      y: 12,
      opacity: 0,
      duration: 0.5
    }, "-=0.35")
    .from(".hero-photo", {
      y: 24,
      opacity: 0,
      duration: 1
    }, 0.2);
}


// -------------------------
// Journey scroll animation
// -------------------------

if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".journey-item").forEach((item) => {
    gsap.from(item, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        once: true
      }
    });
  });
}

/* Curtain Transition + smooth scroll */

let lenis;
if(window.Lenis && !reduceMotion) {
  lenis = new Lenis({ lerp: 0.08 });
  if(window.gsap && window.ScrollTrigger) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
} else {
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}}
if(window.gsap && window.ScrollTrigger && !reduceMotion) {
  const sections = gsap.utils.toArray("main > section");
  sections.slice(0,-1).forEach((section) => {
    gsap.fromTo(section, { filter: "brightness(1)"},
      {
        filter: "brightness(0.5)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "bottom bottom",
          end: "+=100%",
          pin: true,
          pinSpacing: false,
          scrub: true
        }
      });
  });
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const section = document.querySelector(link.getAttribute("href"));
      if(!section) return;
      e.preventDefault();

      const target = section.closest(".pin-spacer") || section;
      if(lenis) lenis.scrollTo(target);
      else target.scrollIntoView();
    });
  });
  document.querySelectorAll("details").forEach((d) => {
    d.addEventListener("toggle", () => ScrollTrigger.refresh());
  });
}
