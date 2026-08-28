const PHONE = '+355683676463';
const WHATSAPP = '355683676463';
const MESSAGE = 'Përshëndetje HidroPasha, jam i interesuar për një shërbim dhe do të doja më shumë informacion.';
const arrowCharacters = new RegExp(`[${String.fromCharCode(0x2197, 0x2192, 0x2193, 0x2191)}]`, 'g');

const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textWalker.nextNode())) textNode.nodeValue = textNode.nodeValue.replace(arrowCharacters, '');
document.querySelectorAll('a > span, .gallery-item b').forEach(marker => { if (!marker.textContent.trim()) marker.remove(); });
document.querySelectorAll('.service > a, .service-row > a').forEach(link => { if (!link.textContent.trim()) link.remove(); });
document.querySelectorAll('.other-services').forEach(section => {
  section.open = true;
  section.querySelector('summary')?.addEventListener('click', event => event.preventDefault());
});

document.querySelectorAll('.phone-link').forEach(link => link.href = `tel:${PHONE}`);
document.querySelectorAll('.whatsapp-link').forEach(link => link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`);

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); };
if (header) window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 12), { passive: true });
if (toggle && nav) {
  toggle.addEventListener('click', () => { const isOpen = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(isOpen)); document.body.classList.toggle('menu-open', isOpen); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
}

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lightboxImage = lightbox.querySelector('.lightbox-photo');
  const lightboxCaption = lightbox.querySelector('p');
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    const sourceImage = item.querySelector('img');
    const image = document.createElement('img');
    image.src = sourceImage.currentSrc || sourceImage.src;
    image.alt = item.dataset.alt;
    lightboxImage.replaceChildren(image);
    lightboxCaption.textContent = item.dataset.title;
    lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
}
