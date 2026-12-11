// Mood filter for the menu. Tapping a mood highlights the dishes that suit it.
// Runs before language.js, so the English names are read before translation.
const moodTags = {
  "Pakkoda": "quick",
  "Medu Vada": "quick",
  "Paruppu Vada": "quick",
  "Samosa": "quick",
  "Idli": "quick light",
  "Appam": "light",
  "Poori": "hungry",
  "Tomato Rice": "hungry",
  "Mini Meal": "hungry",
  "Full Lunch": "hungry",
  "Curd Rice": "light",
  "Tea": "quick light",
  "Coffee": "quick light",
  "Boost": "light",
  "Horlicks": "light",
  "Cool Drinks": "quick"
};

const menuGrid = document.querySelector(".menu-grid");
const moodButtons = [...document.querySelectorAll("[data-mood-filter]")];

// Tag each dish name, and the matching description (dd) for a dt.
for (const item of menuGrid.querySelectorAll("dt, li")) {
  const label = (item.querySelector("strong") || item).textContent.trim();
  const mood = moodTags[label];
  if (!mood) continue;
  item.dataset.mood = mood;
  if (item.tagName === "DT" && item.nextElementSibling) {
    item.nextElementSibling.dataset.mood = mood;
  }
}

function applyMood(mood) {
  for (const button of moodButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.moodFilter === mood));
  }
  const filtering = mood !== "all";
  menuGrid.classList.toggle("is-filtering", filtering);
  for (const item of menuGrid.querySelectorAll("[data-mood]")) {
    const tags = item.dataset.mood.split(" ");
    item.classList.toggle("is-match", filtering && tags.includes(mood));
  }
}

for (const button of moodButtons) {
  button.addEventListener("click", () => applyMood(button.dataset.moodFilter));
}
applyMood("all");
