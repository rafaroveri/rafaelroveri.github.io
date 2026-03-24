// Easter egg for curious devs
console.log(
  '%c Hey there, curious dev!',
  'color: #6c63ff; font-size: 20px; font-weight: bold;'
);
console.log(
  '%cThanks for inspecting — always good to see fellow developers around. \nFeel free to reach out: rafaelrcm2001@gmail.com',
  'color: #00d4aa; font-size: 13px; line-height: 1.6;'
);

// ─── Translations ─────────────────────────────────────────────────
const translations = {
  en: {
    'sidebar.title':        'Software Developer II',
    'sidebar.contact':      'Contact',
    'sidebar.techstack':    'Tech Stack',
    'sidebar.certifications': 'Certifications',
    'contact.location':     'Goiânia, GO — Brazil',
    'skill.languages':      'Languages',
    'skill.testing':        'Testing & Automation',
    'skill.frontend':       'Frontend',
    'skill.databases':      'Databases',
    'skill.tools':          'Tools & Workflow',
    'cert.1': 'C# — Complete Course: Basic to Advanced',
    'cert.2': 'HTML5 & CSS3 — Forms & Tables',
    'cert.3': 'HTTP — Understanding the Web Under the Hood',
    'cert.4': 'CSS Flexbox — Element Positioning',
    'cert.5': 'CSS Grid — Simplifying Layouts',
    'hero.role1':           'Software Developer',
    'hero.role2':           'Backend Engineer',
    'hero.role3':           'Systems Analyst',
    'section.about':        'About',
    'section.experience':   'Experience',
    'section.education':    'Education',
    'about.text': `I'm a Software Developer focused on backend development and system integrations.
      Currently at <strong>Senior Mega</strong>, I build APIs for the <strong>UAU ERP</strong>, work on
      integration workflows using <strong>Senior Connect</strong>, and develop direct integrations between
      UAU and banks like <strong>Santander</strong>, <strong>Banco ABC</strong>, and <strong>ASA</strong>.
      I enjoy solving practical problems and delivering solutions that are actually used in production.`,
    'job1.title':    'Software Developer II',
    'badge.current': 'Current',
    'job1.period':   'Mar 2025 — Present',
    'job1.location': 'Itu, SP — Brazil · Remote',
    'job1.b1': 'Developed and delivered new <strong>REST APIs</strong> for the <strong>UAU ERP</strong> system, expanding its integration capabilities.',
    'job1.b2': 'Worked on <strong>Senior Connect</strong>, an iPaaS platform with low-code tools for building integration workflows between different systems.',
    'job1.b3': 'Currently implementing direct integrations between <strong>UAU ERP</strong> and financial institutions, including <strong>Banco ABC</strong>, <strong>Santander</strong>, and <strong>ASA</strong>.',
    'tag.banking':   'Banking Integrations',
    'job2.title':    'IT Intern — QA & Automation',
    'job2.period':   'Apr 2024 — Mar 2025',
    'job2.location': 'Goiânia, GO — Brazil',
    'job2.b1': 'Worked directly in the Quality Assurance squad, writing automated test suites using <strong>Robot Framework</strong>.',
    'job2.b2': 'Designed and built an automated release-notes generator using <strong>Python</strong>, <strong>Playwright</strong>, HTML, CSS, and vanilla JavaScript — now actively used by the squad.',
    'job2.b3': 'Gained deep knowledge of ERP business rules through the <strong>UAU</strong> system.',
    'job2.b4': 'Participated in Agile ceremonies (Daily, Weekly) and delivered work under <strong>Scrum</strong> methodology via <strong>Azure DevOps</strong>.',
    'edu.degree': 'Technologist in Systems Analysis & Development',
  },
  pt: {
    'sidebar.title':        'Desenvolvedor de Software II',
    'sidebar.contact':      'Contato',
    'sidebar.techstack':    'Habilidades',
    'sidebar.certifications': 'Certificações',
    'contact.location':     'Goiânia, GO — Brasil',
    'skill.languages':      'Linguagens',
    'skill.testing':        'Testes & Automação',
    'skill.frontend':       'Frontend',
    'skill.databases':      'Bancos de Dados',
    'skill.tools':          'Ferramentas & Metodologia',
    'cert.1': 'C# Curso Completo: Do Básico ao Avançado',
    'cert.2': 'HTML5 e CSS3 — Formulários e Tabelas',
    'cert.3': 'HTTP: Entendendo a Web por Baixo dos Panos',
    'cert.4': 'CSS Flexbox: Posicionando Elementos na Tela',
    'cert.5': 'CSS Grid: Simplificando Layouts',
    'hero.role1':           'Desenvolvedor de Software',
    'hero.role2':           'Engenheiro Backend',
    'hero.role3':           'Analista de Sistemas',
    'section.about':        'Sobre',
    'section.experience':   'Experiência',
    'section.education':    'Educação',
    'about.text': `Sou um Desenvolvedor de Software focado em desenvolvimento backend e integrações entre sistemas.
      Atualmente na <strong>Senior Mega</strong>, desenvolvo APIs para o <strong>UAU ERP</strong>, trabalho com
      fluxos de integração usando o <strong>Senior Connect</strong> e implemento integrações diretas entre
      o UAU e bancos como <strong>Santander</strong>, <strong>Banco ABC</strong> e <strong>ASA</strong>.
      Gosto de resolver problemas práticos e entregar soluções que são realmente utilizadas em produção.`,
    'job1.title':    'Desenvolvedor de Software II',
    'badge.current': 'Atual',
    'job1.period':   'Mar 2025 — Presente',
    'job1.location': 'Itu, SP — Brasil · Remoto',
    'job1.b1': 'Desenvolvi e entreguei novas <strong>APIs REST</strong> para o sistema <strong>UAU ERP</strong>, expandindo suas capacidades de integração.',
    'job1.b2': 'Trabalhei no <strong>Senior Connect</strong>, uma plataforma iPaaS com ferramentas low-code para construção de fluxos de integração entre diferentes sistemas.',
    'job1.b3': 'Atualmente implementando integrações diretas entre o <strong>UAU ERP</strong> e instituições financeiras, incluindo <strong>Banco ABC</strong>, <strong>Santander</strong> e <strong>ASA</strong>.',
    'tag.banking':   'Integrações Bancárias',
    'job2.title':    'Estagiário de TI — QA & Automação',
    'job2.period':   'Abr 2024 — Mar 2025',
    'job2.location': 'Goiânia, GO — Brasil',
    'job2.b1': 'Atuei diretamente no squad de Qualidade (QA), desenvolvendo suítes de testes automatizados com <strong>Robot Framework</strong>.',
    'job2.b2': 'Desenvolvi um gerador automatizado de notas de versão usando <strong>Python</strong>, <strong>Playwright</strong>, HTML, CSS e JavaScript puro — atualmente utilizado pelo squad.',
    'job2.b3': 'Aprofundei meu conhecimento nas regras de negócio de sistemas ERP através do sistema <strong>UAU</strong>.',
    'job2.b4': 'Participei de cerimônias ágeis (Daily, Weekly) e realizei entregas pela metodologia <strong>Scrum</strong> via <strong>Azure DevOps</strong>.',
    'edu.degree': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
  },
};

// ─── Language switcher ────────────────────────────────────────────
let currentLang = 'en';

function applyLanguage(lang) {
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  document.documentElement.lang = lang;

  const btn = document.getElementById('langToggle');
  const flag = btn.querySelector('.lang-flag');
  if (lang === 'en') {
    flag.src = 'https://flagcdn.com/w40/br.png';
    flag.alt = 'PT';
  } else {
    flag.src = 'https://flagcdn.com/w40/us.png';
    flag.alt = 'EN';
  }
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'pt' : 'en';
  applyLanguage(currentLang);
});

// ─── Animate timeline items on scroll ────────────────────────────
const items = document.querySelectorAll('.timeline-item');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.index * 150;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

items.forEach((item) => observer.observe(item));

// ─── Smooth reveal for sections ───────────────────────────────────
const sections = document.querySelectorAll('.section');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        sectionObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

sections.forEach((s) => {
  s.style.opacity = '0';
  s.style.transform = 'translateY(16px)';
  s.style.transition = 'opacity .6s ease, transform .6s ease';
  sectionObserver.observe(s);
});
