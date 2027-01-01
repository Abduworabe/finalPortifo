/* ==========================================================================
   Abdilkerim Juhar — 2030 Interactive Spatial Portfolio Engine
   Zero dependencies • 60fps 3D Canvas • EN/አማ • Themes • AI Twin • ⌘K
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLang = localStorage.getItem("aj_lang") || "en";
  let currentTheme = localStorage.getItem("aj_theme") || "dark";
  let activeFilter = "all";
  let typeTimer = null;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimeout;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(label);
  }

  /* ------------------------------------------------------------------------
     2. Theme & Language
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("aj_theme", theme);
    const sun = $("#theme-icon-sun");
    const moon = $("#theme-icon-moon");
    if (sun && moon) {
      sun.style.display = theme === "dark" ? "block" : "none";
      moon.style.display = theme === "light" ? "block" : "none";
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("aj_lang", lang);
    document.documentElement.lang = lang === "am" ? "am" : "en";
    const dict = PORTFOLIO_DATA.i18n[lang];

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    const langBtn = $("#lang-label");
    if (langBtn) langBtn.textContent = lang === "en" ? "አማ" : "EN";

    renderTimeline();
    renderProjects();
    startTypewriter();
  }

  /* ------------------------------------------------------------------------
     3. Typewriter Cycling Role Line
     ------------------------------------------------------------------------ */
  function startTypewriter() {
    clearTimeout(typeTimer);
    const target = $("#typewriter");
    if (!target) return;
    const phrases = PORTFOLIO_DATA.roles[currentLang];
    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    function tick() {
      const word = phrases[pIdx];
      target.textContent = deleting ? word.slice(0, cIdx--) : word.slice(0, cIdx++);
      let delay = deleting ? 36 : 64;

      if (!deleting && cIdx > word.length) {
        deleting = true;
        delay = 1750;
      } else if (deleting && cIdx < 0) {
        deleting = false;
        cIdx = 0;
        pIdx = (pIdx + 1) % phrases.length;
        delay = 320;
      }
      typeTimer = setTimeout(tick, delay);
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     4. Render Timeline, Projects, Radar & Skills
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const wrap = $("#timeline-container");
    if (!wrap) return;
    wrap.innerHTML = PORTFOLIO_DATA.timeline
      .map(
        (item) => `
        <div class="tl-item ${item.active ? "active" : ""}">
          <span class="tl-year">${item.year}</span>
          <span class="tl-title">${item.title[currentLang]}</span>
          <span class="tl-desc">${item.desc[currentLang]}</span>
        </div>`
      )
      .join("");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;
    const dict = PORTFOLIO_DATA.i18n[currentLang];
    const items =
      activeFilter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === activeFilter);

    grid.innerHTML = items
      .map(
        (p) => `
        <article class="project-card glass spotlight" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.title}">
          <div>
            <div class="project-top">
              <span class="proj-cat mono">${p.categoryLabel}</span>
              <span class="proj-metric mono">${p.metric}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="proj-stack">
              ${p.stack.slice(0, 4).map((t) => `<span class="stack-tag">${t}</span>`).join("")}
            </div>
          </div>
          <div class="proj-footer">
            <span>${dict.inspect_label} →</span>
            <span class="mono">${p.repo.includes("/Abduworabe/") ? "REPO" : "SYSTEM"}</span>
          </div>
        </article>`
      )
      .join("");

    $$(".project-card", grid).forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      });
    });

    bindSpotlights();
  }

  function openProjectModal(id) {
    const p = PORTFOLIO_DATA.projects.find((item) => item.id === id);
    if (!p) return;
    const body = $("#modal-body");
    body.innerHTML = `
      <span class="proj-cat mono">${p.categoryLabel}</span>
      <h3 id="modal-title">${p.title}</h3>
      <p>${p.summary}</p>
      <div class="modal-metrics">
        ${p.metrics.map((m) => `<div class="modal-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join("")}
      </div>
      <div class="card-kicker mono">ARCHITECTURE &amp; HIGHLIGHTS</div>
      <ul class="modal-list">
        ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="proj-stack">
        ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
      </div>
      <div class="hero-ctas" style="margin-top:1.4rem">
        <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Open on GitHub ↗
        </a>
        <button type="button" class="btn btn-glass" id="modal-copy-btn">Copy Link</button>
      </div>
    `;
    $("#modal-copy-btn")?.addEventListener("click", () => copyText(p.repo, "Repository link copied!"));
    $("#project-modal").hidden = false;
  }

  function closeModals() {
    $("#project-modal").hidden = true;
    $("#cmd-modal").hidden = true;
  }

  function renderRadar() {
    const wrap = $("#radar-wrap");
    if (!wrap) return;
    const data = PORTFOLIO_DATA.radar;
    const size = 340;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 112;
    const levels = 4;
    const step = (Math.PI * 2) / data.length;

    const pt = (i, r) => {
      const a = step * i - Math.PI / 2;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    };

    let gridPolys = "";
    for (let l = 1; l <= levels; l++) {
      const r = (maxR * l) / levels;
      const coords = data.map((_, i) => pt(i, r).join(",")).join(" ");
      gridPolys += `<polygon points="${coords}" fill="none" stroke="rgba(130,175,255,0.18)" stroke-width="1"/>`;
    }

    const axes = data
      .map((_, i) => {
        const [x, y] = pt(i, maxR);
        return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(130,175,255,0.18)" stroke-width="1"/>`;
      })
      .join("");

    const dataPoints = data.map((d, i) => pt(i, (maxR * d.value) / 100));
    const polyCoords = dataPoints.map((p) => p.join(",")).join(" ");

    const dots = dataPoints
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--emerald)" stroke="#030612" stroke-width="1.5"/>`)
      .join("");

    const labels = data
      .map((d, i) => {
        const [x, y] = pt(i, maxR + 30);
        return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-muted)" font-size="11.5" font-family="var(--font-mono)">${d.label}</text>`;
      })
      .join("");

    wrap.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Developer skill radar chart">
        <defs>
          <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--cyan)" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="var(--violet)" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        ${gridPolys}
        ${axes}
        <polygon points="${polyCoords}" fill="url(#radarGrad)" stroke="var(--cyan)" stroke-width="2"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function renderSkillGroups() {
    const wrap = $("#skills-groups");
    if (!wrap) return;
    wrap.innerHTML = PORTFOLIO_DATA.skillGroups
      .map(
        (g) => `
        <article class="skill-group glass spotlight">
          <h3>${g.title} <span class="mono">${g.level}</span></h3>
          <div class="skill-bar"><i style="width:${g.pct}%"></i></div>
          <div class="skill-tags">
            ${g.tags.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     5. AI Twin Interactive Terminal
     ------------------------------------------------------------------------ */
  function appendMsg(role, text) {
    const log = $("#terminal-log");
    if (!log) return;
    const div = document.createElement("div");
    div.className = `msg ${role === "user" ? "msg-user" : "msg-ai"}`;
    const label = role === "user" ? "VISITOR" : "ABDILKERIM.TWIN";
    div.innerHTML = `<span class="msg-label">${label}</span><div>${text}</div>`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function answerQuery(raw) {
    const q = raw.toLowerCase().trim();
    if (!q) return;
    appendMsg("user", escapeHtml(raw));

    let match = PORTFOLIO_DATA.aiAnswers.find((entry) =>
      entry.keys.some((k) => q.includes(k))
    );
    const reply = match
      ? match.answer
      : "Good question! Ask about Abdilkerim's background, why he chose English + AI/LLM, his top projects (QuraApp, LangGraph agent, offline apps), his 4–5 hr/week mentoring plan, the Rule of 25, or how to connect on GitHub.";

    setTimeout(() => appendMsg("ai", reply), 180);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function initTerminal() {
    const prompts = $("#quick-prompts");
    if (prompts) {
      prompts.innerHTML = PORTFOLIO_DATA.aiPrompts
        .map((p) => `<button type="button" class="prompt-chip">${p}</button>`)
        .join("");
      $$(".prompt-chip", prompts).forEach((btn) =>
        btn.addEventListener("click", () => answerQuery(btn.textContent))
      );
    }

    appendMsg(
      "ai",
      "Welcome! I'm Abdilkerim's interactive 2030 portfolio twin. Click a prompt below or type any question about his engineering work, AI/LLM goals, or mentoring plan."
    );

    $("#terminal-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#terminal-input");
      if (!input.value.trim()) return;
      answerQuery(input.value);
      input.value = "";
    });
  }

  /* ------------------------------------------------------------------------
     6. Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  const commands = [
    { label: "Jump to Hero / Top", hint: "#hero", action: () => location.hash = "#hero" },
    { label: "Jump to About & Roadmap", hint: "#about", action: () => location.hash = "#about" },
    { label: "Jump to Shipped Systems", hint: "#projects", action: () => location.hash = "#projects" },
    { label: "Filter: AI & Agents", hint: "filter", action: () => { setFilter("ai"); location.hash = "#projects"; } },
    { label: "Filter: Mobile & Offline", hint: "filter", action: () => { setFilter("mobile"); location.hash = "#projects"; } },
    { label: "Jump to Capability Matrix", hint: "#skills", action: () => location.hash = "#skills" },
    { label: "Open AI Twin Terminal", hint: "#terminal", action: () => { location.hash = "#terminal"; setTimeout(() => $("#terminal-input")?.focus(), 350); } },
    { label: "Switch Language (EN / አማ)", hint: "i18n", action: () => applyLang(currentLang === "en" ? "am" : "en") },
    { label: "Toggle Dark / Light Theme", hint: "theme", action: () => applyTheme(currentTheme === "dark" ? "light" : "dark") },
    { label: "Copy GitHub URL", hint: "copy", action: () => copyText("https://github.com/Abduworabe", "GitHub URL copied!") },
    { label: "Open GitHub @Abduworabe", hint: "↗", action: () => window.open("https://github.com/Abduworabe", "_blank", "noopener") }
  ];

  function renderCmdList(filter = "") {
    const list = $("#cmd-list");
    if (!list) return;
    const f = filter.toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(f) || c.hint.toLowerCase().includes(f));
    list.innerHTML = filtered
      .map((c, idx) => `<button type="button" class="cmd-item" data-idx="${idx}"><span>${c.label}</span><span>${c.hint}</span></button>`)
      .join("");
    $$(".cmd-item", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmd = filtered[Number(btn.dataset.idx)];
        closeModals();
        cmd.action();
      });
    });
  }

  function openCmdPalette() {
    $("#cmd-modal").hidden = false;
    const input = $("#cmd-input");
    input.value = "";
    renderCmdList("");
    setTimeout(() => input.focus(), 50);
  }

  function setFilter(filter) {
    activeFilter = filter;
    $$(".filter-btn").forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderProjects();
  }

  /* ------------------------------------------------------------------------
     7. Cursor Spotlight & Scroll Spy / Reveal
     ------------------------------------------------------------------------ */
  function bindSpotlights() {
    $$(".spotlight").forEach((el) => {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initObservers() {
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in-view"));
    }

    const sections = $$("main section[id]");
    const links = $$(".nav-links a");
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------------
     8. Live 3D Neural Sphere Canvas (60fps, perspective-projected)
     ------------------------------------------------------------------------ */
  function initNeuralCanvas() {
    const canvas = $("#neural-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const nodes = [];
    const count = Math.min(82, Math.max(46, Math.floor(w / 18)));
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for clean 2030 orbital symmetry
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = 2.399963229728653 * i;
      nodes.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        pulse: Math.random() * Math.PI * 2
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;
    let rotY = 0;
    let rotX = 0.25;

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    window.addEventListener("pointermove", (e) => {
      mouseX = (e.clientX / w - 0.5) * 0.6;
      mouseY = (e.clientY / h - 0.5) * 0.4;
    });
    window.addEventListener("scroll", () => {
      scrollFactor = Math.min(1, window.scrollY / (document.body.scrollHeight - h || 1));
    }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = currentTheme === "light";
      const radius = Math.min(w, h) * (0.34 + scrollFactor * 0.08);
      const centerX = w * (w > 960 ? 0.68 : 0.5);
      const centerY = h * 0.48;
      const fov = 520;

      if (!prefersReducedMotion) {
        rotY += 0.0022;
      }
      const targetRotX = 0.22 + mouseY * 0.45 + scrollFactor * 0.35;
      rotX += (targetRotX - rotX) * 0.05;
      const ry = rotY + mouseX * 0.6;

      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        n.pulse += 0.025;
        let x = n.x * cosY - n.z * sinY;
        let z = n.x * sinY + n.z * cosY;
        let y = n.y * cosX - z * sinX;
        z = n.y * sinX + z * cosX;

        const scale = fov / (fov + z * radius + radius * 1.15);
        return {
          px: centerX + x * radius * scale,
          py: centerY + y * radius * scale,
          z,
          scale,
          pulse: n.pulse
        };
      });

      // Synapse edges
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 118) {
            const alpha = (1 - dist / 118) * (isLight ? 0.16 : 0.24) * Math.min(a.scale, b.scale);
            ctx.strokeStyle = isLight ? `rgba(0,119,255,${alpha})` : `rgba(0,229,255,${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Glowing nodes
      for (const p of projected) {
        const glow = 0.55 + Math.sin(p.pulse) * 0.25;
        const size = Math.max(1.2, p.scale * 3.1);
        ctx.fillStyle = isLight
          ? `rgba(98,54,255,${glow * 0.65})`
          : `rgba(16,245,160,${glow * 0.8})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) requestAnimationFrame(draw);
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     9. Wire Events & Boot
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(currentTheme);
    renderRadar();
    renderSkillGroups();
    applyLang(currentLang);
    initTerminal();
    initObservers();
    bindSpotlights();
    initNeuralCanvas();

    $("#theme-toggle")?.addEventListener("click", () =>
      applyTheme(currentTheme === "dark" ? "light" : "dark")
    );
    $("#lang-toggle")?.addEventListener("click", () =>
      applyLang(currentLang === "en" ? "am" : "en")
    );
    $("#menu-toggle")?.addEventListener("click", (e) => {
      const nav = $("#nav-links");
      const open = nav.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => $("#nav-links")?.classList.remove("open"))
    );

    $$(".filter-btn").forEach((btn) =>
      btn.addEventListener("click", () => setFilter(btn.dataset.filter))
    );

    $("#open-ai-hero")?.addEventListener("click", () => {
      location.hash = "#terminal";
      setTimeout(() => $("#terminal-input")?.focus(), 420);
    });

    $("#copy-github-btn")?.addEventListener("click", () =>
      copyText("https://github.com/Abduworabe", "Copied: https://github.com/Abduworabe")
    );
    $("#copy-pitch-btn")?.addEventListener("click", () =>
      copyText(
        "Abdilkerim Juhar — Graduating Software Engineering student in Ethiopia building full-stack web apps, 100% offline-first mobile apps (192+ lessons, 308+ PDF pages), and AI/LLM agent systems. GitHub: https://github.com/Abduworabe",
        "Bio pitch copied to clipboard!"
      )
    );

    $("#cmd-trigger")?.addEventListener("click", openCmdPalette);
    $("#cmd-close")?.addEventListener("click", closeModals);
    $("#modal-close")?.addEventListener("click", closeModals);
    $("#cmd-input")?.addEventListener("input", (e) => renderCmdList(e.target.value));

    $$(".modal-backdrop").forEach((backdrop) =>
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModals();
      })
    );

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
      } else if (e.key === "Escape") {
        closeModals();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
