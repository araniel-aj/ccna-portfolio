/* =====================================================
   EDIT THIS SECTION TO CUSTOMIZE YOUR PORTFOLIO
   ===================================================== */
const CONFIG = {
  name: "Allen Justine K. Araniel",
  photo: "assets/profile.png",            // your profile picture
  email: ["ajaraniel", "gmail.com"].join("@"),   // split so scrapers can't read it
  phone: ["+63", "946", "588", "3524"].join(" "),  // shown only after a visitor clicks "Show number"
  location: "Southern Leyte, Philippines",
  education: "Bachelor of Science in Information Technology<br>Southern Leyte State University - Bontoc Campus, 2024 – present",
  hobbies: "Web development, gaming, gym, and reading.",
  goals: "To become a full-stack developer who builds reliable, useful software and keeps growing with a great team.",
  personal: "Nationality: Filipino · Languages: English, Filipino, Cebuano",
  roles: ["IT Student", "Aspiring Programmer", "Web Developer", "Problem Solver"],
  // Free form endpoint (https://formspree.io): paste your URL to receive messages directly.
  // Leave empty and the form opens the visitor's email app instead.
  formEndpoint: "",
  socials: [
    { icon: "fa-brands fa-facebook-f", label: "Facebook", url: "https://www.facebook.com/share/1cjd4HybKX/" },
    { icon: "fa-brands fa-github",     label: "GitHub",   url: "https://github.com/ajhndsm" },
    { icon: "fa-brands fa-instagram",  label: "Instagram",url: "https://www.instagram.com/aj.hndsm?hvrq=NG52azV1cXpzaHVu" }
  ]
};

// Add, edit, or remove projects by changing this list.
//  gallery: images that open in the viewer when "View Project" is clicked (design work)
//  live / repo: website and GitHub links (code projects). Leave out what you don't have.
//  file: optional download (shown as a third button)
const PROJECTS = [
  { title: "Personal Portfolio Website", featured: true,
    description: "This site: a responsive portfolio in plain HTML, CSS and JavaScript with a project gallery, certificate viewer, keyboard-friendly image viewer and contact form. Everything is edited from one settings block.",
    tech: ["HTML", "CSS", "JavaScript"], repo: "https://github.com/ajhndsm" },
  { title: "AJ Logo & Brand Identity", image: "assets/thumb-logo.jpg",
    description: "A personal monogram: a bold gray A, a thin outlined J, and a white sparkle on black. The brand guide explains what each element stands for.",
    tech: ["Logo Design", "Branding"],
    gallery: [{ src: "assets/logo-full.jpg", title: "AJ logo" }],
    file: "assets/Araniel-Brand-Guide.docx", fileLabel: "Brand Guide" },
  { title: "AJ Merchandise Mockups", image: "assets/thumb-merch.jpg",
    description: "The AJ logo applied to a t-shirt, coffee mug, and water bottle to show how the identity works on real products.",
    tech: ["Mockup", "Branding", "Product Design"],
    gallery: [
      { src: "assets/merch-tshirt.jpg", title: "T-shirt" },
      { src: "assets/merch-cup.jpg", title: "Coffee mug" },
      { src: "assets/merch-bottle.jpg", title: "Water bottle" } ] },
  { title: "Basketball Tournament Poster", image: "assets/thumb-poster.jpg",
    description: "An event poster with bold type, a high-contrast black and orange palette, and a clear schedule, venue, and call to action.",
    tech: ["Poster Design", "Layout", "Typography"],
    gallery: [{ src: "assets/poster-full.jpg", title: "Basketball tournament poster" }] }
  // Code project example:
  // { title: "My App", image: "assets/my-app.png", description: "What it does.", tech: ["HTML","CSS","JS"],
  //   live: "https://my-app.com", repo: "https://github.com/you/my-app" },
];

