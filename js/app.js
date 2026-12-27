(function () {
  "use strict";

  const STORAGE_KEY = "portfolio_custom_data_v4";
  const THEME_KEY = "portfolio_theme_v2";
  const IS_EDIT_MODE =
    new URLSearchParams(window.location.search).get("edit") === "true";

  const ACCENTS = [
    "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
    "linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)",
    "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    "linear-gradient(135deg, #14b8a6 0%, #6366f1 100%)",
  ];

  const ICONS = {
    github:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    external:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    linkedin:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    twitter:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>',
    mail:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  };

  let activeCategory = "All";
  let state = loadState();
  let toastTimer = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    const base = clone(window.PORTFOLIO_DATA || {});
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return base;
      const parsed = JSON.parse(saved);
      return {
        profile: { ...base.profile, ...(parsed.profile || {}) },
        about: { ...base.about, ...(parsed.about || {}) },
        socials: Array.isArray(parsed.socials) ? parsed.socials : base.socials,
        skills: Array.isArray(parsed.skills) ? parsed.skills : base.skills,
        projects: Array.isArray(parsed.projects) ? parsed.projects : base.projects,
      };
    } catch {
      return base;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const raw = String(url ?? "").trim();
    if (!raw) return "";
    if (
      raw.startsWith("https://") ||
      raw.startsWith("http://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("#") ||
      raw.startsWith("./") ||
      raw.startsWith("/")
    ) {
      return raw;
    }
    return "";
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "ME";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  /* ========================================================================
     Theme Management
     ======================================================================== */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred = saved || "light";
    document.documentElement.setAttribute("data-theme", preferred);

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
      });
    }
  }

  /* ========================================================================
     Renderers
     ======================================================================== */
  function renderProfile() {
    const p = state.profile;
    const initials = p.initials || getInitials(p.name);

    document.title = `${p.name} — Portfolio`;
    document.getElementById("nav-initials").textContent = initials;
    document.getElementById("nav-name").textContent = p.name;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-role").textContent = p.role;
    document.getElementById("hero-tagline").textContent = p.tagline;
    const locationRow = document.getElementById("hero-location-row");
    const locationEl = document.getElementById("hero-location");
    if (p.location && p.location.trim()) {
      locationEl.textContent = p.location.trim();
      if (locationRow) locationRow.hidden = false;
    } else {
      locationEl.textContent = "";
      if (locationRow) locationRow.hidden = true;
    }
    document.getElementById("hero-focus").textContent = p.focus || "Software Engineering";
    document.getElementById("hero-email").textContent = p.email;
    document.getElementById("footer-name").textContent = p.name;
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());

    const availEl = document.getElementById("hero-availability");
    if (availEl) {
      availEl.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span><span>${escapeHtml(
        p.availability || "Available for new opportunities"
      )}</span>`;
    }

    const resumeLink = document.getElementById("hero-resume-link");
    const safeResume = safeUrl(p.resumeUrl) || "#contact";
    resumeLink.hidden = safeResume === "#contact";
    resumeLink.setAttribute("href", safeResume);
    if (safeResume.startsWith("http")) {
      resumeLink.setAttribute("target", "_blank");
      resumeLink.setAttribute("rel", "noopener noreferrer");
    } else {
      resumeLink.removeAttribute("target");
      resumeLink.removeAttribute("rel");
    }

    const avatarWrap = document.getElementById("profile-avatar-wrap");
    const avatarSrc = safeUrl(p.avatarUrl);
    if (avatarSrc) {
      avatarWrap.innerHTML = `<img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(p.name)}" />`;
    } else {
      avatarWrap.innerHTML = `<div class="profile-avatar-fallback">${escapeHtml(initials)}</div>`;
    }

    const mailto = document.getElementById("contact-mailto");
    mailto.setAttribute("href", `mailto:${encodeURIComponent(p.email)}`);
  }

  function renderSocials() {
    const html = (state.socials || [])
      .map((s) => {
        const href = safeUrl(s.url);
        if (!href) return "";
        const isExternal = href.startsWith("http");
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        const icon = ICONS[s.icon] || ICONS.external;
        return `<a class="social-chip" href="${escapeHtml(href)}"${attrs}>${icon}<span>${escapeHtml(
          s.name
        )}</span></a>`;
      })
      .join("");

    document.getElementById("hero-socials").innerHTML = html;
    document.getElementById("contact-socials").innerHTML = html;
  }

  function renderAbout() {
    const paragraphs = state.about?.paragraphs || [];
    document.getElementById("about-paragraphs").innerHTML = paragraphs
      .map((text) => `<p>${escapeHtml(text)}</p>`)
      .join("");

    const highlights = state.about?.highlights || [];
    document.getElementById("about-highlights").innerHTML = highlights
      .map(
        (item) => `
        <div class="stat-card">
          <span class="stat-label">${escapeHtml(item.label)}</span>
          <span class="stat-value">${escapeHtml(item.value)}</span>
        </div>`
      )
      .join("");

    const pvContainer = document.getElementById("about-philosophy-vision");
    if (pvContainer) {
      const cards = [];
      if (state.about?.philosophy) {
        cards.push(
          `<article class="philosophy-card"><h3>My Philosophy</h3><p>&ldquo;${escapeHtml(
            state.about.philosophy
          )}&rdquo;</p></article>`
        );
      }
      if (state.about?.vision) {
        cards.push(
          `<article class="philosophy-card"><h3>My Vision</h3><p>${escapeHtml(
            state.about.vision
          )}</p></article>`
        );
      }
      pvContainer.innerHTML = cards.join("");
    }

    const beyondContainer = document.getElementById("about-beyond-code");
    if (beyondContainer) {
      const items = state.about?.beyondCode || [];
      beyondContainer.innerHTML = items.length
        ? `<h3 class="beyond-code-heading">Creative Work &amp; Side Interests</h3>
           <div class="beyond-code-grid">
             ${items
               .map(
                 (b) => `
               <article class="beyond-card">
                 <h4>${escapeHtml(b.title)}</h4>
                 <p>${escapeHtml(b.description)}</p>
               </article>`
               )
               .join("")}
           </div>`
        : "";
    }
  }

  function renderSkills() {
    const html = (state.skills || [])
      .map(
        (group) => `
        <article class="skill-card">
          <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
          <div class="skill-tags">
            ${(group.items || [])
              .map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`)
              .join("")}
          </div>
        </article>`
      )
      .join("");
    document.getElementById("skills-grid").innerHTML = html;
  }

  const search = document.getElementById("project-search");
  const clearFilters = document.getElementById("clear-projects");
  const walkthroughs = new Map([
    ["proj-tracepilot", [
      "Which service caused the slowdown?",
      "Open TracePilot.html from the repository in a browser. Compare the top suspect with the injected fault. In the bundled experiment, a missing index forced a table scan. TracePilot flagged Catalog DB, and rebuilding the index restored the faster lookup."
    ]],
    ["proj-context-war", [
      "Can one record change a verdict?",
      "In 01A, the final policy and two records establish eligibility. Choose Test without on R-22. The same Python rules now return insufficient information. Restore the packet to compare the evidence."
    ]],
    ["proj-shaadiseat", [
      "Where can a late guest sit?",
      "A spare chair may still be unsuitable for a guest who needs accessible seating. Follow a late RSVP in the synthetic guest list and check the revised table assignments against capacity and accessibility requirements."
    ]]
  ]);

  function walkthrough(id) {
    if (!walkthroughs.has(id)) return "";
    const [question, explanation] = walkthroughs.get(id);
    return `<details class="walkthrough">
      <summary>${escapeHtml(question)}</summary>
      <p>${escapeHtml(explanation)}</p>
    </details>`;
  }

  function renderProjects() {
    const projects = state.projects || [];
    const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
    if (!categories.includes(activeCategory)) activeCategory = "All";

    const filterBar = document.getElementById("project-filters");
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          data-category="${escapeHtml(cat)}"
          aria-pressed="${cat === activeCategory ? "true" : "false"}"
        >
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    const query = search.value.trim().toLowerCase();
    const terms = query.split(/\s+/);
    const filtered = projects.filter((project) => {
      if (activeCategory !== "All" && project.category !== activeCategory) return false;
      const fields = [project.title, project.category, project.description, project.year, ...(project.tech || [])];
      const text = fields.join(" ").toLowerCase();
      return terms.every((term) => text.includes(term));
    });
    clearFilters.hidden = !query && activeCategory === "All";
    document.getElementById("project-count").textContent = `${filtered.length} of ${projects.length} projects`;

    const grid = document.getElementById("projects-grid");
    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color: var(--text-secondary);">No matches. Try another keyword or clear the filters.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((proj, idx) => {
        const githubHref = safeUrl(proj.githubUrl);
        const liveHref = safeUrl(proj.liveUrl);
        const linkCount = (githubHref ? 1 : 0) + (liveHref ? 1 : 0);
        const bannerBg = proj.accent || ACCENTS[idx % ACCENTS.length];

        return `
        <article class="project-card">
          <div class="project-banner" style="background: ${escapeHtml(bannerBg)};">
            <span class="project-badge">${escapeHtml(proj.category || "Project")}</span>
            ${proj.year ? `<span class="project-year">${escapeHtml(proj.year)}</span>` : ""}
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
            <div class="project-tech">
              ${(proj.tech || [])
                .map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`)
                .join("")}
            </div>
            ${walkthrough(proj.id)}
            <div class="project-links ${linkCount === 1 ? "single-link" : ""}">
              ${
                githubHref
                  ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(
                      githubHref
                    )}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>GitHub Repo</span></a>`
                  : ""
              }
              ${
                liveHref
                  ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(
                      liveHref
                    )}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Live Website</span></a>`
                  : ""
              }
              ${
                linkCount === 0
                  ? `<span class="project-private-note">Concept / Private Project</span>`
                  : ""
              }
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderEditorProjectList() {
    const list = document.getElementById("editor-project-list");
    if (!list) return;
    const projects = state.projects || [];
    if (projects.length === 0) {
      list.innerHTML = `<li class="editor-project-item"><span>No projects added yet.</span></li>`;
      return;
    }

    list.innerHTML = projects
      .map(
        (proj, index) => `
        <li class="editor-project-item">
          <div>
            <strong>${escapeHtml(proj.title)}</strong>
            <span>${escapeHtml(proj.category || "Project")} &middot; ${escapeHtml(
          proj.githubUrl || proj.liveUrl || ""
        )}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm danger-text" data-delete-index="${index}">
            Remove
          </button>
        </li>`
      )
      .join("");
  }

  function populateProfileForm() {
    const form = document.getElementById("edit-profile-form");
    if (!form) return;
    form.elements.name.value = state.profile.name || "";
    form.elements.role.value = state.profile.role || "";
    form.elements.location.value = state.profile.location || "";
    form.elements.email.value = state.profile.email || "";
    form.elements.tagline.value = state.profile.tagline || "";
    form.elements.aboutText.value = (state.about?.paragraphs || []).join("\n\n");

    const gh = (state.socials || []).find((s) => s.icon === "github");
    const li = (state.socials || []).find((s) => s.icon === "linkedin");
    form.elements.githubProfile.value = gh ? gh.url : "";
    form.elements.linkedinProfile.value = li ? li.url : "";
  }

  let revealObserver = null;

  function observeReveals() {
    const targets = document.querySelectorAll(
      ".section-header, .about-text, .stat-card, .philosophy-card, .beyond-card, .skill-card, .project-card, .contact-card"
    );

    targets.forEach((el, idx) => {
      el.classList.add("reveal");
      if (el.classList.contains("about-text")) {
        el.classList.add("reveal-left");
      } else if (el.classList.contains("stat-card")) {
        el.classList.add("reveal-right");
      } else if (el.classList.contains("contact-card")) {
        el.classList.add("reveal-scale");
      }
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 85}ms`);
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
      );
    }

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function initCardTilt() {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.querySelectorAll(".project-card, .skill-card").forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      card.addEventListener("mousemove", (e) => {
        if (!card.classList.contains("is-visible")) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(
          2
        )}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    const header = document.getElementById("site-header");
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle("scrolled", scrollTop > 20);
      }
      if (bar) {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function renderMarquee() {
    const track = document.getElementById("tech-marquee");
    if (!track) return;
    const allItems = (state.skills || []).flatMap((g) => g.items || []);
    const items = allItems.length ? allItems : ["Python", "React", "Next.js", "Three.js", "Vercel"];
    const groupHtml = items
      .map(
        (item) =>
          `<span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span><span>${escapeHtml(
            item
          )}</span></span>`
      )
      .join("");
    track.innerHTML = groupHtml + groupHtml;
  }

  function renderManifesto() {
    const el = document.getElementById("manifesto-text");
    const sub = document.getElementById("manifesto-sub");
    if (!el) return;
    const quote =
      state.about?.philosophy ||
      "I don't just want to learn how technology works. I want to build things with it.";
    const words = quote.split(/\s+/).filter(Boolean);
    el.innerHTML = words
      .map((w) => `<span class="manifesto-word">${escapeHtml(w)}</span>`)
      .join(" ");
    if (sub) {
      sub.textContent = state.about?.vision || "";
    }
  }

  function initManifestoScroll() {
    const section = document.getElementById("manifesto");
    const words = Array.from(document.querySelectorAll(".manifesto-word"));
    if (!section || words.length === 0) return;

    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      words.forEach((w) => w.classList.add("filled"));
      return;
    }

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.22;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const filledCount = Math.round(progress * words.length);
      words.forEach((w, idx) => {
        w.classList.toggle("filled", idx < filledCount);
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initScrambleRole() {
    const el = document.querySelector("[data-scramble]");
    if (!el) return;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const finalText = el.textContent;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/|+";
    let frame = 0;
    const totalFrames = 26;
    const interval = setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * finalText.length);
      el.textContent = finalText
        .split("")
        .map((ch, i) => {
          if (ch === " " || i < revealCount) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      if (frame >= totalFrames) {
        clearInterval(interval);
        el.textContent = finalText;
      }
    }, 28);
  }

  function initMagneticButtons() {
    if (
      window.innerWidth < 1024 ||
      (window.matchMedia && window.matchMedia("(hover: none)").matches) ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }
    document.querySelectorAll(".magnetic").forEach((btn) => {
      if (btn.dataset.magBound === "true") return;
      btn.dataset.magBound = "true";
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function renderAll() {
    renderProfile();
    renderSocials();
    renderMarquee();
    renderManifesto();
    renderAbout();
    renderSkills();
    renderProjects();
    renderEditorProjectList();
    observeReveals();
    initCardTilt();
    initMagneticButtons();
  }

  /* ========================================================================
     Editor Modal & Interactions
     ======================================================================== */
  function openModal(initialTabId) {
    const modal = document.getElementById("editor-modal");
    populateProfileForm();
    renderEditorProjectList();
    if (initialTabId) switchTab(initialTabId);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("editor-modal");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.id === tabId;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  }

  function generateConfigFileContent() {
    return `/**\n * PORTFOLIO DATA CONFIGURATION\n * Generated from the Portfolio Customizer\n */\n\nwindow.PORTFOLIO_DATA = ${JSON.stringify(
      state,
      null,
      2
    )};\n`;
  }

  function bindEvents() {
    // Mobile menu
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    function refreshResults() {
      renderProjects();
      // Show matches immediately while typing, without replaying the entrance animation.
      document.querySelectorAll(".project-card").forEach((card) => card.classList.add("is-visible"));
      initCardTilt();
    }
    search.addEventListener("input", refreshResults);
    clearFilters.addEventListener("click", () => {
      activeCategory = "All";
      search.value = "";
      refreshResults();
      search.focus();
    });

    // Project category filtering
    document.getElementById("project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.dataset.category || "All";
      refreshResults();
      document.querySelector('#project-filters [aria-pressed="true"]').focus({ preventScroll: true });
    });

    // Copy email
    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(state.profile.email);
        showToast(`Copied ${state.profile.email} to clipboard`);
      } catch {
        showToast(`Email: ${state.profile.email}`);
      }
    });

    // Modal open/close (only enabled in ?edit=true mode)
    const openEditorBtn = document.getElementById("open-editor-btn");
    const addProjectInlineBtn = document.getElementById("add-project-inline-btn");
    if (IS_EDIT_MODE) {
      if (openEditorBtn) {
        openEditorBtn.hidden = false;
        openEditorBtn.addEventListener("click", () => openModal("tab-projects"));
      }
      if (addProjectInlineBtn) {
        addProjectInlineBtn.hidden = false;
        addProjectInlineBtn.addEventListener("click", () => openModal("tab-projects"));
      }
    } else {
      const modal = document.getElementById("editor-modal");
      if (modal) modal.remove();
    }
    document.getElementById("close-editor-btn")?.addEventListener("click", closeModal);

    document.getElementById("editor-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "editor-modal") closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (IS_EDIT_MODE) closeModal();
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    if (!IS_EDIT_MODE) return;

    // Modal tabs
    document.querySelector(".modal-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });

    // Add Project Form
    document.getElementById("add-project-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const title = form.elements.title.value.trim();
      const category = form.elements.category.value.trim() || "Project";
      const year = form.elements.year.value.trim() || String(new Date().getFullYear());
      const tech = form.elements.tech.value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const githubUrl = form.elements.githubUrl.value.trim();
      const liveUrl = form.elements.liveUrl.value.trim();
      const description = form.elements.description.value.trim();

      state.projects.unshift({
        id: `proj-${Date.now()}`,
        title,
        category,
        year,
        featured: true,
        description,
        tech,
        githubUrl,
        liveUrl,
        accent: ACCENTS[state.projects.length % ACCENTS.length],
      });

      activeCategory = "All";
      search.value = "";
      saveState();
      renderAll();
      form.reset();
      form.elements.year.value = String(new Date().getFullYear());
      showToast(`Added "${title}" to your portfolio`);
    });

    // Remove Project
    document.getElementById("editor-project-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-delete-index]");
      if (!btn) return;
      const index = Number(btn.dataset.deleteIndex);
      if (Number.isInteger(index) && index >= 0 && index < state.projects.length) {
        const removed = state.projects.splice(index, 1)[0];
        saveState();
        renderAll();
        showToast(`Removed "${removed.title}"`);
      }
    });

    // Edit Profile Form
    document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();

      state.profile.name = name;
      state.profile.initials = getInitials(name);
      state.profile.role = form.elements.role.value.trim();
      state.profile.location = form.elements.location.value.trim();
      state.profile.email = email;
      state.profile.tagline = form.elements.tagline.value.trim();

      const paragraphs = form.elements.aboutText.value
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      if (paragraphs.length > 0) {
        state.about.paragraphs = paragraphs;
      }

      const ghUrl = form.elements.githubProfile.value.trim();
      const liUrl = form.elements.linkedinProfile.value.trim();
      state.socials = (state.socials || []).map((s) => {
        if (s.icon === "github" && ghUrl) return { ...s, url: ghUrl };
        if (s.icon === "linkedin" && liUrl) return { ...s, url: liUrl };
        if (s.icon === "mail" && email) return { ...s, url: `mailto:${email}` };
        return s;
      });

      saveState();
      renderAll();
      showToast("Profile & bio updated");
    });

    // Export / Download config
    document.getElementById("download-config-btn").addEventListener("click", () => {
      const blob = new Blob([generateConfigFileContent()], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "portfolio-data.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded portfolio-data.js");
    });

    document.getElementById("copy-config-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(generateConfigFileContent());
        showToast("Copied portfolio-data.js to clipboard");
      } catch {
        showToast("Could not copy automatically — please use Download instead");
      }
    });

    document.getElementById("reset-data-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = clone(window.PORTFOLIO_DATA || {});
      renderAll();
      populateProfileForm();
      showToast("Reset to default portfolio-data.js");
    });
  }

  initTheme();
  renderAll();
  bindEvents();
  initScrollProgress();
  initManifestoScroll();
  initScrambleRole();
})();
