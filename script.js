// Filter / Search Function
const searchBar = document.getElementById("searchBar");
const cards = document.querySelectorAll(".faculty-card");

searchBar.addEventListener("keyup", (e) => {
  const term = e.target.value.toLowerCase();
  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const dept = card.querySelector("p").textContent.toLowerCase();
    card.style.display = (name.includes(term) || dept.includes(term)) ? "block" : "none";
  });
});

function openProfile(url) {
  window.location.href = url;
}
