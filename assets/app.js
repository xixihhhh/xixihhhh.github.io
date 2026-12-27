(() => {
  const STORAGE_KEY = "oavs-theme";
  const root = document.documentElement;
  const isZh = (root.lang || "").toLowerCase().startsWith("zh");

  // ── Theme Toggle (auto OS follow + manual toggle) ────────────────
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const themeBtn = document.getElementById("theme-toggle");

  function effectiveTheme() {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return mediaDark.matches ? "dark" : "light";
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    const current = effectiveTheme();
    const nextLabel =
      current === "dark"
        ? isZh
          ? "切换到浅色主题"
          : "Switch to light theme"
        : isZh
          ? "切换到深色主题"
          : "Switch to dark theme";
    themeBtn.setAttribute("aria-label", nextLabel);
    themeBtn.setAttribute("title", nextLabel);
    themeBtn.setAttribute("aria-pressed", String(current === "dark"));
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors in restricted contexts
    }
    syncThemeButton();
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setTheme(effectiveTheme() === "dark" ? "light" : "dark");
    });
  }

  syncThemeButton();
  if (!root.dataset.theme && mediaDark.matches) root.dataset.theme = "dark";
  mediaDark.addEventListener("change", () => {
    try { if (localStorage.getItem(STORAGE_KEY)) return; } catch { return; }
    root.dataset.theme = mediaDark.matches ? "dark" : "light";
    syncThemeButton();
  });

  document.querySelectorAll("[data-example-btn]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-example-btn]").forEach(b => {
        b.setAttribute("aria-pressed", String(b === button));
      });
      document.querySelectorAll("[data-example]").forEach(panel => {
        panel.hidden = panel.dataset.example !== button.dataset.exampleBtn;
      });
    });
  });

  // ── Mobile Drawer Toggle ─────────────────────────────────────────
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  if (menuBtn && drawer) {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.classList.remove("is-open");
      });
    });
  }

  // ── Interactive Studio Directory Filter & Search ────────────────
  const filterPills = Array.from(document.querySelectorAll("[data-filter-pill]"));
  const tierSections = Array.from(document.querySelectorAll("[data-tier-section]"));
  const toolCards = Array.from(document.querySelectorAll("[data-tool-card]"));
  const searchInput = document.getElementById("tool-search");
  const searchClearBtn = document.getElementById("tool-search-clear");
  const searchKbd = document.getElementById("tool-search-kbd");
  const matchBadge = document.getElementById("tool-match-count");
  const emptyState = document.getElementById("tool-empty-state");
  const emptyQueryEl = document.getElementById("tool-empty-query");
  const resetBtn = document.getElementById("tool-reset-btn");

  if (toolCards.length) {
    const totalCount = toolCards.length;
    const cardHaystacks = new Map(
      toolCards.map((card) => {
        const keywords = card.dataset.keywords || "";
        const text = card.textContent || "";
        return [card, `${keywords} ${text}`.toLowerCase()];
      })
    );

    let activeCategory = "all";

    function formatMatchCount(matched) {
      if (isZh) return `${matched} / ${totalCount} 款工具`;
      return `${matched} / ${totalCount} tools`;
    }

    function applyDirectoryFilters() {
      const rawQuery = searchInput ? searchInput.value.trim() : "";
      const tokens = rawQuery
        ? rawQuery
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean)
        : [];

      let matched = 0;

      toolCards.forEach((card) => {
        const category = card.dataset.category || "";
        const catOk = activeCategory === "all" || category === activeCategory;
        const haystack = cardHaystacks.get(card) || "";
        const searchOk =
          tokens.length === 0 || tokens.every((token) => haystack.includes(token));
        const visible = catOk && searchOk;
        card.hidden = !visible;
        if (visible) matched += 1;
      });

      tierSections.forEach((section) => {
        const sectionVisible = Boolean(
          section.querySelector("[data-tool-card]:not([hidden])")
        );
        section.hidden = !sectionVisible;
      });

      filterPills.forEach((pill) => {
        const isCurrent = pill.dataset.filterPill === activeCategory;
        pill.classList.toggle("is-active", isCurrent);
        pill.setAttribute("aria-pressed", String(isCurrent));
      });

      if (matchBadge) {
        matchBadge.textContent = formatMatchCount(matched);
        matchBadge.classList.toggle(
          "is-filtered",
          activeCategory !== "all" || tokens.length > 0
        );
      }

      if (searchClearBtn) searchClearBtn.hidden = rawQuery.length === 0;
      if (searchKbd) searchKbd.hidden = rawQuery.length > 0;

      if (emptyState) {
        emptyState.hidden = matched > 0;
        if (emptyQueryEl) {
          emptyQueryEl.textContent = rawQuery || activeCategory;
        }
      }
    }

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.filterPill || "all";
        applyDirectoryFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        applyDirectoryFilters();
      });
    }

    if (searchClearBtn && searchInput) {
      searchClearBtn.addEventListener("click", () => {
        searchInput.value = "";
        applyDirectoryFilters();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "all";
        if (searchInput) searchInput.value = "";
        applyDirectoryFilters();
        if (searchInput) searchInput.focus();
      });
    }

    // Keyboard shortcuts: `/` focuses search, `Esc` clears search (or blurs if empty)
    document.addEventListener("keydown", (event) => {
      if (!searchInput) return;
      const target = event.target;
      const isTypingTarget =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isTypingTarget
      ) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }

      if (event.key === "Escape") {
        if (searchInput.value.length > 0) {
          event.preventDefault();
          searchInput.value = "";
          applyDirectoryFilters();
        } else if (document.activeElement === searchInput) {
          searchInput.blur();
        }
      }
    });

    // Ensure nav/footer anchor jumps unhide target tier sections if filtered out
    const anchorCategoryMap = {
      "#core": "core",
      "#engineering": "engineering",
      "#labs": "labs",
      "#studios": "core",
      "#suite": "core",
      "#devtools": "engineering",
      "#everyday": "labs"
    };
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      const hash = anchor.getAttribute("href");
      if (!hash || !anchorCategoryMap[hash]) return;
      anchor.addEventListener("click", () => {
        const targetSection = document.getElementById(anchorCategoryMap[hash]);
        if (targetSection && targetSection.hidden) {
          activeCategory = "all";
          if (searchInput) searchInput.value = "";
          applyDirectoryFilters();
        }
      });
    });

    applyDirectoryFilters();
  }

  // ── Accessible Agent Tabs ────────────────────────────────────────
  const tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs
      .map((tab) => document.getElementById(tab.getAttribute("aria-controls")))
      .filter(Boolean);

    function activateTab(nextTab, focusTab = false) {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== nextTab.getAttribute("aria-controls");
      });
      if (focusTab) nextTab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft")
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  // ── Interactive Pipeline Manifest Switcher ───────────────────────
  const MANIFEST_EXAMPLES = {
    hotclip: {
      label: "shot-manifest.json  ·  source_tool: hotclip",
      json: `{
  "schema_version": "1.0",
  "source_tool": "hotclip",
  "fps": 30,
  "aspect_ratio": "9:16",
  "tracks": [
    { "id": "v1", "kind": "video" },
    { "id": "a1", "kind": "audio" },
    { "id": "s1", "kind": "subtitle" }
  ],
  "shots": [
    {
      "id": "hc_01",
      "source_uri": "file:///vods/livestream-replay.mp4",
      "source_in_s": 1428.4,
      "source_out_s": 1456.8,
      "timeline_in_s": 0,
      "timeline_out_s": 28.4,
      "score": 94,
      "hook": "Setup + payoff stitched from 10-signal danmaku peak"
    }
  ]
}`
    },
    dramake: {
      label: "shot-manifest.json  ·  source_tool: dramake",
      json: `{
  "schema_version": "1.0",
  "source_tool": "dramake",
  "fps": 24,
  "aspect_ratio": "9:16",
  "tracks": [
    { "id": "v1", "kind": "video" },
    { "id": "vo", "kind": "audio", "role": "voiceover" },
    { "id": "s1", "kind": "subtitle" }
  ],
  "shots": [
    {
      "id": "ep01_b02_s01",
      "source_uri": "deliverables/blocks/b02_seedance25.mp4",
      "source_in_s": 0.4,
      "source_out_s": 14.2,
      "timeline_in_s": 0,
      "timeline_out_s": 13.8,
      "prompt": "Locked character bible + 4-gate anti-slop QA passed"
    }
  ]
}`
    },
    clipforge: {
      label: "shot-manifest.json  ·  source_tool: clipforge",
      json: `{
  "schema_version": "1.0",
  "source_tool": "clipforge",
  "fps": 30,
  "aspect_ratio": "9:16",
  "tracks": [
    { "id": "v1", "kind": "video" },
    { "id": "ov", "kind": "overlay" },
    { "id": "vo", "kind": "audio", "role": "voiceover" }
  ],
  "shots": [
    {
      "id": "cf_sku_v03",
      "source_uri": "exports/variants/hook-b_overlay-price-slam.mp4",
      "source_in_s": 0,
      "source_out_s": 15.0,
      "timeline_in_s": 0,
      "timeline_out_s": 15.0,
      "hook": "Product-locked I2V + kinetic card -> Jianying draft"
    }
  ]
}`
    }
  };

  const pipeNodes = Array.from(document.querySelectorAll("[data-pipe-stage]"));
  const manifestCodeEl = document.getElementById("manifest-preview-code");
  const manifestLabelEl = document.getElementById("manifest-preview-label");
  const manifestCopyBtn = document.getElementById("manifest-copy-btn");

  if (pipeNodes.length && manifestCodeEl && manifestLabelEl) {
    function selectPipeStage(stage) {
      const sample = MANIFEST_EXAMPLES[stage];
      if (!sample) return;
      pipeNodes.forEach((btn) => {
        const active = btn.dataset.pipeStage === stage;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      manifestLabelEl.textContent = sample.label;
      manifestCodeEl.textContent = sample.json;
      if (manifestCopyBtn) {
        manifestCopyBtn.dataset.copy = sample.json;
      }
    }

    selectPipeStage("hotclip");
    pipeNodes.forEach((btn) => {
      btn.addEventListener("click", () => selectPipeStage(btn.dataset.pipeStage));
    });
  }

  // ── Clipboard Copy with Fallback + Live Announcement ─────────────
  const liveRegion = document.getElementById("copy-live-region");

  async function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fall through to textarea fallback
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll("[data-copy-btn]").forEach((btn) => {
    let resetTimer = null;
    const labelSpan = btn.querySelector("[data-copy-label]");
    const defaultText = labelSpan ? labelSpan.textContent : btn.textContent;
    const copiedText = btn.dataset.copiedLabel || (isZh ? "已复制 ✓" : "Copied ✓");

    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copyTarget;
      const text = targetId
        ? (document.getElementById(targetId)?.textContent || "").trim()
        : (btn.dataset.copy || "").trim();
      if (!text) return;

      if (!await writeClipboard(text)) {
        if (liveRegion) liveRegion.textContent = isZh ? "复制失败，请手动选择命令" : "Select the command and copy it manually.";
        return;
      }
      btn.classList.add("is-copied");
      if (labelSpan) labelSpan.textContent = copiedText;
      if (liveRegion) {
        liveRegion.textContent = isZh ? "命令已复制到剪贴板" : "Copied to clipboard";
      }

      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (labelSpan) labelSpan.textContent = defaultText;
      }, 1800);
    });
  });
})();
