"use strict";

const storageKey = "mtm6302-quiet-place-state-v1";
const storageNotice = document.querySelector("#storage-notice");
let lastSaved = null;
const noiseLevels = ["Silent", "Quiet", "Moderate"];
const placeTypes = ["Library", "Café", "Outdoors", "Other"];
const exampleView = new URLSearchParams(location.search).get("view") === "examples";
let state = { spots: [], activeFilter: "All" };
const form = document.querySelector("#spot-form");
const fields = form.elements;
const list = document.querySelector("#spots");
const filter = document.querySelector("#filter");
const summary = document.querySelector("#summary");
const empty = document.querySelector("#empty");
const clear = document.querySelector("#clear");
const template = document.querySelector("#spot-card");
const formMessage = document.querySelector("#form-message");
const listMessage = document.querySelector("#list-message");
const dialog = document.querySelector("#confirmation");
const confirmButton = document.querySelector("#confirm-action");
let pendingAction = null;

function createSpot(name, type, noise, note) {
  // Names may repeat, so a card keeps its own ID even after a reload or sort.
  const id = crypto.randomUUID ? crypto.randomUUID() : crypto.getRandomValues(new Uint32Array(4)).join("-");
  return { id, name, type, noise, note, favourite: false };
}

function validCollection(data) {
  if (!Array.isArray(data?.spots) || !["All", ...noiseLevels].includes(data.activeFilter)) return false;
  const ids = new Set();
  for (const spot of data.spots) {
    if (typeof spot?.id !== "string" || !spot.id.trim() || ids.has(spot.id)) return false;
    if (typeof spot.name !== "string" || !spot.name.trim() || spot.name.length > 50) return false;
    if (!placeTypes.includes(spot.type) || !noiseLevels.includes(spot.noise)) return false;
    if (typeof spot.note !== "string" || spot.note.length > 100 || typeof spot.favourite !== "boolean") return false;
    ids.add(spot.id);
  }
  return true;
}

function restoreState() {
  try {
    lastSaved = localStorage.getItem(storageKey);
  } catch {
    storageNotice.textContent = "Cannot read this browser’s storage. Enable site storage and reload to access your spots.";
    return;
  }
  if (lastSaved === null) return;
  try {
    const data = JSON.parse(lastSaved);
    if (validCollection(data)) {
      state = data;
      return;
    }
  } catch {
    // Invalid JSON and invalid fields share the same recovery path.
  }
  storageNotice.textContent = "Saved data is unreadable. Starting empty. Your next save will replace that data.";
}

// Stage each change first. The current cards and form stay intact if saving fails.
function saveState(next, erase = false) {
  if (!exampleView) {
    try {
      if (localStorage.getItem(storageKey) !== lastSaved) {
        storageNotice.textContent = "Your saved spots changed in another tab. Reload before making changes.";
        filter.value = state.activeFilter;
        return false;
      }
      const value = erase ? null : JSON.stringify(next);
      if (erase) localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, value);
      lastSaved = value;
    } catch {
      filter.value = state.activeFilter;
      storageNotice.textContent = "Changes weren’t saved. Check browser storage permissions or available space and try again.";
      return false;
    }
  }
  storageNotice.textContent = "";
  state = next;
  render();
  return true;
}

function validateForm() {
  const name = fields.name.value.trim();
  const note = fields.note.value;
  if (!name) return [fields.name, "Please enter a place name."];
  if (fields.name.value.length > 50) return [fields.name, "Use 50 characters or fewer for the place name."];
  if (!placeTypes.includes(fields.type.value)) return [fields.type, "Please choose a type and a noise level."];
  if (!noiseLevels.includes(fields.noise.value)) return [fields.noise, "Please choose a type and a noise level."];
  if (note.length > 100) return [fields.note, "Use 100 characters or fewer for the note."];
  return null;
}

function clearFeedback() {
  formMessage.textContent = "";
  formMessage.classList.remove("error");
  listMessage.textContent = "";
  for (const node of list.querySelectorAll(".card-message")) node.textContent = "";
  for (const control of form.querySelectorAll("[aria-invalid]")) control.removeAttribute("aria-invalid");
}

function visibleSpots() {
  const matches = state.spots.filter(spot => state.activeFilter === "All" || spot.noise === state.activeFilter);
  return matches.sort((a, b) => Number(b.favourite) - Number(a.favourite));
}

function renderCard(spot) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.id = spot.id;
  card.querySelector("h3").textContent = spot.name;
  card.querySelector(".type").textContent = spot.type;
  const badge = card.querySelector(".badge");
  badge.textContent = spot.noise;
  badge.dataset.noise = spot.noise;
  const note = card.querySelector(".note");
  note.textContent = spot.note;
  note.hidden = !spot.note;
  card.querySelector(".star").hidden = !spot.favourite;
  const favourite = card.querySelector('[data-action="favourite"]');
  favourite.setAttribute("aria-label", (spot.favourite ? "Favourited" : "Favourite") + " · " + spot.name);
  card.querySelector('[data-action="remove"]').setAttribute("aria-label", "Remove " + spot.name);
  favourite.textContent = spot.favourite ? "Favourited" : "Favourite";
  favourite.setAttribute("aria-pressed", String(spot.favourite));
  return card;
}

