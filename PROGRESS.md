# VV English — progres

Aplicație Android „VV English” (com.vvlearn.english), engleză A1→C1 pentru vorbitori de română. Bază: motorul din `deutsch-app`, portat cu script și adaptat la engleză.

## Etape
| # | Etapă | Stare | Versiune |
|---|---|---|---|
| 1 | Motor adaptat + A1 complet | ✅ gata | 1.0.1 |
| 2 | A2 | ✅ gata | 1.0.2 |
| 3 | B1 | ✅ gata | 1.0.3 |
| 4 | B2 | ✅ gata | 1.0.4 |
| 5 | C1 | ✅ gata | 1.0.5 |
| 6 | Examene Cambridge (A2 Key, B1 Preliminary, B2 First, C1 Advanced) + test de plasare | ✅ gata (release) | 1.0.6 |
| 7 | Capcane RO→EN, cultură UK/US, pronunție | ✅ gata (release) | 1.0.7 |
| 8 | Vorbire (role-play, Speaking, microfon) + finisare | ✅ gata (release) | 1.0.8 |

## Etapa 1 — ce există
- **Motor**: `www/js/` (din deutsch-app): FSRS, sesiunea zilei, curs pe capitole, antrenament, profesor AI, statistici, căutare, dicționar la atingere.
- **GB/US**: `variant.js` — marcaj `{GB|US}` în tot conținutul; se afișează varianta aleasă (prima pornire / Setări, schimbarea reîncarcă aplicația); verificarea acceptă ambele (`check.js`: ortografie GB↔US, contracții, a/an, majuscule, greșeli de tastare).
- **Timpuri** (`conj.js`): 15 timpuri (A1: Present Simple/Continuous, Past Simple, imperativ, going to), afirmativ + negativ, verbe de stare, pasiv.
- **Verbe**: `data/irregular.js` — 137 neregulate pe 12 grupuri de tipar + 69 regulate.
- **Antrenori englezești** (`data/trainers.js`): phrasal verbs (40 A1, SRS) în locul der/die/das; mini-antrenori a/an/the/–, in/on/at, ordinea adjectivelor.
- **Conținut A1**: 541 cuvinte (486 zi cu zi + 55 IT, 2 exemple fiecare), 20 lecții (261 exerciții), 10 capitole, 10 texte (citire/ascultare/dictare), 10 sarcini de scriere, 14 tabele.
- Secțiunile goale (examene, capcane, cultură, pronunție, role-play) sunt ascunse până la etapele lor.

## Etapa 2 — ce s-a adăugat (A2)
- **Vocabular A2**: 548 cuvinte (488 zi cu zi în `vocab_a2.js`, `vocab_a2b.js`, `vocab_a2c.js` + 60 IT în `vocab_it_a2.js`), 23 teme, 2 exemple fiecare; falși prieteni marcați în traducere (sensible, nervous, embarrassed, magazine, actually, eventually).
- **20 lecții A2** (`grammar_a2.js`, `grammar_a2b.js`, 260 exerciții): Past Simple neregulat + întrebări de subiect, Past Continuous, Present Perfect (experiențe; vs Past Simple; just/already/yet, for/since), viitor will/going to/Present Continuous, comparativ, superlativ, must/have to/mustn't/don't have to, should/could/might, used to, cantități (much/many, nenumărabile), adverbe + too/enough, -ing vs to, some-/any-/no- + reflexive, relative, condițional 0/1, make/do/get/have, So do I/Neither, pasiv.
- **10 capitole** k-a2-1…10, **10 texte** t-a2-*, **10 sarcini de scriere** w-a2-* (35–55 cuvinte).
- **Antrenori**: +40 phrasal verbs A2; mini-antrenori +32 exerciții A2 (articole cu nume geografice, prepoziții dependente, ordinea adjectivelor, -ed/-ing).
- **Tabele**: +7 (Present Perfect vs Past Simple, viitor, comparativ, modale, cantități, condițional 0/1, neregulate A2).
- Timpurile will / Past Continuous / Present Perfect / pasiv sunt legate de lecțiile A2 (`conj.js`).
- Testul verifică acum ca particula întreagă a unui phrasal verb să apară în `hl`.

