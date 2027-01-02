// Personal page only. No third-party scripts, location access, or tracking.

/* 1. Time-of-day atmosphere (visitor's local device clock) */
function getAtmosphere(hour) {
  if (hour >= 5 && hour < 9) return "morning";
  if (hour >= 9 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

const atmosphereLabels = {
  morning: "Morning atmosphere",
  day: "Daytime atmosphere",
  evening: "Evening atmosphere",
  night: "Night atmosphere",
};

const paletteLabels = {
  black: "Black theme",
  white: "White theme",
  blue: "Light blue theme",
  purple: "Purple theme",
  gold: "Gold theme",
};

const paletteChoices = document.querySelectorAll("[data-palette-choice]");
const paletteStorageKey = "childe-life-palette";

function updateAtmosphere() {
  const atmosphere = getAtmosphere(new Date().getHours());
  document.body.dataset.atmosphere = atmosphere;

  const label = document.getElementById("life-atmosphere-label");
  const palette = document.body.dataset.palette;
  if (label) label.textContent = paletteLabels[palette] || atmosphereLabels[atmosphere];
}

/* 2. Manual color selection (only this page; nothing is sent to a server) */
function setPalette(value, remember = true) {
  const palette = Object.prototype.hasOwnProperty.call(paletteLabels, value) ? value : "auto";
  document.body.dataset.palette = palette;

  paletteChoices.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.paletteChoice === palette));
  });

  if (remember) {
    try {
      localStorage.setItem(paletteStorageKey, palette);
    } catch {
      // The page still works when browser storage is blocked.
    }
  }

  updateAtmosphere();
}

let savedPalette = "auto";
try {
  savedPalette = localStorage.getItem(paletteStorageKey) || "auto";
} catch {
  // Private or restricted browsing may not allow storage.
}

setPalette(savedPalette, false);

paletteChoices.forEach((button) => {
  button.addEventListener("click", () => setPalette(button.dataset.paletteChoice));
});

window.setInterval(updateAtmosphere, 60_000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateAtmosphere();
});

/* 3. Record motion: brief visual feedback when opening a music link.
   These are external search links, not a local audio player. */
const record = document.getElementById("life-record");

if (record) {
  document.querySelectorAll(".life-track-link").forEach((link) => {
    link.addEventListener("click", () => {
      record.classList.remove("is-spinning");
      void record.offsetWidth; // Restart the animation on repeat clicks.
      record.classList.add("is-spinning");
    });
  });

  record.addEventListener("animationend", () => {
    record.classList.remove("is-spinning");
  });
}

/* 4. Easter eggs: work with touch, mouse, and keyboard */
function setupSurprise(buttonSelector, targetId) {
  const button = document.querySelector(buttonSelector);
  const surprise = document.getElementById(targetId);
  if (!button || !surprise) return;

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    surprise.hidden = isOpen;
  });
}

setupSurprise(".life-number", "eight-surprise");
setupSurprise(".life-cola-button", "cola-surprise");
