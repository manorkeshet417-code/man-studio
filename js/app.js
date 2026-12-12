// =========================================================
//  MAN STUDIO — shared layout, effects and page logic
// =========================================================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PAGE = document.body.dataset.page;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICONS = {
  discord: '<path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.8 19.8 0 0 0 6 3l1.3-2.1a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1L18 21a19.7 19.7 0 0 0 6-3c.5-5.1-.8-9.6-3.7-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/>',
  youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/>',
  songs: '<path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6Z"/>',
  x: '<path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z"/>',
  itch: '<path d="M3.1 1.5C2 2.2 0 4.5 0 5.1v1c0 1.3 1.2 2.4 2.3 2.4 1.3 0 2.4-1.1 2.4-2.4 0 1.3 1 2.4 2.3 2.4 1.3 0 2.3-1.1 2.3-2.4 0 1.3 1.1 2.4 2.4 2.4h.1c1.3 0 2.4-1.1 2.4-2.4 0 1.3 1 2.4 2.3 2.4s2.3-1.1 2.3-2.4c0 1.3 1.1 2.4 2.4 2.4C22.8 8.5 24 7.4 24 6.1v-1c0-.6-2-2.9-3.1-3.6-3.4-.1-5.7-.1-8.9-.1S6.4 1.4 3.1 1.5Zm4.5 9.8c.9 0 1.7 0 2.6 1 .8-.1 1.6-.1 2.4-.1.8 0 1.6 0 2.4.1 1-1 1.7-1 2.6-1 .4 0 2.2 0 3.4 3.5l1.3 4.8c1 3.6-.3 3.7-1.9 3.7-2.4-.1-3.7-1.8-3.7-3.5a29 29 0 0 1-4.1.3c-1.4 0-2.8-.1-4.1-.3 0 1.7-1.3 3.4-3.7 3.5-1.6 0-2.9-.1-1.9-3.7l1.3-4.8c1.2-3.5 3-3.5 3.4-3.5ZM12 13.9l-2.5 2.3 2 .1v1.8l.5.1.5-.1v-1.8l2-.1-2.5-2.3Z"/>',
  msstore: '<path d="M1 1h10.5v10.5H1zM12.5 1H23v10.5H12.5zM1 12.5h10.5V23H1zM12.5 12.5H23V23H12.5z"/>',
  mail: '<path d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm10 8.2L3.6 6H3v.9l9 6.6 9-6.6V6h-.6L12 12.2Z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

// ---------- Layout ----------
const NAV = [
  ["index.html", "Home", "home"],
  ["games.html", "Games", "games"],
  ["universe.html", "Universe", "universe"],
  ["roadmap.html", "Roadmap", "roadmap"],
  ["about.html", "About", "about"],
];

