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

/* 3. Music player
   Each song's data-audio and data-cover values are configured in life.html.
   Empty audio paths preserve the external Spotify link. */
const record = document.getElementById("life-record");
const recordCover = document.getElementById("life-record-cover");
const audioPlayer = document.getElementById("life-audio");
const nowPlaying = document.getElementById("life-now-playing");
const trackTitle = document.getElementById("life-now-playing-title");
const playerNote = document.getElementById("life-player-note");
const tracks = Array.from(document.querySelectorAll(".life-track-link"));

let activeTrack = null;
let currentSource = "";

function setRecordPlaying(isPlaying) {
  record?.classList.toggle("is-playing", isPlaying);
}

function setRecordCover(source) {
  if (!recordCover) return;

  recordCover.hidden = !source;
  if (source) {
    recordCover.src = source;
  } else {
    recordCover.removeAttribute("src");
  }
}

recordCover?.addEventListener("error", () => setRecordCover(""));

function updateTrackSelection(track) {
  activeTrack = track;
  tracks.forEach((link) => {
    if (link === track) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
    if (link.dataset.audio) {
      const icon = link.querySelector("[aria-hidden]");
      if (icon) icon.textContent =
        link === activeTrack && !audioPlayer.paused ? "Ⅱ" : "▶";
    }
  });
}

async function playCurrentTrack() {
  try {
    await audioPlayer.play();
  } catch (error) {
    // A subsequent song selection can interrupt a pending play request.
    if (error.name === "AbortError") return;
    setRecordPlaying(false);
    playerNote.textContent = "Unable to play this audio. Try the player controls.";
    updateTrackSelection(activeTrack);
  }
}

function selectTrack({ source, cover = "", title, link = null }) {
  if (!audioPlayer || !source) return;

  if (currentSource === source && activeTrack === link) {
    if (audioPlayer.paused) {
      playCurrentTrack();
    } else {
      audioPlayer.pause();
    }
    return;
  }

  audioPlayer.pause();
  setRecordPlaying(false);
  currentSource = source;
  audioPlayer.src = source;
  setRecordCover(cover);
  nowPlaying.hidden = false;
  trackTitle.textContent = title;
  playerNote.textContent = "Use the player below to pause, seek, or adjust audio.";
  updateTrackSelection(link);
  playCurrentTrack();
}

if (audioPlayer && record) {
  tracks.forEach((link) => {
    if (!link.dataset.audio) return;
    const icon = link.querySelector("[aria-hidden]");
    if (icon) icon.textContent = "▶";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      selectTrack({
        source: link.dataset.audio,
        cover: link.dataset.cover,
        title: link.dataset.trackTitle,
        link,
      });
    });
  });

  audioPlayer.addEventListener("playing", () => {
    setRecordPlaying(true);
    updateTrackSelection(activeTrack);
  });

  ["pause", "ended", "waiting", "seeking", "error", "emptied"].forEach((name) => {
    audioPlayer.addEventListener(name, () => {
      setRecordPlaying(false);
      updateTrackSelection(activeTrack);
    });
  });

  audioPlayer.addEventListener("seeked", () => {
    if (!audioPlayer.paused && !audioPlayer.ended) setRecordPlaying(true);
  });

  audioPlayer.addEventListener("error", () => {
    playerNote.textContent = "This audio file could not be loaded.";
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
