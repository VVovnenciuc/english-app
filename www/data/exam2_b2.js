// A doua simulare B2 First (Cambridge English). Formatul e descris în exam_a2.js.
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze', WF = 'Word formation', KW = 'Key word transformation';
const OCQ = 'Completează cu UN cuvânt: ', WFQ = 'Formează cuvântul potrivit din cel cu majuscule: ', KWQ = 'Transformă propoziția folosind cuvântul dat, fără să-l schimbi (2–5 cuvinte):<br>';

export default {
  name: 'B2 First', mins: 90, plays: 2,
  reading: [
    { id: 'x2-b2-r1', level: 'B2', kind: 'Articol (Reading Part 5)', title: 'The return of the repair shop',
      en: `On the last Saturday of every month, a {queue|line} forms outside a community hall in Leeds. People carry toasters, lamps, radios and the occasional teddy bear. They have come to the repair café, where volunteers will try to fix almost anything free of charge.
The idea began in Amsterdam in 2009, and there are now thousands of similar events around the world. The {organiser|organizer} in Leeds, a former electrician called Joyce Okafor, started hers after her own kettle broke. "It needed a part that cost less than a cup of coffee," she says, "but the shop told me it would be cheaper to buy a new one. I found that ridiculous."
Around two thirds of the items brought to Joyce's café leave in working order. Even so, she insists that the numbers are not the point. Visitors are expected to sit beside the volunteer and take part in the repair rather than simply hand over the object and wait. "Once you've seen the inside of a toaster," she explains, "you stop being afraid of it. And you think twice before throwing the next one away."
Manufacturers do not always make this easy. Many modern products are glued rather than screwed together, and spare parts can be impossible to find. New laws in several countries now oblige companies to supply parts for certain appliances for up to ten years, although campaigners complain that the rules cover too few products and say nothing about price.
Critics have asked whether a few volunteers with screwdrivers can make any real difference to the mountains of electronic waste produced each year. Joyce has heard the question many times. "Of course we can't solve it on our own," she says. "But every person who walks out of here with a working radio tells ten friends about it. That's how habits change."`,
      ro: `În ultima sâmbătă din fiecare lună, în fața unui centru comunitar din Leeds se formează o coadă. Oamenii aduc prăjitoare de pâine, lămpi, aparate de radio și, din când în când, câte un ursuleț de pluș. Au venit la cafeneaua de reparații, unde voluntarii încearcă să repare gratuit aproape orice.
Ideea a apărut la Amsterdam în 2009, iar acum există mii de evenimente asemănătoare în toată lumea. Organizatoarea din Leeds, Joyce Okafor, fostă electriciană, a pornit-o pe a ei după ce i s-a stricat fierbătorul. „Avea nevoie de o piesă care costa mai puțin decât o cafea”, spune ea, „dar la magazin mi s-a zis că ar fi mai ieftin să cumpăr unul nou. Mi s-a părut ridicol.”
Cam două treimi dintre obiectele aduse la cafeneaua lui Joyce pleacă funcționale. Chiar și așa, ea insistă că nu cifrele contează. Vizitatorii trebuie să stea lângă voluntar și să participe la reparație, nu doar să predea obiectul și să aștepte. „După ce ai văzut interiorul unui prăjitor de pâine”, explică ea, „nu-ți mai e frică de el. Și te gândești de două ori înainte să-l arunci pe următorul.”
Producătorii nu ușurează mereu lucrurile. Multe produse moderne sunt lipite, nu prinse în șuruburi, iar piesele de schimb pot fi imposibil de găsit. Legi noi din mai multe țări obligă acum companiile să furnizeze piese pentru anumite aparate timp de până la zece ani, deși activiștii se plâng că regulile acoperă prea puține produse și nu spun nimic despre preț.
Criticii au întrebat dacă vreo câțiva voluntari cu șurubelnițe pot schimba cu adevărat ceva în privința munților de deșeuri electronice produse în fiecare an. Joyce a auzit întrebarea de multe ori. „Sigur că nu putem rezolva problema singuri”, spune ea. „Dar fiecare om care iese de aici cu un radio funcțional le povestește la zece prieteni. Așa se schimbă obiceiurile.”`,
      q: [
        ['mc', 'What led Joyce to start the repair café?', 'Ce a determinat-o pe Joyce să înființeze cafeneaua de reparații?', ['She was told that a simple repair was not worth paying for.', 'She had lost her job as an electrician.', 'She had visited a similar event in Amsterdam.']],
        ['mc', 'What does Joyce expect visitors to do?', 'Ce așteaptă Joyce de la vizitatori?', ['help with the repair of their own things', 'pay a small amount of money', 'come back later to collect their things']],
        ['tf', 'Most of the objects brought to the café are successfully repaired.', 'Cele mai multe obiecte aduse la cafenea sunt reparate cu succes.', true],
        ['mc', 'What complaint is made about the new laws?', 'Ce nemulțumire există față de noile legi?', ['They apply to a limited number of products.', 'They make appliances more expensive.', 'They are too difficult for companies to understand.']],
        ['tf', 'Joyce believes that repair cafés can solve the problem of electronic waste by themselves.', 'Joyce crede că aceste cafenele pot rezolva singure problema deșeurilor electronice.', false],
        ['mc', 'What is the main effect of the café, in Joyce\'s opinion?', 'Care e principalul efect al cafenelei, după părerea lui Joyce?', ['It gradually changes the way people think.', 'It saves families a lot of money.', 'It creates jobs in the community.']],
      ] },
    { id: 'x2-b2-r2', level: 'B2', kind: 'Texte multiple (Reading Part 7)', title: 'Leaving the city: four stories',
      en: `Four people talk about moving from a big city to the countryside.
Beatriz, translator, from Madrid: Everybody warned me that I'd be bored, but the opposite is true. There's a festival, a meeting or somebody's birthday every weekend, and it's considered rude not to turn up. What I miss is being anonymous. If I buy a bottle of wine on a Tuesday, the whole village knows by Wednesday.
Jonas, carpenter, from Berlin: We moved for the space, and I finally have a proper workshop. Work was a problem at first, as people here use someone they've known for thirty years. It took me almost two winters to earn their trust. Now I have more orders than I can handle.
Mei, doctor, from Hong Kong: I'd imagined long walks and fresh air. In reality, I'm the only doctor for forty {kilometres|kilometers}, so I hardly ever have a day off. And yet I know my patients in a way I never did before. I've decided to stay for at least another five years.
Patrick, retired, from Dublin: To be honest, we came back after eighteen months. The house was beautiful, but once my wife could no longer drive, we depended on others for everything. I don't regret trying it. I'd just tell people our age to check the bus timetable before they fall in love with the view.`,
      ro: `Patru oameni vorbesc despre mutarea dintr-un oraș mare la țară.
Beatriz, traducătoare, din Madrid: Toată lumea m-a avertizat că o să mă plictisesc, dar e exact invers. În fiecare weekend e un festival, o întâlnire sau ziua cuiva și se consideră nepoliticos să nu apari. Ce îmi lipsește e să fiu anonimă. Dacă îmi cumpăr o sticlă de vin marțea, miercuri știe tot satul.
Jonas, tâmplar, din Berlin: Ne-am mutat pentru spațiu și am în sfârșit un atelier adevărat. La început, munca a fost o problemă, pentru că oamenii de aici apelează la cineva pe care îl cunosc de treizeci de ani. Mi-au trebuit aproape două ierni ca să le câștig încrederea. Acum am mai multe comenzi decât pot duce.
Mei, medic, din Hong Kong: Îmi imaginasem plimbări lungi și aer curat. În realitate, sunt singurul medic pe o rază de patruzeci de kilometri, așa că aproape niciodată nu am o zi liberă. Și totuși îmi cunosc pacienții cum n-am făcut-o niciodată înainte. Am hotărât să mai rămân cel puțin cinci ani.
Patrick, pensionar, din Dublin: Sincer să fiu, ne-am întors după optsprezece luni. Casa era frumoasă, dar, din momentul în care soția mea n-a mai putut conduce, depindeam de alții pentru orice. Nu regret că am încercat. Le-aș spune doar celor de vârsta noastră să verifice orarul autobuzelor înainte să se îndrăgostească de priveliște.`,
      q: [
        ['mc', 'Who needed time to be accepted as a professional?', 'Cui i-a trebuit timp ca să fie acceptat ca profesionist?', ['Jonas', 'Mei', 'Beatriz']],
        ['mc', 'Who complains about a lack of privacy?', 'Cine se plânge de lipsa intimității?', ['Beatriz', 'Patrick', 'Jonas']],
        ['mc', 'Who no longer lives in the countryside?', 'Cine nu mai locuiește la țară?', ['Patrick', 'Mei', 'Beatriz']],
        ['mc', 'Whose working life is more demanding than they had expected?', 'Cine are o viață profesională mai solicitantă decât se aștepta?', ['Mei', 'Patrick', 'Beatriz']],
        ['tf', 'Beatriz finds village life dull.', 'Lui Beatriz viața la sat i se pare plictisitoare.', false],
        ['tf', 'Patrick is sorry that he moved to the countryside.', 'Lui Patrick îi pare rău că s-a mutat la țară.', false],
      ] },
    { id: 'x2-b2-r3', level: 'B2', kind: 'Extras de roman (Reading Part 5)', title: 'The piano on the third floor',
      en: `The piano arrived on a Thursday, and by Friday the whole building was talking about it. Four men had carried it up three flights of stairs, swearing under their breath, while Mrs Halloran from number six stood in her doorway and counted the scratches on the wall.
Nobody had met the new tenant. The name beside the bell said only "E. Varga", in letters so small that you had to bend down to read them. We waited, all of us, for the noise to begin. My father, who worked nights and slept until noon, bought a packet of earplugs and left it on the kitchen table like a weapon.
But no music came. A week went by, then another. I took to stopping on the third-floor landing on my way home from school, pretending to tie my shoelaces. Once I heard a chair move. Once I was almost certain I heard the lid being lifted, very gently, and then, after a long silence, being closed again.
It was my father, of all people, who finally knocked. He told us about it at supper, turning his fork over and over in his hand. The new tenant was an old man with a stiff left arm. He had been a concert pianist until an accident eleven years earlier, and he had not been able to play since. "So I asked him why on earth he'd paid four men to bring it up here," my father said. "And he told me he couldn't sleep in a room without one."
None of us spoke. Then my father got up, took the earplugs from the shelf where they had been lying, unopened, for a month, and dropped them in the {bin|trash}. "He's offered to teach the girl," he said, without looking at me. "I start work at ten. She can {practise|practice} after that."`,
      ro: `Pianul a sosit într-o joi, iar vineri vorbea deja tot blocul despre el. Patru bărbați îl căraseră trei etaje pe scări, înjurând în barbă, în timp ce doamna Halloran de la numărul șase stătea în prag și număra zgârieturile de pe perete.
Nimeni nu îl cunoscuse pe noul chiriaș. Numele de lângă sonerie spunea doar „E. Varga”, cu litere atât de mici, încât trebuia să te apleci ca să le citești. Așteptam cu toții să înceapă zgomotul. Tata, care lucra noaptea și dormea până la prânz, a cumpărat o cutie de dopuri de urechi și a lăsat-o pe masa din bucătărie ca pe o armă.
Dar n-a venit nicio muzică. A trecut o săptămână, apoi încă una. Îmi făcusem obiceiul să mă opresc pe palierul de la etajul trei când mă întorceam de la școală, prefăcându-mă că îmi leg șireturile. O dată am auzit cum se mișcă un scaun. Altă dată am fost aproape sigură că aud capacul ridicându-se, foarte ușor, și apoi, după o tăcere lungă, închizându-se la loc.
Până la urmă, tocmai tata a fost cel care a bătut la ușă. Ne-a povestit la cină, învârtind întruna furculița în mână. Noul chiriaș era un bătrân cu brațul stâng înțepenit. Fusese pianist de concert până la un accident de acum unsprezece ani și de atunci nu mai putuse să cânte. „Așa că l-am întrebat de ce naiba a plătit patru oameni ca să-l aducă aici sus”, a spus tata. „Și mi-a zis că nu poate dormi într-o cameră fără pian.”
Nimeni n-a scos o vorbă. Apoi tata s-a ridicat, a luat dopurile de pe raftul unde zăceau, nedesfăcute, de o lună și le-a aruncat la gunoi. „S-a oferit s-o învețe pe fată”, a spus el, fără să se uite la mine. „Eu încep lucrul la zece. După aceea poate să exerseze.”`,
      q: [
        ['mc', 'Why did the narrator\'s father buy earplugs?', 'De ce a cumpărat tatăl naratoarei dopuri de urechi?', ['He expected to be disturbed while he slept.', 'His colleagues had recommended them.', 'The music had kept him awake.']],
        ['mc', 'Why did the narrator stop on the third floor?', 'De ce se oprea naratoarea la etajul trei?', ['She was curious about the new tenant.', 'Her shoelaces were often untied.', 'She wanted to speak to Mrs Halloran.']],
        ['tf', 'The narrator often heard the old man playing.', 'Naratoarea îl auzea des pe bătrân cântând.', false],
        ['mc', 'Why did the old man bring the piano to his {flat|apartment}?', 'De ce și-a adus bătrânul pianul în apartament?', ['He needed to have one near him.', 'He was planning to sell it.', 'He hoped to give concerts again.']],
        ['mc', 'What does the father\'s action with the earplugs show?', 'Ce arată gestul tatălui cu dopurile de urechi?', ['His attitude has changed.', 'He is angry with the old man.', 'He has found a different job.']],
        ['tf', 'The narrator will probably learn to play the piano.', 'Naratoarea va învăța probabil să cânte la pian.', true],
      ] },
  ],
  listening: [
    { id: 'x2-b2-l1', level: 'B2', kind: 'Interviu (Listening Part 4)', title: 'The woman who tastes water',
      en: `Presenter: My guest today has a job most of us have never heard of. Ines Falk is a professional water taster. Ines, is that really a full-time job?
Ines: It is, although I must admit I didn't believe it either when I saw the advertisement! I'd trained as a chemist, and I was looking for something that would get me out of the laboratory.
Presenter: So what do you actually do all day?
Ines: I work for a water company, and every morning a team of six of us tastes around forty samples from different parts of the network. Machines can detect most problems, but the human tongue notices certain things faster, especially changes in taste that aren't dangerous but that customers would complain about.
Presenter: Do you have to follow any special rules?
Ines: Quite a few. No coffee, no spicy food and no perfume before a tasting. The coffee was by far the hardest to give up. And we never discuss a sample until everyone has written down their opinion, because people influence each other without noticing.
Presenter: Can anyone learn to do it?
Ines: To some extent. About one in five people has a sensitive enough palate, but what really matters is concentration. The most talented taster I ever met left after a month because she got bored.
Presenter: Has the job changed the way you live?
Ines: Oh, I'm terrible company in restaurants! I send water back more often than wine. My friends used to find it funny. I'm not so sure they still do.
Presenter: And do you drink bottled water at home?
Ines: Never. People assume it's better, but in most cities tap water is checked far more often. If you don't like the taste, put it in the fridge for an hour. You'll be amazed at the difference.`,
      ro: `Prezentator: Invitata mea de azi are o meserie de care cei mai mulți dintre noi n-au auzit niciodată. Ines Falk e degustătoare profesionistă de apă. Ines, chiar e un job cu normă întreagă?
Ines: Da, deși trebuie să recunosc că nici eu n-am crezut când am văzut anunțul! Mă pregătisem ca chimistă și căutam ceva care să mă scoată din laborator.
Prezentator: Și ce faci, de fapt, toată ziua?
Ines: Lucrez pentru o companie de apă, iar în fiecare dimineață o echipă de șase oameni gustă vreo patruzeci de mostre din diferite părți ale rețelei. Aparatele pot detecta majoritatea problemelor, dar limba omului observă mai repede anumite lucruri, mai ales schimbările de gust care nu sunt periculoase, dar de care s-ar plânge clienții.
Prezentator: Trebuie să respectați reguli speciale?
Ines: Destul de multe. Fără cafea, fără mâncare picantă și fără parfum înainte de degustare. La cafea mi-a fost de departe cel mai greu să renunț. Și nu discutăm niciodată o mostră până nu și-a scris fiecare părerea, pentru că oamenii se influențează unii pe alții fără să observe.
Prezentator: Poate învăța oricine să facă asta?
Ines: Într-o oarecare măsură. Cam unul din cinci oameni are un simț al gustului destul de fin, dar ce contează cu adevărat e concentrarea. Cea mai talentată degustătoare pe care am cunoscut-o a plecat după o lună, pentru că s-a plictisit.
Prezentator: Ți-a schimbat meseria felul de a trăi?
Ines: O, sunt o companie groaznică la restaurant! Trimit înapoi apa mai des decât vinul. Prietenilor mei li se părea amuzant. Nu mai sunt așa sigură că li se mai pare.
Prezentator: Și acasă bei apă îmbuteliată?
Ines: Niciodată. Lumea presupune că e mai bună, dar în cele mai multe orașe apa de la robinet e verificată mult mai des. Dacă nu-ți place gustul, pune-o o oră la frigider. O să te uimească diferența.`,
      q: [
        ['mc', 'Why did Ines apply for the job?', 'De ce a candidat Ines pentru acest post?', ['She wanted to do something different from laboratory work.', 'She had always been interested in water.', 'A friend told her about it.']],
        ['mc', 'What are human tasters especially good at?', 'La ce sunt deosebit de buni degustătorii umani?', ['noticing changes that customers would dislike', 'finding dangerous substances', 'comparing water from different countries']],
        ['mc', 'Why don\'t the tasters talk about a sample immediately?', 'De ce nu vorbesc degustătorii imediat despre o mostră?', ['They might affect each other\'s opinions.', 'They need to rest their voices.', 'The results are secret.']],
        ['mc', 'What is the most important quality for a taster, according to Ines?', 'Care e cea mai importantă calitate a unui degustător, după Ines?', ['the ability to concentrate', 'a very sensitive palate', 'a good knowledge of chemistry']],
        ['tf', 'Ines suspects her friends are tired of her habits in restaurants.', 'Ines bănuiește că prietenii ei s-au săturat de obiceiurile ei la restaurant.', true],
        ['tf', 'Ines thinks bottled water is safer than tap water.', 'Ines crede că apa îmbuteliată e mai sigură decât cea de la robinet.', false],
      ] },
    { id: 'x2-b2-l2', level: 'B2', kind: 'Monolog (Listening Part 2)', title: 'A talk about night trains',
      en: `Good evening, and thank you for inviting me to speak about something I love: sleeping on trains. Twenty years ago, night trains in Europe seemed to be finished. Cheap flights had taken most of their passengers, and one route after another was closed. When I wrote my first article on the subject, my editor called it an obituary.
So what happened? The usual explanation is that people started to worry about the environment, and that's certainly part of it. But when researchers interviewed passengers, the reason most of them gave was much more practical: a night on the train saves the price of a hotel room, and you wake up in the {centre|center} of the city rather than at an airport thirty miles away.
There are still serious problems. The {carriages|cars} are often old, some of them more than forty years, because almost nobody was building new ones. A train that crosses three countries may need three different drivers and has to pay a fee for every mile of track. As a result, tickets are not always cheap, and the most popular routes are sold out months in advance.
If you'd like to try it, here's my advice. Don't choose a very short route, or you'll be getting off at five in the morning. Bring earplugs, slippers and something to share, because strangers become friendly remarkably quickly when they're sharing a small space. And don't expect to sleep perfectly. I never do. But I've never forgotten a night on a train, and I can't say the same about any flight I've ever taken.`,
      ro: `Bună seara și vă mulțumesc că m-ați invitat să vorbesc despre ceva ce iubesc: dormitul în tren. Acum douăzeci de ani, trenurile de noapte din Europa păreau terminate. Zborurile ieftine le luaseră majoritatea pasagerilor, iar rutele se închideau una după alta. Când am scris primul meu articol pe această temă, redactorul meu l-a numit necrolog.
Și atunci, ce s-a întâmplat? Explicația obișnuită e că oamenii au început să-și facă griji pentru mediu, iar asta e cu siguranță o parte din răspuns. Dar când cercetătorii i-au intervievat pe pasageri, motivul dat de cei mai mulți a fost mult mai practic: o noapte în tren economisește prețul unei camere de hotel și te trezești în centrul orașului, nu la un aeroport aflat la treizeci de mile (vreo cincizeci de kilometri).
Există încă probleme serioase. Vagoanele sunt adesea vechi, unele de peste patruzeci de ani, pentru că aproape nimeni nu mai construia altele noi. Un tren care traversează trei țări poate avea nevoie de trei mecanici diferiți și trebuie să plătească o taxă pentru fiecare milă de cale ferată. Prin urmare, biletele nu sunt mereu ieftine, iar cele mai populare rute se vând cu luni înainte.
Dacă vreți să încercați, iată sfatul meu. Nu alegeți o rută foarte scurtă, altfel veți coborî la cinci dimineața. Luați dopuri de urechi, papuci și ceva de împărțit cu alții, pentru că străinii devin remarcabil de repede prietenoși când împart un spațiu mic. Și nu vă așteptați să dormiți perfect. Eu nu dorm niciodată așa. Dar n-am uitat nicio noapte petrecută într-un tren și nu pot spune același lucru despre niciun zbor.`,
      q: [
        ['mc', 'What did the editor think about night trains twenty years ago?', 'Ce credea redactorul despre trenurile de noapte acum douăzeci de ani?', ['They were about to disappear.', 'They were becoming fashionable.', 'They were too dangerous.']],
        ['mc', 'What reason did most passengers give for taking the night train?', 'Ce motiv au dat cei mai mulți pasageri pentru care iau trenul de noapte?', ['It is convenient and saves money.', 'It is better for the environment.', 'They are afraid of flying.']],
        ['tf', 'Many of the {carriages|cars} in use are several decades old.', 'Multe dintre vagoanele folosite au câteva decenii.', true],
        ['mc', 'Why does the speaker advise against very short routes?', 'De ce nu recomandă vorbitorul rutele foarte scurte?', ['You arrive too early in the morning.', 'They are more expensive.', 'There are no beds on those trains.']],
        ['tf', 'The speaker always sleeps well on trains.', 'Vorbitorul doarme mereu bine în tren.', false],
      ] },
  ],
  use: [
    M(MC, 'The match was called ___ because of the storm.', ['off', 'out', 'back'], 'off', 'call off = a anula.'),
    M(MC, 'The new law will ___ effect in January.', ['take', 'make', 'bring'], 'take', 'take effect = a intra în vigoare.'),
    M(MC, 'She has a good ___ of {humour|humor}.', ['sense', 'feeling', 'taste'], 'sense', 'sense of {humour|humor} = simțul umorului.'),
    M(MC, 'You can borrow my car ___ you bring it back by six.', ['provided', 'unless', 'otherwise'], 'provided', 'provided (that) = cu condiția să.'),
    T(OC, OCQ + 'It was not ___ I got home that I noticed my wallet was missing.', 'until', 'It was not until … that = abia când.'),
    T(OC, OCQ + 'He was accused ___ stealing the documents.', 'of', 'accuse someone of + -ing.'),
    T(OC, OCQ + 'By next June, I ___ have finished my degree.', 'will', 'Future Perfect: by + moment viitor.'),
    T(OC, OCQ + 'I\'d rather you ___ not smoke in here.', 'did', 'I\'d rather you + Past Simple.'),
    T(WF, WFQ + 'The film was a huge ___. We left before the end. (DISAPPOINT)', 'disappointment'),
    T(WF, WFQ + 'Her ___ of the city made the tour fascinating. (KNOW)', 'knowledge'),
    T(WF, WFQ + 'It\'s ___ that they will win, but you never know. (LIKELY)', 'unlikely'),
    T(WF, WFQ + 'We need to ___ the road so that buses can use it. (WIDE)', 'widen'),
    T(KW, KWQ + 'We didn\'t go out because the weather was so bad. <b>PREVENTED</b><br>The bad weather ___ out.', ['prevented us from going', 'prevented us going']),
    T(KW, KWQ + 'I\'m sure Leo didn\'t take your keys. <b>HAVE</b><br>Leo ___ your keys.', ['can\'t have taken', 'cannot have taken', 'couldn\'t have taken', 'could not have taken']),
    T(KW, KWQ + 'A mechanic is repairing our car this week. <b>HAVING</b><br>We ___ this week.', ['are having our car repaired', '\'re having our car repaired']),
    T(KW, KWQ + 'It isn\'t necessary for you to book in advance. <b>NEED</b><br>You ___ in advance.', ['don\'t need to book', 'do not need to book', 'have no need to book']),
  ],
  writing: { title: 'A review of a series or film', words: [140, 190],
    en: 'You see this announcement on an English-language website: „Reviews wanted! Have you seen a film or a TV series that taught you something new? Write a review: describe the film or series, explain what you learned from it and say whether you would recommend it to other people.” Write your review.',
    ro: 'Vezi acest anunț pe un site în limba engleză: „Căutăm recenzii! Ai văzut un film sau un serial care te-a învățat ceva nou? Scrie o recenzie: descrie filmul sau serialul, explică ce ai învățat din el și spune dacă l-ai recomanda altora.” Scrie recenzia.',
    points: ['describe the film or series', 'explain what you learned from it', 'say who you would recommend it to and why'],
    model: `Salt Road: a journey worth taking
I'm not usually a fan of documentaries, so I only started watching Salt Road because there was nothing else on. Three hours later, I had finished the whole series.
Each of the six episodes follows a different group of traders who carry salt across deserts and mountains, just as their families have done for centuries. The photography is stunning, but what makes the series special is the people. They are funny, honest and remarkably patient with the camera crew.
Before watching it, I had never thought about where salt comes from. I was surprised to learn that it was once so valuable that whole cities were built around it. More importantly, the series made me {realise|realize} how much work is hidden behind the simple things we buy.
My only criticism is that the music is sometimes too dramatic, especially in the final episode.
All in all, I would highly recommend Salt Road to anyone who enjoys travel or history. Even if you think documentaries are boring, give it a chance. You may never look at your kitchen table in the same way again.` },
};
