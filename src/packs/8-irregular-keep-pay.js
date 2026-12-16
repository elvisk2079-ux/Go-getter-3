// TITLE: Irregular Verbs — keep to pay
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · keep – pay
// SUB: 10 глаголов: keep, know, learn, leave, lend, lie, lose, make, meet, pay. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-keep-pay" };
const P = [
  { id: "keep", phrase: "keep – kept – kept", ru: "хранить, держать", past: "kept", say: "keep, kept, kept" },
  { id: "know", phrase: "know – knew – known", ru: "знать", past: "knew", say: "know, knew, known" },
  { id: "learn", phrase: "learn – learned/learnt – learned/learnt", ru: "учить(ся), узнавать", past: "learned/learnt", say: "learn, learned, learnt" },
  { id: "leave", phrase: "leave – left – left", ru: "уходить, уезжать, оставлять", past: "left", say: "leave, left, left" },
  { id: "lend", phrase: "lend – lent – lent", ru: "давать взаймы, одалживать", past: "lent", say: "lend, lent, lent" },
  { id: "lie", phrase: "lie – lay – lain", ru: "лежать", past: "lay", say: "lie, lay, lain" },
  { id: "lose", phrase: "lose – lost – lost", ru: "терять", past: "lost", say: "lose, lost, lost" },
  { id: "make", phrase: "make – made – made", ru: "делать, изготавливать", past: "made", say: "make, made, made" },
  { id: "meet", phrase: "meet – met – met", ru: "встречать", past: "met", say: "meet, met, met" },
  { id: "pay", phrase: "pay – paid – paid", ru: "платить", past: "paid", say: "pay, paid, paid" }
];
const RU_ALL = P.map(p => p.ru);
const mcqItem = (id, q, right) => ({
  id, q,
  o: [right, ...RU_ALL.filter(r => r !== right).sort(() => Math.random() - .5).slice(0, 3)]
});
const DRILLS = [
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на глагол (все три формы), потом на перевод." },
  { type: "listen", title: "Послушай и переведи", short: "На слух", instr: "Нажми 🔊, послушай все три формы и выбери перевод." },
  { type: "mcq", title: "Что это значит?", short: "Значения", instr: "Выбери правильный перевод.",
    items: P.map(p => mcqItem(p.id, `Что значит «${p.phrase}»?`, p.ru)) },
  { type: "gaps", title: "Выбери правильную форму", short: "Past Simple", instr: "Выбери правильную форму глагола в прошедшем времени (Past Simple).",
    items: [
      { id: "keep", t: "She {{*kept|keep|keeped#keep}} all her old letters." },
      { id: "know", t: "I {{*knew|know|knowed#know}} the answer immediately." },
      { id: "learn", t: "We {{*learned|learn|learns#learn}} a new song at school." },
      { id: "leave", t: "He {{*left|leave|leaved#leave}} the house at eight o'clock." },
      { id: "lend", t: "She {{*lent|lend|lended#lend}} me her pen." },
      { id: "lie", t: "The cat {{*lay|lie|lied#lie}} on the sofa all afternoon." },
      { id: "lose", t: "I {{*lost|lose|losed#lose}} my keys again." },
      { id: "make", t: "They {{*made|make|maked#make}} a cake for the party." },
      { id: "meet", t: "We {{*met|meet|meeted#meet}} our new teacher yesterday." },
      { id: "pay", t: "He {{*paid|pay|payed#pay}} for the tickets." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "keep", t: "keep – [[kept#keep]] – [[kept#keep]]" },
      { id: "know", t: "know – [[knew#know]] – [[known#know]]" },
      { id: "learn", t: "learn – [[learned/learnt#learn]] – [[learned/learnt#learn]]" },
      { id: "leave", t: "leave – [[left#leave]] – [[left#leave]]" },
      { id: "lend", t: "lend – [[lent#lend]] – [[lent#lend]]" },
      { id: "lie", t: "lie – [[lay#lie]] – [[lain#lie]]" },
      { id: "lose", t: "lose – [[lost#lose]] – [[lost#lose]]" },
      { id: "make", t: "make – [[made#make]] – [[made#make]]" },
      { id: "meet", t: "meet – [[met#meet]] – [[met#meet]]" },
      { id: "pay", t: "pay – [[paid#pay]] – [[paid#pay]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "keep", q: "Он держал собаку на поводке.", s: "He kept the dog on a lead." },
      { id: "know", q: "Я знал ответ.", s: "I knew the answer." },
      { id: "learn", q: "Мы выучили новое слово.", s: "We learned a new word." },
      { id: "leave", q: "Она ушла рано.", s: "She left early." },
      { id: "lend", q: "Я одолжил другу книгу.", s: "I lent my friend a book." },
      { id: "lie", q: "Кот лежал на диване.", s: "The cat lay on the sofa." },
      { id: "lose", q: "Он потерял свой телефон.", s: "He lost his phone." },
      { id: "make", q: "Мы приготовили ужин.", s: "We made dinner." },
      { id: "meet", q: "Они встретили старых друзей.", s: "They met some old friends." },
      { id: "pay", q: "Она заплатила за билеты.", s: "She paid for the tickets." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "keep", ru: "Она хранила секрет весь год.", en: "She kept the secret all year.", key: "kept" },
      { id: "know", ru: "Я знал, что это правда.", en: "I knew it was true.", key: "knew" },
      { id: "learn", ru: "Он выучил стихотворение наизусть.", en: "He learned the poem by heart.", key: "learned" },
      { id: "leave", ru: "Автобус ушёл без нас.", en: "The bus left without us.", key: "left" },
      { id: "lend", ru: "Банк одолжил им деньги.", en: "The bank lent them some money.", key: "lent" },
      { id: "lose", ru: "Мы проиграли матч вчера.", en: "We lost the match yesterday.", key: "lost" },
      { id: "make", ru: "Бабушка приготовила пирог.", en: "Grandma made a pie.", key: "made" },
      { id: "pay", ru: "Он заплатил наличными.", en: "He paid in cash.", key: "paid" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
