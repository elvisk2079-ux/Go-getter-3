# Go Getter 3

Interactive vocabulary trainers for *Go Getter 3* (grade 5): picture flashcards with Russian translations and audio, then many drills with instant checking — listening, translation, sentences, spelling.

Site: https://elvisk2079-ux.github.io/Go-getter-3/

- Shops — shops, things you can buy, describing shops (too / not … enough / as … as)
- Holidays — going on holiday: explore a city, go camping/cycling/hiking, boat/day trip, guided tour, snorkelling, beach, local food (8 games: flashcards with audio, memory, matching, gap-fill, quiz, word order, listening, speed round)
- I Didn't Know That (стр. 36) — 19 idioms/phrases from the Nicholses' holiday story, split into two parts with a hub page (`story36.html`): Part 1 (10 words, `story36-part1.html`), Part 2 (9 words, `story36-part2.html`), and all 19 together for review (`story36-all.html`). Each part: flashcards + 8 drills (match, listen, meaning quiz, gap-fill, word order, translate, true/false, word-or-phrase sort), built via the engine from `src/packs/4-story36-part1.js` / `-part2.js` / `-all.js`.
- Christmas Words — 26 winter/Christmas-market words and phrases (not from the textbook itself), split into two parts with a hub page (`christmas-words.html`): Part 1 (13 words, `christmas-words-part1.html`), Part 2 (13 words + the f/fe → ves plural rule, `christmas-words-part2.html`), and all 26 together for review (`christmas-words-all.html`). Each part: flashcards + 8 drills (match, listen, meaning quiz, gap-fill, word order, translate, RU→EN choice, typed EN translation), built via the engine from `src/packs/5-christmas-words-part1.js` / `-part2.js` / `-all.js`.
- Irregular Verbs — the full standard list of 65 irregular verbs, split into sets of 10 (by alphabetical range), each with flashcards with audio for all three forms + 8 drills (match, listen, meaning quiz, choose the correct Past Simple form in context, type the 2nd/3rd forms, word order, translate, RU→EN choice). One hub page to send to a student (`irregular.html`) links to all 7 sets:
  - be to cost (`irregular-be-cost.html`, `src/packs/7-irregular-be-cost.js`)
  - CUT–FEEL (`irregular-cut-feel.html`) — built separately, not via the pack engine
  - find to hear (`irregular-verbs.html`, `src/packs/6-irregular-verbs.js`)
  - keep to pay (`irregular-keep-pay.html`, `src/packs/8-irregular-keep-pay.js`)
  - put to sit (`irregular-put-sit.html`, `src/packs/9-irregular-put-sit.js`)
  - sleep to throw (`irregular-sleep-throw.html`, `src/packs/10-irregular-sleep-throw.js`)
  - understand to write (5 verbs, `irregular-understand-write.html`, `src/packs/11-irregular-understand-write.js`)
- `src/` — sources and build scripts (`sh src/build_all.sh`)

Pictures: [Noto Emoji](https://github.com/googlefonts/noto-emoji) by Google, Apache License 2.0.
