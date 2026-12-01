/* =========================================================
   EDIT THESE TO UPDATE YOUR INFO
   ========================================================= */
const CONFIG = {
  email: "YOUR.EMAIL@udmercy.edu",                       // <- put your email here
  linkedin: "https://www.linkedin.com/in/elizabethcret", // <- check this is your LinkedIn link
  resumePdf: "docs/Elizabeth-Cret-Resume.pdf"            // <- add your resume PDF with this name
};

const yt = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const unsplash = id => `https://images.unsplash.com/${id}?w=900&q=75&fm=jpg&fit=crop`;

/* ---------------- PROJECT DATA ---------------- */
const PROJECTS = {
  robot: {
    tag: "Published Research",
    title: "Autonomous Color Tracking Robot",
    cover: ["img/robot-1414.jpg"], focus: "center 60%",
    photos: ["img/robot-1414.jpg","img/robot-2118.jpg","img/robot-2109.jpg","img/robot-2120.jpg","img/robot-2106.jpg","img/robot-2107.jpg","img/robot-4410.jpg","img/robot-4442.jpg"],
    text: [
      "A team built autonomous robot that uses a Pixy camera to find and follow a colored object while its sensors detect and steer around obstacles.",
      "We designed the system using cameras, sensors, and op amp circuits, tested it in real conditions, and presented it at the University of Detroit Mercy Celebration of Scholarly Achievement."
    ],
    skills: ["Pixy Camera", "Sensors", "Op Amp Circuits", "Obstacle Avoidance", "Team Build"],
    links: [
      { label: "Project Report", href: "docs/robot-report.pdf" },
      { label: "Research Poster", href: "docs/robot-poster.pdf" },
      { label: "Watch the Build", yt: "atBzeLlhx5w" },
      { label: "Watch the Short", yt: "pQxVRFRTPB4" }
    ]
  },
  lidar: {
    tag: "Published Research",
    title: "LiDAR Distance Gauge",
    cover: ["img/lidar-4766.jpg"], focus: "center 55%",
    photos: ["img/lidar-4766.jpg","img/lidar-6609.jpg","img/lidar-4487.jpg","img/lidar-4480.jpg"],
    text: [
      "A real time distance gauge built entirely in hardware on an FPGA using SystemVerilog, with no microprocessor. A LiDAR sensor measures how far away an object is, and a stepper motor moves a dashboard style needle to show the distance.",
      "I designed the full system, from sensing to signal processing to motor control. This project was presented at the 13th Annual Engineering and Science Research Symposium at the University of Detroit Mercy."
    ],
    skills: ["FPGA", "SystemVerilog", "LiDAR", "Stepper Motor", "Digital Logic"],
    links: [
      { label: "Project Report", href: "docs/lidar-report.pdf" },
      { label: "Research Poster", href: "docs/lidar-poster.pdf" },
      { label: "Watch the Build", yt: "Ijverfn19rY" },
      { label: "Watch the Short", yt: "JHIeUcpObJM" }
    ]
  },
  lamp: {
    tag: "Embedded Systems",
    title: "Self Adjusting Constant Brightness Lamp",
    cover: ["img/lamp-1620.jpg"], focus: "center 55%",
    photos: ["img/lamp-1620.jpg","img/lamp-1618.jpg","img/lamp-1615.jpg"],
    text: [
      "A smart lamp that senses the light in the room and automatically adjusts its own output to keep the brightness constant.",
      "I used a light sensor and a feedback control loop so the lamp responds smoothly as the room gets brighter or darker."
    ],
    skills: ["Arduino", "Light Sensor", "Feedback Control"],
    links: [
      { label: "Watch the Video", yt: "iTQbIz9Qekk" }
    ]
  },
  photobooth: {
    tag: "Hardware and Software",
    title: "Photobooth",
    cover: [],            // <- add a photo here, like "img/photobooth-1.jpg"
    photos: [],           // <- add all photobooth photos here
    text: [
      "An interactive photobooth that captures photos at the press of a button.",
      "This project brought together hardware, a camera, and programming to create something fun and easy for anyone to use."
    ],
    skills: ["Hardware", "Camera", "Programming"],
    links: []             // <- add { label: "Watch the Video", yt: "VIDEO_ID" }
  },
  tuner: {
    tag: "Signal Processing",
    title: "String Instrument Tuner",
    cover: [],            // <- add a photo here
    photos: [],           // <- add all tuner photos here
    text: [
      "A tuner that listens to a string and shows how close it is to the right note."
    ],
    skills: ["Signal Processing", "Sensors"],
    links: []
  }
};

