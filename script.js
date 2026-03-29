/* =============================================
   GlowUp Girls – JavaScript
   ============================================= */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNavLink();
  toggleBackTop();
});

// ── Active nav link on scroll ──
function updateActiveNavLink() {
  const sections = ['consejos', 'maquillaje', 'skincare', 'cabello', 'mascarillas', 'ubicacion'];
  const scrollY = window.scrollY;

  sections.forEach(id => {
    const el = document.getElementById(id);
    const link = document.getElementById('nav-' + id);
    if (!el || !link) return;
    const top = el.offsetTop - 120;
    const bot = top + el.offsetHeight;
    link.classList.toggle('active', scrollY >= top && scrollY < bot);
  });
}

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger-btn');
const navMenu   = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  const icon = hamburger.querySelector('i');
  icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
  icon.style.fontSize = '1.6rem';
  icon.style.lineHeight = '1';
});

// Close menu when a link is clicked
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// ── Reveal on scroll ──
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
revealEls.forEach(el => observer.observe(el));

// ── Back to top ──
const backTopBtn = document.getElementById('back-top-btn');
function toggleBackTop() {
  backTopBtn.classList.toggle('visible', window.scrollY > 400);
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Skin type selector ──
const skinData = {
  grasa: '💧 <strong>Piel Grasa:</strong> Brilla especialmente en la zona T (frente, nariz, barbilla). Usa productos oil-free y no hidratarla de más. El ácido salicílico es tu mejor amigo para controlar el exceso de sebo y los poros dilatados.',
  seca:  '🌸 <strong>Piel Seca:</strong> Suele sentirse tensa y puede descamarse. Usa limpiadores en aceite o leche, hidratantes ricas en hialurónico y ceramidas. Evita productos con alcohol que resequen aún más.',
  mixta: '✨ <strong>Piel Mixta:</strong> La frente, nariz y barbilla tienden a ser grasas, mientras las mejillas son normales o secas. Equilibra con productos ligeros y aplica hidratante extra solo en las zonas secas.',
  sensible: '🌿 <strong>Piel Sensible:</strong> Reacciona fácilmente a ingredientes agresivos. Busca productos sin perfume, sin alcohol y con menos de 10 ingredientes. La centella asiática, el aloe vera y la niacinamida son tus mejores aliados.'
};

function showSkinType(type) {
  document.querySelectorAll('.type-pill').forEach(p => p.classList.remove('active'));
  const activePill = document.getElementById('pill-' + type);
  if (activePill) activePill.classList.add('active');

  const skinInfo = document.getElementById('skin-info');
  const skinText = document.getElementById('skin-text');
  skinInfo.style.opacity = '0';
  setTimeout(() => {
    skinText.innerHTML = skinData[type] || '';
    skinInfo.style.opacity = '1';
  }, 200);
  skinInfo.style.transition = 'opacity 0.2s ease';
}

// ── Mask tabs ──
function showMask(type) {
  document.querySelectorAll('.mask-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.mask-panel').forEach(p => p.classList.remove('active'));

  const activeTab = document.getElementById('tab-' + type);
  const activePanel = document.getElementById('mask-' + type);
  if (activeTab)  activeTab.classList.add('active');
  if (activePanel) activePanel.classList.add('active');
}

// ── Newsletter subscribe ──
function handleSubscribe(e) {
  e.preventDefault();
  const emailInput = document.getElementById('newsletter-email');
  const btn        = document.getElementById('newsletter-btn');
  const email      = emailInput.value.trim();

  if (!email) return;

  // Simulate subscription
  btn.textContent = '⏳ Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✅ ¡Suscrita!';
    emailInput.value = '';
    emailInput.placeholder = '¡Gracias por unirte! 💖';
    setTimeout(() => {
      btn.textContent = '¡Suscribirme! 🌸';
      btn.disabled = false;
      emailInput.placeholder = 'Tu email aquí ✉️';
    }, 4000);
  }, 1200);
}

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Animate category cards stagger ──
const catCards = document.querySelectorAll('.cat-card');
catCards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
});

const catObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      catCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
      catObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const quickSection = document.querySelector('.quick-cats');
if (quickSection) catObserver.observe(quickSection);

// ── Cursor sparkle effect ──
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.92) {
    createSparkle(e.clientX, e.clientY);
  }
});

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.innerHTML = ['✨', '⭐', '🌸', '💫', '✦'][Math.floor(Math.random() * 5)];
  sparkle.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    z-index: 9999;
    font-size: ${Math.random() * 12 + 8}px;
    animation: sparkle-anim 0.8s ease forwards;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(sparkle);

  if (!document.getElementById('sparkle-style')) {
    const style = document.createElement('style');
    style.id = 'sparkle-style';
    style.textContent = `
      @keyframes sparkle-anim {
        0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -80px) scale(0.3); }
      }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => sparkle.remove(), 800);
}

// ── Page loaded animation ──
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
