document.addEventListener("DOMContentLoaded", () => {
  const cart = document.querySelector(".cart");
  const totalPriceElement = document.getElementById("total-price");

  function updateTotal() {
    let total = 0;
    document.querySelectorAll(".cart-item").forEach(item => {
      const price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    totalPriceElement.textContent = "$" + total.toFixed(2);
  }

  cart.querySelectorAll(".cart-item").forEach(item => {
    const plusBtn = item.querySelector(".plus-btn");
    const minusBtn = item.querySelector(".minus-btn");
    const deleteBtn = item.querySelector(".delete-btn");
    const likeBtn = item.querySelector(".like-btn");
    const quantityElem = item.querySelector(".quantity");

    // Increase quantity
    plusBtn.addEventListener("click", () => {
      let qte = parseInt(quantityElem.textContent);
      quantityElem.textContent = qte + 1;
      updateTotal();
    });

    // Decrease quantity (min 1)
    minusBtn.addEventListener("click", () => {
      let qte = parseInt(quantityElem.textContent);
      if (qte > 1) {
        quantityElem.textContent = qte - 1;
        updateTotal();
      }
    });

    // Delete item
    deleteBtn.addEventListener("click", () => {
      item.remove();
      updateTotal();
    });

    // Like button with glow
    likeBtn.addEventListener("click", () => {
      likeBtn.classList.toggle("liked");
    });
  });

  updateTotal();
});
