// TITLE: I Didn't Know That — Часть 2
// EYEBROW: Go Getter 3 · 6 класс · Vocabulary · Story · стр. 36 · Часть 2 из 2
// SUB: Вторые 9 слов и выражений из истории: full, take out some stuff, What on earth is this?, pillow, without, lock the back door, give someone a hand, get into the taxi, leave for the airport.
// BOARD: Твои слова — Часть 2
// HOME: story36.html
const META = { ls: "gg3-story36-part2" };
const P = [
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
      { id: "full", q: "Мой рюкзак был полным.", s: "My backpack was full." },
      { id: "takeoutstuff", q: "Он вынул кое-какие вещи из рюкзака.", s: "He took out some of his stuff." },
      { id: "whatonearth", q: "Да что же это такое?", s: "What on earth is this?" },
      { id: "pillow", q: "Я не могу спать без подушки.", s: "I can't sleep without my pillow." },
      { id: "without", q: "Он ушёл без паспорта.", s: "He walked out without his passport." },
      { id: "lockdoor", q: "Не забудь запереть заднюю дверь.", s: "Don't forget to lock the back door." },
      { id: "givehand", q: "Помогите мне, мальчики!", s: "Give me a hand, boys!" },
      { id: "getintotaxi", q: "Они сели в такси.", s: "They got into the taxi." },
      { id: "leavefor", q: "Потом они отправились в аэропорт.", s: "Then they left for the airport." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильное слово или фраза.",
    items: [
      { id: "full", ru: "Мой рюкзак был полным.", en: "My backpack was full.", key: "full" },
      { id: "takeoutstuff", ru: "Он вынул кое-какие вещи.", en: "He took out some of his stuff.", key: "took out" },
      { id: "whatonearth", ru: "Да что же это такое?", en: "What on earth is this?", key: "what on earth" },
      { id: "pillow", ru: "Я не могу спать без подушки.", en: "I can't sleep without my pillow.", key: "pillow" },
      { id: "without", ru: "Он ушёл без паспорта.", en: "He left without his passport.", key: "without" },
      { id: "lockdoor", ru: "Не забудь запереть заднюю дверь.", en: "Don't forget to lock the back door.", key: "lock the back door" },
      { id: "givehand", ru: "Помогите мне, мальчики!", en: "Give me a hand, boys!", key: "give me a hand" },
      { id: "getintotaxi", ru: "Они сели в такси.", en: "They got into the taxi.", key: "got into" },
      { id: "leavefor", ru: "Они отправились в аэропорт.", en: "They left for the airport.", key: "left for" }
    ] },
  { type: "tf", title: "Верно или неверно?", short: "Верно?", instr: "Прочитай предложение про семью Николсов и скажи, верно это или нет.",
    items: [
      { id: "full", t: "Harry's backpack was empty.", ok: false, fix: "Harry's backpack was full, so he used Dad's suitcase too." },
      { id: "takeoutstuff", t: "Harry took some of his stuff out of the suitcase.", ok: true },
      { id: "whatonearth", t: "Dad calmly says everything is fine.", ok: false, fix: "Dad is surprised and says 'What on earth is this?'" },
      { id: "pillow", t: "Harry can't sleep without his pillow.", ok: true },
      { id: "without", t: "Harry is happy to travel without his pillow.", ok: false, fix: "He can't sleep without it." },
      { id: "lockdoor", t: "Dad asks Angela to lock the back door.", ok: true },
      { id: "givehand", t: "Dad asks the boys to give him a hand.", ok: true },
      { id: "getintotaxi", t: "The family walked all the way to the airport.", ok: false, fix: "They got into a taxi." },
      { id: "leavefor", t: "At the end, they left for the airport.", ok: true }
    ] },
  { type: "sort", title: "Слово или фраза?", short: "Группы", instr: "Разложи по группам: это одно слово или целая фраза/выражение?",
    buckets: ["🔤 одно слово", "💬 фраза / выражение"],
    items: [
      { id: "full", t: "full", b: 0 },
      { id: "pillow", t: "pillow", b: 0 },
      { id: "without", t: "without", b: 0 },
      { id: "takeoutstuff", t: "take out some stuff", b: 1 },
      { id: "whatonearth", t: "What on earth is this?", b: 1 },
      { id: "lockdoor", t: "lock the back door", b: 1 },
      { id: "givehand", t: "give someone a hand", b: 1 },
      { id: "getintotaxi", t: "get into the taxi", b: 1 },
      { id: "leavefor", t: "leave for the airport", b: 1 }
    ] }
];
