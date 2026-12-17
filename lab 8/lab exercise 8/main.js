document.addEventListener("DOMContentLoaded", () => {
  // Update footer copyright year dynamically
  const yearEl = document.getElementById("ftYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Close mobile collapse menu after clicking a navigation link
  const navCollapseEl = document.getElementById("ftNavCollapse");
  document.querySelectorAll("#ftNavbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
      }
    });
  });

  // Pre-select service option in contact form when clicking "Request Quote"
  const serviceSelect = document.getElementById("serviceTopic");
  document.querySelectorAll(".service-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedService = btn.getAttribute("data-service");
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
    });
  });

  // Validate inquiry form and show confirmation alert
  const form = document.getElementById("inquiryForm");
  const alertEl = document.getElementById("contactSuccessAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (alertEl) alertEl.classList.add("d-none");
        return;
      }

      form.classList.add("was-validated");
      if (alertEl) alertEl.classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
    });
  }
});