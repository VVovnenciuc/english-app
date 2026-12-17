// Lecții de gramatică B1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b1-01', level: 'B1', title: 'Present Perfect Continuous', sub: 'I\'ve been waiting for an hour · How long have you been…?',
  sections: [
    { h: 'Forma', html: `<p><b>have / has been + verb-ing</b> = o acțiune care a început în trecut și <b>continuă</b> (sau abia s-a terminat).</p>
<table><tr><th></th><th>Afirmativ</th><th>Negativ</th><th>Întrebare</th></tr>
<tr><td>I / you / we / they</td><td>have been working</td><td>haven't been working</td><td>Have you been working?</td></tr>
<tr><td>he / she / it</td><td>has been working</td><td>hasn't been working</td><td>Has she been working?</td></tr></table>
<ul class="ex"><li>I've been learning English for two years. — Învăț engleză de doi ani.</li><li>How long have you been waiting? — De cât timp aștepți?</li></ul>
<div class="tip">Româna spune „<b>învăț de</b> doi ani” (prezent). Engleza <b>nu</b> folosește prezentul aici: greșit <s>I learn English since two years</s>. Corect: <b>I've been learning English for two years.</b></div>` },
    { h: 'for și since', html: `<ul class="ex"><li><b>for</b> + o perioadă: for ten minutes, for three weeks, for ages</li><li><b>since</b> + punctul de început: since Monday, since 2019, since I was a child</li></ul>
<div class="note">„De când…?” = <b>How long…?</b> — nu <s>Since when…?</s> (sună agresiv: „de când, mă rog?”).</div>` },
    { h: 'Rezultatul vizibil al unei activități', html: `<p>Folosim forma continuă și pentru o activitate care tocmai s-a încheiat și are urme vizibile:</p>
<ul class="ex"><li>Your eyes are red. Have you been crying? — Ai ochii roșii. Ai plâns?</li><li>I'm tired because I've been running. — Sunt obosit pentru că am alergat.</li></ul>
<p>Verbele de stare (know, like, have = a avea, believe…) <b>nu</b> stau la forma continuă: <i>I've <b>known</b> her for years</i> (nu <s>I've been knowing</s>).</p>` },
  ],
  exercises: [
    T("Completează: I ___ (wait) for the bus for twenty minutes.", ["have been waiting", "'ve been waiting"]),
    T("Completează: She ___ (work) here since 2020.", ["has been working", "'s been working"]),
    T("Completează (negativ): They ___ (not / sleep) well lately.", ["haven't been sleeping", "have not been sleeping"]),
    T("Completează întrebarea: How long ___ you been learning English?", "have"),
    T("Completează cu for sau since: I've been living here ___ March.", "since"),
    T("Completează cu for sau since: He's been driving ___ six hours.", "for"),
    M("Cum spui „Lucrez aici de trei ani.”?", ["I've been working here for three years.", "I work here since three years.", "I'm working here for three years."], "I've been working here for three years."),
    M("Your hands are dirty. What ___?", ["have you been doing", "do you do", "had you done"], "have you been doing"),
    M("I ___ him for ten years.", ["have known", "have been knowing", "know"], "have known", "know = verb de stare."),
    M("Întrebarea corectă pentru „De când locuiești aici?”:", ["How long have you been living here?", "Since when do you live here?", "How long do you live here?"], "How long have you been living here?"),
    M("It ___ all day. The streets are wet.", ["has been raining", "is raining since", "rains"], "has been raining"),
    M("She's out of breath because she ___.", ["has been running", "runs", "had run"], "has been running"),
    O("Ordonează: been / have / how / you / long / waiting / ?", "How long have you been waiting?"),
  ],
},
{
  id: 'b1-02', level: 'B1', title: 'Present Perfect: simplu sau continuu?', sub: 'I\'ve read / I\'ve been reading · rezultat sau activitate',
  sections: [
    { h: 'Rezultat sau activitate?', html: `<table><tr><th>Present Perfect Simple</th><th>Present Perfect Continuous</th></tr>
<tr><td><b>rezultatul</b>, cât s-a terminat</td><td><b>activitatea</b>, cât a durat</td></tr>
<tr><td>I've written three emails.</td><td>I've been writing emails all morning.</td></tr>
<tr><td>She's painted the kitchen. (e gata)</td><td>She's been painting the kitchen. (poate nu e gata)</td></tr>
<tr><td>How many…? (câte)</td><td>How long…? (cât timp)</td></tr></table>
<div class="tip">Cu un număr sau o cantitate (three emails, two books, ten kilometres) folosim <b>forma simplă</b>.</div>` },
    { h: 'Când ambele sunt posibile', html: `<p>Cu verbe ca <i>live, work, study, teach</i> + for/since, diferența e mică:</p>
<ul class="ex"><li>I've lived here for five years. = I've been living here for five years.</li></ul>
<p>Forma continuă sugerează uneori ceva temporar: <i>I've been staying with a friend this week.</i></p>` },
    { h: 'Acțiuni repetate', html: `<p>Forma continuă descrie și acțiuni repetate până acum:</p>
<ul class="ex"><li>She's been calling you all day! — Te-a tot sunat toată ziua!</li><li>I've been going to the gym a lot recently. — Merg des la sală în ultima vreme.</li></ul>` },
  ],
  exercises: [
    T("Completează (simplu sau continuu): I ___ (read) three books this month.", ["have read", "'ve read"]),
    T("Completează: I ___ (read) this book all afternoon, but I haven't finished.", ["have been reading", "'ve been reading"]),
    T("Completează: How many cups of coffee ___ you had today?", "have"),
    M("She ___ the whole report. Here it is!", ["has written", "has been writing", "was writing"], "has written", "Rezultat terminat."),
    M("We ___ for hours. Can we stop for a break?", ["have been walking", "have walked", "walk"], "have been walking"),
    M("How long ___ for this company?", ["have you been working", "are you working", "did you work"], "have you been working"),
    M("I ___ ten kilometres today.", ["have run", "have been running", "am running"], "have run", "Cantitate → formă simplă."),
    M("Sorry I'm late! ___ long?", ["Have you been waiting", "Do you wait", "Are you waiting since"], "Have you been waiting"),
    M("He ___ his keys. He can't get in.", ["has lost", "has been losing", "lost since"], "has lost"),
    M("They ___ the same car for twenty years.", ["have had", "have been having", "have"], "have had", "have = a avea (stare)."),
    M("My phone ___ all morning. Who is it?", ["has been ringing", "has rung", "rings"], "has been ringing"),
    T("Completează: Look! I ___ (finish) the puzzle!", ["have finished", "'ve finished"]),
    O("Ordonează: you / have / emails / how / sent / many / ?", "How many emails have you sent?"),
  ],
},
{
  id: 'b1-03', level: 'B1', title: 'Past Perfect', sub: 'had + participiu · trecutul dinaintea trecutului',
  sections: [
    { h: 'Forma și sensul', html: `<p><b>had + participiul trecut</b> (V3) = o acțiune petrecută <b>înaintea</b> altei acțiuni din trecut. Corespunde cu mai-mult-ca-perfectul românesc („plecase”, „terminasem”).</p>
<ul class="ex"><li>When I arrived, the train <b>had left</b>. — Când am ajuns, trenul plecase.</li><li>She was nervous because she <b>hadn't flown</b> before. — Avea emoții pentru că nu mai zburase.</li></ul>
<p>Aceeași formă pentru toate persoanele: I/you/he/we/they <b>had gone</b> (I'd gone). Negativ: <b>hadn't</b>. Întrebare: <b>Had</b> you <b>met</b> him before?</p>` },
    { h: 'Past Simple sau Past Perfect?', html: `<ul class="ex"><li>When I got home, Ana <b>cooked</b> dinner. — Am ajuns, apoi Ana a gătit.</li><li>When I got home, Ana <b>had cooked</b> dinner. — Când am ajuns, cina era deja gata.</li></ul>
<p>Cu <b>after, before, as soon as</b> ordinea e deja clară, așa că Past Simple e adesea suficient: <i>After I finished, I went home.</i></p>
<div class="note">Contracția <b>'d</b> poate fi <i>had</i> sau <i>would</i>: <i>I'd seen</i> (had) · <i>I'd go</i> (would). După 'd urmează participiul → had.</div>` },
    { h: 'by the time, already, never … before', html: `<ul class="ex"><li><b>By the time</b> we arrived, the film had started. — Până am ajuns noi, filmul începuse.</li><li>I had <b>never</b> seen snow <b>before</b> I moved to Canada.</li><li>They had <b>already</b> eaten.</li></ul>` },
  ],
  exercises: [
    T("Completează: When we got to the station, the train ___ (leave).", ["had left", "'d left"]),
    T("Completează: She was hungry because she ___ (not / eat) all day.", ["hadn't eaten", "had not eaten"]),
    T("Completează: I ___ (never / see) the sea before that trip.", "had never seen"),
    T("Completează întrebarea: ___ you met him before the party?", "Had"),
    M("By the time the police arrived, the thief ___.", ["had escaped", "escaped", "has escaped"], "had escaped"),
    M("„Când a sunat, eu deja plecasem.”", ["When she called, I had already left.", "When she called, I already left.", "When she had called, I left already."], "When she called, I had already left."),
    M("I didn't recognise him because he ___ a beard.", ["had grown", "has grown", "grows"], "had grown"),
    M("In „I'd finished”, 'd = ?", ["had", "would", "did"], "had", "După 'd vine participiul (finished) → had."),
    M("After she ___ the letter, she posted it.", ["had written", "has written", "writes"], "had written"),
    M("The match ___ when we turned on the TV, so we saw the whole game.", ["hadn't started", "had finished", "has started"], "hadn't started"),
    M("He was nervous. He ___ in public before.", ["had never spoken", "never spoke", "has never spoken"], "had never spoken"),
    T("Completează: They were tired because they ___ (walk) for hours.", ["had walked", "had been walking", "'d walked"]),
    O("Ordonează: already / film / had / the / started", "The film had already started."),
  ],
},
{
  id: 'b1-04', level: 'B1', title: 'Timpurile povestirii', sub: 'Past Simple + Past Continuous + Past Perfect',
  sections: [
    { h: 'Trei timpuri, trei roluri', html: `<table><tr><th>Timp</th><th>Rol în poveste</th><th>Exemplu</th></tr>
<tr><td>Past Simple</td><td>evenimentele principale, în ordine</td><td>She opened the door and screamed.</td></tr>
<tr><td>Past Continuous</td><td>fundalul, ce era în desfășurare</td><td>It was raining and the wind was blowing.</td></tr>
<tr><td>Past Perfect</td><td>ce se întâmplase înainte</td><td>Someone had broken the window.</td></tr></table>
<ul class="ex"><li>It <b>was getting</b> dark. Tom <b>was walking</b> home when he <b>noticed</b> that someone <b>had left</b> the shop door open.</li></ul>` },
    { h: 'Past Perfect Continuous (pe scurt)', html: `<p><b>had been + -ing</b> = o activitate care durase până la un moment din trecut:</p>
<ul class="ex"><li>She was tired because she <b>had been working</b> all night. — Era obosită pentru că lucrase toată noaptea.</li><li>We had been waiting for an hour when the bus finally came.</li></ul>` },
    { h: 'Cuvinte de legătură în povești', html: `<p><b>at first</b> (la început) · <b>then / after that</b> · <b>suddenly</b> · <b>meanwhile</b> (între timp) · <b>in the end</b> (până la urmă) · <b>eventually</b> (în cele din urmă) · <b>as soon as</b> · <b>while</b></p>
<div class="note"><b>At the end</b> = la sfârșitul (a ceva): at the end of the film. <b>In the end</b> = în final, până la urmă.</div>` },
  ],
  exercises: [
    T("Completează: While I ___ (cook), the phone rang.", "was cooking"),
    T("Completează: When I arrived, everyone ___ (go) home. The party was over.", ["had gone", "'d gone"]),
    T("Completează: She ___ (wake) up, got dressed and left.", "woke"),
    M("The sun ___ and the birds were singing.", ["was shining", "had shone", "shone suddenly"], "was shining", "Fundal → Past Continuous."),
    M("He was angry because someone ___ his bike.", ["had stolen", "was stealing", "has stolen"], "had stolen"),
    M("I ___ along the beach when I found a bottle with a message.", ["was walking", "had walked", "walked"], "was walking"),
    M("They were exhausted. They ___ all day.", ["had been driving", "drove", "were driving"], "had been driving"),
    M("___, we found the hotel. (până la urmă)", ["In the end", "At the end", "At last end"], "In the end"),
    M("Alege povestea logică:", ["When I got to the cinema, the film had started, so I missed the beginning.", "When I got to the cinema, the film started, so I missed the beginning.", "When I got to the cinema, the film was starting, so I missed the beginning."], "When I got to the cinema, the film had started, so I missed the beginning."),
    M("___ she heard the news, she called her mum.", ["As soon as", "While", "During"], "As soon as"),
    M("We ___ for an hour when the bus came.", ["had been waiting", "have been waiting", "are waiting"], "had been waiting"),
    T("Completează: I couldn't pay because I ___ (leave) my wallet at home.", ["had left", "'d left"]),
    O("Ordonează: was / it / when / raining / left / we", "It was raining when we left."),
  ],
},
{
  id: 'b1-05', level: 'B1', title: 'used to, would, be/get used to', sub: 'obiceiuri din trecut · a fi / a se obișnui cu',
  sections: [
    { h: 'used to și would = obiceiuri din trecut', html: `<p><b>used to + verb</b> = ceva ce făceam de obicei sau o stare care nu mai e adevărată:</p>
<ul class="ex"><li>I used to live in Leeds. — Locuiam (pe vremuri) în Leeds.</li><li>He didn't use to like coffee. — Pe vremuri nu-i plăcea cafeaua.</li></ul>
<p><b>would + verb</b> = doar acțiuni repetate (nu stări), mai ales în povestiri:</p>
<ul class="ex"><li>Every summer we would go to the seaside. — În fiecare vară mergeam la mare.</li></ul>
<div class="note">Cu stări (live, have, like, be) folosește <b>used to</b>, nu would: <i>I used to have long hair</i> (nu <s>I would have long hair</s>).</div>` },
    { h: 'be used to / get used to + -ing', html: `<p>Aici <b>to</b> e prepoziție, deci urmează <b>substantiv sau -ing</b>:</p>
<ul class="ex"><li><b>be used to</b> = a fi obișnuit cu: I'm used to getting up early.</li><li><b>get used to</b> = a se obișnui cu (proces): I can't get used to the cold.</li></ul>
<table><tr><th>Structură</th><th>Sens</th></tr>
<tr><td>I used to drive.</td><td>Conduceam pe vremuri (acum nu).</td></tr>
<tr><td>I'm used to driving.</td><td>Sunt obișnuit să conduc.</td></tr>
<tr><td>I'm getting used to driving on the left.</td><td>Mă obișnuiesc să conduc pe stânga.</td></tr></table>` },
  ],
  exercises: [
    T("Completează: I ___ (used to / play) the piano when I was a child.", "used to play"),
    T("Completează (negativ): She ___ like vegetables, but now she loves them.", ["didn't use to", "did not use to"]),
    T("Completează: ___ you use to have long hair?", "Did"),
    M("I'm used to ___ in a big city.", ["living", "live", "lived"], "living", "be used to + -ing."),
    M("When I was young, my grandfather ___ tell us stories every night.", ["would", "was used to", "is used to"], "would"),
    M("We ___ a dog when I was a kid.", ["used to have", "would have", "were used to have"], "used to have", "have = stare → used to, nu would."),
    M("It took me months to ___ the food in England.", ["get used to", "use to", "be use to"], "get used to"),
    M("„Sunt obișnuit să lucrez noaptea.”", ["I'm used to working at night.", "I used to work at night.", "I use to work at night."], "I'm used to working at night."),
    M("„Lucram noaptea (pe vremuri).”", ["I used to work at night.", "I'm used to working at night.", "I'm used to work at night."], "I used to work at night."),
    M("She can't ___ getting up at five.", ["get used to", "used to", "would"], "get used to"),
    M("There ___ be a cinema here, but they closed it.", ["used to", "would", "was used to"], "used to"),
    T("Completează: Don't worry — you'll soon get used to ___ (speak) English every day.", "speaking"),
    O("Ordonează: used / I / to / in / live / Madrid", "I used to live in Madrid."),
  ],
},
{
  id: 'b1-06', level: 'B1', title: 'Viitorul: propoziții de timp și orare', sub: 'when / as soon as + prezent · the train leaves at 6 · be about to',
  sections: [
    { h: 'După when, as soon as, before, after, until — prezent', html: `<p>Despre viitor, după conjuncțiile de timp folosim <b>Present Simple</b> (sau Present Perfect), nu will:</p>
<ul class="ex"><li>I'll call you <b>when</b> I <b>arrive</b>. — Te sun când ajung (o să ajung).</li><li><b>As soon as</b> she <b>finishes</b>, we'll leave.</li><li>Wait here <b>until</b> I <b>come</b> back.</li><li>I'll tell you <b>after</b> I've <b>spoken</b> to him.</li></ul>
<div class="tip">Româna admite „când o să ajung”; engleza nu: greșit <s>when I will arrive</s>.</div>` },
    { h: 'Present Simple pentru orare', html: `<p>Programe fixe (trenuri, filme, cursuri) folosesc <b>Present Simple</b> chiar dacă vorbim despre viitor:</p>
<ul class="ex"><li>The train <b>leaves</b> at 6.15 tomorrow.</li><li>The course <b>starts</b> on 3 October.</li></ul>
<p>Planuri personale: Present Continuous (<i>I'm meeting Raj tonight</i>) sau going to.</p>` },
    { h: 'be about to · be likely to', html: `<ul class="ex"><li><b>be about to</b> + verb = pe punctul de a: The film is about to start. — Filmul e pe cale să înceapă.</li><li><b>be likely to</b> = probabil: It's likely to rain later. — Probabil va ploua mai târziu.</li><li><b>Future Continuous</b> (will be + -ing) = în desfășurare la un moment viitor: This time tomorrow I'll be lying on the beach.</li></ul>` },
  ],
  exercises: [
    T("Completează: I'll phone you when I ___ (get) home.", "get"),
    T("Completează: As soon as the rain ___ (stop), we'll go out.", "stops"),
    T("Completează: The plane ___ (land) at 10.40 tomorrow (orar).", "lands"),
    M("We won't start until everyone ___.", ["arrives", "will arrive", "arrived"], "arrives"),
    M("„O să-ți spun după ce vorbesc cu el.”", ["I'll tell you after I speak to him.", "I'll tell you after I will speak to him.", "I tell you after I'll speak to him."], "I'll tell you after I speak to him."),
    M("Hurry up! The bus is ___ leave.", ["about to", "likely", "going"], "about to"),
    M("What time ___ the film start tonight?", ["does", "will", "is"], "does", "Orar → Present Simple."),
    M("Prices are ___ go up again next year.", ["likely to", "about", "likely"], "likely to"),
    M("This time next week I ___ on a beach in Greece.", ["'ll be lying", "lie", "'m lying since"], "'ll be lying"),
    M("Before you ___, turn off the lights.", ["leave", "will leave", "are leaving to"], "leave"),
    M("I'm ___ my cousin for lunch tomorrow. (plan)", ["meeting", "meet", "about meet"], "meeting"),
    T("Completează: If you need help, call me. I ___ (be) at home all evening.", ["will be", "'ll be"]),
    O("Ordonează: as / you / soon / as / call / me / arrive", "Call me as soon as you arrive."),
  ],
},
{
  id: 'b1-07', level: 'B1', title: 'Condiționalul 2', sub: 'If I had more money, I would travel · If I were you',
  sections: [
    { h: 'Situații imaginare în prezent sau viitor', html: `<p><b>If + Past Simple, … would + verb</b> = ceva ireal sau puțin probabil acum.</p>
<ul class="ex"><li>If I <b>had</b> more time, I <b>would learn</b> Japanese. — Dacă aș avea mai mult timp, aș învăța japoneză.</li><li>If she <b>lived</b> closer, we'<b>d see</b> her more often.</li><li>What <b>would</b> you <b>do</b> if you <b>won</b> the lottery?</li></ul>
<div class="tip">Româna pune „aș” în ambele părți („dacă aș avea…, aș…”). Engleza pune <b>would doar în rezultat</b>: greșit <s>If I would have…</s>.</div>` },
    { h: 'If I were you', html: `<p>După <b>if</b>, <b>were</b> e forma corectă pentru toate persoanele (în vorbire se aude și was):</p>
<ul class="ex"><li><b>If I were you</b>, I'd take the job. — Eu în locul tău aș accepta jobul.</li><li>If he were taller, he could play basketball.</li></ul>
<p>În loc de would poți folosi <b>could</b> (ar putea) sau <b>might</b> (poate ar…): <i>If I had a car, I could drive you.</i></p>` },
    { h: 'Condiționalul 1 sau 2?', html: `<ul class="ex"><li>If it <b>rains</b> tomorrow, I'<b>ll</b> stay at home. — posibil, real</li><li>If I <b>won</b> a million, I'<b>d</b> buy an island. — imaginar, puțin probabil</li></ul>` },
  ],
  exercises: [
    T("Completează: If I ___ (have) a car, I would drive to work.", "had"),
    T("Completează: If she studied more, she ___ (pass) the exam.", ["would pass", "'d pass"]),
    T("Completează: If I ___ you, I'd see a doctor.", ["were", "was"]),
    M("What would you do if you ___ a million dollars?", ["won", "win", "would win"], "won"),
    M("„Dacă aș ști răspunsul, ți l-aș spune.”", ["If I knew the answer, I would tell you.", "If I would know the answer, I would tell you.", "If I know the answer, I would tell you."], "If I knew the answer, I would tell you."),
    M("If we lived by the sea, we ___ every day.", ["could swim", "can swim", "will swim"], "could swim"),
    M("I ___ that jacket if it were cheaper.", ["would buy", "will buy", "bought"], "would buy"),
    M("If it ___ tomorrow, we'll cancel the picnic. (posibil)", ["rains", "rained", "would rain"], "rains", "Real/posibil → condiționalul 1."),
    M("She ___ happier if she didn't work so much.", ["would be", "will be", "were"], "would be"),
    M("If I ___ more time, I'd learn to cook.", ["had", "have", "would have"], "had"),
    M("Care e un sfat?", ["If I were you, I'd apologise.", "If I am you, I apologise.", "If I would be you, I'd apologise."], "If I were you, I'd apologise."),
    T("Completează: Where would you live if you ___ (can) live anywhere?", "could"),
    O("Ordonează: would / if / do / what / you / lost / your / job / you / ?", "What would you do if you lost your job?"),
  ],
},
{
  id: 'b1-08', level: 'B1', title: 'Condiționale 0, 1, 2 · unless, in case', sub: 'alege tipul potrivit · unless = if … not',
  sections: [
    { h: 'Recapitulare', html: `<table><tr><th>Tip</th><th>if…</th><th>rezultat</th><th>Exemplu</th></tr>
<tr><td>0 — mereu adevărat</td><td>Present Simple</td><td>Present Simple</td><td>If you heat water to 100°C, it boils.</td></tr>
<tr><td>1 — posibil</td><td>Present Simple</td><td>will / can / imperativ</td><td>If you're tired, go to bed.</td></tr>
<tr><td>2 — imaginar</td><td>Past Simple</td><td>would / could / might</td><td>If I were rich, I'd stop working.</td></tr></table>` },
    { h: 'unless, as long as, provided that', html: `<ul class="ex"><li><b>unless</b> = dacă nu: You'll miss the bus <b>unless</b> you hurry. (= if you don't hurry)</li><li><b>as long as</b> / <b>provided that</b> = cu condiția ca: You can borrow it <b>as long as</b> you bring it back.</li></ul>
<div class="note">După unless verbul e afirmativ: <i>unless you hurry</i> (nu <s>unless you don't hurry</s>).</div>` },
    { h: 'in case ≠ if', html: `<p><b>in case</b> = ca măsură de precauție, pentru eventualitatea că:</p>
<ul class="ex"><li>Take an umbrella <b>in case</b> it rains. — Ia umbrela, să fie (poate plouă).</li><li>Take an umbrella <b>if</b> it rains. — Ia umbrela numai dacă plouă.</li></ul>` },
  ],
  exercises: [
    T("Completează: If you mix red and white, you ___ (get) pink.", "get"),
    T("Completează: Unless you ___ (leave) now, you'll be late.", "leave"),
    M("If you ___ ice, it melts.", ["heat", "heated", "will heat"], "heat"),
    M("We'll go to the beach ___ it rains.", ["unless", "if", "in case"], "unless"),
    M("„Nu vin dacă nu mă inviți.”", ["I won't come unless you invite me.", "I won't come unless you don't invite me.", "I don't come if you will invite me."], "I won't come unless you invite me."),
    M("Take some money ___ you need a taxi.", ["in case", "unless", "as long as"], "in case"),
    M("You can use my laptop ___ you're careful with it.", ["as long as", "unless", "in case"], "as long as"),
    M("If I ___ his number, I'd call him. (dar nu-l am)", ["had", "have", "will have"], "had"),
    M("If you see Hana, ___ her I said hello.", ["tell", "told", "would tell"], "tell"),
    M("She'd travel more if she ___ afraid of flying.", ["weren't", "isn't", "won't be"], "weren't"),
    M("I'll make a sandwich ___ we get hungry on the train.", ["in case", "unless", "if not"], "in case"),
    T("Completează: If it ___ (be) sunny tomorrow, we'll have a barbecue.", "is"),
    O("Ordonează: unless / won't / pass / you / study / you", "You won't pass unless you study."),
  ],
},
{
  id: 'b1-09', level: 'B1', title: 'wish și if only', sub: 'I wish I had… · I wish you would… · I wish I hadn\'t…',
  sections: [
    { h: 'wish + Past Simple = regret despre prezent', html: `<p>Pentru ceva ce ai vrea să fie altfel <b>acum</b>, după wish folosești <b>trecutul</b>:</p>
<ul class="ex"><li>I wish I <b>had</b> a bigger flat. — Aș vrea să am un apartament mai mare.</li><li>I wish I <b>knew</b> the answer. — Păcat că nu știu răspunsul.</li><li>I wish I <b>were</b> taller. (și: was)</li><li>I wish I <b>could</b> swim. — Ce bine ar fi să știu să înot.</li></ul>` },
    { h: 'wish + Past Perfect = regret despre trecut', html: `<ul class="ex"><li>I wish I <b>had studied</b> harder. — Îmi pare rău că n-am învățat mai mult.</li><li>I wish I <b>hadn't said</b> that. — Regret că am spus asta.</li></ul>
<p><b>If only</b> = același sens, mai emoțional: <i>If only I had listened to you!</i></p>` },
    { h: 'wish + would = te deranjează ceva', html: `<p>Pentru comportamentul altcuiva care te enervează:</p>
<ul class="ex"><li>I wish you <b>would stop</b> talking! — Of, de-ai tăcea odată!</li><li>I wish it <b>would stop</b> raining.</li></ul>
<div class="note">Nu spui <s>I wish I would…</s> despre tine. Folosește could: <i>I wish I could stay.</i></div>` },
  ],
  exercises: [
    T("Completează: I wish I ___ (have) more free time.", "had"),
    T("Completează: I wish I ___ (not / eat) so much last night.", ["hadn't eaten", "had not eaten"]),
    T("Completează: I wish I ___ (can) speak Chinese.", "could"),
    M("I wish I ___ rich.", ["were", "am", "will be"], "were"),
    M("„Regret că n-am venit la petrecere.”", ["I wish I had come to the party.", "I wish I came to the party.", "I wish I would come to the party."], "I wish I had come to the party."),
    M("I wish my neighbours ___ so much noise.", ["wouldn't make", "don't make", "won't make"], "wouldn't make"),
    M("If only I ___ her number! (acum nu-l am)", ["knew", "know", "had known"], "knew"),
    M("She wishes she ___ the job. It was a great opportunity. (trecut)", ["had accepted", "accepted", "would accept"], "had accepted"),
    M("I wish it ___ raining. I want to go out.", ["would stop", "stops", "stopped already"], "would stop"),
    M("„Aș vrea să locuiesc lângă mare.”", ["I wish I lived by the sea.", "I wish I live by the sea.", "I wish I would live by the sea."], "I wish I lived by the sea."),
    M("If only I ___ my umbrella this morning!", ["had brought", "brought", "bring"], "had brought"),
    T("Completează: I wish you ___ (tell) me earlier. Now it's too late.", ["had told", "'d told"]),
    O("Ordonează: wish / I / I / a / had / car", "I wish I had a car."),
  ],
},
{
  id: 'b1-10', level: 'B1', title: 'Condiționalul 3', sub: 'If I had known, I would have come · regrete despre trecut',
  sections: [
    { h: 'Forma', html: `<p><b>If + Past Perfect, … would have + participiu</b> = o situație imaginară în trecut (care nu s-a întâmplat).</p>
<ul class="ex"><li>If I <b>had known</b>, I <b>would have helped</b> you. — Dacă aș fi știut, te-aș fi ajutat.</li><li>If we <b>hadn't missed</b> the train, we <b>would have arrived</b> on time.</li><li>She <b>wouldn't have got</b> lost if she'<b>d taken</b> a map.</li></ul>
<div class="tip">Româna: „dacă <b>aș fi știut</b>”. Engleza: <b>if I had known</b> — fără would în partea cu if (greșit <s>If I would have known</s>).</div>` },
    { h: 'Contracții', html: `<ul class="ex"><li>If I'<b>d</b> (= had) known, I'<b>d</b> (= would) have come.</li><li>would have → <b>would've</b> (se pronunță „wud-əv”; nu scrie <s>would of</s>!)</li></ul>
<p>În loc de would have: <b>could have</b> (aș fi putut), <b>might have</b> (poate aș fi).</p>` },
    { h: 'Cele patru tipuri', html: `<table><tr><th>Tip</th><th>Exemplu</th></tr>
<tr><td>0</td><td>If you press this, it turns off.</td></tr>
<tr><td>1</td><td>If I see her, I'll tell her.</td></tr>
<tr><td>2</td><td>If I saw her, I'd tell her. (imaginar acum)</td></tr>
<tr><td>3</td><td>If I had seen her, I'd have told her. (trecut, nu s-a întâmplat)</td></tr></table>` },
  ],
  exercises: [
    T("Completează: If I ___ (know) about the party, I would have come.", "had known"),
    T("Completează: If you had asked me, I ___ (help) you.", ["would have helped", "'d have helped", "would've helped"]),
    T("Completează: We would have won if we ___ (play) better.", "had played"),
    M("„Dacă aș fi plecat mai devreme, n-aș fi pierdut avionul.”", ["If I had left earlier, I wouldn't have missed the plane.", "If I would have left earlier, I wouldn't miss the plane.", "If I left earlier, I wouldn't have missed the plane."], "If I had left earlier, I wouldn't have missed the plane."),
    M("If she ___ the alarm, she wouldn't have been late.", ["had heard", "heard", "would have heard"], "had heard"),
    M("Care e scris corect?", ["I would've called you.", "I would of called you.", "I would have call you."], "I would've called you."),
    M("If it hadn't rained, we ___ the match.", ["could have played", "could play", "can have played"], "could have played"),
    M("Ce tip e: „If I saw a ghost, I'd scream.”?", ["condiționalul 2", "condiționalul 3", "condiționalul 1"], "condiționalul 2"),
    M("If they ___ the map, they wouldn't have got lost.", ["had checked", "checked", "have checked"], "had checked"),
    M("In „If I'd known, I'd have stayed”, primul 'd = ?", ["had", "would", "did"], "had"),
    M("I ___ the exam if I hadn't studied so hard.", ["wouldn't have passed", "won't pass", "didn't pass"], "wouldn't have passed"),
    T("Completează: If you ___ (not / remind) me, I would have forgotten.", ["hadn't reminded", "had not reminded"]),
    O("Ordonează: have / come / known / I / if / had / would / I", "If I had known, I would have come."),
  ],
},
];