function renderLayout() {
  const header = document.createElement("header");
  header.className = "nav";
  header.innerHTML = `
    <a class="brand" href="index.html"><img src="assets/logo-icon.webp" alt="" width="40" height="40"><span>MAN <em>studio</em></span></a>
    <button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="nav-links">
      ${NAV.map(([h, t, p]) => `<a href="${h}" class="${p === PAGE || (PAGE === "game" && p === "games") ? "active" : ""}">${t}</a>`).join("")}
      <a href="contact.html" class="btn btn-small ${PAGE === "contact" ? "active" : ""}">${icon("discord")} Community</a>
    </nav>`;
  document.body.prepend(header);

  const fx = document.createElement("div");
  fx.innerHTML = `<div class="bg-grid" aria-hidden="true"></div><canvas id="stars" aria-hidden="true"></canvas><div class="cursor-glow" aria-hidden="true"></div><div class="scroll-bar" aria-hidden="true"></div>`;
  document.body.prepend(...fx.children);

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html"><img src="assets/logo-icon.webp" alt="" width="36" height="36"><span>MAN <em>studio</em>™</span></a>
        <p class="footer-tag">Independent games. Free to play. <br>Rush into the future.</p>
        <div class="footer-socials">
          ${["discord", "youtube", "x", "itch", "msstore"].map((k) => `<a href="${SOCIALS[k]}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`).join("")}
        </div>
      </div>
      <div><h4>Explore</h4>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="contact.html">Community</a></div>
      <div><h4>Top games</h4>${GAMES.filter((g) => g.featured).map((g) => `<a href="game.html?id=${g.id}">${esc(g.title)}</a>`).join("")}</div>
      <div><h4>Contact</h4><a href="mailto:${SOCIALS.email}">${SOCIALS.email}</a><a href="${SOCIALS.discord}" target="_blank" rel="noopener">Discord server</a><a href="${SOCIALS.itch}" target="_blank" rel="noopener">itch.io</a></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Man Studio™. All rights reserved.</span><a href="#" onclick="scrollTo({top:0});return false">Back to top ↑</a></div>`;
  document.body.append(footer);

  const toggle = $(".nav-toggle"), links = $(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20), { passive: true });
}

// ---------- Effects ----------
function starfield() {
  const cv = $("#stars"), ctx = cv.getContext("2d");
  let stars = [], mx = 0, my = 0;
  const resize = () => {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    stars = Array.from({ length: Math.round(innerWidth / 8) }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height, z: Math.random() * 0.9 + 0.1,
      t: Math.random() * 6.3,
      c: Math.random() < 0.15 ? "255,62,201" : Math.random() < 0.3 ? "43,228,255" : "255,255,255",
    }));
  };
  addEventListener("mousemove", (e) => { mx = (e.clientX / innerWidth - 0.5); my = (e.clientY / innerHeight - 0.5); });
  const draw = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const s of stars) {
      s.t += 0.02; s.y += s.z * 0.35;
      if (s.y > cv.height) { s.y = 0; s.x = Math.random() * cv.width; }
      const x = s.x - mx * 40 * s.z * devicePixelRatio, y = s.y - my * 40 * s.z * devicePixelRatio;
      ctx.fillStyle = `rgba(${s.c},${0.35 + Math.sin(s.t) * 0.3})`;
      ctx.beginPath(); ctx.arc(x, y, s.z * 1.6 * devicePixelRatio, 0, 6.3); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  resize(); addEventListener("resize", resize);
  if (!reduceMotion) draw();
}

function cursorGlow() {
  const g = $(".cursor-glow");
  if (matchMedia("(hover: none)").matches) return g.remove();
  addEventListener("mousemove", (e) => { g.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; g.style.opacity = 1; });
}

function scrollProgress() {
  const bar = $(".scroll-bar");
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener("scroll", upd, { passive: true }); upd();
}

function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
}

function tilt(root = document) {
  if (matchMedia("(hover: none)").matches || reduceMotion) return;
  $$("[data-tilt]", root).forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      el.style.setProperty("--mx", `${(x + 0.5) * 100}%`); el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });
}

function pageTransitions() {
  document.body.classList.add("loaded");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith(".html") && url.pathname !== "/") return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (location.href = a.href), 280);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });
}

function counters() {
  $$("[data-count]").forEach((el) => {
    const target = +el.dataset.count; let n = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 1000 / target); };
      step();
    });
    io.observe(el);
  });
}

// ---------- Shared components ----------
function thumbHTML(src, alt) {
  return src
    ? `<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=ph>'+this.alt+'</div>'">`
    : `<div class="ph">${esc(alt)}</div>`;
}

function gameCard(g) {
  return `
    <a class="game reveal" href="game.html?id=${g.id}" data-tilt data-status="${g.status}" data-groups="${g.groups.join(" ")}" data-title="${esc(g.title.toLowerCase())}">
      <div class="thumb">
        <span class="badge ${g.status}">${g.status === "released" ? "Out now" : "In development"}</span>
        ${thumbHTML(g.cover, g.title)}
        <span class="thumb-cta">View game →</span>
      </div>
      <div class="game-body">
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.tagline)}</p>
        <div class="tags"><span>${esc(g.genre)}</span>${g.platforms.slice(0, 2).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
    </a>`;
}

function universeCard(u) {
  return `
    <a class="ucard reveal" href="${u.url}" target="_blank" rel="noopener" data-tilt>
      <div class="ucard-media">${u.img ? `<img src="${u.img}" alt="" loading="lazy">` : `<span class="ucard-icon">${u.icon}</span>`}</div>
      <div class="ucard-body"><span class="pill">${esc(u.tag)}</span><h3>${esc(u.title)}</h3><p>${esc(u.desc)}</p><span class="link-arrow">Visit ↗</span></div>
    </a>`;
}

