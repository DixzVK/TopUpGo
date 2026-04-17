/* ============================================
   MAIN.JS - Core App Logic & Shared Utilities
   Digital Top-Up Service App
   ============================================ */

'use strict';

/* ============================================
   1. NAVBAR
   ============================================ */

/**
 * Renders the shared navbar into #navbar-mount,
 * highlights the current page's link, and
 * wires up the hamburger toggle + scroll shadow.
 */
function initNavbar() {
  const mount = document.getElementById('navbar-mount');
  if (!mount) return;

  // Detect current page for active-link highlight
  const page = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',   label: 'Home',    icon: '🏠' },
    { href: 'topup.html',   label: 'Top Up',  icon: '⚡' },
    { href: 'qris.html',    label: 'QRIS',    icon: '📱' },
    { href: 'history.html', label: 'History', icon: '📋' },
    { href: 'profile.html', label: 'Profile', icon: '👤' },
  ];

  const linkHTML = links.map(l => `
    <a href="${l.href}"
       class="nav-link ${page === l.href ? 'active' : ''}"
       data-page="${l.href}">
      ${l.label}
    </a>
  `).join('');

  const mobileLinkHTML = links.map(l => `
    <a href="${l.href}"
       class="nav-link ${page === l.href ? 'active' : ''}"
       onclick="closeMobileNav()">
      <span>${l.icon}</span> ${l.label}
    </a>
  `).join('');

  mount.innerHTML = `
    <nav class="navbar" id="main-navbar">
      <div class="navbar-inner">
        <!-- Logo -->
        <a href="index.html" class="navbar-logo">
          <div class="logo-icon">⚡</div>
          <div class="logo-text">Top<span>Up</span>Go</div>
        </a>

        <!-- Desktop links -->
        <div class="navbar-links" id="desktop-links">
          ${linkHTML}
        </div>

        <!-- Desktop CTA -->
        <div class="navbar-cta">
          <a href="topup.html" class="btn btn-primary btn-sm">
            ⚡ Top Up Now
          </a>
          <button class="hamburger" id="hamburger"
                  aria-label="Toggle menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Nav -->
    <div class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Mobile menu">
      ${mobileLinkHTML}
      <div style="margin-top:8px; padding-top:12px; border-top:1px solid var(--gray-100);">
        <a href="topup.html" class="btn btn-primary btn-block">⚡ Start Top Up</a>
      </div>
    </div>
  `;

  // Scroll shadow
  const navbar = document.getElementById('main-navbar');
  const onScroll = () =>
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      closeMobileNav();
    }
  });
}

/** Close mobile nav (called inline from generated HTML) */
function closeMobileNav() {
  const mobileNav = document.getElementById('mobile-nav');
  const hamburger  = document.getElementById('hamburger');
  if (!mobileNav) return;
  mobileNav.classList.remove('open');
  hamburger?.classList.remove('open');
  hamburger?.setAttribute('aria-expanded', 'false');
}

/* ============================================
   2. FOOTER
   ============================================ */

/** Renders the shared footer into #footer-mount */
function initFooter() {
  const mount = document.getElementById('footer-mount');
  if (!mount) return;

  mount.innerHTML = `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="footer-brand">
            <a href="index.html" class="navbar-logo">
              <div class="logo-icon">⚡</div>
              <div class="logo-text">Top<span>Up</span>Go</div>
            </a>
            <p>Fast, secure, and reliable digital top-up services for all your needs — games, e-wallets, and mobile credits.</p>
          </div>

          <!-- Services -->
          <div class="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="topup.html">Mobile Games</a></li>
              <li><a href="topup.html">E-Wallet</a></li>
              <li><a href="topup.html">Pulsa & Data</a></li>
              <li><a href="qris.html">QRIS Pay</a></li>
            </ul>
          </div>

          <!-- Company -->
          <div class="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div class="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} TopUpGo. All rights reserved.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

/* ============================================
   3. SCROLL REVEAL (IntersectionObserver)
   ============================================ */

/**
 * Watches .reveal elements and adds .visible
 * when they enter the viewport.
 */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after triggering (one-shot)
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(el => observer.observe(el));
}

/* ============================================
   4. PAGE TRANSITION
   ============================================ */

/**
 * Creates a colour overlay that sweeps in/out
 * on internal link navigation.
 */
function initPageTransition() {
  // Create overlay element
  const overlay = document.createElement('div');
  overlay.className = 'page-transition-overlay';
  document.body.appendChild(overlay);

  // Play "leave" animation on page load (we arrived from somewhere)
  requestAnimationFrame(() => {
    overlay.classList.add('leaving');
    overlay.addEventListener('animationend', () => {
      overlay.classList.remove('leaving');
    }, { once: true });
  });

  // Intercept internal links
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only handle same-origin, non-anchor, html links
    if (!href || href.startsWith('#') || href.startsWith('http') ||
        href.startsWith('mailto') || href.startsWith('tel')) return;

    link.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.classList.add('entering');
      overlay.addEventListener('animationend', () => {
        window.location.href = href;
      }, { once: true });
    });
  });
}

/* ============================================
   5. BUTTON RIPPLE EFFECT
   ============================================ */

/** Adds a material-style ripple to all .btn elements */
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.classList.add('btn-ripple');
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      Object.assign(ripple.style, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}px`,
        top:  `${y}px`,
      });

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ============================================
   6. LOCALSTORAGE HELPERS
   ============================================ */

