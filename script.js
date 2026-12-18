/* =========================================================
   EDIT THESE TO UPDATE YOUR INFO
   ========================================================= */
const CONFIG = {
  email: "cretel@udmercy.edu",          // shown on the site
  formEmail: "elizabethcret@gmail.com",  // where contact form messages go
  formKey: "efd41b84-6705-405c-bb4f-f9a50a0e9b2e", // Web3Forms access key (public)
  linkedin: "https://www.linkedin.com/in/elizabethcret", // <- check this is your LinkedIn link
  resumePdf: "Elizabeth-Cret-Resume.pdf"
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
    badge: "First Place", badgeFor: "Social Media of Research Experience Award",
    title: "LiDAR Distance Gauge",
    cover: ["img/lidar-4766.jpg"], focus: "center 55%",
    photos: ["img/lidar-4766.jpg","img/lidar-award-2.jpg","img/lidar-6609.jpg","img/lidar-award-1.jpg","img/lidar-award-3.jpg","img/lidar-4487.jpg","img/lidar-4480.jpg"],
    text: [
      "A real time distance gauge built entirely in hardware on an FPGA using SystemVerilog, with no microprocessor. A LiDAR sensor measures how far away an object is, and a stepper motor moves a dashboard style needle to show the distance.",
      "We designed the full system, from sensing to signal processing to motor control. Our project was presented at the 13th Annual Engineering and Science Research Symposium at the University of Detroit Mercy."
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
      "A light sensor inside a 3D printed box measures the brightness, a controller built in Simulink and running on an Arduino compares it to a setpoint, and a MOSFET adjusts a 12 V LED strip with PWM. When outside light comes in, the lamp dims itself and gets back to the target in about 2 seconds."
    ],
    skills: ["Arduino", "Simulink", "PID Controller", "MOSFET", "PWM", "Light Sensor", "Feedback Control"],
    links: [
      { label: "Project Report", href: "lamp-report.pdf" },
      { label: "Watch the Video", yt: "iTQbIz9Qekk" }
    ]
  },
  photobooth: {
    tag: "Microcontrollers",
    title: "Embedded Photo Booth",
    cover: ["img/photobooth-front.jpg"], focus: "center 50%",
    photos: ["img/photobooth-front.jpg","img/photobooth-screen.jpg","img/photobooth-strip2.jpg","img/photobooth-strip1.jpg","img/photobooth-bench.jpg"],
    text: [
      "A stand alone photo booth built on a TI TM4C123 LaunchPad. A camera shows a live picture on a color display, a button press takes a photo, and a thermal printer prints it as a black and white photo strip and cuts the paper.",
      "The biggest challenge was fitting the camera, display, printer, and image processing into only 32 kB of RAM. We stored one small gray photo and built every display and printer line one at a time, using 26,718 bytes in total. We also smoothed and dithered each photo so the prints came out clean, and wrote everything in C with TivaWare."
    ],
    skills: ["Embedded C", "TivaWare", "uDMA", "SPI", "I2C", "UART", "Image Processing"],
    links: [
      { label: "Project Report", href: "photobooth-report.pdf" },
      { label: "View the Code", href: "https://github.com/elcret/Photo-Booth" }
    ]
  },
  tuner: {
    tag: "Electronic Systems",
    title: "Ukulele Tuner",
    cover: ["img/tuner-front.jpg"], focus: "center 40%",
    photos: ["img/tuner-ukulele.jpg","img/tuner-front.jpg","img/tuner-inside.jpg","img/tuner-boards.jpg"],
    text: [
      "A ukulele tuner that listens to a plucked string and lights an LED for flat, in tune, sharp, or way off. A clip on piezo picks up the string, and three op amp stages amplify it, filter out the overtones, and turn it into a clean square wave.",
      "An Arduino Mega running a Simulink model measures the frequency and compares it to the G, C, E, and A strings. We built and tested the circuit on a breadboard, soldered each stage onto its own board, and designed a 3D printed case with windows to show each stage. The tuner read within about 1 Hz of the real note."
    ],
    skills: ["Op Amps", "Sallen Key Filter", "Comparator", "Arduino", "Simulink", "Soldering", "3D Printed Case"],
    links: [
      { label: "Project Report", href: "tuner-report.pdf" },
      { label: "Watch the Video", video: "tuner-video.mp4" },
      { label: "Download Simulink Model", href: "ukulele-tuner-model.slx" }
    ]
  }
};

