const totalDisplay = document.querySelector(".total");

function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".list-products .card");

  cards.forEach((card) => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent, 10);
    total += unitPrice * quantity;
  });

  totalDisplay.textContent = `${total} $`;
}

// 1. Augmenter la quantité (+)
document.querySelectorAll(".fa-plus-circle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent, 10);
    quantity += 1;
    quantitySpan.textContent = quantity;
    updateTotal();
  });
});

// 2. Diminuer la quantité (-) sans descendre sous 0
document.querySelectorAll(".fa-minus-circle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent, 10);
    if (quantity > 0) {
      quantity -= 1;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });
});

// 3. Supprimer un article du panier
document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
  btn.addEventListener("click", () => {
    const productItem = btn.closest(".list-products > .card-body");
    if (productItem) {
      productItem.remove();
      updateTotal();
    }
  });
});

// 4. Aimer / ne plus aimer un article (icône coeur)
document.querySelectorAll(".fa-heart").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.style.color === "red") {
      btn.style.color = "black";
    } else {
      btn.style.color = "red";
    }
  });
});
