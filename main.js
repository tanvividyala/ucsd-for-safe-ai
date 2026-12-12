// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('primary-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});

// FAQ accordion: first item open, the rest closed
for (const button of document.querySelectorAll('.faq-item button')) {
  const answer = document.getElementById(button.getAttribute('aria-controls'));
  answer.hidden = button.getAttribute('aria-expanded') !== 'true';
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    answer.hidden = !open;
  });
}

// Quote ticker: scrolls unless the visitor prefers reduced motion
const ticker = document.querySelector('.ticker');
const track = ticker.querySelector('.ticker-track');
const list = ticker.querySelector('.ticker-list');
const pause = document.querySelector('.ticker-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const quotes = [...list.children];

function buildTicker() {
  list.replaceChildren(...quotes);
  track.replaceChildren(list);
  ticker.classList.remove('is-scrolling');
  pause.style.display = '';
  if (reducedMotion.matches) return;

  // Repeat the quotes until one list is wider than the band, then add a
  // second copy so the loop has no gap.
  while (list.scrollWidth < ticker.clientWidth) {
    for (const quote of quotes) {
      const copy = quote.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      list.append(copy);
    }
  }
  const duplicate = list.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(duplicate);

  ticker.style.setProperty('--ticker-time', `${list.scrollWidth / 45}s`); // 45px per second
  ticker.classList.add('is-scrolling');
  pause.style.display = 'block';
}

pause.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  pause.textContent = paused ? 'Play' : 'Pause';
});

reducedMotion.addEventListener('change', buildTicker);

let lastWidth = window.innerWidth;
window.addEventListener('resize', () => {
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;
  buildTicker();
});

document.fonts.ready.then(buildTicker);

// Scroll reveal: content fades up the first time it enters the screen
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const targets = document.querySelectorAll(
    '.section > .wrap > :not(.grid, .timeline, .about-columns, .faq-columns), ' +
    '.about-columns > *, .faq-columns > *, .grid > *, .timeline > li'
  );
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.style.setProperty('--delay', `${order++ * 0.09}s`); // stagger neighbours
      target.classList.replace('reveal', 'is-in');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const target of targets) {
    target.classList.add('reveal');
    observer.observe(target);
  }
}
