document.addEventListener('DOMContentLoaded', () => {

  // 1. LUCIDE ICONS
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // 2. STICKY NAV
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('shadow-md', window.scrollY > 10);
  }, { passive: true });

  // 3. ACTIVE NAV LINK
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === page) {
      link.classList.add('text-brand-600', 'font-semibold');
      link.classList.remove('text-slate-600');
      if (!link.closest('#mobileMenu')) {
        link.classList.add('border-b-2', 'border-brand-600');
      }
    }
  });

  // 4. MOBILE HAMBURGER
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.toggle('hidden') === false;
    hamburger.setAttribute('aria-expanded', String(isOpen));
    const barsIcon  = hamburger.querySelector('[data-icon-bars]');
    const closeIcon = hamburger.querySelector('[data-icon-close]');
    if (barsIcon && closeIcon) {
      barsIcon.classList.toggle('hidden', isOpen);
      closeIcon.classList.toggle('hidden', !isOpen);
    }
  });
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      hamburger?.setAttribute('aria-expanded', 'false');
      const barsIcon  = hamburger?.querySelector('[data-icon-bars]');
      const closeIcon = hamburger?.querySelector('[data-icon-close]');
      if (barsIcon && closeIcon) { barsIcon.classList.remove('hidden'); closeIcon.classList.add('hidden'); }
    });
  });

  // 5. SCROLL ANIMATIONS
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.remove('opacity-0', 'translate-y-6');
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }, delay);
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-700', 'ease-out');
    animObserver.observe(el);
  });

  // 6. COUNTER ANIMATION
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1800;
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = target;
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  // 7. TESTIMONIAL CAROUSEL
  const track = document.getElementById('carouselTrack');
  const slides = track?.querySelectorAll('[data-slide]');
  const dotContainer = document.getElementById('carouselDots');
  let current = 0, carouselTimer;

  if (track && slides?.length) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `w-2.5 h-2.5 rounded-full transition-colors duration-200 ${i === 0 ? 'bg-brand-600' : 'bg-slate-300'}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => { clearInterval(carouselTimer); goTo(i); startCarousel(); });
      dotContainer?.appendChild(dot);
    });

    const goTo = (n) => {
      current = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotContainer?.querySelectorAll('button').forEach((d, i) => {
        d.className = `w-2.5 h-2.5 rounded-full transition-colors duration-200 ${i === current ? 'bg-brand-600' : 'bg-slate-300'}`;
      });
    };

    const startCarousel = () => { carouselTimer = setInterval(() => goTo(current + 1), 5000); };
    startCarousel();
  }

  // 8. FAQ ACCORDION
  document.querySelectorAll('[data-faq-trigger]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item    = trigger.closest('[data-faq-item]');
      const content = item.querySelector('[data-faq-content]');
      const icon    = trigger.querySelector('[data-faq-icon]');
      const isOpen  = item.dataset.open === 'true';

      document.querySelectorAll('[data-faq-item]').forEach(i => {
        i.dataset.open = 'false';
        i.querySelector('[data-faq-content]').style.maxHeight = '0';
        i.querySelector('[data-faq-icon]')?.classList.remove('rotate-180');
      });

      if (!isOpen) {
        item.dataset.open = 'true';
        content.style.maxHeight = content.scrollHeight + 'px';
        icon?.classList.add('rotate-180');
      }
    });
  });

  // 9. LOGIN MODAL
  const modal = document.getElementById('loginModal');
  const openModal  = () => { modal?.classList.remove('hidden'); modal?.classList.add('flex'); document.body.style.overflow = 'hidden'; };
  const closeModal = () => { modal?.classList.add('hidden'); modal?.classList.remove('flex'); document.body.style.overflow = ''; };

  document.querySelectorAll('[data-open-login]').forEach(btn => btn.addEventListener('click', openModal));
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.querySelectorAll('[data-modal-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.modalTab;
      document.querySelectorAll('[data-modal-tab]').forEach(t => {
        const active = t.dataset.modalTab === target;
        t.classList.toggle('border-brand-600', active);
        t.classList.toggle('text-brand-600', active);
        t.classList.toggle('border-transparent', !active);
        t.classList.toggle('text-slate-500', !active);
      });
      document.querySelectorAll('[data-modal-form]').forEach(f => {
        f.classList.toggle('hidden', f.dataset.modalForm !== target);
      });
    });
  });

  document.getElementById('forgotLink')?.addEventListener('click', () => {
    document.getElementById('loginFields')?.classList.add('hidden');
    document.getElementById('forgotFields')?.classList.remove('hidden');
  });
  document.getElementById('backToLogin')?.addEventListener('click', () => {
    document.getElementById('forgotFields')?.classList.add('hidden');
    document.getElementById('loginFields')?.classList.remove('hidden');
  });

  // 10. FORM VALIDATION
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isPhone = v => /^[+\d\s\-()\[\]]{7,}$/.test(v.trim());

  const setError = (input, msg) => {
    const group = input?.closest('[data-field-group]');
    if (!group) return;
    const errEl = group.querySelector('[data-field-error]');
    if (errEl) errEl.textContent = msg;
    input.classList.add('border-red-400');
    input.classList.remove('border-slate-300');
  };
  const clearError = (input) => {
    const group = input?.closest('[data-field-group]');
    if (!group) return;
    const errEl = group.querySelector('[data-field-error]');
    if (errEl) errEl.textContent = '';
    input.classList.remove('border-red-400');
    input.classList.add('border-slate-300');
  };

  const showToast = (msg, type = 'success') => {
    const bg = type === 'success' ? 'bg-emerald-600' : 'bg-red-600';
    const toast = document.createElement('div');
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] ${bg} text-white px-6 py-3 rounded-lg shadow-xl text-sm font-medium transition-all duration-300 opacity-0 translate-y-2`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
    }));
    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    [
      { name: 'name',    test: v => v.trim().length >= 2,  msg: 'Please enter your name.' },
      { name: 'phone',   test: isPhone,                    msg: 'Please enter a valid phone number.' },
      { name: 'email',   test: isEmail,                    msg: 'Please enter a valid email address.' },
      { name: 'message', test: v => v.trim().length >= 10, msg: 'Please enter a message (at least 10 characters).' },
    ].forEach(({ name, test, msg }) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input) return;
      if (!test(input.value)) { setError(input, msg); valid = false; } else clearError(input);
    });
    const privacyCheck = form.querySelector('[name="privacy"]');
    if (privacyCheck && !privacyCheck.checked) {
      const group = privacyCheck.closest('[data-field-group]');
      if (group) { const e = group.querySelector('[data-field-error]'); if (e) e.textContent = 'You must agree to the Privacy Policy.'; }
      valid = false;
    } else if (privacyCheck) {
      const group = privacyCheck.closest('[data-field-group]');
      if (group) { const e = group.querySelector('[data-field-error]'); if (e) e.textContent = ''; }
    }
    if (valid) { showToast("Message sent! We'll get back to you within 24 hours."); form.reset(); }
  });

  document.getElementById('heroForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    [
      { name: 'hero-name',    test: v => v.trim().length >= 2, msg: 'Enter your name.' },
      { name: 'hero-email',   test: isEmail,                   msg: 'Enter a valid email.' },
      { name: 'hero-phone',   test: isPhone,                   msg: 'Enter your phone number.' },
      { name: 'hero-message', test: v => v.trim().length >= 5, msg: 'Enter a message.' },
    ].forEach(({ name, test, msg }) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input) return;
      if (!test(input.value)) { setError(input, msg); valid = false; } else clearError(input);
    });
    if (valid) { showToast("Thanks! We'll contact you shortly."); form.reset(); }
  });

  document.getElementById('loginFormEl')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    const email = form.querySelector('[name="login-email"]');
    const pass  = form.querySelector('[name="login-pass"]');
    if (!isEmail(email?.value || '')) { setError(email, 'Enter a valid email.'); valid = false; } else clearError(email);
    if ((pass?.value || '').length < 1) { setError(pass, 'Password is required.'); valid = false; } else clearError(pass);
    if (valid) { showToast('Logged in successfully!'); closeModal(); form.reset(); }
  });

  document.getElementById('signupFormEl')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    const name  = form.querySelector('[name="signup-name"]');
    const email = form.querySelector('[name="signup-email"]');
    const pass  = form.querySelector('[name="signup-pass"]');
    if ((name?.value || '').trim().length < 2) { setError(name, 'Enter your full name.'); valid = false; } else clearError(name);
    if (!isEmail(email?.value || ''))           { setError(email, 'Enter a valid email.'); valid = false; } else clearError(email);
    if ((pass?.value || '').length < 6)         { setError(pass,  'Password must be 6+ characters.'); valid = false; } else clearError(pass);
    if (valid) { showToast('Account created! Welcome to Global Hire.'); closeModal(); form.reset(); }
  });

  document.getElementById('forgotFormEl')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Password reset link sent! Check your inbox.');
    closeModal();
  });

  document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });

  // 11. COOKIE CONSENT
  const cookieBanner = document.getElementById('cookieBanner');
  if (cookieBanner && !localStorage.getItem('gh_cookie_consent')) {
    cookieBanner.classList.remove('hidden');
    cookieBanner.classList.add('flex');
  }
  document.getElementById('cookieAccept')?.addEventListener('click', () => {
    localStorage.setItem('gh_cookie_consent', 'accepted');
    cookieBanner?.classList.add('hidden');
    cookieBanner?.classList.remove('flex');
  });
  document.getElementById('cookieDecline')?.addEventListener('click', () => {
    localStorage.setItem('gh_cookie_consent', 'declined');
    cookieBanner?.classList.add('hidden');
    cookieBanner?.classList.remove('flex');
  });

});
