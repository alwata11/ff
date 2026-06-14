/* ============================================================
   FEKRA — Main JS  |  Arabic RTL
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── LOADER ──────────────────────────────────────────────
  const loader     = document.getElementById('loader');
  const loaderProg = document.getElementById('loaderProgress');
  let progress = 0;

  if (loader && loaderProg) {
    const loadInterval = setInterval(() => {
      progress += Math.random() * 18;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loadInterval);
        setTimeout(() => {
          loader.classList.add('hidden');
          document.querySelectorAll('.hero-content .reveal').forEach(el => {
            el.classList.add('visible');
          });
        }, 400);
      }
      loaderProg.style.width = progress + '%';
    }, 60);
  }


  // ── CUSTOM CURSOR ────────────────────────────────────────
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower) {
    let fx = 0, fy = 0, mx = 0, my = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    function animFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top  = fy + 'px';
      requestAnimationFrame(animFollower);
    }
    animFollower();

    document.querySelectorAll('a, button, .interactive-card, .service-card-mini, .svc-visual-panel').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovering');
        follower.classList.add('hovering');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovering');
        follower.classList.remove('hovering');
      });
    });
  }


  // ── HEADER SCROLL ────────────────────────────────────────
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }


  // ── MOBILE MENU OVERLAY ──────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger) {
    // Clone nav links so translations & active-link detection work on both
    const linksHTML = navLinks
      ? Array.from(navLinks.children).map(li => li.outerHTML).join('')
      : '';

    const overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    overlay.id = 'mobileNavOverlay';
    overlay.innerHTML = `
      <div class="mobile-nav-backdrop"></div>
      <div class="mobile-nav-panel">
        <div class="mobile-nav-top">
          <a href="index.html" class="mobile-nav-logo">
            <img src="img/logo.png" alt="Fekra">
          </a>
          <button class="mobile-nav-close-btn" id="mobileNavClose" aria-label="إغلاق القائمة">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="mobile-nav-links-wrap">
          <ul>${linksHTML}</ul>
        </div>
        <div class="mobile-nav-bottom">
          <div class="mobile-nav-socials">
            <a href="https://instagram.com/the_fekra" target="_blank" rel="noopener" class="mobile-nav-social-btn" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://facebook.com/743865232146722" target="_blank" rel="noopener" class="mobile-nav-social-btn" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://linkedin.com/company/the-fekra" target="_blank" rel="noopener" class="mobile-nav-social-btn" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          </div>
          <button class="mobile-nav-lang-btn" id="mobileNavLang">
            <span class="lt-ar">AR</span>
            <span class="lt-sep">|</span>
            <span class="lt-en">EN</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const mobileClose  = document.getElementById('mobileNavClose');
    const backdrop     = overlay.querySelector('.mobile-nav-backdrop');
    const mobileLang   = document.getElementById('mobileNavLang');

    function openMenu() {
      overlay.classList.add('open');
      hamburger.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      overlay.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      overlay.classList.contains('open') ? closeMenu() : openMenu();
    });
    mobileClose.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    overlay.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
    });

    // Sync active state on the mobile lang button and delegate to main toggle
    function syncMobileLang() {
      const lang = document.documentElement.getAttribute('lang') || 'ar';
      mobileLang.querySelector('.lt-ar').classList.toggle('lt-active', lang === 'ar');
      mobileLang.querySelector('.lt-en').classList.toggle('lt-active', lang === 'en');
    }
    syncMobileLang();
    mobileLang.addEventListener('click', () => {
      const main = document.getElementById('langToggle');
      if (main) main.click();
      setTimeout(syncMobileLang, 30);
    });
  }


  // ── ACTIVE NAV ───────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  // ── SCROLL REVEAL ────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const observer  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => {
    if (!el.closest('.hero-content')) observer.observe(el);
  });


  // ── BUTTON RIPPLE ────────────────────────────────────────
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const r    = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(this.offsetWidth, this.offsetHeight);
      r.className = 'ripple';
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
      this.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    });
  });


  // ── INTERACTIVE CARD GLOW ────────────────────────────────
  document.querySelectorAll('.interactive-card').forEach(card => {
    const glow = card.querySelector('.card-hover-glow');
    if (!glow) return;
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      glow.style.left = (e.clientX - rect.left) + 'px';
      glow.style.top  = (e.clientY - rect.top)  + 'px';
    });
  });


  // ── SMOOTH SCROLL (anchor links) ─────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });

});





// ── PAGE TRANSITION ──────────────────────────
const transition = document.createElement('div');
transition.className = 'page-transition';
document.body.appendChild(transition);

function clearTransition() {
  transition.classList.remove('active');
  transition.style.opacity = '0';
  transition.style.pointerEvents = 'none';
}

window.addEventListener('load', clearTransition);

// Fix for bfcache (back/forward button): 'load' does not fire on bfcache restore,
// but 'pageshow' always fires — even when persisted === true.
window.addEventListener('pageshow', function (e) {
  clearTransition();
});

document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || link.target === '_blank') return;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    transition.classList.add('active');
    setTimeout(() => { window.location.href = href; }, 380);
  });
});

// ── NAVBAR SCROLL ────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

// ── ACTIVE NAV LINK ──────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
    link.classList.add('active');
  }
});

// ── MOBILE NAV ───────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navMobile = document.querySelector('.nav-mobile');

// Inject backdrop + close button + logo watermark into drawer
if (navMobile) {
  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  const closeBtn = document.createElement('button');
  closeBtn.className = 'nav-mobile-close';
  closeBtn.setAttribute('aria-label', 'إغلاق القائمة');
  closeBtn.setAttribute('data-i18n-aria-label', 'common_nav_close_aria');
  closeBtn.innerHTML = '✕';
  navMobile.prepend(closeBtn);

  const logoWatermark = document.createElement('div');
  logoWatermark.className = 'nav-mobile-logo';
  logoWatermark.innerHTML = 'فكرة<span>.</span>';
  navMobile.appendChild(logoWatermark);

  function openDrawer() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    navMobile.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navMobile.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navMobile.classList.contains('open') ? closeDrawer() : openDrawer();
    });
  }

  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMobile.classList.contains('open')) closeDrawer();
  });
}

// ── REVEAL ON SCROLL ────────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ── SMOOTH COUNTER ANIMATION ─────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + (el.dataset.suffix || '+');
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ── PORTFOLIO FILTER ─────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterBtns.length && portfolioItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        const cat = item.dataset.category;
        if (filter === 'all' || cat === filter) {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
          item.style.pointerEvents = 'all';
        } else {
          item.style.opacity = '0.2';
          item.style.transform = 'scale(0.97)';
          item.style.pointerEvents = 'none';
        }
      });
    });
  });
}

// ── CONTACT FORM ─────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>✓</span> تم الإرسال';
    btn.style.background = 'rgba(3,252,28,0.15)';
    btn.style.borderColor = 'rgba(3,252,28,0.4)';
    btn.style.color = 'var(--accent)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.color = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  });
}

// ── CURSOR GLOW (optional luxury touch) ──────
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9998;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(3,252,28,0.04) 0%, transparent 70%);
  transform: translate(-50%, -50%); transition: opacity 0.4s ease;
  opacity: 0;
`;
document.body.appendChild(glow);

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;
let glowActive = false;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (!glowActive) { glowActive = true; glow.style.opacity = '1'; }
}, { passive: true });

window.addEventListener('mouseleave', () => {
  glow.style.opacity = '0';
  glowActive = false;
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  glow.style.left = glowX + 'px';
  glow.style.top = glowY + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ── TILT ON GLASS CARDS ──────────────────────
document.querySelectorAll('.service-card, .work-card, .value-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s cubic-bezier(0.16,1,0.3,1)';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ── HERO CHARACTER ANIMATION FALLBACK ────────
// Production guard: if CSS @keyframes fail to load (e.g. cached old CSS,
// CDN error, or server stripping @keyframes), the image starts at opacity:0
// and stays invisible. This fallback forces it visible after the animation
// should have completed (400ms delay + 1000ms duration = 1400ms).
(function () {
  try {
    var charImg = document.querySelector('.hero-char-img');
    if (!charImg) return;

    var animationFired = false;

    // Track whether the CSS animation actually started
    function onAnimStart() { animationFired = true; }
    charImg.addEventListener('animationstart', onAnimStart, { once: true });
    charImg.addEventListener('webkitAnimationStart', onAnimStart, { once: true });

    // Fallback fires 200ms after the animation should have finished
    setTimeout(function () {
      if (!animationFired) {
        // Animation never started — force visibility directly
        charImg.style.setProperty('opacity', '1', 'important');
        charImg.style.setProperty('transform', 'translateY(0)', 'important');
        charImg.style.setProperty('-webkit-transform', 'translateY(0)', 'important');
      }
    }, 1600);

    // Secondary safety net: if page was preloaded/bfcache restored,
    // the animation may have already run or been skipped — ensure visible.
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        charImg.style.setProperty('opacity', '1', 'important');
        charImg.style.setProperty('transform', 'translateY(0)', 'important');
      }
    });
  } catch (e) {
    // Silently ignore — non-critical progressive enhancement
  }
})();
