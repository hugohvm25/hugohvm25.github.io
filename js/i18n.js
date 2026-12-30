/**
 * Módulo de Internacionalização (i18n - PT / EN)
 * Permite alternar instantaneamente todo o conteúdo do site entre Português e Inglês
 */

const I18nModule = {
  currentLang: 'pt',

  dictionary: {
    pt: {
      // Navegação
      'nav.home': 'Início',
      'nav.about': 'Sobre',
      'nav.projects': 'Projetos',
      'nav.stack': 'Stack',
      'nav.github': 'GitHub',
      'nav.contact': 'Contato',
      'nav.cta': 'Fale Comigo',

      // Hero
      'hero.status': 'Disponível para novos projetos',
      'hero.role': 'Desenvolvedor Full Stack com foco em back-end',
      'hero.prefix': 'Eu construo',
      'hero.title': 'Do banco de dados à interface, crio aplicações web e mobile.',
      'hero.subtitle': 'Olá, sou <strong>Hugo Verissimo de Mello</strong>, Analista de Tecnologia no UNIFESO. Desenvolvo APIs, bancos de dados e interfaces simples de usar.',
      'hero.btnProjects': 'Explorar Projetos',
      'hero.btnContact': 'Entrar em Contato',
      'hero.connect': 'CONECTE-SE:',
      'hero.statDev': 'Desenvolvimento',
      'hero.statArch': 'Arquitetura',
      'hero.statDelivery': 'Entrega',

      // Sobre
      'about.tag': 'Apresentação',
      'about.title': 'Sobre Mim',
      'about.p1': 'Sou <strong>Cientista da Computação</strong> formado pelo Centro Universitário Serra dos Órgãos (UNIFESO), onde hoje trabalho como <strong>Analista de Tecnologia</strong> na Direção de Educação a Distância.',
      'about.p2': 'Atuo como desenvolvedor full stack com foco em back-end, da modelagem do banco de dados e das APIs até a interface. No momento, estou me aprofundando em <strong>Node.js</strong>.',
      'about.p3': 'Um dos meus projetos é o <strong>ConnectFeso</strong>, aplicativo que reúne mapa do campus, tour virtual 360° e um chatbot com inteligência artificial.',
      'about.card1Title': 'Frontend Moderno & Responsivo',
      'about.card1Desc': 'Criação de interfaces reativas, componentes reutilizáveis e foco total na experiência do usuário.',
      'about.card2Title': 'Backend Robusto & APIs REST',
      'about.card2Desc': 'Arquitetura de microsserviços e monólitos modulares, autenticação segura e integração com bancos de dados.',
      'about.card3Title': 'Foco em Performance & Valor',
      'about.card3Desc': 'Otimização contínua de carregamento, boas práticas de SEO e foco nas regras de negócio.',

      // Projetos
      'projects.tag': 'Portfólio',
      'projects.title': 'Projetos em Destaque',
      'projects.code': 'Ver código',
      'projects.prev': 'Projeto anterior',
      'projects.next': 'Próximo projeto',
      'projects.open': 'Ver projeto',
      'projects.close': 'Fechar',
      'projects.p1Title': 'ConnectFeso',
      'projects.p1Desc': 'Aplicativo móvel de integração universitária, com mapa interativo do campus, tour virtual 360° e chatbot com IA.',
      'projects.p2Title': 'Portfólio Pessoal',
      'projects.p2Desc': 'Este site: responsivo, em português e inglês, com animações próprias e atividade do GitHub, feito sem frameworks.',
      'projects.p3Title': 'Desafio 31 Dias',
      'projects.p3Desc': 'Exercícios diários de programação em JavaScript, dos primeiros conceitos aos mais avançados.',

      // Stack
      'stack.tag': 'Competências',
      'stack.title': 'Stack & Ferramentas',
      'stack.desc': 'Tecnologias que uso do banco de dados à interface.',
      'stack.catFrontend': 'Frontend',
      'stack.catBackend': 'Backend',
      'stack.catDb': 'Bancos de Dados',
      'stack.catTools': 'Ferramentas & Deploy',
      'stack.carouselPrev': 'Ver tecnologias anteriores',
      'stack.carouselNext': 'Ver próximas tecnologias',

      // Contato
      'contact.tag': 'Contato',
      'contact.title': 'Vamos construir algo juntos?',
      'contact.desc': 'Estou aberto a oportunidades profissionais, projetos freelance e colaborações técnicas. Me mande uma mensagem.',
      'contact.copy': 'Copiar',
      'contact.send': 'Enviar E-mail',


      'github.tag': 'Atualizações',
      'github.desc': 'Resumo das movimentações de projetos no GitHub.',      
      'github.total': 'Total',
      'github.title': 'Últimas atividades do GitHub',
      'github.year': 'Últimos 12 meses',
      'github.month': 'Este mês',
      'github.today': 'Hoje',
      'github.latest': 'Último commit público',
      'github.loading': 'Carregando atividade...',
      'github.noCommit': 'Nenhum commit público recente encontrado',
      'github.updated': 'Atualizado às',
      'github.updateError': 'Não foi possível atualizar todos os dados do GitHub.',

      // Rodapé
      'footer.rights': '© 2026 Hugo Verissimo de Mello. Todos os direitos reservados.'
    },

    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.stack': 'Stack',
      'nav.github': 'GitHub',
      'nav.contact': 'Contact',
      'nav.cta': "Let's Connect",

      // Hero
      'hero.status': 'Available for new projects',
      'hero.role': 'Full Stack Developer focused on back-end',
      'hero.prefix': 'I build',
      'hero.title': 'From database to interface, I build web and mobile applications.',
      'hero.subtitle': "Hello, I'm <strong>Hugo Verissimo de Mello</strong>, Technology Analyst at UNIFESO. I develop APIs, databases and easy-to-use interfaces.",
      'hero.btnProjects': 'Explore Projects',
      'hero.btnContact': 'Get in Touch',
      'hero.connect': 'CONNECT:',
      'hero.statDev': 'Development',
      'hero.statArch': 'Architecture',
      'hero.statDelivery': 'Delivery',

      // About
      'about.tag': 'Intro',
      'about.title': 'About Me',
      'about.p1': "I'm a <strong>Computer Science</strong> graduate from Centro Universitário Serra dos Órgãos (UNIFESO), where I now work as a <strong>Technology Analyst</strong> in the Distance Education department.",
      'about.p2': "I'm a full stack developer focused on back-end, working from database design and APIs through to the interface. I'm currently deepening my knowledge of <strong>Node.js</strong>.",
      'about.p3': 'One of my projects is <strong>ConnectFeso</strong>, an app that brings together a campus map, a 360° virtual tour and an AI chatbot.',
      'about.card1Title': 'Modern & Responsive Frontend',
      'about.card1Desc': 'Creating reactive interfaces, modular component systems, and laser focus on user experience.',
      'about.card2Title': 'Robust Backend & REST APIs',
      'about.card2Desc': 'Modular architectures, secure authentication, and relational database integrations.',
      'about.card3Title': 'Focus on Performance & Value',
      'about.card3Desc': 'Continuous load optimization, modern SEO practices, and domain-driven business logic.',

      // Projects
      'projects.tag': 'Portfolio',
      'projects.title': 'Featured Projects',
      'projects.code': 'View code',
      'projects.prev': 'Previous project',
      'projects.next': 'Next project',
      'projects.open': 'View project',
      'projects.close': 'Close',
      'projects.p1Title': 'ConnectFeso',
      'projects.p1Desc': 'Mobile app for university life, with an interactive campus map, a 360° virtual tour and an AI chatbot.',
      'projects.p2Title': 'Personal Portfolio',
      'projects.p2Desc': 'This website: responsive, in Portuguese and English, with custom animations and GitHub activity, built without frameworks.',
      'projects.p3Title': '31-Day Challenge',
      'projects.p3Desc': 'Daily programming exercises in JavaScript, from first concepts to more advanced ones.',

      // Stack
      'stack.tag': 'Skills',
      'stack.title': 'Tech Stack & Tools',
      'stack.desc': 'Technologies I use from database to interface.',
      'stack.catFrontend': 'Frontend',
      'stack.catBackend': 'Backend',
      'stack.catDb': 'Databases',
      'stack.catTools': 'Tools & Deploy',
      'stack.carouselPrev': 'View previous technologies',
      'stack.carouselNext': 'View next technologies',

      // Contact
      'contact.tag': 'Contact',
      'contact.title': "Let's build something together",
      'contact.desc': "I'm open to professional opportunities, freelance projects and technical collaborations. Send me a message.",
      'contact.copy': 'Copy',
      'contact.send': 'Send Email',



      'github.tag': 'Updates',
      'github.title': 'Latest public GitHub activity',
      'github.desc': 'Summary of project activity on GitHub.',
      'github.total': 'Total',
      'github.year': 'Last 12 months',
      'github.month': 'This month',
      'github.today': 'Today',
      'github.latest': 'Latest public commit',
      'github.loading': 'Loading activity...',
      'github.noCommit': 'No recent public commit found',
      'github.updated': 'Updated at',
      'github.updateError': 'Could not refresh all GitHub data.',

      // Footer
      'footer.rights': '© 2026 Hugo Verissimo de Mello. All rights reserved.'
    }
  },

  init() {
    const savedLang = localStorage.getItem('portfolio_lang');
    const browserLang = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'pt';
    const initialLang = savedLang || browserLang;

    this.setLanguage(initialLang);
    this.bindEvents();
  },

  setLanguage(lang) {
    if (!this.dictionary[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');

    // Atualiza botões no seletor
    document.querySelectorAll('.lang-switch').forEach(switcher => {
      switcher.dataset.lang = lang;
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // Atualiza todos os textos marcados com data-i18n
    const texts = this.dictionary[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (texts[key]) {
        el.innerHTML = texts[key];
      }
    });

    // Atualiza atributos de acessibilidade marcados com data-i18n-aria
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (texts[key]) {
        el.setAttribute('aria-label', texts[key]);
      }
    });

    // Notifica o módulo de roleta de código para atualizar as frases
    if (typeof ScrambleModule !== 'undefined' && ScrambleModule.updateLanguage) {
      ScrambleModule.updateLanguage(lang);
    }

    document.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { lang } }));
  },

  bindEvents() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang && lang !== this.currentLang) {
          this.setLanguage(lang);
        }
      });
    });
  }
};
