/* ==========================================================================
   DE OVERCOMERS' SCHOOLS - INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      mobileToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });
  }

  // 2. Hero Split-Screen Image Slider with Autoplay, Controls, Dots, Keyboard & Touch Swipe
  const slider = document.querySelector('.hero-slider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dotsContainer = slider.querySelector('.slider-dots');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    const progressBar = slider.querySelector('.slider-progress');

    let currentIndex = 0;
    const duration = 6500;
    let startTime = Date.now();
    let isPaused = false;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.slider-dot'));

    function goToSlide(index) {
      slides[currentIndex].classList.remove('active');
      dots[currentIndex].classList.remove('active');
      currentIndex = (index + slides.length) % slides.length;
      slides[currentIndex].classList.add('active');
      dots[currentIndex].classList.add('active');
      startTime = Date.now();
    }

    function updateProgress() {
      if (!isPaused) {
        const elapsed = Date.now() - startTime;
        const pct = Math.min((elapsed / duration) * 100, 100);
        if (progressBar) progressBar.style.width = pct + '%';
        if (elapsed >= duration) {
          goToSlide(currentIndex + 1);
        }
      } else {
        startTime = Date.now();
      }
      requestAnimationFrame(updateProgress);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    slider.addEventListener('mouseenter', () => { isPaused = true; });
    slider.addEventListener('mouseleave', () => { isPaused = false; startTime = Date.now(); });

    let touchStartX = 0;
    slider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) {
        goToSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });

    document.addEventListener('keydown', e => {
      if (document.querySelector('.lightbox.open')) return;
      if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });

    requestAnimationFrame(updateProgress);
  }

  // 3. Interactive Gallery Filtering & Lightbox Viewer
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  const lightbox = document.getElementById('galleryLightbox');
  if (lightbox && galleryItems.length > 0) {
    const lbImg = lightbox.querySelector('.lightbox-img');
    const lbTitle = lightbox.querySelector('.lightbox-title');
    const lbCat = lightbox.querySelector('.lightbox-cat');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-prev');
    const lbNext = lightbox.querySelector('.lightbox-next');
    let lbIndex = 0;

    function getVisibleItems() {
      return galleryItems.filter(el => !el.classList.contains('hide'));
    }

    function openLightbox(item) {
      const visible = getVisibleItems();
      lbIndex = visible.indexOf(item);
      showLightboxItem(visible[lbIndex]);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function showLightboxItem(item) {
      if (!item) return;
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || '';
      const cat = item.querySelector('span')?.textContent || '';
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = title;
      lbCat.textContent = cat;
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    galleryItems.forEach(item => {
      item.addEventListener('click', () => openLightbox(item));
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });

    lbPrev.addEventListener('click', e => {
      e.stopPropagation();
      const visible = getVisibleItems();
      lbIndex = (lbIndex - 1 + visible.length) % visible.length;
      showLightboxItem(visible[lbIndex]);
    });

    lbNext.addEventListener('click', e => {
      e.stopPropagation();
      const visible = getVisibleItems();
      lbIndex = (lbIndex + 1) % visible.length;
      showLightboxItem(visible[lbIndex]);
    });

    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbPrev.click();
      if (e.key === 'ArrowRight') lbNext.click();
    });
  }

  // 4. Interactive Academic Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // 5. Interactive Accordions (FAQs & Blog Read More)
  const accHeaders = document.querySelectorAll('.accordion-header');
  accHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // 6. Animated Stat Counters
  const counters = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = 'true';
        const target = parseInt(entry.target.dataset.count, 10);
        const suffix = entry.target.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 45));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = current + suffix;
        }, 30);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => countObserver.observe(c));

  // 7. Scroll Reveal Animation
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => revealObserver.observe(r));

  // 8. Interactive Form Handling
  const forms = document.querySelectorAll('.interactive-form');
  forms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('input[name="fullname"]');
      const userName = nameInput ? nameInput.value.trim() : 'Applicant';
      if (feedback) {
        feedback.style.display = 'block';
        feedback.innerHTML = `✅ Thank you, <strong>${userName}</strong>! Your inquiry has been received by De Overcomers' Schools Admissions & Admin Desk in Akobo, Ibadan. We will reach out shortly or you may call <strong>07034942663</strong>.`;
      }
      form.reset();
    });
  });
});
