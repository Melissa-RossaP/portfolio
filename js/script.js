(() => {
  'use strict';

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  // Mantém o ano do rodapé atualizado.
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Menu compacto para celular, com fechamento por clique ou tecla Esc.
  const menuButton = $('.menu-button');
  const navigation = $('.main-nav');
  const closeMenu = () => {
    navigation?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Abrir menu');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    navigation?.classList.toggle('open', isOpen);
  });

  $$('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  // Filtro simples dos projetos, sem bibliotecas externas.
  const filterButtons = $$('.filter[data-filter]');
  const projectRows = $$('.project-row');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      projectRows.forEach(project => {
        const visible = category === 'all' || project.dataset.category === category;
        project.classList.toggle('is-hidden', !visible);
      });
    });
  });


  const whatsapp = $('#whatsapp-link');
  whatsapp?.addEventListener('click', () => {
    const colors = ['#f2a9c4', '#f8d5e2', '#c77b9c', '#ffffff'];
    const rect = whatsapp.getBoundingClientRect();
    for (let i = 0; i < 16; i++) {
      const bubble = document.createElement('span');
      bubble.className = 'click-bubble';
      bubble.style.left = `${rect.width / 2 + (Math.random() - 0.5) * rect.width * 0.65}px`;
      bubble.style.top = `${rect.height / 2}px`;
      bubble.style.setProperty('--bubble-x', `${(Math.random() - 0.5) * 130}px`);
      bubble.style.setProperty('--bubble-y', `${-25 - Math.random() * 85}px`);
      bubble.style.background = colors[i % colors.length];
      bubble.style.animationDelay = `${Math.random() * 100}ms`;
      whatsapp.appendChild(bubble);
      bubble.addEventListener('animationend', () => bubble.remove(), { once: true });
    }
  });

})();
