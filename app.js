const slides = Array.from(document.querySelectorAll(".slide"));
const currentEl = document.querySelector("[data-current]");
const totalEl = document.querySelector("[data-total]");
const progressEl = document.querySelector("[data-progress]");
const nextButton = document.querySelector("[data-next]");
const prevButton = document.querySelector("[data-prev]");
const fullscreenButton = document.querySelector("[data-fullscreen]");
const restartButton = document.querySelector("[data-restart]");

let current = 0;
let touchStartX = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === current);
  });
  currentEl.textContent = String(current + 1);
  totalEl.textContent = String(slides.length);
  progressEl.style.width = `${((current + 1) / slides.length) * 100}%`;
  document.title = `${slides[current].dataset.title} - 初代マリオ1-1に学ぶ`;
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);
restartButton.addEventListener("click", () => showSlide(0));

fullscreenButton.addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen();
  } else {
    await document.exitFullscreen();
  }
});

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", "PageDown", " ", "Enter"].includes(event.key)) {
    event.preventDefault();
    nextSlide();
  }
  if (["ArrowLeft", "PageUp", "Backspace"].includes(event.key)) {
    event.preventDefault();
    prevSlide();
  }
  if (event.key === "Home") {
    event.preventDefault();
    showSlide(0);
  }
  if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1);
  }
});

document.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

document.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) < 42) return;
  if (distance < 0) nextSlide();
  if (distance > 0) prevSlide();
}, { passive: true });

showSlide(0);
