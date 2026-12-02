document.addEventListener("DOMContentLoaded", () => {
  const totalDisplay = document.querySelector(".total");

  function updateTotal() {
    let total = 0;
    const cards = document.querySelectorAll(".list-products .card");

    cards.forEach((card) => {
      const unitPriceEl = card.querySelector(".unit-price");
      const quantityEl = card.querySelector(".quantity");

      if (unitPriceEl && quantityEl) {
        const unitPrice = parseFloat(unitPriceEl.textContent);
        const quantity = parseInt(quantityEl.textContent, 10);
        if (!Number.isNaN(unitPrice) && !Number.isNaN(quantity)) {
          total += unitPrice * quantity;
        }
      }
    });

    if (totalDisplay) {
      totalDisplay.textContent = `${total} $`;
    }
  }

  document.querySelectorAll(".fa-plus-circle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.nextElementSibling;
      if (quantitySpan) {
        let quantity = parseInt(quantitySpan.textContent, 10) || 0;
        quantity += 1;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    });
  });

  document.querySelectorAll(".fa-minus-circle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.previousElementSibling;
      if (quantitySpan) {
        let quantity = parseInt(quantitySpan.textContent, 10) || 0;
        if (quantity > 0) {
          quantity -= 1;
          quantitySpan.textContent = quantity;
          updateTotal();
        }
      }
    });
  });

  document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productItem = btn.closest(".list-products > .card-body");
      if (productItem) {
        productItem.remove();
        updateTotal();
      }
    });
  });

  document.querySelectorAll(".fa-heart").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.style.color = btn.style.color === "red" ? "black" : "red";
    });
  });
});