const CODE = [
  { title: "Adventure Game", img: unsplash("photo-1473163928189-364b2c4e1135"), desc: "A text based adventure where the player's choices decide the story.", url: "https://github.com/elcret/Adventure-Game" },
  { title: "Library Management System", img: unsplash("photo-1550399105-c4db5fb85c18"), desc: "A program for adding, finding, and checking out books.", url: "https://github.com/elcret/Library-Management-System" },
  { title: "Password Strength Checker", img: unsplash("photo-1592744254966-58c65cfd2e69"), desc: "Rates a password and explains how to make it stronger.", url: "https://github.com/elcret/Password-Strength-Checker" },
  { title: "Pig Game", img: unsplash("photo-1617527019968-052733f9cfe8"), desc: "The classic dice game where you decide when to roll and when to hold.", url: "https://github.com/elcret/Pig-Game" }
];

/* ---------------- HELPERS ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- CONFIG INTO PAGE ---------------- */
$("#emailLink").href = "mailto:" + CONFIG.email;
$("#emailLink").textContent = CONFIG.email;
$("#linkedinLink").href = CONFIG.linkedin;
$("#linkedinLink").textContent = CONFIG.linkedin.replace(/^https?:\/\/(www\.)?/, "");
$("#resumeLink").href = CONFIG.resumePdf;

/* ---------------- SPLIT HEADLINE ---------------- */
$$(".split").forEach(el => {
  el.innerHTML = el.dataset.text.split(" ")
    .map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join("");
});

/* ---------------- BUILD PROJECT CARDS ---------------- */
const hw = $("#grid-hardware");
["robot", "lidar", "lamp", "photobooth", "tuner"].forEach((key, i) => {
  const p = PROJECTS[key];
  const ready = p.cover.length > 0;
  const b = document.createElement(ready ? "button" : "div");
  b.className = "pcard" + (ready ? "" : " empty");
  if (ready) b.dataset.project = key;
  b.style.setProperty("--i", i);
  const img = ready
    ? `<img src="${p.cover[0]}" alt="${p.title}" style="object-position:${p.focus || "center"}">`
    : `<span class="ph"></span>`;
  b.innerHTML = `<div class="pimg">${img}</div>
    <div class="ptext"><span class="tag">${p.tag}</span><h3>${p.title}</h3>${ready ? `<span class="more">View Project <i>&rarr;</i></span>` : ""}</div>`;
  hw.appendChild(b);
});

const cg = $("#grid-code");
CODE.forEach((c, i) => {
  const a = document.createElement("a");
  a.className = "pcard codecard";
  a.href = c.url; a.target = "_blank"; a.rel = "noopener";
  a.style.setProperty("--i", i);
  a.innerHTML = `<div class="pimg"><img src="${c.img}" alt="" loading="lazy"></div>
    <div class="ptext"><h3>${c.title}</h3><p>${c.desc}</p><span class="more">View on GitHub <i>&rarr;</i></span></div>`;
  cg.appendChild(a);
});

/* ---------------- ROUTING / TABS ---------------- */
const views = $$(".view");
const nav = $(".nav");
const footer = $(".foot");
const tabLinks = $$("#tabs a");
const ink = $("#tabInk");

function moveInk(el, inkEl) {
  if (!el || !inkEl) return;
  inkEl.style.left = el.offsetLeft + "px";
  inkEl.style.width = el.offsetWidth + "px";
}

