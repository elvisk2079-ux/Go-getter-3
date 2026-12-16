// TITLE: Irregular Verbs — put to sit
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · put – sit
// SUB: 10 глаголов: put, read, ride, run, say, see, send, set, sing, sit. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-put-sit" };
const P = [
  { id: "put", phrase: "put – put – put", ru: "класть, ставить", past: "put", say: "put, put, put" },
  { id: "read", phrase: "read – read – read", ru: "читать", past: "read", say: "read, read, read" },
  { id: "ride", phrase: "ride – rode – ridden", ru: "кататься (на велосипеде, лошади)", past: "rode", say: "ride, rode, ridden" },
  { id: "run", phrase: "run – ran – run", ru: "бежать, бегать", past: "ran", say: "run, ran, run" },
  { id: "say", phrase: "say – said – said", ru: "сказать, говорить", past: "said", say: "say, said, said" },
  { id: "see", phrase: "see – saw – seen", ru: "видеть", past: "saw", say: "see, saw, seen" },
  { id: "send", phrase: "send – sent – sent", ru: "отправлять, посылать", past: "sent", say: "send, sent, sent" },
  { id: "set", phrase: "set – set – set", ru: "ставить, устанавливать", past: "set", say: "set, set, set" },
  { id: "sing", phrase: "sing – sang – sung", ru: "петь", past: "sang", say: "sing, sang, sung" },
  { id: "sit", phrase: "sit – sat – sat", ru: "сидеть", past: "sat", say: "sit, sat, sat" }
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
      { id: "put", t: "She {{*put|puts|putted#put}} the book on the table." },
      { id: "read", t: "I {{*read|reads|readed#read}} that book last month." },
      { id: "ride", t: "He {{*rode|ride|rided#ride}} his bike to school." },
      { id: "run", t: "They {{*ran|run|runned#run}} to catch the bus." },
      { id: "say", t: "She {{*said|say|sayed#say}} hello to everyone." },
      { id: "see", t: "I {{*saw|see|seed#see}} a beautiful rainbow yesterday." },
      { id: "send", t: "He {{*sent|send|sended#send}} me a message." },
      { id: "set", t: "They {{*set|sets|setted#set}} the table for dinner." },
      { id: "sing", t: "The children {{*sang|sing|singed#sing}} a song at the concert." },
      { id: "sit", t: "We {{*sat|sit|sitted#sit}} in the front row." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "put", t: "put – [[put#put]] – [[put#put]]" },
      { id: "read", t: "read – [[read#read]] – [[read#read]]" },
      { id: "ride", t: "ride – [[rode#ride]] – [[ridden#ride]]" },
      { id: "run", t: "run – [[ran#run]] – [[run#run]]" },
      { id: "say", t: "say – [[said#say]] – [[said#say]]" },
      { id: "see", t: "see – [[saw#see]] – [[seen#see]]" },
      { id: "send", t: "send – [[sent#send]] – [[sent#send]]" },
      { id: "set", t: "set – [[set#set]] – [[set#set]]" },
      { id: "sing", t: "sing – [[sang#sing]] – [[sung#sing]]" },
      { id: "sit", t: "sit – [[sat#sit]] – [[sat#sit]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "put", q: "Она положила книгу на стол.", s: "She put the book on the table." },
      { id: "read", q: "Я прочитал эту книгу.", s: "I read that book." },
      { id: "ride", q: "Он катался на велосипеде в парке.", s: "He rode his bike in the park." },
      { id: "run", q: "Дети бежали домой.", s: "The children ran home." },
      { id: "say", q: "Она сказала правду.", s: "She said the truth." },
      { id: "see", q: "Мы увидели радугу.", s: "We saw a rainbow." },
      { id: "send", q: "Я отправил письмо.", s: "I sent a letter." },
      { id: "set", q: "Они накрыли на стол.", s: "They set the table." },
      { id: "sing", q: "Хор спел песню.", s: "The choir sang a song." },
      { id: "sit", q: "Мы сидели в парке.", s: "We sat in the park." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "put", ru: "Я положил ключи на стол.", en: "I put the keys on the table.", key: "put" },
      { id: "ride", ru: "Он катался на лошади в субботу.", en: "He rode a horse on Saturday.", key: "rode" },
      { id: "run", ru: "Мы бежали очень быстро.", en: "We ran very fast.", key: "ran" },
      { id: "say", ru: "Она сказала, что всё в порядке.", en: "She said everything was fine.", key: "said" },
      { id: "see", ru: "Я видел этот фильм раньше.", en: "I saw this film before.", key: "saw" },
      { id: "send", ru: "Он отправил посылку вчера.", en: "He sent a parcel yesterday.", key: "sent" },
      { id: "sing", ru: "Она спела красивую песню.", en: "She sang a beautiful song.", key: "sang" },
      { id: "sit", ru: "Мы сидели у окна.", en: "We sat by the window.", key: "sat" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
