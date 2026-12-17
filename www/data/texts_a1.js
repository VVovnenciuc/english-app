// Texte de citit / ascultat — A1 (în stilul Cambridge A2 Key: Reading / Listening, nivel începător)
// q: ['tf', întrebare EN, traducere RO, true/false] sau ['mc', întrebare EN, traducere RO, [răspuns corect, variante greșite…]]
// dict: propoziții pentru dictare (identice cu cele din text)
export default [
{ id: 't-a1-1', ch: 'k-a1-1', level: 'A1', kind: 'E-mail', title: 'Hi, I\'m Carlos',
  en: `Hi Anna,
My name is Carlos and I'm from Mexico. I'm twenty-eight years old. Now I live in Manchester, in a small {flat|apartment} near the university. I'm a cook in an Italian restaurant. I speak Spanish and a little French. Now I'm learning English. It's difficult, but I love it!
Where are you from? What do you do?
Best wishes,
Carlos`,
  ro: `Bună, Anna,
Numele meu e Carlos și sunt din Mexic. Am douăzeci și opt de ani. Acum locuiesc în Manchester, într-un apartament mic lângă universitate. Sunt bucătar la un restaurant italian. Vorbesc spaniolă și puțină franceză. Acum învăț engleza. E grea, dar îmi place mult!
De unde ești? Cu ce te ocupi?
Cele bune,
Carlos`,
  q: [
    ['tf', 'Carlos is from Spain.', 'Carlos e din Spania.', false],
    ['tf', 'Carlos lives in Manchester.', 'Carlos locuiește în Manchester.', true],
    ['mc', 'What is Carlos\'s job?', 'Ce meserie are Carlos?', ['cook', 'teacher', 'waiter']],
    ['mc', 'How old is Carlos?', 'Câți ani are Carlos?', ['28', '18', '38']],
    ['tf', 'Carlos thinks English is easy.', 'Carlos crede că engleza e ușoară.', false],
  ],
  dict: ['My name is Carlos and I\'m from Mexico.', 'Now I\'m learning English.', 'Where are you from?'] },

{ id: 't-a1-2', ch: 'k-a1-2', level: 'A1', kind: 'Text', title: 'My family',
  en: `This is my family. My father's name is David. He's sixty-five and he lives in Cape Town. My mother is a teacher. Her name is Grace. I've got one sister, Naledi. She's thirty and she's married. Her husband is from Kenya. They've got a son. His name is Leo and he's five. On Sundays we often have lunch together at my parents' house.`,
  ro: `Aceasta e familia mea. Tatăl meu se numește David. Are șaizeci și cinci de ani și locuiește în Cape Town. Mama mea e profesoară. Numele ei e Grace. Am o soră, Naledi. Are treizeci de ani și e căsătorită. Soțul ei e din Kenya. Au un fiu. Îl cheamă Leo și are cinci ani. Duminica luăm des prânzul împreună la casa părinților mei.`,
  q: [
    ['mc', 'How old is the father?', 'Câți ani are tatăl?', ['65', '56', '30']],
    ['tf', 'The mother is a doctor.', 'Mama e doctoriță.', false],
    ['tf', 'Naledi is married.', 'Naledi e căsătorită.', true],
    ['mc', 'Where is Naledi\'s husband from?', 'De unde e soțul lui Naledi?', ['Kenya', 'South Africa', 'Mexico']],
    ['mc', 'When does the family have lunch together?', 'Când iau familia prânzul împreună?', ['on Sundays', 'on Saturdays', 'every day']],
  ],
  dict: ['My mother is a teacher.', 'I\'ve got one sister.', 'They\'ve got a son.'] },

{ id: 't-a1-3', ch: 'k-a1-3', level: 'A1', kind: 'Anunț', title: 'Lost and found',
  en: `LOST! A small black bag in the park on Monday afternoon. In the bag there are some keys, a blue umbrella, a red purse and my glasses. The bag is very old, but it's important to me. Please call Yuki on 07700 900 123. Thank you!`,
  ro: `PIERDUT! O geantă mică neagră în parc, luni după-amiază. În geantă sunt niște chei, o umbrelă albastră, un portofel roșu și ochelarii mei. Geanta e foarte veche, dar e importantă pentru mine. Vă rog sunați-o pe Yuki la 07700 900 123. Mulțumesc!`,
  q: [
    ['mc', 'What colour is the bag?', 'Ce culoare are geanta?', ['black', 'red', 'blue']],
    ['tf', 'The bag is new.', 'Geanta e nouă.', false],
    ['tf', 'There are glasses in the bag.', 'În geantă sunt ochelari.', true],
    ['mc', 'When did Yuki lose the bag?', 'Când a pierdut Yuki geanta?', ['on Monday', 'on Sunday', 'on Friday']],
  ],
  dict: ['In the bag there are some keys.', 'The bag is very old.', 'Please call Yuki.'] },

{ id: 't-a1-4', ch: 'k-a1-4', level: 'A1', kind: 'Text', title: 'A day in my life',
  en: `I'm Priya and I'm a nurse in a hospital in Leicester. I usually get up at half past five. I have a shower and a quick breakfast — tea and toast. I start work at seven. I often work at night too. I finish at three in the afternoon and then I go home by bus. In the evening I cook dinner, I read or I watch TV. I never go to bed late. On Saturdays I play tennis with my friend Emma.`,
  ro: `Sunt Priya și sunt asistentă la un spital din Leicester. De obicei mă trezesc la cinci și jumătate. Fac duș și iau un mic dejun rapid — ceai și pâine prăjită. Încep lucrul la șapte. Lucrez des și noaptea. Termin la trei după-amiaza și apoi merg acasă cu autobuzul. Seara gătesc cina, citesc sau mă uit la televizor. Nu mă culc niciodată târziu. Sâmbăta joc tenis cu prietena mea Emma.`,
  q: [
    ['mc', 'What time does Priya get up?', 'La ce oră se trezește Priya?', ['5:30', '6:30', '7:00']],
    ['tf', 'Priya has coffee for breakfast.', 'Priya bea cafea la micul dejun.', false],
    ['mc', 'How does she go home?', 'Cum merge acasă?', ['by bus', 'by car', 'on foot']],
    ['tf', 'She sometimes goes to bed late.', 'Uneori se culcă târziu.', false],
    ['mc', 'What does she do on Saturdays?', 'Ce face sâmbăta?', ['plays tennis', 'works', 'cooks']],
  ],
  dict: ['I usually get up at half past five.', 'I start work at seven.', 'I never go to bed late.'] },

{ id: 't-a1-5', ch: 'k-a1-5', level: 'A1', kind: 'Anunț', title: '{Flat|Apartment} for rent',
  en: `{FLAT|APARTMENT} FOR RENT — Bristol city {centre|center}
A nice {flat|apartment} on the second floor. There are two bedrooms, a living room, a small kitchen and a bathroom with a shower. There isn't a garden, but there's a big balcony. The {flat|apartment} is next to a park and opposite a supermarket. The bus stop is in front of the building. Rent: £900 a month. No pets, please. Call Mr Jones on 0117 496 0000.`,
  ro: `APARTAMENT DE ÎNCHIRIAT — centrul orașului Bristol
Un apartament frumos la etajul al doilea. Are două dormitoare, o sufragerie, o bucătărie mică și o baie cu duș. Nu are grădină, dar are un balcon mare. Apartamentul e lângă un parc și vizavi de un supermarket. Stația de autobuz e în fața clădirii. Chirie: 900 de lire pe lună. Fără animale de companie, vă rog. Sunați-l pe domnul Jones la 0117 496 0000.`,
  q: [
    ['mc', 'How many bedrooms are there?', 'Câte dormitoare sunt?', ['two', 'one', 'three']],
    ['tf', 'There is a garden.', 'Există grădină.', false],
    ['tf', 'The supermarket is opposite the {flat|apartment}.', 'Supermarketul e vizavi de apartament.', true],
    ['mc', 'How much is the rent?', 'Cât e chiria?', ['£900 a month', '£900 a week', '£90 a month']],
    ['tf', 'You can have a dog.', 'Poți avea un câine.', false],
  ],
  dict: ['There are two bedrooms.', 'There isn\'t a garden.', 'The bus stop is in front of the building.'] },

{ id: 't-a1-6', ch: 'k-a1-6', level: 'A1', kind: 'Dialog', title: 'At the café',
  en: `Waiter: Good morning. What would you like?
Ali: Hi. Can I have a black coffee, please?
Waiter: Small or large?
Ali: Large, please. And have you got any sandwiches?
Waiter: Yes, we've got cheese, chicken and egg.
Ali: A chicken sandwich, please. How much is it?
Waiter: That's seven pounds fifty.
Ali: Can I pay by card?
Waiter: Of course. Here you are.`,
  ro: `Chelner: Bună dimineața. Ce doriți?
Ali: Bună. Pot să primesc o cafea neagră, vă rog?
Chelner: Mică sau mare?
Ali: Mare, vă rog. Și aveți sandvișuri?
Chelner: Da, avem cu cașcaval, cu pui și cu ou.
Ali: Un sandviș cu pui, vă rog. Cât costă?
Chelner: Face șapte lire cincizeci.
Ali: Pot plăti cu cardul?
Chelner: Desigur. Poftiți.`,
  q: [
    ['mc', 'What does Ali drink?', 'Ce bea Ali?', ['black coffee', 'tea', 'white coffee']],
    ['mc', 'Which sandwich does he want?', 'Ce sandviș vrea?', ['chicken', 'cheese', 'egg']],
    ['mc', 'How much does he pay?', 'Cât plătește?', ['£7.50', '£5.70', '£17.50']],
    ['tf', 'Ali pays in cash.', 'Ali plătește cash.', false],
  ],
  dict: ['Can I have a black coffee, please?', 'How much is it?', 'Can I pay by card?'] },

{ id: 't-a1-7', ch: 'k-a1-7', level: 'A1', kind: 'Mesaj', title: 'How to get to my house',
  en: `Hi Marta! Here's how to get to my house from the station. Turn left and go straight on for about five minutes. Then turn right at the bank. My house is on the left, between a café and a small shop. It's number 14 and it has a green door. You can also take the number 5 bus, but it's not far, so you can walk. Call me if you can't find it! Tom`,
  ro: `Salut, Marta! Uite cum ajungi la mine de la gară. Fă la stânga și mergi drept înainte cam cinci minute. Apoi fă la dreapta la bancă. Casa mea e pe stânga, între o cafenea și un magazin mic. E numărul 14 și are ușa verde. Poți lua și autobuzul 5, dar nu e departe, așa că poți merge pe jos. Sună-mă dacă nu o găsești! Tom`,
  q: [
    ['mc', 'Where does Marta turn right?', 'Unde face Marta la dreapta?', ['at the bank', 'at the café', 'at the station']],
    ['tf', 'Tom\'s house is between a café and a shop.', 'Casa lui Tom e între o cafenea și un magazin.', true],
    ['mc', 'What colour is the door?', 'Ce culoare are ușa?', ['green', 'red', 'blue']],
    ['tf', 'The house is very far from the station.', 'Casa e foarte departe de gară.', false],
  ],
  dict: ['Turn left and go straight on.', 'My house is on the left.', 'It\'s not far, so you can walk.'] },

{ id: 't-a1-8', ch: 'k-a1-8', level: 'A1', kind: 'Carte poștală', title: 'Greetings from Edinburgh',
  en: `Dear Mum and Dad,
I'm writing this card in a café in Edinburgh. It's raining and it's quite cold, but the city is beautiful! Right now Sarah is buying a scarf in the shop next door — it's very windy here. Every day we walk a lot and we visit museums. Tonight we're going to a concert. I love Scottish music!
Love,
Mia`,
  ro: `Dragi mama și tata,
Vă scriu această carte poștală dintr-o cafenea din Edinburgh. Plouă și e destul de frig, dar orașul e frumos! Chiar acum Sarah își cumpără un fular din magazinul de alături — bate vântul tare aici. În fiecare zi mergem mult pe jos și vizităm muzee. Diseară mergem la un concert. Ador muzica scoțiană!
Cu drag,
Mia`,
  q: [
    ['tf', 'The weather is hot and sunny.', 'Vremea e caldă și însorită.', false],
    ['mc', 'What is Sarah doing now?', 'Ce face Sarah acum?', ['buying a scarf', 'writing a card', 'visiting a museum']],
    ['mc', 'Where are they going tonight?', 'Unde merg diseară?', ['to a concert', 'to the cinema', 'to a museum']],
    ['tf', 'Mia likes Scottish music.', 'Miei îi place muzica scoțiană.', true],
  ],
  dict: ['It\'s raining and it\'s quite cold.', 'Every day we walk a lot.', 'Tonight we\'re going to a concert.'] },

{ id: 't-a1-9', ch: 'k-a1-9', level: 'A1', kind: 'E-mail', title: 'My first day',
  en: `Hi Jack,
Yesterday was my first day at the new job. I was very nervous! The office is in a modern building and my desk is next to the window. My colleagues are from different countries: Lin is from China, Omar is from Egypt and Kate is from Australia. They were very friendly. In the morning there was a problem with my laptop — the password didn't work. But the help desk was fast. In the afternoon I was in a meeting for two hours.
Talk soon,
Ines`,
  ro: `Salut, Jack,
Ieri a fost prima mea zi la noua slujbă. Am fost foarte emoționată! Biroul e într-o clădire modernă și masa mea e lângă fereastră. Colegii mei sunt din țări diferite: Lin e din China, Omar e din Egipt și Kate e din Australia. Au fost foarte prietenoși. Dimineață a fost o problemă cu laptopul meu — parola nu mergea. Dar asistența a fost rapidă. După-amiază am fost într-o ședință două ore.
Vorbim curând,
Ines`,
  q: [
    ['tf', 'Ines was nervous on her first day.', 'Ines a fost emoționată în prima zi.', true],
    ['tf', 'Her desk is next to the door.', 'Masa ei e lângă ușă.', false],
    ['mc', 'Where is Kate from?', 'De unde e Kate?', ['Australia', 'Egypt', 'China']],
    ['mc', 'What was the problem?', 'Care a fost problema?', ['the password', 'the printer', 'the desk']],
    ['mc', 'How long was the meeting?', 'Cât a durat ședința?', ['two hours', 'one hour', 'all day']],
  ],
  dict: ['Yesterday was my first day at the new job.', 'They were very friendly.', 'The password didn\'t work.'] },

{ id: 't-a1-10', ch: 'k-a1-10', level: 'A1', kind: 'Blog', title: 'Our trip to New York',
  en: `Last month my husband and I went to New York for a week. We stayed in a small hotel in Brooklyn. Every day we walked a lot and we took the subway. We visited the Statue of Liberty and we saw a musical on Broadway. The food was great, but it was very expensive! On the last day I had a terrible headache, so we didn't go to the museum. Next year we're going to visit Canada.`,
  ro: `Luna trecută eu și soțul meu am fost la New York pentru o săptămână. Am stat la un hotel mic în Brooklyn. În fiecare zi am mers mult pe jos și am luat metroul. Am vizitat Statuia Libertății și am văzut un musical pe Broadway. Mâncarea a fost grozavă, dar foarte scumpă! În ultima zi am avut o durere de cap îngrozitoare, așa că nu am mers la muzeu. Anul viitor o să vizităm Canada.`,
  q: [
    ['mc', 'How long were they in New York?', 'Cât timp au stat la New York?', ['a week', 'a month', 'a weekend']],
    ['tf', 'They stayed in a big hotel.', 'Au stat la un hotel mare.', false],
    ['tf', 'The food was cheap.', 'Mâncarea a fost ieftină.', false],
    ['mc', 'Why didn\'t they go to the museum?', 'De ce n-au mers la muzeu?', ['she had a headache', 'it was closed', 'it was expensive']],
    ['mc', 'Where are they going to go next year?', 'Unde vor merge anul viitor?', ['Canada', 'New York', 'Mexico']],
  ],
  dict: ['We stayed in a small hotel.', 'We saw a musical on Broadway.', 'Next year we\'re going to visit Canada.'] },
];
