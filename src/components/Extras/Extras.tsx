import { useLanguage } from '../../contexts/LanguageContext';
import * as S from './styles';
import { IconBook, IconCard, IconCode, IconServer, IconSpark } from './icons';

const GITHUB_USER = '1IgorMarines';

const copy = {
  pt: {
    impact: {
      eyebrow: 'Em números',
      title: 'Resultados em produção',
      items: [
        { value: '72M+', label: 'empresas da Receita Federal importadas em um ETL com streaming de 13 GB' },
        { value: '10 → 1', label: 'módulos de consulta unificados em uma aplicação Next.js 16 + React 19' },
        { value: '0', label: 'downtime nos deploys: o Cloud Run só promove a revisão depois dos testes' },
        { value: '38M', label: 'URLs em sitemaps de SEO técnico no Sócio CNPJ' }
      ]
    },
    services: {
      eyebrow: 'O que eu faço',
      title: 'Do código ao servidor',
      lead: 'Cuido do ciclo inteiro: modelagem, API, interface, deploy e o que acontece depois que vai para produção.',
      items: [
        { icon: <IconCode />, title: 'Aplicações web full stack', text: 'Sistemas em Laravel, Node.js e Next.js com React e TypeScript, do banco de dados à interface.', tags: ['Laravel', 'Next.js', 'React', 'TypeScript'] },
        { icon: <IconSpark />, title: 'SaaS com inteligência artificial', text: 'Produtos que usam LLMs para ler planilhas, documentos e responder usuários, com filas e controle de cota.', tags: ['Gemini', 'Claude', 'Filas'] },
        { icon: <IconCard />, title: 'Pagamentos e integrações', text: 'Assinaturas e créditos via PIX com webhooks, gateways múltiplos, WhatsApp e APIs de terceiros.', tags: ['PIX', 'Webhooks', 'WhatsApp'] },
        { icon: <IconServer />, title: 'Infraestrutura e deploy', text: 'VPS, Docker, Nginx/Caddy, Cloudflare e Google Cloud Run, com CI/CD, backups e monitoramento.', tags: ['Docker', 'Cloud Run', 'CI/CD'] }
      ]
    },
    github: {
      eyebrow: 'Open source',
      title: 'Atividade no GitHub',
      lead: 'Commits do último ano, incluindo os repositórios privados de clientes e produtos.',
      link: 'Ver perfil no GitHub →'
    },
    education: {
      eyebrow: 'Formação',
      title: 'Estudos',
      items: [
        { period: '2024 – 2026', title: 'Análise e Desenvolvimento de Sistemas', text: 'UniFatecie' }
      ]
    }
  },
  en: {
    impact: {
      eyebrow: 'By the numbers',
      title: 'Results in production',
      items: [
        { value: '72M+', label: 'companies from the Brazilian registry imported by a 13 GB streaming ETL' },
        { value: '10 → 1', label: 'lookup modules unified into one Next.js 16 + React 19 application' },
        { value: '0', label: 'deployment downtime: Cloud Run only promotes a revision after tests pass' },
        { value: '38M', label: 'URLs in technical SEO sitemaps at Sócio CNPJ' }
      ]
    },
    services: {
      eyebrow: 'What I do',
      title: 'From code to server',
      lead: 'I own the whole cycle: data modeling, API, interface, deployment and what happens after it ships.',
      items: [
        { icon: <IconCode />, title: 'Full stack web applications', text: 'Systems in Laravel, Node.js and Next.js with React and TypeScript, from database to interface.', tags: ['Laravel', 'Next.js', 'React', 'TypeScript'] },
        { icon: <IconSpark />, title: 'AI-powered SaaS', text: 'Products that use LLMs to read spreadsheets and documents and answer users, with queues and quotas.', tags: ['Gemini', 'Claude', 'Queues'] },
        { icon: <IconCard />, title: 'Payments and integrations', text: 'Subscriptions and credits over PIX with webhooks, multiple gateways, WhatsApp and third-party APIs.', tags: ['PIX', 'Webhooks', 'WhatsApp'] },
        { icon: <IconServer />, title: 'Infrastructure and deployment', text: 'VPS, Docker, Nginx/Caddy, Cloudflare and Google Cloud Run, with CI/CD, backups and monitoring.', tags: ['Docker', 'Cloud Run', 'CI/CD'] }
      ]
    },
    github: {
      eyebrow: 'Open source',
      title: 'GitHub activity',
      lead: 'Commits from the last year, including private repositories for clients and products.',
      link: 'See GitHub profile →'
    },
    education: {
      eyebrow: 'Education',
      title: 'Studies',
      items: [
        { period: '2024 – 2026', title: 'Systems Analysis and Development (associate degree)', text: 'UniFatecie' }
      ]
    }
  }
};