// Add certificates here (put images in the assets/certs folder).
//  image: full-size picture shown in the viewer   thumb: smaller picture used in the grid
//  issuer / date: shown under the title
const CERTIFICATES = [
  { title: "Data Analytics Essentials", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Aug 24, 2026",
    featured: true, image: "assets/certs/cert-data-analytics.jpg", thumb: "assets/certs/cert-data-analytics-thumb.jpg" },
  { title: "Industrial Networking Essentials", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Aug 24, 2026",
    featured: true, image: "assets/certs/cert-industrial-networking.jpg", thumb: "assets/certs/cert-industrial-networking-thumb.jpg" },
  { title: "Network Defense", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Jul 14, 2026",
    featured: true, image: "assets/certs/cert-network-defense.jpg", thumb: "assets/certs/cert-network-defense-thumb.jpg" },
  { title: "Network Support and Security", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Jul 14, 2026",
    image: "assets/certs/cert-network-support-security.jpg", thumb: "assets/certs/cert-network-support-security-thumb.jpg" },
  { title: "Exploring Networking with Cisco Packet Tracer", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Jul 14, 2026",
    image: "assets/certs/cert-packet-tracer-networking.jpg", thumb: "assets/certs/cert-packet-tracer-networking-thumb.jpg" },
  { title: "Exploring Internet of Things with Cisco Packet Tracer", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Jul 14, 2026",
    image: "assets/certs/cert-packet-tracer-iot.jpg", thumb: "assets/certs/cert-packet-tracer-iot-thumb.jpg" },
  { title: "Introduction to Data Science", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Jul 14, 2026",
    image: "assets/certs/cert-intro-data-science.jpg", thumb: "assets/certs/cert-intro-data-science-thumb.jpg" },
  { title: "TCP/IP, Routing, and Wireless Networking", issuer: "Packt · Coursera", date: "Dec 26, 2026",
    image: "assets/certs/cert-tcpip-routing-wireless.jpg", thumb: "assets/certs/cert-tcpip-routing-wireless-thumb.jpg" },
  { title: "Networking Basics and TCP/IP Fundamentals", issuer: "Packt · Coursera", date: "Dec 26, 2026",
    image: "assets/certs/cert-networking-basics-tcpip.jpg", thumb: "assets/certs/cert-networking-basics-tcpip-thumb.jpg" },
  { title: "Advanced Networking Services and Routing", issuer: "Packt · Coursera", date: "Dec 26, 2026",
    image: "assets/certs/cert-advanced-networking-routing.jpg", thumb: "assets/certs/cert-advanced-networking-routing-thumb.jpg" },
  { title: "Legacy JavaScript Algorithms and Data Structures V7", issuer: "freeCodeCamp", date: "Dec 18, 2025",
    image: "assets/certs/cert-fcc-js.jpg", thumb: "assets/certs/cert-fcc-js-thumb.jpg" },
  { title: "Legacy Responsive Web Design V8", issuer: "freeCodeCamp", date: "Dec 18, 2025",
    image: "assets/certs/cert-fcc-rwd.jpg", thumb: "assets/certs/cert-fcc-rwd-thumb.jpg" },
  { title: "AI Fundamentals with IBM SkillsBuild", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 25, 2025",
    image: "assets/certs/cert-ai-fundamentals.jpg", thumb: "assets/certs/cert-ai-fundamentals-thumb.jpg" },
  { title: "Create Digital Content, Communicate and Collaborate Online", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-digital-content.jpg", thumb: "assets/certs/cert-digital-content-thumb.jpg" },
  { title: "Creating Compelling Reports", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-reports.jpg", thumb: "assets/certs/cert-reports-thumb.jpg" },
  { title: "Digital Awareness", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-digital-awareness.jpg", thumb: "assets/certs/cert-digital-awareness-thumb.jpg" },
  { title: "Using Computer and Mobile Devices", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-devices.jpg", thumb: "assets/certs/cert-devices-thumb.jpg" },
  { title: "IT Customer Support Basics", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-customer-support.jpg", thumb: "assets/certs/cert-customer-support-thumb.jpg" },
  { title: "English for IT 1", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-english-it-1.jpg", thumb: "assets/certs/cert-english-it-1-thumb.jpg" },
  { title: "English for IT 2", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 22, 2025",
    image: "assets/certs/cert-english-it-2.jpg", thumb: "assets/certs/cert-english-it-2-thumb.jpg" },
  { title: "Computer Hardware Basics", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 11, 2025",
    image: "assets/certs/cert-hardware-basics.jpg", thumb: "assets/certs/cert-hardware-basics-thumb.jpg" },
  { title: "Operating Systems Support", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 11, 2025",
    image: "assets/certs/cert-os-support.jpg", thumb: "assets/certs/cert-os-support-thumb.jpg" },
  { title: "Operating Systems Basics", issuer: "DICT-ITU DTC · Cisco Networking Academy", date: "Dec 10, 2025",
    image: "assets/certs/cert-os-basics.jpg", thumb: "assets/certs/cert-os-basics-thumb.jpg" }
];
// Skills shown in the About section. Only list what you can back up.
const SKILLS = [
  { group: "Web development", items: ["HTML", "CSS", "JavaScript", "Responsive design"] },
  { group: "Design", items: ["Logo design", "Branding", "Poster layout", "Product mockups"] },
  { group: "Tools & IT support", items: ["GitHub", "Computer hardware", "Operating systems", "Customer support"] }
];
/* ================== END OF SETTINGS ================== */

document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

// Fill personal info
$$("[data-bind]").forEach(el => {
  const v = CONFIG[el.dataset.bind];
  if (v === undefined) return;
  if (["education"].includes(el.dataset.bind)) el.innerHTML = v; else el.textContent = v;
});
$$("[data-bind-src]").forEach(img => img.src = CONFIG[img.dataset.bindSrc]);
$$("[data-socials]").forEach(box => {
  box.innerHTML = CONFIG.socials.map(s =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}"><i class="${esc(s.icon)}"></i></a>`).join("");
});
$("#year").textContent = new Date().getFullYear();

// Projects
const projectButtons = (p, i) => [
  p.gallery ? `<button class="btn primary" type="button" data-gal="${i}">View Project</button>`
    : p.live ? `<a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">View Project</a>` : "",
  p.repo ? `<a class="btn ghost" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub Repository</a>` : "",
  p.file ? `<a class="btn ghost" href="${esc(p.file)}" download><i class="fa-solid fa-download"></i> ${esc(p.fileLabel || "Download")}</a>` : ""
].join("");
$("#projectGrid").innerHTML = PROJECTS.length ? PROJECTS.map((p, i) => `
  <article class="card project reveal${p.featured ? " wide" : ""}">
    ${p.image ? `<div class="thumb"><img src="${esc(p.image)}" alt="Preview of ${esc(p.title)}" loading="lazy"></div>` : `<div class="thumb ph" aria-hidden="true"><i class="fa-solid fa-code"></i></div>`}
    <div class="body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="btns">${projectButtons(p, i)}</div>
    </div>
  </article>`).join("") : `<p class="empty">No projects yet. Add one in script.js.</p>`;

// Certificates + lightbox
$("#certGrid").innerHTML = CERTIFICATES.length ? CERTIFICATES.map((c, i) => `
  <button class="card cert reveal${c.featured ? "" : " more"}" data-i="${i}" type="button" aria-label="View certificate: ${esc(c.title)}">
    <img src="${esc(c.thumb || c.image)}" alt="${esc(c.title)} certificate" loading="lazy"><span>${esc(c.title)}${c.issuer ? `<small>${esc(c.issuer)}${c.date ? " · " + esc(c.date) : ""}</small>` : ""}</span>
  </button>`).join("") : `<p class="empty">No certificates yet. Add one in script.js.</p>`;

const lb = $("#lightbox");
let lbList = [], lbIdx = 0, lbOpener = null;
let showLb = () => {
  const c = lbList[lbIdx];
  $("#lbImg").src = c.src; $("#lbImg").alt = c.title;
  $("#lbCap").textContent = lbList.length > 1 ? `${c.title} (${lbIdx + 1} of ${lbList.length})` : c.title;
  $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
};
const openLb = (list, i = 0) => { lbList = list; lbIdx = i; lbOpener = document.activeElement; showLb(); lb.hidden = false; $("#lbClose").focus(); };
const stepLb = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); };
const closeLb = () => { lb.hidden = true; if (lbOpener) lbOpener.focus(); };
$("#certGrid").addEventListener("click", e => { const b = e.target.closest(".cert"); if (b) openLb(CERTIFICATES.map(c => ({ src: c.image, title: c.title })), +b.dataset.i); });
$("#projectGrid").addEventListener("click", e => { const b = e.target.closest("[data-gal]"); if (b) openLb(PROJECTS[+b.dataset.gal].gallery); });
$("#lbClose").onclick = closeLb;
$("#lbPrev").onclick = () => stepLb(-1);
$("#lbNext").onclick = () => stepLb(1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "Tab") { const f = $$("#lightbox button:not([hidden])"), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  if (e.key === "ArrowLeft" && lbList.length > 1) stepLb(-1);
  if (e.key === "ArrowRight" && lbList.length > 1) stepLb(1);
});

// Typing effect
(() => {
  const el = $("#typed"); let r = 0, c = 0, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = CONFIG.roles[0]; return; }
  (function tick() {
    const word = CONFIG.roles[r];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = del ? 40 : 90;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % CONFIG.roles.length; wait = 300; }
    setTimeout(tick, wait);
  })();
})();

// Mobile menu, nav state
const menu = $("#menu"), burger = $("#burger");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 20), { passive: true });

