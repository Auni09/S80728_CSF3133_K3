document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic copyright year in footer
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Collapse mobile navbar menu after tapping a nav link
  const navCollapseEl = document.getElementById("resortNavMenu");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Pre-select room in enquiry form when clicking "Book" on a room card
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
        roomSelect.classList.remove("is-invalid");
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 4. Bootstrap form validation + confirmation alert
  const form = document.getElementById("bookingForm");
  const successAlert = document.getElementById("enquirySuccessAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
        return;
      }

      form.classList.add("was-validated");
      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  }
});