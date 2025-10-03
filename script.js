// Mobile navigation toggle
const navToggleButton = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('#primary-nav');
const body = document.body;

navToggleButton.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('open');
  navToggleButton.classList.toggle('open', isOpen);
  navToggleButton.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navToggleButton.contains(e.target) && !primaryNav.contains(e.target)) {
    primaryNav.classList.remove('open');
    navToggleButton.classList.remove('open');
    navToggleButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      // Close mobile menu if open
      if (primaryNav.classList.contains('open')) {
        primaryNav.classList.remove('open');
        navToggleButton.classList.remove('open');
        navToggleButton.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
      
      const headerHeight = document.querySelector('.site-header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Auto-close mobile menu on scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    if (primaryNav.classList.contains('open')) {
      primaryNav.classList.remove('open');
      navToggleButton.classList.remove('open');
      navToggleButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }, 100);
});

// Header scroll effect
const header = document.querySelector('.site-header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  // Add scrolled class for styling
  if (scrollTop > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScrollTop = scrollTop;
});

// Hero slider functionality
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  // Remove active class from all slides and dots
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => {
    dot.classList.remove('active');
    dot.setAttribute('aria-selected', 'false');
  });
  
  // Add active class to current slide and dot
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  dots[index].setAttribute('aria-selected', 'true');
  
  currentSlide = index;
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  showSlide(next);
}

function startSlideShow() {
  slideInterval = setInterval(nextSlide, 2000);
}

function stopSlideShow() {
  clearInterval(slideInterval);
}

// Initialize slider
showSlide(0);
startSlideShow();

// Dot navigation
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    stopSlideShow();
    showSlide(index);
    startSlideShow();
  });
});

// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in class to elements and observe them
document.addEventListener('DOMContentLoaded', () => {
  const elementsToAnimate = document.querySelectorAll('.section, .card, .grid');
  elementsToAnimate.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
});

// Adjust scroll offset for fixed header
function adjustScrollOffset() {
  const headerHeight = document.querySelector('.site-header').offsetHeight;
  document.documentElement.style.scrollPaddingTop = `${headerHeight}px`;
}

// Call on load and resize
window.addEventListener('load', adjustScrollOffset);
window.addEventListener('resize', adjustScrollOffset);

// Parallax effect for hero slider
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.hero-slider');
  if (parallax) {
    const speed = scrolled * 0.5;
    parallax.style.transform = `translateY(${speed}px)`;
  }
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Counter animation for statistics (if you add them later)
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  }
  
  updateCounter();
}

// Add hover effects to cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Add typing effect to hero text (optional enhancement)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Initialize typing effect on first slide (optional)
// Uncomment the lines below if you want a typing effect
/*
document.addEventListener('DOMContentLoaded', () => {
  const firstSlideTitle = document.querySelector('.slide.active h1');
  if (firstSlideTitle) {
    const originalText = firstSlideTitle.textContent;
    typeWriter(firstSlideTitle, originalText, 50);
  }
});
*/

// Add smooth reveal animation for sections
const revealSections = document.querySelectorAll('.section');

const revealSection = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

revealSections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(50px)';
  section.style.transition = 'all 0.8s ease';
  sectionObserver.observe(section);
});

// Add floating animation to buttons
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.animation = 'float 0.6s ease-in-out';
  });
  
  btn.addEventListener('animationend', function() {
    this.style.animation = '';
  });
});

// Add CSS for float animation
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
  
  .loaded {
    animation: fadeIn 0.5s ease-in;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;
document.head.appendChild(style);

// Counter animation for statistics
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-target'));
      const suffix = entry.target.getAttribute('data-suffix') || '';
      animateCounter(entry.target, target, 2000, suffix);
      observer.unobserve(entry.target);
    }
  });
};

const statsObserver = new IntersectionObserver(animateStats, {
  threshold: 0.5,
  rootMargin: '0px 0px -100px 0px'
});

statNumbers.forEach(stat => {
  statsObserver.observe(stat);
});

// Enhanced counter animation
function animateCounter(element, target, duration = 2000, suffix = '') {
  let start = 0;
  const increment = target / (duration / 16);
  
  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + suffix;
    }
  }
  
  updateCounter();
}

// Testimonials slider (progressive enhancement)
(function initTestimonialsSlider() {
  const container = document.querySelector('.testimonials-grid');
  if (!container) return;

  const cards = Array.from(container.querySelectorAll('.testimonial-card'));
  if (cards.length <= 1) return;

  // Enable slider styles
  container.classList.add('slider-enabled');

  // Create dots
  const dotsWrapper = document.createElement('div');
  dotsWrapper.className = 'testimonials-dots';
  cards.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 't-dot' + (i === 0 ? ' active' : '');
    b.setAttribute('aria-label', `Testimonial ${i + 1}`);
    b.addEventListener('click', () => goTo(i));
    dotsWrapper.appendChild(b);
  });
  container.parentElement.appendChild(dotsWrapper);

  let current = 0;
  let intervalId;

  function updateDots() {
    dotsWrapper.querySelectorAll('.t-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
  }

  function goTo(index) {
    current = (index + cards.length) % cards.length;
    const cardWidth = cards[0].getBoundingClientRect().width + 16; // width + gap
    container.scrollTo({ left: current * cardWidth, behavior: 'smooth' });
    updateDots();
  }

  function next() { goTo(current + 1); }

  function start() {
    stop();
    intervalId = setInterval(next, 3000);
  }
  function stop() {
    if (intervalId) clearInterval(intervalId);
  }

  // Start autoplay and keep it running (no hover pause)
  start();

  // Recalculate on resize
  window.addEventListener('resize', () => goTo(current));
})();