## Etapa 3 — ce s-a adăugat (B1)
- **Vocabular B1**: 540 cuvinte (480 zi cu zi în `vocab_b1.js`, `vocab_b1b.js`, `vocab_b1c.js` + 60 IT în `vocab_it_b1.js`), 24 teme, 2 exemple fiecare, **niciun cuvânt repetat din A1/A2** (verificat cu script). Falși prieteni marcați: sensible, sympathetic, actually, eventually, magazine, library.
- **20 lecții B1** (`grammar_b1.js`, `grammar_b1b.js`, 260 exerciții): Present Perfect Continuous; PP simple vs continuous; Past Perfect; timpurile povestirii; used to / would / be-get used to; viitor (propoziții de timp, orare, be about to); condiționalele 2, 0-1-2 + unless/in case, 3; wish / if only; vorbirea indirectă (afirmații; întrebări și ordine); pasivul în toate timpurile; have something done; modale de deducție; modale în trecut (had to, could/was able to, should have); relative definitorii/explicative; gerunziu vs infinitiv (remember/stop/try…); question tags + întrebări indirecte; cuvinte de legătură (although/despite/however, so/such, in order to).
- **10 capitole** k-b1-1…10, **10 texte** t-b1-* (stil B1 Preliminary), **10 sarcini de scriere** w-b1-* (80–120 cuvinte).
- **Antrenori**: +40 phrasal verbs B1; mini-antrenori +32 exerciții B1 (articole: instrumente, the rich, munți; prepoziții dependente; ordinea adjectivelor, so/such, enough).
- **Tabele**: +11 (PP continuous, povestire, used to, condiționale 0–3, wish, vorbire indirectă, pasiv complet, modale B1, relative, -ing/to, cuvinte de legătură).
- `conj.js`: PP Continuous, Past Perfect, would, would have (acum B1) legate de lecțiile B1; pasivul și de b1-13.
- Teste noi: fiecare nivel cu capitole are ≥20 lecții și ≥500 cuvinte; forme verbale B1 verificate.

## Etapa 4 — ce s-a adăugat (B2)
- **Vocabular B2**: 543 cuvinte (483 zi cu zi în `vocab_b2.js`, `vocab_b2b.js`, `vocab_b2c.js` + 60 IT în `vocab_it_b2.js`: securitate, cloud, date/IA, management de proiect), 28 de teme, 2 exemple fiecare, **niciun cuvânt repetat din A1–B1** (verificat cu script; prima ciornă avea ~170 de duplicate).
- **20 lecții B2** (`grammar_b2.js`, `grammar_b2b.js`, 260 exerciții): Past Perfect Continuous; Future Continuous/Perfect; be about to/due to/bound to/likely to; condiționale mixte; alternative pentru if + inversiune condițională; wish/if only/I'd rather/it's time; deducții în trecut + needn't have; be supposed to/allowed to/had better; pasivul impersonal (is said to have); cauzative; verbe de raportare; relative avansate; propoziții participiale; inversiunea; cleft sentences; gerunziu/infinitiv avansat; articole și nenumărabile; comparații + cuantificatori; cuvinte de legătură B2; formarea cuvintelor.
- **10 capitole** k-b2-1…10, **10 texte** t-b2-* (stil B2 First), **10 sarcini de scriere** w-b2-* (140–190 cuvinte: articol, eseu, e-mail, poveste, raport, recenzie).
- **Antrenori**: +40 phrasal verbs B2; mini-antrenori +32 exerciții B2. **Tabele**: +10 (viitor avansat, condiționale mixte, modale trecut, pasiv impersonal/cauzativ, verbe de raportare, participiale, inversiune, cleft, linkers, formarea cuvintelor).
- `conj.js`: Future Continuous/Perfect legate de b2-02; pasivul și de b2-09.
- Marcajul `{GB|US}` pus automat cu `/tmp`-scriptul gbus (lista de cuvinte GB→US); **tabelele nu trec prin localize** → în `tables.js` fără marcaj.

