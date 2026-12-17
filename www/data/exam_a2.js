// Simulare A2 Key (Cambridge English) — Reading, Listening, Use of English, Writing
// q: ['tf', întrebare EN, traducere RO, true/false] sau ['mc', întrebare EN, traducere RO, [corect, greșit…]]
// use: exerciții în formatul examenului (multiple-choice cloze, open cloze); part = partea examenului
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze';

export default {
  name: 'A2 Key', mins: 60, plays: 2,
  reading: [
    { id: 'x-a2-r1', level: 'A2', kind: 'Anunțuri și mesaje (Reading Part 1)', title: 'Notes, signs and messages',
      en: `SWIMMING POOL: The pool is closed on Monday mornings for cleaning. Children under eight must swim with an adult.
Hi Lena, I can't come to the {cinema|movies} tonight because I have to work late. Can we go on Saturday instead? Tom
FOR SALE: Blue bicycle, only one year old. {£60|$80} or best offer. Call Ahmed after 6 pm.
LIBRARY: Please return all books before {20th June|June 20th}. The library will be closed for two weeks in July.
{Mum|Mom}, I've taken the dog for a walk. There's some pizza in the fridge for you. Back at seven. Sara`,
      ro: `PISCINĂ: Piscina este închisă luni dimineața pentru curățenie. Copiii sub opt ani trebuie să înoate cu un adult.
Bună, Lena, nu pot veni la cinema diseară pentru că trebuie să lucrez până târziu. Putem merge sâmbătă în schimb? Tom
DE VÂNZARE: Bicicletă albastră, veche de doar un an. 60 de lire (80 de dolari) sau cea mai bună ofertă. Sunați-l pe Ahmed după ora 18.
BIBLIOTECĂ: Vă rugăm să returnați toate cărțile înainte de 20 iunie. Biblioteca va fi închisă două săptămâni în iulie.
Mamă, am scos câinele la plimbare. E niște pizza în frigider pentru tine. Mă întorc la șapte. Sara`,
      q: [
        ['mc', 'When can you NOT swim at the pool?', 'Când NU poți înota la piscină?', ['on Monday mornings', 'on Monday evenings', 'at weekends']],
        ['tf', 'Children under eight cannot swim without an adult.', 'Copiii sub opt ani nu pot înota fără un adult.', true],
        ['mc', 'What does Tom want to do?', 'Ce vrea Tom să facă?', ['go to the {cinema|movies} another day', 'work on Saturday', 'meet Lena at work']],
        ['tf', 'The bicycle is new.', 'Bicicleta e nouă.', false],
        ['mc', 'What must people do before {20th June|June 20th}?', 'Ce trebuie să facă oamenii înainte de 20 iunie?', ['bring back their books', 'visit the library', 'pay for their books']],
        ['tf', 'Sara is at home now.', 'Sara este acasă acum.', false],
      ] },
    { id: 'x-a2-r2', level: 'A2', kind: 'Text (Reading Part 2–3)', title: 'My Saturday job',
      en: `Hi, I'm Mei Lin. I'm sixteen and I live in Toronto with my parents and my little brother. My family is from Singapore, but we moved to Canada five years ago.
Every Saturday I work at an animal {centre|center} near my house. I started there last spring. I wanted a job because I love animals, and my parents said I could have a dog if I learned how to look after one first!
I get up at seven, which isn't easy for me at the weekend. I start work at eight. First, I give the dogs and cats their breakfast. Then I clean the rooms and take the dogs for a walk in the park. The work is hard and sometimes very dirty, but I really enjoy it.
I don't get much money, only twelve dollars an hour, but I've learned a lot. Last month a family came and took home Max, an old dog I walked every week. I was happy for him, but I cried a little too.
And yes, now we have our own dog. Her name is Bella.`,
      ro: `Bună, eu sunt Mei Lin. Am șaisprezece ani și locuiesc în Toronto cu părinții și cu frățiorul meu. Familia mea e din Singapore, dar ne-am mutat în Canada acum cinci ani.
În fiecare sâmbătă lucrez la un centru pentru animale de lângă casa mea. Am început acolo primăvara trecută. Voiam o slujbă pentru că iubesc animalele, iar părinții mi-au spus că pot avea un câine dacă învăț mai întâi să am grijă de unul!
Mă trezesc la șapte, ceea ce nu e ușor pentru mine în weekend. Încep lucrul la opt. Mai întâi le dau câinilor și pisicilor micul dejun. Apoi fac curat în camere și scot câinii la plimbare în parc. Munca e grea și uneori foarte murdară, dar îmi place mult.
Nu câștig mulți bani, doar doisprezece dolari pe oră, dar am învățat multe. Luna trecută a venit o familie și l-a luat acasă pe Max, un câine bătrân pe care îl plimbam în fiecare săptămână. M-am bucurat pentru el, dar am și plâns puțin.
Și da, acum avem propriul nostru câine. O cheamă Bella.`,
      q: [
        ['tf', 'Mei Lin\'s family moved to Canada five years ago.', 'Familia lui Mei Lin s-a mutat în Canada acum cinci ani.', true],
        ['mc', 'Why did Mei Lin want the job?', 'De ce își dorea Mei Lin slujba?', ['She loves animals.', 'She needed a lot of money.', 'Her brother worked there.']],
        ['tf', 'She likes getting up early at the weekend.', 'Îi place să se trezească devreme în weekend.', false],
        ['mc', 'What does she do first at work?', 'Ce face prima dată la lucru?', ['She feeds the animals.', 'She walks the dogs.', 'She cleans the rooms.']],
        ['mc', 'How did she feel when Max left?', 'Cum s-a simțit când a plecat Max?', ['happy and a little sad', 'only angry', 'very bored']],
        ['tf', 'Her family has a dog now.', 'Familia ei are acum un câine.', true],
      ] },
    { id: 'x-a2-r3', level: 'A2', kind: 'Interviu (Reading Part 3)', title: 'Meet a bus driver',
      en: `Interviewer: How long have you worked as a bus driver, Grace?
Grace: For nine years. Before that I worked in a shop, but I didn't like being inside all day.
Interviewer: What's the best thing about the job?
Grace: The people! I drive the number 73, and a lot of passengers take my bus every day. One old man always brings me an apple.
Interviewer: And the worst thing?
Grace: The traffic, especially on Friday afternoons. It's also difficult when passengers are rude, but that doesn't happen often.
Interviewer: What time do you start work?
Grace: It changes every week. Sometimes I start at five in the morning, sometimes at two in the afternoon. I prefer the early mornings because the roads are quiet.
Interviewer: What do you do in your free time?
Grace: I don't drive! I walk or ride my bike. And I sing in a choir every Sunday.`,
      ro: `Reporter: De cât timp lucrezi ca șoferiță de autobuz, Grace?
Grace: De nouă ani. Înainte lucram într-un magazin, dar nu-mi plăcea să stau înăuntru toată ziua.
Reporter: Care e cel mai bun lucru la meseria asta?
Grace: Oamenii! Conduc autobuzul 73 și mulți pasageri îl iau în fiecare zi. Un domn în vârstă îmi aduce mereu un măr.
Reporter: Și cel mai rău lucru?
Grace: Traficul, mai ales vineri după-amiaza. E greu și când pasagerii sunt nepoliticoși, dar asta nu se întâmplă des.
Reporter: La ce oră începi lucrul?
Grace: Se schimbă în fiecare săptămână. Uneori încep la cinci dimineața, alteori la două după-amiaza. Prefer diminețile devreme pentru că drumurile sunt liniștite.
Reporter: Ce faci în timpul liber?
Grace: Nu conduc! Merg pe jos sau cu bicicleta. Și cânt într-un cor în fiecare duminică.`,
      q: [
        ['mc', 'What was Grace\'s job before?', 'Ce meserie avea Grace înainte?', ['She worked in a shop.', 'She was a taxi driver.', 'She was a singer.']],
        ['tf', 'Grace enjoyed working inside.', 'Lui Grace îi plăcea să lucreze înăuntru.', false],
        ['mc', 'What does an old passenger give her?', 'Ce îi dă un pasager în vârstă?', ['an apple', 'a newspaper', 'a coffee']],
        ['mc', 'What does Grace find difficult?', 'Ce i se pare greu lui Grace?', ['the traffic on Friday afternoons', 'getting up early', 'driving at night']],
        ['tf', 'Grace always starts work at the same time.', 'Grace începe mereu lucrul la aceeași oră.', false],
        ['tf', 'Grace likes starting work early.', 'Lui Grace îi place să înceapă lucrul devreme.', true],
      ] },
  ],
  listening: [
    { id: 'x-a2-l1', level: 'A2', kind: 'Dialog (Listening Part 3)', title: 'A birthday party',
      en: `Ana: Joe, it's Kemal's birthday next Friday. Shall we have a party for him?
Joe: Great idea! But where? My {flat|apartment} is too small.
Ana: What about the Italian restaurant in Park Street? It isn't expensive.
Joe: Hmm, Kemal doesn't really like Italian food. He loves Mexican food.
Ana: OK, there's a Mexican café next to the station. I can phone them tomorrow.
Joe: Good. How many people shall we invite?
Ana: About twelve. I'll send the messages.
Joe: And I'll buy the present. What about a football shirt?
Ana: He's got lots of football shirts. He wants some new headphones.
Joe: Headphones, then. Let's meet at the café at seven on Friday.`,
      ro: `Ana: Joe, vinerea viitoare e ziua lui Kemal. Să-i facem o petrecere?
Joe: Super idee! Dar unde? Apartamentul meu e prea mic.
Ana: Ce zici de restaurantul italian de pe Park Street? Nu e scump.
Joe: Hmm, lui Kemal nu prea îi place mâncarea italienească. Adoră mâncarea mexicană.
Ana: Bine, e o cafenea mexicană lângă gară. Pot să-i sun mâine.
Joe: Bun. Câți oameni invităm?
Ana: Vreo doisprezece. Trimit eu mesajele.
Joe: Și eu cumpăr cadoul. Ce zici de un tricou de fotbal?
Ana: Are o mulțime de tricouri de fotbal. Vrea niște căști noi.
Joe: Atunci căști. Ne vedem la cafenea vineri la șapte.`,
      q: [
        ['mc', 'When is Kemal\'s birthday?', 'Când e ziua lui Kemal?', ['next Friday', 'next Saturday', 'tomorrow']],
        ['mc', 'Why don\'t they have the party at Joe\'s home?', 'De ce nu fac petrecerea la Joe acasă?', ['It is too small.', 'It is too far.', 'His parents are there.']],
        ['mc', 'Where will the party be?', 'Unde va fi petrecerea?', ['at a Mexican café', 'at an Italian restaurant', 'at Joe\'s {flat|apartment}']],
        ['tf', 'Joe will phone the café.', 'Joe va suna la cafenea.', false],
        ['mc', 'What present will they buy?', 'Ce cadou vor cumpăra?', ['headphones', 'a football shirt', 'a cake']],
        ['tf', 'They will meet at seven.', 'Se vor întâlni la șapte.', true],
      ] },
    { id: 'x-a2-l2', level: 'A2', kind: 'Anunț (Listening Part 4)', title: 'Welcome to the museum',
      en: `Good morning, everyone, and welcome to the City Museum. My name is Hannah and I'm your guide today. Our tour takes about an hour and a half. We'll start with the history of the city, and then we'll go upstairs to see the paintings. Please don't take photos in the painting rooms. You can take photos everywhere else. At eleven o'clock we'll stop for twenty minutes. The café is at the top of the building, and it has a great view of the river. The {toilets|restrooms} are next to the {lifts|elevators}. The museum shop closes at five today, not six, because of a special event. If you have any questions, just ask me. OK, let's go!`,
      ro: `Bună dimineața tuturor și bine ați venit la Muzeul Orașului. Mă numesc Hannah și sunt ghidul vostru astăzi. Turul durează cam o oră și jumătate. Vom începe cu istoria orașului, apoi vom urca la etaj să vedem picturile. Vă rog să nu faceți fotografii în sălile cu picturi. Puteți face fotografii în rest. La ora unsprezece ne oprim douăzeci de minute. Cafeneaua e în partea de sus a clădirii și are o priveliște minunată spre râu. Toaletele sunt lângă lifturi. Magazinul muzeului se închide azi la cinci, nu la șase, din cauza unui eveniment special. Dacă aveți întrebări, întrebați-mă. Bun, să mergem!`,
      q: [
        ['mc', 'How long is the tour?', 'Cât durează turul?', ['an hour and a half', 'half an hour', 'two hours']],
        ['tf', 'You can take photos in the painting rooms.', 'Poți face fotografii în sălile cu picturi.', false],
        ['mc', 'What will they do at eleven o\'clock?', 'Ce vor face la ora unsprezece?', ['have a break', 'visit the shop', 'see the paintings']],
        ['mc', 'What can you see from the café?', 'Ce poți vedea din cafenea?', ['the river', 'the park', 'the station']],
        ['tf', 'The shop closes earlier than usual today.', 'Magazinul se închide azi mai devreme decât de obicei.', true],
      ] },
  ],
  use: [
    M(MC, 'I\'m sorry, I ___ come to your party on Saturday. I\'m working.', ['can\'t', 'don\'t', 'haven\'t'], 'can\'t'),
    M(MC, 'My sister is very good ___ {maths|math}.', ['at', 'in', 'on'], 'at', 'good at something'),
    M(MC, 'We ___ to Spain last summer.', ['went', 'have gone', 'go'], 'went', 'last summer → Past Simple.'),
    M(MC, 'There isn\'t ___ milk in the fridge.', ['any', 'some', 'many'], 'any', 'Negativ + nenumărabil → any.'),
    M(MC, 'This is the ___ film I\'ve ever seen!', ['best', 'better', 'most good'], 'best'),
    M(MC, 'I usually ___ the bus to school.', ['take', 'do', 'make'], 'take', 'take the bus = a lua autobuzul.'),
    M(MC, 'How ___ does this jacket cost?', ['much', 'many', 'long'], 'much'),
    M(MC, 'Can you ___ me the way to the station?', ['tell', 'say', 'speak'], 'tell', 'tell someone the way; say nu primește persoana direct.'),
    T(OC, 'Completează cu UN cuvânt: I\'ve lived in this town ___ 2019.', 'since', 'since + punct în timp.'),
    T(OC, 'Completează cu UN cuvânt: My brother is taller ___ me.', 'than'),
    T(OC, 'Completează cu UN cuvânt: ___ you ever been to London?', 'Have'),
    T(OC, 'Completează cu UN cuvânt: She was born ___ the 12th of May.', 'on', 'on + dată.'),
    T(OC, 'Completează cu UN cuvânt: There are a lot ___ people in the park today.', 'of'),
    T(OC, 'Completează cu UN cuvânt: We didn\'t go out ___ it was raining.', ['because', 'as', 'since']),
  ],
  writing: { title: 'An email to a friend', words: [25, 45],
    en: 'You want to go shopping with your English friend, Alex, next weekend. Write an email to Alex.',
    ro: 'Vrei să mergi la cumpărături cu prietenul tău englez, Alex, weekendul viitor. Scrie-i un e-mail lui Alex.',
    points: ['say where you want to go', 'say when you want to go', 'say what you want to buy'],
    model: `Hi Alex,
Would you like to go shopping with me next weekend? There's a new shopping {centre|center} near the station. We could go on Saturday morning at ten. I want to buy some new {trainers|sneakers} and a present for my {mum|mom}.
See you,
Pablo` },
};
