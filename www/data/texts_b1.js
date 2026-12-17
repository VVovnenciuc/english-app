// Texte de citit / ascultat — B1 (în stilul Cambridge B1 Preliminary: Reading / Listening)
// q: ['tf', întrebare EN, traducere RO, true/false] sau ['mc', întrebare EN, traducere RO, [răspuns corect, variante greșite…]]
// dict: propoziții pentru dictare (identice cu cele din text)
export default [
{ id: 't-b1-1', ch: 'k-b1-1', level: 'B1', kind: 'Articol', title: 'Friends for fifty years',
  en: `When Margaret Hill and Joyce Okafor met on their first day at secondary school in Manchester, they had no idea that they would still be friends fifty years later. "We were sitting next to each other because our surnames were in the wrong order on the teacher's list," laughs Joyce. "It was pure luck."
The two girls had very different personalities. Margaret was shy and sensible, while Joyce was confident and, in her own words, "a bit bossy". However, they had a lot in common: they both loved music, and they both wanted to travel.
Of course, their friendship hasn't always been easy. In their twenties they fell out over a boyfriend and didn't speak for almost two years. "It was the worst time of my life," says Margaret. "In the end I wrote her a letter and apologised. She called me the same day."
Since then, they have supported each other through marriages, a divorce, the birth of five children and the loss of their parents. Joyce moved to Canada in 1995, but they have been talking on the phone every Sunday ever since.
So what is the secret of a long friendship? "Trust," says Margaret immediately. "And being honest, even when it's difficult," adds Joyce. "A real friend tells you the truth."`,
  ro: `Când Margaret Hill și Joyce Okafor s-au cunoscut în prima zi de liceu în Manchester, n-aveau idee că vor fi încă prietene peste cincizeci de ani. „Stăteam una lângă alta pentru că numele noastre de familie erau în ordinea greșită pe lista profesoarei”, râde Joyce. „A fost noroc curat.”
Cele două fete aveau personalități foarte diferite. Margaret era timidă și chibzuită, în timp ce Joyce era sigură pe ea și, cum spune chiar ea, „cam autoritară”. Totuși, aveau multe în comun: amândouă iubeau muzica și amândouă voiau să călătorească.
Desigur, prietenia lor n-a fost mereu ușoară. Pe la douăzeci și ceva de ani s-au certat din cauza unui băiat și nu și-au vorbit aproape doi ani. „A fost cea mai grea perioadă din viața mea”, spune Margaret. „Până la urmă i-am scris o scrisoare și mi-am cerut scuze. M-a sunat chiar în ziua aceea.”
De atunci, s-au sprijinit una pe alta prin căsătorii, un divorț, nașterea a cinci copii și pierderea părinților. Joyce s-a mutat în Canada în 1995, dar de atunci își vorbesc la telefon în fiecare duminică.
Deci care e secretul unei prietenii lungi? „Încrederea”, spune Margaret imediat. „Și să fii sinceră, chiar și când e greu”, adaugă Joyce. „Un prieten adevărat îți spune adevărul.”`,
  q: [
    ['mc', 'Why did the girls sit together on the first day?', 'De ce au stat fetele împreună în prima zi?', ['because of a mistake on a list', 'because they were neighbours', 'because they already knew each other']],
    ['tf', 'Joyce was shyer than Margaret.', 'Joyce era mai timidă decât Margaret.', false],
    ['tf', 'They once stopped speaking to each other for nearly two years.', 'Odată nu și-au mai vorbit aproape doi ani.', true],
    ['mc', 'Who made up first after the argument?', 'Cine a făcut primul pas spre împăcare după ceartă?', ['Margaret', 'Joyce', 'their teacher']],
    ['tf', 'They have been talking every Sunday since Joyce moved to Canada.', 'Își vorbesc în fiecare duminică de când Joyce s-a mutat în Canada.', true],
  ],
  dict: ['However, they had a lot in common: they both loved music, and they both wanted to travel.', 'In the end I wrote her a letter and apologised.', 'A real friend tells you the truth.'] },

{ id: 't-b1-2', ch: 'k-b1-2', level: 'B1', kind: 'Știre', title: 'The honest burglar',
  en: `Police in the town of Bath are looking for a very unusual burglar. Last Tuesday night, a man broke into a small bookshop in the city centre. When the owner, Mr David Price, arrived the next morning, he found that the back window had been broken and that someone had moved several books.
"At first I was shocked," Mr Price told reporters. "I checked the cash register immediately, but nothing had been taken. The money was all there." Then he noticed a note on the counter. The burglar had written: "Sorry about the window. It was raining and I had nowhere to sleep. I read two of your books — they were great. Here is twenty pounds for the glass."
Next to the note there was a twenty-pound note and a cup of tea, which the man had made in the small kitchen. According to the police, the CCTV camera shows a young man in a dark jacket. He was reading in an armchair for most of the night and left at about five o'clock in the morning.
Mr Price has decided not to make a complaint. "I don't think he's a criminal," he said. "He's someone who needs help. If he comes back, I'd like to offer him a job." Local charities say they will try to find the man and help him.`,
  ro: `Poliția din orașul Bath caută un spărgător foarte neobișnuit. Marțea trecută noaptea, un bărbat a intrat prin efracție într-o mică librărie din centrul orașului. Când proprietarul, domnul David Price, a ajuns a doua zi dimineață, a descoperit că geamul din spate fusese spart și că cineva mutase mai multe cărți.
„La început am fost șocat”, le-a spus domnul Price reporterilor. „Am verificat imediat casa de marcat, dar nu se luase nimic. Toți banii erau acolo.” Apoi a observat un bilet pe tejghea. Spărgătorul scrisese: „Scuze pentru geam. Ploua și n-aveam unde să dorm. Am citit două dintre cărțile dumneavoastră — au fost grozave. Aici sunt douăzeci de lire pentru geam.”
Lângă bilet era o bancnotă de douăzeci de lire și o cană de ceai, pe care bărbatul și-o făcuse în bucătăria mică. Potrivit poliției, camera de supraveghere arată un tânăr într-o geacă închisă la culoare. A citit într-un fotoliu cea mai mare parte a nopții și a plecat pe la cinci dimineața.
Domnul Price a hotărât să nu depună plângere. „Nu cred că e un infractor”, a spus el. „E cineva care are nevoie de ajutor. Dacă se întoarce, aș vrea să-i ofer un loc de muncă.” Organizațiile caritabile locale spun că vor încerca să-l găsească pe bărbat și să-l ajute.`,
  q: [
    ['tf', 'The burglar stole some money from the shop.', 'Spărgătorul a furat niște bani din magazin.', false],
    ['mc', 'Why did the man go into the shop?', 'De ce a intrat bărbatul în magazin?', ['He needed somewhere to sleep.', 'He wanted to steal books.', 'He was looking for a job.']],
    ['mc', 'What did the man leave next to the note?', 'Ce a lăsat bărbatul lângă bilet?', ['money and a cup of tea', 'two books', 'his dark jacket']],
    ['tf', 'The man left the shop early in the morning.', 'Bărbatul a plecat din magazin dis-de-dimineață.', true],
    ['tf', 'Mr Price wants the police to arrest the man.', 'Domnul Price vrea ca poliția să-l aresteze pe bărbat.', false],
  ],
  dict: ['I checked the cash register immediately, but nothing had been taken.', 'He was reading in an armchair for most of the night and left at about five o\'clock in the morning.', 'If he comes back, I\'d like to offer him a job.'] },

{ id: 't-b1-3', ch: 'k-b1-3', level: 'B1', kind: 'Blog', title: 'From city flat to village life',
  en: `A year ago, my partner and I made a big decision. We left our tiny flat in central London and moved to a village in Wales. People thought we were crazy. "You'll be bored in a month," my brother said.
In London I used to spend almost two hours a day commuting. I would leave home at seven, sit on a crowded train and get back after dark. We paid more than half our income in rent, and we hardly ever saw our friends because everyone was too busy.
Now our lifestyle is completely different. We rent a small house with a garden for less than we paid for the flat. I work from home three days a week, and on the other days I drive to the office in Cardiff. The roads are so quiet that the journey only takes forty minutes.
Of course, not everything has been easy. It took me months to get used to the silence at night, and there is only one shop in the village, which closes at six. We also had to get used to the rain — it rains a lot in Wales!
But the community here is wonderful. Our neighbours brought us a cake on the day we moved in, and I've joined the village choir. As soon as the summer comes, we're planning to grow our own vegetables. Do I miss London? Sometimes. Would I go back? Not for a long time.`,
  ro: `Acum un an, partenera mea și cu mine am luat o decizie importantă. Am plecat din apartamentul nostru minuscul din centrul Londrei și ne-am mutat într-un sat din Țara Galilor. Lumea credea că suntem nebuni. „O să vă plictisiți într-o lună”, a zis fratele meu.
În Londra obișnuiam să pierd aproape două ore pe zi cu naveta. Plecam de acasă la șapte, stăteam într-un tren aglomerat și mă întorceam după ce se întuneca. Dădeam pe chirie mai mult de jumătate din venit și aproape niciodată nu ne vedeam prietenii, pentru că toată lumea era prea ocupată.
Acum stilul nostru de viață e complet diferit. Închiriem o căsuță cu grădină pe mai puțin decât plăteam pentru apartament. Lucrez de acasă trei zile pe săptămână, iar în celelalte zile merg cu mașina la birou în Cardiff. Drumurile sunt atât de liniștite încât călătoria durează doar patruzeci de minute.
Desigur, nu totul a fost ușor. Mi-au trebuit luni întregi să mă obișnuiesc cu liniștea de noaptea, iar în sat e un singur magazin, care se închide la șase. A trebuit să ne obișnuim și cu ploaia — plouă mult în Țara Galilor!
Dar comunitatea de aici e minunată. Vecinii ne-au adus un tort chiar în ziua în care ne-am mutat, iar eu am intrat în corul satului. Imediat ce vine vara, plănuim să ne cultivăm propriile legume. Îmi lipsește Londra? Uneori. M-aș întoarce? Nu prea curând.`,
  q: [
    ['mc', 'How long did the writer use to spend commuting every day in London?', 'Cât timp pierdea autorul cu naveta în fiecare zi la Londra?', ['almost two hours', 'forty minutes', 'half an hour']],
    ['tf', 'Their house in Wales is more expensive than the London flat.', 'Casa din Țara Galilor e mai scumpă decât apartamentul din Londra.', false],
    ['tf', 'The writer goes to the office in Cardiff every day.', 'Autorul merge în fiecare zi la biroul din Cardiff.', false],
    ['mc', 'What was difficult to get used to?', 'Cu ce a fost greu să se obișnuiască?', ['the silence at night', 'the traffic', 'the neighbours']],
    ['tf', 'The writer wants to move back to London soon.', 'Autorul vrea să se mute înapoi la Londra curând.', false],
  ],
  dict: ['In London I used to spend almost two hours a day commuting.', 'It took me months to get used to the silence at night.', 'As soon as the summer comes, we\'re planning to grow our own vegetables.'] },

{ id: 't-b1-4', ch: 'k-b1-4', level: 'B1', kind: 'Interviu', title: 'What would you do with a million?',
  en: `We asked four people in the street: "What would you do if you won a million pounds?"
Aisha, 34, nurse: "Honestly, I'd pay off my mortgage first. Then I'd help my parents — they've worked hard all their lives. I wouldn't stop working, though. I love my job, even if the salary isn't great. Maybe I'd work part-time."
Ben, 19, student: "I'd travel! I've never been outside Europe. I'd start in Japan and then go to South America. I wish I had enough money to do it now. At the moment I can't even afford a ticket to Scotland."
Lucia, 52, shop owner: "I'd invest most of it. If you spend it all, it's gone in a few years. I'd also give some to a children's charity. When I was a child, my family lived in poverty, so I know how important a little help can be."
Tomasz, 41, taxi driver: "To be honest, I'm not sure it would make me happier. I know people who have a lot of money and they're miserable. But I wish I didn't have to work twelve hours a day. If I had more free time, I'd spend it with my kids. That's worth more than a million."`,
  ro: `Am întrebat patru oameni pe stradă: „Ce ați face dacă ați câștiga un milion de lire?”
Aisha, 34 de ani, asistentă medicală: „Sincer, mai întâi mi-aș plăti creditul ipotecar. Apoi mi-aș ajuta părinții — au muncit din greu toată viața. N-aș renunța la muncă, totuși. Îmi iubesc meseria, chiar dacă salariul nu e grozav. Poate aș lucra cu jumătate de normă.”
Ben, 19 ani, student: „Aș călători! N-am fost niciodată în afara Europei. Aș începe cu Japonia și apoi aș merge în America de Sud. Aș vrea să am destui bani s-o fac acum. Momentan nu-mi permit nici măcar un bilet până în Scoția.”
Lucia, 52 de ani, proprietară de magazin: „Aș investi cea mai mare parte. Dacă îi cheltui pe toți, se duc în câțiva ani. Aș da și o parte unei organizații caritabile pentru copii. Când eram mică, familia mea trăia în sărăcie, așa că știu cât de important poate fi un mic ajutor.”
Tomasz, 41 de ani, taximetrist: „Sincer să fiu, nu sunt sigur că m-ar face mai fericit. Cunosc oameni care au mulți bani și sunt nefericiți. Dar aș vrea să nu trebuiască să lucrez douăsprezece ore pe zi. Dacă aș avea mai mult timp liber, l-aș petrece cu copiii mei. Asta valorează mai mult decât un milion.”`,
  q: [
    ['mc', 'What would Aisha do first?', 'Ce ar face Aisha mai întâi?', ['pay off her mortgage', 'stop working', 'travel to Japan']],
    ['tf', 'Ben has travelled outside Europe before.', 'Ben a mai călătorit în afara Europei.', false],
    ['mc', 'Why would Lucia give money to a children\'s charity?', 'De ce ar dona Lucia bani unei organizații pentru copii?', ['Her family was poor when she was young.', 'She has no children.', 'She works for a charity.']],
    ['tf', 'Tomasz thinks money always makes people happy.', 'Tomasz crede că banii îi fac mereu pe oameni fericiți.', false],
    ['tf', 'Tomasz would like to spend more time with his children.', 'Tomasz ar vrea să petreacă mai mult timp cu copiii lui.', true],
  ],
  dict: ['I wish I had enough money to do it now.', 'If you spend it all, it\'s gone in a few years.', 'If I had more free time, I\'d spend it with my kids.'] },

{ id: 't-b1-5', ch: 'k-b1-5', level: 'B1', kind: 'E-mail', title: 'How was the interview?',
  en: `Hi Rosa,
You asked me how my job interview went, so here's the whole story!
I arrived twenty minutes early, which was a good idea because the office was really hard to find. There were three people on the interview panel: the head of the department, a woman from human resources and a young developer called Kenji.
First, they asked me why I wanted to leave my current job. I told them that I enjoyed it but that I wanted more responsibility. Then the head of department asked if I had ever been in charge of a team. I said I hadn't, but I explained that I had trained two new colleagues last year. I think she liked that answer.
The hardest part was a practical task. Kenji gave me a problem and told me to solve it in fifteen minutes. I was so nervous that my hands were shaking! I didn't finish, but I explained what I would do next.
At the end, they asked me whether I had any questions. I asked about working from home and about training. They said they would contact all the candidates by Friday.
Well, they called this morning — I got the job! They told me I could start next month. I'm thrilled! Let's celebrate this weekend.
Love,
Mei`,
  ro: `Bună, Rosa,
M-ai întrebat cum a mers interviul de angajare, așa că iată toată povestea!
Am ajuns cu douăzeci de minute mai devreme, ceea ce a fost o idee bună, pentru că biroul era foarte greu de găsit. În comisie erau trei persoane: șefa departamentului, o femeie de la resurse umane și un tânăr programator pe nume Kenji.
Mai întâi m-au întrebat de ce vreau să plec de la actualul loc de muncă. Le-am spus că îmi place, dar că vreau mai multă responsabilitate. Apoi șefa departamentului m-a întrebat dacă am condus vreodată o echipă. Am spus că nu, dar am explicat că anul trecut am pregătit doi colegi noi. Cred că i-a plăcut răspunsul.
Cea mai grea parte a fost o sarcină practică. Kenji mi-a dat o problemă și mi-a spus s-o rezolv în cincisprezece minute. Aveam atâtea emoții că îmi tremurau mâinile! N-am terminat, dar am explicat ce aș face mai departe.
La final, m-au întrebat dacă am întrebări. Am întrebat despre lucrul de acasă și despre cursuri. Au spus că îi vor contacta pe toți candidații până vineri.
Ei bine, m-au sunat azi-dimineață — am primit jobul! Mi-au spus că pot începe luna viitoare. Sunt în culmea fericirii! Hai să sărbătorim weekendul ăsta.
Cu drag,
Mei`,
  q: [
    ['tf', 'Mei arrived late for the interview.', 'Mei a întârziat la interviu.', false],
    ['mc', 'Why does Mei want to change jobs?', 'De ce vrea Mei să-și schimbe jobul?', ['She wants more responsibility.', 'She doesn\'t like her colleagues.', 'She wants a higher salary.']],
    ['tf', 'Mei had already been in charge of a team.', 'Mei mai condusese o echipă.', false],
    ['mc', 'What happened in the practical task?', 'Ce s-a întâmplat la sarcina practică?', ['She didn\'t finish it.', 'She finished it in ten minutes.', 'Kenji helped her.']],
    ['tf', 'The company called Mei before Friday.', 'Firma a sunat-o pe Mei înainte de vineri.', true],
  ],
  dict: ['Then the head of department asked if I had ever been in charge of a team.', 'Kenji gave me a problem and told me to solve it in fifteen minutes.', 'They told me I could start next month.'] },

{ id: 't-b1-6', ch: 'k-b1-6', level: 'B1', kind: 'Articol', title: 'The town that produces its own energy',
  en: `Twenty years ago, the small town of Feldheim in Germany was like hundreds of other villages: it bought its electricity and heating from big energy companies. Today, it produces all its own energy, and it has become famous all over the world.
It all started in 1995, when a young engineering student put up the first wind turbines in the fields near the town. Since then, more than fifty turbines have been built. Solar panels have also been installed, and a special plant turns waste from the local farms into gas, which is used to heat the houses.
The project wasn't cheap. Each family had to pay about three thousand euros to join the local energy network. However, the result has been worth it. Families now pay much less for electricity than people in the rest of the country, and the energy is completely renewable. As a result, the town's carbon footprint is tiny.
Every year, thousands of visitors from countries such as Japan, South Korea and the United States come to Feldheim to find out how it is done. "People can't believe that a village of a hundred and thirty people can do this," says one of the guides. "But if a small town can do it, so can bigger cities."
Scientists believe that projects like this could help to fight climate change. If more communities produced their own clean energy, they say, we would burn far less fuel.`,
  ro: `Acum douăzeci de ani, micul oraș Feldheim din Germania era ca sute de alte sate: își cumpăra electricitatea și încălzirea de la marile companii de energie. Azi își produce singur toată energia și a devenit celebru în toată lumea.
Totul a început în 1995, când un tânăr student la inginerie a montat primele turbine eoliene pe câmpurile de lângă oraș. De atunci, au fost construite peste cincizeci de turbine. Au fost instalate și panouri solare, iar o instalație specială transformă deșeurile de la fermele locale în gaz, care e folosit la încălzirea caselor.
Proiectul n-a fost ieftin. Fiecare familie a trebuit să plătească vreo trei mii de euro ca să intre în rețeaua locală de energie. Totuși, rezultatul a meritat. Familiile plătesc acum mult mai puțin pe electricitate decât oamenii din restul țării, iar energia e complet regenerabilă. Drept urmare, amprenta de carbon a orașului e minusculă.
În fiecare an, mii de vizitatori din țări precum Japonia, Coreea de Sud și Statele Unite vin la Feldheim ca să afle cum se face. „Oamenilor nu le vine să creadă că un sat de o sută treizeci de oameni poate face asta”, spune unul dintre ghizi. „Dar dacă un oraș mic poate, pot și orașele mai mari.”
Oamenii de știință cred că astfel de proiecte ar putea ajuta la combaterea schimbărilor climatice. Dacă mai multe comunități și-ar produce singure energia curată, spun ei, am arde mult mai puțin combustibil.`,
  q: [
    ['mc', 'Who built the first wind turbines?', 'Cine a construit primele turbine eoliene?', ['a young student', 'a big energy company', 'the German government']],
    ['tf', 'The town gets energy from the wind, the sun and farm waste.', 'Orașul obține energie din vânt, soare și deșeuri de la ferme.', true],
    ['tf', 'Joining the network was free for families.', 'Intrarea în rețea a fost gratuită pentru familii.', false],
    ['mc', 'How many people live in Feldheim?', 'Câți oameni locuiesc în Feldheim?', ['about 130', 'about 3,000', 'about 50']],
    ['tf', 'Electricity in Feldheim is more expensive than in the rest of Germany.', 'Electricitatea din Feldheim e mai scumpă decât în restul Germaniei.', false],
  ],
  dict: ['Since then, more than fifty turbines have been built.', 'However, the result has been worth it.', 'If more communities produced their own clean energy, they say, we would burn far less fuel.'] },

{ id: 't-b1-7', ch: 'k-b1-7', level: 'B1', kind: 'Recenzie', title: 'A weekend in New Orleans',
  en: `★★★★☆ "Amazing city — but book early!"
My husband and I spent a long weekend in New Orleans in March, and it was one of the best trips we've ever had. The city has a culture that you won't find anywhere else in the United States: a mix of French, Spanish, African and Caribbean traditions that you can hear in the music and taste in the food.
We arrived on a Friday evening and went straight to Frenchman Street, where there is live jazz in almost every bar. You don't need tickets — you just walk in. On Saturday we went on a guided tour of the old French Quarter. Our guide, a retired history teacher, knew a legend about every building. In the afternoon we took a boat trip on the Mississippi, and the scenery was beautiful.
The food deserves its own review. Don't leave without trying gumbo, a thick spicy soup, and beignets, which are hot doughnuts covered in sugar. We had them for breakfast every day!
So why only four stars? Our hotel. Because we had booked so late, the only room available was far from the centre and quite expensive. If we had booked a few months earlier, we would have stayed in the French Quarter and saved a lot of money on taxis. Also, if we'd known how hot and humid it gets, we would have packed lighter clothes.
Would we go back? Definitely — perhaps for the Mardi Gras festival next time, wouldn't that be fun?`,
  ro: `★★★★☆ „Oraș uimitor — dar rezervați din timp!”
Soțul meu și cu mine am petrecut un weekend prelungit în New Orleans în martie și a fost una dintre cele mai bune călătorii pe care le-am făcut vreodată. Orașul are o cultură pe care n-o găsești nicăieri altundeva în Statele Unite: un amestec de tradiții franceze, spaniole, africane și caraibiene, pe care le auzi în muzică și le guști în mâncare.
Am ajuns într-o vineri seara și am mers direct pe Frenchman Street, unde e jazz live aproape în fiecare bar. Nu-ți trebuie bilete — pur și simplu intri. Sâmbătă am făcut un tur cu ghid prin vechiul Cartier Francez. Ghidul nostru, un profesor de istorie pensionar, știa o legendă despre fiecare clădire. După-amiază am făcut o plimbare cu vaporul pe Mississippi, iar peisajul a fost superb.
Mâncarea merită o recenzie separată. Nu plecați fără să încercați gumbo, o supă groasă și picantă, și beignets, gogoși calde acoperite cu zahăr. Le-am mâncat la micul dejun în fiecare zi!
Atunci de ce doar patru stele? Din cauza hotelului. Pentru că rezervaserăm atât de târziu, singura cameră disponibilă era departe de centru și destul de scumpă. Dacă am fi rezervat cu câteva luni mai devreme, am fi stat în Cartierul Francez și am fi economisit mulți bani pe taxiuri. De asemenea, dacă am fi știut cât de cald și umed e, ne-am fi luat haine mai subțiri.
Ne-am întoarce? Sigur — poate data viitoare la festivalul Mardi Gras, n-ar fi distractiv?`,
  q: [
    ['tf', 'You need to buy tickets to hear jazz on Frenchman Street.', 'Trebuie să cumperi bilete ca să asculți jazz pe Frenchman Street.', false],
    ['mc', 'Who was their guide?', 'Cine le-a fost ghid?', ['a retired history teacher', 'a jazz musician', 'a hotel manager']],
    ['mc', 'What are beignets?', 'Ce sunt beignets?', ['hot doughnuts with sugar', 'a spicy soup', 'a kind of fish']],
    ['tf', 'Their hotel was in the French Quarter.', 'Hotelul lor era în Cartierul Francez.', false],
    ['mc', 'Why did they only give four stars?', 'De ce au dat doar patru stele?', ['because of the hotel', 'because of the food', 'because of the weather in March']],
  ],
  dict: ['On Saturday we went on a guided tour of the old French Quarter.', 'Don\'t leave without trying gumbo, a thick spicy soup.', 'If we had booked a few months earlier, we would have stayed in the French Quarter.'] },

{ id: 't-b1-8', ch: 'k-b1-8', level: 'B1', kind: 'Dialog', title: 'At the walk-in clinic',
  en: `Doctor: Good morning. Please sit down. What seems to be the problem?
Patient: Well, I fell over while I was running in the park on Sunday. My ankle has been really painful since then, and it's very swollen.
Doctor: Let me have a look. Can you move your foot? Does this hurt?
Patient: Ouch! Yes, that hurts a lot.
Doctor: Hmm. It's very swollen and there's a big bruise. It might be broken, but I think it's more likely that you've sprained it. Did you put any ice on it?
Patient: No, I didn't. I just went home and lay on the sofa. I thought it would get better on its own.
Doctor: You should have put ice on it straight away — it helps to reduce the swelling. And you shouldn't have walked on it for two days. You must have been in a lot of pain.
Patient: I was. I couldn't sleep last night.
Doctor: OK. I'll send you for an X-ray, just to be sure. If it isn't broken, you'll need to rest it for at least two weeks. I'll also give you a prescription for some painkillers.
Patient: Are there any side effects?
Doctor: Some people feel a bit sleepy, so don't drive after you take them. And no running for a while!
Patient: Don't worry. I've learnt my lesson.`,
  ro: `Doctorul: Bună dimineața. Luați loc, vă rog. Care pare să fie problema?
Pacientul: Păi, am căzut în timp ce alergam prin parc duminică. De atunci glezna mă doare foarte tare și e foarte umflată.
Doctorul: Să mă uit. Puteți mișca laba piciorului? Vă doare aici?
Pacientul: Au! Da, mă doare tare.
Doctorul: Hmm. E foarte umflată și aveți o vânătaie mare. S-ar putea să fie ruptă, dar cred că mai probabil v-ați scrântit-o. Ați pus gheață pe ea?
Pacientul: Nu. M-am dus acasă și m-am întins pe canapea. Credeam că o să-mi treacă de la sine.
Doctorul: Ar fi trebuit să puneți gheață imediat — ajută la reducerea umflăturii. Și n-ar fi trebuit să mergeți pe ea două zile. Probabil v-a durut foarte tare.
Pacientul: Da. N-am putut dormi azi-noapte.
Doctorul: Bine. Vă trimit la o radiografie, ca să fim siguri. Dacă nu e ruptă, va trebui s-o odihniți cel puțin două săptămâni. Vă dau și o rețetă pentru niște calmante.
Pacientul: Au efecte secundare?
Doctorul: Unii oameni se simt puțin somnoroși, așa că nu conduceți după ce le luați. Și fără alergat o vreme!
Pacientul: Nu vă faceți griji. Am învățat lecția.`,
  q: [
    ['mc', 'How did the patient hurt his ankle?', 'Cum s-a lovit pacientul la gleznă?', ['He fell while running.', 'He fell down the stairs.', 'He was playing football.']],
    ['tf', 'The patient put ice on his ankle immediately.', 'Pacientul a pus imediat gheață pe gleznă.', false],
    ['tf', 'The doctor is sure the ankle is broken.', 'Doctorul e sigur că glezna e ruptă.', false],
    ['mc', 'What is a possible side effect of the painkillers?', 'Care e un posibil efect secundar al calmantelor?', ['feeling sleepy', 'a headache', 'a swollen face']],
    ['tf', 'If the ankle isn\'t broken, he must rest it for at least two weeks.', 'Dacă glezna nu e ruptă, trebuie s-o odihnească cel puțin două săptămâni.', true],
  ],
  dict: ['My ankle has been really painful since then, and it\'s very swollen.', 'You should have put ice on it straight away.', 'I\'ll also give you a prescription for some painkillers.'] },

{ id: 't-b1-9', ch: 'k-b1-9', level: 'B1', kind: 'Mesaje', title: 'Team chat: the release',
  en: `Priya (team leader): Morning, everyone! Quick update before the stand-up. Is the new release still on track for Friday?
Daniel: Mostly. I've finished the login feature and I've fixed the two bugs that the testers found yesterday. But there's a problem with the payment page.
Priya: What kind of problem?
Daniel: The app crashes when users try to pay by card on older phones. I've been debugging it all morning. I think it's the new library we installed last week.
Hiro: That makes sense. We had the same problem on another project. Have you tried going back to the old version of the library?
Daniel: Not yet — good idea. I'll try that after the stand-up.
Priya: OK. Hiro, could you review Daniel's changes when he's done? And remember to back up the database before anyone deploys anything. I don't want to lose any customer data like last time!
Hiro: Will do. By the way, the security team says we need to install a security patch on the server before the release.
Priya: Right. I'll ask them to do it today. Daniel, how long do you think the fix will take?
Daniel: If the old library works, about two hours. If not, I'd estimate a day or two.
Priya: Fine. Let's decide at the stand-up whether we move the release to Monday. Thanks, both!`,
  ro: `Priya (șefa echipei): Bună dimineața tuturor! O actualizare rapidă înainte de ședința zilnică. Mai e noua versiune în grafic pentru vineri?
Daniel: În mare parte. Am terminat funcția de autentificare și am rezolvat cele două buguri găsite ieri de testeri. Dar e o problemă la pagina de plată.
Priya: Ce fel de problemă?
Daniel: Aplicația se blochează când utilizatorii încearcă să plătească cu cardul pe telefoane mai vechi. Am depanat-o toată dimineața. Cred că e de la biblioteca nouă pe care am instalat-o săptămâna trecută.
Hiro: Are sens. Am avut aceeași problemă la alt proiect. Ai încercat să revii la versiunea veche a bibliotecii?
Daniel: Încă nu — bună idee. Încerc după ședință.
Priya: Bine. Hiro, ai putea revizui modificările lui Daniel când termină? Și nu uitați să faceți copie de rezervă a bazei de date înainte să pună cineva ceva în producție. Nu vreau să pierdem date ale clienților ca data trecută!
Hiro: Așa fac. Apropo, echipa de securitate spune că trebuie să instalăm o corecție de securitate pe server înainte de lansare.
Priya: Corect. Le cer s-o facă azi. Daniel, cât crezi că va dura corectura?
Daniel: Dacă merge biblioteca veche, vreo două ore. Dacă nu, aș estima o zi sau două.
Priya: În regulă. Hotărâm la ședință dacă mutăm lansarea pe luni. Mulțumesc amândurora!`,
  q: [
    ['tf', 'Daniel has finished the login feature.', 'Daniel a terminat funcția de autentificare.', true],
    ['mc', 'When does the app crash?', 'Când se blochează aplicația?', ['when people pay by card on older phones', 'when people log in', 'when the server is updated']],
    ['mc', 'What does Hiro suggest?', 'Ce sugerează Hiro?', ['using the old version of the library', 'buying new phones', 'deleting the payment page']],
    ['tf', 'Priya wants a backup of the database before anything is deployed.', 'Priya vrea o copie de rezervă a bazei de date înainte să fie lansat ceva.', true],
    ['tf', 'They have already decided to move the release to Monday.', 'Au hotărât deja să mute lansarea pe luni.', false],
  ],
  dict: ['I\'ve been debugging it all morning.', 'Remember to back up the database before anyone deploys anything.', 'If the old library works, about two hours.'] },

{ id: 't-b1-10', ch: 'k-b1-10', level: 'B1', kind: 'Articol de opinie', title: 'Should we trust the news on our phones?',
  en: `A recent survey found that more than half of people under twenty-five get most of their news from social media rather than from newspapers or television. Is this a problem?
On the one hand, there are some clear advantages. News on social media is fast: you can read about an event as soon as it happens, often from people who are actually there. It is also free, and it gives a voice to people who are not usually heard in the traditional press.
On the other hand, social media has a serious problem with accuracy. Anyone can publish anything, and nobody checks it. Fake news, which is often more exciting than the truth, spreads much faster than real news. Moreover, the apps show us stories that are similar to what we have already liked, so we rarely see opinions that are different from our own.
Although many people know this, they still share stories without reading them. In one study, six out of ten people admitted that they had shared an article after reading only the headline.
So what should we do? In my opinion, we don't need to stop using social media for news, but we need to be more careful. Before you share a story, check the source. Is it a newspaper or website that you know? Have other reliable sources reported the same thing? It only takes a minute, and it could stop a lie from spreading.`,
  ro: `Un sondaj recent a arătat că mai mult de jumătate dintre oamenii sub douăzeci și cinci de ani își iau majoritatea știrilor de pe rețelele sociale, nu din ziare sau de la televizor. E o problemă?
Pe de o parte, există câteva avantaje clare. Știrile de pe rețelele sociale sunt rapide: poți citi despre un eveniment imediat ce se întâmplă, adesea de la oameni care sunt chiar acolo. Sunt și gratuite și dau o voce oamenilor care de obicei nu sunt auziți în presa tradițională.
Pe de altă parte, rețelele sociale au o problemă serioasă cu exactitatea. Oricine poate publica orice, și nimeni nu verifică. Știrile false, care sunt adesea mai palpitante decât adevărul, se răspândesc mult mai repede decât știrile reale. Mai mult, aplicațiile ne arată povești asemănătoare cu ce ne-a plăcut deja, așa că rareori vedem păreri diferite de ale noastre.
Deși mulți oameni știu asta, tot distribuie povești fără să le citească. Într-un studiu, șase din zece oameni au recunoscut că au distribuit un articol după ce au citit doar titlul.
Deci ce ar trebui să facem? După părerea mea, nu trebuie să încetăm să folosim rețelele sociale pentru știri, dar trebuie să fim mai atenți. Înainte să distribui o poveste, verifică sursa. E un ziar sau un site pe care îl cunoști? Au relatat același lucru și alte surse de încredere? Durează doar un minut și ar putea opri răspândirea unei minciuni.`,
  q: [
    ['mc', 'Where do most young people get their news, according to the survey?', 'De unde își iau majoritatea tinerilor știrile, potrivit sondajului?', ['social media', 'newspapers', 'television']],
    ['tf', 'The writer thinks social media has no advantages for news.', 'Autorul crede că rețelele sociale n-au niciun avantaj pentru știri.', false],
    ['tf', 'Fake news spreads more slowly than real news.', 'Știrile false se răspândesc mai încet decât cele reale.', false],
    ['mc', 'What did six out of ten people admit?', 'Ce au recunoscut șase din zece oameni?', ['sharing an article after reading only the headline', 'never reading the news', 'writing fake news']],
    ['mc', 'What does the writer advise?', 'Ce sfătuiește autorul?', ['checking the source before sharing', 'deleting social media apps', 'reading only newspapers']],
  ],
  dict: ['On the one hand, there are some clear advantages.', 'Fake news, which is often more exciting than the truth, spreads much faster than real news.', 'Before you share a story, check the source.'] },
];
