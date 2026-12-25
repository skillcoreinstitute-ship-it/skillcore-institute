/* =========================================================
   SkillCore Institute — Shared UI Utilities
   Smart Navbar, Mobile Bento Drawer, Scroll-Spy & Toasts
   ========================================================= */

function showToast(message) {
  let toast = document.getElementById('scToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'scToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__scToastTimer);
  window.__scToastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}

function initHeaderBehavior() {
  const header = document.getElementById('mainHeader');
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('mobileMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  if (!header) return;
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('nav-elevated', y > 18);

    if (menu && menu.classList.contains('open')) {
      header.classList.remove('nav-hidden');
      lastY = y;
      return;
    }

    if (y > 140 && y > lastY + 8) {
      header.classList.add('nav-hidden');
    } else if (y < lastY - 6 || y <= 80) {
      header.classList.remove('nav-hidden');
    }
    lastY = y;
  }, { passive: true });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      }
    });
  }, { rootMargin: '-32% 0px -58% 0px', threshold: 0.01 });

  sections.forEach(s => observer.observe(s));
}

function renderYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderBehavior();
  initScrollSpy();
  renderYear();
});
