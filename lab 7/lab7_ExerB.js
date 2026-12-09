const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email: amirul.kampusfit@example.edu | Office Hours: Mon & Wed, 4:00 PM – 6:00 PM";
});

const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressStatus = document.getElementById("progress-status");
const membershipForm = document.getElementById("membership-form");
const formFeedback = document.getElementById("form-feedback");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // 4 fields total -> 25% per filled field
  const step = 100 / trackedFields.length;
  const percentage = Math.round(filledCount * step);

  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formFeedback.textContent = "Thanks for signing up with KampusFit! We will reach out soon.";
  membershipForm.reset();
  updateFormProgress();
});