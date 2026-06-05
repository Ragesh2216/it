/* =========================================================
   main.js — Shared JavaScript for Bio Tech Website
   ========================================================= */

'use strict';

// ── Preloader ──────────────────────────────────────────
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1200);
  }
});

// ── Navbar: scroll class & active links ───────────────
const navbar = document.querySelector('.navbar');

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Set active nav link based on current page
(function setActiveLink() {
  const links = document.querySelectorAll('.navbar-links a, .navbar-mobile a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// ── Mobile Nav Toggle ─────────────────────────────────
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');

if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileToggle.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileToggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!mobileToggle.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.remove('open');
      mobileToggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ── Scroll Reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Scroll To Top ─────────────────────────────────────
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── Accordion / FAQ ───────────────────────────────────
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.accordion-item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.accordion-item.open').forEach(openItem => {
      openItem.classList.remove('open');
    });
    if (!isOpen) item.classList.add('open');
  });
});

// ── Counter Animation ─────────────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  const duration = 2000;
  const step = 16;
  let current = 0;
  const increment = target / (duration / step);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = prefix + (Number.isInteger(target) ? Math.round(current) : current.toFixed(1)) + suffix;
  }, step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ── Filter Buttons ────────────────────────────────────
document.querySelectorAll('.filter-btn-group').forEach(group => {
  group.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      const container = group.closest('.filterable-section');
      if (!container) return;
      container.querySelectorAll('[data-category]').forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.classList.add('reveal', 'visible');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});

// ── Tab Buttons ───────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('.tab-group');
    const panel = btn.getAttribute('data-tab');
    if (group) {
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-panel') === panel);
    });
  });
});

// ── Form Validation ───────────────────────────────────
document.querySelectorAll('form[data-validate]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const error = field.closest('.form-group')?.querySelector('.form-error');
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ef4444';
        if (error) error.style.display = 'block';
      } else {
        field.style.borderColor = '';
        if (error) error.style.display = 'none';
      }
    });

    // Email validation
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.style.borderColor = '#ef4444';
      valid = false;
    }

    // Password length
    const passField = form.querySelector('input[type="password"]');
    if (passField && passField.value && passField.value.length < 6) {
      passField.style.borderColor = '#ef4444';
      valid = false;
    }

    if (valid) {
      const successMsg = form.querySelector('.form-success');
      if (successMsg) {
        successMsg.style.display = 'block';
        form.reset();
        setTimeout(() => { successMsg.style.display = 'none'; }, 3000);
      }
    }
  });

  // Real-time clear error on input
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
});

// ── Smooth Internal Links ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Custom Cursor Follower ──────────────────────────────
(function initCustomCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  const cursor = document.createElement('div');
  const follower = document.createElement('div');
  cursor.className = 'custom-cursor';
  follower.className = 'custom-cursor-follower';
  document.body.appendChild(cursor);
  document.body.appendChild(follower);

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }, { passive: true });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  requestAnimationFrame(animateFollower);

  const hoverables = 'a, button, .card, .feature-card, .pricing-card, .metric-card, .sidebar-nav-item, input, textarea, select, .tag';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) {
      follower.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (!e.target.closest(hoverables)) {
      follower.classList.remove('hovering');
    }
  });
})();

// ── Advanced Scroll Reveals ───────────────────────────
const advancedRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom').forEach(el => {
  advancedRevealObserver.observe(el);
});

// ── Chart Bar Animations ───────────────────────────────
const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.height = entry.target.getAttribute('data-height') || '4px';
      chartObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.chart-bar').forEach(bar => {
  const h = bar.style.height || bar.getAttribute('style')?.match(/height:\s*([\d\.]+%?)/)?.[1];
  if (h) {
    bar.setAttribute('data-height', h + (h.endsWith('%') ? '' : '%'));
    bar.style.height = '0px';
    chartObserver.observe(bar);
  }
});

// ── Progress Bar Fill Animations ───────────────────────
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.getAttribute('data-width') || '100%';
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.chart-container div div[style*="width:"], .reveal div div[style*="width:"]').forEach(fill => {
  const w = fill.style.width || fill.getAttribute('style')?.match(/width:\s*([\d\.]+%?)/)?.[1];
  if (w && w !== '100%') {
    fill.setAttribute('data-width', w + (w.endsWith('%') ? '' : '%'));
    fill.style.width = '0%';
    fill.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
    progressObserver.observe(fill);
  }
});

// ── New Features: Pricing Switch Toggle ──────────────────
(function initPricingToggle() {
  const billingToggle = document.getElementById('billingToggle');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const yearlyAnnouncements = document.querySelectorAll('.yearly-announcement');
  const toggleLabels = document.querySelectorAll('.pricing-toggle-label');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isYearly = billingToggle.checked;

      // Toggle label active states
      toggleLabels.forEach(label => {
        const type = label.getAttribute('data-billing');
        label.classList.toggle('active', (isYearly && type === 'yearly') || (!isYearly && type === 'monthly'));
      });

      // Update price values
      priceAmounts.forEach(amount => {
        const val = isYearly ? amount.getAttribute('data-yearly') : amount.getAttribute('data-monthly');
        amount.textContent = val;
      });

      // Show/hide yearly billing details
      yearlyAnnouncements.forEach(ann => {
        ann.style.display = isYearly ? 'block' : 'none';
      });
    });
  }
})();

// ── New Features: Testimonials Carousel Slider ───────────
(function initTestimonialsSlider() {
  const track = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  const dotsContainer = document.querySelector('.slider-dots-container');

  if (!track || slides.length === 0 || !dotsContainer) return;

  let currentIndex = 0;
  const slideCount = slides.length;
  let autoPlayTimer = null;

  // Create dot indicators
  dotsContainer.innerHTML = '';
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('div');
    dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('data-index', i);
    dotsContainer.appendChild(dot);
  }

  const dots = dotsContainer.querySelectorAll('.slider-dot');

  function goToSlide(index) {
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update active dot classes
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'));
      goToSlide(index);
      resetAutoPlay();
    });
  });

  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 6000);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // Start autoplay
  startAutoPlay();

  // Pause slides when mouse hovers over container
  const container = document.querySelector('.testimonials-slider-container');
  if (container) {
    container.addEventListener('mouseenter', stopAutoPlay);
    container.addEventListener('mouseleave', startAutoPlay);
  }
})();

