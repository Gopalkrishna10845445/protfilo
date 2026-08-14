// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 20 ? '0 1px 0 rgba(0,0,0,0.2)' : 'none';
});

// Coordinate readout (CAD-style cursor tracker, hero only)
const hero = document.getElementById('hero');
const coordReadout = document.getElementById('coordReadout');
const heroSpotlight = document.getElementById('heroSpotlight');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);
  coordReadout.textContent = `X ${String(x).padStart(3, '0')} · Y ${String(y).padStart(3, '0')}`;
  coordReadout.classList.add('is-visible');
  if (heroSpotlight) {
    heroSpotlight.style.setProperty('--mx', `${x}px`);
    heroSpotlight.style.setProperty('--my', `${y}px`);
  }
});
hero.addEventListener('mouseleave', () => {
  coordReadout.classList.remove('is-visible');
});

// Typewriter effect for hero eyebrow
const eyebrowText = document.getElementById('heroEyebrowText');
const fullEyebrow = '// SOFTWARE ENGINEER — FULL-STACK & 3D';
if (eyebrowText) {
  if (prefersReducedMotion) {
    eyebrowText.textContent = fullEyebrow;
  } else {
    let i = 0;
    const typeSpeed = 38;
    (function typeChar() {
      if (i <= fullEyebrow.length) {
        eyebrowText.textContent = fullEyebrow.slice(0, i);
        i++;
        setTimeout(typeChar, typeSpeed);
      }
    })();
  }
}

// Background video graceful fallback
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  heroVideo.addEventListener('error', () => heroVideo.classList.add('is-hidden'));
  // If no playable source resolves, hide it after a short grace period
  setTimeout(() => {
    if (heroVideo.readyState === 0) heroVideo.classList.add('is-hidden');
  }, 1500);
}

// 3D tilt on cards / portrait
if (!prefersReducedMotion) {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-py * 8).toFixed(2);
      const rotateY = (px * 10).toFixed(2);
      el.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// Scroll-spy: highlight active nav link
const sections = document.querySelectorAll('main .section');
const navLinkEls = document.querySelectorAll('.nav-link');
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });
sections.forEach(section => spyObserver.observe(section));

// Project modal
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const openTriggers = document.querySelectorAll('[data-open-modal]');

function openModal() {
  modal.hidden = false;
  modalClose.focus();
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

openTriggers.forEach(trigger => {
  trigger.addEventListener('click', openModal);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });
});
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});
