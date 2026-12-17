import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string | string[] | any;
}

const translations = {
  pt: {
    // Header
    'nav.home': 'Início',
    'nav.about': 'Sobre',
    'nav.skills': 'Habilidades',
    'nav.experience': 'Experiência',
    'nav.projects': 'Projetos',
    'nav.contact': 'Contato',
    
    // Hero Section
    'hero.greeting': '👋 Olá, eu sou',
    'hero.name': 'Igor Marines',
    'hero.role': 'Desenvolvedor Full Stack',
    'hero.subtitle': 'PHP | Laravel | Node.js | Next.js | React | TypeScript',
    'hero.location': 'São Paulo, São Paulo, Brasil',
    'hero.description': 'Desenvolvedor Full Stack em São Paulo. Cuido do ciclo inteiro das aplicações: frontend, backend, banco de dados, infraestrutura, deploy e estabilidade em produção.',
    'hero.summary': 'Hoje crio e mantenho produtos SaaS com inteligência artificial, pagamentos via PIX e integrações com WhatsApp, usando Laravel, Node.js, Next.js, React e TypeScript, com deploy em VPS, Docker e Google Cloud.',
    'hero.button.contact': '💬 Vamos Conversar',
    'hero.button.cv': '📄 Download CV',
    'hero.scroll': 'Role para baixo',
    'hero.available': 'Disponível para novos projetos',
    
    // About
    'about.title': 'Sobre Mim',
    'about.subtitle': 'Do código ao deploy, com estabilidade em produção',
    'about.description': 'Sou desenvolvedor Full Stack com mais de 4 anos de experiência. Trabalho com arquiteturas escaláveis, integrações de pagamento e boas práticas como Clean Code, SOLID e DRY, e sou responsável por todo o ciclo de vida das aplicações, incluindo produtos SaaS próprios com IA.',
    'about.technologies': 'Tecnologias',
    'about.highlights': [
      'Migração de monólito PHP para microsserviços em Next.js/TypeScript, sem tirar o legado do ar',
      'Pipeline de ETL da base completa da Receita Federal (72M+ empresas, 13 GB em streaming)',
      'CI/CD no Google Cloud Run com promoção de tráfego só após testes: zero downtime',
      'Múltiplos gateways de pagamento PIX em produção, com webhooks e filas',
      'Integração de LLMs (Google Gemini, Anthropic Claude) em produtos reais',
      'SEO técnico com sitemaps de dezenas de milhões de URLs'
    ],
    
    // Stats
    'stats.experience': 'Anos de Experiência',
    'stats.projects': 'Produtos no ar',
    'stats.dedication': 'Dedicação',
    
    // Skills
    'skills.title': 'Minhas Habilidades',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Ferramentas',
    'skills.soft': 'Soft Skills',
    'skills.frontend.list': ["React", "Next.js", "Vue.js", "Inertia.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "HTML5", "CSS3"],
    'skills.backend.list': ["PHP", "Laravel", "Node.js", "Express", "Fastify", "NestJS", "Python", "APIs REST", "Filas e agendadores", "MySQL", "PostgreSQL", "Redis", "Supabase"],
    'skills.tools.list': ["Docker", "Linux/VPS", "Nginx", "Caddy", "PM2", "Cloudflare", "Google Cloud (Cloud Run)", "GitHub Actions", "Pest/PHPUnit", "Google Gemini", "Anthropic Claude"],
    'skills.soft.list': ["Resolução de Problemas", "Trabalho em Equipe", "Comunicação", "Aprendizado Contínuo", "Criatividade", "Pensamento Analítico"],
    
    // Experience
    'experience.title': 'Experiência Profissional',
    'experience.current': 'Atual',
    'experience.months': 'meses',
    'experience.year': 'ano',
    'experience.years': 'anos',
    'experience.granks.company': 'Granks',
    'experience.granks.title': 'Fundador e Desenvolvedor Full Stack',
    'experience.granks.period': '2025 - atual',
    'experience.granks.location': 'São Paulo, Brasil · Remoto',
    'experience.granks.description': 'Fundei a Granks, empresa de engenharia digital e software sob medida. Cuido da parte técnica de ponta a ponta: entendimento do negócio, arquitetura, desenvolvimento, deploy e evolução dos sistemas.',
    'experience.granks.highlights': [
      'Software sob demanda construído a partir das regras de negócio de cada operação',
      'Sistemas empresariais e ERPs que centralizam informações e processos',
      'Landing pages, sites e plataformas institucionais com foco em performance',
      'MVPs e produtos digitais, da ideia às mãos de usuários reais',
      'Integrações entre plataformas e automação de processos'
    ],
    'experience.fraude.company': 'Plataforma de prevenção a fraudes',
    'experience.fraude.title': 'Desenvolvedor Full Stack',
    'experience.fraude.period': 'julho de 2025 - atual',
    'experience.fraude.location': 'São Paulo, Brasil · Remoto',
    'experience.fraude.description': 'Responsável por todo o ecossistema de uma plataforma de consulta de dados públicos (CPF, CNPJ, veículos) com dezenas de milhões de registros: frontend, backend, banco de dados e infraestrutura.',
    'experience.fraude.highlights': [
      'Migração incremental de monólito PHP para microsserviços, começando pela consulta de CNPJ em Next.js/TypeScript',
      'Unificação de 10 módulos de consulta em uma única aplicação Next.js 16 + React 19, com Docker e PM2',
      'API de consulta de CNPJ em Node.js (Fastify) com rate limiting',
      'ETL da base completa da Receita Federal (72M+ empresas), com streaming de 13 GB sem sobrecarregar o disco',
      'Deploy no Google Cloud Run com CI/CD que testa cada revisão e só promove tráfego se aprovada: zero downtime',
      'Múltiplos gateways de pagamento PIX em produção, conversões no GA4/Google Ads pelo servidor e conformidade com a LGPD'
    ],
    'experience.modifique.title': 'Desenvolvedor Full Stack',
    'experience.modifique.period': 'março de 2025 - junho de 2025',
    'experience.modifique.duration': '4 meses',
    'experience.modifique.location': 'Sorocaba, São Paulo, Brasil',
    'experience.modifique.description': 'Atuei como desenvolvedor full stack no desenvolvimento de aplicações web modernas, colaborando em diversas frentes de projeto.',
    'experience.modifique.responsibilities': [
      'Criação de interfaces responsivas e interativas com React, Vue e EJS',
      'Integração de APIs RESTful e construção de fluxos completos de CRUD',
      'Implementação de autenticação, controle de acesso e painéis administrativos',
      'Integração com a API do Asaas para gestão de pagamentos, cobranças e assinaturas',
      'Otimização de queries e estruturação de banco de dados relacional e em nuvem'
    ],
    'experience.covenant.title': 'Desenvolvedor Full Stack',
    'experience.covenant.company': 'Covenant Technology',
    'experience.covenant.period': 'fevereiro de 2024 - setembro de 2024',
    'experience.covenant.duration': '8 meses',
    'experience.covenant.location': 'São Paulo, Brasil',
    'experience.covenant.description': 'Durante minha atuação na Covenant, tive a oportunidade de aprofundar meus conhecimentos em diversas tecnologias, aplicando-as em projetos que envolviam a criação de CRUDs robustos e a implementação de regras de negócio complexas.',
    'experience.covenant.highlights': [
      'Desenvolvimento com Python, Vue.js e Laravel priorizando a experiência do cliente',
      'Atuação direta com RPA (Robotic Process Automation), otimizando processos internos',
      'Interações constantes com clientes para entender necessidades e criar soluções personalizadas',
      'Colaboração com times utilizando Clean Architecture para aplicações escaláveis'
    ],
    'experience.quivon.title': 'Desenvolvedor Web Front-end',
    'experience.quivon.company': 'Quivon',
    'experience.quivon.period': 'junho de 2022 - julho de 2023',
    'experience.quivon.duration': '1 ano 2 meses',
    'experience.quivon.location': 'São Paulo, Brasil',
    'experience.quivon.description': 'Durante minha experiência como desenvolvedor front-end na Quivon, atuei em projetos inovadores e desafiadores, aplicando minhas habilidades técnicas para entregar soluções modernas e de alto impacto.',
    'experience.quivon.achievements': [
      'Desenvolvimento de interfaces envolventes, responsivas e amigáveis com ReactJS e TypeScript',
      'Colaboração próxima com a equipe de design, transformando conceitos em implementações funcionais',
      'Implementação de testes unitários, garantindo qualidade e performance do código',
      'Criação de sites otimizados e acessíveis para diferentes dispositivos e navegadores',
      'Utilização de Redux e Redux-Sagas para gerenciamento eficiente de estado',
      'Aplicação de boas práticas com Styled-Components para componentes reutilizáveis'
    ],
    
    // Education
    'education.title': 'Formação Acadêmica',
    'education.unifatecie.institution': 'Centro Universitário UniFatecie',
    'education.unifatecie.degree': 'Análise e Desenvolvimento de Sistemas',
    'education.unifatecie.period': 'setembro de 2024 - setembro de 2026',
    'education.unifatecie.status': 'Em andamento',
    
    // Projects
    'projects.title': 'Meus Projetos',
    'projects.viewProject': 'Ver Projeto',
    'projects.viewCode': 'Código',
    'projects.data': [
      {
        title: "Granks",
        description: "Minha empresa de engenharia digital: software sob medida, sistemas empresariais, sites, MVPs e automação de processos.",
        technologies: ["Laravel", "Node.js", "Next.js", "React", "TypeScript"]
      },
      {
        title: "Igreja na Mão",
        description: "SaaS de gestão para igrejas: membros, dízimos e ofertas via PIX, tesouraria, relatórios e escalas de ministérios.",
        technologies: ["Node.js", "EJS", "SQLite", "Caddy", "VPS"]
      },
      {
        title: "Lattes ID.IA",
        description: "SaaS de análise de planilhas e documentos (XLSX, PDF, DOCX) com IA, gráficos em ECharts, fila em systemd e deploy por releases com rollback.",
        technologies: ["Laravel", "Inertia", "React", "TypeScript", "Google Gemini"]
      },
      {
        title: "Sócio CNPJ",
        description: "Portal de dados públicos de empresas e sócios, com SEO técnico e sitemaps de ~38 milhões de URLs.",
        technologies: ["PHP", "MySQL", "Nginx", "SEO técnico"]
      },
      {
        title: "querfalarcomigo",
        description: "API de WhatsApp multi-instância com painel administrativo, chaves de API por instância, cobrança de clientes e agendamento de mensagens.",
        technologies: ["Node.js", "Express", "systemd", "Caddy"]
      },
      {
        title: "Aldeia Zen",
        description: "Sistema de agendamento com avisos por WhatsApp, transferência entre unidades, homologação e produção, deploy via GitHub Actions e testes com Pest.",
        technologies: ["Laravel", "React", "TypeScript", "Pest", "GitHub Actions"]
      },
      {
        title: "Clima360",
        description: "App de clima em tempo real com previsões e interface responsiva.",
        technologies: ["Vue.js", "API REST", "CSS3"]
      }
    ],
    
    // Contact
    'contact.title': 'Vamos Trabalhar Juntos?',
    'contact.subtitle': 'Estou sempre interessado em novos projetos e oportunidades. Entre em contato comigo através dos canais abaixo ou envie uma mensagem!',
    'contact.form.name': 'Nome',
    'contact.form.email': 'E-mail',
    'contact.form.subject': 'Assunto',
    'contact.form.message': 'Mensagem',
    'contact.form.send': 'Enviar Mensagem',
    'contact.form.submit': 'Enviar',
    'contact.form.success': 'Redirecionando para o WhatsApp...',
    'contact.form.fillFields': 'Por favor, preencha todos os campos.',
    'contact.form.placeholder.name': 'Seu nome completo',
    'contact.form.placeholder.email': 'igor.marines25@gmail.com',
    'contact.form.placeholder.subject': 'Assunto da mensagem',
    'contact.form.placeholder.message': 'Conte-me sobre seu projeto ou ideia...',
    
    // Footer
    'footer.description': 'Criando experiências digitais excepcionais com paixão e dedicação.',
    'footer.quicklinks': 'Links Rápidos',
    'footer.social': 'Redes Sociais',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.made': 'Feito com',
    'footer.tech': 'usando React & TypeScript',
    'footer.role': 'Desenvolvedor Full Stack',
    
    // Portfolio
    'portfolio.subtitle': 'Transformando ideias em realidade por meio da paixão pela criação e da busca constante pela excelência.',
    'portfolio.filter.all': 'Todos',
    'portfolio.techs.title': 'Tecnologias Usadas:',
    'portfolio.visit': 'Visitar Projeto',
    'portfolio.notfound': 'Projeto não encontrado.',
    'portfolio.noid': 'ID do projeto não fornecido.',
    // Scroll
    'scroll.top': 'Voltar ao topo',

  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.greeting': '👋 Hi, I am',
    'hero.name': 'Igor Marines',
    'hero.role': 'Full Stack Developer',
    'hero.subtitle': 'PHP | Laravel | Node.js | Next.js | React | TypeScript',
    'hero.location': 'São Paulo, São Paulo, Brazil',
    'hero.description': 'Full Stack Developer based in São Paulo. I own the whole application lifecycle: frontend, backend, database, infrastructure, deployment and production stability.',
    'hero.summary': 'Today I build and run SaaS products with artificial intelligence, PIX payments and WhatsApp integrations, using Laravel, Node.js, Next.js, React and TypeScript, deployed on VPS, Docker and Google Cloud.',
    'hero.button.contact': '💬 Let\'s Talk',
    'hero.button.cv': '📄 Download CV',
    'hero.scroll': 'Scroll down',
    'hero.available': 'Available for new projects',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'From code to deployment, with production stability',
    'about.description': 'I am a Full Stack developer with over 4 years of experience. I work with scalable architectures, payment integrations and best practices such as Clean Code, SOLID and DRY, and I own the full lifecycle of applications, including my own AI-powered SaaS products.',
    'about.technologies': 'Technologies',
    'about.highlights': [
      'Migrated a PHP monolith to Next.js/TypeScript microservices while keeping the legacy system live',
      'ETL pipeline for the full Brazilian company registry (72M+ companies, 13 GB streamed)',
      'CI/CD on Google Cloud Run that only promotes traffic after tests pass: zero downtime',
      'Multiple PIX payment gateways in production, with webhooks and queues',
      'LLM integration (Google Gemini, Anthropic Claude) in real products',
      'Technical SEO with sitemaps of tens of millions of URLs'
    ],
    
    // Stats
    'stats.experience': 'Years of Experience',
    'stats.projects': 'Live Products',
    'stats.dedication': 'Dedication',
    
    // Skills
    'skills.title': 'My Skills',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Tools',
    'skills.soft': 'Soft Skills',
    'skills.frontend.list': ["React", "Next.js", "Vue.js", "Inertia.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "HTML5", "CSS3"],
    'skills.backend.list': ["PHP", "Laravel", "Node.js", "Express", "Fastify", "NestJS", "Python", "REST APIs", "Queues and schedulers", "MySQL", "PostgreSQL", "Redis", "Supabase"],
    'skills.tools.list': ["Docker", "Linux/VPS", "Nginx", "Caddy", "PM2", "Cloudflare", "Google Cloud (Cloud Run)", "GitHub Actions", "Pest/PHPUnit", "Google Gemini", "Anthropic Claude"],
    'skills.soft.list': ["Problem Solving", "Teamwork", "Communication", "Continuous Learning", "Creativity", "Analytical Thinking"],
    
    // Experience
    'experience.title': 'Professional Experience',
    'experience.current': 'Current',
    'experience.months': 'months',
    'experience.year': 'year',
    'experience.years': 'years',
    'experience.granks.company': 'Granks',
    'experience.granks.title': 'Founder and Full Stack Developer',
    'experience.granks.period': '2025 - present',
    'experience.granks.location': 'São Paulo, Brazil · Remote',
    'experience.granks.description': 'I founded Granks, a digital engineering and custom software company. I own the technical side end to end: understanding the business, architecture, development, deployment and ongoing evolution.',
    'experience.granks.highlights': [
      'Custom software built around each operation\'s business rules',
      'Business systems and ERPs that centralize information and processes',
      'Landing pages, websites and institutional platforms focused on performance',
      'MVPs and digital products, from idea to real users',
      'Platform integrations and process automation'
    ],
    'experience.fraude.company': 'Fraud prevention platform',
    'experience.fraude.title': 'Full Stack Developer',
    'experience.fraude.period': 'July 2025 - present',
    'experience.fraude.location': 'São Paulo, Brazil · Remote',
    'experience.fraude.description': 'Responsible for the whole ecosystem of a public data lookup platform (CPF, CNPJ, vehicles) with tens of millions of records: frontend, backend, database and infrastructure.',
    'experience.fraude.highlights': [
      'Incremental migration from a PHP monolith to microservices, starting with the CNPJ lookup in Next.js/TypeScript',
      'Unified 10 lookup modules into a single Next.js 16 + React 19 application, running on Docker and PM2',
      'CNPJ lookup API in Node.js (Fastify) with rate limiting',
      'ETL for the full Brazilian company registry (72M+ companies), streaming 13 GB without overloading the disk',
      'Deployment on Google Cloud Run with CI/CD that tests every revision and only promotes approved ones: zero downtime',
      'Multiple PIX payment gateways in production, server-side GA4/Google Ads conversions and LGPD compliance'
    ],
    'experience.modifique.title': 'Full Stack Developer',
    'experience.modifique.period': 'March 2025 - June 2025',
    'experience.modifique.duration': '4 months',
    'experience.modifique.location': 'Sorocaba, São Paulo, Brazil',
    'experience.modifique.description': 'Worked as a full stack developer in modern web application development, collaborating across various project fronts.',
    'experience.modifique.responsibilities': [
      'Creation of responsive and interactive interfaces with React, Vue and EJS',
      'RESTful API integration and complete CRUD flow construction',
      'Implementation of authentication, access control and administrative panels',
      'Integration with Asaas API for payment, billing and subscription management',
      'Query optimization and relational and cloud database structuring'
    ],
    'experience.covenant.title': 'Full Stack Developer',
    'experience.covenant.company': 'Covenant Technology',
    'experience.covenant.period': 'February 2024 - September 2024',
    'experience.covenant.duration': '8 months',
    'experience.covenant.location': 'São Paulo, Brazil',
    'experience.covenant.description': 'During my tenure at Covenant, I had the opportunity to deepen my knowledge in various technologies, applying them to projects involving robust CRUD creation and complex business rule implementation.',
    'experience.covenant.highlights': [
      'Development with Python, Vue.js and Laravel prioritizing client experience',
      'Direct work with RPA (Robotic Process Automation), optimizing internal processes',
      'Constant client interactions to understand needs and create personalized solutions',
      'Collaboration with teams using Clean Architecture for scalable applications'
    ],
    'experience.quivon.title': 'Front-end Web Developer',
    'experience.quivon.company': 'Quivon',
    'experience.quivon.period': 'June 2022 - July 2023',
    'experience.quivon.duration': '1 year 2 months',
    'experience.quivon.location': 'São Paulo, Brazil',
    'experience.quivon.description': 'During my experience as a front-end developer at Quivon, I worked on innovative and challenging projects, applying my technical skills to deliver modern and high-impact solutions.',
    'experience.quivon.achievements': [
      'Development of engaging, responsive and user-friendly interfaces with ReactJS and TypeScript',
      'Close collaboration with design team, transforming concepts into functional implementations',
      'Implementation of unit tests, ensuring code quality and performance',
      'Creation of optimized and accessible websites for different devices and browsers',
      'Use of Redux and Redux-Sagas for efficient state management',
      'Application of best practices with Styled-Components for reusable components'
    ],
    
    // Education
    'education.title': 'Education',
    'education.unifatecie.institution': 'UniFatecie University Center',
    'education.unifatecie.degree': 'Systems Analysis and Development',
    'education.unifatecie.period': 'September 2024 - September 2026',
    'education.unifatecie.status': 'In progress',
    
    // Projects
    'projects.title': 'My Projects',
    'projects.viewProject': 'View Project',
    'projects.viewCode': 'Code',
    'projects.data': [
      {
        title: "Granks",
        description: "My digital engineering company: custom software, business systems, websites, MVPs and process automation.",
        technologies: ["Laravel", "Node.js", "Next.js", "React", "TypeScript"]
      },
      {
        title: "Igreja na Mão",
        description: "Church management SaaS: members, PIX tithes and offerings, treasury, reports and ministry schedules.",
        technologies: ["Node.js", "EJS", "SQLite", "Caddy", "VPS"]
      },
      {
        title: "Lattes ID.IA",
        description: "AI SaaS for analyzing spreadsheets and documents (XLSX, PDF, DOCX), with ECharts charts, systemd queues and release-based deploys with rollback.",
        technologies: ["Laravel", "Inertia", "React", "TypeScript", "Google Gemini"]
      },
      {
        title: "Sócio CNPJ",
        description: "Public data portal for Brazilian companies and partners, with technical SEO and sitemaps of ~38 million URLs.",
        technologies: ["PHP", "MySQL", "Nginx", "Technical SEO"]
      },
      {
        title: "querfalarcomigo",
        description: "Multi-instance WhatsApp API with admin panel, per-instance API keys, customer billing and message scheduling.",
        technologies: ["Node.js", "Express", "systemd", "Caddy"]
      },
      {
        title: "Aldeia Zen",
        description: "Booking system with WhatsApp notifications, transfers between units, staging and production, GitHub Actions deploys and Pest tests.",
        technologies: ["Laravel", "React", "TypeScript", "Pest", "GitHub Actions"]
      },
      {
        title: "Clima360",
        description: "Real-time weather app with forecasts and a responsive interface.",
        technologies: ["Vue.js", "REST API", "CSS3"]
      }
    ],
    
    // Contact
    'contact.title': 'Let\'s Work Together?',
    'contact.subtitle': 'I\'m always interested in new projects and opportunities. Contact me through the channels below or send me a message!',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send Message',
    'contact.form.submit': 'Send',
    'contact.form.success': 'Redirecting to WhatsApp...',
    'contact.form.fillFields': 'Please fill in all fields.',
    'contact.form.placeholder.name': 'Your full name',
    'contact.form.placeholder.email': 'igor.marines25@gmail.com',
    'contact.form.placeholder.subject': 'Message subject',
    'contact.form.placeholder.message': 'Tell me about your project or idea...',
    
    // Footer
    'footer.description': 'Creating exceptional digital experiences with passion and dedication.',
    'footer.quicklinks': 'Quick Links',
    'footer.social': 'Social Media',
    'footer.rights': 'All rights reserved.',
    'footer.made': 'Made with',
    'footer.tech': 'using React & TypeScript',
    'footer.role': 'Full Stack Developer',
    
    // Portfolio
    'portfolio.subtitle': 'Turning ideas into reality through passion for creation and constant pursuit of excellence.',
    'portfolio.filter.all': 'All',
    'portfolio.techs.title': 'Technologies Used:',
    'portfolio.visit': 'Visit Project',
    'portfolio.notfound': 'Project not found.',
    'portfolio.noid': 'Project ID not provided.',
     // Scroll
    'scroll.top': 'Back to top',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string | string[] | any => {
    const value = translations[language][key as keyof typeof translations['pt']];
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