const CODE = [
  { title: "Adventure Game", img: unsplash("photo-1473163928189-364b2c4e1135"), desc: "A text based adventure game in C++ where the player's choices decide the story.", url: "https://github.com/elcret/Adventure-Game" },
  { title: "Library Management System", img: unsplash("photo-1550399105-c4db5fb85c18"), desc: "A C++ program for adding, finding, and checking out books.", url: "https://github.com/elcret/Library-Management-System" },
  { title: "Password Strength Checker", img: unsplash("photo-1592744254966-58c65cfd2e69"), desc: "A C++ tool that rates a password and shows how to make it stronger.", url: "https://github.com/elcret/Password-Strength-Checker" },
  { title: "Pig Game", img: unsplash("photo-1617527019968-052733f9cfe8"), desc: "The classic dice game in C++, where you decide when to roll and when to hold.", url: "https://github.com/elcret/Pig-Game" }
];

/* ---------------- HELPERS ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- CONFIG INTO PAGE ---------------- */
$("#emailLink").href = "#"; $("#emailLink").setAttribute("data-copy-email", ""); $("#emailLink").title = "Click to copy";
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
/* project showcase: big photo on the left, details on the right, thumbnails below */
const ORDER = ["robot", "lidar", "lamp", "photobooth", "tuner"];
let showTimer = null;
function renderShow(key) {
  const p = PROJECTS[key];
  const ready = p.photos.length > 0;
  const media = $("#showMedia"), info = $("#showInfo");
  clearInterval(showTimer);
  media.innerHTML = ready
    ? p.photos.map((s, i) => `<div class="m-slide ${i ? "" : "show"}"><div class="blur" style="background-image:url('${s}')"></div><img src="${s}" alt="${p.title} photo ${i + 1}"></div>`).join("")
      + `<div class="show-dots">${p.photos.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>`
    : `<div class="show-empty"><span class="ph"></span><p>Photos coming</p></div>`;
  const vid = p.links.find(l => l.yt || l.video);
  const n = ORDER.indexOf(key) + 1;
  info.innerHTML = `
    <span class="show-num">0${n} <em>/ 0${ORDER.length}</em></span>
    ${p.badge ? `<div class="award-row"><span class="award"><i></i>${p.badge}</span><span class="award-for">${p.badgeFor}</span></div>` : ""}
    <span class="tag">${p.tag}</span>
    <h3>${p.title}</h3>
    <p>${p.text[0]}</p>
    <div class="show-skills">${p.skills.map(s => `<span>${s}</span>`).join("")}</div>
    <div class="show-btns">
      ${ready ? `<button class="btn btn-dark" data-project="${key}">View Full Project</button>` : ""}
      ${vid ? `<button class="btn btn-line vid" data-yt="${vid.yt || vid.video}">Watch the Video</button>` : ""}
    </div>`;
  info.classList.remove("in"); void info.offsetWidth; info.classList.add("in");
  $$("#showThumbs button").forEach(b => b.classList.toggle("on", b.dataset.k === key));
  if (ready && p.photos.length > 1) {
    let i = 0;
    const sl = $$(".m-slide", media), dots = $$(".show-dots i", media);
    showTimer = setInterval(() => {
      sl[i].classList.remove("show"); dots[i].classList.remove("on");
      i = (i + 1) % sl.length;
      sl[i].classList.add("show"); dots[i].classList.add("on");
    }, 3800);
  }
}
$("#showThumbs").innerHTML = ORDER.map(k => {
  const p = PROJECTS[k];
  const img = p.cover.length ? `<img src="${p.cover[0]}" alt="">` : `<span class="ph"></span>`;
  return `<button data-k="${k}"><span class="tn">${img}${p.badge ? '<b class="tn-award">1st</b>' : ""}</span><span class="tt">${p.title}</span></button>`;
}).join("");
$$("#showThumbs button").forEach(b => b.addEventListener("click", () => renderShow(b.dataset.k)));
renderShow("robot");

