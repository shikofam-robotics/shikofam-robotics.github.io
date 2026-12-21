// Page copy for every locale. Plan data (shopping list, prices, roadmap) lives in src/data/plan.ts.
import { l } from './locales';

export const ui = {
  nav: {
    why: l('Why', 'Зачем'),
    how: l('How it works', 'Как устроено'),
    demo: l('The demo', 'Демо'),
    robots: l('Robots', 'Роботы'),
    team: l('Team', 'Команда'),
    shopping: l('Shopping list', 'Покупки'),
    roadmap: l('Roadmap', 'План'),
    language: l('Language', 'Язык'),
  },
  hero: {
    eyebrow: l('Family robotics lab · Project plan v1 · December 2026', 'Семейная робототехническая лаборатория · План проекта v1 · декабрь 2026'),
    h1a: l('Toys and socks everywhere. So we’re building ', 'Игрушки и носки повсюду. Поэтому мы строим '),
    h1em: l('a robot fleet', 'флот роботов'),
    h1b: l(' to clean up.', ' для уборки.'),
    lead: l(
      'Our family of five is designing, 3D-printing and programming small robots that pick up toys and socks together, plus the open-source platform that deploys, monitors and alerts on their AI. Our youngest makes the mess; the rest of us build the robots. This page is the whole plan, including exactly what we’re buying.',
      'Наша семья из пяти человек проектирует, печатает на 3D-принтере и программирует маленьких роботов, которые вместе собирают игрушки и носки, а также открытую платформу, которая развёртывает их ИИ, следит за ним и поднимает тревогу при сбоях. Младший устраивает беспорядок, остальные строят роботов. На этой странице весь план, включая точный список покупок.',
    ),
    ctaShop: l('See the shopping list', 'Список покупок'),
    ctaPdf: l('Download the plan (PDF)', 'Скачать план (PDF)'),
    ctaGithub: l('Follow on GitHub', 'Следить на GitHub'),
  },
  why: {
    eyebrow: l('Why', 'Зачем'),
    h2: l('Robot fleet management is AI platform work in the physical world', 'Управление флотом роботов — это работа ИИ-платформы в физическом мире'),
    lead: l(
      'Deploying, monitoring and alerting on AI agents carries straight over to robots. The robots only need to be good enough to produce real data, real failures and real deployments. The fleet platform is what has to be excellent.',
      'Развёртывание, мониторинг и оповещения для ИИ-агентов напрямую переносятся на роботов. Роботам достаточно быть настолько хорошими, чтобы давать настоящие данные, настоящие сбои и настоящие выкатки. А вот платформа флота должна быть отличной.',
    ),
    th: [l('Platform job', 'Задача платформы'), l('For AI agents', 'Для ИИ-агентов'), l('For robots', 'Для роботов'), l('What’s new', 'Что нового')],
    rows: [
      [l('Deploy', 'Развёртывание'), l('Release agent versions', 'Выпуск версий агентов'), l('Over-the-air policy updates, canary on one robot, automatic rollback', 'Обновления моделей по воздуху, канареечный выпуск на одном роботе, автоматический откат'), l('Robots go offline mid-rollout', 'Роботы уходят офлайн посреди выкатки')],
      [l('Monitor', 'Мониторинг'), l('Traces and metrics', 'Трейсы и метрики'), l('Task success, control-loop timing, battery, motor temperature', 'Успешность задач, тайминги контура управления, батарея, температура моторов'), l('High-rate sensor data', 'Высокочастотные данные сенсоров')],
      [l('Alert', 'Оповещения'), l('Error rates', 'Частота ошибок'), l('Stuck, tipped over, offline, success rate dropping', 'Застрял, перевернулся, офлайн, падает успешность'), l('Real-world causes', 'Причины из реального мира')],
      [l('Guardrails', 'Ограничители'), l('Policy filters', 'Фильтры политик'), l('Emergency stop, no-go zones, speed limits', 'Аварийная остановка, запретные зоны, ограничение скорости'), l('Kids nearby: never optional', 'Рядом дети: без исключений')],
    ],
  },
  how: {
    eyebrow: l('How it works', 'Как это устроено'),
    h2: l('No central camera: robots see for themselves and talk to each other', 'Без центральной камеры: роботы смотрят сами и договариваются друг с другом'),
    robots: [
      { t: l('Robot A · Raspberry Pi 5', 'Робот A · Raspberry Pi 5'), d: l('Own cameras, own map, own safety loop. AI model on a laptop.', 'Свои камеры, своя карта, свой контур безопасности. Модель ИИ на ноутбуке.') },
      { t: l('Robot B · NVIDIA Jetson', 'Робот B · NVIDIA Jetson'), d: l('Own cameras, own map, own safety loop. AI model onboard.', 'Свои камеры, своя карта, свой контур безопасности. Модель ИИ на борту.') },
      { t: l('Robots C, D…', 'Роботы C, D…'), d: l('Each new robot simply joins the conversation.', 'Каждый новый робот просто присоединяется к общему разговору.') },
    ],
    mesh: l('Robots talk peer-to-peer over Zenoh: map updates, task claims, right of way', 'Роботы общаются напрямую через Zenoh: обновления карты, заявки на задачи, право проезда'),
    platform: {
      t: l('Fleet platform (Rust)', 'Платформа флота (Rust)'),
      items: [
        l('Deploys: canary and rollback', 'Выкатки: канарейка и откат'),
        l('Telemetry: Prometheus + Grafana', 'Телеметрия: Prometheus + Grafana'),
        l('Alerting: stuck, offline, success drop', 'Оповещения: застрял, офлайн, падает успешность'),
        l('Recorded runs (MCAP), replayed in Foxglove', 'Записи прогонов (MCAP) с повтором в Foxglove'),
      ],
      note: l('Not in the control loop: if it goes down, robots keep cleaning.', 'Не участвует в управлении: если она упадёт, роботы продолжат уборку.'),
    },
    app: { t: l('Operator console', 'Консоль оператора'), d: l('Web app in TypeScript: every robot’s map live, emergency stop, deploys and canary status. Custom Foxglove panels show task claims and auctions.', 'Веб-приложение на TypeScript: карты всех роботов вживую, аварийная остановка, выкатки и статус канарейки. Собственные панели Foxglove показывают заявки и аукционы задач.') },
    choice: {
      k: l('Design choice', 'Проектное решение'),
      t: l('Why no ceiling camera?', 'Почему без потолочной камеры?'),
      d: l(
        'Mom cleans a room without a camera on the ceiling: she looks around and coordinates with the rest of us by talking. Our robots should do the same. It’s harder, it works in any room, and nothing breaks if one box goes down.',
        'Мама убирает комнату без камеры на потолке: она осматривается и договаривается с остальными словами. Наши роботы должны уметь так же. Это сложнее, зато работает в любой комнате, и ничего не ломается, если одна коробка выйдет из строя.',
      ),
    },
    open: {
      k: l('Open problem', 'Открытая задача'),
      t: l('How do robots sync with each other?', 'Как роботам синхронизироваться друг с другом?'),
      items: [
        l('Shared map: each robot maps what it sees, and the maps merge into one picture of toys and obstacles.', 'Общая карта: каждый робот картирует то, что видит, и карты сливаются в одну картину игрушек и препятствий.'),
        l('Claims with leases: “I’ve got the blue car.” A claim expires if the robot stops making progress, so nothing gets stuck.', 'Заявки с арендой: «Синюю машинку беру я». Заявка истекает, если робот перестал продвигаться, поэтому ничего не зависает.'),
        l('Auctions for tasks: robots bid by distance and battery; the best bid wins, no boss needed.', 'Аукцион задач: роботы делают ставки по расстоянию и заряду; побеждает лучшая ставка, начальник не нужен.'),
        l('Right of way: simple local rules so two robots never fight over a doorway.', 'Право проезда: простые локальные правила, чтобы два робота не спорили за дверной проём.'),
      ],
      note: l('We’ll try CRDTs and consensus-based auctions, measure them, and publish what works.', 'Попробуем CRDT и аукционы на основе консенсуса, измерим и опубликуем, что сработало.'),
    },
    stack: l('Technology stack', 'Технологии'),
  },
  demo: {
    eyebrow: l('The hero demo', 'Главное демо'),
    h2: l('Edge AI vs. remote inference: slow the network and see what keeps working', 'ИИ на борту против удалённого: ухудшаем сеть и смотрим, что продолжает работать'),
    lead: l('Two identical robots. The only difference is where the AI model runs. Then we make the Wi-Fi worse, step by step.', 'Два одинаковых робота. Разница только в том, где работает модель ИИ. Потом шаг за шагом ухудшаем Wi-Fi.'),
    chartTitle: l('Expected pick success rate against added network delay', 'Ожидаемая доля успешных захватов в зависимости от задержки сети'),
    chartDesc: l(
      'Illustration, not measured data. The Jetson robot with the model onboard stays near 100 percent from 0 milliseconds to offline. The Pi robot with the model on a laptop falls steeply between 50 and 200 milliseconds and reaches 0 percent at 500 milliseconds and offline.',
      'Иллюстрация, а не измерения. Робот на Jetson с моделью на борту держится около 100 процентов от 0 миллисекунд до полного отключения. Робот на Pi с моделью на ноутбуке резко падает между 50 и 200 миллисекундами и доходит до 0 процентов на 500 миллисекундах и без связи.',
    ),
    ms: l('ms', 'мс'),
    offline: l('offline', 'офлайн'),
    axis: l('Added network delay', 'Добавленная задержка сети'),
    jetson: l('Jetson: model on the robot', 'Jetson: модель на роботе'),
    pi: l('Pi: model on a laptop', 'Pi: модель на ноутбуке'),
    caption: l('Illustration of the expected shape, not measured data. We’ll publish the real numbers.', 'Иллюстрация ожидаемой формы, а не измерения. Настоящие цифры опубликуем.'),
    howTitle: l('How we run it', 'Как проводим'),
    steps: [
      l('Same robot twice: only where the model runs differs.', 'Один и тот же робот дважды: отличается только место работы модели.'),
      l('Degrade Wi-Fi in steps with Linux tc netem: delay, jitter, packet loss, bandwidth.', 'Ухудшаем Wi-Fi шагами через Linux tc netem: задержка, джиттер, потери пакетов, полоса.'),
      l('20 pick attempts per step, for both robots.', '20 попыток захвата на каждом шаге для обоих роботов.'),
      l('Plot the success rate per step, live on the dashboard.', 'Строим график успешности по шагам прямо на дашборде.'),
      l('The Pi robot must stop safely: a 200 ms command watchdog.', 'Робот на Pi обязан безопасно остановиться: сторожевой таймер команд на 200 мс.'),
    ],
    th: [l('Setup', 'Вариант'), l('With a bad network', 'При плохой сети'), l('Capability', 'Возможности'), l('Robot cost', 'Стоимость робота')],
    rows: [
      [l('Pi + laptop inference', 'Pi + модель на ноутбуке'), l('Stops safely', 'Безопасно останавливается'), l('Large models', 'Большие модели'), l('Lowest', 'Самая низкая')],
      [l('Pi + small local model', 'Pi + маленькая локальная модель'), l('Keeps working', 'Продолжает работать'), l('Reduced accuracy', 'Ниже точность'), l('Low', 'Низкая')],
      [l('Jetson + full local model', 'Jetson + полная локальная модель'), l('Keeps working', 'Продолжает работать'), l('Full accuracy', 'Полная точность'), l('Higher', 'Выше')],
    ],
    note: l(
      'The honest answer is hybrid: safety and fast control on the robot, heavy planning on the server, and a fallback mode when the network degrades. Coordination is peer-to-peer too, so losing the fleet platform doesn’t stop the cleaning.',
      'Честный ответ — гибрид: безопасность и быстрое управление на роботе, тяжёлое планирование на сервере и резервный режим при деградации сети. Координация тоже идёт напрямую между роботами, поэтому потеря платформы флота уборку не останавливает.',
    ),
  },
  robots: {
    eyebrow: l('The robots', 'Роботы'),
    h2: l('One open-source robot design, two different brains', 'Одна открытая конструкция робота, два разных «мозга»'),
    lead: l(
      'Both robots are a LeKiwi mobile base with an SO-101 arm from the Hugging Face LeRobot family: 3D-printable and built for robot learning.',
      'Оба робота — мобильная база LeKiwi с рукой SO-101 из семейства LeRobot от Hugging Face: печатаются на 3D-принтере и созданы для обучения роботов.',
    ),
    a: {
      k: l('Robot A · bought', 'Робот A · покупаем'),
      t: l('LeKiwi + SO-101 on a Raspberry Pi 5', 'LeKiwi + SO-101 на Raspberry Pi 5'),
      d: l('A kit with printed parts included. Stock LeRobot setup: the Pi runs the robot and streams to a laptop, which runs the policy.', 'Набор с уже напечатанными деталями. Стандартная схема LeRobot: Pi управляет роботом и передаёт данные на ноутбук, где работает модель.'),
    },
    b: {
      k: l('Robot B · built by us', 'Робот B · собираем сами'),
      t: l('LeKiwi + SO-101 on a Jetson Orin Nano Super', 'LeKiwi + SO-101 на Jetson Orin Nano Super'),
      d: l('Printed and ported by us. We found no documented LeKiwi-to-Jetson port, so publishing ours is a real contribution.', 'Печатаем и портируем сами. Готового описанного порта LeKiwi на Jetson мы не нашли, так что наш станет реальным вкладом.'),
    },
  },
  team: {
    eyebrow: l('The team', 'Команда'),
    h2: l('A family of five, a startup-style org chart', 'Семья из пяти человек, оргструктура как у стартапа'),
    lead: l('Everyone owns something real. One of us owns the problem.', 'Каждый отвечает за что-то настоящее. А один из нас отвечает за саму проблему.'),
    members: [
      { k: l('Mom', 'Мама'), t: l('Chief Data Science Officer', 'Директор по data science'), d: l('Models and training pipelines: the toy and sock detector, grasp policies, datasets and evaluation.', 'Модели и пайплайны обучения: детектор игрушек и носков, политики захвата, датасеты и оценка.') },
      { k: l('Dad', 'Папа'), t: l('Chief Technology Officer', 'Технический директор'), d: l('Makes it all work together: fleet platform, robot software, deploys, telemetry and integration.', 'Отвечает за то, чтобы всё работало вместе: платформа флота, софт роботов, выкатки, телеметрия и интеграция.') },
      { k: l('Older brother', 'Старший брат'), t: l('Chief Prototyping Officer', 'Директор по прототипированию'), d: l('3D-prints and builds the first prototypes. Mom and Dad help turn them into working robots.', 'Печатает и собирает первые прототипы. Мама и папа помогают превратить их в работающих роботов.') },
      { k: l('Sister', 'Сестра'), t: l('Chief Design Officer', 'Директор по дизайну'), d: l('Anything visual and creative: robot shells, faces, names, colours, the brand and the app’s look.', 'Всё визуальное и творческое: корпуса, лица, имена и цвета роботов, бренд и внешний вид приложения.') },
      { k: l('Toddler brother', 'Брат-малыш'), t: l('Chief Mess Officer', 'Директор по беспорядку'), d: l('Leaves toys and socks everywhere, being cute is in the job description. Our most realistic source of test data.', 'Разбрасывает игрушки и носки, а быть милым входит в его обязанности. Наш самый реалистичный источник тестовых данных.'), highlight: true },
    ],
    flowTitle: l('How work flows', 'Как идёт работа'),
    flow: [
      l('Sister designs the look', 'Сестра придумывает внешний вид'),
      l('Older brother prints the prototype', 'Старший брат печатает прототип'),
      l('Mom and Dad make it real', 'Мама и папа доводят до ума'),
      l('Toddler brother tests it with fresh mess', 'Брат-малыш проверяет свежим беспорядком'),
    ],
  },
  shop: {
    eyebrow: l('Shopping list', 'Список покупок'),
    h2: l('What we buy, print and make, phase by phase', 'Что покупаем, печатаем и делаем — по этапам'),
    leadA: l('Prices marked', 'Цены со знаком'),
    leadB: l(
      'are estimates. The others were checked against public listings in December 2026. Check current prices before ordering.',
      '— примерные. Остальные сверены с открытыми предложениями в декабре 2026. Перед заказом проверьте актуальные цены.',
    ),
    th: [l('Item', 'Позиция'), l('Why', 'Зачем'), l('Approx. cost', 'Примерная цена')],
    estimate: l('Estimate', 'Оценка'),
    filament: l('Filament and supplies', 'Пластик и расходники'),
    printOrder: l('What we print, in order', 'Что печатаем, по порядку'),
    maker: {
      pill: l('Maker space', 'Мейкерспейс'),
      title: l('Laser cutter yes, CNC probably not', 'Лазерный резак — да, ЧПУ — скорее нет'),
      th: [l('Need', 'Задача'), l('Best tool', 'Лучший инструмент'), l('When', 'Когда')],
      note: l('LeKiwi and SO-101 are designed to be fully 3D-printed. Metal is a fix for a problem, not part of the plan.', 'LeKiwi и SO-101 полностью печатаются на 3D-принтере. Металл — это исправление проблемы, а не часть плана.'),
    },
  },
  budget: {
    eyebrow: l('Budget', 'Бюджет'),
    h2: l('$1,300–1,900 for the first two robots', '$1,300–1,900 на первых двух роботов'),
    note: l('Estimates from public listings in December 2026; prices move.', 'Оценки по открытым предложениям на декабрь 2026; цены меняются.'),
  },
  roadmap: {
    eyebrow: l('Roadmap', 'План работ'),
    h2: l('Six phases, each ending in a demo', 'Шесть этапов, каждый заканчивается демо'),
    lead: l(
      'Soft toys and socks first. Then the kids teach the fleet LEGO and building blocks with no code changes: just new demonstrations and a canary rollout.',
      'Сначала мягкие игрушки и носки. Потом дети научат флот собирать LEGO и кубики без изменений в коде: только новые демонстрации и канареечная выкатка.',
    ),
    phase: l('Phase', 'Этап'),
    demo: l('Demo', 'Демо'),
  },
  safety: {
    eyebrow: l('Safety', 'Безопасность'),
    h2: l('Rules we don’t bend', 'Правила без исключений'),
    rules: [
      { t: l('Physical e-stop', 'Физическая аварийная кнопка'), d: l('On every robot, red and unbranded; it cuts motor power directly.', 'На каждом роботе, красная и без брендинга; напрямую отключает питание моторов.') },
      { t: l('Limits on the robot', 'Ограничения на самом роботе'), d: l('Speed limits are enforced by the robot itself, not the center.', 'Скорость ограничивает сам робот, а не центр.') },
      { t: l('Stale commands stop it', 'Устаревшие команды — стоп'), d: l('No fresh command within 200 ms: the robot stops and holds still.', 'Нет свежей команды 200 мс — робот останавливается и замирает.') },
      { t: l('Battery discipline', 'Дисциплина с аккумуляторами'), d: l('Proper chargers, a fireproof bag, an adult present while charging.', 'Правильные зарядки, огнестойкий пакет, взрослый рядом во время зарядки.') },
      { t: l('Gentle hardware', 'Безопасное железо'), d: l('Low-torque servos and covered pinch points. Our Chief Mess Officer only meets robots with an adult right there.', 'Слабые сервоприводы и закрытые места защемления. Наш директор по беспорядку встречается с роботами только рядом со взрослым.') },
      { t: l('Adults do the risky parts', 'Опасное делают взрослые'), d: l('Wiring, servo setup, calibration and battery handling.', 'Проводка, настройка сервоприводов, калибровка и работа с аккумуляторами.') },
    ],
  },
  follow: {
    eyebrow: l('Follow along', 'Следите за нами'),
    h2: l('We build in public', 'Мы строим открыто'),
    lead: l(
      'Code, CAD files, benchmark data and devlog updates land on GitHub as each phase ships. Next up: the first robot driving.',
      'Код, CAD-файлы, данные замеров и дневник разработки появляются на GitHub по мере завершения этапов. Следующий шаг — первый поехавший робот.',
    ),
    cta: l('ShikoFam Robotics on GitHub', 'ShikoFam Robotics на GitHub'),
  },
  footer: {
    content: l('Content', 'Контент'),
    code: l('Code', 'Код'),
    credit: l(
      'Reusing text or diagrams? Credit “ShikoFam Robotics — shikofam-robotics.dev” with a link. The name, logos, robot designs and photos of people are not covered by these licences.',
      'Используете тексты или схемы? Укажите «ShikoFam Robotics — shikofam-robotics.dev» со ссылкой. Название, логотипы, дизайн роботов и фотографии людей под эти лицензии не подпадают.',
    ),
  },
};
