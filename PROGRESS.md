# VV English — progres

Aplicație Android „VV English” (com.vvlearn.english), engleză A1→C1 pentru vorbitori de română. Bază: motorul din `deutsch-app`, portat cu script și adaptat la engleză.

## Etape
| # | Etapă | Stare | Versiune |
|---|---|---|---|
| 1 | Motor adaptat + A1 complet | ✅ gata | 1.0.1 |
| 2 | A2 | ✅ gata | 1.0.2 |
| 3 | B1 | ✅ gata | 1.0.3 |
| 4 | B2 | ○ | |
| 5 | C1 | ○ | |
| 6 | Examene Cambridge (A2 Key, B1 Preliminary, B2 First, C1 Advanced) + test de plasare | ○ | |
| 7 | Capcane RO→EN, cultură UK/US, pronunție | ○ | |
| 8 | Vorbire (role-play, Speaking) + finisare | ○ | |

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

## Convenții de conținut
- Vocabular: `engleză|pos, forme|română|ex|exRo|ex2|ex2Ro`; `#Temă` = temă; pos: n, v, adj, adv, prep, pron, conj, num, det, excl, phr, mod; forme: `pl. X`, `unc`, `pl`, `v, went, gone`.
- Capitolele leagă temele de vocabular (după nume) și lecțiile; fiecare lecție într-un singur capitol, fiecare temă a nivelului într-un capitol.
- Un nivel nou: fișiere `vocab_a2*.js`, `grammar_a2*.js`, `texts_a2.js`, capitole k-a2-*, scriere w-a2-*, phrasal verbs cu level 'A2'; în `data/index.js` se adaugă importurile și `LEVELS` (lessons/vocab: true).
- Exemple generice (persoane din țări diferite), nepersonalizate.

## Build / release
- `.github/workflows/build-apk.yml`: push → teste; tag `v*` sau „Run workflow” → APK semnat + Release „VV English X”. versionCode = major·10000 + minor·100 + patch.
- Semnare: doar din GitHub Secrets (`SIGNING.md`).

## Următorul pas
Etapa 4 (B2): vocabular B2 (zi cu zi + IT, fără repetări — verifică cu `WORDS` existente), 20 lecții B2 (mixed conditionals, Future Continuous/Perfect, inversiune, cleft sentences, participle clauses, modale avansate, verbe + prepoziții, phrasal verbs avansate, collocations, reported speech avansat, articole avansate…), capitole k-b2-*, texte, scriere (140–190 cuvinte, ca la B2 First), phrasal verbs B2. Versiune 1.0.4.