const cg = $("#grid-code");
CODE.forEach((c, i) => {
  const repo = c.url.split("/").pop();
  const a = document.createElement("div");
  a.className = "pcard codecard";
  a.style.setProperty("--i", i);
  a.innerHTML = `<button class="pimg" data-play-game="${repo}" aria-label="Play ${c.title}"><img src="${c.img}" alt="" loading="lazy"><span class="play-badge">&#9654; Play</span></button>
    <div class="ptext"><h3>${c.title}</h3><p>${c.desc}</p>
      <div class="code-btns"><button class="btn btn-dark" data-play-game="${repo}">Play in Browser</button><a class="code-link" href="${c.url}" target="_blank" rel="noopener">View Code &rarr;</a></div></div>`;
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

/* One long scrolling page. The tabs jump to each section, and the
   tab for the section you're looking at stays underlined. */
function go(id, push = true) {
  const el = document.getElementById(id) || document.getElementById("home");
  $("#tabs").classList.remove("open");
  el.classList.add("on");
  window.scrollTo({ top: id === "home" ? 0 : el.offsetTop, behavior: "smooth" });
  if (push) history.replaceState(null, "", "#" + el.id);
}

let currentTab = "";
function setActive(id) {
  if (id === currentTab) return;
  currentTab = id;
  tabLinks.forEach(a => a.classList.toggle("on", a.dataset.go === id));
  moveInk($(`#tabs a[data-go="${id}"]`), ink);
  if (id === "about") runCounters();
  requestAnimationFrame(() => moveChipInk());
}

function onScroll() {
  const navH = nav.offsetHeight, mid = innerHeight * 0.45;
  let top = views[0], active = views[0];
  views.forEach(v => {
    const r = v.getBoundingClientRect();
    if (r.top <= navH && r.bottom > navH) top = v;
    if (r.top <= mid && r.bottom > mid) active = v;
  });
  const cream = top.classList.contains("cream");
  nav.classList.toggle("light", cream);
  nav.classList.toggle("solid", !cream && !(top.id === "home" && scrollY < 40));
  footer.classList.add("hide");
  setActive(active.id);
}
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });

// play each section's entrance animation the first time it scrolls into view
const seen = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("on"); seen.unobserve(en.target); }
}), { threshold: 0.18 });
views.forEach(v => seen.observe(v));

document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); go(g.dataset.go); }
});
window.addEventListener("resize", () => { moveInk($("#tabs a.on"), ink); moveChipInk(); onScroll(); (window.circuitBuilders || []).forEach(b => b()); });
$("#menuBtn").addEventListener("click", () => $("#tabs").classList.toggle("open"));

/* ---------------- PROJECT FILTER CHIPS ---------------- */
const chipInk = $("#chipInk");
function moveChipInk() { moveInk($("#chips .chip.on"), chipInk); }
$$("#chips .chip").forEach(c => c.addEventListener("click", () => {
  $$("#chips .chip").forEach(x => x.classList.toggle("on", x === c));
  $$(".panel-set > div").forEach(g => {
    g.classList.remove("on"); void g.offsetWidth;
    g.classList.toggle("on", g.id === "grid-" + c.dataset.filter);
    $$(".pcard", g).forEach(card => { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; });
  });
  moveChipInk();
}));

