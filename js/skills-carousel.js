/**
 * Stacks em espiral: nascem em volta do texto central e giram para fora,
 * crescendo e desfocando até sumir nas bordas. Nunca acaba.
 * Gira sozinha, em ritmo constante: mouse e rolagem não interferem.
 * Com movimento reduzido, os itens ficam parados abaixo do texto.
 */
const SkillsCarouselModule = {
  TURNS: 3.75,        // voltas da espiral
  GROWTH: 1.36,       // quanto o raio cresce a cada volta
  SPEED: 0.18,        // itens por segundo
  OPACITY: 0.4,       // transparência dos itens mais visíveis

  init() {
    const section = document.querySelector('#stack');
    const carousel = section?.querySelector('.skills-carousel');
    const originals = carousel ? Array.from(carousel.querySelectorAll('.skill-tile')) : [];
    if (!originals.length || !CSS.supports('position', 'sticky')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    section.classList.add('is-animated');

    // Duas cópias de cada item, para a espiral ficar cheia
    [...originals, ...originals].forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      carousel.append(clone);
    });
    const tiles = Array.from(carousel.children);

    const container = section.querySelector('.container');
    const lowPower = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const header = section.querySelector('.section-header');
    let radiusX = 0;      // primeira volta: contorna o texto de perto
    let radiusY = 0;
    let spread = this.GROWTH;
    let halfWidth = 0;
    let halfHeight = 0;
    let distance = 0;
    let lastTime = null;

    const measure = () => {
      const { clientWidth: width, clientHeight: height } = carousel;
      halfWidth = width / 2;
      halfHeight = height / 2;

      // Espaço que o texto ocupa de verdade, e não a caixa dele
      const textWidth = Math.max(...Array.from(header.children).flatMap(element => {
        const text = document.createRange();
        if (!element.firstChild) return 0;
        text.selectNodeContents(element.firstChild);
        return Array.from(text.getClientRects(), line => line.width);
      }), 0);
      const itemWidth = Math.max(...originals.map(item => item.offsetWidth));
      const itemHeight = originals[0].offsetHeight;

      radiusX = textWidth / 2 + itemWidth / 2 + (width > 860 ? 24 : 0);
      radiusY = Math.max(header.offsetHeight / 2 + itemHeight * 1.3, itemHeight * 2.1);
      // Distância entre as voltas: os itens não podem se encostar
      spread = Math.max(this.GROWTH, 1 + (itemHeight * 1.3) / radiusY);
    };

    const draw = () => {
      tiles.forEach((tile, index) => {
        const progress = ((index + distance) % tiles.length) / tiles.length;
        const turns = progress * this.TURNS;
        const angle = turns * Math.PI * 2 - Math.PI / 2;
        const growth = spread ** turns;
        const enter = clamp(progress / 0.05, 0, 1);
        const leave = clamp((progress - 0.28) / 0.6, 0, 1);

        const x = Math.cos(angle) * radiusX * growth;
        const y = Math.sin(angle) * radiusY * growth;
        // Fora da tela: não desenha
        const isOutside = Math.abs(x) > halfWidth + 130 || Math.abs(y) > halfHeight + 90;
        tile.style.visibility = isOutside ? 'hidden' : '';
        if (isOutside) return;

        const scale = (0.6 + 0.4 * enter) * growth ** 0.6;
        tile.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        tile.style.opacity = (this.OPACITY * enter * (1 - leave * 0.8)).toFixed(3);

        // Desfoque em degraus: evita recalcular a cada quadro
        const blur = lowPower.matches ? 0 : Math.round(leave * 8) / 2;
        if (tile.dataset.blur !== String(blur)) {
          tile.dataset.blur = blur;
          tile.style.filter = blur ? `blur(${blur}px)` : '';
        }
      });
    };

    const animate = time => {
      // Tempo real: o ritmo é o mesmo em aparelhos lentos
      const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 1000) / 1000;
      lastTime = time;

      distance = (distance + this.SPEED * elapsed) % tiles.length;

      // Seção escondida atrás das outras: não gasta desenho
      if (container.style.opacity !== '0.000') draw();
      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', measure);
    // A fonte e o idioma mudam o tamanho do texto
    document.fonts?.ready.then(measure);
    new MutationObserver(measure).observe(header, { childList: true, characterData: true, subtree: true });
    measure();
    requestAnimationFrame(animate);
  }
};
