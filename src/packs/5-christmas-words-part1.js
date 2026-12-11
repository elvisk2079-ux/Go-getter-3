// TITLE: Christmas Words — Часть 1
// EYEBROW: «Чемоданчик учителя английского» · Christmas Lesson · Зимняя лексика · Часть 1 из 2
// SUB: Первые 13 слов и выражений: at the weekend, bucket list, wet, dark, skating rink, prefer, cosy, activities, celebrate, decorate, What would you like…?, make you feel, wait for the holiday.
// BOARD: Твои слова — Часть 1
// HOME: christmas-words.html
const META = { ls: "gg3-christmas-part1" };
const P = [
  { id: "weekend2", phrase: "at the weekend", ru: "на выходных" },
  { id: "bucketlist", phrase: "bucket list", ru: "список желаний" },
  { id: "wet", phrase: "wet", ru: "мокрый" },
  { id: "dark", phrase: "dark", ru: "тёмный" },
  { id: "skatingrink", phrase: "skating rink", ru: "каток" },
  { id: "prefer", phrase: "prefer", ru: "предпочитать" },
  { id: "cosy", phrase: "cosy", ru: "уютный" },
  { id: "activities", phrase: "activities", ru: "занятия, мероприятия" },
  { id: "celebrate", phrase: "celebrate", ru: "праздновать" },
  { id: "decorate", phrase: "decorate", ru: "украшать" },
  { id: "whatwouldyoulike", phrase: "What would you like…?", ru: "Что бы ты хотел…?", say: "What would you like" },
  { id: "makeyoufeel", phrase: "make you feel", ru: "заставляет тебя чувствовать" },
  { id: "waitfortheholiday", phrase: "wait for the holiday", ru: "ждать не дождаться каникул" }
];
const RU_ALL = P.map(p => p.ru);
const mcqItem = (id, q, right) => ({
  id, q,
  o: [right, ...RU_ALL.filter(r => r !== right).sort(() => Math.random() - .5).slice(0, 3)]
});
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово или фразу, потом на перевод." },
  { type: "listen", title: "Послушай и переведи", short: "На слух", instr: "Нажми 🔊, послушай слово или фразу и выбери перевод." },
  { type: "mcq", title: "Что это значит?", short: "Значения", instr: "Выбери правильный перевод.",
    items: P.map(p => mcqItem(p.id, `Что значит «${p.phrase}»?`, p.ru)) },
  { type: "gaps", title: "Вставь слово", short: "Пропуски", instr: "Выбери нужное слово или фразу.",
    items: [
      { id: "weekend2", t: "We usually go skating {{*at the weekend|at the Monday|at the January#weekend2}}." },
      { id: "bucketlist", t: "I have a Christmas {{*bucket list|shopping list|homework list#bucketlist}} — things I want to do before New Year." },
      { id: "wet", t: "Don't go outside without a coat — it's {{*wet|dry|sunny#wet}} today." },
      { id: "dark", t: "In December it gets {{*dark|light|warm#dark}} very early." },
      { id: "skatingrink", t: "Let's go to the {{*skating rink|swimming pool|football pitch#skatingrink}} this weekend." },
      { id: "prefer", t: "I {{*prefer|prefers|preferring#prefer}} hot chocolate to tea in winter." },
      { id: "cosy", t: "Our house feels so {{*cosy|cold|noisy#cosy}} with the Christmas lights on." },
      { id: "activities", t: "What winter {{*activities|homework|lessons#activities}} do you enjoy?" },
      { id: "celebrate", t: "We always {{*celebrate|decorate|prefer#celebrate}} New Year with our family." },
      { id: "decorate", t: "Let's {{*decorate|celebrate|wait#decorate}} the tree together." },
      { id: "whatwouldyoulike", t: "«{{*What would you like|What do you do|Where do you live#whatwouldyoulike}} for Christmas?» — «A new bike!»" },
      { id: "makeyoufeel", t: "Christmas music always {{*makes you feel|makes you eat|makes you run#makeyoufeel}} happy." },
      { id: "waitfortheholiday", t: "I really can't {{*wait for the holiday|wait for the bus|wait for the rain#waitfortheholiday}}!" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "weekend2", q: "Мы катаемся на коньках по выходным.", s: "We go skating at the weekend." },
      { id: "wet", q: "На улице мокро.", s: "It is wet outside." },
      { id: "dark", q: "Зимой рано темнеет.", s: "It gets dark early in winter." },
      { id: "prefer", q: "Я предпочитаю зиму лету.", s: "I prefer winter to summer." },
      { id: "cosy", q: "Наш дом очень уютный.", s: "Our house is very cosy." },
      { id: "celebrate", q: "Мы празднуем Новый год дома.", s: "We celebrate New Year at home." },
      { id: "decorate", q: "Давай украсим ёлку.", s: "Let's decorate the Christmas tree." },
      { id: "waitfortheholiday", q: "Я жду не дождусь каникул.", s: "I can't wait for the holiday." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильное слово или фраза.",
    items: [
      { id: "bucketlist", ru: "У меня есть список желаний на зиму.", en: "I have a winter bucket list.", key: "bucket list" },
      { id: "skatingrink", ru: "Пойдём на каток в субботу.", en: "Let's go to the skating rink on Saturday.", key: "skating rink" },
      { id: "activities", ru: "Какие зимние занятия тебе нравятся?", en: "What winter activities do you like?", key: "activities" },
      { id: "whatwouldyoulike", ru: "Что бы ты хотел на Рождество?", en: "What would you like for Christmas?", key: "what would you like" },
      { id: "makeyoufeel", ru: "Рождественская музыка заставляет меня чувствовать себя счастливым.", en: "Christmas music makes me feel happy.", key: "makes me feel" },
      { id: "waitfortheholiday", ru: "Я жду не дождусь каникул.", en: "I can't wait for the holiday.", key: "wait for the holiday" },
      { id: "dark", ru: "Зимой рано темнеет.", en: "It gets dark early in winter.", key: "dark" },
      { id: "cosy", ru: "В этом кафе очень уютно.", en: "This café is very cosy.", key: "cosy" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Прочитай и скажи, верно это или нет.",
    items: [
      { id: "weekend2", t: "«At the weekend» means «in the middle of the week».", ok: false, fix: "«At the weekend» means Saturday and Sunday." },
      { id: "wet", t: "«Wet» is the opposite of «dry».", ok: true },
      { id: "dark", t: "In winter, it gets dark very late in the evening.", ok: false, fix: "In winter, it gets dark very early." },
      { id: "prefer", t: "«I prefer tea» means «I like tea more».", ok: true },
      { id: "cosy", t: "«Cosy» describes a place that feels warm and comfortable.", ok: true },
      { id: "celebrate", t: "«To celebrate» means to clean the house.", ok: false, fix: "«To celebrate» means to mark a special event with joy." },
      { id: "decorate", t: "«To decorate» means to make something look nice with lights, colours, etc.", ok: true },
      { id: "activities", t: "«Activities» are things you do for fun or as a hobby.", ok: true }
    ] },
  { type: "sort", title: "Слово или фраза?", short: "Группы", instr: "Разложи по группам: это одно слово или целая фраза/выражение?",
    buckets: ["🔤 одно слово", "💬 фраза / выражение"],
    items: [
      { id: "wet", t: "wet", b: 0 },
      { id: "dark", t: "dark", b: 0 },
      { id: "prefer", t: "prefer", b: 0 },
      { id: "cosy", t: "cosy", b: 0 },
      { id: "activities", t: "activities", b: 0 },
      { id: "celebrate", t: "celebrate", b: 0 },
      { id: "decorate", t: "decorate", b: 0 },
      { id: "weekend2", t: "at the weekend", b: 1 },
      { id: "bucketlist", t: "bucket list", b: 1 },
      { id: "skatingrink", t: "skating rink", b: 1 },
      { id: "whatwouldyoulike", t: "What would you like…?", b: 1 },
      { id: "makeyoufeel", t: "make you feel", b: 1 },
      { id: "waitfortheholiday", t: "wait for the holiday", b: 1 }
    ] }
];
