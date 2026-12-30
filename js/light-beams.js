/**
 * Fundo animado: feixes de luz inclinados que sobem devagar e pulsam.
 * O feixe é um único desenho já desfocado, repetido em uma tela pequena que o
 * navegador amplia; assim não é preciso desfocar nada a cada quadro.
 * Com movimento reduzido, os feixes ficam parados.
 */
const LightBeamsModule = {
  COLOR: [38, 200, 80],         // verde vivo, para aparecer no preto
  ANGLE: -35 * Math.PI / 180,
  SCALE: 0.25,                  // resolução da tela em relação à página
  FRAME: 1000 / 30,             // 30 quadros por segundo bastam

  init() {
    const canvas = document.getElementById('light-beams');
    const context = canvas?.getContext('2d');
    if (!context) return;

    const beam = this.createBeam();
    const random = (min, max) => min + Math.random() * (max - min);
    let width = 0;
    let height = 0;
    let beams = [];

    // x e y em proporção da tela; uma faixa para cada feixe evita buracos
    const place = (item, index, total) => Object.assign(item, {
      x: -0.35 + ((index + Math.random()) / total) * 1.4,
      width: random(70, 190),
      length: random(1.1, 1.9),
      speed: random(0.035, 0.075),
      opacity: random(0.12, 0.27),
      pulse: random(0, Math.PI * 2),
      pulseSpeed: random(0.5, 0.95)
    });

    const measure = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.ceil(width * this.SCALE);
      canvas.height = Math.ceil(height * this.SCALE);
      const total = width < 768 ? 9 : 16;
      if (beams.length !== total) {
        beams = Array.from({ length: total }, (_, index) =>
          place({ y: random(-0.9, 0.9) }, index, total));
      }
    };

    const draw = () => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = 'lighter';
      beams.forEach(item => {
        const cos = Math.cos(this.ANGLE) * this.SCALE;
        const sin = Math.sin(this.ANGLE) * this.SCALE;
        const size = width < 768 ? item.width * 0.65 : item.width;
        context.setTransform(cos, sin, -sin, cos, item.x * width * this.SCALE, item.y * height * this.SCALE);
        context.globalAlpha = item.opacity * (0.75 + 0.25 * Math.sin(item.pulse));
        context.drawImage(beam, -size / 2, 0, size, item.length * height);
      });
    };

    const move = seconds => {
      beams.forEach((item, index) => {
        item.y -= item.speed * seconds;
        item.pulse += item.pulseSpeed * seconds;
        // Saiu por cima: volta por baixo, com outro tamanho
        if (item.y + item.length * Math.cos(this.ANGLE) < -0.1) {
          place(item, index, beams.length);
          item.y = 1.1;
        }
      });
    };

    measure();
    draw();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.addEventListener('resize', () => { measure(); draw(); });
      return;
    }

    window.addEventListener('resize', () => { measure(); draw(); });
    let lastTime = performance.now();
    const animate = time => {
      requestAnimationFrame(animate);
      const elapsed = time - lastTime;
      if (elapsed < this.FRAME - 4) return;
      lastTime = time;
      move(Math.min(elapsed, 1000) / 1000);
      draw();
    };
    requestAnimationFrame(animate);
  },

  /** Feixe com bordas suaves nos quatro lados */
  createBeam() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    const image = context.createImageData(canvas.width, canvas.height);
    const [red, green, blue] = this.COLOR;
    for (let y = 0; y < canvas.height; y++) {
      const along = Math.sin(Math.PI * (y + 0.5) / canvas.height) ** 1.6;
      for (let x = 0; x < canvas.width; x++) {
        const side = ((x + 0.5) / canvas.width) * 2 - 1;
        const across = Math.exp(-side * side * 6) * (1 - side ** 4);
        image.data.set([red, green, blue, 255 * along * across], (y * canvas.width + x) * 4);
      }
    }
    context.putImageData(image, 0, 0);
    return canvas;
  }
};
