// TITLE: I Didn't Know That — Часть 1
// EYEBROW: Go Getter 3 · 6 класс · Vocabulary · Story · стр. 36 · Часть 1 из 2
// SUB: Первые 10 слов и выражений из истории: go away on holiday, have a plane to catch, passport, stairs, Here they are!, take out the rubbish, hear, Forget it!, weird, close a suitcase.
// BOARD: Твои слова — Часть 1
// HOME: story36.html
const META = { ls: "gg3-story36-part1" };
const P = [
  { id: "holiday2", phrase: "go away on holiday", ru: "уехать в отпуск / на каникулы" },
  { id: "catchplane", phrase: "have a plane to catch", ru: "спешить на самолёт, успеть на рейс" },
  { id: "passport", phrase: "passport", ru: "паспорт" },
  { id: "stairs", phrase: "stairs", ru: "лестница" },
  { id: "heretheyare", phrase: "Here they are!", ru: "Вот они!" },
  { id: "takeoutrubbish", phrase: "take out the rubbish", ru: "выносить мусор" },
  { id: "hear", phrase: "hear", ru: "слышать" },
  { id: "forgetit", phrase: "Forget it!", ru: "Забудь! Неважно!" },
  { id: "weird", phrase: "weird", ru: "странный" },
  { id: "closesuitcase", phrase: "close a suitcase", ru: "закрывать чемодан" }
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
  { type: "gaps", title: "Вставь слово", short: "Пропуски", instr: "Выбери или впиши нужное слово или фразу.",
    items: [
      { id: "holiday2", t: "The Nicholses are {{*going away on holiday|going to school|staying at home#holiday2}} today." },
      { id: "catchplane", t: "Dad shouts, «Come on, we {{*have a plane to catch|have a bus to wash|have a dinner to cook#catchplane}}!»" },
      { id: "passport", t: "Mum, where are the [[passports#passport]]? (паспорта)" },
      { id: "stairs", t: "A few minutes ago the passports were on the {{*stairs|roof|table#stairs}}." },
      { id: "heretheyare", t: "Dad finds them and says, «{{*Here they are|Here they go|There it is#heretheyare}}! Sorry, I didn't see them.»" },
      { id: "takeoutrubbish", t: "George forgot to [[take out#takeoutrubbish]] the rubbish." },
      { id: "hear", t: "George says, «Sorry, Dad, I didn't {{*hear|see|catch#hear}} that.»" },
      { id: "forgetit", t: "Dad replies, «Oh, {{*forget it|catch it|take it#forgetit}}!»" },
      { id: "weird", t: "Dad says, «That's {{*weird|normal|easy#weird}}! I'm sure I closed that suitcase last night.»" },
      { id: "closesuitcase", t: "Dad is sure he [[closed#closesuitcase]] that suitcase last night." }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "holiday2", q: "Мы уезжаем в отпуск сегодня.", s: "We are going away on holiday today." },
      { id: "catchplane", q: "У нас самолёт — нужно спешить!", s: "We have a plane to catch." },
      { id: "passport", q: "Где паспорта?", s: "Where are the passports?" },
      { id: "stairs", q: "Паспорта были на лестнице.", s: "The passports were on the stairs." },
      { id: "heretheyare", q: "Вот они, наконец-то!", s: "Here they are at last!" },
      { id: "takeoutrubbish", q: "Пожалуйста, вынеси мусор.", s: "Please take out the rubbish." },
      { id: "hear", q: "Извини, я не расслышал этого.", s: "Sorry, I didn't hear that." },
      { id: "forgetit", q: "Да забудь ты!", s: "Oh, forget it!" },
      { id: "weird", q: "Это странно!", s: "That's weird!" },
      { id: "closesuitcase", q: "Я закрыл чемодан вчера вечером.", s: "I closed that suitcase last night." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильное слово или фраза.",
    items: [
      { id: "holiday2", ru: "Семья уезжает в отпуск.", en: "The family is going away on holiday.", key: "going away on holiday" },
      { id: "catchplane", ru: "Нам нужно успеть на самолёт.", en: "We have a plane to catch.", key: "plane to catch" },
      { id: "passport", ru: "Где паспорта?", en: "Where are the passports?", key: "passports" },
      { id: "stairs", ru: "Паспорта были на лестнице.", en: "The passports were on the stairs.", key: "stairs" },
      { id: "heretheyare", ru: "Вот они!", en: "Here they are!", key: "here they are" },
      { id: "takeoutrubbish", ru: "Вынеси мусор, пожалуйста.", en: "Please take out the rubbish.", key: "take out" },
      { id: "hear", ru: "Извини, я не расслышал этого.", en: "Sorry, I didn't hear that.", key: "hear" },
      { id: "forgetit", ru: "Забудь! Это неважно.", en: "Forget it!", key: "forget it" },
      { id: "weird", ru: "Это странно!", en: "That's weird!", key: "weird" },
      { id: "closesuitcase", ru: "Я закрыл чемодан вчера вечером.", en: "I closed that suitcase last night.", key: "closed" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Прочитай предложение про семью Николсов и скажи, верно это или нет.",
    items: [
      { id: "holiday2", t: "The Nicholses are going away on holiday today.", ok: true },
      { id: "catchplane", t: "Dad says they have a bus to catch.", ok: false, fix: "They have a plane to catch." },
      { id: "passport", t: "Mum can't find the passports.", ok: true },
      { id: "stairs", t: "The passports were on the stairs a few minutes ago.", ok: true },
      { id: "heretheyare", t: "Dad says 'Here they are!' when he finds the passports.", ok: true },
      { id: "takeoutrubbish", t: "George took out the rubbish on time, like Dad asked.", ok: false, fix: "George forgot — Dad had to remind him an hour ago." },
      { id: "hear", t: "George says he didn't hear what Dad said.", ok: true },
      { id: "forgetit", t: "Dad gets very angry and shouts at George.", ok: false, fix: "Dad just says 'Forget it!' and lets it go." },
      { id: "weird", t: "Dad thinks it's weird that the suitcase is open.", ok: true },
      { id: "closesuitcase", t: "Dad is sure he never closed that suitcase.", ok: false, fix: "Dad is sure he DID close it last night." }
    ] },
  { type: "sort", title: "Слово или фраза?", short: "Группы", instr: "Разложи по группам: это одно слово или целая фраза/выражение?",
    buckets: ["🔤 одно слово", "💬 фраза / выражение"],
    items: [
      { id: "passport", t: "passport", b: 0 },
      { id: "stairs", t: "stairs", b: 0 },
      { id: "hear", t: "hear", b: 0 },
      { id: "weird", t: "weird", b: 0 },
      { id: "holiday2", t: "go away on holiday", b: 1 },
      { id: "catchplane", t: "have a plane to catch", b: 1 },
      { id: "heretheyare", t: "Here they are!", b: 1 },
      { id: "takeoutrubbish", t: "take out the rubbish", b: 1 },
      { id: "forgetit", t: "Forget it!", b: 1 },
      { id: "closesuitcase", t: "close a suitcase", b: 1 }
    ] }
];
