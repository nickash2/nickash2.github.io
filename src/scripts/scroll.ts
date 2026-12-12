const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector<HTMLElement>("#header")!;
const hero = document.querySelector<HTMLElement>("#hero");
const timeline = document.querySelector<HTMLElement>("[data-timeline]");
const employers = timeline?.querySelectorAll<HTMLElement>(".employer");
const article = document.querySelector<HTMLElement>(".article-body");
const visuals = document.querySelectorAll<HTMLElement>(".research-visual, .cover img");
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Keep the active section in sync with ordinary scroll, deep links, and
// changes in page height when a role is expanded.
const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>(article ? ".chapter-nav a" : "#header .nav-item"),
);
const sections = links.map((link) => {
  if (hero && link.hash === "#top") return hero;
  const hash = link.pathname === "/blog/" && hero ? "#blog" : link.hash;
  return hash && document.getElementById(decodeURIComponent(hash.slice(1)));
});
let current = links.findIndex((link) => link.hasAttribute("aria-current"));
let ticking = false;
function update() {
  ticking = false;
  const vh = window.innerHeight;
  const focus = Math.max(vh * 0.33, header.offsetHeight + 48);
  const motion = !reducedMotion.matches;

  if (hero || article) {
    let active = -1;
    // The final section can be too short to reach the focus line on tall screens.
    const atEnd = scrollY > 0 && scrollY + vh >= document.documentElement.scrollHeight - 1;
    sections.forEach((section, index) => {
      if (section && (atEnd || section.getBoundingClientRect().top <= focus)) active = index;
    });
    if (active !== current) {
      links[current]?.removeAttribute("aria-current");
      links[active]?.setAttribute("aria-current", sections[active] === hero ? "page" : "location");
      current = active;
    }
  }

  if (article) {
    const bottom = article.getBoundingClientRect().bottom + scrollY;
    header.style.setProperty("--read", String(clamp(scrollY / Math.max(1, bottom - vh))));
  }
  if (timeline && employers) {
    const track = timeline.getBoundingClientRect();
    const line = vh * 0.48;
    const progress = clamp((line - track.top - 22) / (track.height - 34));
    timeline.style.setProperty("--progress", String(progress));
    let active = 0;
    employers.forEach((item, index) => {
      if (item.getBoundingClientRect().top + 22 <= line) active = index;
    });
    employers.forEach((item, i) => item.classList.toggle("current", i === active));
  }
  if (!motion) return;
  if (hero) {
    const progress = clamp(scrollY / hero.offsetHeight);
    hero.style.setProperty("--exit", progress.toFixed(3));
  }
  for (const element of visuals) {
    const bounds = element.getBoundingClientRect();
    if (bounds.top > vh || bounds.bottom < 0) continue;
    const progress = (vh - bounds.top) / (vh + bounds.height);
    element.style.setProperty("--art-progress", progress.toFixed(3));
  }
}

function scheduleUpdate() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}

// Animations are added only once the content is on screen. Without JS or
// motion, every section is already in its final position.
const reveal = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const element = entry.target as HTMLElement;
    reveal.unobserve(element);
    if (reducedMotion.matches || entry.boundingClientRect.top < window.innerHeight * 0.15) continue;
    const delay = parseFloat(getComputedStyle(element).getPropertyValue("--delay")) || 0;
    element.animate(
      [
        { opacity: 0, transform: "translateY(38px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 740, delay, easing: "cubic-bezier(.16,.76,.2,1)", fill: "backwards", id: "entrance" },
    );
  }
});
document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) {
    document
      .getAnimations()
      .filter((a) => a.id === "entrance")
      .forEach((a) => a.finish());
  }
  scheduleUpdate();
});
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.body);
update();