## Etapa 5 — ce s-a adăugat (C1)
- **Vocabular C1**: 540 cuvinte (480 zi cu zi în `vocab_c1.js`, `vocab_c1b.js`, `vocab_c1c.js` + 60 IT în `vocab_it_c1.js`: arhitectură software, IA avansată, DevOps/fiabilitate, etică digitală), 28 de teme (inclusiv adjective nuanțate, verbe formale, idiomuri, legături formale, adverbe, colocații), 2 exemple fiecare, **niciun cuvânt repetat din A1–B2** (verificat cu script).
- **20 lecții C1** (`grammar_c1.js`, `grammar_c1b.js`, 260 exerciții): nuanțele timpurilor; will/would/used to/tend to; modale nuanțate; hedging; subjunctiv; condiționale avansate (Should you…, Had I…, but for); inversiunea avansată; cleft + fronting; emfază; elipsă și substituție; nominalizare; pasiv avansat; construcții participiale/absolute; relative avansate; structuri verbale (I'd rather you did, it's high time); comparații avansate; concesie și legături formale; colocații; idiomuri/binomiale; formarea cuvintelor avansată.
- **10 capitole** k-c1-1…10, **10 texte** t-c1-* (stil C1 Advanced: articol, interviu, eseu, podcast, recenzie, prelegere, extras de carte), **10 sarcini de scriere** w-c1-* (220–260 cuvinte: eseu, propunere, raport, scrisoare, recenzie, articol).
- **Antrenori**: +40 phrasal verbs C1; mini-antrenori +32 exerciții C1. **Tabele**: +12 (timpuri, obiceiuri, modale, hedging, subjunctiv, inversiune, emfază/elipsă, nominalizare, participiale, relative, legături, colocații).
- `conj.js`: pasivul legat și de c1-12; `app.js`: nivelul implicit după ultima lecție = C1.
- Script de verificare folosit (în /tmp, nu în repo): duplicate față de lista `cut -d'|' -f1` din vocab_* + căutare de ortografie GB nemarcată (-ise, -our, centre, cancelled…).

## Etapa 6 — ce s-a adăugat (examene)
- **Simulări Cambridge** în `exam_a2.js`, `exam_b1.js`, `exam_b2.js`, `exam_c1.js` (adunate în `exams.js`): A2 Key (60 min), B1 Preliminary (75), B2 First (90), C1 Advanced (100). Fiecare: 3 texte Reading (anunțuri/texte multiple/articol/extras), 2 Listening (ascultare de 2 ori), 14–16 exerciții **Use of English** în formatul examenului (`use`: multiple-choice cloze, open cloze; de la B2 și word formation + key word transformation) + 6 gramatică din lecții + 6 vocabular, **Writing** cu text model (e-mail 25–45 / 80–110, eseu 140–190 / 220–260).
- `app.js`: `examUseItems()`; Use of English = exercițiile de examen + gramatică/vocabular amestecate; testul de plasare ia acum și 2 exerciții de examen pe nivel (A2–C1). Secțiunea „Examen și test de plasare” apare acum în Antrenament și „Examenul de nivel” în fiecare nivel A2–C1.
- Teste noi: ≥12 exerciții `use`/examen, mc cu răspunsul printre opțiuni, key word transformation conține cuvântul-cheie, ≥3 Reading + 2 Listening, model de scriere în limitele de lungime, toate cele 4 examene prezente.
- Formatul unui exercițiu de examen: `{ t: 'type'|'mc', part, q (HTML permis: <br>, <b>), a: [...], opts?, ex? }`; texte ca în `texts_*.js` dar fără `ch`/`dict`, id-uri `x-<nivel>-r1/l1`.

## Etapa 7 — ce s-a adăugat (capcane, cultură, pronunție)
- **Capcane RO→EN** (`traps.js`): 46 de falși prieteni (`{en, right, wrong, instead, ex, exRo, src}`: actual, actually, eventually, sensible, library, magazine, sympathetic, agenda, fabric, lecture, camera, pretend, nervous…) + 12 lecții de greșeli tipice (106 exerciții): I am agree/be vs have, since 5 years, informations/nenumărabile, make/do, prepoziții traduse literal, articole, întrebări și dubla negație, if/when + prezent, say/tell-borrow/lend-learn/teach, posesivul, expresii traduse literal, adjectiv/adverb.
- **Cultură** (`culture.js`): 12 teme UK/US (politețe britanică, small talk și bacșiș în SUA, viața în UK/SUA, bani-măsuri-date-ore, sărbători UK/US, muncă: CV/interviu/e-mail, școală, țări și instituții, mâncare/restaurant, transport) cu 77 de întrebări + 60 de cuvinte UK·US (REGIONAL).
- **Pronunție** (`pronunciation.js`): 11 lecții (th, w/v, ship/sheep + u lung/scurt, æ/e/ʌ, schwa + forme slabe, accentul cuvântului, -ed, -s, litere mute, h și ng, UK vs US), 41 de perechi minimale, 62 de exerciții.
- În lecții, `ul.ex` = rând citit cu voce (partea dinainte de „ — ” trebuie să fie engleză); listele explicative în română folosesc `<ul>` simplu.