const links = $$("#menu a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => spy.observe(s));

// Scroll reveal
const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => rev.observe(el));

// Contact form
const form = $("#contactForm"), status = $("#formStatus");
const say = (msg, ok) => { status.textContent = msg; status.className = "status " + (ok ? "ok" : "err"); };
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let valid = true;
  $$("input,textarea", form).forEach(f => { const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle("bad", bad); if (bad) valid = false; });
  if (!valid) return say("Please fill in every field with a valid email address.", false);

  if (CONFIG.formEndpoint) {
    try {
      say("Sending…", true);
      const res = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!res.ok) throw 0;
      form.reset(); say("Message sent. Thank you, I'll reply soon.", true);
    } catch { say("Couldn't send the message. Check your connection or email me directly.", false); }
  } else {
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    say("Opening your email app with the message ready to send.", true);
  }
});

// Send Email section
$("#mailBtn").href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Hello Allen")}`;
$("#copyBtn").onclick = async () => {
  try { await navigator.clipboard.writeText(CONFIG.email); $("#copyBtn").innerHTML = '<i class="fa-solid fa-check"></i> Copied'; }
  catch { $("#copyBtn").textContent = CONFIG.email; }
  setTimeout(() => $("#copyBtn").innerHTML = '<i class="fa-regular fa-copy"></i> Copy address', 2200);
};