/* ---------------- COURSEWORK -> PROJECT LINKS ---------------- */
document.addEventListener("click", e => {
  const p = e.target.closest("[data-show]"), c = e.target.closest("[data-show-code]");
  if (!p && !c) return;
  e.preventDefault();
  const chip = $(`#chips .chip[data-filter="${p ? "hardware" : "code"}"]`);
  if (!chip.classList.contains("on")) chip.click();
  if (p) renderShow(p.dataset.show);
  go("projects");
});

/* ---------------- ABOUT TABS ---------------- */
$$("#aboutTabs button").forEach(b => b.addEventListener("click", () => {
  $$("#aboutTabs button").forEach(x => x.classList.toggle("on", x === b));
  $$(".ap").forEach(p => p.classList.toggle("on", p.id === b.dataset.a));
  if (b.dataset.a === "a5") { const k = $(".sk"); k.classList.remove("go"); void k.offsetWidth; k.classList.add("go"); }
}));

$$("#resumeTabs button").forEach(b => b.addEventListener("click", () => {
  $$("#resumeTabs button").forEach(x => x.classList.toggle("on", x === b));
  $$(".rp").forEach(p => p.classList.toggle("on", p.id === b.dataset.r));
}));

function runCounters() {
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = end > 100 ? 1400 : 600;
    const start = end > 100 ? end - 40 : 0;
    (function tick(now) {
      const f = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - f, 3);
      el.textContent = Math.round(start + (end - start) * e);
      if (f < 1) requestAnimationFrame(tick);
    })(t0);
  });
}

/* ---------------- VIDEO HELPER (YouTube id or a video file on the site) ---------------- */
const videoHTML = src => /\.(mp4|webm)$/i.test(src)
  ? `<video src="${src}" controls autoplay playsinline style="width:100%;height:100%;background:#000"></video>`
  : `<iframe src="https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;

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
  const links = p.links.map(l => (l.yt || l.video)
    ? `<button data-play="${l.yt || l.video}">${l.label}<i>&#9654;</i></button>`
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
      ${p.badge ? `<div class="award-row"><span class="award"><i></i>${p.badge}</span><span class="award-for">${p.badgeFor}</span></div>` : ""}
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
    v.innerHTML = videoHTML(b.dataset.play);
    v.classList.add("on");
  });
}