## Etapa 8 — ce s-a adăugat (vorbire + finisare)
- **Role-play-uri** (`speaking.js`, `ROLEPLAYS`): 20 (4 pe nivel A1–C1): cafenea, prezentare, haine, drumul; hotel, medic, restaurant, chirie; interviu, reclamație, weekend, zbor anulat; mărire de salariu, vecin, dezbatere, incident IT; pitch la investitor, feedback dificil, interviu radio, mediere. AI-ul joacă rolul (`role`), la final evaluare strictă pe obiective.
- **Cambridge Speaking** (`SPEAKING`): 16 sarcini — A2 Key Part 1–2, B1 Preliminary Part 1–4, B2 First Part 1–4, C1 Advanced Part 1–4 (+1), fiecare cu puncte, fraze utile și răspuns-model.
- Ambele trec acum prin `localize` (importate din `data.js`), deci au marcaj `{GB|US}`.
- **Microfon / recunoaștere vocală**: plugin `@capacitor-community/speech-recognition@8` (permisiunea RECORD_AUDIO vine din manifestul pluginului; în browser: Web Speech API). `native.js`: `canListen()`, `listen()`, `stopListening()`. `speech.js`: `compareSpeech(țintă, variante)` — aliniere cuvânt cu cuvânt (contracții, numere, ortografie GB/US), scor 0–100.
  - Shadowing: 🎤 „Spune propoziția” → cuvintele înțelese verde/roșu + scor; media se vede în hub.
  - Pronunție: „Test de rostire” (10 cuvinte din perechile minimale; corect dacă se aude cuvântul, nu perechea lui; regula `ms`).
  - Dictare 🎤 în role-play, examen oral și chatul cu Profesorul AI.
- Finisare: T/F fals adăugat în t-a1-9; test UI cu microfon simulat (Playwright, `Object.defineProperty(window, 'SpeechRecognition', …)` — Chromium are deja API-ul real).
- Teste noi: role-play/sarcini complete (≥4 role-play pe nivel, ≥3 sarcini A2–C1, model ≥40 cuvinte, fără marcaj rămas), `compareSpeech`.

## 1.0.9 — Verifică vocabularul RO → EN
- Antrenament → „🔎 Verifică vocabularul RO → EN” (`vcheck.js` + `VocabCheck`/`VocabCheckRun` în `app.js`): apare cuvântul în română, scrii în engleză. Corect → „✓✓ Știu sigur” (known) sau „↻ Îl știu, dar vreau să-l repet” (intră în FSRS cu „Știu”); greșit / „Nu știu” → intră în FSRS cu „Nu știu” (la repetare curând). Sinonimele (alt cuvânt cu aceeași traducere) sunt „aproape corect”.
- Progres persistent în `state.vcheck` (id → {r:'ok'|'bad', n, err}); parcurgi nivelul în tranșe (10/20/50/100/toate), ordinea ca în manual sau aleatorie; apoi „Exersează doar necunoscutele” (greșelile revin în sesiune de max. 2 ori). Se poate lua de la capăt pe selecție.