/* ===== Refinement layer ===== */
// Hero name: split into masked letters
(() => {
  const el = $(".hero h1 [data-bind='name']"); if (!el) return;
  const name = el.textContent; let i = 0;
  el.setAttribute("aria-label", name);
  el.innerHTML = name.split(" ").map(w =>
    `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`).join(" ");
})();

// Scroll progress line
const bar = $("#progress");
const prog = () => bar.style.setProperty("--p", (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4));
addEventListener("scroll", prog, { passive: true }); addEventListener("resize", prog); prog();

// Card spotlight follows the pointer
document.addEventListener("pointermove", e => {
  const c = e.target.closest && e.target.closest(".card"); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });

// Stagger grid items, reveal headings
$$(".grid,.cards3").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", (i % 3) * 0.1 + "s")));
const hs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); hs.unobserve(e.target); } }), { threshold: .6 });
$$(".title,.subtitle").forEach(h => hs.observe(h));

// Replay viewer animation when switching images
const _show = showLb;
showLb = () => { _show(); const im = $("#lbImg"); im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; };

// Skills
$("#skills").insertAdjacentHTML("beforeend", SKILLS.map(g => `<div><h4>${esc(g.group)}</h4><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join(""));

// Phone: revealed on click so it isn't printed on the page
$$("[data-bind='phone']").forEach(el => {
  const b = document.createElement("button"); b.type = "button"; b.className = "reveal-btn"; b.textContent = "Show number";
  b.onclick = () => { const a = document.createElement("a"); a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); a.textContent = CONFIG.phone; el.replaceChildren(a); };
  el.replaceChildren(b);
});

// Certificates: featured first, rest on request
const certGrid = $("#certGrid"), certMore = $("#certMore"), extra = CERTIFICATES.filter(c => !c.featured).length;
const setMore = () => { const o = certGrid.classList.contains("open"); certMore.textContent = o ? "Show fewer certificates" : `Show all ${CERTIFICATES.length} certificates`; certMore.setAttribute("aria-expanded", o); };
if (!extra) certMore.hidden = true; else { certMore.onclick = () => { certGrid.classList.toggle("open"); setMore(); }; setMore(); }

// Swipe in the viewer
let sx = 0;
lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50 && lbList.length > 1) stepLb(d > 0 ? -1 : 1); }, { passive: true });

// Missing image fallback
const NOIMG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#151515"/><text x="150" y="108" fill="#a8a8a8" font-family="sans-serif" font-size="16" text-anchor="middle">Image unavailable</text></svg>');
const fb = i => { if (i.dataset.fb) return; i.dataset.fb = 1; i.src = NOIMG; };
document.addEventListener("error", e => { if (e.target.tagName === "IMG") fb(e.target); }, true);
$$("img").forEach(i => { if (i.complete && !i.naturalWidth) fb(i); });