document.addEventListener("click", e => {
  const card = e.target.closest("[data-project]");
  if (card) { openProject(card.dataset.project); return; }
  const vid = e.target.closest(".vid[data-yt]");
  if (vid) {
    openModal(`<div class="m-media"><div class="m-video on">${videoHTML(vid.dataset.yt)}</div></div>`, "video-only");
  }
});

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
  $("#cordTip").textContent = m === "light" ? "Open the switch for dark mode" : "Close the switch for light mode";
}
cord.addEventListener("click", e => {

  setMode(document.documentElement.dataset.mode === "light" ? "dark" : "light", e);
});
let savedMode = "dark";
try { savedMode = localStorage.getItem("ec-mode") || "dark"; } catch (err) {}
setMode(savedMode);
// show the hint once after the page loads
setTimeout(() => { cord.classList.add("hint"); setTimeout(() => cord.classList.remove("hint"), 4500); }, 2200);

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
      : e.target.closest("[data-play-game]") ? "Play" : "";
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
  openModal(`
    <div class="gl">
      <header class="gl-top">
        <div class="gl-me">
          <div class="r-photo"><img src="img/me-0647.jpg" alt="Elizabeth Cret"></div>
          <div>
            <p class="eyebrow">At a Glance</p>
            <h3>Elizabeth Cret</h3>
            <p class="gl-sub">Electrical Engineering, University of Detroit Mercy &middot; Expected May 2028</p>
          </div>
        </div>
        <div class="gl-btns">
          <a href="${CONFIG.resumePdf}" target="_blank" rel="noopener">Resume</a>
          <a href="#contact" data-message>Send a Message</a>
          <a href="#" data-copy-email>Copy Email</a>
          <a href="${CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/elcret" target="_blank" rel="noopener">GitHub</a>
        </div>
      </header>

      <div class="gl-hl">
        <div style="--i:0"><small>Academics</small><b>3.8 GPA</b><span>Electrical Engineering</span></div>
        <div style="--i:1"><small>Experience</small><b>GM Co-op</b><span>Controls Engineering, Summer 2026</span></div>
        <div style="--i:2"><small>Research</small><b>Published</b><span>Robot and LiDAR projects</span></div>
        <div style="--i:3"><small>Leadership</small><b>Officer</b><span>Eta Kappa Nu and Tau Beta Pi</span></div>
      </div>

      <div class="gl-cols">
        <div>
          <h5>Experience</h5>
          <ul class="gl-tl">
            <li><b>Controls Engineering Co-op</b><span>General Motors &middot; Summer 2026</span></li>
            <li><b>Teaching Assistant, Engineering Computing</b><span>University of Detroit Mercy &middot; Since 2026</span></li>
            <li><b>Ambassador, College of Engineering and Science</b><span>University of Detroit Mercy &middot; Since 2025</span></li>
            <li><b>Lab Assistant</b><span>University of Detroit Mercy &middot; Summer 2025</span></li>
          </ul>
        </div>
        <div>
          <h5>Top Skills</h5>
          <ul class="gl-sk">
            <li>Siemens and Allen Bradley PLCs</li><li>Siemens TIA Portal</li><li>Rockwell Studio 5000</li><li>HMI Development</li>
            <li>Siemens SCL</li><li>C and C++</li><li>MATLAB and Simulink</li><li>FPGA and SystemVerilog</li>
          </ul>
        </div>
      </div>
    </div>`, "glance");
}
document.addEventListener("click", e => { if (e.target.closest("[data-glance]")) openGlance(); });

/* ---------------- CONTACT FORM (sends right from the page) ---------------- */
$("#contactForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, note = $("#formNote"), btn = $("button[type=submit]", f);
  if (f._honey.value) return;
  btn.disabled = true; btn.textContent = "Sending...";
  note.className = "form-note"; note.textContent = "";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);       // give up after 15 seconds
  try {
    // Web3Forms (free). Messages go to elizabethcret@gmail.com.
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: CONFIG.formKey,
        subject: "Portfolio message from " + f.name.value,
        from_name: "Elizabeth Cret Portfolio",
        name: f.name.value, email: f.email.value, message: f.message.value,
        botcheck: f._honey.value
      })
    });
    const data = await res.json().catch(() => ({}));
    if (data.success === true || data.success === "true") {
      f.reset();
      note.classList.add("ok");
      note.textContent = "Thanks! Your message was sent. I'll get back to you soon.";
    } else throw new Error(data.message || "failed");
  } catch (err) {
    note.classList.add("bad");
    note.innerHTML = 'The message didn\'t go through. You can email me at <a href="#" data-copy-email>' + CONFIG.email + '</a> (click to copy).';
  }
  clearTimeout(timer);
  btn.disabled = false; btn.textContent = "Send Message";
});

/* ---------------- COPY EMAIL (no email app needed) ---------------- */
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("in"));
  setTimeout(() => { t.classList.remove("in"); setTimeout(() => t.remove(), 400); }, 2200);
}
async function copyEmail() {
  try { await navigator.clipboard.writeText(CONFIG.email); toast("Email copied: " + CONFIG.email); }
  catch (err) { toast(CONFIG.email); }
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-copy-email]");
  if (c) { e.preventDefault(); copyEmail(); }
  const m = e.target.closest("[data-message]");
  if (m) { e.preventDefault(); closeModal(); go("contact"); setTimeout(() => $("#contactForm input[name=name]").focus(), 700); }
});

/* ---------------- START ---------------- */
onScroll();
if (location.hash.length > 1 && document.getElementById(location.hash.slice(1))) {
  setTimeout(() => go(location.hash.slice(1), false), 60);
}
