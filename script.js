/* ==========================================================================
   PORTOFOLIO — MAHDALIA NUR KAMILA
   File JavaScript: interaksi navbar, smooth scroll, menu aktif, dan animasi.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ============ 1. TAHUN OTOMATIS DI FOOTER ============ */
  const tahunEl = document.getElementById("tahunSekarang");
  if (tahunEl) {
    tahunEl.textContent = new Date().getFullYear();
  }

  /* ============ 2. NAVBAR: efek saat halaman di-scroll ============ */
  const navbar = document.getElementById("navbar");
  const NAVBAR_HEIGHT = 76; // tinggi navbar (px), dipakai juga untuk offset scroll

  function updateNavbarStyle() {
    if (window.scrollY > 12) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }
  updateNavbarStyle();
  window.addEventListener("scroll", updateNavbarStyle);

  /* ============ 3. MENU HAMBURGER (tampilan mobile) ============ */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  // Tutup menu mobile otomatis saat salah satu link diklik
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ============ 4. SMOOTH SCROLL SAAT MENU NAVIGASI DIKLIK ============ */
  // Menghitung offset supaya konten tidak tertutup navbar fixed
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const targetPosition =
        targetEl.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT + 1;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  /* ============ 5. MENU NAVIGASI AKTIF SESUAI SECTION YANG TERLIHAT ============ */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");

          navLinks.forEach((link) => {
            link.classList.toggle(
              "active-link",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    },
    {
      // Anggap section "aktif" saat berada di sekitar tengah layar
      rootMargin: `-${NAVBAR_HEIGHT + 40}px 0px -55% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ============ 6. ANIMASI MUNCUL SAAT ELEMEN DI-SCROLL (reveal) ============ */
  const revealElements = document.querySelectorAll("[data-reveal]");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // animasi cukup dijalankan sekali
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

});
