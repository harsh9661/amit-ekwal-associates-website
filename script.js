const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const heroImage = document.querySelector('.hero-background');

if (heroImage) {
  heroImage.addEventListener('error', () => heroImage.remove(), { once: true });
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.classList.remove('error');
  if (!form.reportValidity()) {
    formStatus.textContent = 'Please complete the required fields and check your email address.';
    formStatus.classList.add('error');
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  formStatus.textContent = 'Sending your enquiry?';
  try {
    const fields = new FormData(form);
    const options = fields.has('csrfmiddlewaretoken')
      ? { method: 'POST', body: fields }
      : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(fields)) };
    const response = await fetch('api/enquiries', options);
    if (!response.ok) throw new Error('Unable to send');
    formStatus.textContent = 'Thank you. Your enquiry has been received.';
    form.reset();
  } catch {
    formStatus.textContent = 'Your enquiry could not be sent. Please contact us using the email or phone number shown.';
    formStatus.classList.add('error');
  } finally {
    submit.disabled = false;
  }
});

const servicesMenu = document.querySelector('.services-menu');
const servicesTrigger = document.querySelector('.services-trigger');
if (servicesMenu && servicesTrigger) {
  const desktopHover = window.matchMedia('(min-width: 760px) and (hover: hover)');
  const setServicesOpen = (open) => servicesTrigger.setAttribute('aria-expanded', String(open));
  servicesMenu.addEventListener('pointerenter', (event) => {
    if (desktopHover.matches && event.pointerType === 'mouse') setServicesOpen(true);
  });
  servicesMenu.addEventListener('pointerleave', () => {
    if (desktopHover.matches && !servicesMenu.contains(document.activeElement)) setServicesOpen(false);
  });
  servicesTrigger.addEventListener('click', () => {
    const open = servicesTrigger.getAttribute('aria-expanded') === 'true';
    setServicesOpen(desktopHover.matches ? true : !open);
  });
  servicesMenu.addEventListener('focusout', (event) => {
    if (!servicesMenu.contains(event.relatedTarget)) setServicesOpen(false);
  });
  servicesMenu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setServicesOpen(false);
      servicesTrigger.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!servicesMenu.contains(event.target) || event.target.closest('.services-dropdown a')) setServicesOpen(false);
  });
  menuButton.addEventListener('click', () => setServicesOpen(false));
  desktopHover.addEventListener('change', () => setServicesOpen(false));
}
