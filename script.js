// NAV scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// FAQ toggle
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Toast
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const phone = document.getElementById('phoneInput').value.trim();
  if (!phone) return;
  const url = 'https://wa.me/5511999999999?text=Ola!%20Quero%20analisar%20minha%20multa.%20Meu%20WhatsApp%20e%3A%20' + encodeURIComponent(phone);
  window.open(url, '_blank');
  showToast('Redirecionando para o WhatsApp... Nossa equipe responde em ate 24h!');
  e.target.reset();
}

// Animated counters
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const isDecimal = target % 1 !== 0;
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString('pt-BR')) + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = prefix + (isDecimal ? target.toFixed(1) : target.toLocaleString('pt-BR')) + suffix;
  }
  requestAnimationFrame(update);
}

// Intersection Observer for reveals + counters
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const counter = entry.target.querySelector('[data-target]') || (entry.target.dataset.target ? entry.target : null);
      if (counter) animateCounter(counter);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.querySelectorAll('.stat-card').forEach(el => observer.observe(el));

// Phone mask
const phoneInput = document.getElementById('phoneInput');
if (phoneInput) {
  phoneInput.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '').substring(0, 11);
    if (v.length > 6) v = '(' + v.substring(0,2) + ') ' + v.substring(2,7) + '-' + v.substring(7);
    else if (v.length > 2) v = '(' + v.substring(0,2) + ') ' + v.substring(2);
    else if (v.length > 0) v = '(' + v;
    this.value = v;
  });
}

// Urgency countdown (days remaining display)
const countdownEl = document.getElementById('countdown');
if (countdownEl) {
  let days = 30;
  setInterval(() => {
    if (days > 1) days--;
    countdownEl.textContent = days;
  }, 60000);
}

// Live feed animation in hero card
const feedItems = document.querySelectorAll('.rs__mini-item');
const feedData = [
  { name: 'Marcos T.', value: 'R$ 550', time: 'ha 1h' },
  { name: 'Fernanda R.', value: 'R$ 293', time: 'ha 3h' },
  { name: 'Paulo S.', value: 'R$ 1.100', time: 'ha 6h' },
  { name: 'Ana F.', value: 'R$ 293', time: 'ha 2h' },
  { name: 'Ricardo S.', value: 'R$ 1.200', time: 'ha 5h' },
  { name: 'Juliana L.', value: 'R$ 440', time: 'ha 8h' },
];
let feedIndex = 0;
if (feedItems.length) {
  setInterval(() => {
    feedIndex = (feedIndex + 1) % feedData.length;
    const d = feedData[feedIndex];
    feedItems[0].querySelector('span:last-child').innerHTML = '<strong>' + d.name + '</strong> cancelou multa de ' + d.value + ' &mdash; ' + d.time;
  }, 4000);
}
