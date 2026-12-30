/**
 * Lista central de projetos com os quadros passando desfocados ao fundo.
 * Clicar em um nome traz o quadro daquele projeto para a frente, nítido.
 * Os nomes se repetem, então a lista não tem fim. Para adicionar projetos
 * basta incluir outro .project-card no HTML.
 */
const ProjectsCarouselModule = {
  AUTOPLAY_MS: 3500,

  init() {
    const carousel = document.querySelector('.projects-carousel');
    const stage = carousel?.querySelector('.projects-grid');
    const list = carousel?.querySelector('.projects-list');
    const toggle = carousel?.querySelector('.projects-toggle');
    const status = carousel?.querySelector('.projects-status');
    const cards = stage ? Array.from(stage.querySelectorAll('.project-card')) : [];
    if (cards.length < 2 || !list || !toggle) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = carousel.closest('.container');
    const mod = (value, size) => ((value % size) + size) % size;
    // Distância mais curta em um ciclo de "size" posições
    const wrap = (value, size) => mod(value + size / 2, size) - size / 2;

    const total = Math.ceil(9 / cards.length) * cards.length;
    const names = Array.from({ length: total }, (_, slot) => {
      const name = document.createElement('span');
      name.className = 'projects-name';
      name.dataset.slot = slot;
      list.append(name);
      return name;
    });

    let position = 0; // posição desenhada
    let target = 0;   // posição de destino (inteira)
    let isOpen = false;
    let openOnArrival = false;
    let frameId = null;
    let lastTime = 0;
    let timer = null;

    const titleOf = index => cards[index].querySelector('.project-title').textContent;
    const activeIndex = () => mod(target, cards.length);

    const draw = () => {
      names.forEach((name, slot) => {
        const offset = wrap(slot - position, total);
        const distance = Math.abs(offset);
        const near = Math.min(distance, 1);
        const y = offset + Math.sign(offset) * near * 0.45;
        name.style.transform = `translate(-50%, -50%) translateY(calc(${y.toFixed(3)} * var(--row))) scale(${(1 - near * 0.4 - Math.max(distance - 1, 0) * 0.05).toFixed(3)})`;
        name.style.opacity = Math.max(0, 1 - near * 0.45 - Math.max(distance - 1, 0) * 0.27).toFixed(3);
        name.style.visibility = distance > 3 ? 'hidden' : '';
      });
      cards.forEach((card, index) => {
        const offset = wrap(index - position, cards.length);
        card.style.transform = `translateY(${(offset * 75).toFixed(2)}%)`;
        card.style.opacity = Math.max(0, 1 - Math.abs(offset) * 1.15).toFixed(3);
      });
    };

    const setOpen = open => {
      isOpen = open;
      openOnArrival = false;
      carousel.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      cards.forEach((card, index) => {
        card.inert = !(open && index === activeIndex());
      });
    };

    const animate = time => {
      const elapsed = Math.min(time - lastTime, 50);
      lastTime = time;
      position += (target - position) * (1 - Math.exp(-elapsed / 150));
      if (Math.abs(target - position) < 0.002) position = target;
      draw();
      if (openOnArrival && Math.abs(target - position) < 0.3) open();
      frameId = position === target ? null : requestAnimationFrame(animate);
    };

    const goTo = value => {
      target = value;
      setOpen(isOpen);
      if (reducedMotion) {
        position = target;
        draw();
      } else if (frameId === null) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(animate);
      }
      startAutoplay();
    };

    // Avanços pedidos pela pessoa são anunciados; os automáticos, não
    const step = amount => {
      goTo(target + amount);
      status.textContent = titleOf(activeIndex());
    };

    const open = () => {
      setOpen(true);
      cards[activeIndex()].focus({ preventScroll: true });
    };

    const close = () => {
      const hadFocus = stage.contains(document.activeElement);
      setOpen(false);
      if (hadFocus) toggle.focus({ preventScroll: true });
      startAutoplay();
    };

    const openSlot = slot => {
      goTo(target + wrap(slot - mod(target, total), total));
      if (Math.abs(target - position) < 0.3) open();
      else openOnArrival = true;
    };

    const startAutoplay = () => {
      clearInterval(timer);
      if (reducedMotion) return;
      timer = setInterval(() => {
        const busy = isOpen || openOnArrival || drag || document.hidden
          || carousel.matches(':hover')
          || Boolean(carousel.querySelector(':focus-visible'))
          || Number(container.style.opacity || 1) < 1;
        if (!busy) goTo(target + 1);
      }, this.AUTOPLAY_MS);
    };

    carousel.querySelector('.projects-arrow--prev').addEventListener('click', () => step(-1));
    carousel.querySelector('.projects-arrow--next').addEventListener('click', () => step(1));
    toggle.addEventListener('click', () => (isOpen ? close() : open()));
    cards.forEach(card => card.querySelector('.project-close').addEventListener('click', close));

    // Clique em qualquer lugar fora do quadro fecha. A lista e os controles ficam
    // de fora: é deles que vem o clique que abre ou troca o projeto
    document.addEventListener('click', event => {
      if (isOpen && !event.target.closest('.project-panel, .projects-list, .projects-controls')) close();
    });
    carousel.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen) close();
    });

    // Mouse arrasta para cima/baixo; no toque é para os lados, para não travar a rolagem
    let drag = null;
    const dragged = event => (drag.touch
      ? (drag.x - event.clientX) / 90
      : (drag.y - event.clientY) / 70);

    list.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return;
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      drag = {
        x: event.clientX,
        y: event.clientY,
        from: position,
        touch: event.pointerType === 'touch',
        name: event.target.closest('.projects-name'),
        moved: false
      };
      list.setPointerCapture(event.pointerId);
    });
    list.addEventListener('pointermove', event => {
      if (!drag) return;
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 6) drag.moved = true;
      if (!drag.moved) return;
      list.classList.add('is-dragging');
      position = drag.from + dragged(event);
      draw();
    });
    const endDrag = event => {
      if (!drag) return;
      const { moved, name } = drag;
      list.classList.remove('is-dragging');
      drag = null;
      if (event.type === 'pointerup' && !moved && name) openSlot(Number(name.dataset.slot));
      else goTo(Math.round(position));
    };
    list.addEventListener('pointerup', endDrag);
    list.addEventListener('pointercancel', endDrag);

    // Com o quadro aberto, deslizar o dedo passa para o projeto vizinho
    let touchStart = null;
    stage.addEventListener('touchstart', event => {
      touchStart = isOpen && event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    stage.addEventListener('touchend', event => {
      if (!touchStart) return;
      const dx = event.changedTouches[0].clientX - touchStart.clientX;
      const dy = event.changedTouches[0].clientY - touchStart.clientY;
      touchStart = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    const writeNames = () => names.forEach((name, slot) => {
      name.textContent = titleOf(slot % cards.length);
    });
    document.addEventListener('portfolio-language-change', writeNames);

    // O quadro recebe o foco ao abrir; o Tab segue para o link e o X
    cards.forEach(card => { card.tabIndex = -1; });
    writeNames();
    setOpen(false);
    draw();
    carousel.classList.add('is-ready');
    startAutoplay();
  }
};
