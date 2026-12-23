// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav background on scroll
const navWrap = document.querySelector(".nav-wrap");
const onScroll = () => navWrap.classList.toggle("scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Project filters
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    const f = btn.dataset.filter;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.tags.split(" ").includes(f);
      card.classList.toggle("is-hidden", !show);
    });
  });
});

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 6, 5) * 60}ms`;
  io.observe(el);
});

// Reduce motion button in the footer
const root = document.documentElement;
const motionBtn = document.querySelector(".motion-toggle");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const readMotionPref = () => {
  try {
    return localStorage.getItem("reduce-motion") === "1";
  } catch (err) {
    return false;
  }
};
const applyMotion = (on) => {
  root.classList.toggle("reduce-motion", on);
  if (motionBtn) {
    motionBtn.setAttribute("aria-pressed", String(on));
    motionBtn.textContent = on ? "Animations off" : "Reduce motion";
  }
};
applyMotion(readMotionPref());
if (motionBtn) {
  motionBtn.addEventListener("click", () => {
    const on = !root.classList.contains("reduce-motion");
    applyMotion(on);
    try {
      localStorage.setItem("reduce-motion", on ? "1" : "0");
    } catch (err) {
      /* Private mode can block storage. The button still works for this page. */
    }
  });
}

// Back to top links: work every time, even when #top is already in the URL
document.querySelectorAll('a[href="#top"]').forEach((link) =>
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const calm = prefersReducedMotion.matches || root.classList.contains("reduce-motion");
    window.scrollTo({
      top: 0,
      behavior: calm ? "auto" : "smooth",
    });
    if (history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  })
);

// Placeholder buttons in casting section
document.querySelectorAll("[data-placeholder]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.textContent = "Add a video link to enable this";
  });
});