function lightbox(images) {
  let lb = $(".lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lb-close" aria-label="Close">✕</button><button class="lb-prev" aria-label="Previous">‹</button><img alt=""><button class="lb-next" aria-label="Next">›</button>`;
    document.body.append(lb);
  }
  let i = 0;
  const img = $("img", lb);
  const show = (n) => { i = (n + images.length) % images.length; img.src = images[i]; };
  const close = () => lb.classList.remove("open");
  $(".lb-close", lb).onclick = close;
  $(".lb-prev", lb).onclick = () => show(i - 1);
  $(".lb-next", lb).onclick = () => show(i + 1);
  lb.onclick = (e) => { if (e.target === lb) close(); };
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  return (n) => { show(n); lb.classList.add("open"); };
}

// ---------- Pages ----------
const pages = {
  home() {
    $("#featured-games").innerHTML = GAMES.filter((g) => g.featured).map(gameCard).join("");
    $("#home-universe").innerHTML = UNIVERSE.filter((u) => u.img).slice(0, 3).map(universeCard).join("");
    $("[data-count='games']").dataset.count = GAMES.length;
    $("[data-count='released']").dataset.count = GAMES.filter((g) => g.status === "released").length;
    $("#next-up").innerHTML = ROADMAP.filter((r) => !r.done).slice(0, 3).map((r) => `
      <li class="reveal"><span class="date">${esc(r.date)}</span><b>${esc(r.title)}</b><p>${esc(r.text)}</p></li>`).join("");
    stroopGame();
    typeWriter();
  },

  games() {
    const grid = $("#game-grid");
    grid.innerHTML = GAMES.map(gameCard).join("");
    const state = { filter: new URLSearchParams(location.search).get("filter") || "all", q: "" };
    const apply = () => {
      let shown = 0;
      $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.filter === state.filter));
      $$(".game", grid).forEach((el) => {
        const f = state.filter;
        const ok = (f === "all" || el.dataset.status === f || el.dataset.groups.split(" ").includes(f)) && el.dataset.title.includes(state.q);
        el.classList.toggle("hidden", !ok);
        if (ok) { shown++; el.classList.add("in"); }
      });
      $("#result-count").textContent = `${shown} game${shown === 1 ? "" : "s"}`;
      $("#empty").hidden = shown > 0;
    };
    $$(".chip").forEach((c) => c.addEventListener("click", () => { state.filter = c.dataset.filter; apply(); }));
    $("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); apply(); });
    apply();
  },

  game() {
    const id = new URLSearchParams(location.search).get("id");
    const g = GAMES.find((x) => x.id === id);
    const root = $("#game-page");
    if (!g) {
      root.innerHTML = `<section class="section center"><h1 class="glitch" data-text="404">404</h1><p class="lead">That game doesn't exist (yet).</p><a class="btn" href="games.html">Browse all games</a></section>`;
      return;
    }
    document.title = `${g.title} — Man Studio™`;
    const shots = g.shots.length ? g.shots : g.cover ? [g.cover] : [];
    const related = GAMES.filter((x) => x.id !== g.id && (g.series ? x.series === g.series : x.groups.some((k) => g.groups.includes(k)))).slice(0, 3);
    const more = related.length ? related : GAMES.filter((x) => x.id !== g.id && x.featured).slice(0, 3);
    root.innerHTML = `
      <section class="game-hero">
        <div class="game-hero-bg" style="${g.cover ? `background-image:url('${g.cover}')` : ""}"></div>
        <div class="game-hero-inner">
          <a href="games.html" class="back">← All games</a>
          <span class="badge ${g.status}">${g.status === "released" ? "Out now · Free" : "In development"}</span>
          <h1>${esc(g.title)}</h1>
          <p class="lead">${esc(g.tagline)}</p>
          <div class="hero-cta">
            <a class="btn btn-lg" href="${ITCH + g.id}" target="_blank" rel="noopener">${g.status === "released" ? "▶ Play free on itch.io" : "Follow on itch.io"}</a>
            <a class="btn btn-ghost" href="${SOCIALS.discord}" target="_blank" rel="noopener">${icon("discord")} Discuss on Discord</a>
          </div>
        </div>
      </section>
      <section class="section game-layout">
        <div class="game-main">
          ${shots.length ? `<div class="gallery">
            <button class="gallery-main" data-i="0">${thumbHTML(shots[0], g.title)}<span class="zoom">⤢</span></button>
            ${shots.length > 1 ? `<div class="gallery-thumbs">${shots.map((s, i) => `<button data-i="${i}" class="${i ? "" : "active"}"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
          </div>` : `<div class="gallery-main ph-big"><div class="ph">${esc(g.title)}</div></div>`}
          <h2>About the game</h2>
          ${g.about.map((p) => `<p>${esc(p)}</p>`).join("")}
          <h2>Features</h2>
          <ul class="features">${g.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
        <aside class="game-side">
          <div class="info-card">
            <dl>
              <dt>Status</dt><dd>${g.status === "released" ? "Released" : "In development"}</dd>
              <dt>Release</dt><dd>${esc(g.released)}</dd>
              <dt>Genre</dt><dd>${esc(g.genre)}</dd>
              <dt>Engine</dt><dd>${esc(g.engine)}</dd>
              <dt>Platforms</dt><dd>${g.platforms.map(esc).join(", ")}</dd>
              <dt>Price</dt><dd class="free">Free</dd>
              <dt>Developer</dt><dd>Man Studio™</dd>
            </dl>
            <a class="btn btn-block" href="${ITCH + g.id}" target="_blank" rel="noopener">Get it on itch.io ↗</a>
            <button class="btn btn-ghost btn-block" id="share">Copy link</button>
          </div>
        </aside>
      </section>
      <section class="section">
        <div class="section-head"><p class="eyebrow">Keep playing</p><h2>More like this</h2></div>
        <div class="grid">${more.map(gameCard).join("")}</div>
      </section>`;

    if (shots.length) {
      const open = lightbox(shots);
      const main = $(".gallery-main");
      main.addEventListener("click", () => open(+main.dataset.i));
      $$(".gallery-thumbs button").forEach((b) => b.addEventListener("click", () => {
        $$(".gallery-thumbs button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        main.dataset.i = b.dataset.i;
        $("img", main).src = shots[+b.dataset.i];
      }));
    }
    $("#share").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(location.href); e.target.textContent = "Link copied ✓"; }
      catch { e.target.textContent = location.href; }
    });
  },

  universe() {
    $("#universe-grid").innerHTML = UNIVERSE.map(universeCard).join("");
  },

  roadmap() {
    $("#timeline").innerHTML = ROADMAP.map((r) => `
      <li class="tl-item reveal ${r.done ? "done" : "next"}">
        <span class="tl-dot"></span>
        <div class="tl-card"><span class="date">${esc(r.date)}</span><span class="pill ${r.done ? "" : "pill-pink"}">${r.done ? "Shipped" : "Coming"}</span>
          <h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>
      </li>`).join("");
    countdown();
  },

  about() {
    $("[data-count='games']").dataset.count = GAMES.length;
  },

  contact() {
    const list = [
      ["discord", "Discord", "Official server", SOCIALS.discord, "#5865f2"],
      ["youtube", "YouTube", "@manstudio11", SOCIALS.youtube, "#ff0033"],
      ["songs", "Man Studio Songs", "Music on YouTube", SOCIALS.songs, "#ff3ec9"],
      ["x", "X / Twitter", "@ManStudioReal", SOCIALS.x, "#ffffff"],
      ["itch", "itch.io", "All our games", SOCIALS.itch, "#fa5c5c"],
      ["msstore", "Microsoft Store", "Man Studio publisher", SOCIALS.msstore, "#0a84ff"],
    ];
    $("#socials-grid").innerHTML = list.map(([k, t, s, u, h]) => `
      <a class="social-card reveal" href="${u}" target="_blank" rel="noopener" style="--h:${h}">${icon(k)}<div><b>${t}</b><small>${s}</small></div></a>`).join("");
    $("#copy-email").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(SOCIALS.email); e.target.textContent = "Copied ✓"; } catch {}
    });
  },
};