function go(id, push = true) {
  if (!document.getElementById(id)) id = "home";
  views.forEach(v => {
    const on = v.id === id;
    if (on && !v.classList.contains("on")) {
      // restart entry animations
      v.classList.remove("on"); void v.offsetWidth;
      v.scrollTop = 0;
    }
    v.classList.toggle("on", on);
  });
  tabLinks.forEach(a => a.classList.toggle("on", a.dataset.go === id));
  moveInk($(`#tabs a[data-go="${id}"]`), ink);
  const cream = $("#" + id).classList.contains("cream");
  nav.classList.toggle("light", cream);
  nav.classList.toggle("solid", !cream && id !== "home");
  footer.classList.toggle("on-cream", cream);
  footer.classList.toggle("hide", id === "home");
  $("#tabs").classList.remove("open");
  if (push) history.replaceState(null, "", "#" + id);
  if (id === "about") runCounters();
  setTimeout(() => (window.circuitBuilders || []).forEach(b => b()), 50);
  requestAnimationFrame(() => moveChipInk());
}

document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); go(g.dataset.go); }
});
window.addEventListener("hashchange", () => go(location.hash.slice(1), false));
window.addEventListener("resize", () => { moveInk($("#tabs a.on"), ink); moveChipInk(); });
$("#menuBtn").addEventListener("click", () => $("#tabs").classList.toggle("open"));

// keyboard: left / right arrows move between tabs
document.addEventListener("keydown", e => {
  if ($("#modal").classList.contains("open") || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const ids = tabLinks.map(a => a.dataset.go);
  const cur = ids.indexOf((location.hash || "#home").slice(1));
  if (e.key === "ArrowRight" && cur < ids.length - 1) go(ids[cur + 1]);
  if (e.key === "ArrowLeft" && cur > 0) go(ids[cur - 1]);
});

/* ---------------- PROJECT FILTER CHIPS ---------------- */
const chipInk = $("#chipInk");
function moveChipInk() { moveInk($("#chips .chip.on"), chipInk); }
$$("#chips .chip").forEach(c => c.addEventListener("click", () => {
  $$("#chips .chip").forEach(x => x.classList.toggle("on", x === c));
  $$(".grid").forEach(g => {
    g.classList.remove("on"); void g.offsetWidth;
    g.classList.toggle("on", g.id === "grid-" + c.dataset.filter);
    $$(".pcard", g).forEach(card => { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; });
  });
  moveChipInk();
}));

/* ---------------- ABOUT TABS ---------------- */
$$("#aboutTabs button").forEach(b => b.addEventListener("click", () => {
  $$("#aboutTabs button").forEach(x => x.classList.toggle("on", x === b));
  $$(".ap").forEach(p => p.classList.toggle("on", p.id === b.dataset.a));
  if (b.dataset.a === "a2") runCounters();
}));

function runCounters() {
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count; let n = 0;
    el.textContent = "0";
    const t = setInterval(() => { n++; el.textContent = n; if (n >= end) clearInterval(t); }, 220);
  });
}

/* ---------------- MODAL ---------------- */
const modal = $("#modal");
const box = $(".modal-box");
const mc = $("#modalContent");
let slideTimer = null;

