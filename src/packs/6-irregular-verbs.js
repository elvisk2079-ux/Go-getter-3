// TITLE: Irregular Verbs — find to hear
// EYEBROW: «Чемоданчик учителя английского» · Неправильные глаголы · find – hear
// SUB: 10 глаголов: find, fly, forget, get, give, go, grow, hang, have, hear. Карточки с тремя формами и озвучкой, потом много заданий: выбираем, пишем формы, собираем предложения, переводим.
// BOARD: Твои глаголы
// HOME: index.html
const META = { ls: "gg3-irregular-find-hear" };
const P = [
  { id: "find", phrase: "find – found – found", ru: "находить", past: "found", say: "find, found, found" },
  { id: "fly", phrase: "fly – flew – flown", ru: "летать", past: "flew", say: "fly, flew, flown" },
  { id: "forget", phrase: "forget – forgot – forgotten", ru: "забывать", past: "forgot", say: "forget, forgot, forgotten" },
  { id: "get", phrase: "get – got – got", ru: "получать, доставать", past: "got", say: "get, got, got" },
  { id: "give", phrase: "give – gave – given", ru: "давать", past: "gave", say: "give, gave, given" },
  { id: "go", phrase: "go – went – gone", ru: "идти, ехать", past: "went", say: "go, went, gone" },
  { id: "grow", phrase: "grow – grew – grown", ru: "расти", past: "grew", say: "grow, grew, grown" },
  { id: "hang", phrase: "hang – hung – hung", ru: "вешать", past: "hung", say: "hang, hung, hung" },
  { id: "have", phrase: "have – had – had", ru: "иметь", past: "had", say: "have, had, had" },
  { id: "hear", phrase: "hear – heard – heard", ru: "слышать", past: "heard", say: "hear, heard, heard" }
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
      { id: "find", t: "Yesterday I {{*found|find|founded#find}} my keys under the sofa." },
      { id: "fly", t: "We {{*flew|fly|flyed#fly}} to London last summer." },
      { id: "forget", t: "She {{*forgot|forget|forgetted#forget}} her umbrella at school." },
      { id: "get", t: "He {{*got|get|getted#get}} a new bike for his birthday." },
      { id: "give", t: "They {{*gave|give|gived#give}} me a present last Christmas." },
      { id: "go", t: "We {{*went|go|goed#go}} to the cinema on Saturday." },
      { id: "grow", t: "This tree {{*grew|grow|growed#grow}} very fast last year." },
      { id: "hang", t: "She {{*hung|hang|hanged#hang}} her coat on the hook." },
      { id: "have", t: "I {{*had|have|haved#have}} a great time at the party." },
      { id: "hear", t: "We {{*heard|hear|heared#hear}} a strange noise in the night." }
    ] },
  { type: "gaps", title: "Напиши 2-ю и 3-ю формы", short: "Формы", instr: "Напиши Past Simple и Past Participle для каждого глагола.",
    items: [
      { id: "find", t: "find – [[found#find]] – [[found#find]]" },
      { id: "fly", t: "fly – [[flew#fly]] – [[flown#fly]]" },
      { id: "forget", t: "forget – [[forgot#forget]] – [[forgotten#forget]]" },
      { id: "get", t: "get – [[got#get]] – [[got#get]]" },
      { id: "give", t: "give – [[gave#give]] – [[given#give]]" },
      { id: "go", t: "go – [[went#go]] – [[gone#go]]" },
      { id: "grow", t: "grow – [[grew#grow]] – [[grown#grow]]" },
      { id: "hang", t: "hang – [[hung#hang]] – [[hung#hang]]" },
      { id: "have", t: "have – [[had#have]] – [[had#have]]" },
      { id: "hear", t: "hear – [[heard#hear]] – [[heard#hear]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Предложения", instr: "Нажимай на слова по порядку, чтобы получилось предложение в Past Simple.",
    items: [
      { id: "find", q: "Я нашёл свой телефон.", s: "I found my phone." },
      { id: "fly", q: "Птицы улетели на юг.", s: "The birds flew south." },
      { id: "forget", q: "Он забыл свой зонт.", s: "He forgot his umbrella." },
      { id: "get", q: "Она получила письмо утром.", s: "She got a letter in the morning." },
      { id: "give", q: "Мы подарили ей цветы.", s: "We gave her some flowers." },
      { id: "go", q: "Вчера мы ходили в кино.", s: "We went to the cinema yesterday." },
      { id: "grow", q: "Это дерево выросло очень быстро.", s: "This tree grew very fast." },
      { id: "hang", q: "Она повесила куртку на крючок.", s: "She hung her coat on the hook." },
      { id: "have", q: "У меня была собака.", s: "I had a dog." },
      { id: "hear", q: "Мы услышали странный шум.", s: "We heard a strange noise." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — правильная форма глагола.",
    items: [
      { id: "find", ru: "Я нашёл свои ключи.", en: "I found my keys.", key: "found" },
      { id: "fly", ru: "Самолёт улетел рано утром.", en: "The plane flew early in the morning.", key: "flew" },
      { id: "forget", ru: "Я забыл сделать домашнее задание.", en: "I forgot to do my homework.", key: "forgot" },
      { id: "get", ru: "Я получил хорошую оценку.", en: "I got a good mark.", key: "got" },
      { id: "give", ru: "Она подарила мне книгу.", en: "She gave me a book.", key: "gave" },
      { id: "go", ru: "Мы ходили в парк в субботу.", en: "We went to the park on Saturday.", key: "went" },
      { id: "grow", ru: "Моя сестра быстро выросла.", en: "My sister grew up quickly.", key: "grew" },
      { id: "hear", ru: "Я услышал хорошие новости.", en: "I heard good news.", key: "heard" }
    ] },
  { type: "ru2en", title: "Переведи с русского", short: "RU → EN", instr: "Прочитай перевод и выбери нужный глагол со всеми формами." }
];
