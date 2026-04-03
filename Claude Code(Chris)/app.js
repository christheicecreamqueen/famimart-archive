// ── Helpers ──────────────────────────────────────────────────────

function thumbHTML(flavor) {
  if (flavor.image) {
    return `<img src="img/${flavor.image}" alt="${flavor.name}" class="thumb-img" onerror="this.outerHTML='${flavor.thumbnail}'">`;
  }
  return flavor.thumbnail;
}

const MONTHS = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function getRating(flavor) {
  const match = flavor.review.match(/<p>(⭐+)<\/p>/);
  return match ? match[1].length : 0;
}

function starsHTML(n) {
  return "⭐".repeat(n) + '<span class="empty-stars">' + "☆".repeat(4 - n) + "</span>";
}

function dotColor(rating) {
  return ["#aaa", "#ef4444", "#f97316", "#eab308", "#22c55e"][rating] || "#aaa";
}

// ── Sort & group ─────────────────────────────────────────────────

const sorted = [...flavors].sort((a, b) => {
  const ay = parseInt(a.year), by = parseInt(b.year);
  if (ay !== by) return ay - by;
  return parseInt(a.month) - parseInt(b.month);
});

const byYear = sorted.reduce((acc, f) => {
  (acc[f.year] = acc[f.year] || []).push(f);
  return acc;
}, {});

// ── Best of year ─────────────────────────────────────────────────

const bestOfYear = {};
Object.keys(byYear).forEach(year => {
  const max = Math.max(...byYear[year].map(getRating));
  if (max >= 3) bestOfYear[year] = byYear[year].filter(f => getRating(f) === max).map(f => f.id);
});

// ── Header count ─────────────────────────────────────────────────

document.getElementById("metaCount").textContent = `${flavors.length} flavors`;

// ── Top Picks strip ──────────────────────────────────────────────

const strip = document.getElementById("topPicksStrip");
sorted.filter(f => getRating(f) === 4).forEach(flavor => {
  const chip = document.createElement("div");
  chip.className = "pick-chip";
  chip.dataset.id = flavor.id;
  chip.innerHTML = `
    <div class="pick-thumb">${thumbHTML(flavor)}</div>
    <div class="pick-name">${flavor.name.split(" ").slice(0, 3).join(" ")}</div>
    <div class="pick-year">${flavor.year}</div>
  `;
  chip.addEventListener("click", () => openPanel(flavor));
  strip.appendChild(chip);
});

// ── Build timeline ───────────────────────────────────────────────

const timeline = document.getElementById("timeline");

function buildTimeline(list) {
  timeline.innerHTML = "";

  const grouped = list.reduce((acc, f) => {
    (acc[f.year] = acc[f.year] || []).push(f);
    return acc;
  }, {});

  if (list.length === 0) {
    timeline.innerHTML = `<div class="no-results">No flavors found. Try a different search.</div>`;
    return;
  }

  Object.keys(grouped).sort().forEach(year => {
    const yearLabel = document.createElement("div");
    yearLabel.className = "year-label";
    yearLabel.textContent = year;
    timeline.appendChild(yearLabel);

    grouped[year].forEach(flavor => {
      const monthName = MONTHS[parseInt(flavor.month)] || "";
      const rating = getRating(flavor);
      const isBest = bestOfYear[year] && bestOfYear[year].includes(flavor.id);
      const dc = dotColor(rating);

      const item = document.createElement("div");
      item.className = "timeline-item";
      item.innerHTML = `
        <div class="connector">
          <div class="dot" style="background:${dc}; box-shadow:0 0 0 3px #fff, 0 0 0 5px ${dc}"></div>
          <div class="line"></div>
        </div>
        <div class="card" style="--accent:${dc}" data-id="${flavor.id}">
          ${isBest ? `<div class="best-badge">👑 Best of ${year}</div>` : ""}
          <div class="card-thumb">${thumbHTML(flavor)}</div>
          <div class="card-body">
            <div class="card-meta">
              <span class="tag" style="background:${flavor.color}">${flavor.tag}</span>
              <span class="month-label">${monthName}</span>
            </div>
            <h3>${flavor.name}</h3>
            <div class="card-stars">${starsHTML(rating)}</div>
          </div>
          <div class="card-arrow">›</div>
        </div>
      `;
      timeline.appendChild(item);
    });
  });
}

