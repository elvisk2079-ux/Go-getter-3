// TITLE: Irregular Verbs — sleep to throw
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · sleep – throw
// SUB: 10 глаголов: sleep, speak, spend, spell, stand, swim, take, tell, think, throw. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-sleep-throw" };
const P = [
  { id: "sleep", phrase: "sleep – slept – slept", ru: "спать", past: "slept", say: "sleep, slept, slept" },
  { id: "speak", phrase: "speak – spoke – spoken", ru: "говорить, разговаривать", past: "spoke", say: "speak, spoke, spoken" },
  { id: "spend", phrase: "spend – spent – spent", ru: "тратить", past: "spent", say: "spend, spent, spent" },
  { id: "spell", phrase: "spell – spelt/spelled – spelt/spelled", ru: "писать по буквам", past: "spelt/spelled", say: "spell, spelt, spelled" },
  { id: "stand", phrase: "stand – stood – stood", ru: "стоять", past: "stood", say: "stand, stood, stood" },
  { id: "swim", phrase: "swim – swam – swum", ru: "плавать", past: "swam", say: "swim, swam, swum" },
  { id: "take", phrase: "take – took – taken", ru: "брать", past: "took", say: "take, took, taken" },
  { id: "tell", phrase: "tell – told – told", ru: "рассказывать, говорить (кому-то)", past: "told", say: "tell, told, told" },
  { id: "think", phrase: "think – thought – thought", ru: "думать", past: "thought", say: "think, thought, thought" },
  { id: "throw", phrase: "throw – threw – thrown", ru: "бросать", past: "threw", say: "throw, threw, thrown" }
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
      { id: "sleep", t: "I {{*slept|sleep|sleeped#sleep}} for eight hours last night." },
      { id: "speak", t: "She {{*spoke|speak|speaked#speak}} to the manager yesterday." },
      { id: "spend", t: "We {{*spent|spend|spended#spend}} all our money on holiday." },
      { id: "spell", t: "He {{*spelt|spell|spells#spell}} his name for the teacher." },
      { id: "stand", t: "They {{*stood|stand|standed#stand}} in a queue for an hour." },
      { id: "swim", t: "I {{*swam|swim|swimmed#swim}} in the lake last summer." },
      { id: "take", t: "She {{*took|take|taked#take}} the bus to work." },
      { id: "tell", t: "He {{*told|tell|telled#tell}} us an interesting story." },
      { id: "think", t: "I {{*thought|think|thinked#think}} about it all night." },
      { id: "throw", t: "The boy {{*threw|throw|throwed#throw}} the ball over the fence." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "sleep", t: "sleep – [[slept#sleep]] – [[slept#sleep]]" },
      { id: "speak", t: "speak – [[spoke#speak]] – [[spoken#speak]]" },
      { id: "spend", t: "spend – [[spent#spend]] – [[spent#spend]]" },
      { id: "spell", t: "spell – [[spelt/spelled#spell]] – [[spelt/spelled#spell]]" },
      { id: "stand", t: "stand – [[stood#stand]] – [[stood#stand]]" },
      { id: "swim", t: "swim – [[swam#swim]] – [[swum#swim]]" },
      { id: "take", t: "take – [[took#take]] – [[taken#take]]" },
      { id: "tell", t: "tell – [[told#tell]] – [[told#tell]]" },
      { id: "think", t: "think – [[thought#think]] – [[thought#think]]" },
      { id: "throw", t: "throw – [[threw#throw]] – [[thrown#throw]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "sleep", q: "Я спал восемь часов.", s: "I slept for eight hours." },
      { id: "speak", q: "Она говорила по-французски.", s: "She spoke French." },
      { id: "spend", q: "Мы потратили все деньги.", s: "We spent all our money." },
      { id: "spell", q: "Она произнесла своё имя по буквам.", s: "She spelt her name." },
      { id: "stand", q: "Они стояли у двери.", s: "They stood by the door." },
      { id: "swim", q: "Он плавал в море.", s: "He swam in the sea." },
      { id: "take", q: "Она взяла мою ручку.", s: "She took my pen." },
      { id: "tell", q: "Он рассказал нам историю.", s: "He told us a story." },
      { id: "think", q: "Я думал об этом всю ночь.", s: "I thought about it all night." },
      { id: "throw", q: "Мальчик бросил мяч.", s: "The boy threw the ball." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "speak", ru: "Он говорил очень громко.", en: "He spoke very loudly.", key: "spoke" },
      { id: "spend", ru: "Я потратил весь день на уборку.", en: "I spent the whole day cleaning.", key: "spent" },
      { id: "stand", ru: "Мы стояли в очереди час.", en: "We stood in a queue for an hour.", key: "stood" },
      { id: "swim", ru: "Дети плавали в бассейне.", en: "The children swam in the pool.", key: "swam" },
      { id: "take", ru: "Она взяла такси до вокзала.", en: "She took a taxi to the station.", key: "took" },
      { id: "tell", ru: "Он рассказал мне секрет.", en: "He told me a secret.", key: "told" },
      { id: "think", ru: "Я подумал о тебе.", en: "I thought of you.", key: "thought" },
      { id: "throw", ru: "Он бросил камень в озеро.", en: "He threw a stone into the lake.", key: "threw" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