function render() {
  const matches = visibleSpots();
  list.replaceChildren(...matches.map(renderCard));
  filter.value = state.activeFilter;
  const noise = state.activeFilter === "All" ? "" : " " + state.activeFilter;
  summary.textContent = "Showing " + matches.length + noise + (matches.length === 1 ? " spot" : " spots");
  empty.hidden = matches.length > 0;
  empty.querySelector("p").textContent = state.spots.length === 0
    ? "No spots yet. Add your first quiet place above."
    : "No " + state.activeFilter + " spots yet. Try another filter or add a spot.";
  clear.disabled = state.spots.length === 0;
}

function addSpot(event) {
  event.preventDefault();
  clearFeedback();
  const error = validateForm();
  if (error) {
    const [control, message] = error;
    formMessage.classList.add("error");
    formMessage.textContent = message;
    control.setAttribute("aria-invalid", "true");
    control.focus();
    return;
  }
  const spot = createSpot(fields.name.value.trim(), fields.type.value, fields.noise.value, fields.note.value.trim());
  if (!saveState({ ...state, spots: [...state.spots, spot] })) return;
  form.reset();
  const hidden = state.activeFilter !== "All" && spot.noise !== state.activeFilter;
  formMessage.textContent = "Spot added: " + spot.name + (hidden ? ". Choose All to see it." : "");
}

function cardFor(id) {
  return Array.from(list.children).find(card => card.dataset.id === id);
}

function toggleFavourite(spot) {
  const updated = { ...spot, favourite: !spot.favourite };
  const spots = state.spots.map(item => item.id === spot.id ? updated : item);
  if (!saveState({ ...state, spots })) return;
  const card = cardFor(spot.id);
  card.querySelector('[data-action="favourite"]').focus();
  card.querySelector(".card-message").textContent = updated.favourite ? "Added to favourites" : "Removed from favourites";
}

function confirmAction(kind, spot, trigger) {
  const all = kind === "clear";
  pendingAction = { kind, id: spot?.id, trigger };
  document.querySelector("#dialog-title").textContent = all ? "Clear all spots" : "Remove a spot";
  document.querySelector("#dialog-message").textContent = all
    ? "Remove all saved spots? This cannot be undone."
    : "Remove " + spot.name + "? This cannot be undone.";
  confirmButton.textContent = all ? "Clear All Spots" : "Remove";
  dialog.returnValue = "cancel";
  dialog.showModal();
}

function handleConfirmation() {
  const action = pendingAction;
  pendingAction = null;
  if (!action) return;
  if (dialog.returnValue !== "confirm") {
    listMessage.textContent = action.kind === "clear" ? "Clear cancelled." : "Removal cancelled.";
    action.trigger.focus();
    return;
  }
  const previousIndex = visibleSpots().findIndex(spot => spot.id === action.id);
  const erase = action.kind === "clear";
  const next = erase
    ? { spots: [], activeFilter: "All" }
    : { ...state, spots: state.spots.filter(spot => spot.id !== action.id) };
  if (!saveState(next, erase)) {
    action.trigger.focus();
    return;
  }
  listMessage.textContent = action.kind === "clear" ? "All spots cleared" : "Spot removed";
  const nextCard = list.children[Math.min(previousIndex, list.children.length - 1)];
  const focusTarget = nextCard?.querySelector('[data-action="remove"]') || document.querySelector("#list-heading");
  focusTarget.focus();
}

function init() {
  if (exampleView) {
    document.querySelector("#mode-label").textContent = "Example collection · Changes reset on refresh.";
    const link = document.querySelector("#example-link");
    link.href = "index.html";
    link.textContent = "Return to your spots";
    state.spots = [
      createSpot("Library 3rd floor corner", "Library", "Silent", "Window seat, outlets nearby."),
      createSpot("Maple Café back table", "Café", "Moderate", "Gets busy at lunch."),
      createSpot("Botanical garden bench", "Outdoors", "Quiet", "Shade under the maple trees.")
    ];
    state.spots[2].favourite = true;
  } else {
    restoreState();
  }
  render();
  form.addEventListener("submit", addSpot);
  filter.addEventListener("change", () => {
    clearFeedback();
    const activeFilter = filter.value;
    if (activeFilter !== state.activeFilter && ["All", ...noiseLevels].includes(activeFilter)) {
      saveState({ ...state, activeFilter });
    }
  });
  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const spot = state.spots.find(item => item.id === button.closest(".card").dataset.id);
    if (!spot) return;
    clearFeedback();
    if (button.dataset.action === "favourite") toggleFavourite(spot);
    else confirmAction("remove", spot, button);
  });
  clear.addEventListener("click", () => {
    if (state.spots.length === 0) return;
    clearFeedback();
    confirmAction("clear", null, clear);
  });
  dialog.addEventListener("close", handleConfirmation);
}
init();
