(() => {
  const language = () => document.documentElement.lang === "en" ? "en" : "pa";
  const localText = (value) => typeof value === "object" ? (value[language()] || value.en) : value;

  function renderWorks() {
    const grid = document.querySelector("#works-grid");
    if (!grid || !window.developmentWorks) return;
    const category = document.querySelector("#work-category-filter")?.value || "all";
    const location = document.querySelector("#work-location-filter")?.value || "all";
    const items = window.developmentWorks.filter((item) =>
      (category === "all" || item.category === category) &&
      (location === "all" || item.location === location)
    );
    grid.innerHTML = items.length ? items.map((item) => `
      <article class="work-card">
        <div class="work-card-photo"><span class="photo-placeholder-icon">＋</span></div>
        <div class="work-card-copy">
          <h3>${localText(item.title)}</h3>
          <dl>
            <dt>${language() === "pa" ? "ਸਥਾਨ" : "Location"}</dt><dd>${localText(item.village)}</dd>
            <dt>${language() === "pa" ? "ਸਥਿਤੀ" : "Status"}</dt><dd>${localText(item.status)}</dd>
            <dt>${language() === "pa" ? "ਤਾਰੀਖ਼" : "Date"}</dt><dd>${localText(item.date)}</dd>
            <dt>${language() === "pa" ? "ਸਰੋਤ" : "Source"}</dt><dd>${localText(item.source)}</dd>
          </dl>
        </div>
      </article>
    `).join("") : `<div class="empty-state">${language() === "pa" ? "ਚੁਣੇ ਹੋਏ ਫਿਲਟਰ ਨਾਲ ਕੋਈ ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਰਜ ਨਹੀਂ ਮਿਲਿਆ।" : "No verified work matched the selected filters."}</div>`;
  }

  document.querySelector("#work-category-filter")?.addEventListener("change", renderWorks);
  document.querySelector("#work-location-filter")?.addEventListener("change", renderWorks);
  renderWorks();

  const mediaContent = document.querySelector("#media-content");
  function renderMedia(type) {
    if (!mediaContent) return;
    const pa = language() === "pa";
    const labels = {
      news: pa ? "ਤਸਦੀਕਸ਼ੁਦਾ ਖਬਰਾਂ ਅਤੇ ਪ੍ਰੈਸ ਰਿਲੀਜ਼ ਅਜੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।" : "Verified news and press releases have not been provided.",
      photos: pa ? "ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਤਸਵੀਰਾਂ ਅਜੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।" : "Approved photos have not been provided.",
      videos: pa ? "ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਵੀਡੀਓ ਲਿੰਕ ਅਜੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।" : "Approved video links have not been provided."
    };
    mediaContent.innerHTML = `<span>${labels[type]}</span>`;
  }
  document.querySelectorAll("[data-media]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-media]").forEach((item) => item.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderMedia(tab.dataset.media);
    });
  });
  renderMedia("news");

  function renderEmptyEvents() {
    const pa = language() === "pa";
    const upcoming = document.querySelector("#upcoming-events");
    const past = document.querySelector("#past-events");
    if (upcoming) upcoming.textContent = pa ? "ਤਸਦੀਕਸ਼ੁਦਾ ਆਗਾਮੀ ਸਮਾਗਮ ਅਜੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।" : "Verified upcoming events have not been provided.";
    if (past) past.textContent = pa ? "ਤਸਦੀਕਸ਼ੁਦਾ ਪਿਛਲੇ ਸਮਾਗਮ ਅਜੇ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।" : "Verified past events have not been provided.";
  }
  renderEmptyEvents();

  document.querySelector("#language-toggle")?.addEventListener("click", () => {
    window.setTimeout(() => {
      renderWorks();
      renderMedia(document.querySelector('[data-media][aria-selected="true"]')?.dataset.media || "news");
      renderEmptyEvents();
    }, 0);
  });
})();
