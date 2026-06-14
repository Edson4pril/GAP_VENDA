/* ─────────────────────────────────────────
   Manual Premium de Vendas — script.js
   ───────────────────────────────────────── */

// ── Sidebar active state on scroll ──────
const sections = document.querySelectorAll('[id^="mod"], #hero');
const navLinks = document.querySelectorAll('.sidebar-nav .nav-item');

if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(
          `.sidebar-nav a[href="#${entry.target.id}"]`
        );
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ── Objection filter ─────────────────────
const objCats = document.getElementById('objCats');

if (objCats) {
  objCats.addEventListener('click', (e) => {
    const btn = e.target.closest('.obj-cat-btn');
    if (!btn) return;

    const cat = btn.dataset.cat;
    document.querySelectorAll('.obj-list').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.obj-cat-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('obj-' + cat).classList.add('active');
    btn.classList.add('active');
  });
}

// ── Mobile nav ───────────────────────────
const menuBtn = document.getElementById('menuBtn');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileNav = document.getElementById('mobileNav');

function toggleMobileNav() {
  if (!mobileOverlay) return;
  const isOpen = mobileOverlay.style.display === 'block';
  mobileOverlay.style.display = isOpen ? 'none' : 'block';
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

if (menuBtn && mobileOverlay) {
  menuBtn.addEventListener('click', toggleMobileNav);
  // clique no overlay (fora do nav) fecha
  mobileOverlay.addEventListener('click', (e) => {
    if (e.target === mobileOverlay) toggleMobileNav();
  });
  // cada link do menu fecha ao navegar
  document.querySelectorAll('[data-mobile-link]').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileOverlay.style.display === 'block') toggleMobileNav();
    });
  });
  // esc fecha
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileOverlay.style.display === 'block') {
      toggleMobileNav();
    }
  });
}
