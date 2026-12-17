// Texte de citit / ascultat — A2 (în stilul Cambridge A2 Key: Reading / Listening)
// q: ['tf', întrebare EN, traducere RO, true/false] sau ['mc', întrebare EN, traducere RO, [răspuns corect, variante greșite…]]
// dict: propoziții pentru dictare (identice cu cele din text)
export default [
{ id: 't-a2-1', ch: 'k-a2-1', level: 'A2', kind: 'E-mail', title: 'My new flatmate',
  en: `Hi Jess,
Guess what? I've got a new flatmate! Her name is Keiko and she's from Osaka. She's twenty-four and she's studying fashion at the university here. She's quite short, with long straight black hair and glasses. She's a bit shy at first, but when you get to know her, she's really funny. She's also much tidier than my last flatmate — the kitchen is always clean now!
Keiko is very hard-working. She gets up earlier than me and she studies until late. At the weekend we cook together. Her Japanese curry is the best food I've ever eaten!
Come and meet her next week.
Love,
Rachel`,
  ro: `Bună, Jess,
Ghici ce? Am o nouă colegă de apartament! O cheamă Keiko și e din Osaka. Are douăzeci și patru de ani și studiază designul vestimentar la universitatea de aici. E destul de scundă, cu părul lung, drept și negru, și poartă ochelari. La început e puțin timidă, dar când o cunoști mai bine, e foarte amuzantă. E și mult mai ordonată decât fosta mea colegă — bucătăria e mereu curată acum!
Keiko e foarte harnică. Se scoală mai devreme decât mine și învață până târziu. În weekend gătim împreună. Curry-ul ei japonez e cea mai bună mâncare pe care am mâncat-o vreodată!
Vino s-o cunoști săptămâna viitoare.
Cu drag,
Rachel`,
  q: [
    ['mc', 'What does Keiko study?', 'Ce studiază Keiko?', ['fashion', 'Japanese', 'cooking']],
    ['tf', 'Keiko has short curly hair.', 'Keiko are părul scurt și creț.', false],
    ['tf', 'Keiko is shy when you first meet her.', 'Keiko e timidă când o cunoști prima dată.', true],
    ['mc', 'Who gets up earlier?', 'Cine se scoală mai devreme?', ['Keiko', 'Rachel', 'Jess']],
    ['tf', 'Rachel\'s last flatmate was tidier than Keiko.', 'Fosta colegă a lui Rachel era mai ordonată decât Keiko.', false],
  ],
  dict: ['She\'s a bit shy at first, but when you get to know her, she\'s really funny.', 'Keiko is very hard-working.', 'At the weekend we cook together.'] },

{ id: 't-a2-2', ch: 'k-a2-2', level: 'A2', kind: 'Poveste', title: 'The wrong train',
  en: `Last year Diego was travelling from London to Cambridge for a job interview. He was very nervous, so he arrived at the station early. While he was waiting on the platform, he started reading his notes. Suddenly a train arrived and he got on quickly.
After twenty minutes, he looked out of the window and saw the sea. That was strange — Cambridge isn't near the sea! He was on the train to Brighton. He got off at the next station and called the company. He explained what happened and the manager laughed. "Don't worry," she said. "Come tomorrow."
The next day Diego checked the train three times. He got the job, and now he always tells this story to new employees.`,
  ro: `Anul trecut Diego călătorea de la Londra la Cambridge pentru un interviu de angajare. Avea multe emoții, așa că a ajuns devreme la gară. În timp ce aștepta pe peron, a început să-și citească notițele. Deodată a sosit un tren și s-a urcat repede.
După douăzeci de minute, s-a uitat pe geam și a văzut marea. Ciudat — Cambridge nu e lângă mare! Era în trenul spre Brighton. A coborât la următoarea stație și a sunat la firmă. A explicat ce s-a întâmplat, iar managerul a râs. „Nu-ți face griji”, a spus ea. „Vino mâine.”
A doua zi Diego a verificat trenul de trei ori. A primit slujba, iar acum le spune mereu povestea asta angajaților noi.`,
  q: [
    ['mc', 'Why was Diego going to Cambridge?', 'De ce mergea Diego la Cambridge?', ['for a job interview', 'to visit a friend', 'to see the sea']],
    ['tf', 'Diego was late for the train.', 'Diego a întârziat la tren.', false],
    ['mc', 'What was he doing while he was waiting?', 'Ce făcea în timp ce aștepta?', ['reading his notes', 'phoning the company', 'eating']],
    ['tf', 'The manager was angry.', 'Managerul a fost furios.', false],
    ['tf', 'Diego got the job.', 'Diego a primit slujba.', true],
  ],
  dict: ['He was very nervous, so he arrived at the station early.', 'Suddenly a train arrived and he got on quickly.', 'He got off at the next station and called the company.'] },

{ id: 't-a2-3', ch: 'k-a2-3', level: 'A2', kind: 'Interviu', title: 'Have you ever…?',
  en: `Reporter: Fatima, you're a travel blogger. How many countries have you visited?
Fatima: I've been to forty-two countries so far.
Reporter: Wow! What was your favourite trip?
Fatima: That's difficult. I think it was Iceland. I went there in 2021 and I saw the Northern Lights. It was amazing.
Reporter: Have you ever had any problems when you were travelling?
Fatima: Yes, lots! In Peru my luggage didn't arrive, so I wore the same clothes for five days. And once I missed a flight in Bangkok because I was sleeping at the gate!
Reporter: Is there anywhere you haven't been yet?
Fatima: Yes — I've never been to Australia. I'm going there in March.`,
  ro: `Reporter: Fatima, ești bloggeriță de călătorii. Câte țări ai vizitat?
Fatima: Am fost în patruzeci și două de țări până acum.
Reporter: Uau! Care a fost călătoria ta preferată?
Fatima: E greu de spus. Cred că Islanda. Am fost acolo în 2021 și am văzut aurora boreală. A fost uimitor.
Reporter: Ai avut vreodată probleme când călătoreai?
Fatima: Da, multe! În Peru nu mi-au ajuns bagajele, așa că am purtat aceleași haine cinci zile. Și odată am pierdut un zbor în Bangkok pentru că dormeam la poarta de îmbarcare!
Reporter: Există vreun loc unde n-ai fost încă?
Fatima: Da — n-am fost niciodată în Australia. Merg acolo în martie.`,
  q: [
    ['mc', 'How many countries has Fatima visited?', 'Câte țări a vizitat Fatima?', ['42', '24', '21']],
    ['mc', 'When did she go to Iceland?', 'Când a fost în Islanda?', ['in 2021', 'in March', 'last month']],
    ['tf', 'Her luggage didn\'t arrive in Peru.', 'Bagajele nu i-au ajuns în Peru.', true],
    ['tf', 'She missed a flight because the taxi was late.', 'A pierdut un zbor pentru că taxiul a întârziat.', false],
    ['tf', 'She has already been to Australia.', 'A fost deja în Australia.', false],
  ],
  dict: ['I\'ve been to forty-two countries so far.', 'Have you ever had any problems when you were travelling?', 'I\'ve never been to Australia.'] },

{ id: 't-a2-4', ch: 'k-a2-4', level: 'A2', kind: 'Mesaje', title: 'Housework chat',
  en: `Mum: Hi Leo. Have you done the washing-up yet?
Leo: Yes, I've already done it. And I've made my bed!
Mum: Great. Have you taken out the {rubbish|garbage}?
Leo: Not yet. I'll do it after lunch.
Mum: OK. Can you also vacuum the living room? Grandma is coming at five.
Leo: Sure. Has Mia done anything?
Mia: Hey! I've just cleaned the bathroom AND I've done the ironing.
Mum: Thank you both. I'm going to make a big dinner tonight. Leo, can you do the shopping? We need onions, rice and some chicken.
Leo: No problem. I'll go now.`,
  ro: `Mama: Bună, Leo. Ai spălat vasele?
Leo: Da, le-am spălat deja. Și mi-am făcut patul!
Mama: Grozav. Ai dus gunoiul?
Leo: Încă nu. O să-l duc după prânz.
Mama: Bine. Poți să dai și cu aspiratorul în sufragerie? Vine bunica la cinci.
Leo: Sigur. Mia a făcut ceva?
Mia: Hei! Tocmai am făcut curat în baie ȘI am călcat rufele.
Mama: Mulțumesc amândurora. Diseară o să fac o cină mare. Leo, poți să faci cumpărăturile? Avem nevoie de ceapă, orez și niște pui.
Leo: Nicio problemă. Merg acum.`,
  q: [
    ['tf', 'Leo has done the washing-up.', 'Leo a spălat vasele.', true],
    ['tf', 'Leo has taken out the {rubbish|garbage}.', 'Leo a dus gunoiul.', false],
    ['mc', 'Who is coming at five?', 'Cine vine la cinci?', ['Grandma', 'Mia', 'a friend']],
    ['mc', 'What has Mia just done?', 'Ce a făcut Mia tocmai?', ['cleaned the bathroom', 'cooked dinner', 'vacuumed']],
    ['mc', 'What does Mum need from the shop?', 'Ce îi trebuie mamei de la magazin?', ['onions, rice and chicken', 'milk and bread', 'potatoes and fish']],
  ],
  dict: ['Have you done the washing-up yet?', 'Not yet. I\'ll do it after lunch.', 'I\'m going to make a big dinner tonight.'] },

{ id: 't-a2-5', ch: 'k-a2-5', level: 'A2', kind: 'Invitație', title: 'Summer party',
  en: `You're invited to Olivia's 30th birthday party!
When: Saturday 14 July, from 7 p.m.
Where: The Garden Café, 22 River Road
There will be food, music and a lot of fun. The band Blue Monday is going to play from nine until midnight. If the weather is good, we'll be in the garden. If it rains, we'll move inside, so don't worry!
Please don't bring presents — just bring yourself and a smile. If you want to bring something, a dessert is perfect.
Please reply by 1 July so we know how much food to order. Call or text Olivia on 07700 900123.
Dress code: summer colours!`,
  ro: `Ești invitat la petrecerea de 30 de ani a Oliviei!
Când: sâmbătă, 14 iulie, de la ora 19
Unde: The Garden Café, River Road 22
Vor fi mâncare, muzică și multă distracție. Trupa Blue Monday va cânta de la nouă până la miezul nopții. Dacă vremea e bună, vom sta în grădină. Dacă plouă, ne mutăm înăuntru, deci nu vă faceți griji!
Vă rog să nu aduceți cadouri — veniți doar voi și cu zâmbetul pe buze. Dacă vreți să aduceți ceva, un desert e perfect.
Vă rog să răspundeți până pe 1 iulie, ca să știm câtă mâncare să comandăm. Sunați-o sau trimiteți-i un mesaj Oliviei la 07700 900123.
Ținută: culori de vară!`,
  q: [
    ['mc', 'How old will Olivia be?', 'Câți ani va împlini Olivia?', ['30', '14', '22']],
    ['mc', 'What time does the band start?', 'La ce oră începe trupa?', ['at nine', 'at seven', 'at midnight']],
    ['tf', 'If it rains, the party will be cancelled.', 'Dacă plouă, petrecerea se anulează.', false],
    ['tf', 'Olivia wants a lot of presents.', 'Olivia vrea multe cadouri.', false],
    ['mc', 'What can guests bring?', 'Ce pot aduce invitații?', ['a dessert', 'drinks', 'music']],
  ],
  dict: ['There will be food, music and a lot of fun.', 'If it rains, we\'ll move inside, so don\'t worry!', 'Please don\'t bring presents.'] },

{ id: 't-a2-6', ch: 'k-a2-6', level: 'A2', kind: 'Dialog', title: 'At the doctor\'s',
  en: `Doctor: Good morning. What's the matter?
Sam: I've had a terrible cough for a week, and now I've got a sore throat too.
Doctor: Have you got a temperature?
Sam: Yes, a little. It was 38 last night.
Doctor: Let me have a look. Hmm, it's a bad cold, but it isn't serious. You should stay at home for two or three days and drink a lot of water.
Sam: Do I have to take any medicine?
Doctor: You can take these pills for the throat — one every four hours. You don't have to take antibiotics.
Sam: Can I go to the gym?
Doctor: No, you mustn't do any sport this week. You need to rest.`,
  ro: `Doctor: Bună dimineața. Ce problemă aveți?
Sam: Am o tuse groaznică de o săptămână, iar acum mă doare și gâtul.
Doctor: Aveți febră?
Sam: Da, puțină. Aseară am avut 38.
Doctor: Să mă uit. Hmm, e o răceală urâtă, dar nu e gravă. Ar trebui să stați acasă două-trei zile și să beți multă apă.
Sam: Trebuie să iau vreun medicament?
Doctor: Puteți lua pastilele acestea pentru gât — câte una la patru ore. Nu e nevoie să luați antibiotice.
Sam: Pot să merg la sală?
Doctor: Nu, nu aveți voie să faceți sport săptămâna asta. Trebuie să vă odihniți.`,
  q: [
    ['mc', 'How long has Sam had a cough?', 'De cât timp tușește Sam?', ['for a week', 'since yesterday', 'for a month']],
    ['tf', 'The doctor says it is serious.', 'Doctorul spune că e grav.', false],
    ['mc', 'How often should Sam take the pills?', 'Cât de des trebuie să ia Sam pastilele?', ['every four hours', 'twice a day', 'once a week']],
    ['tf', 'Sam has to take antibiotics.', 'Sam trebuie să ia antibiotice.', false],
    ['tf', 'Sam can\'t go to the gym this week.', 'Sam nu poate merge la sală săptămâna asta.', true],
  ],
  dict: ['What\'s the matter?', 'You should stay at home for two or three days.', 'You mustn\'t do any sport this week.'] },

{ id: 't-a2-7', ch: 'k-a2-7', level: 'A2', kind: 'Rețetă', title: 'Easy tomato soup',
  en: `This soup is cheap, healthy and very easy to make. You don't need much time — about thirty minutes.
You will need: two onions, a little garlic, a kilo of fresh tomatoes, a litre of water, some olive oil, salt and pepper.
First, cut the onions and the garlic into small pieces. Then fry them in a big pot with a little oil for five minutes. After that, add the tomatoes and the water. Boil the soup for twenty minutes. Finally, add salt and pepper and mix everything.
You can eat it with fresh bread and cheese. If you don't like garlic, you don't have to use it. My kids enjoy eating this soup in winter. Enjoy your meal!`,
  ro: `Supa asta e ieftină, sănătoasă și foarte ușor de făcut. Nu-ți trebuie mult timp — cam treizeci de minute.
Îți trebuie: două cepe, puțin usturoi, un kilogram de roșii proaspete, un litru de apă, niște ulei de măsline, sare și piper.
Întâi, taie ceapa și usturoiul în bucăți mici. Apoi călește-le într-o oală mare cu puțin ulei timp de cinci minute. După aceea, adaugă roșiile și apa. Fierbe supa douăzeci de minute. La final, adaugă sare și piper și amestecă totul.
O poți mânca cu pâine proaspătă și brânză. Dacă nu-ți place usturoiul, nu e nevoie să-l folosești. Copiilor mei le place să mănânce supa asta iarna. Poftă bună!`,
  q: [
    ['mc', 'How long does it take to make the soup?', 'Cât durează să faci supa?', ['about thirty minutes', 'about an hour', 'five minutes']],
    ['mc', 'What do you do first?', 'Ce faci mai întâi?', ['cut the onions and garlic', 'boil the water', 'add the tomatoes']],
    ['tf', 'You boil the soup for twenty minutes.', 'Fierbi supa douăzeci de minute.', true],
    ['tf', 'You must use garlic.', 'Trebuie neapărat să folosești usturoi.', false],
    ['tf', 'The soup is expensive.', 'Supa e scumpă.', false],
  ],
  dict: ['You don\'t need much time.', 'Boil the soup for twenty minutes.', 'If you don\'t like garlic, you don\'t have to use it.'] },

{ id: 't-a2-8', ch: 'k-a2-8', level: 'A2', kind: 'Articol', title: 'From waiter to web developer',
  en: `When Arjun left school, he didn't know what he wanted to do. He used to work in a restaurant in Leicester, where he was a waiter for six years. "I liked the people I worked with, but the hours were long and the salary wasn't very good," he says.
Then, at the age of twenty-eight, he decided to learn programming. He did an online course in the evenings, after work. "It was hard. I often studied until two in the morning," he remembers.
A year later, he applied for a job at a small software company. The manager who interviewed him was impressed. Now Arjun works full-time as a web developer. "I earn more money and I work from home two days a week. My advice? It's never too late to change your career."`,
  ro: `Când Arjun a terminat școala, nu știa ce vrea să facă. Lucra într-un restaurant din Leicester, unde a fost chelner șase ani. „Îmi plăceau oamenii cu care lucram, dar programul era lung, iar salariul nu era foarte bun”, spune el.
Apoi, la vârsta de douăzeci și opt de ani, a hotărât să învețe programare. A făcut un curs online seara, după muncă. „A fost greu. Adesea învățam până la două noaptea”, își amintește el.
Un an mai târziu, a aplicat pentru un post la o firmă mică de software. Managerul care l-a intervievat a fost impresionat. Acum Arjun lucrează cu normă întreagă ca programator web. „Câștig mai mulți bani și lucrez de acasă două zile pe săptămână. Sfatul meu? Nu e niciodată prea târziu să-ți schimbi cariera.”`,
  q: [
    ['mc', 'How long was Arjun a waiter?', 'Cât timp a fost Arjun chelner?', ['six years', 'one year', 'twenty-eight years']],
    ['tf', 'Arjun didn\'t like the people at the restaurant.', 'Lui Arjun nu-i plăceau oamenii de la restaurant.', false],
    ['mc', 'When did he study?', 'Când învăța?', ['in the evenings, after work', 'in the mornings', 'at weekends only']],
    ['tf', 'Arjun now works part-time.', 'Arjun lucrează acum cu jumătate de normă.', false],
    ['tf', 'He works from home two days a week.', 'Lucrează de acasă două zile pe săptămână.', true],
  ],
  dict: ['He used to work in a restaurant in Leicester.', 'Then, at the age of twenty-eight, he decided to learn programming.', 'It\'s never too late to change your career.'] },

{ id: 't-a2-9', ch: 'k-a2-9', level: 'A2', kind: 'E-mail', title: 'Help! My laptop',
  en: `Hi IT Support,
I have a problem with my laptop. Since yesterday, it has been very slow, and this morning it crashed three times. I restarted it, but nothing changed. Now when I try to open my email, I get an error message.
I also can't connect to the office network. The Wi-Fi works on my phone, so I think the problem is with the laptop. I haven't installed anything new, but there was an update on Monday.
I have an important presentation on Thursday and all my files are on this laptop. I don't have a backup! Could someone look at it as soon as possible?
I've attached a screenshot of the error.
Thanks,
Ingrid Larsen, Marketing`,
  ro: `Bună ziua, IT Support,
Am o problemă cu laptopul. De ieri merge foarte greu, iar azi-dimineață s-a blocat de trei ori. L-am repornit, dar nu s-a schimbat nimic. Acum, când încerc să-mi deschid e-mailul, primesc un mesaj de eroare.
De asemenea, nu mă pot conecta la rețeaua biroului. Wi-Fi-ul merge pe telefon, deci cred că problema e la laptop. N-am instalat nimic nou, dar a fost o actualizare luni.
Am o prezentare importantă joi și toate fișierele mele sunt pe laptopul ăsta. Nu am copie de siguranță! Ar putea cineva să se uite la el cât mai repede?
Am atașat o captură de ecran cu eroarea.
Mulțumesc,
Ingrid Larsen, Marketing`,
  q: [
    ['mc', 'How many times did the laptop crash this morning?', 'De câte ori s-a blocat laptopul azi-dimineață?', ['three times', 'once', 'twice']],
    ['tf', 'The Wi-Fi doesn\'t work on her phone.', 'Wi-Fi-ul nu merge pe telefonul ei.', false],
    ['tf', 'Ingrid installed a new program.', 'Ingrid a instalat un program nou.', false],
    ['mc', 'When is her presentation?', 'Când e prezentarea ei?', ['on Thursday', 'on Monday', 'tomorrow morning']],
    ['tf', 'She has a backup of her files.', 'Are o copie de siguranță a fișierelor.', false],
  ],
  dict: ['I have a problem with my laptop.', 'I restarted it, but nothing changed.', 'I\'ve attached a screenshot of the error.'] },

{ id: 't-a2-10', ch: 'k-a2-10', level: 'A2', kind: 'Ghid', title: 'A day at the national park',
  en: `Welcome to Lake District National Park! The park was opened in 1951 and it is visited by more than fifteen million people every year. It is famous for its lakes, hills and beautiful villages.
Before you start your walk, please read these rules. Dogs are allowed, but they must be on a lead near sheep. Don't feed the wild animals. Please take your {rubbish|garbage} home with you — there are no bins on the hills.
The weather changes quickly here. It might be sunny in the morning and rainy in the afternoon, so you should always bring a warm jacket. If you are lost, call the park office.
Many people love the boat trip on Lake Windermere. Boats leave every hour from the village of Bowness.`,
  ro: `Bine ați venit în Parcul Național Lake District! Parcul a fost deschis în 1951 și e vizitat de peste cincisprezece milioane de oameni în fiecare an. E faimos pentru lacurile, dealurile și satele sale frumoase.
Înainte să porniți la drum, vă rugăm să citiți aceste reguli. Câinii sunt permiși, dar trebuie ținuți în lesă lângă oi. Nu hrăniți animalele sălbatice. Vă rugăm să vă luați gunoiul acasă — nu sunt coșuri pe dealuri.
Vremea se schimbă repede aici. S-ar putea să fie soare dimineața și ploaie după-amiaza, așa că ar trebui să aveți mereu o geacă groasă. Dacă v-ați rătăcit, sunați la biroul parcului.
Multora le place plimbarea cu vaporul pe lacul Windermere. Vapoarele pleacă din oră în oră din satul Bowness.`,
  q: [
    ['mc', 'When was the park opened?', 'Când a fost deschis parcul?', ['in 1951', 'in 1915', 'in 1995']],
    ['tf', 'Dogs are not allowed in the park.', 'Câinii nu au voie în parc.', false],
    ['tf', 'There are bins on the hills.', 'Sunt coșuri de gunoi pe dealuri.', false],
    ['mc', 'Why should you bring a warm jacket?', 'De ce ar trebui să iei o geacă groasă?', ['the weather changes quickly', 'it is always cold', 'the boats are cold']],
    ['mc', 'How often do the boats leave?', 'Cât de des pleacă vapoarele?', ['every hour', 'every day', 'twice a day']],
  ],
  dict: ['The park was opened in 1951.', 'Don\'t feed the wild animals.', 'The weather changes quickly here.'] },
];
