/**
 * مدارس النبيل الأهلية — Al-Nabeel Private Schools
 * Interactive Vanilla JS Module (ES6+, Zero Dependencies, GitHub Pages Ready)
 */

'use strict';

(() => {
  const SCHOOL_CONFIG = {
    nameAr: 'مدارس النبيل الأهلية',
    phoneDigits: '967781933339',
    email: 'alnabel75@gmail.com',
    whatsappBase: 'https://wa.me/967781933339',
    mapsShortUrl: 'https://maps.app.goo.gl/dTNgnZmEo4mznsKi8',
    coordinates: '13.715960, 44.734380',
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ---------- 1. Current Year in Footer ----------
  const yearEl = qs('#current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------- 2. Toast Feedback Utility ----------
  const toastEl = qs('#toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  // ---------- 3. Header Scroll State, Progress Bar & Back-to-Top ----------
  const header = qs('#site-header');
  const progressBar = qs('#scroll-progress-bar');
  const backToTopBtn = qs('#back-to-top');
  const heroMedia = qs('#hero-parallax');

  let scrollTicking = false;

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollY > 520);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (heroMedia && !prefersReducedMotion && window.innerWidth >= 768) {
      const shift = Math.min(scrollY * 0.18, 120);
      heroMedia.style.transform = `translate3d(0, ${shift}px, 0)`;
    } else if (heroMedia && heroMedia.style.transform) {
      heroMedia.style.transform = '';
    }

    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateOnScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateOnScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ---------- 4. Active Section Scroll-Spy ----------
  const sections = qsa('main section[id]');
  const navLinks = qsa('.nav-desktop__link, .mobile-nav__link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('is-active', isMatch);
          if (isMatch) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });

    sections.forEach((section) => spyObserver.observe(section));
  }

  // ---------- 5. Mobile Navigation Drawer ----------
  const mobileNav = qs('#mobile-nav');
  const menuToggle = qs('#menu-toggle');
  const menuClose = qs('#mobile-nav-close');
  const menuBackdrop = qs('#mobile-nav-backdrop');
  const mobileLinks = qsa('.mobile-nav__link, [data-close-nav]');

  function openMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    if (menuClose) menuClose.focus();
  }

  function closeMobileNav(returnFocus = true) {
    if (!mobileNav || !menuToggle) return;
    if (!mobileNav.classList.contains('is-open')) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    if (returnFocus) menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener('click', openMobileNav);
  if (menuClose) menuClose.addEventListener('click', () => closeMobileNav(true));
  if (menuBackdrop) menuBackdrop.addEventListener('click', () => closeMobileNav(true));

  mobileLinks.forEach((el) => {
    el.addEventListener('click', () => closeMobileNav(false));
  });

  // ---------- 6. Scroll Reveal Observer ----------
  const revealItems = qsa('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // ---------- 7. Stage Inquiry Pre-selection ----------
  const subjectSelect = qs('#contact-subject');
  qsa('[data-stage-subject]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetSubject = trigger.getAttribute('data-stage-subject');
      if (subjectSelect && targetSubject) {
        const option = qsa('option', subjectSelect).find((opt) => opt.value === targetSubject);
        if (option) {
          subjectSelect.value = targetSubject;
          const contactName = qs('#contact-name');
          window.setTimeout(() => {
            if (contactName) contactName.focus({ preventScroll: true });
          }, 650);
        }
      }
    });
  });

  // ---------- 8. Gallery Filtering & Accessible Lightbox ----------
  const filterBtns = qsa('.filter-btn');
  const galleryItems = qsa('.gallery-item');

  const lightbox = qs('#lightbox');
  const lightboxBackdrop = qs('#lightbox-backdrop');
  const lightboxImg = qs('#lightbox-img');
  const lightboxTitle = qs('#lightbox-title');
  const lightboxDesc = qs('#lightbox-desc');
  const lightboxCounter = qs('#lightbox-counter');
  const lightboxClose = qs('#lightbox-close');
  const lightboxPrev = qs('#lightbox-prev');
  const lightboxNext = qs('#lightbox-next');

  let currentLightboxIndex = 0;
  let lastTriggerEl = null;

  function getVisibleGalleryItems() {
    return galleryItems.filter((item) => !item.hidden);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      galleryItems.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        const show = category === 'all' || itemCat === category;
        item.hidden = !show;
        if (show) {
          item.classList.add('is-revealed');
        }
      });
    });
  });

  function renderLightboxSlide(index) {
    const visible = getVisibleGalleryItems();
    if (!visible.length || !lightboxImg) return;

    currentLightboxIndex = (index + visible.length) % visible.length;
    const item = visible[currentLightboxIndex];
    const btn = qs('.gallery-item__btn', item);
    const img = qs('img', item);

    const src = btn ? btn.getAttribute('data-full') : (img ? img.getAttribute('src') : '');
    const title = btn ? btn.getAttribute('data-title') : '';
    const desc = btn ? btn.getAttribute('data-desc') : '';

    lightboxImg.style.opacity = '0.35';
    window.setTimeout(() => {
      lightboxImg.src = src || '';
      lightboxImg.alt = title || 'صورة من معرض مدارس النبيل الأهلية';
      if (lightboxTitle) lightboxTitle.textContent = title || '';
      if (lightboxDesc) lightboxDesc.textContent = desc || '';
      if (lightboxCounter) lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${visible.length}`;
      lightboxImg.style.opacity = '1';
    }, 90);
  }

  function openLightbox(itemEl, triggerEl) {
    if (!lightbox) return;
    const visible = getVisibleGalleryItems();
    const idx = visible.indexOf(itemEl);
    if (idx === -1) return;

    lastTriggerEl = triggerEl;
    renderLightboxSlide(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  galleryItems.forEach((item) => {
    const btn = qs('.gallery-item__btn', item);
    if (!btn) return;
    btn.addEventListener('click', () => openLightbox(item, btn));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxSlide(currentLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxSlide(currentLightboxIndex + 1));

  // Touch swipe inside lightbox (RTL-aware)
  const lightboxStage = qs('#lightbox-stage');
  let touchStartX = 0;
  let touchEndX = 0;

  if (lightboxStage) {
    lightboxStage.addEventListener('touchstart', (e) => {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].screenX;
      }
    }, { passive: true });

    lightboxStage.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) < 42) return;
      // In RTL: swiping right advances to previous item, swiping left goes next
      if (diff > 0) {
        renderLightboxSlide(currentLightboxIndex - 1);
      } else {
        renderLightboxSlide(currentLightboxIndex + 1);
      }
    }, { passive: true });
  }

  // ---------- 9. News Template Preview Modal ----------
  const newsModal = qs('#news-modal');
  const newsModalBackdrop = qs('#news-modal-backdrop');
  const newsModalClose = qs('#news-modal-close');
  const newsModalTitle = qs('#news-modal-title');
  const newsModalBody = qs('#news-modal-body');
  let lastNewsTrigger = null;

  function openNewsModal(title, body, trigger) {
    if (!newsModal) return;
    lastNewsTrigger = trigger;
    if (newsModalTitle) newsModalTitle.textContent = title;
    if (newsModalBody) newsModalBody.textContent = body;
    newsModal.classList.add('is-open');
    newsModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (newsModalClose) newsModalClose.focus();
  }

  function closeNewsModal() {
    if (!newsModal || !newsModal.classList.contains('is-open')) return;
    newsModal.classList.remove('is-open');
    newsModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastNewsTrigger) {
      lastNewsTrigger.focus();
      lastNewsTrigger = null;
    }
  }

  qsa('[data-news-preview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-news-title') || 'بطاقة خبر نموذجية';
      const body = btn.getAttribute('data-news-body') || '';
      openNewsModal(title, body, btn);
    });
  });

  if (newsModalClose) newsModalClose.addEventListener('click', closeNewsModal);
  if (newsModalBackdrop) newsModalBackdrop.addEventListener('click', closeNewsModal);

  // Global keyboard handler (Escape + Arrow navigation for Lightbox)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeNewsModal();
      closeMobileNav(true);
      return;
    }

    if (lightbox && lightbox.classList.contains('is-open')) {
      // RTL arrow intuition: ArrowLeft -> next, ArrowRight -> previous
      if (e.key === 'ArrowLeft') {
        renderLightboxSlide(currentLightboxIndex + 1);
      } else if (e.key === 'ArrowRight') {
        renderLightboxSlide(currentLightboxIndex - 1);
      }
    }
  });

  // ---------- 10. Copy-to-Clipboard Contact Helpers ----------
  qsa('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'النص';
      if (!value) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement('textarea');
          temp.value = value;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast(`تم نسخ ${label} بنجاح.`);
      } catch (_err) {
        showToast('تعذّر النسخ التلقائي، يرجى النسخ يدوياً.');
      }
    });
  });

  // ---------- 11. Contact Form Validation & Static Sending (WhatsApp / Email) ----------
  const contactForm = qs('#contact-form');
  const sendEmailBtn = qs('#send-email-btn');
  const formFeedback = qs('#form-feedback');

  function setFieldError(inputId, errorId, message) {
    const input = qs(`#${inputId}`);
    const errEl = qs(`#${errorId}`);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errEl) errEl.textContent = message || '';
  }

  function showFormFeedback(message, type) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback is-visible form-feedback--${type}`;
  }

  function validateForm() {
    const name = (qs('#contact-name')?.value || '').trim();
    const phone = (qs('#contact-phone')?.value || '').trim();
    const email = (qs('#contact-email')?.value || '').trim();
    const subject = (qs('#contact-subject')?.value || '').trim();
    const message = (qs('#contact-message')?.value || '').trim();

    let valid = true;

    if (name.length < 2) {
      setFieldError('contact-name', 'err-name', 'يرجى إدخال الاسم الكامل (حرفان على الأقل).');
      valid = false;
    } else {
      setFieldError('contact-name', 'err-name', '');
    }

    const phoneClean = phone.replace(/[\s\-()+]/g, '');
    if (phoneClean.length < 7 || !/^\d+$/.test(phoneClean)) {
      setFieldError('contact-phone', 'err-phone', 'يرجى إدخال رقم هاتف صحيح للتواصل.');
      valid = false;
    } else {
      setFieldError('contact-phone', 'err-phone', '');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFieldError('contact-email', 'err-email', 'يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغاً.');
      valid = false;
    } else {
      setFieldError('contact-email', 'err-email', '');
    }

    if (!subject) {
      setFieldError('contact-subject', 'err-subject', 'يرجى اختيار موضوع الرسالة.');
      valid = false;
    } else {
      setFieldError('contact-subject', 'err-subject', '');
    }

    if (message.length < 10) {
      setFieldError('contact-message', 'err-message', 'يرجى كتابة رسالة واضحة (10 أحرف على الأقل).');
      valid = false;
    } else {
      setFieldError('contact-message', 'err-message', '');
    }

    return { valid, data: { name, phone, email, subject, message } };
  }

  function composeMessageText(data) {
    const lines = [
      `السلام عليكم ورحمة الله وبركاته،`,
      `رسالة من الموقع الرسمي لـ ${SCHOOL_CONFIG.nameAr}`,
      ``,
      `الاسم: ${data.name}`,
      `رقم الهاتف: ${data.phone}`,
    ];
    if (data.email) {
      lines.push(`البريد الإلكتروني: ${data.email}`);
    }
    lines.push(`الموضوع: ${data.subject}`);
    lines.push(``);
    lines.push(`نص الرسالة:`);
    lines.push(data.message);
    return lines.join('\n');
  }

  if (contactForm) {
    // Clear error live on input
    ['contact-name', 'contact-phone', 'contact-email', 'contact-subject', 'contact-message'].forEach((id) => {
      const el = qs(`#${id}`);
      const errId = id.replace('contact-', 'err-');
      if (el) {
        el.addEventListener('input', () => setFieldError(id, errId, ''));
      }
    });

    // Submit via WhatsApp
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { valid, data } = validateForm();
      if (!valid) {
        showFormFeedback('يرجى التحقق من الحقول المطلوبة المظلّلة باللون الأحمر قبل الإرسال.', 'error');
        return;
      }
      const composed = composeMessageText(data);
      const waUrl = `${SCHOOL_CONFIG.whatsappBase}?text=${encodeURIComponent(composed)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showFormFeedback('تم تجهيز رسالتك وفتح محادثة واتساب الرسمية لإكمال الإرسال. إذا لم يُفتح التطبيق تلقائياً، استخدم زر واتساب المباشر أعلاه.', 'success');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const { valid, data } = validateForm();
      if (!valid) {
        showFormFeedback('يرجى التحقق من الحقول المطلوبة المظلّلة باللون الأحمر قبل فتح تطبيق البريد.', 'error');
        return;
      }
      const subjectLine = `${SCHOOL_CONFIG.nameAr} — ${data.subject}`;
      const bodyText = composeMessageText(data);
      const mailtoUrl = `mailto:${SCHOOL_CONFIG.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      showFormFeedback(`تم تجهيز رسالتك لفتح تطبيق البريد الإلكتروني وإرسالها إلى ${SCHOOL_CONFIG.email}.`, 'success');
    });
  }
})();
