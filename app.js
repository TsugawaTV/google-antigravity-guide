(function () {
  "use strict";

  const THEME_KEY = "agy-guide-theme";
  const STEPS_KEY = "agy-guide-tutorial-steps-v2";

  /* ------------------------------------------------------------------
     1. Theme Toggle (Light default + Dark mode)
     ------------------------------------------------------------------ */
  const themeBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const ICON_MOON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const ICON_SUN =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeIcon) themeIcon.innerHTML = isDark ? ICON_SUN : ICON_MOON;
    if (themeLabel) themeLabel.textContent = isDark ? "ライト" : "ダーク";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"
      );
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------
     2. Mobile Sidebar Drawer
     ------------------------------------------------------------------ */
  const sidebar = document.getElementById("tocSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");

  function setSidebarOpen(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    if (openSidebarBtn) openSidebarBtn.setAttribute("aria-expanded", String(open));
  }

  if (openSidebarBtn) openSidebarBtn.addEventListener("click", () => setSidebarOpen(true));
  if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", () => setSidebarOpen(false));
  if (backdrop) backdrop.addEventListener("click", () => setSidebarOpen(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setSidebarOpen(false);
  });

  document.querySelectorAll(".toc-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1024) setSidebarOpen(false);
    });
  });

  /* ------------------------------------------------------------------
     3. Toast Helper & Copy Buttons (HTTPS + file:// fallback)
     ------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2000);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      let text = btn.getAttribute("data-copy-text") || "";
      if (!text) {
        const box = btn.closest(".prompt-box");
        const pre = box ? box.querySelector(".prompt-text") : null;
        if (pre) text = pre.textContent.trim();
      }
      if (!text) return;

      try {
        await copyText(text);
        const orig = btn.innerHTML;
        btn.classList.add("is-copied");
        btn.textContent = "コピーしました";
        showToast("プロンプトをコピーしました");
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.innerHTML = orig;
        }, 1800);
      } catch (_err) {
        showToast("コピーに失敗しました。手動で選択してコピーしてください");
      }
    });
  });

  /* ------------------------------------------------------------------
     4. 1-Minute Surface Picker
     ------------------------------------------------------------------ */
  const PICKER_DATA = {
    app: {
      badge: "いちばんおすすめ（無料プランOK）",
      title: "Antigravity App（デスクトップ版）から始めましょう",
      desc: "Windows・Macにアプリを入れて、普段のGoogleアカウントでログインするだけ。非エンジニアが最初に使うならこれが最も安心です。",
      points: [
        "無料プランでもすぐに試せます（まずは自分のPC内の1フォルダから）。",
        "画面の右側に「内蔵ブラウザ」があり、AIが作ったWebアプリやページをその場で動かして確認できます。",
        "黒い画面（ターミナル）や難しい開発ツールの設定は不要です。"
      ],
      primaryText: "公式スタートガイドでダウンロード手順を見る",
      primaryUrl: "https://antigravity.google/docs/getting-started/?hl=ja",
      secondaryText: "このまま30分実践へ進む ↓",
      secondaryUrl: "#tutorial"
    },
    web: {
      badge: "インストール不要・スマホからもOK",
      title: "Antigravity Web（ブラウザ版）がぴったりです",
      desc: "PCにアプリを入れず、ブラウザで antigravity.google.com を開くだけで始められます。外出先やスマホからの確認にも便利です。",
      points: [
        "ブラウザだけで完結するクラウド作業（Remote Agents）は、Google AI Pro / Ultra などの有料プランで利用できます。",
        "Googleドライブのファイルや手元の資料を添付して、そのまま相談・作成を進められます。",
        "すでにデスクトップ版を使っている場合、外出先から操作を続ける機能（Remote Control）も使えます。"
      ],
      primaryText: "Antigravity Web（公式）を開く",
      primaryUrl: "https://antigravity.google.com/",
      secondaryText: "このまま30分実践へ進む ↓",
      secondaryUrl: "#tutorial"
    },
    dev: {
      badge: "開発者・既存エディタ派の方向け",
      title: "公式の日本語ドキュメント（IDE / CLI / SDK）へどうぞ",
      desc: "すでに VS Code・JetBrains・ターミナルで開発されている方は、機能追加が非常に速い公式ドキュメントを直接見るのが一番確実です。",
      points: [
        "VS Code / JetBrains / Android Studio 向けの公式拡張機能や、ターミナル版の agy CLI があります。",
        "MCP サーバー連携・Skills・Hooks・Python SDK などの詳細仕様も公式に日本語ページが揃っています。",
        "このサイトは非エンジニアの導入に特化しているため、詳細仕様は公式ドキュメントをご利用ください。"
      ],
      primaryText: "公式：Antigravity の選択（日本語）を開く",
      primaryUrl: "https://antigravity.google/docs/overview/?hl=ja",
      secondaryText: "旧版マニュアル（アーカイブ）を見る",
      secondaryUrl: "./archive/v1-manual.html"
    }
  };

  const pickerButtons = document.querySelectorAll(".picker-btn");
  const pickerResult = document.getElementById("pickerResult");

  function renderPicker(key) {
    const item = PICKER_DATA[key];
    if (!item || !pickerResult) return;

    pickerButtons.forEach((btn) => {
      const selected = btn.getAttribute("data-picker") === key;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });

    const isExternal = item.primaryUrl.startsWith("http");
    const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";

    pickerResult.innerHTML = `
      <span class="picker-result-badge">${item.badge}</span>
      <h3 class="picker-result-title">${item.title}</h3>
      <p class="picker-result-desc">${item.desc}</p>
      <ul class="picker-points">
        ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
      </ul>
      <div class="picker-result-footer">
        <a href="${item.primaryUrl}"${targetAttr} class="btn btn-primary">${item.primaryText}</a>
        <a href="${item.secondaryUrl}" class="inline-link">${item.secondaryText}</a>
      </div>
    `;
  }

  pickerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderPicker(btn.getAttribute("data-picker"));
    });
  });
  renderPicker("app");

  /* ------------------------------------------------------------------
     5. Tutorial 4-Step Progress Checklist
     ------------------------------------------------------------------ */
  let completedSteps = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(STEPS_KEY) || "[]");
    if (Array.isArray(raw)) completedSteps = new Set(raw);
  } catch (_e) {
    completedSteps = new Set();
  }

  const stepCards = document.querySelectorAll(".step-card[data-step]");
  const tutorialProgressText = document.getElementById("tutorialProgressText");
  const tocProgressCount = document.getElementById("tocProgressCount");
  const tocProgressFill = document.getElementById("tocProgressFill");

  function syncStepUI() {
    const total = stepCards.length || 4;
    const doneCount = completedSteps.size;

    stepCards.forEach((card) => {
      const id = card.getAttribute("data-step");
      const done = completedSteps.has(id);
      card.classList.toggle("is-done", done);
      const btn = card.querySelector(".step-check-btn");
      if (btn) {
        btn.setAttribute("aria-pressed", String(done));
        btn.textContent = done ? "✓ 完了済み" : "できたらチェック";
      }
    });

    const label =
      doneCount === total
        ? `🎉 ${doneCount} / ${total} ステップ完了！`
        : `${doneCount} / ${total} ステップ完了`;

    if (tutorialProgressText) tutorialProgressText.textContent = label;
    if (tocProgressCount) tocProgressCount.textContent = `${doneCount} / ${total}`;
    if (tocProgressFill) {
      tocProgressFill.style.width = `${Math.round((doneCount / total) * 100)}%`;
    }
  }

  stepCards.forEach((card) => {
    const btn = card.querySelector(".step-check-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const id = card.getAttribute("data-step");
      if (completedSteps.has(id)) {
        completedSteps.delete(id);
      } else {
        completedSteps.add(id);
        if (completedSteps.size === stepCards.length) {
          showToast("おめでとうございます！最初のアプリ完成です！");
        }
      }
      localStorage.setItem(STEPS_KEY, JSON.stringify([...completedSteps]));
      syncStepUI();
    });
  });
  syncStepUI();

  /* ------------------------------------------------------------------
     6. Recipe Category Filter
     ------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
  const recipeCards = document.querySelectorAll(".recipe-card[data-category]");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });

      recipeCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ------------------------------------------------------------------
     7. Rescue Phrase Search Filter
     ------------------------------------------------------------------ */
  const rescueInput = document.getElementById("rescueSearch");
  const rescueCards = document.querySelectorAll(".rescue-card");
  const rescueEmpty = document.getElementById("rescueEmpty");

  if (rescueInput) {
    rescueInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      let visible = 0;

      rescueCards.forEach((card) => {
        const hay = (
          card.textContent +
          " " +
          (card.getAttribute("data-keywords") || "")
        ).toLowerCase();
        const match = !q || hay.includes(q);
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });

      if (rescueEmpty) {
        rescueEmpty.hidden = visible > 0;
      }
    });
  }

  /* ------------------------------------------------------------------
     8. Hydrate Monthly Data (monthly-data.js)
     ------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMonthlyData() {
    const data = window.ANTIGRAVITY_MONTHLY;
    if (!data) return;

    document.querySelectorAll("[data-monthly-date]").forEach((el) => {
      el.textContent = data.updatedLabel;
    });

    const summaryEl = document.getElementById("monthlySummary");
    if (summaryEl && data.monthlySummary) {
      summaryEl.textContent = data.monthlySummary;
    }

    const modelsEl = document.getElementById("monthlyModels");
    if (modelsEl && Array.isArray(data.models)) {
      modelsEl.innerHTML = data.models
        .map((m) => {
          const tagClass =
            m.tone === "teal"
              ? "tag tag-teal"
              : m.tone === "blue"
              ? "tag tag-blue"
              : "tag";
          return `
            <article class="model-card">
              <span class="${tagClass}">${escapeHtml(m.badge)}</span>
              <h4 class="model-name">${escapeHtml(m.name)}</h4>
              <p class="model-tagline">${escapeHtml(m.tagline)}</p>
              <p class="model-desc">${escapeHtml(m.description)}</p>
            </article>
          `;
        })
        .join("");
    }

    const highlightsEl = document.getElementById("monthlyHighlights");
    if (highlightsEl && Array.isArray(data.highlights)) {
      highlightsEl.innerHTML = data.highlights
        .map(
          (h) => `
          <article class="highlight-card">
            <div class="highlight-meta">
              <span class="tag">${escapeHtml(h.tag)}</span>
              <span>${escapeHtml(h.date)}</span>
            </div>
            <h4 class="highlight-title">${escapeHtml(h.title)}</h4>
            <p class="highlight-summary">${escapeHtml(h.summary)}</p>
          </article>
        `
        )
        .join("");
    }

    const linksEl = document.getElementById("officialLinksGrid");
    if (linksEl && Array.isArray(data.officialLinks)) {
      linksEl.innerHTML = data.officialLinks
        .map(
          (link) => `
          <a class="official-card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <div class="official-card-title">
              <span>${escapeHtml(link.title)}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <p class="official-card-desc">${escapeHtml(link.description)}</p>
          </a>
        `
        )
        .join("");
    }
  }

  renderMonthlyData();

  /* ------------------------------------------------------------------
     9. Reusable Tab Groups (Intermediate Templates & Prompts)
     ------------------------------------------------------------------ */
  document.querySelectorAll(".tab-group").forEach((group) => {
    const buttons = Array.from(group.querySelectorAll(".tab-btn[data-tab]"));
    const panels = Array.from(group.querySelectorAll(".tab-panel[data-tab-panel]"));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((panel) => {
          const match = panel.getAttribute("data-tab-panel") === target;
          panel.hidden = !match;
        });
      });
    });
  });

  /* ------------------------------------------------------------------
     10. ScrollSpy for Sidebar TOC
     ------------------------------------------------------------------ */
  const sections = Array.from(
    document.querySelectorAll("section[id]")
  );
  const tocLinks = Array.from(document.querySelectorAll(".toc-link[href^='#']"));

  function updateScrollSpy() {
    const offset = window.scrollY + 130;
    let activeId = sections[0] ? sections[0].id : "top";

    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }

    tocLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", match);
    });
  }

  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();
})();
