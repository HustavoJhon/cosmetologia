import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initRevealAnimations() {
  const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children, .timeline-item';
  const elements = document.querySelectorAll(selectors);

  elements.forEach((el) => {
    el.classList.add('js-animate');
  });

  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .timeline-item');

  revealElements.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => el.classList.add('revealed'),
    });
  });

  const staggerParents = document.querySelectorAll('.stagger-children');
  staggerParents.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => el.classList.add('revealed'),
    });
  });
}

export function parallaxElements(selector: string, speed: number = 0.3) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el) => {
    gsap.to(el, {
      y: () => (1 - speed) * -200,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

export function animateCounters(selector: string) {
  const counters = document.querySelectorAll(selector);
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute('data-target') || '0');
    const duration = parseFloat(counter.getAttribute('data-duration') || '2');
    const suffix = counter.getAttribute('data-suffix') || '';

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: () => {
              counter.textContent = parseInt(counter.textContent as string) + suffix;
            },
          }
        );
      },
    });
  });
}

export function staggerChildren(selector: string, staggerAmount: number = 0.08) {
  const parent = document.querySelector(selector);
  if (!parent) return;

  ScrollTrigger.create({
    trigger: parent,
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo(
        parent.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: staggerAmount, ease: 'power2.out' }
      );
    },
  });
}

export function smoothScrollTo(target: string) {
  const el = document.querySelector(target);
  if (el) {
    gsap.to(window, { duration: 1, scrollTo: { y: el, offsetY: 80 }, ease: 'power2.inOut' });
  }
}

export function initCursorFollower() {
  const dot = document.querySelector('.cursor-dot') as HTMLElement;
  const ring = document.querySelector('.cursor-ring') as HTMLElement;
  if (!dot || !ring) return;

  document.addEventListener('mousemove', (e) => {
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.3 });
  });

  document.querySelectorAll('a, button, .hoverable').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
}

export function initThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const stored = localStorage.getItem('theme');
  if (stored === 'dark') document.documentElement.classList.add('dark');

  toggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  });
}

export function filterGallery() {
  const buttons = document.querySelectorAll('.gallery-filter');
  const items = document.querySelectorAll('.gallery-item');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          gsap.to(item, { opacity: 1, scale: 1, duration: 0.3 });
          item.classList.remove('hidden');
        } else {
          gsap.to(item, { opacity: 0, scale: 0.8, duration: 0.3, onComplete: () => item.classList.add('hidden') });
        }
      });
    });
  });
}

let faqInitialized = false;

export function initFAQAccordion() {
  if (faqInitialized) return;
  faqInitialized = true;

  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement).closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item') as HTMLElement;
    if (!item) return;
    const isOpen = item.classList.contains('active');
    item.closest('#faq-list')?.querySelectorAll('.faq-item.active').forEach((el) => el.classList.remove('active'));
    if (!isOpen) item.classList.add('active');
  });
}
