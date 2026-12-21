import { copy, email, github, siteUrl, targetRole, telegram, tenchat } from './content.mjs';

export function resumeData(lang) {
  if (!Object.hasOwn(copy, lang)) throw new Error(`Unsupported language: ${lang}`);
  const t = copy[lang];
  const ru = lang === 'ru';
  const [bank, lab] = t.jobs;
  const bankProjects = ['commercial-copilot', 'text-to-segments', 'recommendations', 'context', 'text-to-sql']
    .map(id => t.projects.find(project => project.id === id));
  const restoration = t.projects.find(project => project.id === 'restoration');

  const sections = [
    {
      heading: ru ? 'Опыт работы' : 'Experience',
      entries: [
        {
          title: `${bank.org} · ${bank.role}`,
          date: bank.period,
          bullets: [...bankProjects.map(project => project.resume ?? project.summary), ...bank.systems],
        },
        {
          title: `${lab.org} · ${lab.role}`,
          date: lab.period,
          bullets: [restoration.summary, restoration.detail],
        },
      ],
    },
    {
      heading: t.skills,
      entries: [{
        lines: [
          ...t.skillsList.map(([label, list]) => `${label} · ${list}`),
          ru ? 'Языки · Русский (родной), английский (B2)' : 'Languages · Russian (native), English (B2)',
        ],
      }],
    },
    {
      heading: ru ? 'Образование' : 'Education',
      entries: t.education.map(({ org, period, role }) => ({ title: org, date: period, lines: [role] })),
    },
    {
      heading: t.awards,
      entries: [{ lines: t.results.map(([title, description]) => `${title} · ${description}`) }],
    },
  ];

  return {
    name: t.name,
    role: targetRole,
    description: t.resumeSummary,
    links: [
      { text: email, url: `mailto:${email}` },
      { text: ru ? 'Портфолио' : 'Portfolio', url: ru ? new URL('ru/', siteUrl).href : siteUrl },
      { text: ru ? 'Проекты' : 'Projects', url: new URL(ru ? 'ru/projects/' : 'projects/', siteUrl).href },
      { text: 'GitHub', url: github },
      { text: 'Telegram', url: telegram },
      { text: 'TenChat', url: tenchat },
    ],
    sections,
  };
}