export const Impact = () => {
  const { language } = useLanguage();
  const c = copy[language].impact;
  return (
    <S.Section id="numeros">
      <S.Container>
        <S.Eyebrow>{c.eyebrow}</S.Eyebrow>
        <S.Title style={{ marginBottom: '2.5rem' }}>{c.title}</S.Title>
        <S.Grid $min={220}>
          {c.items.map((item) => (
            <S.Card key={item.value}>
              <S.Metric>{item.value}</S.Metric>
              <S.CardText>{item.label}</S.CardText>
            </S.Card>
          ))}
        </S.Grid>
      </S.Container>
    </S.Section>
  );
};

export const Services = () => {
  const { language } = useLanguage();
  const c = copy[language].services;
  return (
    <S.Section id="servicos">
      <S.Container>
        <S.Eyebrow>{c.eyebrow}</S.Eyebrow>
        <S.Title>{c.title}</S.Title>
        <S.Lead>{c.lead}</S.Lead>
        <S.Grid $min={250}>
          {c.items.map((item) => (
            <S.Card key={item.title}>
              <S.CardIcon>{item.icon}</S.CardIcon>
              <S.CardTitle>{item.title}</S.CardTitle>
              <S.CardText>{item.text}</S.CardText>
              <S.Tags>
                {item.tags.map((tag) => <S.Tag key={tag}>{tag}</S.Tag>)}
              </S.Tags>
            </S.Card>
          ))}
        </S.Grid>
      </S.Container>
    </S.Section>
  );
};

export const GithubActivity = () => {
  const { language } = useLanguage();
  const c = copy[language].github;
  const profile = `https://github.com/${GITHUB_USER}`;
  return (
    <S.Section id="github" $alt>
      <S.Container>
        <S.Eyebrow>{c.eyebrow}</S.Eyebrow>
        <S.Title>{c.title}</S.Title>
        <S.Lead>{c.lead}</S.Lead>
        <S.ChartCard href={profile} target="_blank" rel="noopener noreferrer">
          <img
            src={`https://ghchart.rshah.org/34d399/${GITHUB_USER}`}
            alt={c.title}
            loading="lazy"
          />
        </S.ChartCard>
        <S.StatsRow>
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USER}&show_icons=true&include_all_commits=true&count_private=true&hide_border=true&bg_color=0d1117&title_color=34d399&icon_color=38bdf8&text_color=c9d1d9&locale=${language === 'pt' ? 'pt-br' : 'en'}`}
            alt="GitHub stats"
            loading="lazy"
          />
          <img
            src={`https://streak-stats.demolab.com?user=${GITHUB_USER}&hide_border=true&background=0d1117&ring=34d399&fire=38bdf8&currStreakLabel=34d399&sideLabels=c9d1d9&dates=8b949e&currStreakNum=ffffff&sideNums=ffffff&stroke=30363d&locale=${language === 'pt' ? 'pt_BR' : 'en'}`}
            alt="GitHub streak"
            loading="lazy"
          />
        </S.StatsRow>
        <S.Center>
          <S.CenterLink href={profile} target="_blank" rel="noopener noreferrer">{c.link}</S.CenterLink>
        </S.Center>
      </S.Container>
    </S.Section>
  );
};

export const Education = () => {
  const { language } = useLanguage();
  const c = copy[language].education;
  return (
    <S.Section id="formacao">
      <S.Container>
        <S.Eyebrow>{c.eyebrow}</S.Eyebrow>
        <S.Title style={{ marginBottom: '2.5rem' }}>{c.title}</S.Title>
        <S.Timeline>
          {c.items.map((item) => (
            <S.TimelineItem key={item.title}>
              <S.CardIcon style={{ marginBottom: 0 }}><IconBook /></S.CardIcon>
              <div>
                <S.Period>{item.period}</S.Period>
                <S.CardTitle style={{ marginTop: 4 }}>{item.title}</S.CardTitle>
                <S.CardText>{item.text}</S.CardText>
              </div>
            </S.TimelineItem>
          ))}
        </S.Timeline>
      </S.Container>
    </S.Section>
  );
};
