/* ============================================================
   Portfolio JS — Nichangi Bhargav Sai
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Active nav link ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Animate progress bars on Skills page ── */
  const bars = document.querySelectorAll('.progress-bar[data-width]');
  if (bars.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width;
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(b => { b.style.width = '0'; observer.observe(b); });
  }

  /* ── Contact form validation ── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name    = document.getElementById('name');
      const email   = document.getElementById('email');
      const phone   = document.getElementById('phone');
      const message = document.getElementById('message');
      const alert   = document.getElementById('formAlert');

      // Clear previous errors
      [name, email, phone, message].forEach(f => f.classList.remove('is-invalid', 'is-valid'));

      let valid = true;

      if (!name.value.trim()) { name.classList.add('is-invalid'); valid = false; }
      else name.classList.add('is-valid');

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) { email.classList.add('is-invalid'); valid = false; }
      else email.classList.add('is-valid');

      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone.value.trim())) { phone.classList.add('is-invalid'); valid = false; }
      else phone.classList.add('is-valid');

      if (!message.value.trim()) { message.classList.add('is-invalid'); valid = false; }
      else message.classList.add('is-valid');

      if (valid) {
        alert.className = 'alert alert-success mt-3 fade-up';
        alert.innerHTML = '<i class="bi bi-check-circle me-2"></i>Message sent successfully! I\'ll get back to you soon.';
        alert.style.display = 'block';
        form.reset();
        [name, email, phone, message].forEach(f => f.classList.remove('is-valid'));
        setTimeout(() => { alert.style.display = 'none'; }, 5000);
      } else {
        alert.className = 'alert alert-danger mt-3 fade-up';
        alert.innerHTML = '<i class="bi bi-exclamation-circle me-2"></i>Please fix the errors above and try again.';
        alert.style.display = 'block';
      }
    });
  }

  /* ── Navbar scroll shadow ── */
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (nav) {
      nav.style.boxShadow = window.scrollY > 10
        ? '0 4px 20px rgba(0,0,0,.10)'
        : '0 2px 12px rgba(0,0,0,.06)';
    }
  });

});
