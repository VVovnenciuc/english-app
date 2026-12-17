// Lecții de gramatică A2 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a2-11', level: 'A2', title: 'Used to', sub: 'obiceiuri din trecut · I used to / didn\'t use to',
  sections: [
    { h: 'used to + verb = obișnuiam să…', html: `<p>Pentru obiceiuri sau stări din trecut <b>care nu mai sunt adevărate</b>:</p>
<ul class="ex"><li>I used to play the piano. — Cântam la pian (acum nu mai cânt).</li><li>She used to live in Lisbon. — Locuia în Lisabona (pe vremuri).</li><li>There used to be a cinema here. — Pe vremuri era un cinematograf aici.</li></ul>
<table><tr><th>Negativ</th><th>Întrebare</th></tr>
<tr><td>I didn't <b>use</b> to like fish.</td><td>Did you <b>use</b> to walk to school?</td></tr></table>
<div class="tip">După did / didn't scriem <b>use</b> (fără d), la fel ca la orice verb: <i>didn't go, didn't use to</i>.</div>` },
    { h: 'used to sau Past Simple?', html: `<p>Cu o dată sau un număr exact de ori folosești Past Simple: <i>I went to Italy <b>three times</b></i> (nu <s>used to go three times</s>).</p>
<p>Prezent: pentru obiceiuri de acum folosești <b>usually</b> + Present Simple, nu „use to”: <i>I usually get up at 7.</i></p>
<div class="note">Nu confunda cu <b>be used to + -ing</b> (a fi obișnuit cu): <i>I'm used to getting up early.</i> — o vei învăța la B1.</div>` },
  ],
  exercises: [
    T("Completează: When I was young, I ___ (play) football every day. (obicei care nu mai e)", "used to play"),
    T("Completează (negativ): I ___ like vegetables, but now I love them.", ["didn't use to", "did not use to"]),
    T("Completează întrebarea: Did you ___ to have long hair?", "use"),
    T("Completează: There ___ to be a bank on this corner.", "used"),
    M("My grandfather ___ smoke, but he stopped in 1990.", ["used to", "use to", "was used to"], "used to"),
    M("Did she ___ work here?", ["use to", "used to", "uses to"], "use to"),
    M("I ___ to Paris three times last year.", ["went", "used to go", "use to go"], "went", "Număr exact de ori → Past Simple."),
    M("„De obicei beau ceai dimineața.” (acum)", ["I usually drink tea in the morning.", "I use to drink tea in the morning.", "I used to drink tea in the morning."], "I usually drink tea in the morning."),
    M("„Pe vremuri locuiam la țară.”", ["I used to live in the countryside.", "I was used to live in the countryside.", "I use to live in the countryside."], "I used to live in the countryside."),
    M("We didn't ___ have a car.", ["use to", "used to", "using to"], "use to"),
    T("Completează: She ___ (be) very shy, but now she's very confident.", "used to be"),
    M("Care propoziție e corectă?", ["He used to be a teacher.", "He use to be a teacher.", "He used to was a teacher."], "He used to be a teacher."),
    O("Ordonează: used / I / glasses / wear / to", "I used to wear glasses."),
  ],
},
{
  id: 'a2-12', level: 'A2', title: 'Cantități: much, many, a few, a little', sub: 'numărabil / nenumărabil · how much / how many · too much, enough',
  sections: [
    { h: 'Numărabil sau nenumărabil?', html: `<p>Substantivele nenumărabile nu au plural și nu primesc a/an. Unele sunt numărabile în română, dar <b>nenumărabile în engleză</b>:</p>
<p><b>information, advice, news, furniture, luggage, homework, money, bread, work, weather, hair</b> (părul de pe cap).</p>
<div class="note">Greșit: <s>informations</s>, <s>an advice</s>, <s>furnitures</s>, <s>a good news</s>.<br>Corect: <b>some information</b>, <b>a piece of advice</b>, <b>some furniture</b>, <b>good news</b> (cu verb la singular: <i>The news <b>is</b> good</i>).</div>` },
    { h: 'much, many, a lot of', html: `<table><tr><th></th><th>Numărabil (plural)</th><th>Nenumărabil</th></tr>
<tr><td>mult(e)</td><td>many people · a lot of people</td><td>much time · a lot of time</td></tr>
<tr><td>puțin(e), câteva</td><td>a few friends</td><td>a little money</td></tr>
<tr><td>întrebare</td><td>How many apples?</td><td>How much water?</td></tr>
<tr><td>prea mult(e)</td><td>too many cars</td><td>too much noise</td></tr>
<tr><td>destul</td><td colspan="2">enough chairs · enough time (enough stă ÎNAINTEA substantivului)</td></tr></table>
<div class="tip">În propoziții afirmative se folosește mai natural <b>a lot of</b>; <b>much</b> apare mai ales în negații și întrebări: <i>I don't have much time.</i></div>` },
  ],
  exercises: [
    M("How ___ money do you need?", ["much", "many", "lot"], "much"),
    M("How ___ brothers have you got?", ["many", "much", "lot of"], "many"),
    M("I need some ___.", ["information", "informations", "an information"], "information"),
    M("Can I give you ___?", ["some advice", "an advice", "some advices"], "some advice"),
    M("The news ___ very good today.", ["is", "are", "were"], "is"),
    M("There are ___ people here. (câțiva)", ["a few", "a little", "much"], "a few"),
    M("Add ___ salt. (puțină)", ["a little", "a few", "many"], "a little"),
    M("There's ___ traffic. Let's walk.", ["too much", "too many", "enough many"], "too much"),
    M("We haven't got ___ chairs for everyone.", ["enough", "much", "a little"], "enough"),
    T("Completează: There were too ___ people at the concert.", "many"),
    T("Completează: I don't have ___ free time. (much / many)", "much"),
    T("Corectează: „We bought new furnitures.”", "We bought new furniture."),
    O("Ordonează: much / how / does / it / cost / ?", "How much does it cost?"),
  ],
},
{
  id: 'a2-13', level: 'A2', title: 'Adverbe de mod · too și enough', sub: 'slowly, well, fast · too hot, old enough',
  sections: [
    { h: 'Adjectiv sau adverb?', html: `<p>Adjectivul descrie un <b>substantiv</b>; adverbul descrie un <b>verb</b> (cum faci ceva). În română adesea arată la fel („vorbește frumos”), în engleză nu:</p>
<table><tr><th>Adjectiv</th><th>Adverb</th><th>Exemplu</th></tr>
<tr><td>slow</td><td>slowly</td><td>Please speak slowly.</td></tr>
<tr><td>careful</td><td>carefully</td><td>Drive carefully!</td></tr>
<tr><td>easy</td><td>easily</td><td>She won easily.</td></tr>
<tr><td>good</td><td><b>well</b></td><td>He speaks English very well.</td></tr>
<tr><td>fast / hard / late / early</td><td><b>fast / hard / late / early</b></td><td>She works hard. He drives fast.</td></tr></table>
<div class="note">Greșit: <s>She sings good.</s> Corect: <b>She sings well.</b> (Dar: <i>I feel good</i> — după feel, look, be, seem vine adjectivul.)</div>
<div class="tip"><b>hardly</b> NU înseamnă „din greu”, ci „abia, aproape deloc”: <i>I hardly know him.</i></div>` },
    { h: 'too și enough', html: `<ul class="ex"><li>This coffee is <b>too hot</b>. — Cafeaua e prea fierbinte.</li><li>He's <b>old enough</b> to drive. — E destul de mare ca să conducă. (enough DUPĂ adjectiv)</li><li>It isn't <b>warm enough</b> to swim. — Nu e destul de cald ca să înotăm.</li><li>I don't have <b>enough money</b>. (enough ÎNAINTE de substantiv)</li></ul>
<div class="note"><b>too</b> = prea (negativ: e o problemă). <b>very</b> = foarte. <i>It's very expensive, but I'll buy it.</i> / <i>It's too expensive — I can't buy it.</i></div>` },
  ],
  exercises: [
    T("Adverbul de la slow:", "slowly"),
    T("Adverbul de la careful:", "carefully"),
    T("Adverbul de la easy:", "easily"),
    T("Adverbul de la good:", "well"),
    M("He plays the guitar very ___.", ["well", "good", "goodly"], "well"),
    M("She works very ___.", ["hard", "hardly", "hardy"], "hard"),
    M("Please drive ___. The road is wet.", ["carefully", "careful", "care"], "carefully"),
    M("This soup looks ___!", ["delicious", "deliciously", "delicious well"], "delicious", "După look → adjectiv."),
    M("I can't drink it — it's ___ hot.", ["too", "very", "enough"], "too"),
    M("She isn't ___ to watch this film.", ["old enough", "enough old", "too old enough"], "old enough"),
    M("We don't have ___ for a taxi.", ["enough money", "money enough", "too money"], "enough money"),
    T("Completează: The bus was ___ full, so we waited for the next one. (prea)", "too"),
    O("Ordonează: very / speaks / English / she / well", "She speaks English very well."),
  ],
},
{
  id: 'a2-14', level: 'A2', title: 'Verb + -ing sau verb + to', sub: 'enjoy cooking · want to go · like doing / like to do',
  sections: [
    { h: 'Care verbe cer -ing și care cer to?', html: `<table><tr><th>+ -ing</th><th>+ to + verb</th></tr>
<tr><td>enjoy, finish, mind, avoid, stop, practise, suggest, can't stand, don't mind</td><td>want, need, decide, hope, plan, learn, would like, promise, forget, try, agree, offer</td></tr>
<tr><td>I enjoy cooking. · Do you mind waiting?</td><td>I want to learn Japanese. · She decided to stay.</td></tr></table>
<p><b>like, love, hate, prefer, start, begin</b> merg cu ambele, cu sens aproape la fel: <i>I like swimming / I like to swim.</i></p>
<div class="note">Dar <b>would like</b> cere mereu <b>to</b>: <i>I'd like to go</i> (nu <s>I'd like going</s>).</div>` },
    { h: 'După prepoziție: mereu -ing', html: `<ul class="ex"><li>I'm good <b>at</b> cooking. — Mă pricep la gătit.</li><li>She's interested <b>in</b> learning Chinese. — E interesată să învețe chineză.</li><li>Thanks <b>for</b> helping me. — Mersi că m-ai ajutat.</li><li>How <b>about</b> going to the cinema? — Ce-ai zice să mergem la film?</li></ul>
<p>Și ca subiect: <i><b>Swimming</b> is good for you.</i> — Înotul e sănătos.</p>` },
    { h: 'Scop: to = ca să', html: `<p>„Ca să / pentru a” se traduce simplu cu <b>to</b>: <i>I went to the shop <b>to buy</b> milk.</i> (nu <s>for to buy</s>, nu <s>for buy</s>).</p>` },
  ],
  exercises: [
    M("I enjoy ___ in the mountains.", ["walking", "to walk", "walk"], "walking"),
    M("She wants ___ a doctor.", ["to become", "becoming", "become"], "to become"),
    M("Have you finished ___ the report?", ["writing", "to write", "write"], "writing"),
    M("We decided ___ at home.", ["to stay", "staying", "stay"], "to stay"),
    M("Would you like ___ something?", ["to drink", "drinking", "drink"], "to drink"),
    M("Do you mind ___ the window?", ["opening", "to open", "open"], "opening"),
    M("I'm interested ___ photography.", ["in learning", "to learn", "in learn"], "in learning"),
    M("I went to the bank ___ some money.", ["to get", "for getting", "for to get"], "to get", "Scop: to + verb."),
    T("Completează: She's good at ___ (draw).", "drawing"),
    T("Completează: I hope ___ (see) you soon.", "to see"),
    T("Completează: Thanks for ___ (come)!", "coming"),
    T("Completează: ___ (smoke) is bad for your health.", "Smoking"),
    O("Ordonează: learning / I / English / enjoy", "I enjoy learning English."),
  ],
},
{
  id: 'a2-15', level: 'A2', title: 'something, anyone, nowhere · pronume reflexive', sub: 'some- / any- / no- / every- · myself, yourself',
  sections: [
    { h: 'some-, any-, no-, every-', html: `<table><tr><th></th><th>-thing (lucru)</th><th>-body / -one (persoană)</th><th>-where (loc)</th></tr>
<tr><td>some-</td><td>something</td><td>somebody / someone</td><td>somewhere</td></tr>
<tr><td>any-</td><td>anything</td><td>anybody / anyone</td><td>anywhere</td></tr>
<tr><td>no-</td><td>nothing</td><td>nobody / no one</td><td>nowhere</td></tr>
<tr><td>every-</td><td>everything</td><td>everybody / everyone</td><td>everywhere</td></tr></table>
<p>Ca la some/any: <b>some-</b> în afirmații (și oferte), <b>any-</b> în întrebări și negații.</p>
<div class="note">În engleză <b>o singură negație</b> într-o propoziție! Româna: „Nu văd nimic.” Engleza: <b>I don't see anything.</b> sau <b>I see nothing.</b> — niciodată <s>I don't see nothing</s>.</div>
<p><b>everybody / everything</b> cer verb la singular: <i>Everybody <b>is</b> here.</i> (deși în română „toți sunt”).</p>` },
    { h: 'Pronume reflexive', html: `<p><b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b></p>
<ul class="ex"><li>I cut myself. — M-am tăiat.</li><li>Help yourself! — Servește-te!</li><li>She made the cake herself. — A făcut tortul singură.</li><li>Enjoy yourselves! — Distracție plăcută!</li></ul>
<div class="note">Multe verbe reflexive în română NU sunt reflexive în engleză: <i>a se trezi = wake up, a se îmbrăca = get dressed, a se simți = feel, a se relaxa = relax, a se întâlni = meet</i>. Greșit: <s>I feel myself good.</s></div>` },
  ],
  exercises: [
    M("Is there ___ in the fridge? I'm hungry.", ["anything", "something nothing", "nothing"], "anything"),
    M("I don't know ___ here.", ["anybody", "nobody", "somebody"], "anybody", "O singură negație: don't + anybody."),
    M("„Nu am văzut pe nimeni.”", ["I didn't see anyone.", "I didn't see no one.", "I didn't see nobody."], "I didn't see anyone."),
    M("___ is waiting for you outside.", ["Somebody", "Anybody", "Nobody somebody"], "Somebody"),
    M("Everybody ___ happy.", ["is", "are", "be"], "is"),
    M("I've looked ___ for my keys.", ["everywhere", "anywhere", "nowhere"], "everywhere"),
    M("I feel ___ today.", ["great", "myself great", "me great"], "great", "feel nu e reflexiv în engleză."),
    T("Completează: There's ___ at the door. Can you open it? (cineva)", ["someone", "somebody"]),
    T("Completează: I have ___ to wear! (nimic — fără not)", "nothing"),
    T("Completează: She lives alone and looks after ___.", "herself"),
    T("Completează: Did you hurt ___? (tu)", "yourself"),
    T("Completează: Let's go ___ warm this winter. (undeva)", "somewhere"),
    O("Ordonează: nothing / there / is / the / in / box", "There is nothing in the box."),
  ],
},
{
  id: 'a2-16', level: 'A2', title: 'Propoziții relative', sub: 'who, which, that, where · the man who…',
  sections: [
    { h: 'who, which, that, where', html: `<table><tr><th>Pronume</th><th>Pentru</th><th>Exemplu</th></tr>
<tr><td><b>who</b></td><td>persoane</td><td>She's the woman who lives next door.</td></tr>
<tr><td><b>which</b></td><td>lucruri, animale</td><td>This is the book which I told you about.</td></tr>
<tr><td><b>that</b></td><td>persoane și lucruri (mai informal)</td><td>The man that called you is here.</td></tr>
<tr><td><b>where</b></td><td>locuri</td><td>That's the hotel where we stayed.</td></tr></table>
<div class="note">Românul „care” e mereu la fel. În engleză alegi după persoană/lucru: <i>the girl <b>who</b></i>, <i>the car <b>which</b></i>. Nu repeta pronumele: <s>the man who I met him</s> → <b>the man who I met</b>.</div>` },
    { h: 'Când poți lăsa pronumele deoparte', html: `<p>Dacă după who/which/that urmează <b>alt subiect</b>, pronumele poate lipsi:</p>
<ul class="ex"><li>The film (that) we saw was great. — Filmul pe care l-am văzut a fost grozav.</li><li>The people (who) I work with are nice. — Oamenii cu care lucrez sunt drăguți.</li></ul>
<p>Dar nu poate lipsi când e subiect: <i>The man <b>who</b> lives here is a doctor.</i></p>` },
  ],
  exercises: [
    M("A doctor is a person ___ helps sick people.", ["who", "which", "where"], "who"),
    M("This is the phone ___ I bought last week.", ["which", "who", "where"], "which"),
    M("That's the restaurant ___ we had our first date.", ["where", "which", "who"], "where"),
    M("The woman ___ works in that shop is my aunt.", ["who", "which", "she"], "who"),
    M("Alege propoziția corectă:", ["The man who I met was very nice.", "The man who I met him was very nice.", "The man which I met was very nice."], "The man who I met was very nice."),
    M("În care propoziție poate lipsi „that”?", ["The cake that you made was delicious.", "The bus that goes to the airport is late.", "A dog that bites is dangerous."], "The cake that you made was delicious.", "După that urmează alt subiect (you)."),
    T("Completează: I have a friend ___ speaks five languages.", ["who", "that"]),
    T("Completează: Is this the bus ___ goes to the centre?", ["which", "that"]),
    T("Completează: This is the village ___ I grew up.", "where"),
    T("Completează: The students ___ passed the exam got a certificate.", ["who", "that"]),
    M("A dictionary is a book ___ explains words.", ["that", "who", "where"], "that"),
    M("„Persoana cu care am vorbit…”", ["The person I spoke to…", "The person which I spoke…", "The person who I spoke to him…"], "The person I spoke to…"),
    O("Ordonează: is / the / that / I / where / live / house", "That is the house where I live."),
  ],
},
{
  id: 'a2-17', level: 'A2', title: 'Condiționalul 0 și 1', sub: 'If you heat ice, it melts · If it rains, we\'ll stay home',
  sections: [
    { h: 'Condiționalul 0: adevăruri generale', html: `<p><b>If + Present Simple, Present Simple</b> — ceva ce se întâmplă mereu:</p>
<ul class="ex"><li>If you heat water to 100°C, it boils. — Dacă încălzești apa la 100°C, fierbe.</li><li>If I drink coffee late, I can't sleep. — Dacă beau cafea seara târziu, nu pot dormi.</li></ul>` },
    { h: 'Condiționalul 1: o situație reală în viitor', html: `<p><b>If + Present Simple, will + verb</b>:</p>
<ul class="ex"><li>If it rains tomorrow, we'll stay at home. — Dacă plouă mâine, stăm acasă.</li><li>If you don't hurry, you'll miss the bus. — Dacă nu te grăbești, pierzi autobuzul.</li><li>I'll call you if I have time. — Te sun dacă am timp.</li></ul>
<div class="note">Greșeala tipică (din română, „dacă va ploua”): <s>If it will rain, …</s>. După <b>if</b> NU folosești will: <b>If it rains, …</b></div>` },
    { h: 'when, as soon as, before, after, until + prezent', html: `<p>Aceeași regulă pentru <b>when</b> (când), <b>as soon as</b> (imediat ce), <b>before</b>, <b>after</b>, <b>until</b> cu sens de viitor:</p>
<ul class="ex"><li>I'll call you when I arrive. — Te sun când ajung.</li><li>As soon as I finish, I'll help you. — Imediat ce termin, te ajut.</li><li>Wait here until I come back. — Așteaptă aici până mă întorc.</li></ul>
<p><b>unless</b> = if … not: <i>We'll go unless it rains.</i> — Mergem, dacă nu plouă.</p>` },
  ],
  exercises: [
    M("If it ___ tomorrow, we'll go to the beach.", ["is sunny", "will be sunny", "would be sunny"], "is sunny", "După if → prezent."),
    M("If you heat ice, it ___.", ["melts", "will melt", "melted"], "melts", "Adevăr general → condiționalul 0."),
    M("I'll text you when I ___ home.", ["get", "will get", "got"], "get"),
    M("If you don't study, you ___ the exam.", ["won't pass", "don't pass", "not pass"], "won't pass"),
    M("We'll start as soon as everybody ___.", ["arrives", "will arrive", "arrive"], "arrives"),
    T("Completează: If I ___ (see) Maria, I'll tell her.", "see"),
    T("Completează: If you press this button, the machine ___ (stop). (adevăr general)", "stops"),
    T("Completează: If it rains, we ___ (stay) at home.", ["'ll stay", "will stay"]),
    T("Completează: I'll wait here until you ___ (come) back.", "come"),
    T("Completează: Don't call me ___ it's important. (dacă nu)", "unless"),
    M("Corectează: „If you will need help, call me.”", ["If you need help, call me.", "If you would need help, call me.", "If you needed help, call me."], "If you need help, call me."),
    M("What will you do if you ___ the job?", ["don't get", "won't get", "not get"], "don't get"),
    O("Ordonează: if / late / I'll / I'm / call / you", ["I'll call you if I'm late.", "If I'm late I'll call you."]),
  ],
},
{
  id: 'a2-18', level: 'A2', title: 'make sau do? · expresii cu get și have', sub: 'make a mistake, do homework · get home, have a good time',
  sections: [
    { h: 'make = a produce, a crea · do = a face o activitate', html: `<table><tr><th>make</th><th>do</th></tr>
<tr><td>make a mistake (o greșeală)</td><td>do homework (tema)</td></tr>
<tr><td>make a cake / dinner / coffee</td><td>do the shopping / the washing-up / the housework</td></tr>
<tr><td>make a decision (o decizie)</td><td>do exercise / sport</td></tr>
<tr><td>make a phone call</td><td>do a course / an exam</td></tr>
<tr><td>make friends (a-și face prieteni)</td><td>do your best (a face tot posibilul)</td></tr>
<tr><td>make money (a face bani)</td><td>do business (a face afaceri)</td></tr>
<tr><td>make a noise (zgomot)</td><td>do someone a favour (o favoare)</td></tr>
<tr><td>make a plan / an appointment</td><td>do nothing / something / anything</td></tr></table>
<div class="note">Greșit: <s>do a mistake</s>, <s>make homework</s>, <s>make sport</s>. Întrebarea generală „ce faci?” = <b>What are you doing?</b>; „cu ce te ocupi?” = <b>What do you do?</b></div>` },
    { h: 'get — verbul cu multe sensuri', html: `<table><tr><th>get +</th><th>sens</th><th>exemplu</th></tr>
<tr><td>loc</td><td>a ajunge</td><td>I got home at ten.</td></tr>
<tr><td>obiect</td><td>a primi, a obține, a lua</td><td>I got an email. · Can you get some bread?</td></tr>
<tr><td>adjectiv</td><td>a deveni</td><td>It's getting dark. · She got angry.</td></tr>
<tr><td>expresii</td><td></td><td>get up, get married, get lost, get better, get on the bus</td></tr></table>` },
    { h: 'have ca acțiune', html: `<p><b>have</b> + mâncare/activitate: <i>have breakfast, have a shower, have a party, have a good time, have a rest, have a look</i>. Aici poate sta la forma continuă: <i>We're having lunch.</i></p>` },
  ],
  exercises: [
    M("I always ___ mistakes in my homework.", ["make", "do", "have"], "make"),
    M("Have you ___ your homework?", ["done", "made", "got"], "done"),
    M("I need to ___ a decision.", ["make", "do", "get"], "make"),
    M("Can you ___ me a favour?", ["do", "make", "get"], "do"),
    M("She ___ exercise every morning.", ["does", "makes", "has"], "does"),
    M("Shh! Don't ___ a noise.", ["make", "do", "get"], "make"),
    M("What time did you ___ home last night?", ["get", "make", "do"], "get", "get + loc = a ajunge."),
    M("It's ___ cold. Close the window.", ["getting", "making", "doing"], "getting", "get + adj = a deveni."),
    T("Completează: I'll ___ the shopping on Saturday.", "do"),
    T("Completează: Let's ___ a cake for her birthday.", "make"),
    T("Completează: We ___ a great time at the party. (have — trecut)", "had"),
    T("Completează: He ___ a lot of money in his new job. (make — prezent)", "makes"),
    M("„Cu ce te ocupi?”", ["What do you do?", "What are you making?", "What do you make?"], "What do you do?"),
  ],
},
{
  id: 'a2-19', level: 'A2', title: 'So do I, Neither do I · too / either', sub: 'a fi de acord pe scurt · răspunsuri scurte',
  sections: [
    { h: 'So do I / Neither do I', html: `<p>Ca să spui „și eu” sau „nici eu”, repeți <b>auxiliarul</b> din propoziția celuilalt:</p>
<table><tr><th>Celălalt spune</th><th>Și eu</th><th>Nici eu</th></tr>
<tr><td>I like jazz.</td><td><b>So do I.</b></td><td></td></tr>
<tr><td>I'm tired.</td><td><b>So am I.</b></td><td></td></tr>
<tr><td>I went to bed late.</td><td><b>So did I.</b></td><td></td></tr>
<tr><td>I can't swim.</td><td></td><td><b>Neither can I.</b></td></tr>
<tr><td>I haven't seen it.</td><td></td><td><b>Neither have I.</b></td></tr>
<tr><td>I don't eat meat.</td><td></td><td><b>Neither do I.</b></td></tr></table>
<p>Informal: <i>Me too. / Me neither.</i> · Dacă NU ești de acord: <i>I like jazz. — Oh, I don't.</i></p>` },
    { h: 'too și either', html: `<ul class="ex"><li>I'm hungry. — I'm hungry <b>too</b>. (și eu, afirmativ)</li><li>She doesn't like fish. — I don't like it <b>either</b>. (nici eu, negativ)</li></ul>
<div class="note">În propoziții negative nu se folosește too: <s>I don't like it too</s> → <b>I don't like it either.</b></div>` },
    { h: 'Răspunsuri scurte', html: `<p>„Da / nu” simplu poate suna nepoliticos. Englezii repetă auxiliarul: <i>Do you like it? — Yes, I do. · Have you been there? — No, I haven't. · Can you drive? — Yes, I can. · Did she call? — No, she didn't.</i></p>` },
  ],
  exercises: [
    M("I love pizza. — ___", ["So do I.", "So am I.", "Neither do I."], "So do I."),
    M("I'm really tired. — ___", ["So am I.", "So do I.", "Neither am I."], "So am I."),
    M("I can't dance. — ___", ["Neither can I.", "So can I.", "Neither do I."], "Neither can I."),
    M("I didn't sleep well. — ___", ["Neither did I.", "So did I.", "Neither do I."], "Neither did I."),
    M("I've finished. — ___", ["So have I.", "So did I.", "So am I."], "So have I."),
    M("He doesn't eat meat, and I don't eat it ___.", ["either", "too", "neither"], "either"),
    M("Ana is from Brazil, and Pedro is from Brazil ___.", ["too", "either", "so"], "too"),
    T("Completează: I went to the concert. — So ___ I.", "did"),
    T("Completează: I haven't got a car. — Neither ___ I.", "have"),
    T("Răspuns scurt: Do you speak French? — Yes, I ___.", "do"),
    T("Răspuns scurt: Have you been to Wales? — No, I ___.", ["haven't", "have not"]),
    T("Răspuns scurt: Can your sister swim? — Yes, she ___.", "can"),
    M("I'm not hungry. — ___", ["Me neither.", "Me too.", "So am I."], "Me neither."),
  ],
},
{
  id: 'a2-20', level: 'A2', title: 'Pasivul (prezent și trecut)', sub: 'is made, was built · by',
  sections: [
    { h: 'Forma: be + participiul trecut', html: `<p>Pasivul pune accentul pe ce se întâmplă, nu pe cine face acțiunea:</p>
<table><tr><th>Timp</th><th>Activ</th><th>Pasiv</th></tr>
<tr><td>Present Simple</td><td>They make cars here.</td><td>Cars <b>are made</b> here.</td></tr>
<tr><td>Past Simple</td><td>Someone stole my bike.</td><td>My bike <b>was stolen</b>.</td></tr></table>
<ul class="ex"><li>English is spoken all over the world. — Engleza se vorbește în toată lumea.</li><li>The bridge was built in 1894. — Podul a fost construit în 1894.</li><li>Breakfast is served from 7 to 10. — Micul dejun se servește de la 7 la 10.</li></ul>
<div class="tip">Româna folosește des „se” (<i>se vorbește, se vinde</i>). În engleză aceasta devine adesea pasiv: <i>is spoken, is sold</i>.</div>` },
    { h: 'by = de (către)', html: `<p>Când vrei să spui cine a făcut acțiunea: <i>Hamlet was written <b>by</b> Shakespeare.</i> · <i>The Mona Lisa was painted by Leonardo da Vinci.</i></p>
<p>Întrebări: <i>Where <b>was</b> it <b>made</b>? · When <b>were</b> the pyramids <b>built</b>?</i></p>` },
  ],
  exercises: [
    T("Completează (pasiv prezent): Coffee ___ (grow) in Brazil.", "is grown"),
    T("Completează (pasiv trecut): The Eiffel Tower ___ (build) in 1889.", "was built"),
    T("Completează (pasiv trecut): My phone ___ (steal) last night.", "was stolen"),
    T("Completează (pasiv prezent): These shoes ___ (make) in Italy.", "are made"),
    T("Completează: The book was written ___ a young author.", "by"),
    M("English ___ in many countries.", ["is spoken", "is speak", "speaks"], "is spoken"),
    M("The letters ___ yesterday.", ["were sent", "was sent", "are sent"], "were sent"),
    M("When ___ this house built?", ["was", "did", "is"], "was"),
    M("„Aici se vând bilete.”", ["Tickets are sold here.", "Tickets sell here.", "Here sells tickets."], "Tickets are sold here."),
    M("Pasivul de la: „They cancelled the flight.”", ["The flight was cancelled.", "The flight is cancelled.", "The flight cancelled."], "The flight was cancelled."),
    M("The windows ___ every week.", ["are cleaned", "is cleaned", "clean"], "are cleaned"),
    M("Who was „Romeo and Juliet” written ___?", ["by", "from", "of"], "by"),
    O("Ordonează: in / was / born / where / she / ?", "Where was she born?"),
  ],
},
];
