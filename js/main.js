// Gestiona el menú móvil y mantiene su estado accesible sincronizado.
const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuButton && siteNav) {
  const closeMenu = () => {
    siteNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.addEventListener('click', () => {
    const open = !siteNav.classList.contains('open');
    siteNav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });

  siteNav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && siteNav.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 701px)').matches) closeMenu();
  });
}

// Actualiza automáticamente el año del pie de página.
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

const blogFilters = document.querySelector('.blog-filtros');
if (blogFilters) {
  const filterButtons = blogFilters.querySelectorAll('[data-filtro]');
  const blogPosts = document.querySelectorAll('.post-card[data-categoria]');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filtro;

      filterButtons.forEach(filterButton => {
        const isActive = filterButton === button;
        filterButton.classList.toggle('activo', isActive);
        filterButton.setAttribute('aria-pressed', String(isActive));
      });

      blogPosts.forEach(post => {
        post.hidden = filter !== 'todos' && post.dataset.categoria !== filter;
      });
    });
  });
}

const profile = document.querySelector('.profile-page');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (profile && !prefersReducedMotion) {
  const hero = profile.querySelector('.profile-hero');
  const parallaxItems = profile.querySelectorAll('[data-parallax]');
  const storyLayers = profile.querySelectorAll('[data-story-parallax]');
  const timeline = profile.querySelector('[data-project-timeline]');
  const timelineSteps = timeline ? Array.from(timeline.querySelectorAll('[data-project-step]')) : [];
  const timelineTrack = timeline ? timeline.querySelector('.project-timeline-track') : null;
  const timelineProgress = timeline ? timeline.querySelector('[data-timeline-progress]') : null;
  let animationFrame = 0;

  const updateTimeline = () => {
    if (!timeline || !timelineTrack || !timelineProgress || !timelineSteps.length) return;

    const timelineBounds = timeline.getBoundingClientRect();
    const markers = timelineSteps.map(step => step.querySelector('.project-step-marker'));
    const markerBounds = markers.map(marker => marker.getBoundingClientRect());
    const firstCenter = markerBounds[0].top + markerBounds[0].height / 2;
    const lastBounds = markerBounds[markerBounds.length - 1];
    const lastCenter = lastBounds.top + lastBounds.height / 2;
    const lineLength = Math.max(1, lastCenter - firstCenter);
    const readingLine = window.innerHeight * 0.52;
    const progress = Math.max(0, Math.min(1, (readingLine - firstCenter) / lineLength));

    timelineTrack.style.top = `${firstCenter - timelineBounds.top}px`;
    timelineTrack.style.bottom = `${timelineBounds.bottom - lastCenter}px`;
    timelineProgress.style.height = `${progress * 100}%`;

    let activeIndex = 0;
    let closestDistance = Infinity;
    markerBounds.forEach((bounds, index) => {
      const distance = Math.abs(bounds.top + bounds.height / 2 - readingLine);
      if (distance < closestDistance) {
        activeIndex = index;
        closestDistance = distance;
      }
    });
    timelineSteps.forEach((step, index) => {
      step.classList.toggle('is-current', index === activeIndex);
    });
  };

  const updateParallax = () => {
    const viewportMiddle = window.innerHeight / 2;
    parallaxItems.forEach(item => {
      const speed = Number(item.dataset.parallax);
      const bounds = item.getBoundingClientRect();
      const offset = (viewportMiddle - bounds.top - bounds.height / 2) * speed;
      item.style.setProperty('--parallax-offset', `${offset.toFixed(1)}px`);
    });
    storyLayers.forEach(layer => {
      const speed = Number(layer.dataset.storyParallax);
      const bounds = layer.getBoundingClientRect();
      const offset = (viewportMiddle - bounds.top - bounds.height / 2) * speed;
      layer.style.setProperty('--story-offset', `${offset.toFixed(1)}px`);
    });
    updateTimeline();
    animationFrame = 0;
  };

  const scheduleParallax = () => {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(updateParallax);
  };

  window.addEventListener('scroll', scheduleParallax, { passive: true });
  window.addEventListener('resize', scheduleParallax);
  if (hero) {
    hero.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      parallaxItems.forEach(item => {
        const depth = Number(item.dataset.parallax);
        item.style.setProperty('--parallax-x', `${(x * 90 * depth).toFixed(1)}px`);
        item.style.setProperty('--parallax-y', `${(y * 60 * depth).toFixed(1)}px`);
      });
    });
    hero.addEventListener('pointerleave', () => {
      parallaxItems.forEach(item => {
        item.style.setProperty('--parallax-x', '0px');
        item.style.setProperty('--parallax-y', '0px');
      });
    });
  }
  scheduleParallax();

  const revealItems = profile.querySelectorAll('.profile-section, .profile-card, .profile-links');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(item => {
      item.classList.add('profile-reveal');
      revealObserver.observe(item);
    });
    if (timeline) {
      timeline.classList.add('has-reveal');
      timelineSteps.forEach(step => revealObserver.observe(step));
    }
  }
}

// Activa búsqueda, acordeón exclusivo y enlaces directos de la FAQ solo en esa página.
const faqSearch = document.getElementById('faq-search');
if (faqSearch) {
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  const noFaqResults = document.getElementById('faq-no-results');

  // Normaliza mayúsculas y acentos para que las búsquedas sean más flexibles.
  const normalizarTexto = texto => texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  faqSearch.addEventListener('input', () => {
    const consulta = normalizarTexto(faqSearch.value.trim());
    let preguntasVisibles = 0;

    faqItems.forEach(pregunta => {
      const coincide = normalizarTexto(pregunta.textContent).includes(consulta);
      pregunta.hidden = !coincide;
      if (coincide) preguntasVisibles += 1;
    });

    if (noFaqResults) noFaqResults.hidden = preguntasVisibles > 0;
  });

  // Mantiene una sola respuesta abierta a la vez.
  faqItems.forEach(pregunta => {
    pregunta.addEventListener('toggle', () => {
      if (!pregunta.open) return;
      faqItems.forEach(otraPregunta => {
        if (otraPregunta !== pregunta) otraPregunta.open = false;
      });
    });
  });

  // Abre y desplaza a la pregunta indicada por el fragmento de la URL.
  const preguntaInicial = document.getElementById(window.location.hash.slice(1));
  if (preguntaInicial && preguntaInicial.matches('.faq-item')) {
    preguntaInicial.open = true;
    window.requestAnimationFrame(() => preguntaInicial.scrollIntoView());
  }
}
