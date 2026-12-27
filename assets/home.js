'use strict';

document.getElementById('email-reveal').addEventListener('click', () => {
  const email = 'shuot8' + '@' + 'uci.edu';
  const container = document.getElementById('email-container');
  const link = document.createElement('a');
  link.href = 'mailto:' + email;
  link.textContent = email;
  link.className = 'text-blue-600 hover:text-blue-800';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy email address');
  button.className = 'ml-2 text-xs text-gray-600 hover:text-blue-700';
  button.addEventListener('click', async () =>
    site.notify((await site.copyText(email)) ? 'Email copied.' : 'Select the email address to copy it.'),
  );
  container.replaceChildren(link, button);
  container.classList.remove('hidden');
  document.getElementById('email-reveal').hidden = true;
  link.focus({ preventScroll: true });
});

// Pin the profile only when its full contents fit under the navigation.
const profile = document.querySelector('.profile-card');
function fitProfile() {
  profile.classList.toggle('fits', profile.offsetHeight + 104 <= window.innerHeight);
}
if ('ResizeObserver' in window) new ResizeObserver(fitProfile).observe(profile);
window.addEventListener('resize', fitProfile);
fitProfile();

const menu = document.getElementById('mobile-menu');
const menuPanel = document.getElementById('mobile-menu-panel');
const menuOpen = document.getElementById('mobile-menu-btn');
const menuClose = document.getElementById('mobile-menu-close');
let previousFocus;
let previousOverflow;
let inertStates = [];
function closeMenu(destination) {
  if (menu.classList.contains('hidden')) return;
  menu.classList.add('hidden');
  menuPanel.classList.add('translate-x-full');
  menuOpen.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = previousOverflow;
  inertStates.forEach(([element, value]) => {
    element.inert = value;
  });
  inertStates = [];
  if (destination) {
    const target = document.querySelector(destination);
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  } else previousFocus?.focus({ preventScroll: true });
}
menuOpen.addEventListener('click', () => {
  previousFocus = document.activeElement;
  previousOverflow = document.body.style.overflow;
  menu.classList.remove('hidden');
  menuPanel.classList.remove('translate-x-full');
  menuOpen.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  inertStates = [...document.body.children]
    .filter((element) => element !== menu && element.tagName !== 'SCRIPT')
    .map((element) => [element, element.inert]);
  inertStates.forEach(([element]) => {
    element.inert = true;
  });
  menuPanel.scrollTop = 0;
  menuClose.focus();
});
menuClose.addEventListener('click', () => closeMenu());
document.getElementById('mobile-menu-backdrop').addEventListener('click', () => closeMenu());
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu(link.hash)));
menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  }
  if (event.key !== 'Tab') return;
  const controls = [...menu.querySelectorAll('a,button')].filter((element) => !element.hidden);
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
window.matchMedia('(min-width:768px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const contact = document.getElementById('contact');
const navLinks = [...document.querySelectorAll('body > nav a[href^="#"]:not([href="#"]), #mobile-menu-panel nav a')];
const sections = [...document.querySelectorAll('section[id]')];
let navFrame = false;
function updateNavigation() {
  const position = window.scrollY + 120;
  let current;
  for (const section of sections) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (position >= top) current = section.id;
  }
  const bounds = contact.getBoundingClientRect();
  const contactVisible = bounds.top <= window.innerHeight - 80 && bounds.bottom > 66;
  // In the wide layout the profile can stay pinned next to several sections.
  if (contactVisible && (window.innerWidth < 1024 || contact.contains(document.activeElement))) {
    current = 'contact';
  }
  navLinks.forEach((link) => {
    const selected = link.hash === '#' + current;
    if (selected === link.hasAttribute('aria-current')) return;
    const underline = link.querySelector('span');
    if (underline) underline.style.width = selected ? '100%' : '0';
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  navFrame = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!navFrame) {
      navFrame = true;
      requestAnimationFrame(updateNavigation);
    }
  },
  { passive: true },
);
contact.addEventListener('focusin', updateNavigation);
contact.addEventListener('focusout', () => requestAnimationFrame(updateNavigation));
window.addEventListener('resize', updateNavigation);
updateNavigation();
