
(function () {
  const $ = (id) => document.getElementById(id);
  const isMobile = () => window.matchMedia("(max-width: 1023px)").matches;

  function navButton(label, icon, action, extra = "") {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "redesign-nav-btn " + extra;
    b.innerHTML = '<i class="fa-solid ' + icon + '"></i><span>' + label + '</span>';
    b.addEventListener("click", action);
    return b;
  }

  function go(mode) {
    if (typeof window.switchViewMode === "function") window.switchViewMode(mode);
    closeMenus();
    syncHomeLogin();
  }

  function updateThemeIcons() {
    const dark = document.documentElement.classList.contains("dark");
    const headerIcon = $("themeIcon");
    const dockIcon = $("dockThemeBtn") && $("dockThemeBtn").querySelector("i");
    if (headerIcon) headerIcon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    if (dockIcon) dockIcon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  function closeMenus() {
    const sub = $("redesignDesktopSubmenu");
    const desktop = $("redesignDesktopContentBtn");
    const mobile = $("redesignMobileMenu");
    const dockContent = $("dockContentBtn");
    if (sub) sub.hidden = true;
    if (desktop) desktop.setAttribute("aria-expanded", "false");
    if (mobile) mobile.classList.remove("menu-open");
    if (dockContent) dockContent.setAttribute("aria-expanded", "false");
    document.body.classList.remove("dock-menu-open");
  }

  function buildDesktopNav() {
    const sidebar = $("sidebarNav");
    if (!sidebar || $("redesignSidebarNav")) return;
    const nav = document.createElement("nav");
    nav.id = "redesignSidebarNav";
    nav.setAttribute("aria-label", "Hauptnavigation");
    nav.innerHTML = '<span class="redesign-nav-label">Navigation</span>';
    nav.appendChild(navButton("Startseite", "fa-house", () => go("home")));
    const contentBtn = navButton("Inhalt", "fa-layer-group", () => {
      const sub = $("redesignDesktopSubmenu");
      const open = sub.hidden;
      sub.hidden = !open;
      contentBtn.setAttribute("aria-expanded", String(open));
    });
    contentBtn.id = "redesignDesktopContentBtn";
    contentBtn.setAttribute("aria-expanded", "false");
    contentBtn.innerHTML += '<i class="fa-solid fa-chevron-down nav-chevron"></i>';
    nav.appendChild(contentBtn);

    const submenu = document.createElement("div");
    submenu.id = "redesignDesktopSubmenu";
    submenu.className = "redesign-submenu";
    submenu.hidden = true;
    submenu.appendChild(navButton("Lektionen", "fa-book-open", () => go("book")));
    submenu.appendChild(navButton("Redemittel", "fa-comments", () => go("appendix")));
    submenu.appendChild(navButton("Shortcuts", "fa-bolt", () => go("shortcuts")));
    submenu.appendChild(navButton("Dialoge", "fa-message", () => go("dialogues")));
    submenu.appendChild(navButton("Prüfung", "fa-clipboard-check", () => {
      if (typeof window.renderExamIndexPage === "function") window.renderExamIndexPage();
      closeMenus();
    }));
    nav.appendChild(submenu);
    nav.appendChild(navButton("Fortschritt", "fa-chart-line", () => go("progress")));
    nav.appendChild(navButton("Bearbeiten", "fa-pen-to-square", (event) => {
      if (window.A2_ADMIN_MENU) window.A2_ADMIN_MENU.handlePenClick(event);
    }));
    const account = $("sidebarAccountActions");
    if (account) sidebar.insertBefore(nav, account);
    else sidebar.insertBefore(nav, sidebar.firstChild);
  }

  function buildDesktopToggle() {
    if ($("desktopSidebarToggle")) return;
    const headerGroup = document.querySelector("header.no-print .max-w-7xl > div:first-child");
    if (!headerGroup) return;
    const btn = document.createElement("button");
    btn.id = "desktopSidebarToggle";
    btn.type = "button";
    btn.title = "Seitenleiste ein- oder ausblenden";
    btn.setAttribute("aria-label", btn.title);
    btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    btn.addEventListener("click", () => document.body.classList.toggle("redesign-sidebar-collapsed"));
    headerGroup.insertBefore(btn, headerGroup.firstChild);
  }

  function buildMobileDock() {
    if ($("redesignMobileDock")) return;
    const dock = document.createElement("nav");
    dock.id = "redesignMobileDock";
    dock.setAttribute("aria-label", "Hauptnavigation");
    dock.innerHTML = [
      '<button class="dock-action" id="dockHomeBtn" type="button" title="Startseite" aria-label="Startseite"><i class="fa-solid fa-house"></i></button>',
      '<button class="dock-action" id="dockProgressBtn" type="button" title="Fortschritt" aria-label="Fortschritt"><i class="fa-solid fa-chart-line"></i></button>',
      '<button class="dock-action" id="dockEditBtn" type="button" title="Bearbeiten" aria-label="Bearbeiten"><i class="fa-solid fa-pen-to-square"></i></button>',
      '<button class="dock-action" id="dockContentBtn" type="button" title="Inhalt" aria-label="Inhalt" aria-expanded="false"><i class="fa-solid fa-layer-group"></i></button>',
      '<button class="dock-action" id="dockThemeBtn" type="button" title="Dunkelmodus" aria-label="Dunkelmodus"><i class="fa-solid fa-moon"></i></button>'
    ].join("");
    document.body.appendChild(dock);

    const menu = document.createElement("div");
    menu.id = "redesignMobileMenu";
    menu.setAttribute("role", "menu");
    const items = [
      ["Lektionen", "fa-book-open", () => go("book")],
      ["Redemittel", "fa-comments", () => go("appendix")],
      ["Shortcuts", "fa-bolt", () => go("shortcuts")],
      ["Dialoge", "fa-message", () => go("dialogues")],
      ["Prüfung", "fa-clipboard-check", () => {
        if (typeof window.renderExamIndexPage === "function") window.renderExamIndexPage();
        closeMenus();
      }]
    ];
    items.forEach(([label, icon, action]) => menu.appendChild(navButton(label, icon, action)));
    document.body.appendChild(menu);

    $("dockHomeBtn").addEventListener("click", () => go("home"));
    $("dockProgressBtn").addEventListener("click", () => go("progress"));
    $("dockEditBtn").addEventListener("click", (event) => {
      if (window.A2_ADMIN_MENU) window.A2_ADMIN_MENU.handlePenClick(event);
    });
    $("dockContentBtn").addEventListener("click", () => {
      const open = !menu.classList.contains("menu-open");
      menu.classList.toggle("menu-open", open);
      $("dockContentBtn").setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("dock-menu-open", open);
      if (open) dock.classList.remove("dock-hidden");
    });
    $("dockThemeBtn").addEventListener("click", () => window.toggleDarkMode());
    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target) && !dock.contains(event.target)) closeMenus();
    });

    const scroller = $("mainContentArea");
    if (scroller) {
      let last = scroller.scrollTop;
      let showTimer = 0;
      scroller.addEventListener("scroll", () => {
        if (!isMobile() || document.body.classList.contains("dock-menu-open")) return;
        const current = scroller.scrollTop;
        const delta = current - last;
        if (current < 30 || delta < -3) dock.classList.remove("dock-hidden");
        else if (delta > 5 && current > 70) dock.classList.add("dock-hidden");
        last = current;
        window.clearTimeout(showTimer);
        showTimer = window.setTimeout(() => dock.classList.remove("dock-hidden"), 850);
      }, { passive: true });
    }
  }

  function addHomeLoginButton() {
    const viewport = $("contentViewport");
    if (!viewport) return;
    const heading = Array.from(viewport.querySelectorAll("h1")).find((el) =>
      el.textContent.includes((window.SITE_CONFIG && window.SITE_CONFIG.TITLE) || "SPEKTRUM DEUTSCH")
    );
    if (!heading) {
      const old = $("homeLoginBtn");
      if (old) old.remove();
      return;
    }
    if (window.SPEKTRUM_AUTH_STATE !== "SIGNED_OUT") {
      const old = $("homeLoginBtn");
      if (old) old.remove();
      return;
    }
    if (!$("homeLoginBtn")) {
      const btn = document.createElement("button");
      btn.id = "homeLoginBtn";
      btn.type = "button";
      btn.innerHTML = '<i class="fa-brands fa-google"></i><span>Anmelden</span>';
      btn.addEventListener("click", () => window.CLOUD_SYNC && window.CLOUD_SYNC.login());
      heading.insertAdjacentElement("afterend", btn);
    }
  }

  function syncHomeLogin() { window.setTimeout(addHomeLoginButton, 80); }

  function installThemeReveal() {
    const original = window.toggleDarkMode;
    if (typeof original !== "function" || original.__spektrumReveal) return;
    const wrapped = function (event) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !document.body.animate) return original();
      const darkNow = document.documentElement.classList.contains("dark");
      const targetColor = darkNow ? "#FFFAF8" : "#1D0C11";
      const trigger = event && event.currentTarget ? event.currentTarget :
        (document.activeElement && document.activeElement.getBoundingClientRect ? document.activeElement : $("themeIcon")?.parentElement);
      const rect = trigger && trigger.getBoundingClientRect ? trigger.getBoundingClientRect() : {left: innerWidth - 70, top: 20, width: 44, height: 44};
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 80;
      const overlay = document.createElement("div");
      overlay.id = "themeReveal";
      overlay.style.background = targetColor;
      document.body.appendChild(overlay);
      const animation = overlay.animate(
        [{ clipPath: "circle(0px at " + x + "px " + y + "px)" }, { clipPath: "circle(" + radius + "px at " + x + "px " + y + "px)" }],
        { duration: 620, easing: "cubic-bezier(.22,.8,.25,1)", fill: "forwards" }
      );
      animation.finished.then(() => {
        original();
        updateThemeIcons();
        overlay.animate([{opacity:1},{opacity:0}], {duration:110, easing:"ease-out"}).finished
          .then(() => overlay.remove()).catch(() => overlay.remove());
      }).catch(() => {
        original();
        updateThemeIcons();
        overlay.remove();
      });
    };
    wrapped.__spektrumReveal = true;
    window.toggleDarkMode = wrapped;
  }

  function addExamIndex() {
    window.renderExamIndexPage = function () {
      const viewport = $("contentViewport");
      if (!viewport) return;
      const chapters = Array.isArray(bookData) ? bookData : [];
      const quizData = typeof quizBank !== "undefined" ? quizBank : {};
      const section = document.createElement("section");
      section.className = "space-y-5";
      const heading = document.createElement("header");
      heading.className = "rounded-2xl p-5 sm:p-6 bg-white border border-slate-200 shadow-sm";
      const eyebrow = document.createElement("span");
      eyebrow.className = "text-xs font-extrabold uppercase tracking-wider text-rose-700";
      eyebrow.textContent = "Prüfung";
      const title = document.createElement("h1");
      title.className = "text-2xl font-extrabold mt-2";
      title.textContent = "Wähle eine Lektion";
      const description = document.createElement("p");
      description.className = "text-sm text-slate-500 mt-1";
      description.textContent = "Die Anzahl der verfügbaren Fragen wird neben jeder Lektion angezeigt.";
      heading.append(eyebrow, title, description);
      section.appendChild(heading);
      const grid = document.createElement("div");
      grid.className = "exam-index-grid";
      chapters.forEach((ch) => {
        const count = Array.isArray(quizData[ch.id]) ? quizData[ch.id].length : 0;
        const card = document.createElement("button");
        card.type = "button";
        card.className = "exam-index-card";
        const titleWrap = document.createElement("span");
        const lessonTitle = document.createElement("strong");
        lessonTitle.className = "block text-sm font-extrabold";
        lessonTitle.textContent = String(ch.titleDe || ch.code || "Lektion");
        const sub = document.createElement("span");
        sub.className = "block mt-1 text-xs text-slate-500";
        sub.textContent = "Prüfung für " + String(ch.code || "");
        titleWrap.append(lessonTitle, sub);
        const badge = document.createElement("span");
        badge.className = "exam-index-count";
        badge.textContent = count + " Fragen";
        card.append(titleWrap, badge);
        card.addEventListener("click", () => {
          if (typeof window.selectQuizChapter === "function") window.selectQuizChapter(ch.id);
        });
        grid.appendChild(card);
      });
      section.appendChild(grid);
      viewport.replaceChildren(section);
      closeMenus();
      const scroller = $("mainContentArea");
      if (scroller) scroller.scrollTop = 0;
    };
  }
  function patchExistingLabels() {
    const login = $("loginBtn");
    if (login) {
      const span = login.querySelector("span");
      if (span) span.textContent = "Anmelden";
      login.title = "Mit Google anmelden";
    }
    const pdf = $("sidebarFooter") && $("sidebarFooter").querySelector("button");
    if (pdf) pdf.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Als PDF speichern';
    const edit = $("penAdminBtn");
    if (edit) edit.title = "Bearbeiten";
    const title = $("siteTitle");
    if (title) title.textContent = (window.SITE_CONFIG && window.SITE_CONFIG.TITLE) || "SPEKTRUM DEUTSCH A2+";
  }

  function init() {
    if (document.body.dataset.spektrumRedesign === "ready") return;
    document.body.dataset.spektrumRedesign = "ready";
    buildDesktopNav();
    buildDesktopToggle();
    buildMobileDock();
    addExamIndex();
    installThemeReveal();
    patchExistingLabels();
    updateThemeIcons();
    syncHomeLogin();
    const viewport = $("contentViewport");
    if (viewport && window.MutationObserver) {
      new MutationObserver(syncHomeLogin).observe(viewport, { childList: true, subtree: true });
    }
    window.addEventListener("resize", () => {
      if (!isMobile()) $("redesignMobileDock")?.classList.remove("dock-hidden");
    }, { passive: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
