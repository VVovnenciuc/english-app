// Lecții de gramatică A1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a1-11', level: 'A1', title: 'Have și have got', sub: 'I have / I\'ve got · posesie și expresii',
  sections: [
    { h: 'have = a avea', html: `<table><tr><td>I / you / we / they <b>have</b></td><td>he / she / it <b>has</b></td></tr></table>
<p>Negativ și întrebări cu <b>do/does</b>, ca orice verb: <i>I don't have a car. Does she have a sister?</i></p>
<ul class="ex"><li>We have two children. — Avem doi copii.</li><li>Do you have a pen? — Ai un pix?</li></ul>` },
    { h: 'have got (mai ales GB)', html: `<p>În Marea Britanie, pentru posesie, se spune des <b>have got</b> — înseamnă același lucru:</p>
<table><tr><td>I've got (I have got)</td><td>She's got (she has got)</td></tr>
<tr><td>I haven't got</td><td>She hasn't got</td></tr>
<tr><td>Have you got…?</td><td>Has she got…?</td></tr></table>
<ul class="ex"><li>I've got a headache. — Mă doare capul.</li><li>Have you got any brothers? — Yes, I have. — Ai frați? — Da.</li></ul>
<div class="note">Nu amesteca: <s>Do you have got…?</s> Ori <b>Do you have…?</b>, ori <b>Have you got…?</b></div>` },
    { h: 'have ca acțiune', html: `<p>Cu mesele și unele activități, <b>have</b> înseamnă „a lua, a face” (aici NU se folosește have got):</p>
<ul class="ex"><li>have breakfast / lunch / dinner — a lua micul dejun / prânzul / cina</li><li>have a shower — a face duș</li><li>have a good time — a se distra</li><li>have a coffee — a bea o cafea</li></ul>` },
  ],
  exercises: [
    T('Completează: She ___ two cats.', 'has'),
    T('Completează: We ___ a big garden.', 'have'),
    T('Completează (GB): I\'ve ___ a new phone.', 'got'),
    M('___ you got a pen?', ['Have', 'Do', 'Are'], 'Have'),
    M('___ she have a car?', ['Does', 'Has', 'Is'], 'Does'),
    M('Care e corect?', ['He hasn\'t got a bike.', 'He hasn\'t a bike got.', 'He doesn\'t got a bike.'], 'He hasn\'t got a bike.'),
    M('Care e corect?', ['Do you have any children?', 'Do you have got any children?', 'Have you any got children?'], 'Do you have any children?'),
    M('Have you got a car? — No, ___', ['I haven\'t.', 'I don\'t.', 'I haven\'t got.'], 'I haven\'t.'),
    M('I ___ a shower every morning.', ['have', 'have got', 'has'], 'have', 'have a shower = acțiune, nu posesie.'),
    T('Completează: We ___ lunch at one o\'clock.', 'have'),
    T('Tradu: Am o soră.', ['I have a sister.', 'I\'ve got a sister.', 'I have got a sister.']),
    T('Tradu: El nu are mașină.', ['He doesn\'t have a car.', 'He hasn\'t got a car.', 'He does not have a car.', 'He has not got a car.']),
    O('Ordonează: got / have / any / you / brothers / ?', 'Have you got any brothers?'),
  ],
},
{
  id: 'a1-12', level: 'A1', title: 'Cuvinte interogative', sub: 'what, where, when, who, why, how, how much/many',
  sections: [
    { h: 'Wh- questions', html: `<table><tr><td><b>What</b></td><td>ce, care</td><td>What's your name?</td></tr>
<tr><td><b>Where</b></td><td>unde</td><td>Where do you live?</td></tr>
<tr><td><b>When</b></td><td>când</td><td>When is your birthday?</td></tr>
<tr><td><b>Who</b></td><td>cine</td><td>Who is that man?</td></tr>
<tr><td><b>Why</b></td><td>de ce</td><td>Why are you late? — Because…</td></tr>
<tr><td><b>How</b></td><td>cum</td><td>How are you?</td></tr>
<tr><td><b>Which</b></td><td>care (dintr-un set)</td><td>Which bus goes to the centre?</td></tr>
<tr><td><b>Whose</b></td><td>al cui</td><td>Whose bag is this?</td></tr></table>` },
    { h: 'How + cuvânt', html: `<ul><li><b>How much</b> + nenumărabil / preț: <i>How much water? How much is it?</i></li>
<li><b>How many</b> + plural: <i>How many children have you got?</i></li>
<li><b>How old</b> are you? (câți ani ai) · <b>How often</b>? (cât de des) · <b>How long</b>? (cât timp) · <b>How far</b>? (cât de departe)</li></ul>
<div class="note">Ordinea: <b>cuvânt interogativ + auxiliar (do/does/be) + subiect + verb</b>. <i>Where <b>does</b> he <b>work</b>?</i> (nu <s>Where he works?</s>)</div>` },
  ],
  exercises: [
    T('Completează: ___ is your name? — Anna.', 'What'),
    T('Completează: ___ do you live? — In Dublin.', 'Where'),
    T('Completează: ___ is your birthday? — In May.', 'When'),
    T('Completează: ___ is that woman? — My teacher.', 'Who'),
    T('Completează: ___ are you sad? — Because I\'m tired.', 'Why'),
    T('Completează: ___ old are you?', 'How'),
    M('How ___ brothers have you got?', ['many', 'much'], 'many'),
    M('How ___ is this jacket?', ['much', 'many'], 'much'),
    M('How ___ do you go to the gym? — Twice a week.', ['often', 'long', 'much'], 'often'),
    M('___ bag is this? — It\'s Tom\'s.', ['Whose', 'Who', 'Who\'s'], 'Whose'),
    M('Care e corect?', ['Where does she work?', 'Where she works?', 'Where does she works?'], 'Where does she work?'),
    O('Ordonează: do / what / you / time / get up / ?', 'What time do you get up?'),
    T('Tradu: Câți ani are fratele tău?', 'How old is your brother?'),
  ],
},
{
  id: 'a1-13', level: 'A1', title: 'Imperativul și let\'s', sub: 'Open the door! Don\'t run! Let\'s go!',
  sections: [
    { h: 'Imperativul', html: `<p>Folosim verbul simplu, fără subiect — e la fel pentru tu, voi și dumneavoastră:</p>
<ul class="ex"><li>Sit down, please. — Stai jos / Luați loc, vă rog.</li><li>Turn left at the bank. — Fă la stânga la bancă.</li><li>Be careful! — Ai grijă!</li></ul>
<p>Negativ: <b>Don't</b> + verb: <i>Don't touch! Don't be late!</i></p>
<div class="tip">Cu <b>please</b> imperativul devine politicos: <i>Please close the door.</i> / <i>Close the door, please.</i></div>` },
    { h: 'Let\'s = hai să…', html: `<ul class="ex"><li>Let's go to the cinema! — Hai să mergem la cinema!</li><li>Let's not argue. — Hai să nu ne certăm.</li><li>Let's have a break. — Hai să facem o pauză.</li></ul>` },
  ],
  exercises: [
    T('Imperativ (deschide fereastra): ___ the window, please.', 'Open'),
    T('Negativ: ___ be late!', ['Don\'t', 'Do not']),
    T('Hai să mergem acasă: ___ go home.', 'Let\'s'),
    M('Care e corect?', ['Don\'t touch that!', 'Not touch that!', 'No touch that!'], 'Don\'t touch that!'),
    M('Care e corect?', ['Be quiet, please.', 'Are quiet, please.', 'You be quiet please.'], 'Be quiet, please.'),
    M('Hai să nu… :', ['Let\'s not', 'Don\'t let\'s go', 'Let\'s don\'t'], 'Let\'s not'),
    T('Tradu: Stai jos, te rog.', ['Sit down, please.', 'Please sit down.']),
    T('Tradu: Nu fuma aici!', ['Don\'t smoke here!', 'Don\'t smoke here.']),
    T('Tradu: Hai să mâncăm!', ['Let\'s eat!', 'Let\'s eat.']),
    O('Ordonează: right / the / turn / at / station', 'Turn right at the station.'),
    O('Ordonează: worry / don\'t', 'Don\'t worry.'),
    M('Turn ___ = fă la stânga', ['left', 'right', 'straight'], 'left'),
  ],
},
{
  id: 'a1-14', level: 'A1', title: 'Can / can\'t', sub: 'abilitate, permisiune, cereri',
  sections: [
    { h: 'Forma — la fel pentru toate persoanele', html: `<table><tr><td>I / you / he / she / we / they <b>can</b> swim</td></tr>
<tr><td>I <b>can't</b> (cannot) swim</td></tr>
<tr><td><b>Can</b> you swim? — Yes, I can. / No, I can't.</td></tr></table>
<div class="note">După <b>can</b>: verbul simplu, fără <i>to</i> și fără -s: <s>She cans</s>, <s>I can to swim</s> → She <b>can swim</b>.</div>` },
    { h: 'Ce exprimă', html: `<ul><li><b>Abilitate</b>: <i>I can speak three languages.</i> (Știu să vorbesc trei limbi.)</li>
<li><b>Permisiune</b>: <i>You can park here.</i> / <i>Can I sit here?</i></li>
<li><b>Cereri</b>: <i>Can you help me, please?</i> (mai politicos: <i>Could you help me?</i>)</li></ul>
<div class="tip">„Știu să înot” = <b>I can swim</b> (nu <s>I know to swim</s>).</div>
<p>Pronunție: <i>can</i> e slab în afirmativ (/kən/), dar <i>can't</i> e clar și lung (GB /kɑːnt/, US /kænt/).</p>` },
  ],
  exercises: [
    T('Completează: She ___ speak Chinese. (știe)', 'can'),
    T('Completează: I ___ drive. (nu știu)', ['can\'t', 'cannot']),
    M('Care e corect?', ['He can swim.', 'He cans swim.', 'He can to swim.'], 'He can swim.'),
    M('Can you cook? — Yes, ___', ['I can.', 'I can cook it.', 'I do.'], 'I can.'),
    M('Cum spui „Știu să cânt la chitară”?', ['I can play the guitar.', 'I know to play the guitar.', 'I know play the guitar.'], 'I can play the guitar.'),
    M('Cerere politicoasă:', ['Could you help me, please?', 'You help me?', 'Can help me?'], 'Could you help me, please?'),
    T('Tradu: Pot să deschid fereastra?', 'Can I open the window?'),
    T('Tradu: Nu pot veni mâine.', ['I can\'t come tomorrow.', 'I cannot come tomorrow.']),
    O('Ordonează: you / can / me / help / ?', 'Can you help me?'),
    O('Ordonează: can\'t / here / park / you', 'You can\'t park here.'),
    T('Completează: ___ I pay by card? (permisiune)', 'Can'),
    M('„I can’t” exprimă…', ['incapacitate sau interdicție', 'obligație', 'viitor'], 'incapacitate sau interdicție'),
  ],
},
{
  id: 'a1-15', level: 'A1', title: 'Present Continuous', sub: 'I\'m working · ce se întâmplă acum',
  sections: [
    { h: 'Forma: be + verb-ing', html: `<table><tr><td>I <b>am</b> working</td><td>I'm not working</td><td>Am I working?</td></tr>
<tr><td>he/she/it <b>is</b> working</td><td>she isn't working</td><td>Is she working?</td></tr>
<tr><td>you/we/they <b>are</b> working</td><td>they aren't working</td><td>Are they working?</td></tr></table>
<p>Ortografia lui -ing:</p>
<ul><li>e mut cade: make → mak<b>ing</b>, write → writ<b>ing</b></li>
<li>consoană-vocală-consoană (silabă accentuată) → dublăm: run → ru<b>nn</b>ing, sit → si<b>tt</b>ing, swim → swi<b>mm</b>ing</li>
<li>ie → y: lie → l<b>y</b>ing, die → d<b>y</b>ing</li></ul>` },
    { h: 'Când îl folosim', html: `<ul><li>Acum, în momentul vorbirii: <i>Shh! The baby <b>is sleeping</b>.</i></li>
<li>În perioada asta (temporar): <i>I'm <b>reading</b> a great book this week.</i></li>
<li>Planuri fixe în viitorul apropiat: <i>We'<b>re meeting</b> Tom tomorrow.</i></li></ul>
<div class="note">Româna are un singur prezent („lucrez” = I work / I'm working). În engleză trebuie să alegi! Semnale pentru Continuous: <b>now, right now, at the moment, today, this week, Look!, Listen!</b></div>` },
  ],
  exercises: [
    T('Completează: I ___ (read) a book now.', ['am reading', '\'m reading']),
    T('Completează: She ___ (cook) dinner at the moment.', ['is cooking', '\'s cooking']),
    T('Completează: They ___ (play) football right now.', ['are playing', '\'re playing']),
    T('Forma -ing: run', 'running'),
    T('Forma -ing: write', 'writing'),
    T('Forma -ing: swim', 'swimming'),
    T('Forma -ing: lie', 'lying'),
    M('Look! It ___.', ['is snowing', 'snows', 'snowing'], 'is snowing'),
    M('Care e corect?', ['What are you doing?', 'What do you doing?', 'What you are doing?'], 'What are you doing?'),
    M('He ___ now. He\'s at the gym.', ['isn\'t working', 'doesn\'t working', 'not working'], 'isn\'t working'),
    T('Tradu: Ce faci acum? (What…)', 'What are you doing now?'),
    T('Tradu: Plouă.', ['It\'s raining.', 'It is raining.']),
    O('Ordonează: is / she / to / music / listening', 'She is listening to music.'),
  ],
},
{
  id: 'a1-16', level: 'A1', title: 'Simple sau Continuous? Verbe de stare', sub: 'I work vs I\'m working · like, know, want',
  sections: [
    { h: 'Rutină sau acum?', html: `<table><tr><th>Present Simple</th><th>Present Continuous</th></tr>
<tr><td>obiceiuri, fapte permanente</td><td>acum, temporar</td></tr>
<tr><td>I <b>work</b> in a bank. (meseria mea)</td><td>I'<b>m working</b> from home today. (azi)</td></tr>
<tr><td>She usually <b>drives</b> to work.</td><td>She'<b>s taking</b> the bus this week.</td></tr>
<tr><td>always, usually, every day, often, never</td><td>now, at the moment, today, this week, Look!</td></tr></table>` },
    { h: 'Verbe de stare (fără -ing)', html: `<p>Unele verbe descriu <b>stări</b>, nu acțiuni, și de obicei <b>nu se folosesc la Continuous</b>, chiar dacă e vorba de acum:</p>
<ul><li>gânduri: <b>know, understand, believe, think</b> (= a crede), <b>remember, mean</b></li>
<li>sentimente: <b>like, love, hate, want, need, prefer</b></li>
<li>posesie și altele: <b>have</b> (= a avea), <b>own, belong, cost, seem</b></li></ul>
<ul class="ex"><li>I <b>know</b> the answer. (nu <s>I'm knowing</s>)</li><li>I <b>don't understand</b>. (nu <s>I'm not understanding</s>)</li><li>She <b>wants</b> a coffee now. (nu <s>is wanting</s>)</li></ul>
<div class="tip">Unele au și sens de acțiune: <i>I <b>have</b> a car</i> (stare) vs <i>I'<b>m having</b> lunch</i> (acțiune); <i>I <b>think</b> it's good</i> (părere) vs <i>I'<b>m thinking</b> about it</i> (proces).</div>` },
  ],
  exercises: [
    M('I ___ in a bank. It\'s my job.', ['work', 'am working'], 'work'),
    M('Today I ___ from home.', ['am working', 'work'], 'am working'),
    M('She usually ___ tea, but today she ___ coffee.', ['drinks / is drinking', 'is drinking / drinks', 'drinks / drinks'], 'drinks / is drinking'),
    M('I ___ the answer.', ['know', 'am knowing'], 'know', 'know = verb de stare.'),
    M('Do you ___ me?', ['understand', 'understanding'], 'understand'),
    M('He ___ a new phone.', ['wants', 'is wanting'], 'wants'),
    M('We ___ dinner at the moment.', ['are having', 'have'], 'are having', 'have dinner = acțiune → poate fi Continuous.'),
    M('This bag ___ to Maria.', ['belongs', 'is belonging'], 'belongs'),
    M('I ___ it\'s a good idea.', ['think', 'am thinking'], 'think', 'think = a crede (părere) → Simple.'),
    T('Completează: Listen! Someone ___ (sing).', ['is singing', '\'s singing']),
    T('Completează: My brother ___ (live) in Toronto.', 'lives'),
    T('Tradu: Nu înțeleg întrebarea.', ['I don\'t understand the question.', 'I do not understand the question.']),
    T('Tradu: Îmi place filmul acesta. (like)', 'I like this film.'),
  ],
},
{
  id: 'a1-17', level: 'A1', title: 'Prepoziții de loc', sub: 'in, on, at, under, next to, between, opposite',
  sections: [
    { h: 'Unde este?', html: `<table><tr><td><b>in</b></td><td>în (înăuntru)</td><td>in the box, in the kitchen, in London</td></tr>
<tr><td><b>on</b></td><td>pe (suprafață)</td><td>on the table, on the wall, on the second floor</td></tr>
<tr><td><b>at</b></td><td>la (un punct, un loc)</td><td>at the door, at home, at work, at the station</td></tr>
<tr><td><b>under</b></td><td>sub</td><td>under the bed</td></tr>
<tr><td><b>next to</b></td><td>lângă</td><td>next to the bank</td></tr>
<tr><td><b>between</b></td><td>între</td><td>between the café and the shop</td></tr>
<tr><td><b>opposite</b> (GB) / <b>across from</b> (US)</td><td>vizavi de</td><td>opposite the park</td></tr>
<tr><td><b>in front of</b></td><td>în fața</td><td>in front of the house</td></tr>
<tr><td><b>behind</b></td><td>în spatele</td><td>behind the door</td></tr>
<tr><td><b>above</b> / <b>below</b></td><td>deasupra / dedesubt</td><td>above the sofa</td></tr></table>` },
    { h: 'in, on sau at?', html: `<ul><li><b>at</b> + clădire ca loc de activitate: <i>at school, at the doctor's, at the cinema</i></li>
<li><b>in</b> + orașe, țări, încăperi: <i>in Paris, in the bathroom</i></li>
<li><b>on</b> + etaj, stradă (GB), mijloace de transport mari: <i>on the bus, on the train, on a plane</i>; dar <i>in a car, in a taxi</i></li>
<li>Adresa: <i><b>at</b> 25 Baker Street</i>, dar <i><b>in</b> Baker Street</i> (GB) / <i><b>on</b> Baker Street</i> (US)</li></ul>
<div class="note">Română: „la” poate fi at, to sau in. „Sunt la Londra” → I'm <b>in</b> London. „Merg la Londra” → I'm going <b>to</b> London.</div>` },
  ],
  exercises: [
    T('Completează: The cat is ___ the bed. (sub)', 'under'),
    T('Completează: The keys are ___ the table. (pe)', 'on'),
    T('Completează: The milk is ___ the fridge. (în)', 'in'),
    T('Completează: The bank is ___ the café and the shop. (între)', 'between'),
    T('Completează: She\'s ___ home now.', 'at'),
    M('I live ___ London.', ['in', 'at', 'on'], 'in'),
    M('My flat is ___ the third floor.', ['on', 'in', 'at'], 'on'),
    M('We\'re ___ the bus.', ['on', 'in', 'at'], 'on'),
    M('She\'s ___ a taxi.', ['in', 'on', 'at'], 'in'),
    M('Wait for me ___ the station.', ['at', 'in', 'on'], 'at'),
    M('„Vizavi de parc” (GB):', ['opposite the park', 'front the park', 'across the park of'], 'opposite the park'),
    T('Tradu: Mașina e în fața casei.', 'The car is in front of the house.'),
    T('Tradu: Sunt la serviciu.', ['I\'m at work.', 'I am at work.']),
  ],
},
{
  id: 'a1-18', level: 'A1', title: 'Was / were', sub: 'trecutul lui „to be”',
  sections: [
    { h: 'Forma', html: `<table><tr><td>I / he / she / it <b>was</b></td><td>wasn't</td><td>Was she…?</td></tr>
<tr><td>you / we / they <b>were</b></td><td>weren't</td><td>Were you…?</td></tr></table>
<ul class="ex"><li>I was at home yesterday. — Am fost acasă ieri.</li><li>They were in Rome last week. — Au fost la Roma săptămâna trecută.</li><li>Was it expensive? — No, it wasn't. — A fost scump? — Nu.</li><li>Where were you? — Unde ai fost?</li></ul>` },
    { h: 'Expresii de timp trecut', html: `<p><b>yesterday</b> (ieri), <b>yesterday morning</b>, <b>last</b> night / week / year (aseară, săptămâna trecută…), <b>two days ago</b> (acum două zile), <b>in 2010</b>.</p>
<div class="note">„Acum două zile” = two days <b>ago</b> (ago vine după perioadă). „Aseară” = <b>last night</b>, nu <s>yesterday night</s>.</div>
<p>„M-am născut” = <b>I was born</b>: <i>I was born in Cluj in 1990.</i></p>` },
  ],
  exercises: [
    T('Completează: I ___ tired yesterday.', 'was'),
    T('Completează: We ___ at the cinema last night.', 'were'),
    T('Completează: She ___ at work on Monday.', 'was'),
    T('Negativ: They ___ at home. (nu erau)', ['weren\'t', 'were not']),
    M('___ you at the party?', ['Were', 'Was', 'Did'], 'Were'),
    M('Was it good? — Yes, ___', ['it was.', 'it were.', 'was.'], 'it was.'),
    M('Acum trei zile:', ['three days ago', 'before three days', 'ago three days'], 'three days ago'),
    M('Aseară:', ['last night', 'yesterday night', 'the last night'], 'last night'),
    M('Unde te-ai născut?', ['Where were you born?', 'Where did you born?', 'Where are you born?'], 'Where were you born?'),
    T('Tradu: M-am născut în 1995.', 'I was born in 1995.'),
    T('Tradu: Nu a fost scump.', ['It wasn\'t expensive.', 'It was not expensive.']),
    O('Ordonează: were / where / yesterday / you / ?', 'Where were you yesterday?'),
  ],
},
{
  id: 'a1-19', level: 'A1', title: 'Past Simple', sub: 'worked, went · didn\'t · Did you…?',
  sections: [
    { h: 'Verbe regulate: + ed', html: `<ul><li>work → work<b>ed</b>, play → play<b>ed</b></li>
<li>-e → + d: live → live<b>d</b></li>
<li>consoană + y → ied: study → stud<b>ied</b>; dar play → played</li>
<li>consoană-vocală-consoană → dublăm: stop → sto<b>pp</b>ed, plan → pla<b>nn</b>ed (GB și travel → trave<b>ll</b>ed; US traveled)</li></ul>
<p>Pronunția lui -ed: /t/ (worked), /d/ (played), /id/ doar după t sau d (wanted, needed).</p>
<div class="note">Forma e <b>aceeași pentru toate persoanele</b>: I worked, she worked, they worked.</div>` },
    { h: 'Verbe neregulate', html: `<p>Trebuie învățate (vezi și antrenorul de verbe neregulate): go → <b>went</b>, have → <b>had</b>, do → <b>did</b>, see → <b>saw</b>, buy → <b>bought</b>, eat → <b>ate</b>, come → <b>came</b>, get → <b>got</b>, make → <b>made</b>, take → <b>took</b>.</p>` },
    { h: 'Negativ și întrebări: did', html: `<table><tr><td>I <b>didn't</b> go</td><td><b>Did</b> you go?</td><td>Yes, I did. / No, I didn't.</td></tr></table>
<div class="note">După <b>did/didn't</b> verbul revine la forma de bază: <s>I didn't went</s> → I didn't <b>go</b>; <s>Did you saw…?</s> → Did you <b>see</b>…?</div>
<p>Past Simple = acțiune <b>terminată la un moment trecut precizat</b> (yesterday, last year, in 2019, ago). Românii îl traduc de obicei cu perfectul compus: „Am mers la Londra anul trecut” = <i>I went to London last year.</i></p>` },
  ],
  exercises: [
    T('Past Simple: work', 'worked'),
    T('Past Simple: study', 'studied'),
    T('Past Simple: stop', 'stopped'),
    T('Past Simple: go', 'went'),
    T('Past Simple: buy', 'bought'),
    T('Past Simple: eat', 'ate'),
    T('Completează: I ___ (see) a good film last night.', 'saw'),
    M('Care e corect?', ['I didn\'t go to work yesterday.', 'I didn\'t went to work yesterday.', 'I not went to work yesterday.'], 'I didn\'t go to work yesterday.'),
    M('Care e corect?', ['Did you see Tom?', 'Did you saw Tom?', 'Saw you Tom?'], 'Did you see Tom?'),
    M('Did they like it? — Yes, ___', ['they did.', 'they liked.', 'they were.'], 'they did.'),
    M('Cum se pronunță -ed în <b>wanted</b>?', ['/id/', '/t/', '/d/'], '/id/'),
    T('Tradu: Am cumpărat o geacă ieri.', 'I bought a jacket yesterday.'),
    T('Tradu: Unde ai mers? (Where…)', 'Where did you go?'),
    O('Ordonează: didn\'t / she / me / call', 'She didn\'t call me.'),
  ],
},
{
  id: 'a1-20', level: 'A1', title: 'Going to și would like', sub: 'planuri · dorințe politicoase',
  sections: [
    { h: 'be going to + verb', html: `<p>Pentru <b>planuri și intenții</b> (ai decis deja):</p>
<ul class="ex"><li>I'm going to visit my grandparents this weekend. — O să-mi vizitez bunicii weekendul ăsta.</li><li>She isn't going to buy a car. — Nu are de gând să cumpere mașină.</li><li>Are you going to study tonight? — Ai de gând să înveți diseară?</li></ul>
<p>Și pentru ceva ce <b>se vede că urmează</b>: <i>Look at those clouds! It's going to rain.</i></p>
<div class="tip">În vorbire rapidă (mai ales în SUA) se aude „gonna”: <i>I'm gonna call you.</i> Nu se scrie așa în texte formale.</div>` },
    { h: 'would like = aș vrea', html: `<p>Mai politicos decât <i>want</i>. Forma scurtă: <b>I'd like</b>.</p>
<ul><li>+ substantiv: <i>I'd like a coffee, please.</i></li>
<li>+ to + verb: <i>I'd like to book a table.</i></li>
<li>Întrebare (ofertă): <i><b>Would you like</b> some tea?</i> — Yes, please. / No, thank you.</li></ul>
<div class="note"><i>Would you like…?</i> = oferi ceva. <i>Do you like…?</i> = întrebi dacă îi place în general. <i>Would you like a coffee?</i> ≠ <i>Do you like coffee?</i></div>` },
  ],
  exercises: [
    T('Completează: I\'m ___ to visit Paris next year.', 'going'),
    T('Completează: She ___ going to study medicine.', 'is'),
    M('Look at the sky! It ___ rain.', ['is going to', 'goes to', 'would like to'], 'is going to'),
    M('Care e corect?', ['They aren\'t going to come.', 'They don\'t going to come.', 'They not going to come.'], 'They aren\'t going to come.'),
    M('___ you going to call her?', ['Are', 'Do', 'Will'], 'Are'),
    T('Completează: I\'d ___ a glass of water, please.', 'like'),
    M('I\'d like ___ a table for two.', ['to book', 'book', 'booking'], 'to book'),
    M('Ofertă politicoasă:', ['Would you like some cake?', 'Do you like some cake?', 'You want cake?'], 'Would you like some cake?'),
    M('Would you like a drink? — ___', ['Yes, please.', 'Yes, I would like.', 'Yes, I like.'], 'Yes, please.'),
    T('Tradu: Aș vrea o cafea, vă rog.', ['I\'d like a coffee, please.', 'I would like a coffee, please.']),
    T('Tradu: O să gătesc diseară. (plan, going to)', ['I\'m going to cook tonight.', 'I am going to cook tonight.']),
    O('Ordonează: going / what / you / are / to / do / ?', 'What are you going to do?'),
  ],
},
];
