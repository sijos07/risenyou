const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('#navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = open ? '×' : '☰';
  });
  navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.textContent = '☰';
  }));
}

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contactForm');
const status = document.querySelector('#formStatus');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const interest = String(data.get('interest') || '').trim();
  const message = String(data.get('message') || '').trim();

  // Replace this address with the official RisenYou contact email before publishing.
  const contactEmail = 'hello@risenyou.co.in';
  const subject = encodeURIComponent(`RisenYou enquiry: ${interest}`);
  const body = encodeURIComponent(
    `Hello RisenYou team,\n\nMy name is ${name}.\nEmail: ${email}\nI'm interested in: ${interest}\n\n${message || 'Please contact me with more information.'}\n\nThank you.`
  );
  status.textContent = 'Opening your email app…';
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});
