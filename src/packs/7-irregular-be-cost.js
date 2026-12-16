// TITLE: Irregular Verbs — be to cost
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · be – cost
// SUB: 10 глаголов: be, become, break, bring, build, buy, catch, choose, come, cost. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-be-cost" };
const P = [
  { id: "be", phrase: "be – was/were – been", ru: "быть", past: "was/were", say: "be, was, were, been" },
  { id: "become", phrase: "become – became – become", ru: "становиться", past: "became", say: "become, became, become" },
  { id: "break", phrase: "break – broke – broken", ru: "ломать", past: "broke", say: "break, broke, broken" },
  { id: "bring", phrase: "bring – brought – brought", ru: "приносить", past: "brought", say: "bring, brought, brought" },
  { id: "build", phrase: "build – built – built", ru: "строить", past: "built", say: "build, built, built" },
  { id: "buy", phrase: "buy – bought – bought", ru: "покупать", past: "bought", say: "buy, bought, bought" },
  { id: "catch", phrase: "catch – caught – caught", ru: "ловить", past: "caught", say: "catch, caught, caught" },
  { id: "choose", phrase: "choose – chose – chosen", ru: "выбирать", past: "chose", say: "choose, chose, chosen" },
  { id: "come", phrase: "come – came – come", ru: "приходить, приезжать", past: "came", say: "come, came, come" },
  { id: "cost", phrase: "cost – cost – cost", ru: "стоить", past: "cost", say: "cost, cost, cost" }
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
      { id: "be", t: "I {{*was|is|be#be}} at school yesterday." },
      { id: "become", t: "She {{*became|become|becomed#become}} a doctor last year." },
      { id: "break", t: "He {{*broke|break|breaked#break}} his leg last winter." },
      { id: "bring", t: "They {{*brought|bring|bringed#bring}} a cake to the party." },
      { id: "build", t: "We {{*built|build|builded#build}} a snowman yesterday." },
      { id: "buy", t: "I {{*bought|buy|buyed#buy}} a new phone last week." },
      { id: "catch", t: "The cat {{*caught|catch|catched#catch}} a mouse in the garden." },
      { id: "choose", t: "She {{*chose|choose|choosed#choose}} the blue dress." },
      { id: "come", t: "He {{*came|come|comed#come}} home late last night." },
      { id: "cost", t: "The ticket {{*cost|costs|costed#cost}} ten pounds." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "be", t: "be – [[was/were#be]] – [[been#be]]" },
      { id: "become", t: "become – [[became#become]] – [[become#become]]" },
      { id: "break", t: "break – [[broke#break]] – [[broken#break]]" },
      { id: "bring", t: "bring – [[brought#bring]] – [[brought#bring]]" },
      { id: "build", t: "build – [[built#build]] – [[built#build]]" },
      { id: "buy", t: "buy – [[bought#buy]] – [[bought#buy]]" },
      { id: "catch", t: "catch – [[caught#catch]] – [[caught#catch]]" },
      { id: "choose", t: "choose – [[chose#choose]] – [[chosen#choose]]" },
      { id: "come", t: "come – [[came#come]] – [[come#come]]" },
      { id: "cost", t: "cost – [[cost#cost]] – [[cost#cost]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "be", q: "Я был дома.", s: "I was at home." },
      { id: "become", q: "Она стала учителем.", s: "She became a teacher." },
      { id: "break", q: "Он сломал руку.", s: "He broke his arm." },
      { id: "bring", q: "Они принесли подарки.", s: "They brought some presents." },
      { id: "build", q: "Мы построили дом.", s: "We built a house." },
      { id: "buy", q: "Я купил новую книгу.", s: "I bought a new book." },
      { id: "catch", q: "Собака поймала мяч.", s: "The dog caught the ball." },
      { id: "choose", q: "Она выбрала красное платье.", s: "She chose the red dress." },
      { id: "come", q: "Он пришёл домой поздно.", s: "He came home late." },
      { id: "cost", q: "Это пальто стоило много денег.", s: "This coat cost a lot of money." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "become", ru: "Он стал известным писателем.", en: "He became a famous writer.", key: "became" },
      { id: "break", ru: "Я сломал свой телефон.", en: "I broke my phone.", key: "broke" },
      { id: "bring", ru: "Она принесла цветы.", en: "She brought some flowers.", key: "brought" },
      { id: "build", ru: "Они построили новую школу.", en: "They built a new school.", key: "built" },
      { id: "buy", ru: "Мы купили продукты в магазине.", en: "We bought some food at the shop.", key: "bought" },
      { id: "catch", ru: "Я поймал автобус вовремя.", en: "I caught the bus on time.", key: "caught" },
      { id: "choose", ru: "Он выбрал синюю машину.", en: "He chose the blue car.", key: "chose" },
      { id: "cost", ru: "Эта книга стоила пять фунтов.", en: "This book cost five pounds.", key: "cost" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
