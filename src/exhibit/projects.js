const cases = [
  {
    slug: 'commercial-copilot', shape: 0, palette: 'pearl',
    ru: {
      title: 'Copilot для коммерции', full: 'Рекламная кампания в одном окне', area: 'Т-Банк · Python и Go',
      highlight: 'От подбора аудитории до расчёта бюджета в одном чате',
      summary: 'Спроектировал архитектуру Copilot для менеджеров по рекламе. Объединил подбор аудитории и медиапланирование в одном чате. Отвечаю за бэкенд, интеграции и проверку работы агентов.',
      result: 'В пилоте менеджер выбирает аудиторию и сразу запрашивает прогноз охвата и стоимости. Пока идёт расчёт, в чате виден его статус. К готовому результату можно вернуться позже.'
    },
    en: {
      title: 'Advertising copilot', full: 'Planning a campaign in one place', area: 'T-Bank · Python and Go',
      highlight: 'Audience selection and budget estimates in one chat',
      summary: 'I designed the architecture of a copilot for advertising sales teams. I brought audience selection and media planning into one chat and lead work on the backend, integrations and agent evaluation.',
      result: 'In the pilot, sales managers can select an audience and request a reach and cost forecast in the same conversation. They can track the calculation in chat and come back to the result later.'
    }
  },
  {
    slug: 'text-to-segments', shape: 3, palette: 'apricot',
    ru: {
      title: 'Text2Segments', full: 'Подбор аудитории без SQL', area: 'Т-Банк · Text-to-SQL',
      highlight: 'Запустил сервис, в котором менеджеры сами собирают аудитории',
      summary: '«Кто в Москве покупает кофе по утрам?» Раньше с таким вопросом менеджер шёл к аналитику. На старте я был единственным разработчиком Text2Segments. Я довёл сервис до запуска в банке.',
      result: 'Теперь менеджер сам описывает аудиторию, уточняет условия в чате и получает готовую выборку. Для проверки я предложил сверять состав двух выборок по клиентам. Даже при равном размере в них могут оказаться разные люди.'
    },
    en: {
      title: 'Text2Segments', full: 'Building audiences without SQL', area: 'T-Bank · Text-to-SQL',
      highlight: 'Launched a self-service audience builder for sales teams',
      summary: '“Who buys coffee in Moscow in the morning?” Sales managers used to take questions like this to an analyst. I started as the sole developer on Text2Segments and took it to production at the bank.',
      result: 'Managers now describe an audience, refine the criteria in chat and get a segment they can use. I introduced a check on who was included in each result. Two audiences of the same size can contain different people.'
    }
  },
  {
    slug: 'recommendations', shape: 2, palette: 'tide',
    ru: {
      title: 'Подбор товаров', full: 'Рекомендации по запросу', area: 'Т-Банк · LLM и поиск',
      highlight: 'Банк внедрил моё решение для подбора товаров по смыслу',
      summary: '«Подбери наушники для бега». Я разработал сервис, в котором LLM подбирает товары по смыслу запроса, а цены и характеристики берёт из карточек каталога.',
      result: 'Банк внедрил моё решение в продакшен. Покупатель может описать, для чего ему нужен товар, и получить рекомендации с конкретными позициями из каталога.'
    },
    en: {
      title: 'Product discovery', full: 'Shopping in plain language', area: 'T-Bank · LLMs and search',
      highlight: 'T-Bank put my product recommendation system into production',
      summary: '“Find me headphones for running.” I built an LLM-based service that finds products matching a shopper’s intent and looks up prices and specifications in the catalog.',
      result: 'T-Bank deployed my solution to production. Shoppers can describe what they need a product for and get recommendations for specific items in the catalog.'
    }
  },
  {
    slug: 'context', shape: 1, palette: 'lilac',
    ru: {
      title: 'Витрины контекста', full: 'Контекст для ИИ-агентов', area: 'Т-Банк · Управление знаниями',
      highlight: 'Моё решение стало эталоном хранения контекста в банке',
      summary: 'Две команды могут по-разному считать охват. Я разработал способ хранения витрин контекста, где у каждого направления есть свой набор проверенных определений и правил для ИИ-агентов.',
      result: 'Т-Банк выбрал моё решение как эталон для хранения витрин контекста. Владельцы данных могут проверять и обновлять правила, на которые опираются агенты.'
    },
    en: {
      title: 'Context platform', full: 'Domain knowledge for AI agents', area: 'T-Bank · Knowledge management',
      highlight: 'My design became the bank’s reference for context storage',
      summary: 'Two teams can calculate reach differently. I designed a way to store curated context for AI agents so each business area can maintain its own definitions and rules.',
      result: 'T-Bank adopted my design as its reference architecture for storing agent context. Data owners can review and update the rules agents use to answer questions.'
    }
  },
  {
    slug: 'dataknowledge', shape: 3, palette: 'apricot',
    ru: {
      title: 'DataKnowledge', full: 'От вопроса аналитика к SQL', area: 'Т-Банк · Go и RAG',
      highlight: 'Запустил общее приложение для нескольких бизнес-направлений',
      summary: 'Мы поддерживали несколько версий аналитического помощника. Я спроектировал общее ядро на Go, которое подбирает для каждого направления свои описания таблиц, термины и примеры SQL.',
      result: 'Довёл DataKnowledge до продакшена и передал его другой команде. Теперь общие исправления достаточно внести один раз. Для проверки качества я собрал примеры задач аналитиков и сравнивал ответы с эталонными расчётами.'
    },
    en: {
      title: 'DataKnowledge', full: 'From an analyst’s question to SQL', area: 'T-Bank · Go and RAG',
      highlight: 'Shipped one analytics assistant for multiple business areas',
      summary: 'We maintained several versions of an analytics assistant. I designed a shared core in Go that retrieves the relevant table descriptions, business terms and SQL examples for each team.',
      result: 'I brought DataKnowledge to production and handed it over to another team. A shared fix now needs to be made only once. To evaluate the agent, I compared answers to analysts’ questions against reference calculations.'
    }
  },
  {
    slug: 'media-planner', shape: 0, palette: 'pearl',
    ru: {
      title: 'Медиапланер', full: 'Прогноз охвата и бюджета', area: 'Т-Банк · Рекламная аналитика',
      highlight: 'Связал прогноз с точным составом выбранной аудитории',
      summary: 'Между выбором аудитории и расчётом бюджета данные могут обновиться. Тогда один и тот же запрос вернёт другой список клиентов. Я спроектировал передачу сохранённой выборки из чата в медиапланер.',
      result: 'Медиапланер считает охват и стоимость рекламы для той аудитории, которую выбрал менеджер. Вместе с аналитиком мы сверили расчёты с контрольным примером.'
    },
    en: {
      title: 'Media planner', full: 'Forecasting reach and cost', area: 'T-Bank · Advertising analytics',
      highlight: 'Tied each forecast to the exact audience a manager selected',
      summary: 'Data can change between audience selection and budget planning. Running the same query twice may return a different set of customers. I designed the handoff of a saved audience from chat to the media planner.',
      result: 'The planner forecasts reach and cost for the exact audience the manager selected. An analyst and I checked the calculations against a reference example.'
    }
  },
  {
    slug: 'catalog-analytics', shape: 1, palette: 'lilac',
    ru: {
      title: 'Аналитика товаров', full: 'От вопроса к выгрузке товаров', area: 'Т-Банк · Аналитика и SQL',
      highlight: 'Довёл до продакшена подборки товаров с выгрузкой в CSV',
      summary: 'Какие товары за квартал прошли порог по выручке и попали в нужный ценовой диапазон? Я разработал сервис, в котором аналитик задаёт условия обычным языком и проверяет подборку в чате.',
      result: 'Запустил сервис в продакшене. Аналитик видит первые строки в чате и может скачать подборку в CSV. При проверке я сверял состав, порядок товаров и формат файла даже для пустой выборки.'
    },
    en: {
      title: 'Catalog analytics', full: 'From a question to a product list', area: 'T-Bank · Analytics and SQL',
      highlight: 'Shipped product selection and CSV export for analysts',
      summary: 'Which products met a quarterly revenue threshold and fell within a given price range? I built a service that lets an analyst describe the criteria in plain language and review the selection in chat.',
      result: 'I shipped the service to production. Analysts can preview the results and download a CSV. I checked product IDs, sorting and file structure, including the case where no items matched.'
    }
  },
  {
    slug: 'smb-analytics', shape: 2, palette: 'tide',
    ru: {
      title: 'Аналитика для МСБ', full: 'Помощник для малого бизнеса', area: 'Т-Банк · Оценка LLM',
      highlight: 'Выявил, когда автоматическая оценка завышает качество ответов',
      summary: 'Я адаптировал аналитического помощника для вопросов об акциях, активациях и покупках. Чтобы проверить ответы, сравнил оценки модели-судьи с эталонными расчётами аналитиков.',
      result: 'Нашёл две причины завышенных оценок. Часть неудачных запросов выпадала из подсчёта, а некоторые одобренные моделью ответы расходились с эталоном. Пересчитал оценку на всей выборке.'
    },
    en: {
      title: 'Small business analytics', full: 'Evaluating an analytics assistant', area: 'T-Bank · LLM evaluation',
      highlight: 'Identified two ways automated scoring overstated answer quality',
      summary: 'I adapted an analytics assistant for questions about promotions, activations and purchases. I compared the judgments of an LLM evaluator with reference calculations from analysts.',
      result: 'I found two sources of inflated scores. Some failed requests were missing from the denominator, and some answers approved by the judge disagreed with the reference. I evaluated the full set of questions.'
    }
  },
  {
    slug: 'knowledge-search', shape: 0, palette: 'pearl',
    ru: {
      title: 'Поиск по базе знаний', full: 'Как найти определение метрики', area: 'Т-Банк · Поиск и RAG',
      highlight: 'Собрал прототип поиска по терминам и по смыслу',
      summary: 'Вопрос «Как мы считаем охват?» может вести к нескольким похожим страницам. Я объединил поиск по ключевым словам и по смыслу. Первый хорошо находит аббревиатуры, второй помогает, когда в статье та же мысль выражена другими словами.',
      result: 'Собрал прототип, который сводит результаты в один список и заново оценивает их соответствие вопросу. Вместе с BI проверял, находит ли агент нужную страницу.'
    },
    en: {
      title: 'Knowledge search', full: 'Finding a metric definition', area: 'T-Bank · Search and RAG',
      highlight: 'Built a prototype combining keyword and semantic search',
      summary: '“How do we calculate reach?” can lead to several nearly identical pages. I combined keyword and semantic search to find exact abbreviations as well as definitions phrased in different words.',
      result: 'I built a prototype that merges the results into one list and reranks them for the question. I worked with the BI team to check whether the agent found the intended page.'
    }
  },
  {
    slug: 'purchase-intent', shape: 3, palette: 'apricot',
    ru: {
      title: 'Прогноз покупок', full: 'Вероятность покупки в категории', area: 'Т-Банк · Машинное обучение',
      highlight: 'Модель оценивает вероятность покупки в ближайший месяц',
      summary: 'Я работал над моделью на CatBoost для подбора рекламной аудитории. Она оценивает, насколько вероятно, что клиент купит товар определённой категории в ближайший месяц.',
      result: 'Мы обучили базовую модель и откалибровали прогноз на данных за следующий период. Чтобы отдельно измерить влияние рекламы на покупки, я запросил контрольную группу.'
    },
    en: {
      title: 'Purchase intent', full: 'Predicting a category purchase', area: 'T-Bank · Machine learning',
      highlight: 'Estimated the likelihood of a purchase in the next month',
      summary: 'I worked on a CatBoost model for audience selection. It estimates the probability of a customer making a purchase in a given category over the next month.',
      result: 'We built a baseline model and calibrated the predictions on a later period. I requested a control group to measure how much advertising itself changed purchasing behavior.'
    }
  },
  {
    slug: 'vehicle-fraud', shape: 1, palette: 'lilac',
    ru: {
      title: 'Проверка фото авто', full: 'Одна ли машина на всех фото?', area: 'AIDAO 2024 · Computer Vision',
      highlight: '12-е место на AIDAO. Модель работает на одном ядре CPU',
      summary: 'Руководил командой на олимпиаде AIDAO. По четырём фотографиям автомобиля нужно было распознать ракурсы, найти повреждения и выявить подмену машины. Я объединил три задачи в одной модели на базе EfficientFormer.',
      result: 'Мы вышли в финал и заняли 12-е место. Для обработки фотографий модели хватало одного ядра CPU и 3 ГБ оперативной памяти.'
    },
    en: {
      title: 'Vehicle photo checks', full: 'Is it the same car in every photo?', area: 'AIDAO 2024 · Computer vision',
      highlight: '12th place at AIDAO with inference on a single CPU core',
      summary: 'I led a team at AIDAO. Given four photos of a car, we had to identify each angle, detect damage and flag photos of a different vehicle. I combined all three tasks in one EfficientFormer model.',
      result: 'We reached the final and placed 12th. The model ran on a single CPU core with 3 GB of RAM.'
    }
  },
  {
    slug: 'heart-rate', shape: 0, palette: 'pearl',
    ru: {
      title: 'Пульс по видео', full: 'Измерение пульса по видео', area: 'BestHack 2025 · Computer Vision',
      highlight: 'Абсолютная победа на BestHack 2025',
      summary: 'Вместе с напарником я разработал модель, которая оценивает пульс человека по видео лица. YOLOv8 находит лицо в кадре, а 3D CNN и LSTM отслеживают едва заметные изменения во времени.',
      result: 'Мы запустили обработку видео в реальном времени и с этим решением стали абсолютными победителями BestHack 2025 в МГТУ им. Баумана.'
    },
    en: {
      title: 'Pulse from video', full: 'Measuring heart rate from video', area: 'BestHack 2025 · Computer vision',
      highlight: 'Overall winners of BestHack 2025',
      summary: 'A teammate and I developed a model that estimates heart rate from facial video. YOLOv8 locates the face in each frame, and a 3D CNN and an LSTM track subtle changes over time.',
      result: 'Our system processed video in real time. We won the overall title at BestHack 2025 at Bauman Moscow State Technical University.'
    }
  },
  {
    slug: 'underwater', shape: 2, palette: 'tide',
    ru: {
      title: 'Подводное зрение', full: 'Восстановление подводной съёмки', area: 'ЛЭТИ · Computer Vision',
      highlight: 'Внедрение в систему мониторинга. PSNR вырос на 7,3 дБ',
      summary: 'В лаборатории ЛЭТИ я объединил цветокоррекцию, шумоподавление и повышение разрешения. Чтобы выбрать модель для подводных камер, сравнил шесть архитектур на 300 000 кадров.',
      result: 'Выбранную модель внедрили в систему подводного мониторинга. PSNR вырос на 7,3 дБ, SSIM увеличился на 18%, а цветовой сдвиг снизился на 30%.'
    },
    en: {
      title: 'Underwater vision', full: 'Restoring underwater footage', area: 'ETU LETI · Computer vision',
      highlight: 'Deployed in a monitoring system with a 7.3 dB gain in PSNR',
      summary: 'At the LETI lab, I combined color correction, denoising and super-resolution. I compared six architectures on 300,000 frames to select a model for underwater cameras.',
      result: 'The selected model was integrated into an underwater monitoring system. PSNR improved by 7.3 dB, SSIM improved by 18% and color shift fell by 30%.'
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
