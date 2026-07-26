// Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // AOS
  AOS.init({ duration: 800, once: true });

  // ── Hero Swiper ──
  new Swiper('.hero-swiper', {
    effect: 'fade',
    loop: true,
    autoplay: { delay: 3500, disableOnInteraction: false },
    speed: 900,
  });

  // ── Courses Swiper ──
  new Swiper('.courses-swiper', {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 1,
    autoplay: { delay: 2500, disableOnInteraction: true, pauseOnMouseEnter: true },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // ── Testimonials Swiper ──
  new Swiper('.testimonials-swiper', {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 1,
    autoplay: { delay: 2500, disableOnInteraction: true, pauseOnMouseEnter: true },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // ── Hamburger ──
  const hamburger = document.getElementById('hamburger');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    hamburgerIcon.className = menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    hamburgerIcon.style.color = menuOpen ? '#dc2626' : '';
  });

  function closeMenu() {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    hamburgerIcon.className = 'fa-solid fa-bars';
    hamburgerIcon.style.color = '';
  }

  // ── Counter animation ──
  function animateCounters() {
    document.querySelectorAll('.stat-value[data-target]').forEach(el => {
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = target / 80;
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        el.textContent = Math.floor(current) + suffix;
      }, 20);
    });
  }

  // Trigger counters when statistics section enters viewport
  const statsSection = document.getElementById('statistics');
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(statsSection);

  // ── Contact form ──
  function handleSubmit() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      alert('Please fill in all fields before sending.');
      return;
    }
    alert('Thank you, ' + name + '! Your message has been sent. We\'ll be in touch soon.');
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
  }