(() => {
  const STORAGE_KEY = "oavs-theme";
  const root = document.documentElement;
  const isZh = (root.lang || "").toLowerCase().startsWith("zh");

  const master = document.getElementById("master");
  if (master) {
    const chapters = Array.from(document.querySelectorAll("[data-seek]"));
    function highlight() {
      const current = chapters.findLast(link => Number(link.dataset.seek) <= master.currentTime);
      for (const link of chapters) {
        if (link === current) link.setAttribute("aria-current", "time");
        else link.removeAttribute("aria-current");
      }
    }
    master.addEventListener("timeupdate", highlight);
    master.addEventListener("seeked", highlight);
    const requested = Number(new URLSearchParams(location.search).get("t"));
    if (requested > 0 && requested < 60) master.currentTime = requested;
    highlight();
    for (const link of chapters) {
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        master.currentTime = Number(link.dataset.seek);
        highlight();
        master.scrollIntoView({ block: "nearest" });
        master.play().catch(() => master.focus());
      });
    }
    const players = [master, ...document.querySelectorAll(".takes audio")];
    for (const player of players) {
      player.addEventListener("play", () => {
        for (const other of players) if (other !== player) other.pause();
      });
    }
    const verify = document.getElementById("verify-master");
    const message = document.getElementById("verify-result");
    if (window.crypto?.subtle) {
      verify.hidden = false;
      verify.addEventListener("click", async () => {
        verify.disabled = true;
        message.textContent = isZh ? "正在核验完整视频…" : "Checking the full video…";
        try {
          const response = await fetch(master.src, { cache: "no-store" });
          if (response.status !== 200) throw new Error("incomplete");
          const digest = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
          const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
          message.textContent = hex === master.dataset.sha
            ? (isZh ? "成片与回执一致" : "The video matches the receipt.")
            : (isZh ? "视频与回执不符，请重新下载核对。" : "The video differs from the receipt. Download and check it again.");
        } catch {
          message.textContent = isZh ? "未能读取完整视频，请稍后重试。" : "Could not read the entire video. Please try again.";
        } finally {
          verify.disabled = false;
        }
      });
    }
  }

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
  const samples = document.getElementById("manifest-examples");
  const examples = samples ? JSON.parse(samples.textContent) : {};

  const pipeNodes = Array.from(document.querySelectorAll("[data-pipe-stage]"));
  const manifestCodeEl = document.getElementById("manifest-preview-code");
  const manifestLabelEl = document.getElementById("manifest-preview-label");

  if (pipeNodes.length && manifestCodeEl && manifestLabelEl) {
    function selectPipeStage(stage) {
      const sample = examples[stage];
      if (!sample) return;
      pipeNodes.forEach((btn) => {
        const active = btn.dataset.pipeStage === stage;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      manifestLabelEl.textContent = "shot-manifest.json  ·  source_tool: " + sample.source_tool;
      manifestCodeEl.textContent = JSON.stringify(sample, null, 2);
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
