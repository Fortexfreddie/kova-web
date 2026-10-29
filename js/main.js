/**
 * KOVA DIGITAL MARKET LIMITED — CORE JAVASCRIPT
 * Accessible, Lightweight, High-Performance Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initSmoothScroll();
  initMarketplaceFilter();
  initFaqAccordion();
  initDownloadModal();
  initLegalModals();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. STICKY HEADER SCROLL EFFECT
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  const toggleDrawer = (open) => {
    const isOpen = open !== undefined ? open : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    toggleBtn.classList.toggle('active', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => toggleDrawer());

  navLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleDrawer(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. SMOOTH SCROLL WITH HEADER OFFSET
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  const header = document.querySelector('.site-header');
  const headerHeight = header ? header.offsetHeight : 72;

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#download-modal' || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - (headerHeight + 16);

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. MARKETPLACE CATEGORY FILTERING
   -------------------------------------------------------------------------- */
function initMarketplaceFilter() {
  const chips = document.querySelectorAll('.category-chip');
  const cards = document.querySelectorAll('.marketplace-card');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const category = chip.getAttribute('data-category');
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items for a clean single-open accordion feel
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherBtn = otherItem.querySelector('.faq-question-btn');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('active', !isActive);
      btn.setAttribute('aria-expanded', String(!isActive));
    });
  });
}

/* --------------------------------------------------------------------------
   6. DOWNLOAD MODAL INTERACTION
   -------------------------------------------------------------------------- */
function initDownloadModal() {
  const modal = document.querySelector('#download-modal');
  const openButtons = document.querySelectorAll('[data-open-modal="download"]');
  const closeBtn = document.querySelector('.modal-close-btn');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input');
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Handle phone/email notification form
  const form = modal.querySelector('#app-notify-form');
  const feedback = modal.querySelector('#form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value.trim() !== '') {
        feedback.textContent = `You're on the early launch list! We will notify ${input.value} the moment we launch.`;
        feedback.style.display = 'block';
        feedback.style.color = '#2C9B43';
        input.value = '';
        setTimeout(() => {
          feedback.style.display = 'none';
          closeModal();
        }, 3000);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   7. SCROLL REVEAL ANIMATIONS (SUBTLE, ZERO JANK)
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   8. LEGAL MODALS (PRIVACY POLICY & TERMS & CONDITIONS POPUPS)
   -------------------------------------------------------------------------- */
function initLegalModals() {
  const openButtons = document.querySelectorAll('[data-open-modal="privacy"], [data-open-modal="terms"]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const privacyModal = document.getElementById('privacy-modal');
  const termsModal = document.getElementById('terms-modal');

  const openModal = (modal) => {
    if (!modal) return;
    const drawer = document.querySelector('.mobile-nav-drawer');
    const toggleBtn = document.querySelector('.mobile-menu-btn');
    if (drawer && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      if (toggleBtn) {
        toggleBtn.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus first focusable element (Back button) for accessibility
    const backBtn = modal.querySelector('.legal-back-btn');
    if (backBtn) backBtn.focus();
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('open');
    // Check if any other modal is open before restoring body scroll
    const anyOpen = document.querySelector('.legal-modal-backdrop.open, .download-modal-backdrop.open');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  };

  // Open button handlers
  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetType = btn.getAttribute('data-open-modal');
      if (targetType === 'privacy') openModal(privacyModal);
      if (targetType === 'terms') openModal(termsModal);
    });
  });

  // Close & Back button handlers
  closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetType = btn.getAttribute('data-close-modal');
      if (targetType === 'privacy') closeModal(privacyModal);
      if (targetType === 'terms') closeModal(termsModal);
    });
  });

  // Backdrop click closes modal
  [privacyModal, termsModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Keyboard accessibility: ESC key closes open modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (privacyModal && privacyModal.classList.contains('open')) {
        closeModal(privacyModal);
      }
      if (termsModal && termsModal.classList.contains('open')) {
        closeModal(termsModal);
      }
    }
  });
}
