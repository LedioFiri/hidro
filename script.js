/* Replace these two values only when the business phone is available. */
const PHONE = '+355000000000';
const WHATSAPP = '355XXXXXXXXX';
const MESSAGE = 'Përshëndetje HidroPasha, jam i interesuar për një punim dhe do të doja më shumë informacion.';

document.querySelectorAll('.phone-link').forEach(link => link.href = `tel:${PHONE}`);
document.querySelectorAll('.whatsapp-link').forEach(link => link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`);

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); };
window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 12), { passive: true });
toggle.addEventListener('click', () => { const isOpen = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(isOpen)); document.body.classList.toggle('menu-open', isOpen); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-photo');
const lightboxCaption = lightbox.querySelector('p');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
  const style = getComputedStyle(item);
  lightboxImage.style.backgroundImage = style.backgroundImage;
  lightboxImage.style.backgroundPosition = style.backgroundPosition;
  lightboxImage.style.backgroundSize = '300% 200%';
  lightboxImage.style.backgroundRepeat = 'no-repeat';
  lightboxImage.style.width = 'min(820px, 92vw)';
  lightboxImage.style.height = 'min(68vh, 620px)';
  lightboxImage.setAttribute('aria-label', item.dataset.alt);
  lightboxCaption.textContent = item.dataset.title;
  lightbox.showModal();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
