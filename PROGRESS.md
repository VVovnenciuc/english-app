# VV English — progres

Aplicație Android „VV English” (com.vvlearn.english), engleză A1→C1 pentru vorbitori de română. Bază: motorul din `deutsch-app`, portat cu script și adaptat la engleză.

## Etape
| # | Etapă | Stare | Versiune |
|---|---|---|---|
| 1 | Motor adaptat + A1 complet | ✅ gata | 1.0.1 |
| 2 | A2 | ○ | 1.0.2 |
| 3 | B1 | ○ | |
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

## Convenții de conținut
- Vocabular: `engleză|pos, forme|română|ex|exRo|ex2|ex2Ro`; `#Temă` = temă; pos: n, v, adj, adv, prep, pron, conj, num, det, excl, phr, mod; forme: `pl. X`, `unc`, `pl`, `v, went, gone`.
- Capitolele leagă temele de vocabular (după nume) și lecțiile; fiecare lecție într-un singur capitol, fiecare temă a nivelului într-un capitol.
- Un nivel nou: fișiere `vocab_a2*.js`, `grammar_a2*.js`, `texts_a2.js`, capitole k-a2-*, scriere w-a2-*, phrasal verbs cu level 'A2'; în `data/index.js` se adaugă importurile și `LEVELS` (lessons/vocab: true).
- Exemple generice (persoane din țări diferite), nepersonalizate.

## Build / release
- `.github/workflows/build-apk.yml`: push → teste; tag `v*` sau „Run workflow” → APK semnat + Release „VV English X”. versionCode = major·10000 + minor·100 + patch.
- Semnare: doar din GitHub Secrets (`SIGNING.md`).

## Următorul pas
Etapa 2 (A2): vocabular A2 (zi cu zi + IT), 20 lecții A2 (Present Perfect vs Past Simple, will/going to, Past Continuous, comparative, modale, used to…), capitole k-a2-1…10, texte, scriere, phrasal verbs A2. Versiune 1.0.2.
