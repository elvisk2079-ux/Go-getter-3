// TITLE: Christmas Words — Часть 2
// EYEBROW: «Чемоданчик учителя английского» · Christmas Lesson · Зимняя лексика · Часть 2 из 2
// SUB: Ещё 13 слов и выражений: both, festive lights, used, during, Christmas market, gingerbread, outdoor, indoor, gift, ginger, spicy, wreath, made of — и правило f/fe → ves.
// BOARD: Твои слова — Часть 2
// HOME: christmas-words.html
const META = { ls: "gg3-christmas-part2" };
const P = [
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
      { id: "both", ru: "Мне нравятся оба подарка.", en: "I like both gifts.", key: "both" },
      { id: "used", ru: "Эта форма используется для имбирных пряников.", en: "This mould is used for gingerbread.", key: "used" },
      { id: "during", ru: "Мы украшали дом во время каникул.", en: "We decorated the house during the holidays.", key: "during" },
      { id: "christmasmarket", ru: "Мы ходили на рождественскую ярмарку.", en: "We went to the Christmas market.", key: "christmas market" },
      { id: "gingerbread", ru: "Пряники пахнут имбирём и корицей.", en: "Gingerbread smells of ginger and cinnamon.", key: "gingerbread" },
      { id: "indoor", ru: "Мастер-класс проходит в помещении.", en: "The workshop is indoor.", key: "indoor" },
      { id: "ginger", ru: "В пряниках много имбиря.", en: "There's a lot of ginger in gingerbread.", key: "ginger" },
      { id: "wreath", ru: "Венок висит на двери.", en: "The wreath is hanging on the door.", key: "wreath" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Прочитай и скажи, верно это или нет.",
    items: [
      { id: "both", t: "«Both» means only one of two things.", ok: false, fix: "«Both» means the two things together, not just one." },
      { id: "festivelights", t: "«Festive lights» are the decorative lights used at celebrations like Christmas.", ok: true },
      { id: "during", t: "«During the holidays» means «before the holidays start».", ok: false, fix: "«During the holidays» means «while the holidays are happening»." },
      { id: "christmasmarket", t: "A Christmas market usually sells gifts, food and decorations.", ok: true },
      { id: "outdoor", t: "«Outdoor» means inside a building.", ok: false, fix: "«Outdoor» means outside, not inside a building." },
      { id: "gift", t: "A «gift» is the same as a «present».", ok: true },
      { id: "spicy", t: "«Spicy» food has a strong taste, for example from ginger or pepper.", ok: true },
      { id: "madeof", t: "«Made of» tells us what material something is built from.", ok: true }
    ] },
  { type: "sort", title: "Слово или фраза?", short: "Группы", instr: "Разложи по группам: это одно слово или целая фраза/выражение?",
    buckets: ["🔤 одно слово", "💬 фраза / выражение"],
    items: [
      { id: "both", t: "both", b: 0 },
      { id: "used", t: "used", b: 0 },
      { id: "during", t: "during", b: 0 },
      { id: "gingerbread", t: "gingerbread", b: 0 },
      { id: "outdoor", t: "outdoor", b: 0 },
      { id: "indoor", t: "indoor", b: 0 },
      { id: "gift", t: "gift", b: 0 },
      { id: "ginger", t: "ginger", b: 0 },
      { id: "spicy", t: "spicy", b: 0 },
      { id: "wreath", t: "wreath", b: 0 },
      { id: "festivelights", t: "festive lights", b: 1 },
      { id: "christmasmarket", t: "Christmas market", b: 1 },
      { id: "madeof", t: "made of", b: 1 }
    ] },
  { type: "rule", title: "Множественное число: -f / -fe → -ves", short: "Правило", instr: "Прочитай правило — оно пригодится при разговоре о венках, подарках и других вещах во множественном числе.",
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
