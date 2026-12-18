(() => {
  "use strict";

  const INTRO_DURATION = 5600;
  const watches = [
    { id: "atelier-01", name: "ATELIER 01", collection: "ELITE", caption: "تفاصيل معدنية بلمعة هادئة", image: "images/watch-detail.jpg", theme: "theme-elite" },
    { id: "field-02", name: "FIELD 02", collection: "SPORT", caption: "تصميم يواكب إيقاع يومك", image: "images/watch-silver-chrono.jpg", theme: "theme-sport" },
    { id: "heritage-03", name: "HERITAGE 03", collection: "CLASSIC", caption: "خطوط كلاسيكية بحضور معاصر", image: "images/watch-elite.jpg", theme: "theme-classic" },
    { id: "royal-04", name: "ROYAL 04", collection: "ROYAL", caption: "لمسات ذهبية بتوازن أنيق", image: "images/watch-minimal-black.jpg", theme: "theme-royal" },
    { id: "aurel-05", name: "AUREL 05", collection: "ELITE", caption: "أناقة معدنية بحضور واثق", image: "images/watch-manifesto.jpg", theme: "theme-elite" },
    { id: "chrono-06", name: "CHRONO 06", collection: "SPORT", caption: "مؤشرات دقيقة بروح رياضية", image: "images/watch-blue-dial.jpg", theme: "theme-sport" },
    { id: "noir-07", name: "NOIR 07", collection: "CLASSIC", caption: "ميناء داكن وتفاصيل متوازنة", image: "images/watch-dark-leather.jpg", theme: "theme-classic" },
    { id: "monarch-08", name: "MONARCH 08", collection: "ROYAL", caption: "سوار معدني ولمسة خالدة", image: "images/watch-sport.jpg", theme: "theme-royal" },
    { id: "meridian-09", name: "MERIDIAN 09", collection: "SPORT", caption: "كرونوغراف بإطلالة معاصرة", image: "images/watch-chronograph.jpg", theme: "theme-sport" },
    { id: "aureate-10", name: "AUREATE 10", collection: "ELITE", caption: "تفاصيل كلاسيكية بلمسة راقية", image: "images/watch-classic.jpg", theme: "theme-elite" },
    { id: "vector-11", name: "VECTOR 11", collection: "CLASSIC", caption: "تصميم معدني يلفت بهدوء", image: "images/watch-black-table.jpg", theme: "theme-classic" },
    { id: "tempo-12", name: "TEMPO 12", collection: "ROYAL", caption: "بساطة سوداء بتفاصيل واضحة", image: "images/watch-cloth-black.jpg", theme: "theme-royal" }
  ];
  const bag = new Map();
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let filter = "ALL";
  let query = "";
  let introStarted = performance.now();
  let introFrame = 0;
  let introTimer = 0;

  function showToast(message) {
    const region = $("#toast-region");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.append(toast);
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 220);
    }, 3300);
  }

  function finishIntro() {
    if ($("#intro").classList.contains("is-leaving")) return;
    window.cancelAnimationFrame(introFrame);
    window.clearTimeout(introTimer);
    $("#intro-progress-bar").style.width = "100%";
    $("#intro-progress").setAttribute("aria-valuenow", "100");
    $("#intro-percent").textContent = "١٠٠٪";
    $("#intro-status").textContent = "أهلًا بك في VANTOR";
    $("#intro").classList.add("is-leaving");
    $("#store").classList.add("is-visible");
    $("#store").inert = false;
    $("#store").setAttribute("aria-hidden", "false");
    document.body.classList.remove("locked");
  }

  function runIntroProgress() {
    const progressBar = $("#intro-progress-bar");
    const progress = $("#intro-progress");
    const percentLabel = $("#intro-percent");
    const status = $("#intro-status");
    const update = now => {
      const ratio = Math.min(1, (now - introStarted) / INTRO_DURATION);
      const percent = Math.floor(ratio * 100);
      progressBar.style.width = `${Math.max(1, percent)}%`;
      progress.setAttribute("aria-valuenow", String(percent));
      percentLabel.textContent = `${String(percent).padStart(2, "0")}٪`;
      status.textContent = percent < 32 ? "نجهّز عالم VANTOR" : percent < 72 ? "التفاصيل تصنع الفرق" : "لحظتك تبدأ الآن";
      if (ratio >= 1) finishIntro();
      else introFrame = window.requestAnimationFrame(update);
    };
    introFrame = window.requestAnimationFrame(update);
    introTimer = window.setTimeout(finishIntro, INTRO_DURATION + 200);
  }

  function renderWatches() {
    const results = watches.filter(watch => {
      const matchesCollection = filter === "ALL" || watch.collection === filter;
      const matchesSearch = `${watch.name} ${watch.collection} ${watch.caption}`.toLocaleLowerCase("ar").includes(query.toLocaleLowerCase("ar"));
      return matchesCollection && matchesSearch;
    });
    $("#watch-grid").innerHTML = results.length ? results.map((watch, index) => `
      <article class="watch-card" data-watch="${watch.id}" tabindex="0" role="button" aria-label="تفاصيل ${watch.name}">
        <div class="watch-card-image ${watch.theme}">
          <img class="card-photo" src="${watch.image}" alt="${watch.name} — صورة مرجعية توضيحية" loading="lazy" decoding="async">
          <span class="watch-card-index">V / ${String(index + 1).padStart(2, "0")}</span><span class="watch-card-collection">${watch.collection}</span>
        </div>
        <div class="watch-card-meta"><strong>${watch.name}</strong><span>التفاصيل قريبًا</span></div>
        <p class="watch-card-caption">${watch.caption}</p>
      </article>`).join("") : '<p class="catalog-note">لا توجد نتائج مطابقة. جرّب اسمًا أو مجموعة أخرى.</p>';
  }

  function updateBag() {
    const count = [...bag.values()].reduce((total, item) => total + item.quantity, 0);
    $("#bag-count").textContent = String(count);
    $("#mobile-bag-count").textContent = String(count);
    $("#bag-heading-count").textContent = `(${count})`;
    $("#bag-items").innerHTML = [...bag.values()].map(item => `
      <article class="bag-line"><img class="bag-watch" src="${item.watch.image}" alt="${item.watch.name} — صورة مرجعية" loading="lazy">
        <div><h3>${item.watch.name}</h3><p>${item.watch.collection} · كمية ${item.quantity}</p><button type="button" data-bag-remove="${item.watch.id}">إزالة من قائمة الاختيارات</button></div>
        <span class="bag-line-price">قريبًا</span>
      </article>`).join("");
    const hasItems = bag.size > 0;
    $("#bag-empty").classList.toggle("is-visible", !hasItems);
    $("#bag-footer").hidden = !hasItems;
    $("#bag-total").textContent = "يُعلن لاحقًا";
  }

  function openBag() {
    $("#bag-panel").classList.add("is-open");
    $("#bag-panel").setAttribute("aria-hidden", "false");
    $("#panel-backdrop").classList.add("is-open");
    document.body.classList.add("locked");
  }
  function closeBag() {
    $("#bag-panel").classList.remove("is-open");
    $("#bag-panel").setAttribute("aria-hidden", "true");
    $("#panel-backdrop").classList.remove("is-open");
    document.body.classList.remove("locked");
  }
  function closeSearch() {
    $("#search-panel").classList.remove("is-open");
    $("#search-panel").setAttribute("aria-hidden", "true");
    $("#panel-backdrop").classList.remove("is-open");
    document.body.classList.remove("locked");
  }
  function openSearch() {
    closeBag();
    $("#search-panel").classList.add("is-open");
    $("#search-panel").setAttribute("aria-hidden", "false");
    $("#panel-backdrop").classList.add("is-open");
    document.body.classList.add("locked");
    window.setTimeout(() => $("#watch-search").focus(), 200);
  }

  function showWatchDetails(id) {
    const watch = watches.find(item => item.id === id);
    if (!watch) return;
    $("#watch-dialog-content").innerHTML = `
      <div class="detail-view"><div class="detail-image ${watch.theme}"><img class="detail-photo" src="${watch.image}" alt="${watch.name} — صورة مرجعية توضيحية"></div>
        <div class="detail-copy"><button class="detail-close" type="button" data-detail-close aria-label="إغلاق">×</button>
          <p class="eyebrow">VANTOR ${watch.collection}</p><h2>${watch.name}</h2>
          <p>${watch.caption}. نموذج بصري أولي لتصوّر شخصية مجموعة ${watch.collection} من VANTOR WATCHES.</p>
          <div class="detail-status">الصورة مرجعية فقط وليست منتجًا معتمدًا من VANTOR.<br>التصميم والسعر والتوفر لم تُعتمد بعد.</div>
          <button class="gold-button detail-add" type="button" data-add-selection="${watch.id}">أضف إلى قائمة اختياراتك <span aria-hidden="true">↙</span></button>
        </div>
      </div>`;
    $("#watch-dialog").showModal();
  }

  function bindEvents() {
    $("#intro-enter").addEventListener("click", finishIntro);
    $("#search-open").addEventListener("click", openSearch);
    $("#bag-open").addEventListener("click", openBag);
    $("#mobile-bag").addEventListener("click", openBag);
    $("#panel-backdrop").addEventListener("click", () => { closeBag(); closeSearch(); });
    $$("[data-bag-close]").forEach(button => button.addEventListener("click", closeBag));
    $$("[data-search-close]").forEach(button => button.addEventListener("click", closeSearch));
    $("#bag-items").addEventListener("click", event => {
      const remove = event.target.closest("[data-bag-remove]");
      if (!remove) return;
      bag.delete(remove.dataset.bagRemove);
      updateBag();
    });
    $("#bag-checkout").addEventListener("click", () => showToast("إتمام الطلب سيتاح بعد اعتماد المنتجات وربط نظام الطلبات."));
    $("#watch-search").addEventListener("input", event => {
      query = event.target.value.trim();
      filter = "ALL";
      $$(".filter-chip").forEach(button => button.classList.toggle("is-active", button.dataset.watchFilter === "ALL"));
      renderWatches();
    });
    $$(".filter-chip").forEach(button => button.addEventListener("click", () => {
      filter = button.dataset.watchFilter;
      $$(".filter-chip").forEach(chip => chip.classList.toggle("is-active", chip === button));
      renderWatches();
      $("#watches").scrollIntoView({ behavior: "smooth" });
    }));
    $$("[data-collection]").forEach(button => button.addEventListener("click", () => {
      filter = button.dataset.collection;
      $$(".filter-chip").forEach(chip => chip.classList.toggle("is-active", chip.dataset.watchFilter === filter));
      query = "";
      $("#watch-search").value = "";
      renderWatches();
      $("#watches").scrollIntoView({ behavior: "smooth" });
    }));
    $("#watch-grid").addEventListener("click", event => {
      const card = event.target.closest("[data-watch]");
      if (card) showWatchDetails(card.dataset.watch);
    });
    $("#watch-grid").addEventListener("keydown", event => {
      if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-watch]")) {
        event.preventDefault();
        showWatchDetails(event.target.dataset.watch);
      }
    });
    $("#watch-dialog-content").addEventListener("click", event => {
      if (event.target.closest("[data-detail-close]")) $("#watch-dialog").close();
      const addButton = event.target.closest("[data-add-selection]");
      if (addButton) {
        const watch = watches.find(item => item.id === addButton.dataset.addSelection);
        if (!watch) return;
        const item = bag.get(watch.id);
        if (item) item.quantity += 1;
        else bag.set(watch.id, { watch, quantity: 1 });
        updateBag();
        $("#watch-dialog").close();
        showToast("أُضيف التصميم إلى قائمة اختياراتك. الطلب والشراء غير متاحين بعد.");
      }
    });
    $("#watch-dialog").addEventListener("click", event => {
      if (event.target === $("#watch-dialog")) $("#watch-dialog").close();
    });
    $("#menu-toggle").addEventListener("click", () => $("#main-nav").classList.toggle("is-open"));
    $("#main-nav").addEventListener("click", event => {
      if (event.target.closest("a")) $("#main-nav").classList.remove("is-open");
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeBag();
        closeSearch();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    });
  }

  $("#store").inert = true;
  document.body.classList.add("locked");
  renderWatches();
  updateBag();
  bindEvents();
  runIntroProgress();
})();