function openModal(html, cls = "") {
  mc.innerHTML = html;
  box.className = "modal-box " + cls;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  clearInterval(slideTimer);
  setTimeout(() => { mc.innerHTML = ""; }, 450);
}
modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function openProject(key) {
  const p = PROJECTS[key];
  const slides = p.photos.map((s, i) =>
    `<div class="m-slide ${i ? "" : "show"}"><div class="blur" style="background-image:url('${s}')"></div><img src="${s}" alt="${p.title} photo ${i + 1}"></div>`).join("");
  const dots = p.photos.map((_, i) => `<button class="${i ? "" : "on"}" data-i="${i}" aria-label="Photo ${i + 1}"></button>`).join("");
  const links = p.links.map(l => l.yt
    ? `<button data-play="${l.yt}">${l.label}<i>&#9654;</i></button>`
    : `<a href="${l.href}" target="_blank" rel="noopener">${l.label}<i>&nearr;</i></a>`).join("");

  openModal(`
    <div class="m-media">
      ${slides}
      <button class="m-arrow m-prev" aria-label="Previous">&#8592;</button>
      <button class="m-arrow m-next" aria-label="Next">&#8594;</button>
      <div class="m-dots">${dots}</div>
      <div class="m-video"></div>
    </div>
    <div class="m-info">
      <span class="tag">${p.tag}</span>
      <h3>${p.title}</h3>
      ${p.text.map(t => `<p>${t}</p>`).join("")}
      <div class="skills">${p.skills.map(s => `<span>${s}</span>`).join("")}</div>
      <div class="m-links">${links}</div>
    </div>`);

  let i = 0;
  const sl = $$(".m-slide", mc), dt = $$(".m-dots button", mc);
  const show = n => {
    i = (n + sl.length) % sl.length;
    sl.forEach((s, k) => s.classList.toggle("show", k === i));
    dt.forEach((d, k) => d.classList.toggle("on", k === i));
  };
  const auto = () => { clearInterval(slideTimer); slideTimer = setInterval(() => show(i + 1), 4000); };
  $(".m-prev", mc).onclick = () => { show(i - 1); auto(); };
  $(".m-next", mc).onclick = () => { show(i + 1); auto(); };
  dt.forEach(d => d.onclick = () => { show(+d.dataset.i); auto(); });
  auto();

  $$("[data-play]", mc).forEach(b => b.onclick = () => {
    const v = $(".m-video", mc);
    const playing = b.classList.contains("active");
    $$("[data-play]", mc).forEach(x => x.classList.remove("active"));
    if (playing) { v.classList.remove("on"); v.innerHTML = ""; auto(); return; }
    clearInterval(slideTimer);
    b.classList.add("active");
    v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.play}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    v.classList.add("on");
  });
}

document.addEventListener("click", e => {
  const card = e.target.closest("[data-project]");
  if (card) { openProject(card.dataset.project); return; }
  const vid = e.target.closest(".vid[data-yt]");
  if (vid) {
    openModal(`<div class="m-media"><div class="m-video on"><iframe src="https://www.youtube-nocookie.com/embed/${vid.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div></div>`, "video-only");
  }
});

/* ---------------- CREDITS ---------------- */
$("#creditsBtn").addEventListener("click", () => openModal(`
  <div class="credits">
    <h3>Photo Credits</h3>
    <p>All project and personal photos are my own or were taken of me at University of Detroit Mercy events.</p>
    <p>Other images are from Unsplash and used under the free Unsplash License:</p>
    <ul>
      <li>Detroit skyline, home page: photo by Sam Davis on <a href="https://unsplash.com/photos/dc81732e1cbf" target="_blank" rel="noopener">Unsplash</a></li>
      <li>Programming project images: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a></li>
    </ul>
    <p>Videos are hosted on my YouTube channel.</p>
  </div>`));

/* ---------------- LIGHT / DARK PULL CORD ---------------- */
const cord = $("#cord");
function setMode(m, e) {
  if (e) {
    const f = document.createElement("div");
    f.className = "flip";
    f.style.setProperty("--x", e.clientX + "px");
    f.style.setProperty("--y", e.clientY + "px");
    f.style.setProperty("--flash", m === "light" ? "245,239,228" : "20,20,20");
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 800);
    setTimeout(() => { document.documentElement.dataset.mode = m; }, 260);
  } else {
    document.documentElement.dataset.mode = m;
  }
  try { localStorage.setItem("ec-mode", m); } catch (err) {}
}
cord.addEventListener("click", e => {
  cord.classList.add("pull");
  setTimeout(() => cord.classList.remove("pull"), 250);
  setMode(document.documentElement.dataset.mode === "light" ? "dark" : "light", e);
});
let savedMode = "dark";
try { savedMode = localStorage.getItem("ec-mode") || "dark"; } catch (err) {}
setMode(savedMode);

/* ---------------- CIRCUIT LINES ---------------- */
const mouse = { x: -999, y: -999 };
window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

