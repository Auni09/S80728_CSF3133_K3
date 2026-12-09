let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
  slides.forEach((slide) => {
    slide.style.display = "none";
  });

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }

  setTimeout(showSlides, 3500);
}

showSlides();

window.addEventListener("load", () => {
  const progressBars = document.querySelectorAll(".progress-fill");
  progressBars.forEach((bar) => {
    const target = bar.getAttribute("data-target");
    requestAnimationFrame(() => {
      bar.style.width = `${target}%`;
    });
  });
});

const collapsibleBtns = document.querySelectorAll(".collapsible-btn");

collapsibleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const content = btn.nextElementSibling;

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = `${content.scrollHeight}px`;
    }
  });
});

// Sign-in form feedback
const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = document.getElementById("email").value;
    formMessage.textContent = `Welcome back, ${emailInput}!`;
    loginForm.reset();
  });
}