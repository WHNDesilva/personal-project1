document.addEventListener('DOMContentLoaded', () => {
  console.log('Page initialized');

  // ---------- LANGUAGE PERSISTENCE ----------
  const initLanguage = () => {
    const langSelects = document.querySelectorAll('.lang-select');
    const defaultLang = localStorage.getItem('language') || 'en';

    langSelects.forEach(select => {
      select.value = defaultLang;
      select.addEventListener('change', (e) => {
        const newLang = e.target.value;
        localStorage.setItem('language', newLang);
        updateNavLinks(newLang);
        changeLanguage(newLang);
      });
    });

    updateNavLinks(defaultLang);
  };

  const updateNavLinks = (lang) => {
    const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');
    const currentPath = window.location.pathname;
    const fileName = currentPath.split('/').pop();
    const currentBaseName = fileName.replace('-si', '').replace('.html', '');

    navLinks.forEach(link => {
      const page = link.dataset.page;
      if (page) {
        link.href = lang === 'si' ? `${page}-si.html` : `${page}.html`;
        link.classList.remove('active');
        link.removeAttribute('aria-current');
        if (page === currentBaseName) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      }
    });
  };

  window.changeLanguage = function(lang) {
    localStorage.setItem('language', lang);
    const currentPath = window.location.pathname;
    const fileName = currentPath.split('/').pop();
    const baseName = fileName.replace('-si', '').replace('.html', '');
    const newPage = lang === 'si' ? `${baseName}-si.html` : `${baseName}.html`;
    window.location.href = newPage;
  };

  initLanguage();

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

  // ---------- MOBILE MENU / SIDEBAR ----------
  const menuBtn = document.querySelector('.menu-btn');
  const sidebar = document.querySelector('.sidebar');

  window.toggleSidebar = function() {
    sidebar.classList.toggle('open');
    menuBtn.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  };

  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('open');
      menuBtn.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });

  document.addEventListener('click', e => {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove('open');
      menuBtn.classList.remove('open');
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
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.sticky-header')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

// ---------- ABOUT1 CAROUSEL ----------
 const slides = document.querySelectorAll('#image-slider .slide');
  const prevButton = document.querySelector('#image-slider .prev');
  const nextButton = document.querySelector('#image-slider .next');
  const dotsContainer = document.querySelector('#image-slider .slider-dots');
  let currentSlide = 0;
  const autoSlideInterval = 7000;

  if (!slides.length || !prevButton || !nextButton || !dotsContainer) {
    console.error('Slider initialization failed: Missing elements');
    return;
  }

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => {
      currentSlide = index;
      updateSlides();
    });
    dotsContainer.appendChild(dot);
  });

  function updateSlides() {
    slides.forEach((slide, index) => {
      slide.classList.remove('active');
      const dot = dotsContainer.children[index];
      dot.classList.remove('active');
      if (index === currentSlide) {
        slide.classList.add('active');
        dot.classList.add('active');
      }
    });
  }

  function goToPrevSlide() {
    currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
    updateSlides();
  }

  function goToNextSlide() {
    currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
    updateSlides();
  }

  prevButton.addEventListener('click', goToPrevSlide);
  nextButton.addEventListener('click', goToNextSlide);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToPrevSlide();
    else if (e.key === 'ArrowRight') goToNextSlide();
  });

  let autoSlideTimer = null;
  function startAutoSlide() {
    if (autoSlideInterval > 0) {
      autoSlideTimer = setInterval(goToNextSlide, autoSlideInterval);
    }
  }

  function stopAutoSlide() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  prevButton.addEventListener('click', stopAutoSlide);
  nextButton.addEventListener('click', stopAutoSlide);
  document.addEventListener('keydown', stopAutoSlide);

  updateSlides();
  startAutoSlide();

  document.querySelector('#image-slider').addEventListener('mouseenter', stopAutoSlide);
  document.querySelector('#image-slider').addEventListener('mouseleave', startAutoSlide);




  // ---------- STAFF SECTION TOGGLE ----------
  const initStaffSection = () => {
    const tabButtons = document.querySelectorAll('.staff-tabs .tab-btn');
    const staffSections = document.querySelectorAll('.staff-section');
    
    if (tabButtons.length === 0) {
      console.warn('No tab buttons found in staff-tabs');
      return;
    }
    
    tabButtons.forEach(button => {
      button.removeEventListener('click', handleTabClick);
      button.addEventListener('click', handleTabClick);
    });

    function handleTabClick() {
      const targetTab = this.dataset.tab;
      tabButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      staffSections.forEach(section => {
        section.classList.remove('active');
        if (section.classList.contains(`${targetTab}-staff`)) {
          section.classList.add('active');
        }
      });
    }
  };

  // ---------- STAFF READ MORE TOGGLE ----------
  const initStaffReadMore = () => {
    const readMoreButtons = document.querySelectorAll('.staff-card .read-more');
    
    if (readMoreButtons.length === 0) {
      console.warn('No read-more buttons found in staff section');
      return;
    }
    
    readMoreButtons.forEach(button => {
      button.removeEventListener('click', handleReadMoreClick);
      button.addEventListener('click', handleReadMoreClick);
    });

    function handleReadMoreClick(e) {
      e.stopPropagation();
      const details = this.previousElementSibling;
      if (details && details.classList.contains('staff-details')) {
        details.classList.toggle('active');
        this.classList.toggle('active');
        const isExpanded = details.classList.contains('active');
        this.setAttribute('aria-expanded', isExpanded);
        this.textContent = isExpanded ? 'Read Less' : 'Read More';
      } else {
        console.warn('No staff-details element found', this);
      }
    }
  };

  // ---------- ANIMATE ELEMENTS ON SCROLL ----------
  const initScrollAnimations = () => {
    const animatedElements = document.querySelectorAll('.about2-item, .temple-block, .staff-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(50px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  };

  initStaffSection();
  initStaffReadMore();
  initScrollAnimations();

  // ---------- RESIZE HANDLER ----------
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {}, 250);
  });
});