## 1.0.10+ — completarea vocabularului până la țintele CEFR
- Ținte cumulate: A2 ≈1.300, B1 ≈2.200, B2 ≈3.700, C1 ≈5.000+ cuvinte. Fiecare completare într-un fișier nou `vocab_<nivel>d.js` (…`e`, `f`), importat imediat după fișierele nivelului în `VOCAB_SOURCES`; cuvintele intră în temele existente (aceleași nume) sau în teme noi adăugate în `topics` ale unui capitol.
- Candidații vin din lista de frecvență `wordfreq` (pip, în /tmp) minus cuvintele existente; script de verificare: duplicate față de toate `vocab_*`, format 7 câmpuri, ortografie GB nemarcată.
- **1.0.10 (A2)**: +230 cuvinte în `vocab_a2d.js` (teme noi: „Cuvinte frecvente (A2)”, „Adverbe și prepoziții (A2)”) → A2 = 778.
- **1.0.11 (B1)**: +491 cuvinte în `vocab_b1d.js`, `vocab_b1e.js`, `vocab_b1f.js` (teme noi: „Verbe frecvente (B1)”, „Muncă și economie (B1)”, „Cuvinte frecvente (B1)”, „Adverbe (B1)”) → B1 = 1.031.
- **1.0.12 (B2)**: +1.493 cuvinte în `vocab_b2d.js` … `vocab_b2o.js` (12 fișiere; teme noi „Verbe/Substantive/Adjective utile (B2) · N”, repartizate pe cele 10 capitole) → B2 = 2.036. Tot acum: ~35 de exemple vechi cu ortografie doar britanică au primit marcaj `{GB|US}` (script `gbfix`: doar câmpurile engleze 0/3/5, fără a schimba cuvântul-titlu, ca să rămână id-urile).
- **1.0.13 (C1)**: +2.339 cuvinte în `vocab_c1d.js` … `vocab_c1o.js` (12 fișiere; teme „Substantive/Verbe/Adjective și adverbe avansate (C1) · N” + „Societate, drept și știință (C1)”, câte 3 pe capitol în k-c1-1…10) → C1 ≈ 2.840; total aplicație 7.270 cuvinte (ținta cumulată ~7.000+ atinsă). Următorul pas: testul de plasare adaptiv.

## 1.0.14 — test de plasare adaptiv
- Bancă proprie: `www/data/placement.js` — 300 de întrebări (60/nivel A1→C1: 24 gramatică, 15 vocabular/colocații/phrasal/word formation, 12 citire pe 6 texte scurte, 9 ascultare citite de TTS). Fiecare întrebare are o „abilitate” (`SKILLS`) pentru punctele slabe; marcaj {GB|US} localizat în `data.js`.
- Motor: `www/js/placement.js` (fără UI, testat în node): θ pe scara A1=1…C1=5, model logistic cu ghicire, pas descrescător; tipurile după proporții 40/25/20/15; nivelul întrebării ≈ θ; start ~A2/B1; 35–50 întrebări, oprire când θ e stabil. Rezultat: nivel (floor θ), „aproape de” (fracție ≥ 0,6), puncte slabe la nivelul tău, ce lipsește pentru nivelul următor, puncte forte, % pe nivel; salvat în `state.placement`.
- UI: `Placement()` în app.js (variante + „Nu știu”, fără feedback, ascultare cu o singură reascultare). Simulare în teste: elev B1/C1/începător → nivelul corect în ≥60% din rulări.

## 1.0.15 — exerciții și exemple în plus, reguli de învățare, plan zilnic echilibrat
- **Conținut suplimentar pe lecții**: `www/data/extra_<nivel>.js` (format text, descris și citit în `js/extra.js`) — pentru fiecare dintre cele 100 de lecții: regula pe scurt + greșeala tipică (`l.gold`), 6 exemple (`l.examples`), 8 exerciții (`l.extra`, id `gx:<lecție>:<i>`, în `GITEM`). `lessonItems(l)` = de bază + suplimentare (folosit la test de capitol, antrenament țintit, examen, recapitulare). Marcaj {GB|US} permis.
- **Exersare suplimentară** (`LessonExtra`): 8 exerciții + 3 propoziții de construit + 2 dictări din exemple. La răspuns greșit apare regula pe scurt.
- **Recapitulare mixtă** (`MixedReview`): 14 exerciții din lecții diferite, fără numele regulii, + 6 cuvinte; propusă pe Azi o dată pe săptămână (`state.mixed`).
- **Plan zilnic**: pas nou „Vorbește” (shadowing); la 30 min se rotesc pe zile text / vorbire / scriere, la 60+ toate. Repetările vin în tranșe de 50; peste 60 restante cuvintele noi se înjumătățesc, peste 120 se opresc (`newWordsPlan`, setarea `smartNew`); după 100 de repetări pasul e considerat făcut.
- „Repetă gramatica” dă în ~50% din cazuri alt exercițiu pe aceeași regulă; exercițiile în context folosesc și a doua propoziție a cuvântului; repetarea cu tastare include propoziții.
- **Cum înveți eficient** (`data/tips.js`, `LearnTips`): 14 reguli de învățare, săptămâna-model, estimare de timp pe nivel; sfatul zilei pe Azi.
- Teste noi: regulă/6 exemple/8 exerciții la fiecare lecție, fără exerciții repetate, propoziția greșită din „Corectează” nu e acceptată ca răspuns.