function makeCircuit(cv) {
  const ctx = cv.getContext("2d");
  let traces = [], pulses = [], W = 0, H = 0, dpr = 1;
  const G = 34;

  function build() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    traces = [];
    const n = Math.round((W * H) / 26000);
    for (let i = 0; i < n; i++) {
      let x = Math.round(Math.random() * W / G) * G;
      let y = Math.round(Math.random() * H / G) * G;
      const pts = [[x, y]];
      let dir = Math.floor(Math.random() * 4);
      const segs = 2 + Math.floor(Math.random() * 4);
      for (let s = 0; s < segs; s++) {
        const len = G * (1 + Math.floor(Math.random() * 4));
        if (s % 2 === 1 && Math.random() < .5) {          // 45 degree jog
          const sx = Math.random() < .5 ? 1 : -1, sy = Math.random() < .5 ? 1 : -1;
          x += sx * G; y += sy * G;
        } else {
          dir = (dir + (Math.random() < .5 ? 1 : 3)) % 4;
          x += [len, 0, -len, 0][dir]; y += [0, len, 0, -len][dir];
        }
        pts.push([x, y]);
      }
      let L = 0; const segL = [];
      for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k-1][0], pts[k][1] - pts[k-1][1]); segL.push(d); L += d; }
      traces.push({ pts, segL, L, glow: 0 });
    }
  }

  function pointAt(t, d) {
    for (let k = 0; k < t.segL.length; k++) {
      if (d <= t.segL[k]) { const a = t.pts[k], b = t.pts[k+1], f = d / t.segL[k]; return [a[0] + (b[0]-a[0]) * f, a[1] + (b[1]-a[1]) * f]; }
      d -= t.segL[k];
    }
    return t.pts[t.pts.length - 1];
  }

  function near(t, mx, my) {
    let best = 1e9;
    for (const p of t.pts) best = Math.min(best, Math.hypot(p[0] - mx, p[1] - my));
    return best;
  }

  let last = 0;
  function frame(ts) {
    if (!cv.closest(".view").classList.contains("on")) { requestAnimationFrame(frame); return; }
    const gold = getComputedStyle(document.documentElement).getPropertyValue("--gold-rgb").trim();
    const r = cv.getBoundingClientRect();
    const mx = mouse.x - r.left, my = mouse.y - r.top;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1.2; ctx.lineCap = "round"; ctx.lineJoin = "round";

    for (const t of traces) {
      const d = near(t, mx, my);
      const target = d < 170 ? 1 - d / 170 : 0;
      t.glow += (target - t.glow) * .08;
      const a = .07 + t.glow * .75;
      ctx.strokeStyle = `rgba(${gold},${a})`;
      ctx.shadowColor = `rgba(${gold},${t.glow})`;
      ctx.shadowBlur = t.glow * 10;
      ctx.beginPath();
      t.pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = `rgba(${gold},${a + .05})`;
      const e = t.pts[t.pts.length - 1], s = t.pts[0];
      ctx.beginPath(); ctx.arc(s[0], s[1], 2.4, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(e[0], e[1], 3.2, 0, 7); ctx.stroke();
      if (t.glow > .55 && Math.random() < .03 && pulses.length < 14) pulses.push({ t, d: 0 });
    }
    if (ts - last > 900) { last = ts; const t = traces[Math.floor(Math.random() * traces.length)]; if (t) pulses.push({ t, d: 0, dim: true }); }

    pulses = pulses.filter(p => p.d < p.t.L);
    for (const p of pulses) {
      p.d += 2.6;
      const [x, y] = pointAt(p.t, p.d);
      ctx.fillStyle = `rgba(${gold},${p.dim ? .45 : 1})`;
      ctx.shadowColor = `rgba(${gold},1)`; ctx.shadowBlur = p.dim ? 4 : 12;
      ctx.beginPath(); ctx.arc(x, y, p.dim ? 1.6 : 2.4, 0, 7); ctx.fill();
      ctx.shadowBlur = 0;
    }
    requestAnimationFrame(frame);
  }
  build();
  window.addEventListener("resize", build);
  requestAnimationFrame(frame);
  return build;
}
window.circuitBuilders = $$(".circuit").map(makeCircuit);

