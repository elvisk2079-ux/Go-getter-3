// TITLE: I Didn't Know That — Все вместе
// EYEBROW: Go Getter 3 · 6 класс · Vocabulary · Story · стр. 36 · Все 19 слов
// SUB: Все 19 слов и выражений из истории про отъезд Николсов в отпуск: go away on holiday, have a plane to catch, take out the rubbish, give someone a hand… Карточки, потом много заданий с проверкой.
// BOARD: Твои слова и выражения — все вместе
// HOME: story36.html
const META = { ls: "gg3-story36" };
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
  { id: "closesuitcase", phrase: "close a suitcase", ru: "закрывать чемодан" },
  { id: "full", phrase: "full", ru: "полный" },
  { id: "takeoutstuff", phrase: "take out some stuff", ru: "вынимать, доставать вещи" },
  { id: "whatonearth", phrase: "What on earth is this?", ru: "Да что же это такое?!" },
  { id: "pillow", phrase: "pillow", ru: "подушка" },
  { id: "without", phrase: "without", ru: "без" },
  { id: "lockdoor", phrase: "lock the back door", ru: "запирать заднюю дверь" },
  { id: "givehand", phrase: "give someone a hand", ru: "помочь кому-то" },
  { id: "getintotaxi", phrase: "get into the taxi", ru: "сесть в такси" },
  { id: "leavefor", phrase: "leave for the airport", ru: "отправиться (в аэропорт)" }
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
      { id: "closesuitcase", t: "Dad is sure he [[closed#closesuitcase]] that suitcase last night." },
      { id: "full", t: "Harry's backpack was {{*full|empty|light#full}}, so he put some stuff in Dad's suitcase." },
      { id: "takeoutstuff", t: "Harry [[took out#takeoutstuff]] some of his stuff and put it in that suitcase." },
      { id: "whatonearth", t: "Dad is surprised and says, «{{*What on earth is this|What time is it|Where are we#whatonearth}}?»" },
      { id: "pillow", t: "Harry says, «It's my {{*pillow|passport|pillowcase#pillow}}. I can't sleep without it.»" },
      { id: "without", t: "Harry can't sleep [[without#without]] his pillow." },
      { id: "lockdoor", t: "Dad tells Angela, «Don't forget to {{*lock the back door|open the back door|paint the back door#lockdoor}}, OK?»" },
      { id: "givehand", t: "Dad asks the boys, «{{*Give me a hand|Give me a pillow|Give me a passport#givehand}}!»" },
      { id: "getintotaxi", t: "Finally, the family [[got into#getintotaxi]] the taxi." },
      { id: "leavefor", t: "Then they {{*left for the airport|left for school|left for the beach#leavefor}}." }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "holiday2", q: "Мы уезжаем в отпуск сегодня.", s: "We are going away on holiday today." },
      { id: "catchplane", q: "У нас самолёт — нужно спешить!", s: "We have a plane to catch." },
      { id: "takeoutrubbish", q: "Пожалуйста, вынеси мусор.", s: "Please take out the rubbish." },
      { id: "hear", q: "Извини, я не расслышал этого.", s: "Sorry, I didn't hear that." },
      { id: "closesuitcase", q: "Я закрыл чемодан вчера вечером.", s: "I closed that suitcase last night." },
      { id: "takeoutstuff", q: "Он вынул кое-какие вещи из рюкзака.", s: "He took out some of his stuff." },
      { id: "pillow", q: "Я не могу спать без подушки.", s: "I can't sleep without my pillow." },
      { id: "lockdoor", q: "Не забудь запереть заднюю дверь.", s: "Don't forget to lock the back door." },
      { id: "givehand", q: "Помогите мне, мальчики!", s: "Give me a hand, boys!" },
      { id: "getintotaxi", q: "Они сели в такси.", s: "They got into the taxi." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильное слово или фраза.",
    items: [
      { id: "passport", ru: "Где паспорта?", en: "Where are the passports?", key: "passports" },
      { id: "stairs", ru: "Паспорта были на лестнице.", en: "The passports were on the stairs.", key: "stairs" },
      { id: "weird", ru: "Это странно!", en: "That's weird!", key: "weird" },
      { id: "full", ru: "Мой рюкзак был полным.", en: "My backpack was full.", key: "full" },
      { id: "whatonearth", ru: "Да что же это такое?", en: "What on earth is this?", key: "what on earth" },
      { id: "forgetit", ru: "Забудь! Это неважно.", en: "Forget it!", key: "forget it" },
      { id: "without", ru: "Я не могу спать без подушки.", en: "I can't sleep without my pillow.", key: "without" },
      { id: "leavefor", ru: "Они отправились в аэропорт.", en: "They left for the airport.", key: "left for" },
      { id: "heretheyare", ru: "Вот они!", en: "Here they are!", key: "here they are" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Прочитай предложение про семью Николсов и скажи, верно это или нет.",
    items: [
      { id: "holiday2", t: "The Nicholses are going away on holiday today.", ok: true },
      { id: "catchplane", t: "Dad says they have a bus to catch.", ok: false, fix: "They have a plane to catch." },
      { id: "stairs", t: "The passports were on the stairs a few minutes ago.", ok: true },
      { id: "takeoutrubbish", t: "George took out the rubbish an hour ago, like Dad asked.", ok: false, fix: "George did NOT take out the rubbish — Dad asked him an hour ago, but it's still there." },
      { id: "hear", t: "George says he didn't hear what Dad said.", ok: true },
      { id: "closesuitcase", t: "Dad is sure he never closed that suitcase.", ok: false, fix: "Dad is sure he DID close that suitcase last night." },
      { id: "full", t: "Harry's backpack was empty, so he had extra space.", ok: false, fix: "Harry's backpack was full, so he put some stuff in Dad's suitcase." },
      { id: "pillow", t: "Harry can't sleep without his pillow.", ok: true },
      { id: "lockdoor", t: "Dad asks Angela to lock the back door.", ok: true },
      { id: "getintotaxi", t: "At the end, the family got into the taxi.", ok: true }
    ] },
  { type: "sort", title: "Слово или фраза?", short: "Группы", instr: "Разложи по группам: это одно слово или целая фраза/выражение?",
    buckets: ["🔤 одно слово", "💬 фраза / выражение"],
    items: [
      { id: "passport", t: "passport", b: 0 },
      { id: "stairs", t: "stairs", b: 0 },
      { id: "hear", t: "hear", b: 0 },
      { id: "weird", t: "weird", b: 0 },
      { id: "full", t: "full", b: 0 },
      { id: "pillow", t: "pillow", b: 0 },
      { id: "without", t: "without", b: 0 },
      { id: "holiday2", t: "go away on holiday", b: 1 },
      { id: "catchplane", t: "have a plane to catch", b: 1 },
      { id: "heretheyare", t: "Here they are!", b: 1 },
      { id: "takeoutrubbish", t: "take out the rubbish", b: 1 },
      { id: "forgetit", t: "Forget it!", b: 1 },
      { id: "closesuitcase", t: "close a suitcase", b: 1 },
      { id: "takeoutstuff", t: "take out some stuff", b: 1 },
      { id: "whatonearth", t: "What on earth is this?", b: 1 },
      { id: "lockdoor", t: "lock the back door", b: 1 },
      { id: "givehand", t: "give someone a hand", b: 1 },
      { id: "getintotaxi", t: "get into the taxi", b: 1 },
      { id: "leavefor", t: "leave for the airport", b: 1 }
    ] }
];
