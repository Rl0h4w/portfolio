import { resumeData } from '../site/resume.mjs';
import { copy, targetRole } from '../site/content.mjs';
import { escapeHtml, publicBase, routePath } from '../src/exhibit/pages.js';

export function resumePage(lang) {
  const url = language => new URL(routePath('/', language, 'resume').slice(1), publicBase).href;
  return {
    canonical: url(lang),
    alternates: ['en', 'ru'].map(language => ({ lang: language, url: url(language) })),
  };
}

export function renderResume(lang, base) {
  const ru = lang === 'ru';
  const { name, role, description, links, sections } = resumeData(lang);
  const { canonical, alternates } = resumePage(lang);
  const title = `${name} — ${targetRole} · ${ru ? 'Резюме' : 'Résumé'}`;
  const otherLang = ru ? 'en' : 'ru';
  const pdf = base + (ru ? 'cv.pdf' : 'cv-en.pdf');
  const portfolio = routePath(base, lang);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': canonical,
    name: title,
    description,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      '@id': publicBase + '#person',
      name,
      alternateName: ru ? 'Rostislav Lokhov' : 'Ростислав Лохов',
      url: new URL(routePath('/', lang).slice(1), publicBase).href,
      jobTitle: copy[lang].jobs[0].role,
      worksFor: { '@type': 'Organization', name: copy[lang].jobs[0].org },
      sameAs: links.filter(link => ['GitHub', 'TenChat'].includes(link.text)).map(link => link.url),
      knowsAbout: ['LLM agents', 'Python', 'Go', 'RAG', 'Text-to-SQL', 'LLM evaluation', 'LangChain', 'LangGraph', 'n8n', 'MLflow', 'Apache Kafka', 'CI/CD', 'Computer vision'],
    },
  };
  const headingLinks = [
    ...links.map(link => {
      if (link.text === (ru ? 'Портфолио' : 'Portfolio')) return { ...link, url: portfolio };
      if (link.text === (ru ? 'Проекты' : 'Projects')) return { ...link, url: routePath(base, lang, 'projects') };
      return link;
    }),
    { text: ru ? 'Скачать PDF' : 'Download PDF', url: pdf, download: true },
  ].map(link => `<a href="${escapeHtml(link.url)}"${link.download ? ' download' : ''}>${escapeHtml(link.text)}</a>`).join('\n');
  const sectionHtml = sections.map(({ heading, entries }) => `<section>
  <h2>${escapeHtml(heading)}</h2>
  ${entries.map(({ title: name, date, bullets, lines }) => `${name ? `<h3>${escapeHtml(name)}</h3>` : ''}
  ${date ? `<p class="date">${escapeHtml(date)}</p>` : ''}
  ${bullets ? `<ul>${bullets.map(bullet => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>` : ''}
  ${(lines ?? []).map(line => `<p>${escapeHtml(line)}</p>`).join('')}`).join('\n')}
</section>`).join('\n');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${publicBase}profile.jpg">
  <link rel="icon" href="${base}favicon.ico">
  <link rel="canonical" href="${canonical}">
  ${alternates.map(alternate => `<link rel="alternate" hreflang="${alternate.lang}" href="${alternate.url}">`).join('\n  ')}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
  <style>
    :root { color-scheme: light; background: #f7f7f3; color: #191b1b; font: 100%/1.55 system-ui, sans-serif; }
    main { box-sizing: border-box; max-width: 49rem; margin: auto; padding: clamp(1.25rem, 5vw, 3.5rem); }
    h1 { font-size: clamp(2.15rem, 7vw, 3.6rem); line-height: 1.08; letter-spacing: -.045em; margin: .55em 0 .2em; }
    h2 { line-height: 1.2; margin-bottom: .65rem; }
    h3 { margin: 1rem 0 .1rem; }
    p { margin: .35rem 0; }
    a { color: #343a92; text-underline-offset: .2em; }
    nav { display: flex; gap: .5rem 1rem; flex-wrap: wrap; }
    header nav { margin-top: 1.1rem; }
    .role { font-weight: 650; color: #343a92; }
    .lead { font-size: 1.12rem; margin-top: .65rem; }
    section { border-top: 1px solid #cacac5; margin-top: 1.65rem; }
    ul { padding-inline-start: 1.3rem; }
    li + li { margin-top: .55rem; }
    .date { color: #575b59; font-size: .9rem; }
    @media print { main { padding: 0; } section { break-inside: avoid; } }
  </style>
</head>
<body>
<main>
  <a lang="${otherLang}" hreflang="${otherLang}" href="${routePath(base, otherLang, 'resume')}">${ru ? 'English' : 'Русский'}</a>
  <header>
    <h1>${escapeHtml(name)}</h1>
    <p class="role">${escapeHtml(role)}</p>
    <p class="lead">${escapeHtml(description)}</p>
    <nav aria-label="${ru ? 'Контакты и PDF' : 'Contacts and PDF'}">${headingLinks}</nav>
  </header>
  ${sectionHtml}
</main>
</body>
</html>
`;
}
