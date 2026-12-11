// TITLE: Christmas Words — Все вместе
// EYEBROW: «Чемоданчик учителя английского» · Christmas Lesson · Зимняя лексика · Повторение, 26 слов
// SUB: Все 26 слов и выражений из Части 1 и Части 2 — для повторения и проверки перед следующим уроком.
// BOARD: Твои слова — Всё вместе
// HOME: christmas-words.html
const META = { ls: "gg3-christmas-all" };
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
  { id: "waitfortheholiday", phrase: "wait for the holiday", ru: "ждать не дождаться каникул" },
  { id: "both", phrase: "both", ru: "оба" },
  { id: "festivelights", phrase: "festive lights", ru: "праздничные огоньки" },
  { id: "used", phrase: "used", ru: "использовать(ся)" },
  { id: "during", phrase: "during", ru: "во время" },
  { id: "christmasmarket", phrase: "Christmas market", ru: "рождественская ярмарка" },
  { id: "gingerbread", phrase: "gingerbread", ru: "имбирный пряник" },
  { id: "outdoor", phrase: "outdoor", ru: "на улице, вне помещения" },
  { id: "indoor", phrase: "indoor", ru: "в помещении" },
  { id: "gift", phrase: "gift", ru: "подарок" },
  { id: "ginger", phrase: "ginger", ru: "имбирь" },
  { id: "spicy", phrase: "spicy", ru: "пряный, острый" },
  { id: "wreath", phrase: "wreath", ru: "венок" },
  { id: "madeof", phrase: "made of", ru: "сделан(о) из" }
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
      { id: "waitfortheholiday", t: "I really can't {{*wait for the holiday|wait for the bus|wait for the rain#waitfortheholiday}}!" },
      { id: "both", t: "{{*Both|Either|Neither#both}} of my sisters love Christmas markets." },
      { id: "festivelights", t: "The streets are full of {{*festive lights|festive food|festive music#festivelights}} in December." },
      { id: "used", t: "This mould is {{*used|use|using#used}} to make gingerbread shapes." },
      { id: "during", t: "We visited the Christmas market {{*during|for|at#during}} the school holidays." },
      { id: "christmasmarket", t: "There's a {{*Christmas market|summer market|book market#christmasmarket}} in the town square." },
      { id: "gingerbread", t: "We baked some {{*gingerbread|pancake|pizza#gingerbread}} men yesterday." },
      { id: "outdoor", t: "The skating rink is {{*outdoor|indoor|underground#outdoor}}, so wear warm clothes." },
      { id: "indoor", t: "The gingerbread workshop is {{*indoor|outdoor|underwater#indoor}}, so it's warm there." },
      { id: "gift", t: "I wrapped a {{*gift|letter|ticket#gift}} for my grandmother." },
      { id: "ginger", t: "Gingerbread is made with {{*ginger|salt|basil#ginger}} and honey." },
      { id: "spicy", t: "This gingerbread tastes a bit {{*spicy|sweet|sour#spicy}} because of the ginger." },
      { id: "wreath", t: "They hung a {{*wreath|lamp|flag#wreath}} on the front door." },
      { id: "madeof", t: "This wreath is {{*made of|made for|made by#madeof}} pine branches and ribbon." }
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
      { id: "waitfortheholiday", q: "Я жду не дождусь каникул.", s: "I can't wait for the holiday." },
      { id: "festivelights", q: "Город украшен праздничными огнями.", s: "The town is covered in festive lights." },
      { id: "during", q: "Мы ездили туда во время каникул.", s: "We went there during the holidays." },
      { id: "christmasmarket", q: "На площади есть рождественская ярмарка.", s: "There is a Christmas market in the square." },
      { id: "gingerbread", q: "Мы испекли пряничных человечков.", s: "We baked gingerbread men." },
      { id: "outdoor", q: "Каток находится на улице.", s: "The skating rink is outdoor." },
      { id: "gift", q: "Я купил подарок для мамы.", s: "I bought a gift for my mum." },
      { id: "wreath", q: "Они повесили венок на дверь.", s: "They hung a wreath on the door." },
      { id: "madeof", q: "Этот венок сделан из еловых веток.", s: "This wreath is made of fir branches." }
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
      { id: "cosy", ru: "В этом кафе очень уютно.", en: "This café is very cosy.", key: "cosy" },
      { id: "both", ru: "Мне нравятся оба подарка.", en: "I like both gifts.", key: "both" },
      { id: "used", ru: "Эта форма используется для имбирных пряников.", en: "This mould is used for gingerbread.", key: "used" },
      { id: "during", ru: "Мы украшали дом во время каникул.", en: "We decorated the house during the holidays.", key: "during" },
      { id: "christmasmarket", ru: "Мы ходили на рождественскую ярмарку.", en: "We went to the Christmas market.", key: "christmas market" },
      { id: "gingerbread", ru: "Пряники пахнут имбирём и корицей.", en: "Gingerbread smells of ginger and cinnamon.", key: "gingerbread" },
      { id: "indoor", ru: "Мастер-класс проходит в помещении.", en: "The workshop is indoor.", key: "indoor" },
      { id: "ginger", ru: "В пряниках много имбиря.", en: "There's a lot of ginger in gingerbread.", key: "ginger" },
      { id: "wreath", ru: "Венок висит на двери.", en: "The wreath is hanging on the door.", key: "wreath" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай слово или фразу по-русски и выбери английский вариант." },
  { type: "write", title: "Напиши по-английски", short: "Напиши", instr: "Прочитай перевод и напиши слово или фразу по-английски." },
  { type: "rule", title: "Множественное число: -f / -fe → -ves", short: "Правило", instr: "Прочитай правило.",
    blocks: [
      { h: "Если слово заканчивается на f или fe", lines: [
        ["lea*f* → lea*ves*", "лист → листья"],
        ["kni*fe* → kni*ves*", "нож → ножи"],
        ["wi*fe* → wi*ves*", "жена → жёны"]
      ] },
      { h: "Как запомнить", lines: [
        ["f/fe меняем на *v*, добавляем *-es*", "f/fe → ves"],
        ["Исключения (просто +s): roofs, chiefs, cliffs", "их нужно просто запомнить"]
      ] }
    ] }
];
