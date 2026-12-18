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
// ------------------------------------------------------------------ A2
{ id: 'k-a2-1', level: 'A2', title: 'People — Oameni și caractere', icon: '🧑‍🤝‍🧑',
  goals: ['să descrii aspectul și caracterul cuiva', 'să vorbești despre sentimente', 'să compari oameni și lucruri'],
  topics: ['Aspectul fizic', 'Personalitatea', 'Sentimente și emoții'], lessons: ['a2-07', 'a2-08'],
  phrases: P(`
What does she look like? — She's tall with curly hair.|Cum arată? — E înaltă, cu părul creț.
What's he like? — He's friendly and really funny.|Ce fel de om e? — E prietenos și foarte amuzant.
You look like your mother.|Semeni cu mama ta.
She's a bit taller than me.|E puțin mai înaltă decât mine.
He's the kindest person I know.|E cel mai bun om pe care îl cunosc.
I was so nervous before the interview.|Aveam atâtea emoții înainte de interviu.
Don't worry, it's not a big deal.|Nu-ți face griji, nu e mare lucru.`) },
{ id: 'k-a2-2', level: 'A2', title: 'Stories — Povești din trecut', icon: '📖',
  goals: ['să povestești ce s-a întâmplat', 'să descrii fundalul unei povești', 'să legi ideile în ordine'],
  topics: ['Evenimente din viață', 'Cuvinte de legătură și timp'], lessons: ['a2-01', 'a2-02'],
  phrases: P(`
I was born in 1990 and grew up in a small town.|M-am născut în 1990 și am crescut într-un oraș mic.
It happened about ten years ago.|S-a întâmplat acum vreo zece ani.
I was walking home when I saw an accident.|Mergeam spre casă când am văzut un accident.
At first I was scared, but then I felt better.|La început m-am speriat, dar apoi m-am simțit mai bine.
What happened next?|Ce s-a întâmplat apoi?
In the end, everything was fine.|Până la urmă, totul a fost bine.
You'll never guess who I met yesterday!|N-o să ghicești pe cine am întâlnit ieri!`) },
{ id: 'k-a2-3', level: 'A2', title: 'Experiences — Experiențe și călătorii', icon: '🧳',
  goals: ['să vorbești despre experiențe de viață', 'să alegi între Present Perfect și Past Simple', 'să te descurci la hotel și la aeroport'],
  topics: ['Călătorii: hotel și aeroport', 'Adjective utile (A2)', 'Adverbe și prepoziții (A2)'], lessons: ['a2-03', 'a2-04'],
  phrases: P(`
Have you ever been to Scotland? — Yes, I went there last year.|Ai fost vreodată în Scoția? — Da, am fost anul trecut.
I've never tried Thai food.|N-am încercat niciodată mâncare thailandeză.
I'd like to check in, please. I have a reservation.|Aș dori să mă cazez, vă rog. Am o rezervare.
What time is breakfast served?|La ce oră se servește micul dejun?
Our flight has been delayed.|Zborul nostru a întârziat.
Could I have a room with a view?|Aș putea avea o cameră cu vedere?
It was one of the best trips of my life.|A fost una dintre cele mai frumoase călătorii din viața mea.`) },
{ id: 'k-a2-4', level: 'A2', title: 'At home — Acasă', icon: '🏡',
  goals: ['să vorbești despre treburile casnice', 'să spui ce ai făcut deja și ce nu încă', 'să folosești for/since și make/do'],
  topics: ['Casa: mobilă și treburi', 'Verbe utile (A2)', 'Cuvinte frecvente (A2)'], lessons: ['a2-05', 'a2-18'],
  phrases: P(`
Who does the housework in your family?|Cine face treburile casnice în familia ta?
I've already done the washing-up.|Am spălat deja vasele.
Have you made your bed yet?|Ți-ai făcut patul?
We've lived here for six years.|Locuim aici de șase ani.
Could you take out the {rubbish|garbage}, please?|Poți să duci gunoiul, te rog?
The washing machine has broken again.|Mașina de spălat s-a stricat din nou.
Make yourself at home!|Fă-te comod, simte-te ca acasă!`) },
{ id: 'k-a2-5', level: 'A2', title: 'Plans — Planuri și sărbători', icon: '🎉',
  goals: ['să vorbești despre planuri și aranjamente', 'să inviți pe cineva și să răspunzi la invitații', 'să spui ce se întâmplă dacă…'],
  topics: ['Sărbători și petreceri', 'Media și divertisment'], lessons: ['a2-06', 'a2-17'],
  phrases: P(`
What are you doing this weekend?|Ce faci weekendul acesta?
I'm going to have a party for my birthday.|O să dau o petrecere de ziua mea.
Would you like to come?|Ai vrea să vii?
I'd love to, thanks!|Cu plăcere, mulțumesc!
Sorry, I can't. I'm meeting my parents on Saturday.|Îmi pare rău, nu pot. Mă văd cu părinții sâmbătă.
If it rains, we'll watch a film at home.|Dacă plouă, ne uităm la un film acasă.
I'll call you as soon as I know.|Te sun imediat ce aflu.`) },
{ id: 'k-a2-6', level: 'A2', title: 'Health and sport — Sănătate și sport', icon: '🏃',
  goals: ['să descrii simptome la doctor', 'să dai și să ceri sfaturi', 'să vorbești despre reguli și obligații'],
  topics: ['Sănătate și boli', 'Sport și fitness'], lessons: ['a2-09', 'a2-10'],
  phrases: P(`
What's the matter? — I've got a sore throat.|Ce s-a întâmplat? — Mă doare gâtul.
How long have you had this pain?|De când ai durerea asta?
You should stay in bed for a few days.|Ar trebui să stai în pat câteva zile.
You have to take these pills twice a day.|Trebuie să iei pastilele astea de două ori pe zi.
I'd like to make an appointment, please.|Aș dori să fac o programare, vă rog.
How often do you go to the gym?|Cât de des mergi la sală?
Who won the match?|Cine a câștigat meciul?`) },
{ id: 'k-a2-7', level: 'A2', title: 'Food and shopping — Mâncare și cumpărături', icon: '🛒',
  goals: ['să comanzi la restaurant', 'să explici o rețetă', 'să cumperi, să returnezi și să schimbi produse'],
  topics: ['Gătit și bucătărie', 'La restaurant', 'Cumpărături și servicii'], lessons: ['a2-12', 'a2-14'],
  phrases: P(`
Could we have a table for two, please?|Ne puteți da o masă pentru doi, vă rog?
I'll have the chicken, please.|Eu iau puiul, vă rog.
Could we have the {bill|check}, please?|Ne aduceți nota, vă rog?
How much sugar do I need?|Cât zahăr îmi trebuie?
Can I try it on? — Of course, the changing rooms are over there.|Pot s-o probez? — Sigur, cabinele sunt acolo.
I'd like to return this, please. It doesn't fit.|Aș vrea să returnez asta, vă rog. Nu-mi vine.
Do you take cards?|Acceptați card?`) },
{ id: 'k-a2-8', level: 'A2', title: 'School and work — Școală și muncă', icon: '🎓',
  goals: ['să vorbești despre studii și carieră', 'să spui ce obișnuiai să faci', 'să descrii oameni și locuri cu who/which/where'],
  topics: ['Școală și educație', 'Muncă și carieră'], lessons: ['a2-11', 'a2-16'],
  phrases: P(`
What did you study at university?|Ce ai studiat la facultate?
I used to hate {maths|math} at school.|Uram matematica la școală.
I'm applying for a job in marketing.|Aplic pentru un post în marketing.
I've attached my {CV|résumé}.|Am atașat CV-ul meu.
Why do you want to work for us?|De ce vrei să lucrezi pentru noi?
She's the teacher who helped me most.|Ea e profesoara care m-a ajutat cel mai mult.
I work full-time, from nine to five.|Lucrez cu normă întreagă, de la nouă la cinci.`) },
{ id: 'k-a2-9', level: 'A2', title: 'Technology — Tehnologie', icon: '📱',
  goals: ['să explici o problemă tehnică', 'să vorbești despre rețele sociale', 'să dai instrucțiuni pas cu pas'],
  topics: ['IT: software și aplicații', 'IT: online și rețele sociale', 'IT: probleme și asistență'], lessons: ['a2-13', 'a2-15'],
  phrases: P(`
My laptop keeps crashing.|Laptopul meu tot se blochează.
Have you tried restarting it?|Ai încercat să-l repornești?
I can't log in — I've forgotten my password.|Nu mă pot autentifica — mi-am uitat parola.
Could you send me a screenshot of the error?|Poți să-mi trimiți o captură de ecran cu eroarea?
Nothing happens when I click the button.|Nu se întâmplă nimic când dau clic pe buton.
I'll share my screen.|Îmi partajez ecranul.
Don't click on links from people you don't know.|Nu da clic pe linkuri de la oameni pe care nu-i cunoști.`) },
{ id: 'k-a2-10', level: 'A2', title: 'Nature — Natura și animalele', icon: '🌳',
  goals: ['să vorbești despre mediu și animale', 'să fii de acord pe scurt (So do I)', 'să spui cum se face sau ce s-a construit (pasiv)'],
  topics: ['Natură și mediu', 'Animale'], lessons: ['a2-19', 'a2-20'],
  phrases: P(`
I love walking in the countryside. — So do I!|Îmi place să mă plimb la țară. — Și mie!
We recycle paper, glass and plastic.|Reciclăm hârtia, sticla și plasticul.
This bridge was built in 1890.|Podul acesta a fost construit în 1890.
Paper is made from wood.|Hârtia se face din lemn.
Do you have any pets? — Yes, a dog and two cats.|Ai animale de companie? — Da, un câine și două pisici.
I'm not afraid of spiders. — Neither am I.|Nu mi-e frică de păianjeni. — Nici mie.
What's the weather going to be like tomorrow?|Cum o să fie vremea mâine?`) },
// ------------------------------------------------------------------ B1
{ id: 'k-b1-1', level: 'B1', title: 'Relationships — Relații', icon: '💞',
  goals: ['să vorbești despre relații și familie', 'să descrii caracterul cuiva în detaliu', 'să spui de cât timp faci ceva'],
  topics: ['Relații și familie', 'Caracter și comportament'], lessons: ['b1-01', 'b1-02'],
  phrases: P(`
We've known each other since primary school.|Ne cunoaștem din școala primară.
I've been seeing someone for a few months.|Ies cu cineva de câteva luni.
We get on really well — we have a lot in common.|Ne înțelegem foarte bine — avem multe în comun.
They fell out, but they've made up now.|S-au certat, dar acum s-au împăcat.
She's very reliable — you can always count on her.|E foarte serioasă — te poți baza mereu pe ea.
To be honest, I find him a bit arrogant.|Sincer să fiu, mi se pare cam arogant.
How long have you two been together?|De cât timp sunteți împreună?`) },
{ id: 'k-b1-2', level: 'B1', title: 'Crime stories — Povești polițiste', icon: '🕵️',
  goals: ['să povestești un incident în ordine', 'să folosești timpurile povestirii', 'să vorbești despre infracțiuni și lege'],
  topics: ['Crimă și lege', 'Verbe utile (B1)', 'Verbe frecvente (B1)'], lessons: ['b1-03', 'b1-04'],
  phrases: P(`
When I got back, someone had broken into my car.|Când m-am întors, cineva îmi spărsese mașina.
I'd like to report a theft.|Aș vrea să raportez un furt.
I was walking home when I saw two men running.|Mergeam spre casă când am văzut doi bărbați alergând.
I didn't see his face — it all happened so fast.|Nu i-am văzut fața — totul s-a întâmplat atât de repede.
He denied taking the money.|A negat că a luat banii.
In the end, the police caught him.|Până la urmă, poliția l-a prins.
Luckily, nobody was hurt.|Din fericire, nimeni n-a fost rănit.`) },
{ id: 'k-b1-3', level: 'B1', title: 'Lifestyle — Stil de viață și locuință', icon: '🏘️',
  goals: ['să compari obiceiuri vechi și noi', 'să vorbești despre locuință și cartier', 'să faci planuri cu propoziții de timp'],
  topics: ['Locuință și cartier', 'Obiceiuri și stil de viață'], lessons: ['b1-05', 'b1-06'],
  phrases: P(`
I used to live in the city centre, but now I live in the suburbs.|Locuiam în centru, dar acum stau la periferie.
I'm still getting used to the noise.|Încă mă obișnuiesc cu zgomotul.
We're looking for a two-bedroom flat to rent.|Căutăm un apartament cu două dormitoare de închiriat.
Does the rent include bills?|Chiria include utilitățile?
I'll let you know as soon as I hear from the landlord.|Îți spun imediat ce primesc vești de la proprietar.
I've taken up running to keep fit.|M-am apucat de alergat ca să mă mențin în formă.
I'm trying to cut down on sugar.|Încerc să reduc zahărul.`) },
{ id: 'k-b1-4', level: 'B1', title: 'Money and dreams — Bani și visuri', icon: '💰',
  goals: ['să vorbești despre bani și economii', 'să imaginezi situații ireale (if I had…)', 'să exprimi regrete și dorințe (wish)'],
  topics: ['Bani și finanțe', 'Visuri și ambiții', 'Muncă și economie (B1)'], lessons: ['b1-07', 'b1-09'],
  phrases: P(`
If I won the lottery, I'd travel around the world.|Dacă aș câștiga la loto, aș călători în jurul lumii.
I wish I had more time for myself.|Aș vrea să am mai mult timp pentru mine.
We can't afford a new car at the moment.|Nu ne permitem o mașină nouă momentan.
I'm saving up for a trip to Japan.|Strâng bani pentru o excursie în Japonia.
Could you lend me twenty euros until Friday?|Mi-ai putea împrumuta douăzeci de euro până vineri?
It was a real bargain!|A fost un adevărat chilipir!
If I were you, I'd go for it.|Eu în locul tău aș încerca.`) },
{ id: 'k-b1-5', level: 'B1', title: 'At work — La muncă', icon: '💼',
  goals: ['să vorbești despre job și carieră', 'să redai ce a spus cineva', 'să participi la o discuție și să-ți spui părerea'],
  topics: ['Locul de muncă (B1)', 'Comunicare și discuții', 'Cuvinte frecvente (B1)'], lessons: ['b1-11', 'b1-12'],
  phrases: P(`
I'm applying for a job as a project manager.|Aplic pentru un post de manager de proiect.
My boss told me I'd get a pay rise next year.|Șeful mi-a spus că voi primi o mărire de salariu anul viitor.
She asked me if I had any experience in sales.|M-a întrebat dacă am experiență în vânzări.
Sorry to interrupt, but could I just say something?|Scuze că întrerup, dar aș putea spune ceva?
I see your point, but I'm not sure I agree.|Înțeleg ce vrei să spui, dar nu sunt sigur că sunt de acord.
Could you clarify what you mean?|Ai putea clarifica ce vrei să spui?
The deadline is next Friday.|Termenul limită e vinerea viitoare.`) },
{ id: 'k-b1-6', level: 'B1', title: 'Our world — Mediul și știința', icon: '🌍',
  goals: ['să discuți probleme de mediu', 'să descrii procese și descoperiri (pasiv)', 'să faci ipoteze cu condiționale'],
  topics: ['Mediu și climă', 'Știință și invenții'], lessons: ['b1-13', 'b1-08'],
  phrases: P(`
More and more energy is being produced from the sun and wind.|Tot mai multă energie se produce din soare și vânt.
The telephone was invented in the 19th century.|Telefonul a fost inventat în secolul al XIX-lea.
If we don't act now, many species will become extinct.|Dacă nu acționăm acum, multe specii vor dispărea.
If everyone recycled, we would produce much less waste.|Dacă toată lumea ar recicla, am produce mult mai puține deșeuri.
Research shows that cycling is good for your health.|Cercetările arată că mersul cu bicicleta e bun pentru sănătate.
It is believed that the climate is changing faster than expected.|Se crede că clima se schimbă mai repede decât se aștepta.
What can we do to reduce our carbon footprint?|Ce putem face ca să ne reducem amprenta de carbon?`) },
{ id: 'k-b1-7', level: 'B1', title: 'Travel and culture — Călătorii și cultură', icon: '🗺️',
  goals: ['să vorbești despre călătorii și obiceiuri', 'să ceri informații politicos', 'să vorbești despre ce s-ar fi întâmplat (condiționalul 3)'],
  topics: ['Călătorii și turism (B1)', 'Cultură și tradiții'], lessons: ['b1-10', 'b1-19'],
  phrases: P(`
Could you tell me where the nearest cash machine is?|Îmi puteți spune unde e cel mai apropiat bancomat?
Do you know what time the museum opens?|Știți la ce oră se deschide muzeul?
If we'd booked earlier, we would have got a cheaper flight.|Dacă am fi rezervat mai devreme, am fi prins un zbor mai ieftin.
The view was breathtaking, wasn't it?|Priveliștea a fost uluitoare, nu-i așa?
It's a local custom to bring a small gift.|E un obicei local să aduci un mic cadou.
We prefer places off the beaten track.|Preferăm locurile ferite de turiști.
Is breakfast included?|Micul dejun e inclus?`) },
{ id: 'k-b1-8', level: 'B1', title: 'Body and mind — Sănătate și emoții', icon: '🩺',
  goals: ['să explici simptome mai complexe', 'să faci deducții (must be, can\'t be)', 'să vorbești despre ce ai făcut sau ar fi trebuit să faci'],
  topics: ['Sănătate și medicină (B1)', 'Emoții și stări (B1)'], lessons: ['b1-15', 'b1-16'],
  phrases: P(`
I've had a terrible cough for over a week.|Am o tuse groaznică de peste o săptămână.
I think I've sprained my ankle — it's really swollen.|Cred că mi-am scrântit glezna — e foarte umflată.
Are there any side effects?|Are efecte secundare?
You must be exhausted after such a long journey.|Trebuie să fii epuizat după un drum atât de lung.
I should have gone to the doctor earlier.|Ar fi trebuit să merg mai devreme la doctor.
I felt really homesick at first.|La început mi-a fost tare dor de casă.
I'm so relieved it's nothing serious.|Sunt atât de ușurat că nu e nimic grav.`) },
{ id: 'k-b1-9', level: 'B1', title: 'Tech life — Tehnologie și IT', icon: '💻',
  goals: ['să vorbești despre gadgeturi și securitate online', 'să lucrezi în echipă (sarcini, termene, feedback)', 'să spui ce ai pus pe alții să facă (have something done)'],
  topics: ['Tehnologie și gadgeturi', 'IT: dezvoltare software', 'IT: date și securitate', 'IT: lucru în echipă'], lessons: ['b1-14', 'b1-18'],
  phrases: P(`
I had my screen replaced last week.|Mi-am schimbat ecranul săptămâna trecută (la service).
Have you tried turning it off and on again?|Ai încercat să-l oprești și să-l pornești din nou?
Remember to back up your files.|Nu uita să-ți faci copii de rezervă ale fișierelor.
I'll share my screen so you can see the bug.|Îmi partajez ecranul ca să vezi bugul.
Is the project still on track?|Mai e proiectul în grafic?
Could you review my changes before lunch?|Poți să-mi revizuiești modificările înainte de prânz?
Don't click on that link — it looks like phishing.|Nu da clic pe linkul ăla — pare phishing.`) },
{ id: 'k-b1-10', level: 'B1', title: 'Media and society — Media și societate', icon: '📰',
  goals: ['să discuți știri și probleme sociale', 'să legi ideile într-un text argumentativ', 'să dai informații în plus (propoziții relative)'],
  topics: ['Știri și media', 'Societate și politică', 'Adjective utile (B1)', 'Cuvinte de legătură (B1)', 'Adverbe (B1)'], lessons: ['b1-17', 'b1-20'],
  phrases: P(`
Did you see the news this morning?|Ai văzut știrile azi-dimineață?
You shouldn't believe everything you read online.|N-ar trebui să crezi tot ce citești online.
On the one hand it's cheaper; on the other hand, it takes longer.|Pe de o parte e mai ieftin; pe de altă parte, durează mai mult.
In my opinion, public transport should be free.|După părerea mea, transportul public ar trebui să fie gratuit.
The mayor, who was elected last year, promised more parks.|Primarul, care a fost ales anul trecut, a promis mai multe parcuri.
Although it's a serious problem, nobody talks about it.|Deși e o problemă serioasă, nimeni nu vorbește despre ea.
That's a fair point.|E un argument valid.`) },
// ------------------------------------------------------------------ B2
{ id: 'k-b2-1', level: 'B2', title: 'Turning points — Momente decisive', icon: '🧭',
  goals: ['să descrii personalitatea și emoțiile în nuanțe', 'să povestești momentele importante din viață', 'să vorbești despre ce vei fi făcut în viitor'],
  topics: ['Personalitate și emoții', 'Etapele vieții', 'Adjective utile (B2) · 1'], lessons: ['b2-01', 'b2-02'],
  phrases: P(`
Looking back on it, leaving home was the best decision I've ever made.|Privind în urmă, plecarea de acasă a fost cea mai bună decizie pe care am luat-o.
I'd been working there for ten years when I finally resigned.|Lucram acolo de zece ani când în sfârșit mi-am dat demisia.
By the time I'm forty, I'll have {travelled|traveled} to every continent.|Până la patruzeci de ani, voi fi călătorit pe toate continentele.
She's very down-to-earth, despite all her success.|E foarte modestă, în ciuda întregului ei succes.
I tend to lose my temper when I'm tired.|Am tendința să-mi pierd cumpătul când sunt obosit.
This time next year, I'll be living in Canada.|Anul viitor pe vremea asta, o să locuiesc în Canada.
It was a real turning point in my life.|A fost un adevărat moment decisiv în viața mea.`) },
{ id: 'k-b2-2', level: 'B2', title: 'Ambition — Carieră și afaceri', icon: '💼',
  goals: ['să vorbești despre carieră, angajare și condiții de muncă', 'să discuți despre economie și afaceri', 'să exprimi planuri și probabilități în viitor'],
  topics: ['Muncă și carieră', 'Afaceri și economie', 'IT: management de proiect', 'Verbe utile (B2) · 1'], lessons: ['b2-03', 'b2-04'],
  phrases: P(`
I'm snowed under at the moment, but I'm bound to finish by Friday.|Sunt îngropat în muncă acum, dar sigur termin până vineri.
If I hadn't taken that internship, I wouldn't be working here now.|Dacă n-aș fi făcut stagiul acela, acum n-aș lucra aici.
The project is due to go live next month.|Proiectul e programat să fie lansat luna viitoare.
We're likely to break even by the end of the year.|Probabil vom ieși pe zero până la sfârșitul anului.
What are the perks of the job?|Care sunt beneficiile jobului?
I'm looking for a better work-life balance.|Caut un echilibru mai bun între muncă și viața personală.
Let's put that on the agenda for the next meeting.|Să punem asta pe ordinea de zi a următoarei ședințe.`) },
{ id: 'k-b2-3', level: 'B2', title: 'Body and mind — Sănătate', icon: '🩺',
  goals: ['să vorbești despre boli, tratamente și stil de viață', 'să pui condiții (provided that, as long as)', 'să exprimi regrete și dorințe'],
  topics: ['Sănătate și medicină', 'Sport și stil de viață', 'Mâncare și gastronomie', 'Substantive utile (B2) · 1'], lessons: ['b2-05', 'b2-06'],
  phrases: P(`
I've been feeling a bit under the weather lately.|M-am simțit cam rău în ultima vreme.
You'll be fine, provided that you rest for a few days.|O să fii bine, cu condiția să te odihnești câteva zile.
I wish I hadn't eaten so much last night.|Aș vrea să nu fi mâncat atât de mult aseară.
It's high time I started working out again.|E cazul să mă apuc din nou de sport.
Should the symptoms get worse, call your doctor.|Dacă simptomele se agravează, sună-ți medicul.
I'm trying to cut back on sugar.|Încerc să reduc zahărul.
I'd rather you didn't smoke in the house.|Aș prefera să nu fumezi în casă.`) },
{ id: 'k-b2-4', level: 'B2', title: 'Whodunnit? — Mistere și justiție', icon: '🔍',
  goals: ['să faci deducții despre trecut', 'să vorbești despre lege, tribunal și pedepse', 'să exprimi obligații și reguli'],
  topics: ['Lege și justiție', 'Investigații și mistere', 'Verbe utile (B2) · 2'], lessons: ['b2-07', 'b2-08'],
  phrases: P(`
He must have left before midnight.|Trebuie să fi plecat înainte de miezul nopții.
She can't have done it — she has a strong alibi.|E imposibil s-o fi făcut ea — are un alibi solid.
The police haven't ruled out murder.|Poliția n-a exclus crima.
We're going to get to the bottom of this.|O să aflăm adevărul.
You're not supposed to park here.|Nu ai voie să parchezi aici.
You'd better call a lawyer.|Ar fi bine să suni un avocat.
It might have been a coincidence.|Poate a fost o coincidență.`) },
{ id: 'k-b2-5', level: 'B2', title: 'Science and tech — Știință și tehnologie', icon: '🔬',
  goals: ['să vorbești despre descoperiri și tehnologie', 'să relatezi știri științifice impersonal (It is believed…)', 'să spui ce faci tu și ce faci să ți se facă'],
  topics: ['Știință și cercetare', 'Tehnologia în viața noastră', 'IT: securitate cibernetică', 'IT: date și inteligență artificială', 'Substantive utile (B2) · 2'], lessons: ['b2-09', 'b2-10'],
  phrases: P(`
It is believed that the vaccine will be ready next year.|Se crede că vaccinul va fi gata anul viitor.
The scientists are thought to have made a major breakthrough.|Se crede că oamenii de știință au făcut un progres major.
I had my laptop repaired last week.|Mi-am dat laptopul la reparat săptămâna trecută.
I can't keep up with all these new gadgets.|Nu pot ține pasul cu toate gadgeturile astea noi.
Could you get someone to look at the server?|Poți să rogi pe cineva să se uite la server?
We need to carry out more research.|Trebuie să facem mai multe cercetări.
Make sure you turn on two-factor authentication.|Asigură-te că activezi autentificarea în doi pași.`) },
{ id: 'k-b2-6', level: 'B2', title: 'The media — Presă și comunicare', icon: '🗞️',
  goals: ['să relatezi ce au spus alții cu verbe precise', 'să analizezi o știre și sursa ei', 'să argumentezi politicos'],
  topics: ['Mass-media și jurnalism', 'Comunicare și argumentare', 'Adjective utile (B2) · 2'], lessons: ['b2-11', 'b2-12'],
  phrases: P(`
The minister denied having received the money.|Ministrul a negat că ar fi primit banii.
She suggested that we check the source first.|Ea a sugerat să verificăm mai întâi sursa.
The story, which went viral, turned out to be fake.|Povestea, care a devenit virală, s-a dovedit falsă.
I see your point, but I'm not entirely convinced.|Îți înțeleg punctul de vedere, dar nu sunt complet convins.
Let me get my point across.|Lasă-mă să-mi explic ideea.
That headline is completely misleading.|Titlul acela e complet înșelător.
Stop beating around the bush!|Nu o mai lua pe ocolite!`) },
{ id: 'k-b2-7', level: 'B2', title: 'Our planet — Mediu și natură', icon: '🌍',
  goals: ['să vorbești despre schimbările climatice și protecția naturii', 'să scrii concis cu propoziții participiale', 'să accentuezi o idee prin inversiune'],
  topics: ['Mediu și climă', 'Natură și animale', 'Substantive utile (B2) · 3'], lessons: ['b2-13', 'b2-14'],
  phrases: P(`
Not only is it cheaper, but it's also better for the environment.|Nu doar că e mai ieftin, dar e și mai bun pentru mediu.
Never before have we seen such extreme weather.|Niciodată până acum n-am văzut fenomene meteo atât de extreme.
Having read the report, I'm really worried.|După ce am citit raportul, sunt foarte îngrijorat.
Many species are on the verge of extinction.|Multe specii sunt pe cale de dispariție.
We should phase out single-use plastics.|Ar trebui să eliminăm treptat plasticul de unică folosință.
Under no circumstances should you feed the animals.|În niciun caz nu hrăniți animalele.
Every little helps.|Fiecare gest mic contează.`) },
{ id: 'k-b2-8', level: 'B2', title: 'Journeys and the arts — Călătorii și cultură', icon: '🎭',
  goals: ['să povestești o călătorie memorabilă', 'să recomanzi sau să critici un film, o carte, o expoziție', 'să pui accent cu It was… that / What… is'],
  topics: ['Călătorii și aventură', 'Artă și cultură', 'Verbe utile (B2) · 3'], lessons: ['b2-15', 'b2-16'],
  phrases: P(`
What I loved most was the people.|Ce mi-a plăcut cel mai mult au fost oamenii.
It was in Lisbon that I fell in love with {travelling|traveling}.|În Lisabona m-am îndrăgostit de călătorii.
We {travelled|traveled} around on a shoestring.|Am călătorit cu foarte puțini bani.
The plot was gripping, but the ending was a bit disappointing.|Intriga a fost captivantă, dar finalul a fost puțin dezamăgitor.
In my view, the film is overrated.|După părerea mea, filmul e supraevaluat.
It's well worth seeing.|Merită din plin văzut.
All I want is to get away from it all.|Tot ce vreau e să evadez de toate.`) },
{ id: 'k-b2-9', level: 'B2', title: 'Society — Societate și politică', icon: '⚖️',
  goals: ['să discuți probleme sociale și politice', 'să compari situații cu nuanțe (far better, twice as…)', 'să vorbești despre bani, locuințe și oraș'],
  topics: ['Societate și probleme sociale', 'Politică și guvernare', 'Bani și consum', 'Locuință și oraș', 'Substantive utile (B2) · 4', 'Adjective utile (B2) · 3'], lessons: ['b2-17', 'b2-18'],
  phrases: P(`
The gap between the rich and the poor is getting wider and wider.|Prăpastia dintre bogați și săraci se adâncește tot mai mult.
Rents are twice as high as they were ten years ago.|Chiriile sunt de două ori mai mari decât acum zece ani.
The more you earn, the more tax you pay.|Cu cât câștigi mai mult, cu atât plătești mai multe taxe.
Few people can afford to buy a house in the city {centre|center}.|Puțini oameni își permit să cumpere o casă în centru.
I'm in {favour|favor} of free public transport.|Sunt în favoarea transportului public gratuit.
Many families are struggling to make ends meet.|Multe familii se chinuie să se descurce cu banii.
The government must tackle the housing crisis.|Guvernul trebuie să rezolve criza locuințelor.`) },
{ id: 'k-b2-10', level: 'B2', title: 'Learning for life — Educație și limbă', icon: '🎓',
  goals: ['să vorbești despre educație și învățarea limbilor', 'să legi ideile într-un eseu (whereas, nevertheless, as a result)', 'să formezi cuvinte cu prefixe și sufixe'],
  topics: ['Educație și învățare', 'Limbă și cuvinte', 'Expresii și cuvinte de legătură', 'IT: cloud și infrastructură', 'Verbe utile (B2) · 4', 'Substantive utile (B2) · 5'], lessons: ['b2-19', 'b2-20'],
  phrases: P(`
I picked up a bit of Italian while I was living in Rome.|Am deprins puțină italiană cât am locuit la Roma.
On the whole, I think online learning works well.|În general, cred că învățarea online funcționează bine.
Whereas some students prefer exams, others prefer projects.|În timp ce unii studenți preferă examenele, alții preferă proiectele.
I can get by in Spanish, but I'm far from fluent.|Mă descurc în spaniolă, dar sunt departe de a vorbi fluent.
To some extent, I agree with you.|Într-o oarecare măsură, sunt de acord cu tine.
It's never too late to learn something new.|Nu e niciodată prea târziu să înveți ceva nou.
She passed with flying {colours|colors}.|A trecut cu brio.`) },
// ---------------- C1
{ id: 'k-c1-1', level: 'C1', title: 'Mind and identity — Minte și identitate', icon: '🧠',
  goals: ['să vorbești nuanțat despre personalitate, psihologie și percepție', 'să folosești timpurile pentru politețe, iritare și distanță', 'să descrii obiceiuri și comportamente tipice (will/would, tend to)'],
  topics: ['Psihologie și identitate', 'Percepție și gândire', 'Substantive avansate (C1) · 1', 'Verbe avansate (C1) · 1', 'Adjective și adverbe avansate (C1) · 1'], lessons: ['c1-01', 'c1-02'],
  phrases: P(`
I was wondering whether you'd have time for a quick chat.|Mă întrebam dacă ai avea timp pentru o discuție scurtă.
He's always putting himself down — it's a confidence issue.|Mereu se subapreciază — e o problemă de încredere.
With hindsight, I'd have handled it differently.|Privind în urmă, aș fi procedat altfel.
She'll spend hours {analysing|analyzing} every little detail.|Poate petrece ore analizând fiecare mic detaliu.
I had a gut feeling that something wasn't quite right.|Aveam o presimțire că ceva nu era chiar în regulă.
It took me years to come to terms with it.|Mi-au trebuit ani să mă împac cu asta.
People tend to see what they expect to see.|Oamenii au tendința să vadă ce se așteaptă să vadă.`) },
{ id: 'k-c1-2', level: 'C1', title: 'Leading and negotiating — Leadership și negociere', icon: '🏢',
  goals: ['să discuți despre leadership și organizații', 'să negociezi și să convingi cu nuanță', 'să exprimi probabilitatea și obligația cu modale nuanțate'],
  topics: ['Leadership și organizații', 'Negociere și persuasiune', 'IT: arhitectură software', 'Substantive avansate (C1) · 2', 'Verbe avansate (C1) · 2', 'Adjective și adverbe avansate (C1) · 2'], lessons: ['c1-03', 'c1-04'],
  phrases: P(`
We might as well put our cards on the table.|Am putea la fel de bine să punem cărțile pe masă.
I'm willing to meet you halfway on this.|Sunt dispus să facem un compromis aici.
That's non-negotiable, I'm afraid.|Din păcate, asta nu e negociabil.
It would seem that we've reached a stalemate.|S-ar părea că am ajuns într-un impas.
She may well be the best leader we've ever had.|S-ar putea foarte bine să fie cel mai bun lider pe care l-am avut.
To some extent, I see where you're coming from.|Într-o oarecare măsură, înțeleg punctul tău de vedere.
A good manager leads by example and doesn't micromanage.|Un manager bun dă exemplu și nu controlează fiecare detaliu.`) },
{ id: 'k-c1-3', level: 'C1', title: 'Science and ethics — Știință și etică', icon: '🧬',
  goals: ['să dezbați dileme etice din știință și medicină', 'să folosești subjunctivul și structurile formale', 'să construiești condiționale avansate cu inversiune'],
  topics: ['Știință și etică', 'Sănătate și bioetică', 'IT: inteligență artificială avansată', 'Substantive avansate (C1) · 3', 'Verbe avansate (C1) · 3', 'Adjective și adverbe avansate (C1) · 3'], lessons: ['c1-05', 'c1-06'],
  phrases: P(`
It is essential that patients be fully informed.|Este esențial ca pacienții să fie pe deplin informați.
Had the trial been properly designed, the results would be conclusive.|Dacă studiul ar fi fost bine conceput, rezultatele ar fi concludente.
Should you experience any side effects, stop taking the medicine.|Dacă aveți efecte secundare, opriți tratamentul.
But for this breakthrough, millions would have died.|Fără această descoperire, milioane de oameni ar fi murit.
Critics argue that it's a slippery slope.|Criticii susțin că e o pantă alunecoasă.
The evidence so far is inconclusive.|Dovezile de până acum sunt neconcludente.
Where should we draw the line?|Unde ar trebui să tragem linia?`) },
{ id: 'k-c1-4', level: 'C1', title: 'Power and society — Putere și societate', icon: '⚖️',
  goals: ['să analizezi politica, puterea și inegalitatea', 'să folosești inversiunea pentru efect retoric', 'să subliniezi idei cu cleft sentences și fronting'],
  topics: ['Politică și putere', 'Inegalitate și justiție socială', 'Substantive avansate (C1) · 4', 'Verbe avansate (C1) · 4', 'Adjective și adverbe avansate (C1) · 4'], lessons: ['c1-07', 'c1-08'],
  phrases: P(`
Never before has the gap between rich and poor been so wide.|Niciodată până acum prăpastia dintre bogați și săraci n-a fost atât de mare.
Not only did the reform fail, but it also made things worse.|Nu numai că reforma a eșuat, dar a și înrăutățit lucrurile.
What worries me most is the lack of accountability.|Ce mă îngrijorează cel mai mult e lipsa de responsabilitate.
It's not that I distrust politicians; it's just that I've heard it all before.|Nu că n-aș avea încredere în politicieni, doar că am mai auzit toate astea.
The government did a complete U-turn.|Guvernul a făcut o întoarcere completă la 180 de grade.
We need a level playing field for everyone.|Avem nevoie de condiții egale pentru toată lumea.
Little did they know how unpopular the policy would be.|Nici nu bănuiau cât de nepopulară avea să fie politica.`) },
{ id: 'k-c1-5', level: 'C1', title: 'The global economy — Economia globală', icon: '🌍',
  goals: ['să discuți despre economie, consum și marketing', 'să pui accent cu do/did, the very, whatsoever', 'să eviți repetițiile prin elipsă și substituție'],
  topics: ['Economie globală', 'Consum și marketing', 'IT: DevOps și fiabilitate', 'Substantive avansate (C1) · 5', 'Verbe avansate (C1) · 5', 'Adjective și adverbe avansate (C1) · 5'], lessons: ['c1-09', 'c1-10'],
  phrases: P(`
We do need to tighten our belts this year.|Chiar trebuie să strângem cureaua anul acesta.
There's no evidence whatsoever that it works.|Nu există absolut nicio dovadă că funcționează.
“Will prices keep rising?” “I'm afraid so.”|„Vor continua să crească prețurile?” „Mă tem că da.”
The free gift is just a marketing gimmick.|Cadoul gratuit e doar un truc de marketing.
Always read the fine print before you sign anything.|Citește mereu clauzele scrise mărunt înainte să semnezi ceva.
Our costs are higher than those of our competitors.|Costurile noastre sunt mai mari decât cele ale concurenților.
That's the very thing I was trying to avoid.|Exact asta încercam să evit.`) },
{ id: 'k-c1-6', level: 'C1', title: 'Media and persuasion — Media și persuasiune', icon: '📰',
  goals: ['să analizezi critic mass-media și discursul public', 'să scrii în stil academic folosind nominalizarea', 'să construiești și să combați argumente'],
  topics: ['Media și discurs public', 'Retorică și argumentare', 'Adverbe și nuanțe', 'Substantive avansate (C1) · 6', 'Verbe avansate (C1) · 6', 'Adjective și adverbe avansate (C1) · 6'], lessons: ['c1-11', 'c1-12'],
  phrases: P(`
The minister is alleged to have leaked the report.|Se presupune că ministrul a divulgat raportul.
That's a sweeping statement — can you back it up?|E o generalizare — o poți susține cu ceva?
Let me play devil's advocate for a moment.|Lasă-mă să fac pe avocatul diavolului pentru o clipă.
The evidence is purely anecdotal.|Dovezile sunt pur anecdotice.
The decision to cut funding came as a surprise to everyone.|Decizia de a reduce finanțarea a fost o surpriză pentru toată lumea.
Social media can easily become an echo chamber.|Rețelele sociale pot deveni ușor o cameră de ecou.
I take everything I read online with a pinch of salt.|Iau cu rezerve tot ce citesc online.`) },
{ id: 'k-c1-7', level: 'C1', title: 'Arts and literature — Arte și literatură', icon: '🎭',
  goals: ['să scrii o recenzie nuanțată despre o carte, un film sau o expoziție', 'să legi ideile prin construcții participiale', 'să folosești relative avansate (all of whom, in which case)'],
  topics: ['Arte și critică', 'Literatură și stil', 'Adjective nuanțate (C1)', 'Substantive avansate (C1) · 7', 'Verbe avansate (C1) · 7', 'Adjective și adverbe avansate (C1) · 7'], lessons: ['c1-13', 'c1-14'],
  phrases: P(`
Having read the book, I found the film rather disappointing.|După ce am citit cartea, filmul mi s-a părut destul de dezamăgitor.
The novel is a gripping read, albeit a little long.|Romanul se citește cu sufletul la gură, deși e cam lung.
It's widely regarded as her masterpiece.|E considerată în general capodopera ei.
The ending is poignant without being sentimental.|Finalul e emoționant fără a fi siropos.
She wrote six novels, the best of which is her first.|A scris șase romane, dintre care cel mai bun e primul.
Beauty is in the eye of the beholder.|Frumusețea e în ochii privitorului.
The plot is a bit far-fetched, but the acting is superb.|Intriga e cam greu de crezut, dar jocul actorilor e superb.`) },
{ id: 'k-c1-8', level: 'C1', title: 'Sustainable futures — Un viitor sustenabil', icon: '🌱',
  goals: ['să discuți despre mediu, urbanism și sustenabilitate', 'să folosești structuri verbale avansate (it\'s high time, would rather)', 'să faci comparații fine (nowhere near, every bit as)'],
  topics: ['Mediu și sustenabilitate', 'Urbanism și infrastructură', 'Colocații (C1)', 'Substantive avansate (C1) · 8', 'Verbe avansate (C1) · 8', 'Adjective și adverbe avansate (C1) · 8'], lessons: ['c1-15', 'c1-16'],
  phrases: P(`
It's high time we took climate change seriously.|E cu adevărat timpul să luăm în serios schimbările climatice.
Recycling alone is nowhere near enough.|Reciclarea singură nu e nici pe departe suficientă.
I'd rather the council spent the money on cycle lanes.|Aș prefera ca primăria să cheltuie banii pe piste de biciclete.
Rising sea levels pose a serious threat to coastal cities.|Creșterea nivelului mării reprezintă o amenințare serioasă pentru orașele de coastă.
We need to strike a balance between growth and conservation.|Trebuie să găsim un echilibru între creștere și conservare.
Electric cars are every bit as practical as {petrol|gas} ones.|Mașinile electrice sunt la fel de practice ca cele pe benzină.
The damage may already be irreversible.|Pagubele ar putea fi deja ireversibile.`) },
{ id: 'k-c1-9', level: 'C1', title: 'Law, conflict and memory — Lege, conflict și memorie', icon: '🏛️',
  goals: ['să vorbești despre justiție, conflicte și istorie', 'să exprimi concesia și cauza în stil formal', 'să folosești colocații puternice'],
  topics: ['Drept și conflict', 'Istorie și memorie', 'IT: etică digitală și reglementare', 'Substantive avansate (C1) · 9', 'Verbe avansate (C1) · 9', 'Adjective și adverbe avansate (C1) · 9', 'Societate, drept și știință (C1)'], lessons: ['c1-17', 'c1-18'],
  phrases: P(`
Much as I respect the court, I think the verdict was wrong.|Oricât de mult respect instanța, cred că verdictul a fost greșit.
Notwithstanding the ceasefire, fighting continued in the north.|În ciuda încetării focului, luptele au continuat în nord.
Everyone has the right to due process.|Toată lumea are dreptul la un proces echitabil.
In retrospect, the treaty laid the foundations for peace.|Privind în urmă, tratatul a pus bazele păcii.
Those who forget history are bound to repeat it.|Cei care uită istoria sunt sortiți s-o repete.
The war still shapes the country's collective memory.|Războiul încă modelează memoria colectivă a țării.
The fine print contained a loophole.|Clauzele mărunte conțineau o portiță de scăpare.`) },
{ id: 'k-c1-10', level: 'C1', title: 'Mastering English — Stăpânirea limbii', icon: '🎯',
  goals: ['să folosești idiomuri și expresii fixe natural', 'să alegi verbe formale în locul celor uzuale (facilitate, entail)', 'să formezi cuvinte complexe (prefixe, sufixe, schimbări de accent)'],
  topics: ['Verbe formale (C1)', 'Idiomuri și expresii (C1)', 'Cuvinte de legătură formale (C1)', 'Substantive avansate (C1) · 10', 'Verbe avansate (C1) · 10', 'Adjective și adverbe avansate (C1) · 10', 'Adjective și adverbe avansate (C1) · 11'], lessons: ['c1-19', 'c1-20'],
  phrases: P(`
Let's address the elephant in the room.|Hai să vorbim despre problema pe care toată lumea o evită.
Learning a language involves a steep learning curve.|Învățarea unei limbi presupune mult de învățat într-un timp scurt.
You've hit the nail on the head.|Ai pus punctul pe i.
What exactly does the role entail?|Ce presupune exact rolul?
On balance, the pros outweigh the cons.|Cântărind totul, avantajele depășesc dezavantajele.
By and large, I'm happy with my progress.|În general, sunt mulțumit de progresul meu.
Mistakes are a blessing in disguise — you learn from them.|Greșelile sunt un rău spre bine — înveți din ele.`) },
];
