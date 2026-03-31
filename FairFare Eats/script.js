const chips = document.querySelectorAll(".chip");
const searchInput = document.getElementById("foodSearch");
const exampleQuery = document.getElementById("exampleQuery");
const searchForm = document.getElementById("searchForm");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const value = chip.dataset.value;
    searchInput.value = value;
    exampleQuery.textContent = `“${value}”`;
    searchInput.focus();
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = searchInput.value.trim();
  if (!value) return;

  exampleQuery.textContent = `“${value}”`;

  const target = document.querySelector(".hero-card");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});