## 1.0.16 — antrenor de colocații, al doilea text la fiecare capitol
- **Colocații**: `www/data/collocations.js` (182, A1→C1; format `[cheie] rest|ro|exemplu cu [forma]|exRo|3 variante greșite`, variantele la forma de bază, ca să nu trădeze răspunsul). `ColHub`/`ColRun` în app.js: carduri FSRS cu id `co:…`; prima dată alegere, la repetări scris în propoziție (`COL_ALSO` = alte răspunsuri acceptate). Intră și în Antrenament, Progres și exersarea țintită (`co`).
- **Texte**: `texts2_<nivel>.js` (50, id `t-<nivel>-<n>b`, citite de `parseTexts` din `js/extra.js`) → 100 de texte. Textul propus e întâi de la nivelul curent.
- Teste noi: minimum 2 texte pe capitol, colocații complete și fără marcaj rămas.

## 1.0.17 — vocabular general + domenii la alegere
- „Pachet zi cu zi / IT” a dispărut. **Vocabularul general** e mereu activ; fiecare utilizator bifează **domenii** (`www/data/domains.js`, 11: IT, medicină, afaceri, finanțe, drept, inginerie, construcții, turism, marketing, educație, logistică).
- Conținut: `www/data/domain_<id>.js` (formatul e descris în `domain_med.js`): `@B1` = nivel; `=a;b:n` = cuvinte din vocabularul general care țin și de domeniu; linia cu `*` = cuvânt nou, dar util tuturor (intră în general, tema „Cuvinte din mai multe domenii (nivel)”). Un domeniu are ~115–125 de cuvinte (IT 295).
- În cod: `w.dom` (specific unui domeniu sau null = general), `w.doms` (toate domeniile lui), `DOM_WORDS`; `js/domains.js`: `wordOn`, `inPack`, `tagOf`, `mixNew` (proporția `itShare`, domeniile alternează, nu depășesc nivelul curent, minimum A2).
- IT: A1–A2 și cuvintele uzuale de la B1+ sunt acum generale; capitolele nu mai conțin cuvinte de domeniu. Id-urile `it:…` au rămas, deci progresul și alegerea veche se păstrează (`settings.packs.it`).
- UI: Setări → Vocabular; Antrenament → „Vocabular pe domenii” (`DomainHub`/`DomainView`); alegere la prima pornire (`DomainChoice`), card pe Azi pentru cei vechi (`domAsked`).

## 1.0.18 — încurajări, prima pornire, „Despre aplicație”
- **Prima pornire** (în `Home()`, fiecare pas cu flagul lui în `settings`): `Welcome` (`welcomed`; cine are deja aplicația îl vede o dată) → `VariantChoice` → `DomainChoice` → `StartChoice` (`startAsked`: zero / test / explore) → `PlanChoice` (`planAsked`; ora = `remindHour`, locul = `planWhere`, activ = `planOn`).
- **„Despre aplicație”** (`About`): din ⚙ Setări și de pe Azi. Textele și contactul: `www/data/about.js`. `CONTACT.email` completat → sugestiile se trimit prin `mailto:`; gol → GitHub Issues.
- **Felicitări concrete** (`js/milestone.js` + `endScreen`): comparație cu data trecută și cu recordul, pasul următor (`next`), confetti la prima trecere; ecran de capitol („Acum poți”, statistici), examen (cea mai bună / slabă parte), plasare, `LevelDone` (din insigna de nivel, `game.party`). După o pauză, Azi arată cuvintele rămase, nu seria pierdută.
- Principiu: feedback concret, fără laude generale și fără puncte/insigne noi.

## 1.0.19 — sugestii pe email
- `CONTACT.email` = vv.apps.2027@gmail.com (adresa publică aleasă de Victor); butoanele din „Despre aplicație” deschid emailul.

