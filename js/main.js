(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle */
  var themeToggle = document.querySelector('.theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    var isLight = root.getAttribute('data-theme') === 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', 'Switch to ' + (isLight ? 'dark' : 'light') + ' theme');
      themeToggle.setAttribute('title', 'Switch to ' + (isLight ? 'dark' : 'light') + ' theme');
    }
    if (themeMeta) themeMeta.setAttribute('content', isLight ? '#f5f2ea' : '#080907');
  }

  if (themeToggle) {
    syncThemeUI();
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('km-theme', next); } catch (e) {}
      syncThemeUI();
    });
  }

  /* Mobile menu */
  var header = document.getElementById('site-header');
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 991) setMenu(false);
    });
  }

  /* Header state + active navigation */
  var sectionIds = ['services', 'process', 'work', 'testimonials', 'pricing', 'contact'];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));

  function updateNavigation() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
    var marker = window.scrollY + Math.min(window.innerHeight * 0.3, 230);
    var current = '';
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) current = section.id;
    });
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) current = 'contact';
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  var scrollQueued = false;
  window.addEventListener('scroll', function () {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      updateNavigation();
      scrollQueued = false;
    });
  }, { passive: true });
  updateNavigation();

  /* Scroll reveal */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* Subtle service-card glow */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.service-card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });
    });
  }

  /* Preselect package from pricing buttons */
  document.querySelectorAll('[data-package]').forEach(function (link) {
    link.addEventListener('click', function () {
      var select = document.getElementById('package');
      if (select) select.value = link.getAttribute('data-package');
    });
  });

  /* Project case-study dialog */
  var projectData = {
    aurelia: {
      category: 'Brand & e-commerce · 2026',
      title: 'Aurelia',
      description: 'A quiet-luxury homeware label needed a site as considered as its objects. We built a warm editorial experience, simplified the product story and made the path to checkout feel effortless.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=82',
      alt: 'Warm minimal interior from the Aurelia brand shoot',
      metrics: [['+68%', 'online revenue'], ['2.1s', 'load time'], ['6 days', 'to launch']],
      scope: ['Strategy', 'Art direction', 'E-commerce', 'Web development']
    },
    nova: {
      category: 'Fintech & product · 2026',
      title: 'Nova',
      description: 'Nova makes investing feel less like homework and more like momentum. A clear product narrative, confident dark interface and an interactive dashboard preview turned a complex platform into an easy yes.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=82',
      alt: 'Financial dashboard shown on a laptop screen',
      metrics: [['+42%', 'demo requests'], ['-31%', 'bounce rate'], ['7 days', 'to launch']],
      scope: ['Positioning', 'UX direction', 'Design system', 'Development']
    },
    atlas: {
      category: 'Architecture studio · 2025',
      title: 'Atlas',
      description: 'An architecture practice with exceptional work and a forgettable website. We let the projects lead with cinematic imagery, restrained type and a navigation that gets out of the way.',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=82',
      alt: 'Modern architectural building photographed from below',
      metrics: [['3.4×', 'project inquiries'], ['+96%', 'time on site'], ['5 days', 'to launch']],
      scope: ['Content strategy', 'Editorial design', 'Photography direction', 'CMS']
    },
    pulse: {
      category: 'Fitness & community · 2025',
      title: 'Pulse',
      description: 'Pulse is a training club, not another gym. We translated that energy into a bold, high-contrast site with a simple membership journey and enough personality to fill the room.',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=82',
      alt: 'Athlete running outdoors in sunlight',
      metrics: [['+57%', 'membership signups'], ['+2.8×', 'referral traffic'], ['6 days', 'to launch']],
      scope: ['Brand energy', 'Web design', 'Membership flow', 'Launch campaign']
    }
  };

  var dialog = document.getElementById('project-dialog');
  var dialogTitle = document.getElementById('dialog-title');
  var dialogCategory = document.getElementById('dialog-category');
  var dialogDescription = document.getElementById('dialog-description');
  var dialogImage = document.getElementById('dialog-image');
  var dialogMetrics = document.getElementById('dialog-metrics');
  var dialogTags = document.getElementById('dialog-tags');
  var dialogClose = document.getElementById('dialog-close');
  var dialogCta = document.getElementById('dialog-cta');

  function openProject(key) {
    var project = projectData[key];
    if (!project || !dialog) return;
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogImage.src = project.image;
    dialogImage.alt = project.alt;
    dialogMetrics.innerHTML = project.metrics.map(function (metric) {
      return '<div class="dialog-metric"><strong>' + metric[0] + '</strong><span>' + metric[1] + '</span></div>';
    }).join('');
    dialogTags.innerHTML = project.scope.map(function (tag) {
      return '<span>' + tag + '</span>';
    }).join('');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  document.querySelectorAll('.project-open').forEach(function (button) {
    button.addEventListener('click', function () { openProject(button.getAttribute('data-project')); });
  });
  if (dialogClose) dialogClose.addEventListener('click', function () { dialog.close(); });
  if (dialogCta) dialogCta.addEventListener('click', function () { dialog.close(); });
  if (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  /* Contact form — Web3Forms */
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');
  var submitButton = document.getElementById('form-submit');
  var resetButton = document.getElementById('reset-form');
  var successName = document.getElementById('success-name');
  var successEmail = document.getElementById('success-email');
  var errorBox = document.getElementById('form-error');
  var submitMarkup = submitButton ? submitButton.innerHTML : '';

  if (form && submitButton && success) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var nameValue = (document.getElementById('name').value || '').trim();
      var emailValue = (document.getElementById('email').value || '').trim();
      var firstName = nameValue.split(/\s+/)[0] || 'there';

      if (errorBox) errorBox.hidden = true;
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.innerHTML = 'Sending <span class="spinner" aria-hidden="true"></span>';

      var controller = new AbortController();
      var timer = window.setTimeout(function () { controller.abort(); }, 20000);

      try {
        var response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
          signal: controller.signal
        });
        var result = await response.json().catch(function () { return null; });

        if (!response.ok || !result || result.success !== true) {
          throw new Error(result && result.message ? result.message : 'Submission failed');
        }

        successName.textContent = firstName;
        successEmail.textContent = emailValue;
        form.hidden = true;
        success.hidden = false;
        form.reset();
        success.focus({ preventScroll: true });
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      } catch (error) {
        if (window.console && console.error) console.error('Contact form error:', error);
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
      } finally {
        window.clearTimeout(timer);
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.innerHTML = submitMarkup;
      }
    });

    form.addEventListener('input', function () {
      if (errorBox) errorBox.hidden = true;
    });
  }

  if (resetButton && form && success) {
    resetButton.addEventListener('click', function () {
      success.hidden = true;
      form.hidden = false;
      if (errorBox) errorBox.hidden = true;
      var firstField = document.getElementById('name');
      if (firstField) firstField.focus();
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