const Storage = {
  /**
   * Save data to localStorage under a key.
   * @param {string} key
   * @param {*} value - will be JSON-stringified
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
  },

  /**
   * Read and parse data from localStorage.
   * @param {string} key
   * @param {*} fallback - returned if key is absent or parse fails
   */
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  /** Remove a key */
  remove(key) {
    try { localStorage.removeItem(key); } catch {}
  },
};

/* ============================================
   7. TOAST NOTIFICATION
   ============================================ */

/**
 * Shows a small toast message at the bottom of the screen.
 * @param {string} message
 * @param {'info'|'success'|'error'|'warning'} type
 * @param {number} duration  ms before auto-dismiss
 */
function showToast(message, type = 'info', duration = 3200) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    Object.assign(container.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: '3000',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      maxWidth: '320px',
    });
    document.body.appendChild(container);
  }

  const colours = {
    success: { bg: '#10b981', icon: '✓' },
    error:   { bg: '#ef4444', icon: '✕' },
    warning: { bg: '#f59e0b', icon: '!' },
    info:    { bg: '#2563eb', icon: 'i' },
  };
  const { bg, icon } = colours[type] || colours.info;

  const toast = document.createElement('div');
  toast.style.cssText = `
    display:flex; align-items:center; gap:12px;
    background:${bg}; color:#fff;
    padding:12px 18px; border-radius:12px;
    box-shadow:0 8px 24px rgba(0,0,0,0.15);
    font-size:0.875rem; font-weight:500;
    animation:fadeInUp 0.3s ease both;
    cursor:pointer; min-width:220px;
  `;
  toast.innerHTML = `
    <span style="font-weight:800; font-size:1rem;">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  const dismiss = () => {
    toast.style.animation = 'fadeIn 0.25s ease reverse both';
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  };

  toast.addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}

/* ============================================
   8. FORMAT CURRENCY (IDR)
   ============================================ */

/**
 * Format a number as Indonesian Rupiah.
 * @param {number} amount
 * @returns {string}  e.g. "Rp 50.000"
 */
function formatIDR(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

/* ============================================
   9. FORMAT DATE
   ============================================ */

/**
 * Format an ISO date string to a readable local format.
 * @param {string|Date} date
 * @returns {string}
 */
function formatDate(date) {
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/* ============================================
   10. TYPING ANIMATION
   ============================================ */

/**
 * Runs a looping typewriter effect on an element.
 * @param {HTMLElement} el      - element to type into
 * @param {string[]}    phrases - array of strings to cycle through
 * @param {object}      opts
 * @param {number}      opts.typeSpeed   ms per character (typing)
 * @param {number}      opts.deleteSpeed ms per character (deleting)
 * @param {number}      opts.pauseAfter  ms to pause after full phrase
 * @param {number}      opts.pauseBefore ms before typing next phrase
 */
function initTypingEffect(el, phrases, {
  typeSpeed = 65,
  deleteSpeed = 35,
  pauseAfter = 2200,
  pauseBefore = 400,
} = {}) {
  if (!el || !phrases.length) return;

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;

  function tick() {
    const phrase = phrases[phraseIndex];

    if (!isDeleting) {
      // Type
      el.textContent = phrase.slice(0, ++charIndex);
      if (charIndex === phrase.length) {
        // Finished typing — pause then start deleting
        isDeleting = true;
        setTimeout(tick, pauseAfter);
        return;
      }
    } else {
      // Delete
      el.textContent = phrase.slice(0, --charIndex);
      if (charIndex === 0) {
        // Finished deleting — move to next phrase
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, pauseBefore);
        return;
      }
    }

    setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed);
  }

  tick();
}

/* ============================================
   11. MODAL HELPERS
   ============================================ */

/** Show a modal overlay */
function showModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

/** Hide a modal overlay */
function hideModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

// Close modals when clicking the overlay backdrop
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
    document.body.style.overflow = '';
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show')
      .forEach(m => {
        m.classList.remove('show');
        document.body.style.overflow = '';
      });
  }
});

/* ============================================
   12. INIT — run on DOMContentLoaded
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFooter();
  initScrollReveal();
  initRipple();

  // Only run page transitions if not on a browser that struggle
  // (feature detect animation support)
  if (typeof CSS !== 'undefined' && CSS.supports?.('animation', 'a 1s')) {
    initPageTransition();
  }
});
