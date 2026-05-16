/* ================================================
   TABARK WEBSITE - JAVASCRIPT (Fixed & Simplified)
   ================================================ */

// ===== STATE =====
var currentSection = null;
var isLandingVisible = true;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  initPreloader();
  initParticles();
  initScrollHandlers();
  initAnimateOnScroll();
});

/* ========================================
   PRELOADER
======================================== */
function initPreloader() {
  var preloader = document.getElementById('preloader');
  var landing   = document.getElementById('landing-page');
  var mainSite  = document.getElementById('main-site');

  if (!preloader) return;

  // Make sure landing is visible, main site hidden at start
  if (landing)  { landing.style.display  = 'flex'; landing.style.opacity = '0'; }
  if (mainSite) { mainSite.style.display = 'none'; }

  setTimeout(function() {
    preloader.style.transition = 'opacity 0.5s ease';
    preloader.style.opacity = '0';
    setTimeout(function() {
      preloader.style.display = 'none';
      // Fade landing page in
      if (landing) {
        landing.style.transition = 'opacity 0.6s ease';
        landing.style.opacity = '1';
      }
      initParticles();
    }, 500);
  }, 2200);
}

/* ========================================
   PARTICLES
======================================== */
function initParticles() {
  var container = document.getElementById('particles');
  if (!container) return;
  container.innerHTML = '';

  var count = window.innerWidth < 640 ? 10 : 20;
  for (var i = 0; i < count; i++) {
    var p    = document.createElement('div');
    var size = Math.random() * 4 + 2;
    var x    = Math.random() * 100;
    var dur  = (Math.random() * 8 + 6).toFixed(1);
    var del  = (Math.random() * 8).toFixed(1);
    p.className = 'particle';
    p.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + x + '%;animation-duration:' + dur + 's;animation-delay:' + del + 's;';
    container.appendChild(p);
  }
}

/* ========================================
   ENTER A SECTION (called from landing cards)
======================================== */
function enterSection(section) {
  var landing  = document.getElementById('landing-page');
  var mainSite = document.getElementById('main-site');

  if (!landing || !mainSite) return;

  // Animate landing out
  landing.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  landing.style.opacity    = '0';
  landing.style.transform  = 'scale(1.04)';

  setTimeout(function() {
    landing.style.display = 'none';
    isLandingVisible = false;

    // Show main site
    mainSite.style.display = 'block';
    mainSite.style.opacity = '0';
    mainSite.style.transition = 'opacity 0.5s ease';

    // Show the chosen section
    showSection(section);

    // Trigger reflow then fade in
    void mainSite.offsetWidth;
    mainSite.style.opacity = '1';

    showFloatingButtons();
    window.scrollTo(0, 0);
  }, 500);
}

