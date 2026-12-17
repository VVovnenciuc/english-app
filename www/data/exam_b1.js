// Simulare B1 Preliminary (Cambridge English) — Reading, Listening, Use of English, Writing
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze';

export default {
  name: 'B1 Preliminary', mins: 75, plays: 2,
  reading: [
    { id: 'x-b1-r1', level: 'B1', kind: 'Anunțuri (Reading Part 2)', title: 'Summer courses',
      en: `SUMMER COURSES AT RIVERSIDE COLLEGE
Photography for beginners: Learn how to take better photos with your phone or camera. Classes take place outdoors in different parts of the city, so you'll need comfortable shoes. Saturday mornings, six weeks. No equipment needed except a phone.
Creative writing: Have you always wanted to write a story? This course is for anyone who loves books. You'll write a short story and get feedback from a published author. Wednesday evenings, eight weeks. Maximum twelve students.
Website design: Build your own website from start to finish, even if you have no experience. You'll need your own laptop. Monday and Thursday evenings, four weeks. Students who complete the course receive a certificate.
Spanish for {travellers|travelers}: Learn the basic phrases you need for your {holiday|vacation} in Spain or Latin America. Lessons are fun and practical, with lots of speaking. Tuesday evenings, five weeks. The final class takes place in a Spanish restaurant.`,
      ro: `CURSURI DE VARĂ LA RIVERSIDE COLLEGE
Fotografie pentru începători: Învață să faci fotografii mai bune cu telefonul sau cu aparatul. Orele au loc în aer liber, în diferite părți ale orașului, așa că vei avea nevoie de pantofi comozi. Sâmbăta dimineața, șase săptămâni. Nu ai nevoie de echipament, doar de un telefon.
Scriere creativă: Ți-ai dorit mereu să scrii o poveste? Cursul e pentru oricine iubește cărțile. Vei scrie o povestire și vei primi părerea unui autor publicat. Miercuri seara, opt săptămâni. Maximum doisprezece cursanți.
Design de site-uri: Construiește-ți propriul site de la început până la sfârșit, chiar dacă nu ai experiență. Ai nevoie de laptopul tău. Luni și joi seara, patru săptămâni. Cursanții care termină cursul primesc un certificat.
Spaniolă pentru călători: Învață expresiile de bază de care ai nevoie în vacanța în Spania sau America Latină. Lecții distractive și practice, cu multă conversație. Marți seara, cinci săptămâni. Ultima oră are loc într-un restaurant spaniol.`,
      q: [
        ['mc', 'Which course is best for someone who wants a certificate?', 'Care curs e cel mai potrivit pentru cineva care vrea un certificat?', ['Website design', 'Creative writing', 'Photography for beginners']],
        ['mc', 'Which course takes place outside?', 'Care curs are loc afară?', ['Photography for beginners', 'Spanish for {travellers|travelers}', 'Website design']],
        ['tf', 'There is no limit on the number of students in the creative writing course.', 'Nu există o limită a numărului de cursanți la scriere creativă.', false],
        ['mc', 'Which course meets twice a week?', 'Care curs se ține de două ori pe săptămână?', ['Website design', 'Spanish for {travellers|travelers}', 'Creative writing']],
        ['tf', 'You need to buy a camera for the photography course.', 'Trebuie să cumperi un aparat foto pentru cursul de fotografie.', false],
        ['tf', 'The last Spanish class is in a restaurant.', 'Ultima oră de spaniolă e într-un restaurant.', true],
      ] },
    { id: 'x-b1-r2', level: 'B1', kind: 'Articol (Reading Part 3)', title: 'Never too late to cook',
      en: `When Tomasz Nowak's wife died two years ago, he {realised|realized} he had a problem: he had never cooked a meal in his life. "Ewa always did the cooking," says the seventy-two-year-old, who moved from Kraków to Manchester in the 1980s. "For the first few months I lived on sandwiches and frozen pizzas."
It was his granddaughter, Zofia, who suggested a {cookery|cooking} course at the local community {centre|center}. Tomasz wasn't keen at first. "I thought it would be full of young people who already knew everything," he admits. In fact, most of the other students were beginners like him, and several were also in their seventies.
The course lasted ten weeks. Every Tuesday evening the group learned to prepare a different dish, from simple soups to fresh pasta. At the end of each class they sat down together and ate what they had made. "That was the best part," Tomasz says. "I'd been lonely, and suddenly I had friends again."
Now Tomasz cooks dinner for himself every day, and on Sundays he invites Zofia and her parents. His {speciality|specialty} is pierogi, the Polish dumplings his wife used to make. "I found her recipe book in a drawer," he says. "Mine aren't as good as hers yet, but I'm getting there."
He has also started a {cookery|cooking} club with four friends from the course. They meet once a month at a different person's house. "At my age, you don't expect to learn new things," Tomasz says. "But I've discovered that it's never too late."`,
      ro: `Când soția lui Tomasz Nowak a murit, acum doi ani, el și-a dat seama că are o problemă: nu gătise niciodată o masă în viața lui. „Ewa gătea mereu”, spune bărbatul de șaptezeci și doi de ani, care s-a mutat din Cracovia la Manchester în anii '80. „În primele luni am trăit cu sandvișuri și pizza congelată.”
Nepoata lui, Zofia, i-a sugerat un curs de gătit la centrul comunitar din cartier. La început, Tomasz nu era încântat. „Credeam că va fi plin de tineri care știu deja totul”, recunoaște el. De fapt, majoritatea celorlalți cursanți erau începători ca el, iar câțiva aveau și ei peste șaptezeci de ani.
Cursul a durat zece săptămâni. În fiecare marți seara, grupul învăța să pregătească alt fel de mâncare, de la supe simple la paste proaspete. La sfârșitul fiecărei ore se așezau împreună și mâncau ce pregătiseră. „Asta era partea cea mai bună”, spune Tomasz. „Fusesem singur și deodată aveam iar prieteni.”
Acum Tomasz își gătește cina în fiecare zi, iar duminica le invită pe Zofia și pe părinții ei. Specialitatea lui sunt pierogi, colțunașii polonezi pe care îi făcea soția lui. „I-am găsit caietul de rețete într-un sertar”, spune el. „Ai mei nu sunt încă la fel de buni ca ai ei, dar mă apropii.”
A înființat și un club de gătit cu patru prieteni de la curs. Se întâlnesc o dată pe lună, de fiecare dată la altcineva acasă. „La vârsta mea nu te aștepți să înveți lucruri noi”, spune Tomasz. „Dar am descoperit că nu e niciodată prea târziu.”`,
      q: [
        ['mc', 'What problem did Tomasz have after his wife died?', 'Ce problemă a avut Tomasz după ce i-a murit soția?', ['He didn\'t know how to cook.', 'He had to move to Manchester.', 'He couldn\'t find a job.']],
        ['tf', 'Tomasz was excited about the course from the beginning.', 'Tomasz a fost încântat de curs de la început.', false],
        ['mc', 'What surprised Tomasz about the other students?', 'Ce l-a surprins pe Tomasz la ceilalți cursanți?', ['Many of them were beginners too.', 'They were all very young.', 'They were professional cooks.']],
        ['mc', 'What did Tomasz enjoy most about the classes?', 'Ce i-a plăcut cel mai mult lui Tomasz la ore?', ['eating together at the end', 'learning to make pasta', 'getting a certificate']],
        ['tf', 'Tomasz thinks his pierogi are better than his wife\'s.', 'Tomasz crede că pierogi ai lui sunt mai buni decât ai soției.', false],
        ['tf', 'The club meets at a different home each time.', 'Clubul se întâlnește de fiecare dată în altă casă.', true],
      ] },
    { id: 'x-b1-r3', level: 'B1', kind: 'Poveste (Reading Part 5)', title: 'The wrong suitcase',
      en: `Last month, Priya Sharma flew home to Delhi after a business trip to Chicago. When she arrived, she was so tired that she picked up the first black suitcase she saw and took a taxi straight home.
It was only when she opened it that she {realised|realized} her mistake. Instead of her clothes and laptop, the suitcase was full of children's toys, {colourful|colorful} books and a large chocolate cake in a box. There was also a card that said: "Happy 6th birthday, Arjun! Love from Grandma."
Priya immediately called the airport, but nobody had reported a missing suitcase. "I felt terrible," she says. "Somewhere in the city, a little boy was waiting for his birthday presents." Then she noticed a label with a phone number on it. She called the number, and a worried woman answered. It was Arjun's grandmother, who had {travelled|traveled} from Chicago on the same flight. She had Priya's suitcase.
That evening, the two women met in a café halfway between their homes to swap suitcases. Priya was relieved to get her laptop back, but the story didn't end there. The grandmother invited her to Arjun's party the next day. "I went, and I had a wonderful time," Priya laughs. "Now I always tie a bright red ribbon to my suitcase. But I'm glad I made that mistake."`,
      ro: `Luna trecută, Priya Sharma a zburat acasă, la Delhi, după o călătorie de afaceri la Chicago. Când a ajuns, era atât de obosită încât a luat prima valiză neagră pe care a văzut-o și a mers cu taxiul direct acasă.
Abia când a deschis-o și-a dat seama de greșeală. În loc de hainele și laptopul ei, valiza era plină de jucării, cărți colorate și un tort mare de ciocolată într-o cutie. Mai era și o felicitare: „La mulți ani, Arjun, de 6 ani! Cu drag, bunica.”
Priya a sunat imediat la aeroport, dar nimeni nu raportase o valiză pierdută. „M-am simțit groaznic”, spune ea. „Undeva în oraș, un băiețel își aștepta cadourile de ziua lui.” Apoi a observat o etichetă cu un număr de telefon. A sunat și a răspuns o femeie îngrijorată. Era bunica lui Arjun, care venise de la Chicago cu același zbor. Ea avea valiza Priyei.
În seara aceea, cele două femei s-au întâlnit într-o cafenea la jumătatea drumului dintre casele lor ca să schimbe valizele. Priya a fost ușurată să-și primească laptopul înapoi, dar povestea nu s-a terminat aici. Bunica a invitat-o la petrecerea lui Arjun a doua zi. „M-am dus și m-am distrat minunat”, râde Priya. „Acum leg mereu o panglică roșie aprinsă de valiză. Dar mă bucur că am făcut greșeala aceea.”`,
      q: [
        ['mc', 'Why did Priya take the wrong suitcase?', 'De ce a luat Priya valiza greșită?', ['She was very tired.', 'She was in a hurry to catch a flight.', 'Someone gave it to her.']],
        ['tf', 'Priya\'s laptop was in the suitcase she took home.', 'Laptopul Priyei era în valiza pe care a dus-o acasă.', false],
        ['mc', 'How did Priya find the owner?', 'Cum a găsit-o Priya pe proprietară?', ['She called a number on a label.', 'The airport gave her an address.', 'She posted a message online.']],
        ['tf', 'Arjun\'s grandmother was on the same plane as Priya.', 'Bunica lui Arjun a fost în același avion cu Priya.', true],
        ['mc', 'Where did the women swap the suitcases?', 'Unde au schimbat femeile valizele?', ['in a café', 'at the airport', 'at Priya\'s house']],
        ['mc', 'What does Priya do now?', 'Ce face Priya acum?', ['She ties a ribbon to her suitcase.', 'She never travels with a suitcase.', 'She always takes a taxi.']],
      ] },
  ],
  listening: [
    { id: 'x-b1-l1', level: 'B1', kind: 'Interviu radio (Listening Part 4)', title: 'From Lisbon to Istanbul by bike',
      en: `Presenter: My guest today is Leila Haddad, who has just finished cycling all the way from Lisbon to Istanbul. Welcome, Leila.
Leila: Thanks for having me.
Presenter: How long did the journey take?
Leila: Just over four months. I planned to do it in three, but I got ill in Italy and had to rest for two weeks.
Presenter: Why did you decide to do it?
Leila: I'd been working in an office for years and I wanted a real adventure before I turned thirty. I also wanted to raise money for a children's hospital, and we collected almost eight thousand euros.
Presenter: That's fantastic. What was the hardest part?
Leila: Not the mountains, surprisingly. It was the loneliness. I was {travelling|traveling} alone, and some evenings I really missed my family.
Presenter: And the best part?
Leila: The people. In a small village in Croatia, a family saw me in the rain and invited me to stay the night. They didn't speak English and I didn't speak Croatian, but we laughed all evening.
Presenter: What's next for you?
Leila: I'm going back to work next month, but I'm already planning a trip across South America.`,
      ro: `Prezentator: Invitata mea de azi este Leila Haddad, care tocmai a terminat de pedalat tot drumul de la Lisabona la Istanbul. Bine ai venit, Leila.
Leila: Mulțumesc pentru invitație.
Prezentator: Cât a durat călătoria?
Leila: Puțin peste patru luni. Plănuiam s-o fac în trei, dar m-am îmbolnăvit în Italia și a trebuit să mă odihnesc două săptămâni.
Prezentator: De ce ai hotărât s-o faci?
Leila: Lucram de ani de zile într-un birou și voiam o aventură adevărată înainte să împlinesc treizeci de ani. Voiam și să strâng bani pentru un spital de copii, și am adunat aproape opt mii de euro.
Prezentator: Fantastic. Care a fost partea cea mai grea?
Leila: Surprinzător, nu munții. Singurătatea. Călătoream singură și în unele seri îmi era tare dor de familie.
Prezentator: Și partea cea mai frumoasă?
Leila: Oamenii. Într-un sat mic din Croația, o familie m-a văzut în ploaie și m-a invitat să rămân peste noapte. Ei nu vorbeau engleză, eu nu vorbeam croată, dar am râs toată seara.
Prezentator: Ce urmează pentru tine?
Leila: Mă întorc la serviciu luna viitoare, dar plănuiesc deja o călătorie prin America de Sud.`,
      q: [
        ['mc', 'Why did the journey take longer than planned?', 'De ce a durat călătoria mai mult decât era planificat?', ['Leila got ill in Italy.', 'The weather was bad.', 'Her bike was stolen.']],
        ['mc', 'Why did Leila do the trip?', 'De ce a făcut Leila călătoria?', ['for adventure and to raise money', 'because her company asked her to', 'to write a book about it']],
        ['tf', 'Leila found the mountains the hardest part.', 'Leilei i s-au părut munții partea cea mai grea.', false],
        ['mc', 'What happened in Croatia?', 'Ce s-a întâmplat în Croația?', ['A family let her stay at their home.', 'She learned to speak Croatian.', 'Her family came to visit her.']],
        ['tf', 'Leila {travelled|traveled} alone.', 'Leila a călătorit singură.', true],
        ['tf', 'Leila is going to stop working.', 'Leila se va lăsa de muncă.', false],
      ] },
    { id: 'x-b1-l2', level: 'B1', kind: 'Dialog (Listening Part 2)', title: 'Which {flat|apartment}?',
      en: `Sam: So, what did you think of the {flat|apartment} on Green Road?
Nadia: I liked the living room. It was really big and bright. But the kitchen was tiny.
Sam: True. And it's a twenty-minute walk to the station. The one on Hill Street is much closer.
Nadia: Yes, but Hill Street is so noisy. There are buses all night. I wouldn't be able to sleep.
Sam: That's a good point. What about the rent? Green Road is cheaper, isn't it?
Nadia: It's {fifty pounds|sixty dollars} a month cheaper, and the bills are included. That makes a big difference.
Sam: OK. The only thing is, I need somewhere to keep my bike.
Nadia: The agent said there's a garden at the back. You could keep it there.
Sam: Perfect. Shall I call him and tell him we'll take it?
Nadia: Let's go and see it once more on Saturday first. I want to check the bedrooms again.`,
      ro: `Sam: Deci, ce părere ai despre apartamentul de pe Green Road?
Nadia: Mi-a plăcut sufrageria. Era foarte mare și luminoasă. Dar bucătăria era minusculă.
Sam: Adevărat. Și sunt douăzeci de minute pe jos până la gară. Cel de pe Hill Street e mult mai aproape.
Nadia: Da, dar Hill Street e atât de zgomotoasă. Circulă autobuze toată noaptea. N-aș putea dormi.
Sam: Bună observație. Și chiria? Green Road e mai ieftin, nu?
Nadia: Cu cincizeci de lire (șaizeci de dolari) pe lună mai ieftin, și facturile sunt incluse. Asta contează mult.
Sam: Bine. Singura chestie e că am nevoie de un loc pentru bicicletă.
Nadia: Agentul a zis că e o grădină în spate. Ai putea s-o ții acolo.
Sam: Perfect. Să-l sun și să-i spun că îl luăm?
Nadia: Hai să-l mai vedem o dată sâmbătă, întâi. Vreau să mai verific dormitoarele.`,
      q: [
        ['mc', 'What didn\'t Nadia like about the Green Road {flat|apartment}?', 'Ce nu i-a plăcut Nadiei la apartamentul de pe Green Road?', ['the small kitchen', 'the dark living room', 'the noisy street']],
        ['mc', 'What is the problem with Hill Street?', 'Care e problema cu Hill Street?', ['It is very noisy.', 'It is far from the station.', 'It is too expensive.']],
        ['tf', 'The rent at Green Road includes the bills.', 'Chiria de pe Green Road include facturile.', true],
        ['mc', 'Where can Sam keep his bike?', 'Unde își poate ține Sam bicicleta?', ['in the garden', 'in the living room', 'at the station']],
        ['tf', 'They decide to call the agent immediately.', 'Decid să-l sune imediat pe agent.', false],
      ] },
  ],
  use: [
    M(MC, 'I\'m really looking forward ___ you next week.', ['to seeing', 'to see', 'for seeing'], 'to seeing', 'look forward to + -ing.'),
    M(MC, 'If it ___ tomorrow, we\'ll stay at home.', ['rains', 'will rain', 'rained'], 'rains', 'Condițional 1: if + prezent.'),
    M(MC, 'She ___ in London since she was a child.', ['has lived', 'lives', 'is living'], 'has lived', 'since → Present Perfect.'),
    M(MC, 'Could you ___ me a {favour|favor}?', ['do', 'make', 'give'], 'do'),
    M(MC, 'The film was so ___ that I fell asleep.', ['boring', 'bored', 'bore'], 'boring', '-ing = cum e lucrul; -ed = cum se simte persoana.'),
    M(MC, 'He asked me where I ___.', ['lived', 'did I live', 'do I live'], 'lived', 'Vorbire indirectă: fără inversiune, timpul cu un pas în urmă.'),
    M(MC, 'We had to ___ the meeting because the manager was ill.', ['put off', 'put on', 'put up'], 'put off', 'put off = a amâna.'),
    M(MC, 'I\'m not used to ___ up so early.', ['getting', 'get', 'got'], 'getting', 'be used to + -ing.'),
    T(OC, 'Completează cu UN cuvânt: The museum was built ___ 1890.', 'in'),
    T(OC, 'Completează cu UN cuvânt: I used ___ play tennis, but now I prefer swimming.', 'to'),
    T(OC, 'Completează cu UN cuvânt: This is the girl ___ won the competition.', ['who', 'that']),
    T(OC, 'Completează cu UN cuvânt: Neither Tom ___ Anna came to the party.', 'nor'),
    T(OC, 'Completează cu UN cuvânt: "How long have you been waiting?" "___ about twenty minutes."', 'For'),
    T(OC, 'Completează cu UN cuvânt: You ___ better take an umbrella. It looks like rain.', 'had', 'had better = ar fi bine să.'),
  ],
  writing: { title: 'An email to a friend', words: [80, 110],
    en: 'You have received this email from your English-speaking friend, Sam: „I\'m coming to your country for a week in July! What\'s the best place to visit? What should I bring? Can we meet?” Write your email to Sam.',
    ro: 'Ai primit acest e-mail de la prietenul tău vorbitor de engleză, Sam: „Vin în țara ta o săptămână în iulie! Care e cel mai bun loc de vizitat? Ce ar trebui să iau cu mine? Ne putem vedea?” Scrie-i lui Sam e-mailul de răspuns.',
    points: ['recommend a place and say why', 'say what Sam should bring', 'suggest when and where to meet'],
    model: `Hi Sam,
That's fantastic news! I'm so glad you're coming to Portugal.
If you only have a week, I'd definitely visit Sintra. It's a beautiful old town in the hills near Lisbon, and it only takes forty minutes to get there by train. You can walk around the palaces and gardens all day.
July is usually very hot, so bring light clothes, a hat and sun cream. Don't forget comfortable shoes, because there are a lot of hills!
Of course we can meet! Why don't we have dinner together on your first evening? I know a great fish restaurant near the river.
Write back soon,
Inês` },
};
