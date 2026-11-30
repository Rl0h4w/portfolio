const cases = [
  {
    slug: 'commercial-copilot', shape: 0, palette: 'pearl',
    ru: {
      title: 'Copilot для коммерции', full: 'LLM-агенты для рекламных сделок', area: 'Т-Банк · Python и Go',
      summary: 'Менеджер ведёт рекламную сделку в одном интерфейсе и может обратиться к нескольким LLM-агентам. Я спроектировал архитектуру Copilot и отвечаю за реализацию его бэкенда.',
      caption: 'Моя роль',
      result: 'Разрабатываю сервисы на Python и Go, выбираю язык под задачу и согласую с соседними командами, как функции агентов появятся во фронтенде.'
    },
    en: {
      title: 'Advertising sales copilot', full: 'LLM agents for advertising sales', area: 'T-Bank · Python and Go',
      summary: 'Sales managers can work with several LLM agents in one interface while managing an advertising deal. I designed the copilot’s architecture and own its backend.',
      caption: 'My role',
      result: 'I build services in Python and Go, choose the language for each task, and work with the frontend teams to bring agent capabilities into the sales workflow.'
    }
  },
  {
    slug: 'dataknowledge', shape: 3, palette: 'apricot',
    ru: {
      title: 'DataKnowledge', full: 'От вопроса аналитика к SQL', area: 'Т-Банк · RAG и оценка LLM',
      summary: 'Самостоятельно довёл DataKnowledge от квартальной цели заказчика до продакшена. Аналитик задаёт вопрос на естественном языке. RAG подбирает схемы, термины и примеры SQL для его домена, а приложение возвращает результат запроса.',
      result: 'Проверял генерацию SQL на эталонных задачах аналитиков с помощью exact match и LLM-as-a-judge. Я отвечал за весь стек приложения, старший дата-инженер наполнял витрины данных.'
    },
    en: {
      title: 'DataKnowledge', full: 'From an analyst’s question to SQL', area: 'T-Bank · RAG and LLM evaluation',
      summary: 'I took DataKnowledge from a stakeholder’s quarterly goal to production. An analyst asks a question in plain language. RAG retrieves the schemas, terminology and SQL examples for their domain, and the application returns the query result.',
      result: 'I evaluated generated SQL on reference tasks from analysts using exact match and LLM-as-a-judge. I owned the full application stack, and a senior data engineer populated the data marts.'
    }
  },
  {
    slug: 'context', shape: 1, palette: 'lilac',
    ru: {
      title: 'Платформа контекста', full: 'Контекст для LLM-агентов', area: 'Т-Банк · Архитектура ML-систем',
      summary: 'Спроектировал платформу, которая превращает знания из Confluence в логические схемы. Агенты получают из них факты и правила предметной области. За актуальность каждой схемы отвечает владелец домена.',
      result: 'В Т-Банке эту архитектуру выбрали целевой. Платформу адаптируют для других доменов.'
    },
    en: {
      title: 'Context platform', full: 'Context for LLM agents', area: 'T-Bank · ML systems architecture',
      summary: 'I designed a platform that turns Confluence documentation into logical schemas. Agents use them to retrieve domain facts and rules. Each domain owner can review and update their schema.',
      result: 'T-Bank selected this architecture as its standard. The platform is being adapted for other domains.'
    }
  },
  {
    slug: 'underwater', shape: 2, palette: 'tide',
    ru: {
      title: 'Подводное зрение', full: 'Восстановление подводной съёмки', area: 'ЛЭТИ · Computer Vision',
      summary: 'Объединил цветокоррекцию, шумоподавление и сверхразрешение в одном пайплайне. Сравнил шесть архитектур на 300 000 подводных кадров.',
      result: 'Выбранную модель внедрили в комплекс подводного мониторинга. PSNR вырос на 7,3 дБ, цветовой сдвиг снизился на 30%.'
    },
    en: {
      title: 'Underwater vision', full: 'Restoring underwater footage', area: 'ETU LETI · Computer Vision',
      summary: 'I combined color correction, denoising and super-resolution in one pipeline and compared six architectures on 300,000 underwater frames.',
      result: 'The selected model was integrated into an underwater monitoring system. PSNR improved by 7.3 dB and color shift fell by 30%.'
    }
  }
];

function localizedProjects(lang) {
  return cases.map(project => ({
    slug: project.slug, shape: project.shape, palette: project.palette, ...project[lang]
  }));
}

export const russianProjects = localizedProjects('ru');
export const englishProjects = localizedProjects('en');
