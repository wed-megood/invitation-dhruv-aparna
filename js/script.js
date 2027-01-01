/* Choudhary Family wedding invitation interactions */
(() => {
  "use strict";

  const weddingDateTime = "2027-02-02T20:00:00+05:30";

  // Open the invitation cover. Music starts only when the guest taps the button.
  const cover = document.getElementById("cover");
  const openButton = document.getElementById("openInvite");
  if (cover && openButton) {
    document.body.classList.add("cover-on");
    openButton.focus();
    const page = [document.getElementById("home"), document.querySelector(".bottom-nav"), document.querySelector(".skip-link")];
    page.forEach((el) => { el.inert = true; });
    openButton.addEventListener("click", () => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      openButton.disabled = true;
      startMusic();
      cover.classList.add("opening");
      window.setTimeout(() => {
        cover.classList.add("is-open");
        document.body.classList.remove("cover-on");
        page.forEach((el) => { el.inert = false; });
        window.setTimeout(() => cover.remove(), calm ? 0 : 700);
      }, calm ? 0 : 1700);
    });
  }

  // Background music with a pause button. Nothing appears if the file is missing.
  function startMusic() {
    const music = new Audio("assets/wedding-music.mp3");
    music.loop = true;
    music.volume = 0.5;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "music-toggle";
    const sync = () => { toggle.textContent = music.paused ? "Play music" : "Pause music"; };
    music.addEventListener("play", () => { sync(); document.body.appendChild(toggle); }, { once: true });
    music.addEventListener("play", sync);
    music.addEventListener("pause", sync);
    toggle.addEventListener("click", () => { if (music.paused) music.play().catch(() => {}); else music.pause(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) music.pause(); });
    music.play().catch(() => {});
  }

  // Show a designed photo placeholder until the family adds the named image files.
  document.querySelectorAll(".photo-frame img").forEach((img) => {
    const frame = img.closest(".photo-frame");
    const markLoaded = () => frame.classList.add("has-photo");
    const markMissing = () => {
      img.classList.add("is-missing");
      frame.classList.remove("has-photo");
    };
    img.addEventListener("load", markLoaded, { once: true });
    img.addEventListener("error", markMissing, { once: true });
    if (img.complete && img.naturalWidth > 0) markLoaded();
    else if (img.complete && img.naturalWidth === 0) markMissing();
  });

  // Wedding countdown (IST).
  const target = new Date(weddingDateTime).getTime();
  const countdown = document.getElementById("countdown");
  const message = document.getElementById("countdown-message");
  const fields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  function updateCountdown() {
    if (!countdown || !message) return;
    const remaining = target - Date.now();
    if (remaining <= 0) {
      countdown.hidden = true;
      message.textContent = remaining > -86400000
        ? "The auspicious day is here. Let the festivities begin!"
        : "Thank you for being part of our celebrations.";
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const values = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
    Object.entries(values).forEach(([key, value]) => {
      if (fields[key]) fields[key].textContent = String(value).padStart(2, "0");
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Subtle reveal on scroll; content remains visible if IntersectionObserver is unavailable.
  const revealTargets = document.querySelectorAll(".section-heading, .event-card, .family-card, .call-row, .intro-copy, .intro-photo, .closing-copy, .closing-photo");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealTargets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Highlight the bottom navigation item for the section currently in view.
  const navLinks = [...document.querySelectorAll(".bottom-nav-link")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));
  }

  // Falling petals (skipped for reduced motion).
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const layer = document.createElement("div");
    layer.className = "petals";
    layer.setAttribute("aria-hidden", "true");
    const count = window.innerWidth < 700 ? 10 : 18;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("i");
      const time = 11 + Math.random() * 10;
      petal.style.cssText = `left:${Math.random() * 100}%;--s:${8 + Math.random() * 9}px;--x:${Math.random() * 140 - 70}px;animation-duration:${time}s;animation-delay:${-Math.random() * time}s`;
      layer.appendChild(petal);
    }
    document.body.appendChild(layer);
  }

})();
