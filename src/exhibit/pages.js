import { russianProjects, englishProjects } from './projects.js';

export const publicBase = 'https://rlohaw.ru/me/';
export const specialization = 'AI Engineer · LLM Agents / Python';
export const wordsByLanguage = {
  ru: {
    name: 'Ростислав Лохов', profile: 'Профиль', work: 'Смотреть работы', open: 'О проекте',
    back: 'К галерее', result: 'Результат', next: 'Следующая работа', previous: 'Предыдущая работа',
    browse: 'Листать работы', resume: 'Резюме', email: 'Почта', play: 'Включить движение',
    pause: 'Приостановить движение', sculpture: 'Оптическая скульптура',
    bio: 'С июля 2024 года разрабатываю ИИ-сервисы в Т-Банке. Сейчас отвечаю за архитектуру и бэкенд Copilot, в котором менеджеры подбирают аудиторию и планируют рекламные кампании.',
    background: 'Запустил Text2Segments, DataKnowledge и систему товарных рекомендаций. Моё решение стало в банке эталоном хранения витрин контекста. Большинство проектов я уже передал на поддержку другим командам.',
    tools: 'В ЛЭТИ занимался восстановлением подводной съёмки. С напарником победил на BestHack, а на AIDAO руководил командой, которая заняла 12-е место.',
    home: 'rlohaw — на главную', navigation: 'Основная навигация', projects: 'Проекты', gallery: 'Галерея',
    indexDescription: 'Проекты Ростислава Лохова в Т-Банке и ЛЭТИ, решения для AIDAO и BestHack. Задачи, личный вклад и результаты.',
    interactive: 'Интерактивная оптическая скульптура',
    interactionHelp: 'Потяните мышью или пальцем, чтобы повернуть скульптуру. С клавиатуры используйте стрелки.',
    hint: 'Потяните, чтобы повернуть',
    description: 'Ростислав Лохов, AI Engineer в Т-Банке. Бэкенд для LLM-агентов на Python и Go, DataKnowledge в продакшене, RAG и оценка качества SQL.'
  },
  en: {
    name: 'Rostislav Lokhov', profile: 'Profile', work: 'Explore my work', open: 'View case',
    back: 'Back to gallery', result: 'Result', next: 'Next project', previous: 'Previous project',
    browse: 'Browse projects', resume: 'Résumé', email: 'Email', play: 'Enable motion',
    pause: 'Pause motion', sculpture: 'Optical sculpture',
    bio: 'I’ve built AI services at T-Bank since July 2024. I lead architecture and backend development for a copilot that helps sales teams select audiences and plan advertising campaigns.',
    background: 'I shipped Text2Segments, DataKnowledge and a product recommendation system. T-Bank adopted my design as its reference for storing agent context. I’ve handed most of these projects over to other teams for ongoing support.',
    tools: 'I worked on underwater image restoration at LETI. A teammate and I won BestHack, and I led the team that placed 12th at AIDAO.',
    home: 'rlohaw — home', navigation: 'Main navigation', projects: 'Projects', gallery: 'Gallery',
    indexDescription: 'Rostislav Lokhov’s work at T-Bank and LETI, plus AIDAO and BestHack entries. Each project includes my contribution and its outcome.',
    interactive: 'Interactive optical sculpture',
    interactionHelp: 'Drag to rotate the sculpture, or use the arrow keys.', hint: 'Drag to rotate',
    description: 'Rostislav Lokhov, AI Engineer at T-Bank. Python and Go backends for LLM agents, production text-to-SQL, RAG and LLM evaluation.'
  }
};

export function routePath(base, lang, view = 'home', slug = '') {
  const prefix = base + (lang === 'ru' ? 'ru/' : '');
  if (view === 'home') return prefix;
  return prefix + view + '/' + (slug ? slug + '/' : '');
}

export function resolvePage(pathname, base) {
  if (!pathname.startsWith(base)) return null;
  const parts = pathname.slice(base.length).split('/').filter(Boolean);
  const lang = parts[0] === 'ru' ? parts.shift() : 'en';
  const view = parts.shift() || 'home';
  const slug = parts.shift() || '';
  if (parts.length) return null;
  if (['home', 'profile', 'projects'].includes(view) && !slug) return { lang, view, slug };
  if (['work', 'case'].includes(view) && russianProjects.some(project => project.slug === slug)) {
    return { lang, view, slug };
  }
  return null;
}