buildTimeline(sorted);

// ── Search + Filter ──────────────────────────────────────────────

let activeRating = 0;
let searchQuery = "";

function applyFilters() {
  let list = sorted;
  if (activeRating > 0) list = list.filter(f => getRating(f) === activeRating);
  if (searchQuery) list = list.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.tag.toLowerCase().includes(searchQuery.toLowerCase()));
  buildTimeline(list);
  const label = document.getElementById("resultsLabel");
  label.textContent = list.length < flavors.length ? `${list.length} result${list.length !== 1 ? "s" : ""}` : "";
}

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value;
  applyFilters();
});

document.getElementById("filterBtns").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeRating = parseInt(btn.dataset.rating);
  applyFilters();
});

// ── Detail panel ─────────────────────────────────────────────────

const panel = document.getElementById("detailPanel");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const detailContent = document.getElementById("detailContent");

function getSimilar(flavor) {
  return sorted
    .filter(f => f.id !== flavor.id && f.tag === flavor.tag)
    .sort((a, b) => getRating(b) - getRating(a))
    .slice(0, 3);
}

function openPanel(flavor) {
  const monthName = MONTHS[parseInt(flavor.month)] || "";
  const rating = getRating(flavor);
  const similar = getSimilar(flavor);

  const similarHTML = similar.length ? `
    <section>
      <h3>Similar Flavors</h3>
      <div class="similar-list">
        ${similar.map(s => `
          <div class="similar-chip" data-id="${s.id}">
            <div class="similar-thumb">${thumbHTML(s)}</div>
            <div class="similar-info">
              <div class="similar-name">${s.name.split(" ").slice(0, 3).join(" ")}</div>
              <div class="similar-stars">${starsHTML(getRating(s))}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>` : "";

  detailContent.innerHTML = `
    <div class="detail-hero" style="background:${flavor.color}22; border-left: 5px solid ${flavor.color}">
      <div class="detail-thumb">${flavor.image ? `<img src="img/${flavor.image}" alt="${flavor.name}" class="thumb-img-large">` : flavor.thumbnail}</div>
      <div>
        <span class="tag" style="background:${flavor.color}">${flavor.tag}</span>
        <div class="detail-date">${monthName} ${flavor.year}</div>
        <h2>${flavor.name}</h2>
        <div class="detail-stars">${starsHTML(rating)}</div>
      </div>
    </div>
    <section>
      <h3>產品介紹 Introduction</h3>
      <div class="prose">${flavor.intro}</div>
    </section>
    <section>
      <h3>我的評價 My Review</h3>
      <div class="prose review-box" style="border-left:4px solid ${flavor.color}">${flavor.review}</div>
    </section>
    ${similarHTML}
    <button class="share-btn" id="shareBtn">🔗 Copy Link to this Flavor</button>
  `;

  // Share button
  document.getElementById("shareBtn").addEventListener("click", () => {
    const url = `${location.href.split("#")[0]}#${flavor.id}`;
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById("shareBtn");
      btn.textContent = "✅ Link Copied!";
      setTimeout(() => btn.textContent = "🔗 Copy Link to this Flavor", 2000);
    });
  });

  // Similar chips
  detailContent.querySelectorAll(".similar-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const f = flavors.find(x => x.id === chip.dataset.id);
      if (f) openPanel(f);
    });
  });

  panel.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#${flavor.id}`);
}

function closePanel() {
  panel.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
}

timeline.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  const flavor = flavors.find(f => f.id === card.dataset.id);
  if (flavor) openPanel(flavor);
});

closeBtn.addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);
document.addEventListener("keydown", e => { if (e.key === "Escape") closePanel(); });

// ── Open from URL hash ───────────────────────────────────────────
if (location.hash) {
  const id = location.hash.slice(1);
  const flavor = flavors.find(f => f.id === id);
  if (flavor) setTimeout(() => openPanel(flavor), 300);
}
