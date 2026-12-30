const entryList = document.getElementById("entry-list");
const emptyState = document.getElementById("empty-state");
const entryForm = document.getElementById("entry-form");
const titleInput = document.getElementById("title-input");
const minutesInput = document.getElementById("minutes-input");
const categorySelect = document.getElementById("category-select");
const formError = document.getElementById("form-error");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const progressPercent = document.getElementById("progress-percent");
const progressTrack = document.querySelector(".progress-track");

const entries = [
  { id: 1, title: "Pushups", minutes: 20, category: "Workout", done: true },
  { id: 2, title: "45-min JS Block", minutes: 45, category: "Habit", done: false },
  { id: 3, title: "Drink 3L Water", minutes: 5, category: "Habit", done: false },
  { id: 4, title: "Morning Walk", minutes: 30, category: "Workout", done: true }
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function updateProgress() {
  const total = entries.length;
  const doneCount = entries.filter((item) => item.done).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  progressText.textContent = `${doneCount} / ${total} Done`;
  progressFill.style.width = `${percent}%`;
  progressPercent.textContent = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(percent));
}

function renderEntries() {
  entryList.innerHTML = "";
  emptyState.hidden = entries.length > 0;

  entries.forEach((item) => {
    const doneClass = item.done ? " is-done" : "";
    const checkedAttr = item.done ? "checked" : "";

    const cardHtml = `
      <li class="entry-card${doneClass}" data-id="${item.id}">
        <div class="entry-main">
          <input type="checkbox" class="entry-check" ${checkedAttr} aria-label="Mark ${escapeHtml(item.title)} as done" />
          <div class="entry-info">
            <span class="entry-title">${escapeHtml(item.title)}</span>
            <span class="entry-meta">${escapeHtml(item.category)} &bull; ${item.minutes} min</span>
          </div>
        </div>
        <button type="button" class="entry-delete" aria-label="Delete ${escapeHtml(item.title)}">&times;</button>
      </li>
    `;

    entryList.insertAdjacentHTML("beforeend", cardHtml);
  });

  updateProgress();
}

entryForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const rawMinutes = Number(minutesInput.value);
  const minutes = rawMinutes > 0 ? Math.floor(rawMinutes) : 20;
  const category = categorySelect.value;

  if (title === "") {
    formError.textContent = "Please enter a workout or habit title.";
    formError.hidden = false;
    titleInput.focus();
    return;
  }

  formError.textContent = "";
  formError.hidden = true;

  entries.push({
    id: Date.now(),
    title,
    minutes,
    category,
    done: false
  });

  renderEntries();
  entryForm.reset();
  titleInput.focus();
});

entryList.addEventListener("change", (e) => {
  if (!e.target.classList.contains("entry-check")) return;

  const card = e.target.closest(".entry-card");
  if (!card) return;

  const id = Number(card.dataset.id);
  const targetEntry = entries.find((item) => item.id === id);
  if (!targetEntry) return;

  targetEntry.done = e.target.checked;
  renderEntries();
});

entryList.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".entry-delete");
  if (!deleteBtn) return;

  const card = deleteBtn.closest(".entry-card");
  if (!card) return;

  const id = Number(card.dataset.id);
  const index = entries.findIndex((item) => item.id === id);
  if (index === -1) return;

  entries.splice(index, 1);
  renderEntries();
});

renderEntries();