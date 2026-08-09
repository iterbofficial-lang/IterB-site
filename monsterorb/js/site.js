(() => {
  const cfg = window.MONSTER_ORB || {};

  // Nav scroll state
  const nav = document.querySelector(".site-nav");
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Contact / store links from config
  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    const email = cfg.contactEmail || "";
    const isPlaceholder = !email || /REPLACE_WITH_YOUR_EMAIL|example\.com/i.test(email);
    if (el.tagName === "A") {
      if (isPlaceholder) {
        el.setAttribute("href", "#");
        el.addEventListener("click", (e) => e.preventDefault());
        el.textContent = "メールアドレス未設定";
      } else {
        el.setAttribute("href", `mailto:${email}`);
        el.textContent = email;
      }
    } else {
      el.textContent = isPlaceholder ? "（config.js で設定してください）" : email;
    }
  });

  document.querySelectorAll("[data-config-warning]").forEach((el) => {
    const email = cfg.contactEmail || "";
    const isPlaceholder = !email || /REPLACE_WITH_YOUR_EMAIL|example\.com/i.test(email);
    el.hidden = !isPlaceholder;
  });

  document.querySelectorAll("[data-store='apple']").forEach((el) => {
    if (cfg.appStoreUrl) {
      el.setAttribute("href", cfg.appStoreUrl);
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("href", "#download");
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", (e) => {
        if (!cfg.appStoreUrl) {
          e.preventDefault();
          document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });

  document.querySelectorAll("[data-store='google']").forEach((el) => {
    if (cfg.playStoreUrl) {
      el.setAttribute("href", cfg.playStoreUrl);
    } else {
      el.setAttribute("href", "#download");
      el.addEventListener("click", (e) => {
        if (!cfg.playStoreUrl) {
          e.preventDefault();
          document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });

  // Soft parallax for hero background
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, window.innerHeight);
        heroBg.style.translate = `0 ${y * 0.22}px`;
      },
      { passive: true }
    );
  }

  // Cursor orb
  if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("has-pointer");
    const orb = document.createElement("div");
    orb.className = "cursor-orb";
    document.body.appendChild(orb);
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
      },
      { passive: true }
    );

    const follow = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      orb.style.left = `${x}px`;
      orb.style.top = `${y}px`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  // Magnetic buttons
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.12}px, ${dy * 0.18 - 3}px) scale(1.02)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  // Year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
