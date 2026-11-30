const library = document.querySelector(".article-library");
const categories = library.querySelector(".library-categories");
const filters = [...categories.querySelectorAll("[data-filter]")];
const all = categories.querySelector('[data-filter="all"]');
const legacyFilters = new Set(["records", "migration", "family", "notes"]);
const form = library.querySelector(".library-search");
const search = form.querySelector("input");
const heading = library.querySelector("#library-results-heading");
const count = library.querySelector(".library-count");
const empty = library.querySelector(".library-empty");

function normalize(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

const articles = [...library.querySelectorAll(".article-card")].map((card) => ({
  card,
  category: card.dataset.category,
  text: normalize(card.firstElementChild.textContent).replace(/\s+/g, " "),
}));

function updateLibrary() {
  const requested = location.hash.slice(1);
  const filter = legacyFilters.has(requested) ? "general-research" : requested;
  const active = filters.find((link) => link.dataset.filter === filter) || all;
  const category = active.dataset.filter;
  const terms = normalize(search.value).trim().split(/\s+/);
  const matches = new Map([["all", 0]]);
  let visible = 0;

  for (const article of articles) {
    const matchingText = terms.every((term) => article.text.includes(term));
    if (matchingText) {
      matches.set(article.category, (matches.get(article.category) || 0) + 1);
      matches.set("all", matches.get("all") + 1);
    }
    article.card.hidden = !matchingText || (category !== "all" && category !== article.category);
    if (!article.card.hidden) visible++;
  }

  for (const link of filters) {
    link.querySelector("span").textContent = matches.get(link.dataset.filter) || 0;
    if (link === active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  heading.textContent = category === "all" ? "All articles" : active.firstChild.textContent.trim();
  count.textContent = `${visible} ${visible === 1 ? "article" : "articles"}`;
  empty.hidden = visible > 0;
}

form.addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", updateLibrary);
window.addEventListener("hashchange", updateLibrary);
updateLibrary();
categories.hidden = false;
form.hidden = false;
