// A doua simulare B1 Preliminary (Cambridge English). Formatul e descris în exam_a2.js.
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze';
const OCQ = 'Completează cu UN cuvânt: ';

export default {
  name: 'B1 Preliminary', mins: 75, plays: 2,
  reading: [
    { id: 'x2-b1-r1', level: 'B1', kind: 'Texte multiple (Reading Part 2)', title: 'Four places to volunteer',
      en: `LOOKING FOR VOLUNTEERS?
Greenfield Farm: Help us look after our animals and vegetable garden. You'll work outside in all kinds of weather, so you should be fairly fit. Lunch is provided. We need people on weekdays only. Minimum age: 18.
City Library: Do you enjoy reading aloud? Join our Saturday story hour and read to children aged four to seven. No experience is necessary, but you must attend one training session before you start.
Riverside Hospital Radio: Choose the music and talk to patients on our small radio station. We're looking for people with a clear voice who can give us at least three hours a week for a year. Evenings only.
Clean Coast: Spend a morning collecting plastic on Sandy Bay beach. There's no need to book; just turn up at nine on the first Sunday of the month. Gloves and bags are supplied. Families are welcome.`,
      ro: `CAUȚI UN LOC UNDE SĂ FACI VOLUNTARIAT?
Ferma Greenfield: Ajută-ne să avem grijă de animale și de grădina de legume. Vei lucra afară pe orice vreme, deci ar trebui să ai o condiție fizică destul de bună. Prânzul este asigurat. Avem nevoie de oameni doar în timpul săptămânii. Vârsta minimă: 18 ani.
Biblioteca orașului: Îți place să citești cu voce tare? Vino la ora de povești de sâmbătă și citește-le copiilor între patru și șapte ani. Nu e nevoie de experiență, dar trebuie să participi la o ședință de instruire înainte să începi.
Radioul Spitalului Riverside: Alege muzica și vorbește cu pacienții la micul nostru post de radio. Căutăm oameni cu o voce clară, care ne pot oferi cel puțin trei ore pe săptămână timp de un an. Doar seara.
Clean Coast: Petrece o dimineață strângând plastic pe plaja Sandy Bay. Nu trebuie să te înscrii; vino pur și simplu la ora nouă în prima duminică din lună. Mănușile și sacii sunt asigurați. Familiile sunt binevenite.`,
      q: [
        ['mc', 'Which place is best for someone who can only help once a month?', 'Care loc e potrivit pentru cineva care poate ajuta doar o dată pe lună?', ['Clean Coast', 'City Library', 'Riverside Hospital Radio']],
        ['mc', 'Which place asks volunteers to stay for a long period?', 'Unde li se cere voluntarilor să rămână o perioadă lungă?', ['Riverside Hospital Radio', 'Greenfield Farm', 'Clean Coast']],
        ['mc', 'Where do you need to be trained first?', 'Unde trebuie să fii instruit mai întâi?', ['City Library', 'Clean Coast', 'Greenfield Farm']],
        ['tf', 'You can work at the farm at weekends.', 'Poți lucra la fermă în weekend.', false],
        ['tf', 'You have to bring your own gloves to the beach.', 'Trebuie să-ți aduci propriile mănuși la plajă.', false],
        ['tf', 'Volunteers at the farm get a free meal.', 'Voluntarii de la fermă primesc o masă gratuită.', true],
      ] },
    { id: 'x2-b1-r2', level: 'B1', kind: 'Articol (Reading Part 3)', title: 'A year without shopping',
      en: `Two years ago, Hanna Lindberg opened her wardrobe and couldn't close it again. "I had forty-one T-shirts," says the twenty-nine-year-old nurse from Gothenburg, "and I still thought I had nothing to wear." That evening she made a decision: for one whole year, she would buy no clothes, shoes or bags.
The first month was easier than she had expected. The real test came in March, when her {favourite|favorite} shop had a big sale. "I walked past the window every day on my way to work," she remembers. "In the end I changed my route!"
Hanna learned to repair things instead of replacing them. Her {neighbour|neighbor}, a retired tailor, showed her how to shorten {trousers|pants} and change a {zip|zipper}. When she needed a dress for a wedding, she borrowed one from her sister. "Nobody noticed," she laughs, "except my sister, who wanted it back."
By December she had saved enough money for a trip to Japan, but she says that wasn't the biggest change. "I used to go shopping when I was bored or sad. Without it, I had to find other things to do. I joined a choir and started running."
The year is over now, and Hanna buys clothes again, but only two or three times a year. Before paying, she always asks herself one question: will I wear this at least thirty times? "Usually," she says, "the answer is no."`,
      ro: `Acum doi ani, Hanna Lindberg și-a deschis dulapul și nu l-a mai putut închide. „Aveam patruzeci și unu de tricouri”, spune asistenta medicală de douăzeci și nouă de ani din Göteborg, „și tot credeam că n-am cu ce să mă îmbrac.” În seara aceea a luat o hotărâre: un an întreg nu avea să-și cumpere haine, pantofi sau genți.
Prima lună a fost mai ușoară decât se așteptase. Testul adevărat a venit în martie, când magazinul ei preferat a avut reduceri mari. „Treceam pe lângă vitrină în fiecare zi, în drum spre serviciu”, își amintește ea. „Până la urmă mi-am schimbat traseul!”
Hanna a învățat să repare lucrurile în loc să le înlocuiască. Vecinul ei, un croitor pensionar, i-a arătat cum să scurteze pantaloni și să schimbe un fermoar. Când a avut nevoie de o rochie pentru o nuntă, a împrumutat una de la sora ei. „N-a observat nimeni”, râde ea, „în afară de sora mea, care o voia înapoi.”
Până în decembrie strânsese destui bani pentru o călătorie în Japonia, dar spune că nu asta a fost cea mai mare schimbare. „Mergeam la cumpărături când eram plictisită sau tristă. Fără asta, a trebuit să găsesc altceva de făcut. M-am înscris într-un cor și am început să alerg.”
Anul s-a încheiat, iar Hanna își cumpără din nou haine, dar numai de două-trei ori pe an. Înainte să plătească, își pune mereu o întrebare: o să port asta de cel puțin treizeci de ori? „De obicei”, spune ea, „răspunsul e nu.”`,
      q: [
        ['mc', 'Why did Hanna decide to stop buying clothes?', 'De ce a hotărât Hanna să nu mai cumpere haine?', ['She {realised|realized} she had far too many.', 'She had lost her job.', 'Her wardrobe was broken.']],
        ['mc', 'What did Hanna do during the sale in March?', 'Ce a făcut Hanna în timpul reducerilor din martie?', ['She avoided walking past the shop.', 'She bought one T-shirt.', 'She went there with her sister.']],
        ['tf', 'A {neighbour|neighbor} taught Hanna how to repair clothes.', 'Un vecin a învățat-o pe Hanna să repare haine.', true],
        ['mc', 'What does Hanna say was the biggest change?', 'Care spune Hanna că a fost cea mai mare schimbare?', ['She found new ways to spend her free time.', 'She was able to travel to Japan.', 'She became closer to her sister.']],
        ['tf', 'Hanna still never buys clothes.', 'Hanna tot nu își cumpără niciodată haine.', false],
        ['mc', 'What does Hanna think about before she buys something?', 'La ce se gândește Hanna înainte să cumpere ceva?', ['how often she will wear it', 'how much it costs', 'where it was made']],
      ] },
    { id: 'x2-b1-r3', level: 'B1', kind: 'Relatare (Reading Part 5)', title: 'The letter in the bottle',
      en: `When Callum Reid was ten, he wrote a letter, put it in a glass bottle and threw it into the sea near his village in the north of Scotland. "My name is Callum," it said. "I like dogs and football. Please write back." For a few months he checked the post every day. Then he forgot all about it.
Twenty-six years later, Callum was working as a teacher in Glasgow when his mother phoned him. A letter had arrived at her house with a Norwegian stamp on it. It was from a woman called Astrid, who had found the bottle while she was walking on a beach with her dog. The paper was wet, but she could still read the address.
Callum was so surprised that he read the letter three times. He wrote back the same evening. "I told her I still liked dogs and football," he smiles. Soon they were writing to each other every week, and Astrid's children began sending drawings to Callum's class.
Last summer, Callum took the ferry to Norway with his wife. Astrid met them at the {harbour|harbor}, holding the bottle in her hand. She offered to give it back to him, but he refused. "It belongs to her now," he says. "But I've asked my students to write letters of their own. We aren't going to throw them into the sea, though. We don't want to pollute it. We're going to post them to schools in other countries instead."`,
      ro: `Când Callum Reid avea zece ani, a scris o scrisoare, a pus-o într-o sticlă și a aruncat-o în mare lângă satul lui din nordul Scoției. „Mă cheamă Callum”, spunea ea. „Îmi plac câinii și fotbalul. Te rog să-mi răspunzi.” Câteva luni a verificat poșta în fiecare zi. Apoi a uitat cu totul de ea.
Douăzeci și șase de ani mai târziu, Callum lucra ca profesor la Glasgow când l-a sunat mama lui. La ea acasă sosise o scrisoare cu timbru norvegian. Era de la o femeie pe nume Astrid, care găsise sticla în timp ce se plimba pe plajă cu câinele. Hârtia era udă, dar adresa încă se putea citi.
Callum a fost atât de surprins, încât a citit scrisoarea de trei ori. A răspuns în aceeași seară. „I-am spus că încă îmi plac câinii și fotbalul”, zâmbește el. În curând își scriau în fiecare săptămână, iar copiii lui Astrid au început să trimită desene clasei lui Callum.
Vara trecută, Callum a luat feribotul spre Norvegia împreună cu soția lui. Astrid i-a așteptat în port, cu sticla în mână. S-a oferit să i-o dea înapoi, dar el a refuzat. „Acum e a ei”, spune el. „Dar i-am rugat pe elevii mei să scrie și ei scrisori. Totuși, n-o să le aruncăm în mare. Nu vrem s-o poluăm. O să le trimitem prin poștă unor școli din alte țări.”`,
      q: [
        ['mc', 'What did Callum hope for when he threw the bottle into the sea?', 'Ce spera Callum când a aruncat sticla în mare?', ['that someone would answer him', 'that it would reach Norway', 'that his mother would find it']],
        ['tf', 'Callum waited for an answer for twenty-six years without forgetting the letter.', 'Callum a așteptat un răspuns douăzeci și șase de ani, fără să uite de scrisoare.', false],
        ['mc', 'How did Astrid find the bottle?', 'Cum a găsit Astrid sticla?', ['She was walking her dog on the beach.', 'She was swimming in the sea.', 'Her children brought it home.']],
        ['mc', 'How did Callum feel when he got the letter?', 'Cum s-a simțit Callum când a primit scrisoarea?', ['He could hardly believe it.', 'He was a little angry.', 'He was afraid to answer.']],
        ['tf', 'Callum took the bottle home from Norway.', 'Callum a adus sticla acasă din Norvegia.', false],
        ['mc', 'Why won\'t the students throw their letters into the sea?', 'De ce nu își vor arunca elevii scrisorile în mare?', ['It would be bad for the environment.', 'It would take too long.', 'The school is far from the sea.']],
      ] },
  ],
  listening: [
    { id: 'x2-b1-l1', level: 'B1', kind: 'Interviu (Listening Part 4)', title: 'The young baker',
      en: `Presenter: With me in the studio is Kofi Mensah, who opened his own bakery at the age of twenty-two. Kofi, did you always want to be a baker?
Kofi: Not at all! I studied engineering for a year. But I was baking bread for my {flatmates|roommates} every weekend, and I noticed I was much happier in the kitchen than in the classroom.
Presenter: What did your parents say when you left university?
Kofi: My dad was disappointed at first. My {mum|mom} was more relaxed. She just said, "Finish what you start this time."
Presenter: How did you get the money to open the shop?
Kofi: I worked in a hotel kitchen for two years and saved almost everything. The bank refused to lend me money, so in the end my uncle helped me with the rest.
Presenter: What time does your day start?
Kofi: At three in the morning. People think that's the worst part, but I love it. It's so quiet. What I don't enjoy is the paperwork.
Presenter: And what's your most popular product?
Kofi: Everyone expects me to say the chocolate cake, but it's actually a simple bread with seeds. My grandmother's recipe.
Presenter: Are you planning to open a second shop?
Kofi: People keep asking me that. For now I'd rather have one good shop than two average ones. But I am going to start baking classes for teenagers in the spring.`,
      ro: `Prezentator: Alături de mine în studio e Kofi Mensah, care și-a deschis propria brutărie la douăzeci și doi de ani. Kofi, ai vrut dintotdeauna să fii brutar?
Kofi: Deloc! Am studiat ingineria un an. Dar coceam pâine pentru colegii de apartament în fiecare weekend și am observat că eram mult mai fericit în bucătărie decât în sala de curs.
Prezentator: Ce au spus părinții tăi când ai renunțat la facultate?
Kofi: Tata a fost dezamăgit la început. Mama a fost mai relaxată. Mi-a zis doar: „De data asta, termină ce ai început.”
Prezentator: Cum ai făcut rost de bani ca să deschizi magazinul?
Kofi: Am lucrat doi ani în bucătăria unui hotel și am economisit aproape tot. Banca a refuzat să mă împrumute, așa că până la urmă unchiul meu m-a ajutat cu restul.
Prezentator: La ce oră îți începe ziua?
Kofi: La trei dimineața. Lumea crede că asta e partea cea mai rea, dar mie îmi place la nebunie. E atâta liniște. Ce nu-mi place sunt hârtiile.
Prezentator: Și care e cel mai popular produs al tău?
Kofi: Toată lumea se așteaptă să spun tortul de ciocolată, dar de fapt e o pâine simplă cu semințe. Rețeta bunicii mele.
Prezentator: Ai de gând să deschizi un al doilea magazin?
Kofi: Lumea mă tot întreabă asta. Deocamdată prefer să am un magazin bun decât două mediocre. Dar la primăvară o să încep cursuri de brutărie pentru adolescenți.`,
      q: [
        ['mc', 'Why did Kofi leave university?', 'De ce a renunțat Kofi la facultate?', ['He {realised|realized} he preferred baking.', 'He failed his exams.', 'He couldn\'t afford it.']],
        ['tf', 'Kofi\'s father was happy with his decision from the start.', 'Tatăl lui Kofi a fost mulțumit de hotărârea lui de la început.', false],
        ['mc', 'Who helped Kofi with money?', 'Cine l-a ajutat pe Kofi cu bani?', ['a member of his family', 'the bank', 'the hotel where he worked']],
        ['mc', 'What does Kofi dislike about his job?', 'Ce nu-i place lui Kofi la munca lui?', ['the paperwork', 'getting up early', 'working alone']],
        ['mc', 'What do most customers buy?', 'Ce cumpără cei mai mulți clienți?', ['bread with seeds', 'chocolate cake', 'sandwiches']],
        ['mc', 'What is Kofi going to do next?', 'Ce va face Kofi în continuare?', ['teach young people to bake', 'open another shop', 'write a book of recipes']],
      ] },
    { id: 'x2-b1-l2', level: 'B1', kind: 'Anunț (Listening Part 3)', title: 'Information for the walking tour',
      en: `Good afternoon, everyone, and welcome to the start of our walking tour. My name's Isabel. Before we set off, here's some information. The walk is about five {kilometres|kilometers} long and takes three hours, including a break. We were planning to start at the old bridge, but it's closed for repairs, so we'll begin at the market square instead. From there we'll walk along the river to the glass factory. The factory isn't used any more, but last year it was turned into an art gallery. You'll have forty minutes to look around, and entry is included in your ticket. After that we'll stop at a tea house. Drinks aren't included, I'm afraid, but it's worth trying the apple cake. The last part of the walk goes up the hill to the castle. It's quite steep, so if you'd prefer not to climb, you can take the number six bus from the tea house and meet us at the top. Please stay with the group near the river, because the path can be slippery after the rain. Right, are there any questions? Then let's go.`,
      ro: `Bună ziua tuturor și bun venit la începutul turului nostru pe jos. Mă numesc Isabel. Înainte să pornim, iată câteva informații. Traseul are cam cinci kilometri și durează trei ore, cu tot cu pauză. Plănuiam să începem de la podul vechi, dar e închis pentru reparații, așa că vom începe din piața târgului. De acolo vom merge de-a lungul râului până la fabrica de sticlă. Fabrica nu mai funcționează, dar anul trecut a fost transformată în galerie de artă. Veți avea patruzeci de minute ca să vă uitați în jur, iar intrarea e inclusă în bilet. Apoi ne oprim la o ceainărie. Băuturile, din păcate, nu sunt incluse, dar merită să încercați prăjitura cu mere. Ultima parte a traseului urcă dealul până la castel. E destul de abrupt, așa că, dacă preferați să nu urcați, puteți lua autobuzul șase de la ceainărie și ne întâlnim sus. Vă rog să rămâneți cu grupul lângă râu, pentru că poteca poate fi alunecoasă după ploaie. Bun, aveți întrebări? Atunci, să mergem.`,
      q: [
        ['mc', 'Why has the starting point changed?', 'De ce s-a schimbat punctul de pornire?', ['The bridge is being repaired.', 'There is a market in the square.', 'The river is too high.']],
        ['mc', 'What is the glass factory used for now?', 'La ce e folosită acum fabrica de sticlă?', ['to show art', 'to make glass', 'to sell souvenirs']],
        ['tf', 'You have to pay extra to enter the factory.', 'Trebuie să plătești separat ca să intri în fabrică.', false],
        ['mc', 'What can people do if they don\'t want to climb the hill?', 'Ce pot face cei care nu vor să urce dealul?', ['go by bus', 'wait at the tea house', 'go back to the square']],
        ['tf', 'It has rained recently.', 'A plouat de curând.', true],
      ] },
  ],
  use: [
    M(MC, 'By the time we got to the station, the train ___.', ['had left', 'has left', 'was leaving'], 'had left', 'Acțiune încheiată înaintea alteia din trecut → Past Perfect.'),
    M(MC, 'I\'d travel more if I ___ more money.', ['had', 'have', 'would have'], 'had', 'Condițional 2: if + Past Simple.'),
    M(MC, 'My phone ___ while I was on the bus.', ['was stolen', 'stole', 'has stolen'], 'was stolen', 'Pasiv: telefonul nu face acțiunea.'),
    M(MC, 'You ___ be tired after such a long flight.', ['must', 'can\'t', 'should to'], 'must', 'must = deducție: sunt aproape sigur.'),
    M(MC, 'She\'s run ___ of milk, so she\'s going to the shop.', ['out', 'off', 'away'], 'out', 'run out of = a rămâne fără.'),
    M(MC, 'He suggested ___ a taxi.', ['taking', 'to take', 'take'], 'taking', 'suggest + -ing.'),
    M(MC, 'It was ___ a good film that I watched it twice.', ['such', 'so', 'very'], 'such', 'such a + adjectiv + substantiv.'),
    M(MC, 'Can you remind me ___ the dentist tomorrow?', ['to call', 'calling', 'call'], 'to call', 'remind someone to do something.'),
    T(OC, OCQ + 'He\'s the man ___ car was parked outside our house.', 'whose', 'whose = al cărui / a cărei.'),
    T(OC, OCQ + '___ it was raining, we went for a walk.', ['Although', 'Though', 'While']),
    T(OC, OCQ + 'You won\'t pass the exam ___ you study harder.', 'unless', 'unless = dacă nu.'),
    T(OC, OCQ + 'I\'ve been learning English ___ I was ten.', 'since'),
    T(OC, OCQ + 'We\'re having our kitchen painted ___ the moment.', 'at', 'at the moment = acum.'),
    T(OC, OCQ + 'You live in Bristol, ___ you?', 'don\'t', 'Question tag: afirmativ → negativ, cu do.'),
  ],
  writing: { title: 'An article: my {favourite|favorite} place', words: [80, 110],
    en: 'You see this notice on an English-language website: „Articles wanted! A place that makes me happy. Where is it? What do you do there? Why does it make you happy? Write an article and we will publish the best ones.” Write your article.',
    ro: 'Vezi acest anunț pe un site în limba engleză: „Căutăm articole! Un loc care mă face fericit. Unde este? Ce faci acolo? De ce te face fericit? Scrie un articol, iar noi le publicăm pe cele mai bune.” Scrie articolul.',
    points: ['say where the place is', 'describe what you do there', 'explain why it makes you happy'],
    model: `The bench by the lake
Everyone needs a quiet place, and mine is an old wooden bench by a lake, ten minutes from my house. Not many people know about it, because you have to walk through the trees to find it.
I usually go there on Sunday mornings with a book and a cup of coffee. Sometimes I read, but often I just watch the ducks and listen to the wind. In winter, when the lake is frozen, it's even more beautiful.
Why does it make me happy? Because nobody needs anything from me there. After an hour on my bench, my problems always seem smaller. Have you found your bench yet?` },
};
