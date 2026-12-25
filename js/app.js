(() => {
  const languageToggle = document.querySelector("#language-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-nav");
  let language = "pa";
  try {
    const savedLanguage = window.localStorage.getItem("site-language");
    if (savedLanguage === "en" || savedLanguage === "pa") {
      language = savedLanguage;
    }
  } catch (_) {
    // The site still works with the Punjabi default when browser storage is unavailable.
  }
  let selectedWork = window.homeWorks?.[0]?.id || "education";

  const text = (value) => {
    const content = value[language] || value.en;
    return content.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  };

  function applyLanguage() {
    document.documentElement.lang = language;
    document.body.lang = language;
    document.querySelectorAll("[data-en][data-pa]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    languageToggle.textContent = language === "pa" ? "EN" : "ਪੰ";
    languageToggle.setAttribute("aria-label", language === "pa" ? "Switch to English" : "ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲੋ");
    renderVideos();
    renderEvents();
    renderWorks();
    renderLeaders();
    renderReels();
  }

  function renderVideos() {
    const grid = document.querySelector("#video-grid");
    if (!grid) return;
    grid.innerHTML = window.homeVideos.map((video, index) => `
      <article class="video-card ${index === 0 ? "video-card-main" : "video-card-small"}">
        <div class="video-placeholder" role="img" aria-label="${text(video.description)}">
          <div class="video-placeholder-inner"><span class="play-icon" aria-hidden="true">▶</span><small>${text(video.description)}</small></div>
        </div>
        <div class="video-card-copy"><h3>${text(video.title)}</h3><p>${text(video.description)}</p></div>
      </article>
    `).join("");
  }

  function renderEvents() {
    const grid = document.querySelector("#event-grid");
    if (!grid) return;
    grid.innerHTML = window.homeEvents.map((event) => `
      <article class="event-card">
        <div class="event-visual" role="img" aria-label="${language === "pa" ? "ਸਮਾਗਮ ਦੀ ਤਸਵੀਰ ਮਿਲਣੀ ਬਾਕੀ" : "Event photo to be provided"}">
          <span class="photo-placeholder-icon" aria-hidden="true">＋</span>
          <span class="event-date">${text(event.date)}</span>
        </div>
        <div class="event-copy"><h3>${text(event.title)}</h3><p>${text(event.summary)}</p><span class="event-placeholder-label">${language === "pa" ? "ਤਸਵੀਰ ਮਿਲਣੀ ਬਾਕੀ" : "Photo to be provided"}</span></div>
      </article>
    `).join("");
  }

  function renderWorks() {
    const tabs = document.querySelector("#work-tabs");
    if (!tabs) return;
    tabs.innerHTML = window.homeWorks.map((work) => `
      <button class="tab-button" type="button" role="tab" id="tab-${work.id}" aria-controls="work-panel" aria-selected="${work.id === selectedWork}" tabindex="${work.id === selectedWork ? "0" : "-1"}" data-work="${work.id}">
        <span class="tab-icon" aria-hidden="true">${work.icon}</span><span>${text(work.title)}</span>
      </button>
    `).join("");
    const work = window.homeWorks.find((item) => item.id === selectedWork);
    document.querySelector("#work-panel").setAttribute("aria-labelledby", `tab-${work.id}`);
    document.querySelector("#work-panel").innerHTML = `
      <div class="work-photo" role="img" aria-label="${language === "pa" ? "ਕਾਰਜ ਦੀ ਤਸਵੀਰ ਮਿਲਣੀ ਬਾਕੀ" : "Work photo to be provided"}">
        <div><span class="photo-placeholder-icon" aria-hidden="true">＋</span><br>${language === "pa" ? "ਤਸਵੀਰ ਮਿਲਣੀ ਬਾਕੀ" : "Photo to be provided"}</div>
      </div>
      <div class="work-details">
        <h3>${text(work.title)}</h3>
        <p>${language === "pa" ? "ਇਸ ਖੇਤਰ ਲਈ ਤਸਦੀਕਸ਼ੁਦਾ ਵੇਰਵੇ ਹਾਲੇ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।" : "Verified details for this category have not been provided yet."}</p>
        <ul>
          <li>${language === "pa" ? "ਕਾਰਜ ਅਤੇ ਸਥਾਨ: ਵੇਰਵੇ ਮਿਲਣੇ ਬਾਕੀ" : "Work and location: details to be provided"}</li>
          <li>${language === "pa" ? "ਮਿਤੀ ਅਤੇ ਸਥਿਤੀ: ਵੇਰਵੇ ਮਿਲਣੇ ਬਾਕੀ" : "Date and status: details to be provided"}</li>
          <li>${language === "pa" ? "ਸਰੋਤ: ਵੇਰਵੇ ਮਿਲਣੇ ਬਾਕੀ" : "Source: details to be provided"}</li>
        </ul>
      </div>
    `;
  }

  function renderLeaders() {
    const grid = document.querySelector("#leader-grid");
    if (!grid) return;
    grid.innerHTML = window.homeLeaders.map((leader) => `
      <article class="leader-card">
        <div class="leader-visual" role="img" aria-label="${language === "pa" ? "ਆਗੂ ਦੀ ਤਸਵੀਰ ਮਿਲਣੀ ਬਾਕੀ" : "Leader photo to be provided"}"><span class="photo-placeholder-icon" aria-hidden="true">＋</span></div>
        <div class="leader-copy"><h3>${text(leader.name)}</h3><p>${text(leader.role)}</p><small>${language === "pa" ? "ਤਸਵੀਰ ਅਤੇ ਸੋਸ਼ਲ ਲਿੰਕ ਮਿਲਣੇ ਬਾਕੀ" : "Photo and social links to be provided"}</small></div>
      </article>
    `).join("");
  }

  function renderReels() {
    const grid = document.querySelector("#reel-grid");
    if (!grid || !window.instagramReels) return;
    grid.innerHTML = window.instagramReels.map((reel, reelIndex) => {
      let reelUrl = "";
      try {
        const parsedUrl = new URL(reel.url);
        if (parsedUrl.protocol === "https:" && ["instagram.com", "www.instagram.com"].includes(parsedUrl.hostname)) {
          reelUrl = parsedUrl.href;
        }
      } catch (_) {
        reelUrl = "";
      }
      const thumbnail = reel.thumbnail
        ? `<img loading="lazy" src="${text({ en: reel.thumbnail, pa: reel.thumbnail })}" alt="">`
        : "";
      const reelId = reelUrl.match(/\/reel\/([^/?]+)\//)?.[1];
      return `
        <article class="reel-card">
          <a class="reel-frame" href="${reelUrl}" target="_blank" rel="noopener noreferrer" data-reel-index="${reelIndex}" aria-label="${language === "pa" ? "ਇੰਸਟਾਗ੍ਰਾਮ 'ਤੇ ਰੀਲ ਵੇਖੋ" : "View reel on Instagram"}">
            ${thumbnail}
            <span class="reel-mark" aria-hidden="true">▶</span>
          </a>
        </article>
      `;
    }).join("");
    const reelSection = document.querySelector("#reels");
    if (reelSection && "IntersectionObserver" in window) {
      let firstReelStarted = false;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || firstReelStarted) return;
        firstReelStarted = true;
        reelSection.querySelectorAll("[data-reel-index]").forEach((frame, reelIndex) => {
          const reelId = frame.getAttribute("href")?.match(/\/reel\/([^/?]+)\//)?.[1];
          if (!reelId) return;
          frame.removeAttribute("href");
          frame.innerHTML = `<iframe class="reel-embed" src="https://www.instagram.com/reel/${reelId}/embed/?autoplay=1&amp;enable_video_autoplay=1&amp;mute=1&amp;hidecaption=true" title="${language === "pa" ? `ਇੰਸਟਾਗ੍ਰਾਮ ਰੀਲ ${reelIndex + 1}` : `Instagram Reel ${reelIndex + 1}`}" loading="eager" scrolling="no" allow="autoplay; encrypted-media; picture-in-picture" allowtransparency="true" allowfullscreen></iframe>`;
        });
        observer.disconnect();
      }, { threshold: 0.35 });
      observer.observe(reelSection);
    }
  }

  languageToggle.addEventListener("click", () => {
    language = language === "pa" ? "en" : "pa";
    try {
      window.localStorage.setItem("site-language", language);
    } catch (_) {
      // Language switching remains active for the current page session.
    }
    applyLanguage();
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });

  const workTabs = document.querySelector("#work-tabs");
  workTabs?.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-work]");
    if (!tab) return;
    selectedWork = tab.dataset.work;
    renderWorks();
  });

  workTabs?.addEventListener("keydown", (event) => {
    const tabs = [...document.querySelectorAll(".tab-button")];
    const currentIndex = tabs.indexOf(document.activeElement);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    selectedWork = nextTab.dataset.work;
    renderWorks();
    document.querySelector(`#tab-${selectedWork}`).focus();
  });

  document.querySelector("#current-year").textContent = new Date().getFullYear();
  applyLanguage();
})();
