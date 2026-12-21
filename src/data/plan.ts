// Everything on the landing page that changes over time lives here, in every locale.
// Prices marked `estimate: true` are rough; the rest were checked against public listings in December 2026.
import { l, type L } from '../i18n/locales';

export const site = {
  name: 'ShikoFam Robotics',
  url: 'https://shikofam-robotics.dev',
  github: 'https://github.com/shikofam-robotics',
  updated: '2026-12-20',
  title: l(
    'ShikoFam Robotics: a family-built robot fleet for embodied AI',
    'ShikoFam Robotics: семейный флот роботов на основе воплощённого ИИ',
  ),
  description: l(
    'Toys and socks everywhere, so our family of five is building an open-source robot fleet to clean up. The full plan: what we buy, print and build, plus the fleet platform for deploying, monitoring and alerting on embodied AI.',
    'Игрушки и носки повсюду, поэтому наша семья из пяти человек строит открытый флот роботов-уборщиков. Полный план: что покупаем, печатаем и собираем, и платформа для развёртывания, мониторинга и оповещений воплощённого ИИ.',
  ),
};

export type Item = { name: L; why: L; cost: L; estimate?: boolean };

const each = (en: string) => l(`${en} each`, `${en} за шт.`);
const checkVendors = l('Check vendors', 'Уточнить у продавцов');