## 1.0.20 — backup și restaurare prin fișier
- Setări → „Backup progres”: „Salvează în fișier” (Android: fereastra de salvare a sistemului, prin pluginul local `plugins/backup-file`; browser: descărcare) și „Restaurează din fișier” (`<input type="file">`). Confirmarea arată ce e în backup și ce e acum în aplicație.
- Fișierul: `{app, version, savedAt, state}`, fără cheia AI. `St.readBackup` acceptă și textul vechi (starea direct); lipirea textului a rămas într-o secțiune pliată.
- Pluginul are două apeluri (`createFile`, apoi `write`): datele mari nu au voie în apelul care deschide o activitate.

## 1.0.21 — traduceri mai clare, sfat schimbat la fiecare accesare
- **Traduceri**: toate cele 7.973 de cuvinte au fost recitite; ~1.050 au traducerea corectată sau completată. Regula: întâi cuvântul românesc uzual, apoi cel livresc; la cuvintele rare se adaugă un sinonim simplu sau o explicație scurtă („a fi falit, a nu avea niciun ban”). `,` = sinonime, `;` = alt sens.
- `vcheck.js`: două cuvinte sunt sinonime dacă au cel puțin o traducere comună (nu tot textul identic).
- **Azi**: sfatul se schimbă la fiecare deschidere a paginii (`state.tipN`, pe rând).
- **Backup**: conține toată starea, deci tot istoricul (verificat prin test); confirmarea arată și zilele de învățare.

## 1.0.22 — restaurarea din fișier, prin selectorul Android
- Victor a raportat că restaurarea din fișier nu merge pe telefon; aplicația spunea „nu e un backup… sau fișierul e incomplet”, deși fișierul era bun, deci WebView-ul i-a dat un conținut gol sau trunchiat (deducție, nereprodusă fără telefon). Eroarea spune acum câte caractere s-au citit. Alegerea și citirea fișierului trec acum prin plugin (`openFile`, ACTION_OPEN_DOCUMENT), nu prin `<input type="file">` din WebView; acesta rămâne pentru browser.
- Confirmarea e în pagină, nu în `confirm()`; orice eroare sau renunțare se vede sub butoane.
- Dacă Android închide aplicația în timpul alegerii, rezultatul e reluat la pornire (`appRestoredResult`).

## 1.0.23 — transcriere fonetică, a doua simulare Cambridge, verdict
- **Transcriere (IPA)** la toate cuvintele, britanică sau americană după setare: `www/data/ipa.js` (`w.ipa`), generat de `tools/ipa.py` din dicționarele misaki (Apache-2.0), cu espeak-ng pentru ce lipsește. **După orice cuvânt nou rulează `tools/ipa.py`** (pașii sunt în fișier); testul cade dacă un cuvânt n-are transcriere. Corecturile manuale: `FIX` din script. Se ascunde din Setări (`settings.ipa`).
- **A doua simulare** pe nivel: `exam2_<nivel>.js`. `EXAM_TESTS[nivel]` = lista simulărilor, `EXAMS[nivel]` = prima. Rezultatele au `test` (0/1; cele vechi, fără câmp, sunt simularea 1).
- **Verdict** (`readiness` din `milestone.js`, ecranul `ExamLevel`): media ultimului rezultat la fiecare simulare. Pregătit = ambele făcute, media ≥ 75% și fiecare parte ≥ 65%; sub 60% = încă nu. Speaking nu intră în calcul.

## 1.0.24 — lista completă de verbe neregulate
- `data/irregular.js`: de la 137 la 349 de verbe neregulate, 15 grupuri. Noi: `ed-n` (prove – proved – proven), `pref` (derivate și compuse: overtake, rewrite, babysit) și `rar` (literare / vechi: smite, beget). Verificate cu lexiconul din `lemminflect`; lăsate intenționat afară: verbele vulgare și cele cu -ed regulat, dar ortografie specială (panicked).
- La exersarea timpurilor nu intră `rar` și nici `pref` de la C1 (`forTenses` din `conj.js`).
- Test nou: orice verb neregulat din vocabular trebuie să fie în listă, cu aceleași forme.