/* ========================================
   SWITCH SECTION (from navbar)
======================================== */
function switchSection(section) {
  if (currentSection === section) return;

  var allSections = document.querySelectorAll('.site-section');
  allSections.forEach(function(s) { s.style.display = 'none'; });

  showSection(section);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ========================================
   SHOW A SECTION
======================================== */
function showSection(section) {
  // Hide all sections first
  var allSections = document.querySelectorAll('.site-section');
  allSections.forEach(function(s) { s.style.display = 'none'; });

  // Show target
  var target = document.getElementById('section-' + section);
  if (!target) return;

  target.style.display = 'block';
  target.style.opacity = '0';
  target.style.transition = 'opacity 0.4s ease';

  void target.offsetWidth; // reflow
  target.style.opacity = '1';

  currentSection = section;
  updateNavSwitcher(section);
  updateNavLinks(section);
}

/* ========================================
   NAV SWITCHER ACTIVE STATE
======================================== */
function updateNavSwitcher(section) {
  document.querySelectorAll('.switcher-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  var active = document.getElementById('btn-' + section);
  if (active) active.classList.add('active');
}

/* ========================================
   NAV LINKS
======================================== */
var navLinksConfig = {
  store: [
    { label: 'الرئيسية',   target: 'store-home' },
    { label: 'الأصباغ',    target: 'store-products' },
    { label: 'مواد البناء', target: 'store-products' },
    { label: 'مميزاتنا',   target: 'store-features' },
    { label: 'موقعنا',     target: 'store-contact' }
  ],
  company: [
    { label: 'الرئيسية',       target: 'company-home' },
    { label: 'من نحن',          target: 'company-about' },
    { label: 'تزيين الحدائق',   target: 'company-garden' },
    { label: 'ديكورات المنازل', target: 'company-decor' },
    { label: 'تواصل',           target: 'company-contact' }
  ]
};

function updateNavLinks(section) {
  var navEl       = document.getElementById('nav-links');
  var mobileNavEl = document.getElementById('mobile-nav-links');
  if (!navEl) return;

  var links = navLinksConfig[section] || [];
  var html  = links.map(function(l) {
    return '<span class="nav-link" onclick="smoothScroll(\'' + l.target + '\')">' + l.label + '</span>';
  }).join('');

  navEl.innerHTML       = html;
  if (mobileNavEl) mobileNavEl.innerHTML = html;
}

/* ========================================
   BACK TO LANDING
======================================== */
function backToLanding() {
  var mainSite = document.getElementById('main-site');
  var landing  = document.getElementById('landing-page');

  mainSite.style.transition = 'opacity 0.4s ease';
  mainSite.style.opacity    = '0';

  setTimeout(function() {
    mainSite.style.display = 'none';

    landing.style.display   = 'flex';
    landing.style.transform = 'scale(1)';
    landing.style.opacity   = '0';
    landing.style.transition = 'opacity 0.5s ease';
    isLandingVisible = true;

    void landing.offsetWidth;
    landing.style.opacity = '1';

    hideFloatingButtons();
    window.scrollTo(0, 0);
  }, 400);
}

/* ========================================
   SMOOTH SCROLL
======================================== */
function smoothScroll(targetId) {
  var el = document.getElementById(targetId);
  if (!el) return;
  var top = el.getBoundingClientRect().top + window.pageYOffset - 80;
  window.scrollTo({ top: top, behavior: 'smooth' });
  closeMobileMenu();
}

function scrollToContact() {
  if (currentSection) smoothScroll(currentSection + '-contact');
}

/* ========================================
   MOBILE MENU
======================================== */
function toggleMobileMenu() {
  var menu      = document.getElementById('mobile-menu');
  var hamburger = document.getElementById('hamburger');
  if (!menu) return;
  var open = menu.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open', open);
}

function closeMobileMenu() {
  var menu      = document.getElementById('mobile-menu');
  var hamburger = document.getElementById('hamburger');
  if (menu)      menu.classList.remove('open');
  if (hamburger) hamburger.classList.remove('open');
}

/* ========================================
   FLOATING BUTTONS
======================================== */
function showFloatingButtons() {
  setTimeout(function() {
    var wa = document.getElementById('whatsapp-float');
    if (wa) wa.classList.add('visible');
  }, 800);
}

function hideFloatingButtons() {
  var wa = document.getElementById('whatsapp-float');
  if (wa) wa.classList.remove('visible');
  var st = document.getElementById('scroll-top');
  if (st) st.classList.remove('visible');
}

/* ========================================
   SCROLL HANDLERS
======================================== */
function initScrollHandlers() {
  var navbar    = document.getElementById('navbar');
  var scrollTop = document.getElementById('scroll-top');

  window.addEventListener('scroll', function() {
    if (isLandingVisible) return;
    var y = window.pageYOffset;

    if (navbar) navbar.classList.toggle('scrolled', y > 80);
    if (scrollTop) scrollTop.classList.toggle('visible', y > 400);
  });
}

/* ========================================
   ANIMATE ON SCROLL
======================================== */
function initAnimateOnScroll() {
  var selectors = [
    '.feature-card', '.why-item', '.testimonial-card',
    '.about-grid > *', '.contact-grid > *', '.section-header',
    '.more-products-note', '.vcard', '.photo-item', '.gallery-feature',
    '.prod-cat-header', '.gallery-features-row'
  ];

  selectors.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) {
      el.classList.add('animate-in');
    });
  });

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var siblings = [];
      if (entry.target.parentElement) {
        siblings = Array.from(entry.target.parentElement.children)
          .filter(function(c) { return c.classList.contains('animate-in'); });
      }
      var idx   = siblings.indexOf(entry.target);
      var delay = Math.min(idx * 70, 350);
      setTimeout(function() {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-in').forEach(function(el) {
    observer.observe(el);
  });
}

/* ========================================
   KEYBOARD: ESC closes menu / back to landing
======================================== */
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMobileMenu();
    if (!isLandingVisible) backToLanding();
  }
});

/* ========================================
   CLOSE MOBILE MENU ON OUTSIDE CLICK
======================================== */
document.addEventListener('click', function(e) {
  var menu      = document.getElementById('mobile-menu');
  var hamburger = document.getElementById('hamburger');
  if (
    menu && menu.classList.contains('open') &&
    !menu.contains(e.target) &&
    hamburger && !hamburger.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

/* ========================================
   ACTIVE NAV LINK CSS
======================================== */
(function() {
  var s = document.createElement('style');
  s.textContent = '.nav-link.active-link { color: var(--gold) !important; background: rgba(200,168,75,0.08) !important; }';
  document.head.appendChild(s);
})();
