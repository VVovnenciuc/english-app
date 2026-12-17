// Capitole tematice (ca în manualele de engleză: temă + obiective + vocabular + gramatică + fraze utile).
// topics: numele temelor din fișierele de vocabular (zi cu zi și IT) ale aceluiași nivel.
const P = (text) => text.trim().split('\n').map((l) => { const [en, ro] = l.split(/\|(?![^{}]*\})/); return { en: en.trim(), ro: (ro || '').trim() }; });

export default [
// ------------------------------------------------------------------ A1
{ id: 'k-a1-1', level: 'A1', title: 'Hello! — Prezentarea', icon: '👋',
  goals: ['să saluți și să te prezinți', 'să spui de unde ești', 'să silabisești numele'],
  topics: ['Salutări și politețe', 'Țări și naționalități'], lessons: ['a1-01', 'a1-02'],
  phrases: P(`
Hello, my name is Elena.|Bună, numele meu este Elena.
I'm from Romania. I live in Bucharest.|Sunt din România. Locuiesc în București.
Where are you from?|De unde ești?
Nice to meet you.|Încântat de cunoștință.
How do you spell that?|Cum se scrie asta?
Sorry, can you say that again?|Scuze, poți repeta?
Can you speak more slowly, please?|Puteți vorbi mai rar, vă rog?
I speak a little English.|Vorbesc puțină engleză.
What does this word mean?|Ce înseamnă cuvântul ăsta?`) },
{ id: 'k-a1-2', level: 'A1', title: 'Familia și numerele', icon: '👨‍👩‍👧',
  goals: ['să vorbești despre familie', 'să spui vârsta și data', 'să folosești posesivele'],
  topics: ['Familie și persoane', 'Numere'], lessons: ['a1-03', 'a1-06'],
  phrases: P(`
This is my brother. His name is Sam.|Acesta e fratele meu. Îl cheamă Sam.
I'm married and I have two children.|Sunt căsătorit și am doi copii.
How old are you? — I'm thirty-two.|Câți ani ai? — Am treizeci și doi.
Have you got any brothers or sisters?|Ai frați sau surori?
My parents live in a small town.|Părinții mei locuiesc într-un oraș mic.
What's your phone number?|Care e numărul tău de telefon?
My birthday is on the 12th of April.|Ziua mea e pe 12 aprilie.`) },
{ id: 'k-a1-3', level: 'A1', title: 'Lucruri din jur', icon: '🎒',
  goals: ['să numești obiecte și culori', 'să folosești a/an/the', 'să folosești pluralul și this/these'],
  topics: ['Obiecte uzuale', 'Culori', 'Adjective de bază'], lessons: ['a1-04', 'a1-05'],
  phrases: P(`
What's this in English?|Cum se spune asta în engleză?
It's an umbrella.|E o umbrelă.
Are these your keys?|Acestea sunt cheile tale?
What colour is your car?|Ce culoare are mașina ta?
My bag is black and quite big.|Geanta mea e neagră și destul de mare.
I can't find my glasses.|Nu-mi găsesc ochelarii.`) },
{ id: 'k-a1-4', level: 'A1', title: 'O zi obișnuită', icon: '⏰',
  goals: ['să descrii rutina zilnică', 'să spui cât de des faci ceva', 'să spui ora'],
  topics: ['Rutina zilnică', 'Timpul'], lessons: ['a1-07', 'a1-08', 'a1-09'],
  phrases: P(`
I usually get up at seven o'clock.|De obicei mă trezesc la ora șapte.
I have breakfast at half past seven.|Iau micul dejun la șapte și jumătate.
She starts work at nine.|Ea începe lucrul la nouă.
What time is it? — It's a quarter to ten.|Cât e ceasul? — E zece fără un sfert.
I never watch TV in the morning.|Nu mă uit niciodată la televizor dimineața.
What do you do at the weekend?|Ce faci în weekend?
Does he work on Saturdays?|Lucrează sâmbăta?`) },
{ id: 'k-a1-5', level: 'A1', title: 'Acasă', icon: '🏠',
  goals: ['să descrii locuința', 'să spui ce există (there is/are)', 'să spui unde sunt lucrurile'],
  topics: ['Casa și locuința'], lessons: ['a1-10', 'a1-17'],
  phrases: P(`
I live in a {flat|apartment} near the {centre|center}.|Locuiesc într-un apartament lângă centru.
There are two bedrooms and a small kitchen.|Sunt două dormitoare și o bucătărie mică.
Is there a garden?|Există grădină?
The sofa is next to the window.|Canapeaua e lângă fereastră.
My keys are on the table.|Cheile mele sunt pe masă.
How much is the rent?|Cât e chiria?`) },
{ id: 'k-a1-6', level: 'A1', title: 'Mâncare și cumpărături', icon: '🛒',
  goals: ['să comanzi la cafenea', 'să întrebi de preț', 'să spui ce ai și ce nu ai'],
  topics: ['Mâncare și băuturi', 'Magazin și bani'], lessons: ['a1-11', 'a1-12'],
  phrases: P(`
Can I have a coffee, please?|Pot să primesc o cafea, vă rog?
How much is it?|Cât costă?
Can I pay by card?|Pot plăti cu cardul?
Have you got any milk?|Aveți lapte?
I'd like a cheese sandwich, please.|Aș vrea un sandviș cu cașcaval, vă rog.
Here you are.|Poftiți.
Anything else? — No, thanks. That's all.|Altceva? — Nu, mersi. Asta e tot.
Can I have the {bill|check}, please?|Nota, vă rog.`) },
{ id: 'k-a1-7', level: 'A1', title: 'În oraș', icon: '🏙️',
  goals: ['să ceri și să dai indicații', 'să cumperi un bilet', 'să spui ce poți face'],
  topics: ['Orașul', 'Transport'], lessons: ['a1-13', 'a1-14'],
  phrases: P(`
Excuse me, how do I get to the station?|Scuzați-mă, cum ajung la gară?
Go straight on and turn left.|Mergeți drept înainte și faceți la stânga.
It's on the right, opposite the bank.|E pe dreapta, vizavi de bancă.
Is it far from here?|E departe de aici?
A return ticket to Oxford, please.|Un bilet dus-întors la Oxford, vă rog.
Which bus goes to the airport?|Ce autobuz merge la aeroport?
Can you show me on the map?|Îmi puteți arăta pe hartă?`) },
{ id: 'k-a1-8', level: 'A1', title: 'Timp liber', icon: '⚽',
  goals: ['să vorbești despre hobby-uri', 'să spui ce faci acum', 'să descrii vremea și hainele'],
  topics: ['Hobby-uri și sport', 'Vremea și anotimpuri', 'Haine'], lessons: ['a1-15', 'a1-16'],
  phrases: P(`
What do you do in your free time?|Ce faci în timpul liber?
I love swimming and reading.|Îmi place mult să înot și să citesc.
I'm watching a film right now.|Acum mă uit la un film.
What's the weather like today?|Cum e vremea azi?
It's sunny but a bit cold.|E însorit, dar puțin frig.
Can I try this on?|Pot să probez asta?
Do you have it in a smaller size?|Îl aveți într-o mărime mai mică?`) },
{ id: 'k-a1-9', level: 'A1', title: 'La muncă', icon: '💼',
  goals: ['să spui ce meserie ai', 'să vorbești despre calculator și e-mail', 'să spui unde ai fost'],
  topics: ['Meserii și muncă', 'IT: calculatorul', 'IT: internet și e-mail', 'IT: la birou'], lessons: ['a1-18'],
  phrases: P(`
What do you do? — I'm a software developer.|Cu ce te ocupi? — Sunt programator.
I work for a big company in Dublin.|Lucrez pentru o firmă mare din Dublin.
My computer doesn't work.|Calculatorul meu nu merge.
What's the Wi-Fi password?|Care e parola de la Wi-Fi?
I'll send you an email.|Îți trimit un e-mail.
I was in a meeting all morning.|Am fost într-o ședință toată dimineața.
Can you call the help desk, please?|Poți suna la asistență, te rog?`) },
{ id: 'k-a1-10', level: 'A1', title: 'Trecut și planuri', icon: '✈️',
  goals: ['să povestești ce ai făcut', 'să vorbești despre vacanță și sănătate', 'să spui ce planuri ai'],
  topics: ['Călătorii și vacanță', 'Corpul și sănătatea', 'Verbe de bază'], lessons: ['a1-19', 'a1-20'],
  phrases: P(`
Where did you go on {holiday|vacation}?|Unde ai fost în vacanță?
We went to Scotland last summer.|Am fost în Scoția vara trecută.
It was great! The weather was fantastic.|A fost grozav! Vremea a fost fantastică.
I'm going to visit my cousins in August.|O să-mi vizitez verii în august.
I don't feel well. I've got a headache.|Nu mă simt bine. Mă doare capul.
I'd like to make an appointment with the doctor.|Aș vrea să fac o programare la doctor.`) },
];