## 1.0.25 — funcțiile din deutsch-app 2.0.13 (cerute de Victor pe 2026-12-24)
- **Vorbire**: înregistrare + ce s-a înțeles din ea (`plugins/voice-check`, `native.js`, `voiceBox` în app.js); `compareSpeech` dă `{score 0..1, heard, words, said}`. Dialoguri pe două voci (`dialogLines`, vocile A/B din Setări), „Joacă un rol”, „Ascultare pe drum”, „Vorbirea de azi”, întrebări orale (`data/oral.js`, 2 pe capitol), proba orală în simulări (nu intră în total). Româna e citită cu voce românească (`lang.js`).
- **Învățare**: modul de repetare la alegere + „Nu știu”; după o greșeală exercițiul revine în altă variantă (`pickVariant` în `gen.js`, `state.miss`); „Cuvinte de știut înainte”; recapitulare la 3 capitole; „Pot deja…” (`state.cando`).
- **Conținut**: `texts3_<nivel>.js` (50 de dialoguri → 150 de texte), `phrases2.js` (+150 de fraze), 125 de perechi minimale, sarcina `sp-a2-4`.
- **Aspect**: `js/look.js` + `css/look.css` (setările în `settings.look`, implicit `scene: '3d'`), seturi de pictograme `img/sets/*.json` (emoji fără desen → `LIKE` în look.js), rezerve `img/icons`. Orașe: Londra, Edinburgh, Cornwall, New York, San Francisco, Washington în `js/look/scene2d.js` (SVG) și `tools/scene3d.src.js` (three.js). După o schimbare în 3D: `npm i three esbuild` într-un folder temporar, apoi `esbuild scene3d.src.js --bundle --minify --format=esm --outfile=www/js/vendor/scene3d.js`.
- **Felicitări** doar la 7/30/100/365 de zile și la primul examen trecut (`support.js`, `data/cheers.js`). **Ko-fi pregătit, inactiv**: se pornește punând linkul în `KOFI` din `data/support.js`; codurile în clar nu stau în repo.
- Mesajul de bun venit de la prima pornire a fost scos; povestea e doar în „Despre aplicație”.
- Teste UI: se adaugă la app.js, prin `page.route`, un `window.__go = (n, ...a) => go(eval(n), ...a)` și se parcurg toate ecranele.

## 1.0.26 — ascultarea din testul de plasare, mai rară și mai clară (cerută de Victor pe 2026-12-25)
- `testSpeech` (speech.js) + `sayTest` (app.js): viteză pe nivel (A1 0,65 … C1 0,85, fără să treacă de cea din Setări), pauză între propoziții, 0,9 s înainte de prima redare; „Din nou” și „🐢 Mai rar”, câte o dată; probă de sunet înainte de test. Folosește Vocea 1, dacă e aleasă în Setări.
- Reparat: pe Android toate vocile aveau același nume în Setări, deci alegerea vocii nu avea efect (`englishVoices` folosește acum `voiceURI`).

## Convenții de conținut
- Vocabular: `engleză|pos, forme|română|ex|exRo|ex2|ex2Ro`; `#Temă` = temă; pos: n, v, adj, adv, prep, pron, conj, num, det, excl, phr, mod; forme: `pl. X`, `unc`, `pl`, `v, went, gone`.
- Capitolele leagă temele de vocabular (după nume) și lecțiile; fiecare lecție într-un singur capitol, fiecare temă a nivelului într-un capitol.
- Un nivel nou: fișiere `vocab_a2*.js`, `grammar_a2*.js`, `texts_a2.js`, capitole k-a2-*, scriere w-a2-*, phrasal verbs cu level 'A2'; în `data/index.js` se adaugă importurile și `LEVELS` (lessons/vocab: true).
- Exemple generice (persoane din țări diferite), nepersonalizate.

## Build / release
- `.github/workflows/build-apk.yml`: push → teste; tag `v*` sau „Run workflow” → APK semnat + Release „VV English X”. versionCode = major·10000 + minor·100 + patch.
- Semnare: doar din GitHub Secrets (`SIGNING.md`).

## Următorul pas
Toate cele 8 etape sunt gata (1.0.8). Idei pentru versiuni viitoare: mai multe role-play-uri/sarcini Speaking, evaluarea pronunției direct din audio, mai multe texte de ascultare.