export const phases: { id: string; label: L; title: L; when: L; items: Item[]; extras?: L[] }[] = [
  {
    id: 'phase-1',
    label: l('Phase 1', 'Этап 1'),
    title: l('A working robot within weeks', 'Рабочий робот за несколько недель'),
    when: l('Order now', 'Заказать сейчас'),
    items: [
      { name: l('SO-101 arm pair (leader + follower)', 'Пара рук SO-101 (ведущая + ведомая)'), why: l('Follower goes on the robot; the leader drives every robot', 'Ведомая ставится на робота, ведущей управляем всеми роботами'), cost: l('~$295 (Seeed)', '~$295 (Seeed)') },
      { name: l('LeKiwi base kit, printed parts included', 'Набор базы LeKiwi с напечатанными деталями'), why: l('Quick start; the printer stays free', 'Быстрый старт, принтер остаётся свободным'), cost: checkVendors },
      { name: l('Raspberry Pi 5 (8 GB), storage, power', 'Raspberry Pi 5 (8 ГБ), накопитель, питание'), why: l('The robot’s computer', 'Компьютер робота'), cost: l('$100–150', '$100–150'), estimate: true },
      { name: l('2× USB cameras', '2 USB-камеры'), why: l('Front and wrist; same drivers on Pi and Jetson', 'Спереди и на запястье; одни драйверы для Pi и Jetson'), cost: l('$30–60', '$30–60'), estimate: true },
      { name: l('Battery pack', 'Аккумулятор'), why: l('As listed in the LeKiwi bill of materials', 'По спецификации LeKiwi'), cost: l('Per BOM', 'По спецификации') },
      { name: l('Dedicated Wi-Fi router', 'Отдельный Wi-Fi-роутер'), why: l('Robot-only network for the slow-network demo', 'Сеть только для роботов, для демо с плохой связью'), cost: l('$50–100', '$50–100'), estimate: true },
      { name: l('Tools and safety', 'Инструменты и безопасность'), why: l('Calipers, hex drivers, multimeter, insert-tip soldering iron, M3 inserts, screws, lithium charging bag', 'Штангенциркуль, шестигранники, мультиметр, паяльник с насадкой для вставок, резьбовые вставки M3, винты, огнестойкий пакет для зарядки'), cost: l('One-off', 'Разово') },
    ],
  },
  {
    id: 'phase-2',
    label: l('Phase 2', 'Этап 2'),
    title: l('The Jetson robot and the first branded shells', 'Робот на Jetson и первые фирменные корпуса'),
    when: l('Once robot A works', 'Когда робот A заработает'),
    items: [
      { name: l('Jetson Orin Nano Super Developer Kit', 'Jetson Orin Nano Super Developer Kit'), why: l('Runs the AI model on the robot', 'Запускает модель ИИ прямо на роботе'), cost: l('$249 list', '$249 (рек. цена)') },
      { name: l('NVMe SSD (256–512 GB)', 'NVMe SSD (256–512 ГБ)'), why: l('Faster and more reliable than microSD', 'Быстрее и надёжнее microSD'), cost: l('$30–60', '$30–60'), estimate: true },
      { name: l('LeKiwi electronics set, no printed parts', 'Электроника LeKiwi без печатных деталей'), why: l('We print this base ourselves', 'Эту базу печатаем сами'), cost: checkVendors },
      { name: l('SO-101 servo kit (follower arm)', 'Набор сервоприводов SO-101 (ведомая рука)'), why: l('The Jetson robot’s arm; we print the parts', 'Рука для робота на Jetson; детали печатаем сами'), cost: l('~$189 (Seeed)', '~$189 (Seeed)') },
      { name: l('DC-DC converter', 'DC-DC-преобразователь'), why: l('Matches the Jetson’s input voltage', 'Под входное напряжение Jetson'), cost: l('$15–30', '$15–30'), estimate: true },
      { name: l('IMU per robot (BNO085 or similar)', 'IMU на каждого робота (BNO085 или аналог)'), why: l('Better position tracking without a ceiling camera', 'Точнее определяет положение без потолочной камеры'), cost: each('$15–30'), estimate: true },
      { name: l('Physical e-stop per robot', 'Кнопка аварийной остановки на каждого робота'), why: l('Cuts motor power directly', 'Напрямую отключает питание моторов'), cost: each('$10–20'), estimate: true },
      { name: l('Face: round LCD or LED ring', 'Лицо: круглый LCD или LED-кольцо'), why: l('Signature face and status display', 'Фирменное лицо и индикатор состояния'), cost: each('$10–20'), estimate: true },
      { name: l('Optional: Pi AI HAT+ (13 TOPS)', 'По желанию: Pi AI HAT+ (13 TOPS)'), why: l('Third demo setup: a small model on the Pi', 'Третий вариант демо: маленькая модель на Pi'), cost: l('$70', '$70') },
    ],
    extras: [
      l('Base-colour PLA × 2–3 spools', 'PLA основного цвета: 2–3 катушки'),
      l('Accent PLA × 1 per colour', 'Акцентный PLA: по 1 катушке на цвет'),
      l('PETG × 1–2 for loaded or hot parts', 'PETG: 1–2 катушки для нагруженных и горячих деталей'),
      l('TPU × 1 for grip pads', 'TPU: 1 катушка для накладок захвата'),
      l('Draft PLA for test fits', 'Дешёвый PLA для пробных печатей'),
      l('Filament dryer or sealed boxes', 'Сушилка для пластика или герметичные боксы'),
      l('Small magnets for clip-on shells', 'Небольшие магниты для съёмных корпусов'),
    ],
  },
  {
    id: 'phase-3',
    label: l('Phase 3', 'Этап 3'),
    title: l('Grow to a fleet of three or four', 'Растём до флота из трёх-четырёх роботов'),
    when: l('After the benchmark', 'После замеров'),
    items: [
      { name: l('One electronics set per new robot', 'Комплект электроники на каждого нового робота'), why: l('Motors, board, computer, cameras, IMU, battery, e-stop, face', 'Моторы, плата, компьютер, камеры, IMU, аккумулятор, аварийная кнопка, лицо'), cost: each('$300–500'), estimate: true },
      { name: l('AprilTags on robots, walls and the dock', 'Метки AprilTag на роботах, стенах и доке'), why: l('Robots recognize each other and find their own position', 'Роботы узнают друг друга и определяют своё положение'), cost: l('Paper', 'Бумага') },
      { name: l('Charging contacts (pogo pins or magnetic)', 'Зарядные контакты (pogo-пины или магнитные)'), why: l('Robots park and charge themselves', 'Роботы сами паркуются и заряжаются'), cost: l('$10–20', '$10–20'), estimate: true },
    ],
  },
];

