document.addEventListener('DOMContentLoaded', () => {
  console.log('Page initialized');

  // ---------- LANGUAGE PERSISTENCE ----------
  const initLanguage = () => {
    const langSelects = document.querySelectorAll('.lang-select');
    const defaultLang = localStorage.getItem('language') || 'en';

    // Set the language selector value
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
        // Update href based on language
        link.href = lang === 'si' ? `${page}-si.html` : `${page}.html`;

        // Remove existing active class
        link.classList.remove('active');
        link.removeAttribute('aria-current');

        // Add active class and aria-current if the link matches the current page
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

// ---------- STAT NUMBER ANIMATION WITH PLUS ----------
const initStatNumbers = () => {
  const statNumbers = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stat = entry.target;
        const targetCount = parseInt(stat.getAttribute('data-count'), 10);
        let currentCount = 0;
        const duration = 2000; // Animation duration in ms
        const increment = targetCount / (duration / 16); // ~60fps

        const updateCount = () => {
          currentCount += increment;
          if (currentCount >= targetCount) {
            stat.textContent = targetCount + "+"; // final with +
            stat.classList.add('visible');
            return;
          }
          stat.textContent = Math.ceil(currentCount) + "+"; // keep + while counting
          requestAnimationFrame(updateCount);
        };

        stat.classList.add('visible');
        updateCount();
        observer.unobserve(stat);
      }
    });
  }, { threshold: 0.1 });

  statNumbers.forEach(stat => {
    observer.observe(stat);
  });



    // Fallback: Ensure stats are visible if not in view after 3 seconds
    setTimeout(() => {
      statNumbers.forEach(stat => {
        if (!stat.classList.contains('visible')) {
          console.warn('Fallback: Forcing visibility for stat:', stat);
          const targetCount = parseInt(stat.getAttribute('data-count').trim(), 10);
          stat.textContent = isNaN(targetCount) ? '0' : targetCount;
          if (!stat.querySelector('.plus')) {
            const plusSpan = document.createElement('span');
            plusSpan.classList.add('plus');
            plusSpan.textContent = '+';
            stat.appendChild(plusSpan);
          }
          stat.classList.add('visible');
        }
      });
    }, 3000);
  };




// ---------- SLIDER FUNCTIONALITY ----------
  const initSlider = () => {
    const slider = document.querySelector('.testimonial-slider');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevButton = document.querySelector('.slider-prev');
    const nextButton = document.querySelector('.slider-next');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentIndex = 0;

    // Return early if required elements are missing
    if (!slider || !slides.length || !prevButton || !nextButton || !dotsContainer) {
      console.warn('Testimonial slider elements missing, skipping initialization');
      return;
    }

    // Clear existing dots to prevent duplicates
    dotsContainer.innerHTML = '';

    // Create exactly 3 dots (assuming 3 slides)
    const maxDots = Math.min(slides.length, 3); // Enforce maximum of 3 dots
    for (let index = 0; index < maxDots; index++) {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
      if (index === 0) dot.classList.add('active');
      dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.slider-dot');

    // Function to update slider state
    const updateSlider = (index) => {
      // Remove active class from all slides and dots
      slides.forEach((slide) => slide.classList.remove('active'));
      dots.forEach((dot) => dot.classList.remove('active'));

      // Add active class to current slide and dot
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      currentIndex = index;
    };

    // Initialize slider (first slide is already active in HTML)
    updateSlider(0);

    // Previous button click
    prevButton.addEventListener('click', () => {
      let newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = maxDots - 1; // Loop to last slide (max 3)
      updateSlider(newIndex);
    });

    // Next button click
    nextButton.addEventListener('click', () => {
      let newIndex = currentIndex + 1;
      if (newIndex >= maxDots) newIndex = 0; // Loop to first slide (max 3)
      updateSlider(newIndex);
    });

    // Dot click
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        updateSlider(index);
      });
    });
  };

// Add to initialization
initLanguage();
initScrollAnimations();
initStatNumbers();
initSlider(); // Ensure this is called


  // ---------- INITIALIZE ALL FUNCTIONALITIES ----------
  initLanguage();
  initScrollAnimations();
  initStatNumbers(); // Only include defined functions
  initSlider(); // Add slider initialization

  // ---------- RESIZE HANDLER ----------
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Reinitialize anything that might need it on resize
    }, 250);
  });
});