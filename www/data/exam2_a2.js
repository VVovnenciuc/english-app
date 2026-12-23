// A doua simulare A2 Key (Cambridge English). Formatul e descris în exam_a2.js.
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze';
const OCQ = 'Completează cu UN cuvânt: ';

export default {
  name: 'A2 Key', mins: 60, plays: 2,
  reading: [
    { id: 'x2-a2-r1', level: 'A2', kind: 'Anunțuri și mesaje (Reading Part 1)', title: 'Signs and messages',
      en: `CAFÉ NOTICE: Our kitchen closes at 8 pm. After that, you can only order drinks and cakes.
Hi Omar, the football match starts at three, not four. Meet me outside the station at half past two. Don't be late! Nina
LOST: Small black cat with a white nose. She answers to Molly. Last seen in Bridge Street on Tuesday. Please call Mrs Evans.
SWIMMING LESSONS: The Tuesday class is full. There are still five places on Thursday evenings.
Dear students, tomorrow's trip to the castle will go ahead even if it rains. Bring a coat and your lunch. Mr Costa`,
      ro: `ANUNȚ LA CAFENEA: Bucătăria noastră se închide la ora 20. După aceea poți comanda doar băuturi și prăjituri.
Bună, Omar, meciul de fotbal începe la trei, nu la patru. Ne vedem în fața gării la două și jumătate. Nu întârzia! Nina
PIERDUT: Pisică mică, neagră, cu nasul alb. Răspunde la numele Molly. Văzută ultima dată marți, pe Bridge Street. Sunați-o, vă rog, pe doamna Evans.
LECȚII DE ÎNOT: Grupa de marți este completă. Mai sunt cinci locuri joi seara.
Dragi elevi, excursia de mâine la castel are loc chiar dacă plouă. Aduceți o haină și prânzul. Domnul Costa`,
      q: [
        ['mc', 'What can you get at the café at 9 pm?', 'Ce poți lua de la cafenea la ora 21?', ['a cup of tea', 'a hot dinner', 'nothing at all']],
        ['mc', 'Why did Nina write to Omar?', 'De ce i-a scris Nina lui Omar?', ['to tell him the correct time of the match', 'to say she will be late', 'to invite him to dinner']],
        ['tf', 'Mrs Evans has found a cat.', 'Doamna Evans a găsit o pisică.', false],
        ['mc', 'When can new students start swimming lessons?', 'Când pot începe cursanți noi lecțiile de înot?', ['on Thursdays', 'on Tuesdays', 'on both days']],
        ['tf', 'The trip will be {cancelled|canceled} if the weather is bad.', 'Excursia se anulează dacă vremea e rea.', false],
        ['tf', 'Students need to take food with them.', 'Elevii trebuie să ia mâncare cu ei.', true],
      ] },
    { id: 'x2-a2-r2', level: 'A2', kind: 'Texte multiple (Reading Part 2)', title: 'Three young musicians',
      en: `Ravi: I started playing the drums when I was six because my uncle had some in his garage. My {neighbours|neighbors} weren't very happy! Now I play in a band with three friends from school. We {practise|practice} every Friday, and last month we played at my cousin's wedding. I'd like to be a music teacher one day.
Chloe: I play the piano. My grandmother taught me, and I still have a lesson with her every Sunday. I don't like playing in front of a lot of people, so I usually play at home. I also write my own songs, but only my best friend has heard them.
Mateo: I only began the guitar last year. I learn from videos on the internet, so I don't pay for lessons. I {practise|practice} for an hour every evening after I finish my homework. My dream is to play on a big stage in front of thousands of people!`,
      ro: `Ravi: Am început să cânt la tobe la șase ani, pentru că unchiul meu avea niște tobe în garaj. Vecinii mei nu erau prea fericiți! Acum cânt într-o trupă cu trei prieteni de la școală. Repetăm în fiecare vineri, iar luna trecută am cântat la nunta verișoarei mele. Mi-ar plăcea să fiu profesor de muzică într-o zi.
Chloe: Eu cânt la pian. M-a învățat bunica și încă fac o lecție cu ea în fiecare duminică. Nu-mi place să cânt în fața multor oameni, așa că de obicei cânt acasă. Îmi scriu și propriile cântece, dar le-a auzit doar cea mai bună prietenă a mea.
Mateo: M-am apucat de chitară abia anul trecut. Învăț din videoclipuri de pe internet, așa că nu plătesc lecții. Exersez o oră în fiecare seară, după ce îmi termin temele. Visul meu e să cânt pe o scenă mare, în fața a mii de oameni!`,
      q: [
        ['mc', 'Who learns music without a teacher?', 'Cine învață muzică fără profesor?', ['Mateo', 'Ravi', 'Chloe']],
        ['mc', 'Who has played at a family party?', 'Cine a cântat la o petrecere de familie?', ['Ravi', 'Chloe', 'Mateo']],
        ['mc', 'Who learns from someone in the family?', 'Cine învață de la cineva din familie?', ['Chloe', 'Mateo', 'Ravi']],
        ['mc', 'Who would like to teach music in the future?', 'Cine și-ar dori să predea muzică în viitor?', ['Ravi', 'Mateo', 'Chloe']],
        ['tf', 'Chloe enjoys playing for a big audience.', 'Lui Chloe îi place să cânte pentru un public mare.', false],
        ['tf', 'Mateo {practises|practices} before he does his homework.', 'Mateo exersează înainte să-și facă temele.', false],
      ] },
    { id: 'x2-a2-r3', level: 'A2', kind: 'Articol (Reading Part 3)', title: 'The boat that became a home',
      en: `Four years ago, Lucy and Daniel Moreau were tired of paying a lot of money for a small {flat|apartment} in the city. One Sunday they were walking by the river when they saw an old boat for sale. Two weeks later, it was theirs!
At first, their friends thought they were crazy. The boat was dirty, the windows were broken, and it didn't have a bathroom. Lucy and Daniel worked on it every weekend for eight months. Daniel's father, who is a builder, helped them with the kitchen.
Now the boat has a bright living room, a bedroom and even a small garden on the roof, where Lucy grows tomatoes. "In summer it's wonderful," she says. "We have breakfast outside and watch the birds." Winter is harder. "It gets very cold, and we have to buy wood for the fire."
The best thing for Daniel is that they can move. Last spring they took their home to a small village for a month. "We woke up every day with a different view," he says. "I never want to live in a normal house again."`,
      ro: `Acum patru ani, Lucy și Daniel Moreau se săturaseră să plătească mulți bani pentru un apartament mic în oraș. Într-o duminică se plimbau pe malul râului când au văzut o barcă veche de vânzare. Două săptămâni mai târziu, era a lor!
La început, prietenii lor au crezut că sunt nebuni. Barca era murdară, ferestrele erau sparte și nu avea baie. Lucy și Daniel au lucrat la ea în fiecare weekend, timp de opt luni. Tatăl lui Daniel, care e constructor, i-a ajutat cu bucătăria.
Acum barca are un living luminos, un dormitor și chiar o mică grădină pe acoperiș, unde Lucy cultivă roșii. „Vara e minunat”, spune ea. „Luăm micul dejun afară și ne uităm la păsări.” Iarna e mai greu. „Se face foarte frig și trebuie să cumpărăm lemne pentru foc.”
Pentru Daniel, cel mai bun lucru e că se pot muta. Primăvara trecută și-au dus casa pentru o lună într-un sat mic. „Ne trezeam în fiecare zi cu altă priveliște”, spune el. „Nu mai vreau niciodată să locuiesc într-o casă normală.”`,
      q: [
        ['mc', 'Why did Lucy and Daniel want to leave their {flat|apartment}?', 'De ce voiau Lucy și Daniel să plece din apartament?', ['It was too expensive.', 'It was too far from the river.', 'It was too noisy.']],
        ['mc', 'What was the boat like when they bought it?', 'Cum era barca atunci când au cumpărat-o?', ['It was in bad condition.', 'It was almost new.', 'It was very small.']],
        ['tf', 'They did all the work without any help.', 'Au făcut toată munca fără niciun ajutor.', false],
        ['mc', 'What does Lucy say about winter?', 'Ce spune Lucy despre iarnă?', ['It is cold on the boat.', 'They stay with friends.', 'She likes it more than summer.']],
        ['tf', 'There are plants on top of the boat.', 'Sunt plante pe acoperișul bărcii.', true],
        ['mc', 'What does Daniel like most?', 'Ce îi place cel mai mult lui Daniel?', ['They can travel with their home.', 'They have a big kitchen.', 'They live near his father.']],
      ] },
  ],
  listening: [
    { id: 'x2-a2-l1', level: 'A2', kind: 'Dialog (Listening Part 3)', title: 'Planning a weekend trip',
      en: `Lena: Hi, Sam. Have you decided about the weekend? Shall we go to the lake or to the mountains?
Sam: I'd prefer the lake. It's going to snow in the mountains!
Lena: OK, the lake. How shall we get there? The train is quick, but it's expensive.
Sam: My brother can lend me his car. It takes two hours.
Lena: Perfect. And where can we stay? The hotel is full. I've already phoned them.
Sam: There's a campsite, but it's too cold for a tent. What about the youth hostel?
Lena: Good idea. It's {thirty pounds|forty dollars} a night with breakfast.
Sam: Great. I'll bring some games for the evening.
Lena: And I'll make sandwiches for the journey. What time shall we leave?
Sam: Let's leave at nine on Saturday. No, wait, I have to pick up the car first. Let's say ten.`,
      ro: `Lena: Bună, Sam. Te-ai hotărât în privința weekendului? Mergem la lac sau la munte?
Sam: Aș prefera lacul. La munte o să ningă!
Lena: Bine, la lac. Cum ajungem acolo? Trenul e rapid, dar e scump.
Sam: Fratele meu îmi poate împrumuta mașina. Durează două ore.
Lena: Perfect. Și unde stăm? Hotelul e plin. Am sunat deja la ei.
Sam: E un camping, dar e prea frig pentru cort. Ce zici de hostel?
Lena: Bună idee. Costă treizeci de lire (patruzeci de dolari) pe noapte, cu micul dejun.
Sam: Super. Aduc eu niște jocuri pentru seară.
Lena: Și eu fac sandvișuri pentru drum. La ce oră plecăm?
Sam: Hai să plecăm sâmbătă la nouă. Nu, stai, trebuie să iau întâi mașina. Hai să zicem la zece.`,
      q: [
        ['mc', 'Where are they going?', 'Unde merg?', ['to the lake', 'to the mountains', 'to the beach']],
        ['mc', 'How will they travel?', 'Cum vor călători?', ['by car', 'by train', 'by bus']],
        ['mc', 'Where will they stay?', 'Unde vor sta?', ['in a youth hostel', 'in a hotel', 'in a tent']],
        ['tf', 'Breakfast is included in the price.', 'Micul dejun e inclus în preț.', true],
        ['mc', 'What will Lena bring?', 'Ce va aduce Lena?', ['food', 'games', 'a tent']],
        ['mc', 'What time will they leave?', 'La ce oră vor pleca?', ['at ten', 'at nine', 'at two']],
      ] },
    { id: 'x2-a2-l2', level: 'A2', kind: 'Mesaj telefonic (Listening Part 2)', title: 'A message from the language school',
      en: `Hello, this is a message for Mr Yusuf Demir. My name is Karen and I'm calling from the Park Language School. Thank you for your email about our evening courses. The next beginners' course starts on Monday the fourteenth of September. Classes are on Mondays and Wednesdays from half past six to eight o'clock. There are usually ten students in a class, never more than twelve. The course costs {a hundred and fifty pounds|two hundred dollars}, and that includes the course book. Before you start, you need to do a short test. It's free and takes twenty minutes. You can do it on our website. If you have any questions, please call me on 555 0182. I'm in the office every day except Friday. Thank you, and goodbye.`,
      ro: `Bună ziua, acesta e un mesaj pentru domnul Yusuf Demir. Mă numesc Karen și sun de la Park Language School. Vă mulțumim pentru e-mailul despre cursurile noastre de seară. Următorul curs pentru începători începe luni, 14 septembrie. Orele sunt lunea și miercurea, de la șase și jumătate la opt. De obicei sunt zece cursanți într-o grupă, niciodată mai mult de doisprezece. Cursul costă 150 de lire (200 de dolari), iar prețul include manualul. Înainte să începeți, trebuie să dați un test scurt. E gratuit și durează douăzeci de minute. Îl puteți da pe site-ul nostru. Dacă aveți întrebări, sunați-mă la 555 0182. Sunt la birou în fiecare zi, în afară de vineri. Mulțumesc și la revedere.`,
      q: [
        ['mc', 'When does the course start?', 'Când începe cursul?', ['on 14 September', 'on 4 September', 'on 12 September']],
        ['tf', 'There are classes twice a week.', 'Orele sunt de două ori pe săptămână.', true],
        ['mc', 'What time do the classes finish?', 'La ce oră se termină orele?', ['at 8:00', 'at 6:30', 'at 8:30']],
        ['tf', 'Mr Demir has to buy the book himself.', 'Domnul Demir trebuie să-și cumpere singur manualul.', false],
        ['mc', 'Where can he do the test?', 'Unde poate da testul?', ['on the website', 'at the school', 'on the phone']],
        ['mc', 'When is Karen not in the office?', 'Când nu e Karen la birou?', ['on Fridays', 'on Mondays', 'on Wednesdays']],
      ] },
  ],
  use: [
    M(MC, 'My parents ___ married for twenty years.', ['have been', 'are', 'were being'], 'have been', 'for + perioadă care continuă → Present Perfect.'),
    M(MC, 'She was cooking dinner when the phone ___.', ['rang', 'was ringing', 'rings'], 'rang', 'Acțiunea scurtă care întrerupe → Past Simple.'),
    M(MC, 'You ___ smoke here. It\'s a hospital.', ['mustn\'t', 'don\'t have to', 'needn\'t'], 'mustn\'t', 'mustn\'t = e interzis; don\'t have to = nu e nevoie.'),
    M(MC, 'There are too ___ cars in the city {centre|center}.', ['many', 'much', 'lot'], 'many', 'cars e numărabil → many.'),
    M(MC, 'I\'m really interested ___ history.', ['in', 'about', 'for'], 'in', 'interested in something.'),
    M(MC, 'He drives more ___ than his brother.', ['carefully', 'careful', 'care'], 'carefully', 'După verb e nevoie de adverb.'),
    M(MC, 'Would you like ___ coffee?', ['some', 'any', 'a few'], 'some', 'În oferte se folosește some.'),
    M(MC, 'I need to ___ my homework before dinner.', ['do', 'make', 'work'], 'do', 'do homework, nu make.'),
    T(OC, OCQ + 'This is the shop ___ sells the best bread in town.', ['that', 'which']),
    T(OC, OCQ + 'We\'re going ___ visit my aunt next Sunday.', 'to', 'be going to = am de gând să.'),
    T(OC, OCQ + 'I haven\'t finished my lunch ___.', 'yet', 'yet stă la final, în negații și întrebări.'),
    T(OC, OCQ + 'The room was cold, ___ I closed the window.', 'so', 'so = așa că.'),
    T(OC, OCQ + 'Turn off the light ___ you leave the room.', ['when', 'before', 'if', 'as', 'once']),
    T(OC, OCQ + 'It\'s the ___ expensive hotel in the city. All the others are cheaper.', 'most'),
  ],
  writing: { title: 'A message about a lost bag', words: [25, 45],
    en: 'You left your bag at your friend Maya\'s house yesterday. Write an email to Maya.',
    ro: 'Ți-ai uitat ieri geanta acasă la prietena ta Maya. Scrie-i un e-mail Mayei.',
    points: ['say where you think the bag is', 'say what is in it', 'say when you can collect it'],
    model: `Hi Maya,
I think I left my bag at your house yesterday. It's probably under the table in the kitchen. It's blue, and my keys and my English book are in it. Can I come and get it after school today?
Thanks,
Ben` },
};
