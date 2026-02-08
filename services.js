// function toggleSidebar() {
//   const sidebar = document.getElementById("sidebar");
//   sidebar.style.left = sidebar.style.left === "0px" ? "-250px" : "0px";
// }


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
    // Treatment Filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    const treatmentCards = document.querySelectorAll('.treatment-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const category = this.dataset.category;

            treatmentCards.forEach((card, index) => {
                const isVisible = category === 'all' || card.dataset.category === category;
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = isVisible ? '1' : '0';
                card.style.transform = isVisible ? 'translateY(0)' : 'translateY(30px)';
                card.style.display = isVisible ? 'block' : 'none';
                card.style.transitionDelay = `${index * 0.05}s`;
            });
        });
    });

    // Product Filtering
    const productCatBtns = document.querySelectorAll('.product-cat-btn');
    const productCards = document.querySelectorAll('.product-card');

    productCatBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            productCatBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const category = this.dataset.productCat;

            productCards.forEach((card, index) => {
                const isVisible = category === 'all' || card.dataset.productCat === category;
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = isVisible ? '1' : '0';
                card.style.transform = isVisible ? 'translateY(0)' : 'translateY(30px)';
                card.style.display = isVisible ? 'block' : 'none';
                card.style.transitionDelay = `${index * 0.05}s`;
            });
        });
    });

    // Modal Functionality
    const modal = document.getElementById('treatmentModal');
    const closeBtn = document.querySelector('.close-modal');
    const treatmentBtns = document.querySelectorAll('.treatment-btn');
    const productBtns = document.querySelectorAll('.product-btn');

    function openModal(title, content) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = content;
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
        modal.scrollIntoView({ behavior: 'smooth', block: 'start' });
        modal.setAttribute('aria-hidden', 'false');
        modal.focus();
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        modal.setAttribute('aria-hidden', 'true');
    }

    // Treatment Modal
    treatmentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.treatment-card');
            const title = card.querySelector('h3').textContent;
            const details = `
                <div class="modal-treatment">
                    <h3>${title} Protocol</h3>
                    <p class="modal-description">${card.querySelector('p').textContent}</p>
                    <div class="modal-highlights">
                        ${Array.from(card.querySelectorAll('.treatment-details li')).map(li => `
                            <div class="modal-row">
                                ${li.innerHTML}
                            </div>
                        `).join('')}
                    </div>
                    <h4>What's Included:</h4>
                    <ul class="modal-includes">
                        <li><i class="fas fa-check-circle"></i> Personalized herbal formulations</li>
                        <li><i class="fas fa-check-circle"></i> Weekly therapy sessions</li>
                        <li><i class="fas fa-check-circle"></i> Dietary guidelines</li>
                        <li><i class="fas fa-check-circle"></i> Progress monitoring</li>
                    </ul>
                </div>
            `;
            openModal(`${title} Treatment`, details);
        });
    });

    // Product Modal
    productBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const title = card.querySelector('h3').textContent;
            const price = card.querySelector('.product-price').textContent;
            const description = card.querySelector('p').textContent;
            const details = `
                <div class="modal-product">
                    <div class="product-image-modal">
                        <img src="${card.querySelector('img').src}" alt="${title}">
                    </div>
                    <div class="product-info-modal">
                        <h3>${title}</h3>
                        <p class="product-price-modal">${price}</p>
                        <p class="product-description">${description}</p>
                        <div class="product-details">
                            <h4>Key Benefits:</h4>
                            <ul class="benefits-list">
                                <li><i class="fas fa-check-circle"></i> 100% natural herbal ingredients</li>
                                <li><i class="fas fa-check-circle"></i> Prepared using traditional methods</li>
                                <li><i class="fas fa-check-circle"></i> No artificial additives or preservatives</li>
                            </ul>
                            <h4>Traditional Usage:</h4>
                            <p>This formulation has been used in Ayurveda for centuries to support ${description.toLowerCase()}.</p>
                        </div>
                    </div>
                </div>
            `;
            openModal("Product Details", details);
        });
    });

    // Close Modal
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Keyboard Accessibility
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});