const keys = document.querySelectorAll("[data-src]");
const noteStatus = document.getElementById("noteStatus");

const keyByShortcut = new Map();

function playKey(button) {
  const src = button.dataset.src;
  const note = button.dataset.note || "";
  const shortcut = (button.dataset.key || "").toUpperCase();
  if (!src) return;

  const audio = new Audio(src);
  audio.currentTime = 0;
  audio.play().catch(() => {
    // Ignore autoplay or interruption errors on rapid keypresses
  });

  button.classList.add("is-active");
  setTimeout(() => {
    button.classList.remove("is-active");
  }, 150);

  if (noteStatus) {
    noteStatus.textContent = `Playing note ${note} (Key ${shortcut})`;
  }
}

keys.forEach((button) => {
  const shortcut = (button.dataset.key || "").toLowerCase();
  if (shortcut) {
    keyByShortcut.set(shortcut, button);
  }

  button.addEventListener("click", () => {
    playKey(button);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  const button = keyByShortcut.get(event.key.toLowerCase());
  if (button) {
    event.preventDefault();
    playKey(button);
  }
});
