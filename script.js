const siteSplash = document.querySelector("#site-splash");
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
if (siteSplash && !reducedMotion) {
  siteSplash.hidden = false;
  siteSplash.classList.add("is-visible");
  const dismissSplash = () => {
    const remaining = Math.max(0, 3000 - performance.now());
    window.setTimeout(() => {
      siteSplash.classList.add("is-dismissing");
      window.setTimeout(() => { siteSplash.hidden = true; }, 220);
    }, remaining);
  };
  if (document.readyState === "complete") dismissSplash();
  else window.addEventListener("load", dismissSplash, { once: true });
}

const fallback = {
  date: "2026-11-30",
  topic: "Transformers",
  title: "Why does attention divide by √dₖ?",
  summary: "Large dot-product scores can push softmax into regions with small gradients.",
  body: "When query and key components are independent with unit variance, their dot product has variance dₖ. Dividing by √dₖ brings its scale closer to one before softmax, helping avoid saturation as the key dimension grows.",
  sources: [{ title: "Attention Is All You Need · Vaswani et al.", url: "https://arxiv.org/abs/1706.03762" }]
};
const cards = [...document.querySelectorAll(".topic-card")];
const filters = [...document.querySelectorAll(".filter")];
const search = document.querySelector("#topic-search");
const status = document.querySelector("#search-status");
let activeCategory = "all";
function updateTopics() {
  const query = (search?.value || "").trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesQuery = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
    const visible = matchesCategory && matchesQuery;
    card.hidden = !visible;
    if (visible) shown += 1;
  });
  if (status) status.textContent = shown ? `Showing ${shown} topic guide${shown === 1 ? "" : "s"}.` : "No guides match that search yet.";
}
filters.forEach((button) => button.addEventListener("click", () => {
  activeCategory = button.dataset.filter;
  filters.forEach((item) => {
    const selected = item === button;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  updateTopics();
}));
search?.addEventListener("input", updateTopics);
function safeText(id, value) {
  const node = document.getElementById(id);
  if (node && typeof value === "string") node.textContent = value;
}
function formatDate(date) {
  const parsed = new Date(`${date}T12:00:00+05:30`);
  return Number.isNaN(parsed.valueOf()) ? date : new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(parsed);
}
function renderDailyNote(note) {
  safeText("daily-topic", note.topic || "Fieldnote");
  safeText("daily-note-title", note.title || fallback.title);
  safeText("daily-summary", note.summary || "");
  safeText("daily-body", note.body || "");
  const date = document.getElementById("daily-date");
  if (date && note.date) {
    date.dateTime = note.date;
    date.textContent = formatDate(note.date);
  }
  const sources = document.getElementById("daily-sources");
  if (sources) {
    sources.replaceChildren();
    (Array.isArray(note.sources) ? note.sources : []).forEach((source) => {
      if (!source || typeof source.title !== "string" || typeof source.url !== "string" || !source.url.startsWith("https://")) return;
      const link = document.createElement("a");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = source.title;
      sources.append(link);
    });
  }
}
const dailyCard = document.querySelector(".daily-card");
const dailyContent = document.querySelector("#daily-card-content");
const dailyLoading = document.querySelector("#daily-loading");
function setDailyLoading(isLoading) {
  if (dailyCard) dailyCard.setAttribute("aria-busy", String(isLoading));
  if (dailyContent) dailyContent.hidden = isLoading;
  if (dailyLoading) dailyLoading.hidden = !isLoading;
}
async function loadDailyNote() {
  setDailyLoading(true);
  try {
    const response = await fetch("/api/daily-note", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Daily note is not available");
    renderDailyNote(await response.json());
  } catch {
    renderDailyNote(fallback);
  } finally {
    setDailyLoading(false);
  }
}
loadDailyNote();
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