export function legacyPage(hash, lang) {
  const [section, projectSlug] = hash.replace(/^#\/?/, '').split('/');
  if (['work', 'case'].includes(section) && russianProjects.some(project => project.slug === projectSlug)) {
    return { lang, view: section, slug: projectSlug };
  }
  if (['profile', 'about', 'experience', 'skills', 'contact'].includes(section)) {
    return { lang, view: 'profile', slug: '' };
  }
  if (section === 'projects') return { lang, view: 'projects', slug: '' };
  return { lang, view: 'home', slug: '' };
}

export function allPages() {
  return ['en', 'ru'].flatMap(lang => [
    { lang, view: 'home', slug: '' },
    { lang, view: 'profile', slug: '' },
    { lang, view: 'projects', slug: '' },
    ...russianProjects.flatMap(project => ['work', 'case'].map(view => ({ lang, view, slug: project.slug })))
  ]);
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

const arrow = '<span class="circle" aria-hidden="true"><span class="arr"></span></span>';
function action(label, href) {
  return `<a class="action control-reveal" href="${href}"><span>${label}</span>${arrow}</a>`;
}

export function renderPage(page, base, galleryIndex = 0) {
  const { lang, view, slug } = page;
  const words = wordsByLanguage[lang];
  const projects = lang === 'ru' ? russianProjects : englishProjects;
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index < 0 ? galleryIndex : index];
  const isWork = view === 'work' || view === 'case';
  const projectPath = (offset = 0, targetView = 'work') => {
    const next = projects[((index < 0 ? galleryIndex : index) + offset + projects.length) % projects.length];
    return routePath(base, lang, targetView, next.slug);
  };
  const canonical = routePath('/me/', lang, view === 'work' ? 'case' : view, slug);
  let title, description, html;
  if (view === 'home') {
    title = words.name + ' · ' + specialization;
    description = words.description;
    html = `<section class="display-page"><div class="identity heading-reveal">
      <p class="eyeline">${specialization}</p><h1 tabindex="-1">${words.name}</h1></div>
      ${action(words.work, routePath(base, lang, 'work', projects[0].slug))}</section>`;
  } else if (view === 'projects') {
    title = words.projects + ' · ' + words.name;
    description = words.indexDescription;
    const items = projects.map((item, i) => `<li><a href="${routePath(base, lang, 'case', item.slug)}">
      <span class="count" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="project-name">${escapeHtml(item.title)}<span>${escapeHtml(item.highlight)}</span></span>
      <span class="arr" aria-hidden="true"></span>
    </a></li>`).join('');
    html = `<div class="reading project-index"><article class="heading-reveal">
      <div class="index-heading"><h1 tabindex="-1">${words.projects}</h1>
      <a class="text-link" href="${projectPath()}">${words.gallery} →</a></div>
      <ol class="project-list">${items}</ol></article></div>`;
  } else if (view === 'work') {
    title = project.title + ' · ' + words.name;
    description = project.summary;
    html = `<section class="display-page"><div class="gallery-title heading-reveal">
      <p class="eyeline">${escapeHtml(project.area)}</p><h1 tabindex="-1">${escapeHtml(project.title)}</h1></div>
      <div class="gallery-controls control-reveal"><nav class="pager" aria-label="${words.browse}">
      <a class="prev" href="${projectPath(-1)}" aria-label="${words.previous}">${arrow}</a>
      <span class="count">${index + 1} / ${projects.length}</span>
      <a href="${projectPath(1)}" aria-label="${words.next}">${arrow}</a></nav>
      ${action(words.open, projectPath(0, 'case'))}</div></section>`;
  } else if (view === 'case') {
    title = project.full + ' · ' + words.name;
    description = project.summary;
    html = `<div class="reading"><article class="heading-reveal">
      <a class="back" href="${projectPath()}">← ${words.back}</a>
      <p class="eyeline">${escapeHtml(project.area)}</p><h1 tabindex="-1">${escapeHtml(project.full)}</h1>
      <p class="lede">${escapeHtml(project.summary)}</p><p class="outcome"><strong>${words.result}</strong>${escapeHtml(project.result)}</p>
      <div class="links"><a class="text-link" href="${routePath(base, lang, 'projects')}">${words.projects}</a>
      <a class="text-link" href="${projectPath(1, 'case')}">${words.next} →</a></div></article></div>`;
  } else {
    title = words.name + ' · ' + specialization + ' · ' + words.profile;
    description = words.description;
    html = `<div class="reading"><article class="profile-copy heading-reveal"><p class="eyeline">${words.profile}</p>
      <h1 tabindex="-1">${words.name}</h1><p class="lede">${words.bio}</p><p class="outcome">${words.background}</p>
      <p class="profile-tools">${words.tools}</p>
      <div class="links"><a class="text-link" href="mailto:rlohaw@yandex.ru">${words.email} ↗</a>
      <a class="text-link" href="https://t.me/rlohaw" target="_blank" rel="noopener">Telegram ↗</a>
      <a class="text-link" href="https://github.com/Rl0h4w" target="_blank" rel="noopener">GitHub ↗</a>
      <a class="text-link" href="https://tenchat.ru/Rlohaw" target="_blank" rel="noopener">TenChat ↗</a>
      <a class="text-link" href="${routePath(base, lang, 'resume')}">${words.resume} ↗</a>
      <a class="text-link" download="Rostislav-Lokhov-CV.pdf" href="${base}${lang === 'ru' ? 'cv' : 'cv-en'}.pdf">PDF ↓</a></div></article></div>`;
  }
  return {
    ...page, words, html, title, description,
    shape: isWork ? project.shape : 0, palette: isWork ? project.palette : 'pearl',
    canonical: 'https://rlohaw.ru' + canonical,
    projectsPath: routePath(base, lang, 'projects'), homePath: routePath(base, lang), profilePath: routePath(base, lang, 'profile'),
    languagePath: routePath(base, lang === 'ru' ? 'en' : 'ru', view, slug),
    alternates: ['en', 'ru'].map(language => ({
      lang: language, url: 'https://rlohaw.ru' + routePath('/me/', language, view === 'work' ? 'case' : view, slug)
    }))
  };
}
