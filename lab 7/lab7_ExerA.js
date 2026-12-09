let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) {
    return;
  }

  // Hide all slides first
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Advance slide index and wrap around
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Show current slide (0-based index)
  slides[slideIndex - 1].style.display = "block";

  // Schedule next slide transition
  setTimeout(showSlides, 3000);
}

showSlides();

// ==========================================
// 2. Volunteer Progress Bar & Controls
// ==========================================
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

function updateProgressUI() {
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";

  if (progress >= 100) {
    progress = 100;
    bar.style.width = "100%";
    bar.textContent = "100%";
    statusMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    statusMsg.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

// ==========================================
// 3. Independent Collapsible FAQ Items
// ==========================================
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (!panel || !panel.classList.contains("content")) {
      return;
    }

    // Toggle only this clicked item's panel
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});