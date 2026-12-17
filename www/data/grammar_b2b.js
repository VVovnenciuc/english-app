// Lecții de gramatică B2 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b2-11', level: 'B2', title: 'Verbe de raportare', sub: 'advise sb to · deny + -ing · suggest that · accuse sb of',
  sections: [
    { h: 'De ce nu doar „said”?', html: `<p>În vorbirea indirectă, la B2 folosim verbe care rezumă intenția vorbitorului. Fiecare are tiparul lui:</p>
<table><tr><th>tipar</th><th>verbe</th><th>exemplu</th></tr>
<tr><td>verb + to</td><td>agree, offer, promise, refuse, threaten</td><td>She <b>refused to pay</b>.</td></tr>
<tr><td>verb + persoană + to</td><td>advise, ask, encourage, invite, remind, tell, warn</td><td>He <b>advised me to rest</b>.</td></tr>
<tr><td>verb + -ing</td><td>admit, deny, recommend, suggest</td><td>He <b>denied taking</b> the money.</td></tr>
<tr><td>verb + prepoziție + -ing</td><td>{apologise|apologize} for, insist on, accuse sb of, blame sb for, congratulate sb on</td><td>They <b>accused him of lying</b>.</td></tr>
<tr><td>verb + that</td><td>explain, admit, complain, insist, suggest</td><td>She <b>explained that</b> the shop was closed.</td></tr></table>` },
    { h: 'Capcana suggest', html: `<ul class="ex"><li>He <b>suggested going</b> to the beach.</li><li>He <b>suggested that we (should) go</b> to the beach.</li><li>Greșit: <s>He suggested us to go</s>.</li></ul>
<div class="tip">La fel <b>recommend</b>: <i>I recommend booking early</i> / <i>I recommend that you book early</i>.</div>` },
  ],
  exercises: [
    T("Raportează cu refuse: „I won't help you.” → He ___ to help me.", "refused"),
    T("Raportează cu deny: „I didn't break the window.” → She denied ___ the window.", ["breaking", "having broken"]),
    T("Completează: The doctor advised him ___ smoking.", "to stop"),
    T("Completează: They accused her ___ stealing the money.", "of"),
    T("Completează: He {apologised|apologized} ___ being late.", "for"),
    M("„Let's eat out tonight,” she said. → She suggested ___ out.", ["eating", "to eat", "us to eat"], "eating"),
    M("„I'll carry your bag,” he said. → He ___ to carry my bag.", ["offered", "suggested", "insisted"], "offered"),
    M("„Don't touch the wire!” → She ___ us not to touch the wire.", ["warned", "denied", "suggested"], "warned"),
    M("„Yes, I lied,” he said. → He ___ lying.", ["admitted", "refused", "promised"], "admitted"),
    M("„You must stay for dinner!” → She ___ on us staying for dinner.", ["insisted", "offered", "agreed"], "insisted"),
    M("„Don't forget to lock the door.” → He ___ me to lock the door.", ["reminded", "remembered", "suggested"], "reminded"),
    M("„Well done on passing the exam!” → They congratulated me ___ the exam.", ["on passing", "for pass", "to pass"], "on passing"),
    O("Ordonează: she / encouraged / me / to / apply / for / the / job", "She encouraged me to apply for the job."),
  ],
},
{
  id: 'b2-12', level: 'B2', title: 'Propoziții relative avansate', sub: 'in which · most of whom · which (despre toată propoziția)',
  sections: [
    { h: 'Prepoziție + whom / which', html: `<ul class="ex"><li>The man <b>to whom</b> I spoke… (formal) = The man (who) I spoke <b>to</b>… (informal)</li><li>The house <b>in which</b> she was born… = The house (that) she was born <b>in</b>… = The house <b>where</b> she was born…</li></ul>
<div class="tip">După prepoziție <b>nu</b> putem folosi who sau that: <s>to who</s>, <s>in that</s>.</div>` },
    { h: 'Cuantificator + of whom / of which', html: `<ul class="ex"><li>I have three brothers, <b>all of whom</b> live abroad. — …toți locuiesc în străinătate.</li><li>She wrote ten books, <b>two of which</b> became films.</li><li><b>none of whom</b>, <b>most of which</b>, <b>some of whom</b>…</li></ul>` },
    { h: 'which despre toată propoziția; whose', html: `<ul class="ex"><li>He passed the exam, <b>which</b> surprised everyone. — …ceea ce i-a surprins pe toți. (nu <s>what</s>!)</li><li>The woman <b>whose</b> car was stolen called the police. — Femeia a cărei mașină…</li></ul>
<div class="note">„<b>Ceea ce</b>” la începutul unei propoziții relative = <b>which</b>, nu <s>what</s>: <i>She didn't call, <b>which</b> was strange.</i></div>` },
  ],
  exercises: [
    T("Completează: He forgot my birthday, ___ really upset me.", "which"),
    T("Completează: The colleague ___ laptop was stolen is very upset.", "whose"),
    T("Completează: She has two sons, both of ___ are doctors.", "whom"),
    T("Completează: This is the town in ___ I grew up.", "which"),
    M("The person ___ I sent the letter never replied.", ["to whom", "to who", "to that"], "to whom"),
    M("„A întârziat, ceea ce m-a enervat.”", ["He was late, which annoyed me.", "He was late, what annoyed me.", "He was late, that annoyed me."], "He was late, which annoyed me."),
    M("I bought five books, none of ___ I've read.", ["which", "them", "that"], "which"),
    M("The students, most of ___ were tired, went home early.", ["whom", "who", "them"], "whom"),
    M("That's the hotel ___ we stayed last year.", ["where", "which", "in that"], "where"),
    M("Care e corect?", ["The company I work for is growing fast.", "The company for that I work is growing fast.", "The company for who I work is growing fast."], "The company I work for is growing fast.", "După prepoziție nu stă that sau who."),
    M("Varianta formală: The issue that we talked about…", ["The issue about which we talked…", "The issue about that we talked…", "The issue which about we talked…"], "The issue about which we talked…"),
    M("The singer, ___ songs I love, is coming to London.", ["whose", "who's", "which"], "whose"),
    O("Ordonează: she / has / three / cats / all / of / which / are / black", "She has three cats, all of which are black."),
  ],
},
{
  id: 'b2-13', level: 'B2', title: 'Propoziții participiale', sub: 'Feeling tired, I… · Built in 1890, the… · Having finished, she…',
  sections: [
    { h: 'Participiul în -ing (activ)', html: `<p>Înlocuiește o propoziție cu același subiect (stil scris, mai concis):</p>
<ul class="ex"><li><b>Feeling</b> tired, I went to bed. = Because I felt tired…</li><li><b>Walking</b> home, I saw an accident. = While I was walking home…</li><li>The woman <b>sitting</b> by the window is my aunt. = …who is sitting…</li></ul>` },
    { h: 'Participiul trecut (pasiv) și Having done', html: `<ul class="ex"><li><b>Built</b> in 1890, the bridge is still in use. = It was built…</li><li>The cars <b>made</b> in this factory are exported. = …which are made…</li><li><b>Having finished</b> her homework, she went out. = After she had finished… (acțiune anterioară)</li></ul>` },
    { h: 'Atenție la subiect', html: `<p>Subiectul participiului trebuie să fie același cu al propoziției principale:</p>
<ul class="ex"><li>Greșit: <s>Walking down the street, a tree fell on me.</s> (copacul nu mergea pe stradă!)</li><li>Corect: <b>Walking down the street, I saw a tree fall.</b></li></ul>` },
  ],
  exercises: [
    T("Completează: ___ (feel) hungry, we stopped at a café.", "Feeling"),
    T("Completează: ___ (write) in 1605, the play is still popular today.", "Written"),
    T("Completează: ___ (finish) the report, she sent it to her boss. (după ce terminase)", "Having finished"),
    T("Completează: The man ___ (stand) at the door is my uncle.", "standing"),
    M("___ in Italy, these shoes are very expensive.", ["Made", "Making", "Having made"], "Made"),
    M("___ the door, I {realised|realized} I had left my keys inside.", ["Having closed", "Closed", "Being closed"], "Having closed"),
    M("Most of the people ___ to the party were students.", ["invited", "inviting", "having invited"], "invited"),
    M("___ that she was busy, I didn't call her.", ["Knowing", "Known", "Having known"], "Knowing"),
    M("Care e corect?", ["Looking out of the window, I saw a fox.", "Looking out of the window, a fox appeared.", "Looked out of the window, I saw a fox."], "Looking out of the window, I saw a fox."),
    M("The bridge ___ last year is already damaged.", ["built", "building", "having built"], "built"),
    M("___ by the news, she started to cry.", ["Shocked", "Shocking", "Having shocked"], "Shocked"),
    M("Passengers ___ to London should change at Crewe.", ["{travelling|traveling}", "{travelled|traveled}", "having travel"], "{travelling|traveling}"),
    O("Ordonează: having / lost / his / job / he / moved / home", "Having lost his job, he moved home."),
  ],
},
{
  id: 'b2-14', level: 'B2', title: 'Inversiunea pentru emfază', sub: 'Never have I… · Not only… but · Hardly… when · No sooner… than',
  sections: [
    { h: 'Adverb negativ la început + inversiune', html: `<p>În stil formal sau dramatic, după un adverb negativ/restrictiv punem <b>auxiliarul înaintea subiectului</b>, ca la întrebare:</p>
<ul class="ex"><li><b>Never have I seen</b> such a mess! = I have never seen…</li><li><b>Rarely do we</b> get snow here.</li><li><b>Not only did she</b> win, <b>but</b> she also broke the record.</li><li><b>Under no circumstances should you</b> open this door.</li><li><b>At no time did</b> he mention the money.</li></ul>` },
    { h: 'Hardly / No sooner — „abia… că”', html: `<ul class="ex"><li><b>Hardly had I</b> arrived <b>when</b> the phone rang. — Abia ajunsesem, că a sunat telefonul.</li><li><b>No sooner had</b> we sat down <b>than</b> it started to rain.</li></ul>
<div class="tip">Hardly / Scarcely … <b>when</b>; No sooner … <b>than</b>. Timpul: Past Perfect.</div>` },
    { h: 'Only…, Little…', html: `<ul class="ex"><li><b>Only then did I {realise|realize}</b> the truth. — Abia atunci mi-am dat seama de adevăr.</li><li><b>Only after</b> the meeting <b>did</b> he {apologise|apologize}.</li><li><b>Little did they know</b> what would happen. — Nici nu bănuiau ce avea să se întâmple.</li></ul>` },
  ],
  exercises: [
    T("Completează: Never ___ I heard such a ridiculous story!", "have"),
    T("Completează: Not only ___ he forget my birthday, but he also forgot our anniversary.", "did"),
    T("Completează: No sooner had she left ___ he arrived.", "than"),
    T("Completează: Hardly had we started ___ it began to rain.", "when"),
    M("Rarely ___ such a beautiful sunset.", ["have I seen", "I have seen", "I saw"], "have I seen"),
    M("Under no circumstances ___ your password with anyone.", ["should you share", "you should share", "share you"], "should you share"),
    M("Only then ___ how lucky I was.", ["did I {realise|realize}", "I {realised|realized}", "I did {realise|realize}"], "did I {realise|realize}"),
    M("Little ___ that he was being watched.", ["did he know", "he knew", "knew he"], "did he know"),
    M("„Abia am adormit, că a sunat alarma.”", ["Hardly had I fallen asleep when the alarm went off.", "Hardly I had fallen asleep when the alarm went off.", "Hardly had I fallen asleep than the alarm went off."], "Hardly had I fallen asleep when the alarm went off."),
    M("Not until the next morning ___ the truth.", ["did we discover", "we discovered", "we did discover"], "did we discover"),
    M("Seldom ___ to bed before midnight.", ["does she go", "she goes", "goes she"], "does she go"),
    M("At no time ___ that he was leaving.", ["did he say", "he said", "said he"], "did he say"),
    O("Ordonează: never / have / I / been / so / embarrassed", "Never have I been so embarrassed."),
  ],
},
{
  id: 'b2-15', level: 'B2', title: 'Propoziții scindate (cleft)', sub: 'It was Tom who… · What I need is… · All I want is…',
  sections: [
    { h: 'It is / was … that / who', html: `<p>Ca să punem accent pe o parte a propoziției:</p>
<ul class="ex"><li>Tom broke the window. → <b>It was Tom who</b> broke the window. (nu altcineva)</li><li><b>It was in 2015 that</b> we met. (nu în alt an)</li><li><b>It's</b> the noise <b>that</b> I can't stand.</li></ul>
<div class="tip">Româna pune accent cu „<b>tocmai</b>”, „<b>chiar</b>”, „<b>el a fost cel care</b>…” — engleza folosește des <b>It was … who/that</b>.</div>` },
    { h: 'What … is / was', html: `<ul class="ex"><li>I need a holiday. → <b>What I need is</b> a holiday. — De ce am nevoie e o vacanță.</li><li><b>What surprised me was</b> his reaction.</li><li><b>What happened was (that)</b> the car broke down.</li><li><b>What she did was (to) call</b> the police.</li></ul>` },
    { h: 'All…, The thing…, The reason…', html: `<ul class="ex"><li><b>All I want is</b> some peace and quiet. — Tot ce vreau e puțină liniște.</li><li><b>The thing that</b> annoys me <b>is</b> his attitude.</li><li><b>The reason why</b> I called <b>is</b> to {apologise|apologize}.</li><li><b>The place where</b> we met <b>was</b> a café.</li></ul>` },
  ],
  exercises: [
    T("Completează: It ___ my sister who told me the news. (trecut)", "was"),
    T("Completează: ___ I need is a good night's sleep.", "What"),
    T("Completează: ___ I want is to be left alone. (tot ce)", "All"),
    T("Completează: It was in Paris ___ they first met.", "that"),
    M("„Tocmai prețul m-a surprins.”", ["It was the price that surprised me.", "It was the price what surprised me.", "What surprised me it was the price."], "It was the price that surprised me."),
    M("What I don't understand ___ why she left.", ["is", "it is", "that is"], "is"),
    M("___ annoys me is people talking in the cinema.", ["What", "That", "It"], "What"),
    M("What happened ___ that we got lost.", ["was", "it was", "is that"], "was"),
    M("What you should do ___ talk to your manager.", ["is", "it is", "that"], "is"),
    M("It ___ you who made the mistake, not me!", ["was", "were", "did"], "was"),
    M("The reason ___ I'm calling is to invite you.", ["why", "because", "what"], "why"),
    M("Alege echivalentul accentuat: I love the {colour|color} of the walls.", ["What I love is the {colour|color} of the walls.", "That I love is the {colour|color} of the walls.", "It I love the {colour|color} of the walls."], "What I love is the {colour|color} of the walls."),
    O("Ordonează: what / we / need / is / more / time", "What we need is more time."),
  ],
},
{
  id: 'b2-16', level: 'B2', title: 'Gerunziu și infinitiv (avansat)', sub: 'to have done · being told · need doing · would like … to',
  sections: [
    { h: 'Forme perfecte și pasive', html: `<table><tr><th></th><th>activ</th><th>pasiv</th></tr>
<tr><td>infinitiv</td><td>to do / to have done</td><td>to be done / to have been done</td></tr>
<tr><td>-ing</td><td>doing / having done</td><td>being done / having been done</td></tr></table>
<ul class="ex"><li>I'm glad <b>to have met</b> you. (întâlnirea s-a încheiat)</li><li>She hates <b>being told</b> what to do. — Urăște să i se spună ce să facă.</li><li>He expects <b>to be promoted</b>. — Se așteaptă să fie promovat.</li><li>He denied <b>having seen</b> her.</li></ul>` },
    { h: 'need + -ing; verbe + obiect + to', html: `<ul class="ex"><li>The car <b>needs washing</b>. = The car needs to be washed. — Mașina trebuie spălată.</li><li>I'd like <b>you to meet</b> my parents. (nu <s>I'd like that you meet</s>)</li><li>She wants <b>me to stay</b>. (nu <s>wants that I stay</s>)</li><li>They expect <b>us to finish</b> by Friday.</li></ul>
<div class="tip">„Vreau <b>să vii</b>” → <b>I want you to come</b>. Româna folosește „ca să / să” + subiect; engleza folosește <b>obiect + to</b>.</div>` },
    { h: 'Verbe cu sens diferit (recapitulare B2)', html: `<ul class="ex"><li><b>mean to</b> (a intenționa) / <b>mean -ing</b> (a implica): <i>I didn't mean to hurt you. · Taking the job means moving to Leeds.</i></li><li><b>go on to</b> (a trece apoi la) / <b>go on -ing</b> (a continua): <i>She went on to become a minister. · He went on talking.</i></li><li><b>regret to</b> (a regreta să anunți) / <b>regret -ing</b> (a regreta ce ai făcut).</li></ul>` },
  ],
  exercises: [
    T("Completează: The windows need ___ (clean).", "cleaning"),
    T("Completează: I'd like you ___ (meet) my boss.", "to meet"),
    T("Completează (pasiv -ing): Nobody likes ___ (laugh) at.", "being laughed"),
    T("Completează: I'm sorry ___ (keep) you waiting. (s-a întâmplat deja)", ["to have kept", "for keeping"]),
    M("„Vreau să-mi spui adevărul.”", ["I want you to tell me the truth.", "I want that you tell me the truth.", "I want you tell me the truth."], "I want you to tell me the truth."),
    M("She expects ___ for the job.", ["to be chosen", "being chosen", "to choose"], "to be chosen"),
    M("He denied ___ the documents.", ["having taken", "to have taken", "to take"], "having taken"),
    M("I didn't mean ___ you.", ["to upset", "upsetting", "upset"], "to upset"),
    M("Getting a dog means ___ up early every day.", ["getting", "to get", "get"], "getting"),
    M("After university she went on ___ a famous writer.", ["to become", "becoming", "become"], "to become"),
    M("My jacket needs ___.", ["repairing", "repair", "to repair it"], "repairing"),
    M("He seems ___ his keys again.", ["to have lost", "having lost", "to lose"], "to have lost"),
    O("Ordonează: she / hates / being / told / what / to / do", "She hates being told what to do."),
  ],
},
{
  id: 'b2-17', level: 'B2', title: 'Articole și substantive (avansat)', sub: 'the + adjectiv · generic · abstracte · nenumărabile capcană',
  sections: [
    { h: 'Generalizări', html: `<ul class="ex"><li>În general, la plural sau nenumărabil: <b>fără articol</b> — <i>Life is short. · Dogs are loyal.</i></li><li>O specie / invenție ca întreg: <b>the</b> + singular — <i><b>The</b> tiger is endangered. · Who invented <b>the</b> telephone?</i></li><li><b>the</b> + adjectiv = un grup: <i>the rich, the elderly, the unemployed, the British</i></li></ul>
<div class="tip">Româna spune „<b>Viața</b> e scurtă”, „<b>Natura</b> e frumoasă”, „<b>Societatea</b> modernă”. Engleza, în general: <b>Life is short. Nature is beautiful. Modern society…</b> — fără the.</div>` },
    { h: 'Generic vs specific', html: `<ul class="ex"><li><b>History</b> is my {favourite|favorite} subject. (în general) vs <b>The history</b> of Rome is fascinating. (specific: of…)</li><li>I love <b>music</b>. vs I love <b>the music</b> in this film.</li></ul>` },
    { h: 'Nenumărabile-capcană', html: `<p>Aceste cuvinte sunt <b>nenumărabile</b> în engleză (fără a/an, fără plural):</p>
<p><i>advice, information, news, furniture, luggage, equipment, research, evidence, progress, knowledge, accommodation, homework, damage, {behaviour|behavior}</i></p>
<ul class="ex"><li><b>a piece of</b> advice / information / furniture / evidence</li><li>The news <b>is</b> good. (verb la singular!)</li></ul>` },
  ],
  exercises: [
    T("Completează (sau scrie –): ___ unemployed need more support from the state.", "The"),
    T("Completează cu a, an sau –: She gave me ___ useful advice.", "–", "", "advice e nenumărabil."),
    T("Completează: Can you give me a ___ of advice?", "piece"),
    M("„Natura e plină de surprize.”", ["Nature is full of surprises.", "The nature is full of surprises.", "A nature is full of surprises."], "Nature is full of surprises."),
    M("___ elephant is the largest land animal.", ["The", "An", "–"], "The", "Specie ca întreg."),
    M("The news ___ very surprising.", ["was", "were", "are"], "was"),
    M("We need some new ___.", ["furniture", "furnitures", "a furniture"], "furniture"),
    M("I'm interested in ___ of Ancient Egypt.", ["the history", "history", "a history"], "the history", "Specific (of…)."),
    M("___ money doesn't buy happiness.", ["–", "The", "A"], "–"),
    M("There ___ a lot of evidence against him.", ["is", "are", "were"], "is"),
    M("We've made a lot of ___ this year.", ["progress", "progresses", "a progress"], "progress"),
    M("Who invented ___ wheel?", ["the", "a", "–"], "the"),
    O("Ordonează: the / elderly / often / feel / lonely", "The elderly often feel lonely."),
  ],
},
{
  id: 'b2-18', level: 'B2', title: 'Comparații și cuantificatori (avansat)', sub: 'the more…, the better · far/a bit + comparativ · twice as · few/a few',
  sections: [
    { h: 'Comparații nuanțate', html: `<ul class="ex"><li><b>far / much / a lot / a bit / slightly</b> + comparativ: <i>It's <b>far</b> cheaper. · She's <b>slightly</b> taller.</i></li><li><b>by far</b> + superlativ: <i>It's <b>by far</b> the best film.</i></li><li><b>twice / three times as … as</b>: <i>It's <b>twice as expensive as</b> last year.</i></li><li><b>nowhere near / not nearly as … as</b>: <i>It's <b>nowhere near as</b> good as the book.</i></li><li><b>the + comparativ, the + comparativ</b>: <i><b>The more</b> you {practise|practice}, <b>the better</b> you get. · <b>The sooner, the better.</b></i></li><li><b>comparativ + and + comparativ</b>: <i>It's getting <b>colder and colder</b>.</i></li></ul>` },
    { h: 'few / a few, little / a little', html: `<ul class="ex"><li><b>a few / a little</b> = puțini/puțin, dar suficient (pozitiv): <i>I have <b>a few</b> friends here.</i></li><li><b>few / little</b> = foarte puțini/puțin (negativ): <i><b>Few</b> people came. · There's <b>little</b> hope.</i></li><li><b>quite a few</b> = destul de mulți!</li></ul>` },
    { h: 'both, either, neither; each, every, whole', html: `<ul class="ex"><li><b>both … and</b> · <b>either … or</b> · <b>neither … nor</b>: <i>Neither Tom nor Ana came.</i></li><li><b>neither of</b> + plural, verb la singular (formal): <i>Neither of them <b>is</b> ready.</i></li><li><b>each</b> = fiecare luat separat (și pentru 2) · <b>every</b> = toți (3+)</li><li><b>the whole</b> day = <b>all</b> day — toată ziua</li></ul>` },
  ],
  exercises: [
    T("Completează: The more you read, the ___ (good) your English becomes.", "better"),
    T("Completează: It's getting ___ and darker.", "darker"),
    T("Completează: This flat is twice ___ big as our old one.", "as"),
    T("Completează: ___ Tom nor his sister speaks French.", "Neither"),
    M("It was ___ the best concert I've ever been to.", ["by far", "far", "much"], "by far"),
    M("The film was ___ as good as the book.", ["nowhere near", "far", "by far"], "nowhere near"),
    M("„Puțini oameni știu asta.” (aproape nimeni)", ["Few people know this.", "A few people know this.", "Little people know this."], "Few people know this."),
    M("Don't worry, we have ___ time before the train.", ["a little", "little", "a few"], "a little"),
    M("___ the sooner, the better.", ["The", "–", "So"], "The"),
    M("He's ___ older than his wife — only a year.", ["slightly", "far", "by far"], "slightly"),
    M("I'll take ___ of the two — I like them both.", ["both", "either", "neither"], "both"),
    M("She worked ___ day.", ["the whole", "whole the", "all the whole"], "the whole"),
    O("Ordonează: the / more / I / earn / the / more / I / spend", "The more I earn, the more I spend."),
  ],
},
{
  id: 'b2-19', level: 'B2', title: 'Cuvinte de legătură (B2)', sub: 'whereas · nevertheless · owing to · so as to · as a result',
  sections: [
    { h: 'Contrast și concesie', html: `<table><tr><th>cuvânt</th><th>urmează</th><th>exemplu</th></tr>
<tr><td>whereas / while</td><td>propoziție</td><td>I like tea, <b>whereas</b> she prefers coffee.</td></tr>
<tr><td>even though</td><td>propoziție</td><td><b>Even though</b> it was late, we kept working.</td></tr>
<tr><td>despite / in spite of</td><td>substantiv, -ing, the fact that</td><td><b>Despite the fact that</b> it rained…</td></tr>
<tr><td>nevertheless / nonetheless</td><td>propoziție nouă</td><td>It was hard. <b>Nevertheless</b>, we won.</td></tr>
<tr><td>on the other hand</td><td>propoziție nouă</td><td>It's cheap. <b>On the other hand</b>, it's slow.</td></tr></table>
<div class="tip"><b>On the contrary</b> ≠ <b>on the other hand</b>! On the contrary = „dimpotrivă” (neagă ce s-a spus).</div>` },
    { h: 'Cauză, rezultat, scop', html: `<ul class="ex"><li>Cauză: <b>because of / due to / owing to</b> + substantiv · <b>as / since</b> + propoziție: <i><b>Owing to</b> the strike… · <b>As</b> it was late, we left.</i></li><li>Rezultat: <b>so, therefore, consequently, as a result</b>: <i>He was ill. <b>Consequently</b>, he missed the exam.</i></li><li>Scop: <b>to / in order to / so as to</b> + verb · <b>so that</b> + propoziție · negativ: <b>so as not to / in order not to</b>: <i>I left early <b>so as not to</b> miss the train.</i></li></ul>` },
    { h: 'Adăugare', html: `<ul class="ex"><li><b>Furthermore, Moreover, In addition</b> (la început de propoziție) · <b>as well as</b> + substantiv/-ing · <b>besides</b>: <i><b>As well as</b> speaking French, she speaks Arabic.</i></li></ul>` },
  ],
  exercises: [
    T("Completează: The flight was {cancelled|canceled} ___ to bad weather. (owing)", "owing"),
    T("Completează: I whispered so ___ not to wake the baby.", "as"),
    T("Completează: ___ the fact that he was tired, he finished the race. (Despite)", "Despite"),
    M("My brother is tall, ___ I'm quite short.", ["whereas", "however", "despite"], "whereas"),
    M("The hotel was expensive. ___, it was worth it.", ["Nevertheless", "Despite", "Whereas"], "Nevertheless"),
    M("___ it was raining, we went for a walk.", ["Even though", "Despite", "In spite of"], "Even though"),
    M("„E ieftin?” „___, e foarte scump!”", ["On the contrary", "On the other hand", "Nevertheless"], "On the contrary"),
    M("He didn't train. ___, he lost the match.", ["As a result", "Owing to", "Whereas"], "As a result"),
    M("___ speaking English, she speaks Japanese.", ["As well as", "Moreover", "Furthermore"], "As well as"),
    M("___ it was late, we took a taxi.", ["As", "Due to", "Owing to"], "As"),
    M("Write it down ___ you don't forget.", ["so that", "so as to", "in order to"], "so that"),
    M("The match was postponed ___ the storm.", ["due to", "because", "since"], "due to"),
    O("Ordonează: she / left / early / so / as / to / avoid / the / traffic", "She left early so as to avoid the traffic."),
  ],
},
{
  id: 'b2-20', level: 'B2', title: 'Formarea cuvintelor', sub: 'un-/in-/dis- · -ness/-ment/-ity · -ful/-less · -ise/-en',
  sections: [
    { h: 'Prefixe negative', html: `<ul class="ex"><li><b>un-</b>: unhappy, unlikely, unemployed, unreliable</li><li><b>in-</b>: incorrect, independent, inexpensive · <b>im-</b> (înainte de m, p): impossible, impatient · <b>il-</b> (înainte de l): illegal · <b>ir-</b> (înainte de r): irregular, irresponsible</li><li><b>dis-</b>: dishonest, disagree, disappear · <b>mis-</b> (greșit): misunderstand, misspell</li><li>Alte prefixe: <b>re-</b> (din nou) rewrite · <b>over-</b> (prea) overcooked · <b>under-</b> (prea puțin) underpaid · <b>pre-</b> preview · <b>co-</b> co-worker</li></ul>` },
    { h: 'Sufixe pentru substantive', html: `<table><tr><th>sufix</th><th>exemple</th></tr>
<tr><td>-ness</td><td>happy → happiness, kind → kindness</td></tr>
<tr><td>-ment</td><td>develop → development, agree → agreement</td></tr>
<tr><td>-ity</td><td>able → ability, creative → creativity</td></tr>
<tr><td>-tion / -sion</td><td>decide → decision, inform → information</td></tr>
<tr><td>-ance / -ence</td><td>appear → appearance, differ → difference</td></tr>
<tr><td>-er / -or / -ist / -ee</td><td>employer, actor, scientist, employee</td></tr></table>` },
    { h: 'Adjective și verbe', html: `<ul class="ex"><li>Adjective: <b>-ful</b> (cu) useful / <b>-less</b> (fără) useless · <b>-ous</b> dangerous · <b>-ive</b> creative · <b>-able/-ible</b> comfortable, flexible · <b>-al</b> national · <b>-y</b> cloudy</li><li>Verbe: <b>-ise/-ize</b> {modernise|modernize} · <b>-en</b> widen, shorten, strengthen · <b>-ify</b> simplify · <b>en-</b> enable, encourage</li></ul>
<div class="tip">La B2 First (Use of English, partea 3) trebuie să transformi un cuvânt dat ca să se potrivească în propoziție. Verifică: ce parte de vorbire lipsește? Pozitiv sau negativ? Singular sau plural?</div>` },
  ],
  exercises: [
    T("Formează opusul: possible → ___", "impossible"),
    T("Formează opusul: legal → ___", "illegal"),
    T("Formează opusul: responsible → ___", "irresponsible"),
    T("Formează substantivul: kind → ___", "kindness"),
    T("Formează substantivul: develop → ___", "development"),
    T("Formează adjectivul (fără folos): use → ___", "useless"),
    T("Completează (DANGER): Climbing without a rope is very ___.", "dangerous"),
    T("Completează (STRONG): We need to ___ the bridge.", "strengthen"),
    M("He's very ___ — he never keeps his promises.", ["unreliable", "disreliable", "inreliable"], "unreliable"),
    M("Completează (DECIDE): I need to make a ___.", ["decision", "decidement", "decisiveness"], "decision"),
    M("Completează (APPEAR): She changed her ___ completely.", ["appearance", "appearment", "appearity"], "appearance"),
    M("Completează (CREATE): The job requires a lot of ___.", ["creativity", "creativeness", "creation"], "creativity"),
    M("Completează (EMPLOY): The factory has 300 ___.", ["employees", "employers", "employments"], "employees", "-ee = cel care primește acțiunea (angajatul)."),
  ],
},
];
