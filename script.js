(() => {
  document.documentElement.classList.add('js-ready');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const closeMenu = () => {
    header.classList.remove('menu-active');
    document.body.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    header.classList.toggle('menu-active', opening);
    document.body.classList.toggle('menu-open', opening);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (menuButton.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) closeMenu();
  });

  const categories = {
    haircuts: {
      number: '01 / 03', title: 'Find your<br><em>signature.</em>',
      intro: 'From a fresh trim to a full restyle, let’s find the cut that feels like you.',
      services: [
        ['Haircuts', 'For every length, texture and style'],
        ['Styling & finish', 'Polished looks for everyday and occasion'],
        ['Blow-dry & restyle', 'A fresh shape, with a little extra care']
      ]
    },
    care: {
      number: '02 / 03', title: 'A little extra<br><em>love.</em>',
      intro: 'Give your hair room to shine, with colour and care that start with a conversation.',
      services: [
        ['Hair spa', 'A thoughtful moment of hair care'],
        ['Hair colour', 'Let’s talk about the tone you have in mind'],
        ['Colour consultation', 'Find the right look for you']
      ]
    },
    grooming: {
      number: '03 / 03', title: 'Finish with<br><em>feeling good.</em>',
      intro: 'The details make the look. Drop in for grooming or get ready for your next occasion.',
      services: [
        ['Grooming', 'A clean, considered finish'],
        ['Bridal & party prep', 'Get ready for the moments worth celebrating'],
        ['Styling touch-ups', 'The finishing details for your look']
      ]
    }
  };
  const tabs = [...document.querySelectorAll('.service-tab')];
  const panel = document.querySelector('#service-panel');
  const list = panel.querySelector('.service-list');
  const panelIntro = panel.querySelector('.service-panel-intro');

  const setCategory = (tab, moveFocus = false) => {
    const key = tab.dataset.category;
    const data = categories[key];
    if (!data) return;
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    panelIntro.innerHTML = `<span class="panel-number">${data.number}</span><h3>${data.title}</h3><p>${data.intro}</p><a class="service-cta" href="https://wa.me/917980716685?text=Hi%20Max%20Hair%20Artist%2C%20I%E2%80%99d%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer">Ask about a service <span>↗</span></a>`;
    list.setAttribute('aria-label', `${tab.textContent.trim().replace(/^\d+\s*/, '').replace(/\s+↗$/, '')} services`);
    list.innerHTML = data.services.map((service, index) => `<li><span class="service-index">0${index + 1}</span><span><b>${service[0]}</b><small>${service[1]}</small></span><span class="service-price">ENQUIRE</span></li>`).join('');
    panel.classList.remove('is-switching');
    requestAnimationFrame(() => panel.classList.add('is-switching'));
    if (moveFocus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setCategory(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      setCategory(tabs[next], true);
    });
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