// ---------- Home extras ----------
function typeWriter() {
  const el = $("#typer");
  if (!el) return;
  const words = ["fast.", "colorful.", "terrifying.", "free.", "ours."];
  let w = 0, c = 0, del = false;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 95);
  };
  tick();
}

// A tiny in-browser taste of Color Under Pressure
function stroopGame() {
  const COLORS = [
    ["RED", "#ff2d2d"], ["BLUE", "#4058ff"], ["GREEN", "#2ee68a"], ["YELLOW", "#ffd93b"], ["PINK", "#ff3ec9"], ["CYAN", "#2be4ff"],
  ];
  const box = $("#stroop");
  const word = $(".s-word", box), btns = $(".s-buttons", box), scoreEl = $(".s-score", box),
    timeEl = $(".s-time", box), bestEl = $(".s-best", box), overlay = $(".s-overlay", box), bar = $(".s-bar i", box);
  let score = 0, time = 0, ink = 0, timer = null, streak = 0;
  let best = +localStorage.getItem("ms-stroop-best") || 0;
  bestEl.textContent = best;

  const pick = (n) => Math.floor(Math.random() * n);
  function next() {
    const opts = [...COLORS].sort(() => Math.random() - 0.5).slice(0, 4);
    const inkC = opts[pick(4)];
    let text = opts[pick(4)];
    if (text === inkC && Math.random() < 0.7) text = opts.find((o) => o !== inkC);
    ink = inkC[0];
    word.textContent = text[0];
    word.style.color = inkC[1];
    word.style.textShadow = `0 0 24px ${inkC[1]}`;
    word.classList.remove("pop"); void word.offsetWidth; word.classList.add("pop");
    btns.innerHTML = opts.map(([n, c]) => `<button data-c="${n}" style="--c:${c}">${n}</button>`).join("");
  }
  function end() {
    clearInterval(timer); timer = null;
    if (score > best) { best = score; localStorage.setItem("ms-stroop-best", best); bestEl.textContent = best; }
    overlay.innerHTML = `<h3>Time's up!</h3><p class="s-final">${score}</p><p>${score >= 20 ? "Under pressure? Not you. 🔥" : score >= 10 ? "Not bad — the real game is harder." : "The colors got you. Try again!"}</p>
      <div class="hero-cta"><button class="btn s-start">Play again</button><a class="btn btn-ghost" href="game.html?id=color-under-pressure">Get the full game</a></div>`;
    overlay.hidden = false;
  }
  function start() {
    score = 0; time = 20; streak = 0;
    scoreEl.textContent = 0; timeEl.textContent = time; bar.style.transform = "scaleX(1)";
    overlay.hidden = true; next();
    timer = setInterval(() => {
      time--; timeEl.textContent = time; bar.style.transform = `scaleX(${time / 20})`;
      if (time <= 0) end();
    }, 1000);
  }
  btns.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || !timer) return;
    if (b.dataset.c === ink) { streak++; score += streak >= 5 ? 2 : 1; box.classList.add("good"); }
    else { streak = 0; time = Math.max(0, time - 2); timeEl.textContent = time; box.classList.add("bad"); }
    scoreEl.textContent = score;
    setTimeout(() => box.classList.remove("good", "bad"), 180);
    next();
  });
  overlay.addEventListener("click", (e) => { if (e.target.closest(".s-start")) start(); });
  document.addEventListener("keydown", (e) => {
    if (!timer || !/^[1-4]$/.test(e.key)) return;
    btns.children[+e.key - 1]?.click();
  });
}

function countdown() {
  const el = $("#countdown");
  if (!el) return;
  const target = new Date(el.dataset.target).getTime();
  const upd = () => {
    let d = Math.max(0, target - Date.now());
    const parts = [86400000, 3600000, 60000, 1000].map((u) => { const v = Math.floor(d / u); d -= v * u; return v; });
    $$("b", el).forEach((b, i) => (b.textContent = String(parts[i]).padStart(2, "0")));
  };
  upd(); setInterval(upd, 1000);
}

// ---------- Boot ----------
renderLayout();
pages[PAGE]?.();
starfield();
cursorGlow();
scrollProgress();
counters();
reveals();
tilt();
pageTransitions();