/* ---------------- CURSOR ---------------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("fancy-cursor");
  const dot = $(".cur-dot"), ring = $(".cur-ring"), label = $(".cur-ring span");
  let rx = innerWidth / 2, ry = innerHeight / 2;
  (function loop() {
    rx += (mouse.x - rx) * .16; ry += (mouse.y - ry) * .16;
    dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("pointerover", e => {
    const lab = e.target.closest("[data-project]") ? "View"
      : e.target.closest(".vid, [data-play]") ? "Play"
      : e.target.closest(".codecard") ? "Code" : "";
    const hov = e.target.closest("a, button, .pcard, label");
    ring.classList.toggle("label", !!lab);
    ring.classList.toggle("hover", !lab && !!hov);
    label.textContent = lab;
  });
  document.addEventListener("pointerdown", e => {
    ring.classList.add("down");
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const a = i / 8 * Math.PI * 2, r = 18 + Math.random() * 14;
      s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
      s.style.setProperty("--dx", Math.cos(a) * r + "px");
      s.style.setProperty("--dy", Math.sin(a) * r + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 650);
    }
  });
  document.addEventListener("pointerup", () => ring.classList.remove("down"));
  document.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
}

/* ---------------- AT A GLANCE ---------------- */
function openGlance() {
  const tiles = [
    ["2", "Published research projects"],
    ["5", "Hardware builds"],
    ["4", "Programming projects"]
  ].map((t, i) => `<div class="g-tile" style="--i:${i}"><b>${t[0]}</b><span>${t[1]}</span></div>`).join("");

  const skills = ["Circuit Design", "Arduino", "MATLAB", "SystemVerilog", "FPGA", "PLC Controls", "Sensors", "Feedback Control", "Op Amp Circuits", "Technical Writing"]
    .map(s => `<span>${s}</span>`).join("");

  const projects = [
    ["robot", "Autonomous Color Tracking Robot", "Published"],
    ["lidar", "LiDAR Distance Gauge", "Published"],
    ["lamp", "Constant Brightness Lamp", "Embedded"]
  ].map(p => `<li><button data-project="${p[0]}">${p[1]}</button><em>${p[2]}</em></li>`).join("");

  openModal(`
    <div class="g-wrap">
      <aside class="g-side">
        <div class="r-photo"><img src="img/me-0647.jpg" alt="Elizabeth Cret"></div>
        <h3>Elizabeth Cret</h3>
        <p>Electrical Engineering<br>University of Detroit Mercy<br>Expected May 2028</p>
        <span class="g-badge">Open to internships</span>
        <div class="g-quick">
          <a href="${CONFIG.resumePdf}" target="_blank" rel="noopener">Resume</a>
          <a href="mailto:${CONFIG.email}">Email Me</a>
          <a href="${CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/elcret" target="_blank" rel="noopener">GitHub</a>
        </div>
      </aside>
      <div class="g-main">
        <p class="eyebrow">At a Glance</p>
        <h2>The quick version</h2>
        <div class="g-grid">${tiles}</div>
        <div class="g-sec"><h5>Experience</h5>
          <ul class="g-list">
            <li><span>Manufacturing Controls Engineering Co-op, General Motors</span><em>Summer 2026</em></li>
            <li><span>Teaching Assistant, Engineering Computing</span><em>Current</em></li>
          </ul></div>
        <div class="g-sec"><h5>Featured Projects</h5><ul class="g-list">${projects}</ul></div>
        <div class="g-sec"><h5>Skills</h5><div class="g-tags">${skills}</div></div>
        <div class="g-sec"><h5>Involvement</h5><div class="g-tags">
          <span>IEEE Eta Kappa Nu, Secretary</span><span>Tau Beta Pi, Corresponding Secretary</span><span>Society of Women Engineers</span><span>Clare Boothe Luce Scholar</span>
        </div></div>
      </div>
    </div>`, "glance");
}
document.addEventListener("click", e => { if (e.target.closest("[data-glance]")) openGlance(); });

/* ---------------- CONTACT FORM (opens email app) ---------------- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent("Portfolio message from " + f.name.value);
  const body = encodeURIComponent(f.message.value + "\n\n" + f.name.value + "\n" + f.email.value);
  window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
  $("#formNote").textContent = "Opening your email app to send the message.";
});

/* ---------------- START ---------------- */
go((location.hash || "#home").slice(1), false);
