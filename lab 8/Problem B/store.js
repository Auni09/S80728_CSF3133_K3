document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const clearCartBtn = document.getElementById("clearCartBtn");

  const toastInstance = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-secondary px-0">Your cart is currently empty.</li>';
      totalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    listEl.innerHTML = cart
      .map((item) => {
        total += item.price;
        return `<li class="list-group-item d-flex justify-content-between align-items-center px-0">
          <span>${item.name}</span>
          <span class="fw-semibold">RM ${item.price.toFixed(2)}</span>
        </li>`;
      })
      .join("");

    totalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name") || "Item";
      const price = parseFloat(button.getAttribute("data-price") || "0");
      cart.push({ name, price });
      renderCart();

      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = `${name} added to cart (RM ${price.toFixed(2)}).`;
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }
});