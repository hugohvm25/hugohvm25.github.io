/**
 * Transição entre seções, igual à da capa.
 * Cada seção fica presa (sticky) no fim da sua leitura enquanto a próxima sobe:
 * o conteúdo atual desfoca, sobe e some; o próximo surge quase no mesmo lugar.
 */
const SectionTransitionModule = {
  init() {
    const sections = Array.from(document.querySelectorAll('main > section.section[id]'));
    const root = document.documentElement;
    if (sections.length < 2 || !CSS.supports('position', 'sticky')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const contents = sections.map(section => section.querySelector(':scope > .container'));
    const lowPower = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    root.classList.add('has-section-transitions');

    const update = () => {
      const vh = window.innerHeight;
      const tops = sections.map(section => section.getBoundingClientRect().top);

      contents.forEach((content, index) => {
        const enter = index === 0 ? 1 : clamp(1 - tops[index] / vh, 0, 1);
        const exit = index === sections.length - 1 ? 0 : clamp(1 - tops[index + 1] / vh, 0, 1);

        // Mesmas faixas usadas entre o nome e a apresentação da capa
        const reveal = index === 0 ? 1 : clamp((enter - 0.28) / 0.48, 0, 1);
        const fade = clamp(exit / 0.62, 0, 1);
        const opacity = reveal * (1 - fade);

        if (opacity === 1 && enter === 1) {
          // Sem transform/filter em repouso: texto nítido e menos trabalho
          content.style.cssText = '';
          return;
        }

        // No computador a seção quase não anda ao surgir; no toque ela sobe com o dedo
        const hold = lowPower.matches ? 0 : -0.75 * Math.max(tops[index], 0);
        const offset = (1 - reveal) * 32 - fade * 32 + (index === 0 ? 0 : hold);

        content.style.opacity = opacity.toFixed(3);
        content.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        content.style.filter = lowPower.matches || fade === 0 || fade === 1
          ? '' : `blur(${(fade * 12).toFixed(2)}px)`;
        content.style.pointerEvents = opacity > 0.25 ? '' : 'none';
      });
    };

    let frameId = null;
    const schedule = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        update();
      });
    };

    // A altura define onde cada seção prende: no fim dela, não no começo
    const measure = () => {
      sections.forEach(section => {
        section.style.setProperty('--section-height', `${section.offsetHeight}px`);
      });
      schedule();
    };
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(measure);
      sections.forEach(section => observer.observe(section));
    }

    // Seções presas informam a posição atual, não a original; por isso a soma das alturas
    const naturalTop = section => sections
      .slice(0, sections.indexOf(section))
      .reduce((top, previous) => top + previous.offsetHeight, 0);

    const goTo = (section, behavior) => {
      window.scrollTo({ top: naturalTop(section), behavior });
    };

    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const section = sections.find(item => `#${item.id}` === link.getAttribute('href'));
      if (!section) return;
      event.preventDefault();
      if (location.hash !== `#${section.id}`) history.pushState(null, '', `#${section.id}`);
      goTo(section, 'smooth');
    });

    const goToHash = () => {
      const section = sections.find(item => `#${item.id}` === location.hash);
      if (section) goTo(section, 'instant');
    };
    window.addEventListener('popstate', goToHash);
    window.addEventListener('load', goToHash);

    // Teclado: ao focar algo de uma seção que já sumiu, volta até ela
    document.addEventListener('focusin', event => {
      const index = sections.findIndex(section => section.contains(event.target));
      if (index > 0 && Number(contents[index].style.opacity || 1) < 0.5) {
        goTo(sections[index], 'instant');
      }
    });

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    update();
  }
};
