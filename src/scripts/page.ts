// The only runtime JS on the page. Scroll effects are pure CSS.

const root = document.documentElement;

// Tap anywhere on the intro to skip it.
document.querySelector<HTMLElement>('[data-intro-overlay]')?.addEventListener(
  'click',
  () => {
    root.dataset.intro = 'skip';
  },
  { once: true },
);

// Section counter in the header: the section that holds the middle of the screen wins.
const sections = document.querySelectorAll<HTMLElement>('[data-section]');
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        root.style.setProperty('--section', (entry.target as HTMLElement).dataset.section ?? '0');
      }
    }
  },
  { rootMargin: '-50% 0px -50% 0px' },
);
sections.forEach((section) => observer.observe(section));
