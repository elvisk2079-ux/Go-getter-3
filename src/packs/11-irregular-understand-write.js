// TITLE: Irregular Verbs — understand to write
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · understand – write
// SUB: 5 глаголов: understand, wake, wear, win, write. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-understand-write" };
const P = [
  { id: "understand", phrase: "understand – understood – understood", ru: "понимать", past: "understood", say: "understand, understood, understood" },
  { id: "wake", phrase: "wake – woke – woken", ru: "просыпаться, будить", past: "woke", say: "wake, woke, woken" },
  { id: "wear", phrase: "wear – wore – worn", ru: "носить (одежду)", past: "wore", say: "wear, wore, worn" },
  { id: "win", phrase: "win – won – won", ru: "выигрывать", past: "won", say: "win, won, won" },
  { id: "write", phrase: "write – wrote – written", ru: "писать", past: "wrote", say: "write, wrote, written" }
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
      { id: "understand", t: "I {{*understood|understand|understanded#understand}} the lesson very well." },
      { id: "wake", t: "She {{*woke|wake|waked#wake}} up early this morning." },
      { id: "wear", t: "He {{*wore|wear|weared#wear}} a blue shirt yesterday." },
      { id: "win", t: "Our team {{*won|win|winned#win}} the match." },
      { id: "write", t: "I {{*wrote|write|writed#write}} a letter to my friend." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "understand", t: "understand – [[understood#understand]] – [[understood#understand]]" },
      { id: "wake", t: "wake – [[woke#wake]] – [[woken#wake]]" },
      { id: "wear", t: "wear – [[wore#wear]] – [[worn#wear]]" },
      { id: "win", t: "win – [[won#win]] – [[won#win]]" },
      { id: "write", t: "write – [[wrote#write]] – [[written#write]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "understand", q: "Я понял задание.", s: "I understood the task." },
      { id: "wake", q: "Она проснулась рано.", s: "She woke up early." },
      { id: "wear", q: "Он надел новую куртку.", s: "He wore a new jacket." },
      { id: "win", q: "Их команда выиграла матч.", s: "Their team won the match." },
      { id: "write", q: "Я написал письмо.", s: "I wrote a letter." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "understand", ru: "Я понял объяснение учителя.", en: "I understood the teacher's explanation.", key: "understood" },
      { id: "wake", ru: "Она проснулась в шесть утра.", en: "She woke up at six in the morning.", key: "woke" },
      { id: "wear", ru: "Он носил эту куртку всю зиму.", en: "He wore this jacket all winter.", key: "wore" },
      { id: "win", ru: "Мы выиграли первый приз.", en: "We won the first prize.", key: "won" },
      { id: "write", ru: "Она написала книгу.", en: "She wrote a book.", key: "wrote" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
