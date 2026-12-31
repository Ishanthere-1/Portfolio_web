const slides = [..document.querySelectorAll(".photo-frame.slide")];
const count = document.querySelector("#photo-count");
const toggle = document.querySelector("#photo-toggle");
const next = document.querySelector("#photo-next");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let current = 0;
let playing = !reducedMotion.matches;
let timer;

function showNextPhoto() {
    if (slides.length < 2) return;

    const previous = slides[current];
    current = (current +1) % slides.length;
    const incoming = slides[current];
    if (window.gsap && !reducedMotion.matches) {
        gsap.killTweenOf(slides);
        gsap.set(slides, { opacity: 0, scale: 1});
        gsap.set(previous, {opacity: 1});
        gsap.fromTo(
            incoming,
            {opacity: 0, scale: 1.06},
            {opacity: 1, scale: 1, duration: 1.2, ease:"power2.out" }
        );
        gsap.to(previous, {
            opacity: 0,
            duration: 1.2;
            ease: "power2.inOut"
        });
    } else {
        slides.forEach((slide, index) => {
            slide.style.opacity = index === current ? "1" : "0";
        });
    }

    count.textContent = `${String(current + 1).padStart(2,"0")} / ` + String(slides.length).padStart(2,"0"); 
}

function updatePlayback() {
    clearInterval(timer);
    toggle.textContent = playing ? "Pause" : "Play";
    if (playing && !document.hidden) {
        timer = setInterval(showNextPhoto, 5000);
    }
}

toggle.addEventListener("click", () => {
    playing = !playing;
    updatePlayback();
});

next.addEventListener("click", () => {
  showNextPhoto();
  updatePlayback();
});

document.addEventListener("visibilitychange", updatePlayback);

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) playing = false;
  updatePlayback();
});

updatePlayback();