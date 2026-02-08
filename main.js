// ==========================
// MAIN JS (Global)
// ==========================

document.addEventListener('DOMContentLoaded', () => {

  // ---------- PRELOADER ----------
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.classList.add('fade-out');
      setTimeout(() => preloader.style.display = 'none', 500);
    });
  }

  // ---------- STICKY HEADER ----------
  const header = document.querySelector('.sticky-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 100);
    });
  }

  // ---------- SIDEBAR / MOBILE MENU ----------
  const menuBtn = document.querySelector('.menu-btn');
  const sidebar = document.querySelector('.sidebar');

  menuBtn?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    menuBtn.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });

  // Close sidebar on link click
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      menuBtn?.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });

  // Close sidebar on outside click
  document.addEventListener('click', e => {
    if (!sidebar?.contains(e.target) && !menuBtn?.contains(e.target)) {
      sidebar?.classList.remove('open');
      menuBtn?.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }
  });

  // ---------- BACK TO TOP BUTTON ----------
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- SMOOTH SCROLL FOR ANCHORS ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });

  // ---------- AOS-LIKE ANIMATIONS ----------
  const aosElements = document.querySelectorAll('[data-aos]');
  if (aosElements.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animated');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    aosElements.forEach(el => observer.observe(el));
  }

});
