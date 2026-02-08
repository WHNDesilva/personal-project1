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

  // Initialize language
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
});



document.addEventListener('DOMContentLoaded', function() {
  // Course filtering functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterValue = this.dataset.filter;
      
      // Filter courses
      courseCards.forEach(card => {
        if (filterValue === 'all' || card.dataset.category === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // View More/Less functionality
  const viewButtons = document.querySelectorAll('.view-details-btn');
  
  viewButtons.forEach(button => {
    // Get the details div right before each button
    const details = button.previousElementSibling;
    
    // Set initial state (collapsed)
    details.classList.remove('active');
    button.textContent = 'View More';
    
    // Click handler
    button.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // Toggle the active class
      const isExpanded = details.classList.toggle('active');
      
      // Update button text
      button.textContent = isExpanded ? 'View Less' : 'View More';
    });
  });

  // Close all details when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.classList.contains('view-details-btn')) {
      viewButtons.forEach(button => {
        const details = button.previousElementSibling;
        details.classList.remove('active');
        button.textContent = 'View More';
      });
    }
  });
});





//for courses certificate info

document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('certModal');
  const certItem = document.querySelector('.certification-item');
  const closeBtn = document.querySelector('.close-cert');

  // Click to view certificate
  certItem.addEventListener('click', function() {
    modal.style.display = "block";
  });

  // Close modal
  closeBtn.addEventListener('click', function() {
    modal.style.display = "none";
  });

  // Close when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
});