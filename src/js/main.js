import "../darkmode.js";

document.querySelector("#sort-select").addEventListener("change", (e) => {
  const order = e.target.value;
  const list = document.querySelector(".product-list");
  const items = Array.from(list.querySelectorAll("li"));

  items.sort((a, b) => {
    const priceA = parseFloat(
      a.querySelector(".product-card__price").textContent.replace("$", "")
    );
    const priceB = parseFloat(
      b.querySelector(".product-card__price").textContent.replace("$", "")
    );
    return order === "asc" ? priceA - priceB : priceB - priceA;
  });

  items.forEach((item) => list.appendChild(item));
});