export const budget = [
  { amount: '$700–1,000', label: l('Phase 1', 'Этап 1'), detail: l('Robot A, the arm pair, the robot router and tools', 'Робот A, пара рук, роутер для роботов и инструменты') },
  { amount: '$600–900', label: l('Phase 2', 'Этап 2'), detail: l('Jetson setup, robot B electronics, IMUs, filament, face parts', 'Jetson, электроника робота B, IMU, пластик, детали лица') },
  { amount: '$300–500', label: l('Phase 3', 'Этап 3'), detail: l('Per extra robot', 'За каждого следующего робота') },
];

export const printOrder: L[] = [
  l('Test prints: tolerances and one SO-101 part', 'Пробные печати: допуски и одна деталь SO-101'),
  l('Jetson LeKiwi base and SO-101 arm (PETG where needed)', 'База LeKiwi под Jetson и рука SO-101 (где нужно, из PETG)'),
  l('Jetson and electronics mounts: our own design', 'Крепления Jetson и электроники: наша собственная разработка'),
  l('Shell prototypes in draft PLA, checked for weight and reach', 'Прототипы корпусов из дешёвого PLA, проверка веса и хода руки'),
  l('Final branded shells in brand colours', 'Финальные фирменные корпуса в цветах бренда'),
  l('E-stop housings, face covers, toy bin, dock, camera mounts', 'Корпуса аварийных кнопок, крышки лиц, ящик для игрушек, док, крепления камер'),
];

export const makerSpace: { need: L; tool: L; when: L }[] = [
  { need: l('Clear face covers', 'Прозрачные крышки лиц'), tool: l('Laser cutter, acrylic', 'Лазерный резак, акрил'), when: l('Most likely real use', 'Самое вероятное применение') },
  { need: l('Stiff base plate', 'Жёсткая опорная пластина'), tool: l('Laser cutter, plywood or acrylic', 'Лазерный резак, фанера или акрил'), when: l('Only if the printed base flexes', 'Только если печатная база гнётся') },
  { need: l('Counterweight', 'Противовес'), tool: l('Steel plate, or bolts and washers', 'Стальная пластина или болты с шайбами'), when: l('Only if the tipping maths says so', 'Только если расчёт на опрокидывание этого требует') },
  { need: l('Metal brackets', 'Металлические кронштейны'), tool: l('CNC or manual mill', 'ЧПУ или ручной фрезер'), when: l('Only if a PETG part keeps breaking', 'Только если деталь из PETG продолжает ломаться') },
];

export const roadmap: { title: L; demo: L }[] = [
  { title: l('One robot, connected', 'Один робот на связи'), demo: l('Drive it from the laptop with live stats', 'управление с ноутбука с живой статистикой') },
  { title: l('Mapping the room', 'Карта комнаты'), demo: l('A robot maps the room and spots every toy and sock', 'робот строит карту комнаты и находит каждую игрушку и носок') },
  { title: l('One robot does the task', 'Один робот делает работу'), demo: l('A toy found, picked up and put in the bin', 'игрушка найдена, поднята и убрана в ящик') },
  { title: l('The fleet', 'Флот'), demo: l('Three robots split a room by talking to each other, no central camera', 'три робота делят комнату, договариваясь друг с другом, без центральной камеры') },
  { title: l('The platform layer', 'Уровень платформы'), demo: l('A bad policy deployed and rolled back automatically', 'неудачная модель развёрнута и автоматически откачена') },
  { title: l('Robot learning', 'Обучение роботов'), demo: l('The kids’ demonstrations teach the fleet a new kind of toy', 'дети показывают, и флот учится собирать новый вид игрушек') },
];
