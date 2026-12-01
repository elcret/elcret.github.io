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
    cover: ["img/robot-1414.jpg", "img/robot-2118.jpg", "img/robot-4410.jpg"],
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
    cover: ["img/lidar-4766.jpg", "img/lidar-6609.jpg", "img/lidar-4480.jpg"],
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
    cover: ["img/lamp-1618.jpg", "img/lamp-1620.jpg", "img/lamp-1615.jpg"],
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
    soon: true, tag: "Hardware and Software", title: "Photobooth",
    blurb: "An interactive photobooth that captures photos at the press of a button."
  },
  tuner: {
    soon: true, tag: "Signal Processing", title: "String Instrument Tuner",
    blurb: "A tuner that listens to a string and shows how close it is to the right note."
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
  const b = document.createElement(p.soon ? "div" : "button");
  b.className = "card" + (p.soon ? " soon" : "");
  b.style.setProperty("--i", i);
  if (p.soon) {
    b.innerHTML = `<span class="soon-mark">Coming Soon</span>
      <div class="meta"><span class="tag">${p.tag}</span><h3>${p.title}</h3><p>${p.blurb}</p></div>`;
  } else {
    b.dataset.project = key;
    b.innerHTML = `<div class="stack">${p.cover.map((s, j) => `<img src="${s}" alt="" class="${j ? "" : "show"}" loading="lazy">`).join("")}</div>
      <div class="meta"><span class="tag">${p.tag}</span><h3>${p.title}</h3><span class="more">View Project &rarr;</span></div>`;
  }
  hw.appendChild(b);
});

const cg = $("#grid-code");
CODE.forEach((c, i) => {
  const a = document.createElement("a");
  a.className = "card codecard";
  a.href = c.url; a.target = "_blank"; a.rel = "noopener";
  a.style.setProperty("--i", i);
  a.innerHTML = `<div class="stack"><img src="${c.img}" alt="" class="show" loading="lazy"></div>
    <div class="meta"><span class="tag">Programming</span><h3>${c.title}</h3><p class="desc">${c.desc}</p><span class="more">View on GitHub &rarr;</span></div>`;
  cg.appendChild(a);
});
// rotate card images
setInterval(() => {
  $$("#grid-hardware .stack").forEach((st, k) => {
    const imgs = $$("img", st);
    if (imgs.length < 2) return;
    setTimeout(() => {
      const cur = imgs.findIndex(im => im.classList.contains("show"));
      imgs[cur].classList.remove("show");
      imgs[(cur + 1) % imgs.length].classList.add("show");
    }, k * 700);
  });
}, 4200);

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
    $$(".card", g).forEach(card => { card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; });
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
