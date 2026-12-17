// Simulare B2 First (Cambridge English) — Reading, Listening, Use of English, Writing
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze', WF = 'Word formation', KW = 'Key word transformation';
const OCQ = 'Completează cu UN cuvânt: ', WFQ = 'Formează cuvântul potrivit din cel cu majuscule: ', KWQ = 'Transformă propoziția folosind cuvântul dat, fără să-l schimbi (2–5 cuvinte):<br>';

export default {
  name: 'B2 First', mins: 90, plays: 2,
  reading: [
    { id: 'x-b2-r1', level: 'B2', kind: 'Articol (Reading Part 5)', title: 'In praise of boredom',
      en: `Can you remember the last time you were truly bored? For many of us, the answer is probably no. The moment we have to wait for a bus or {stand in a queue|stand in line}, we reach for our phones. According to one recent survey, the average adult checks their phone more than ninety times a day, often simply to avoid a few seconds of doing nothing.
Yet a growing number of psychologists believe that boredom, far from being a waste of time, is actually good for us. Dr Helen Brandt, who has been studying the subject for over a decade, argues that it plays an important role in creativity. In one of her experiments, participants were asked to copy names from a long list for fifteen minutes, a deliberately dull task. Afterwards, they were asked to think of as many uses as possible for a pair of plastic cups. Those who had done the boring task came up with significantly more ideas than a group who had not.
The explanation, Brandt suggests, is that when our minds have nothing to focus on, they begin to wander. This daydreaming allows us to make unexpected connections between ideas, which is the basis of creative thinking. "When we fill every empty moment with information," she says, "we take away the space our brains need to process it."
Not everyone is convinced. Some researchers point out that chronic boredom has been linked to depression and unhealthy habits such as overeating. There is, they argue, a big difference between a few minutes of mental rest and long periods of feeling that life has no purpose.
Brandt accepts this distinction, but she still recommends that we allow ourselves to be bored occasionally. Her advice is simple: leave your phone in your pocket on your next train journey and look out of the window instead. "You might be surprised," she says, "at where your mind takes you."`,
      ro: `Îți amintești ultima dată când te-ai plictisit cu adevărat? Pentru mulți dintre noi, răspunsul e probabil nu. În clipa în care trebuie să așteptăm autobuzul sau să stăm la coadă, scoatem telefonul. Potrivit unui sondaj recent, adultul mediu își verifică telefonul de peste nouăzeci de ori pe zi, adesea doar ca să evite câteva secunde în care nu face nimic.
Totuși, tot mai mulți psihologi cred că plictiseala, departe de a fi o pierdere de timp, ne face de fapt bine. Dr. Helen Brandt, care studiază subiectul de peste un deceniu, susține că are un rol important în creativitate. Într-unul dintre experimentele ei, participanții au fost rugați să copieze nume dintr-o listă lungă timp de cincisprezece minute, o sarcină intenționat plictisitoare. Apoi au fost rugați să găsească cât mai multe utilizări pentru o pereche de pahare de plastic. Cei care făcuseră sarcina plictisitoare au avut semnificativ mai multe idei decât un grup care nu o făcuse.
Explicația, sugerează Brandt, e că atunci când mintea nu are pe ce să se concentreze, începe să rătăcească. Visarea cu ochii deschiși ne permite să facem legături neașteptate între idei, iar asta stă la baza gândirii creative. „Când umplem fiecare clipă goală cu informații”, spune ea, „luăm spațiul de care creierul are nevoie ca să le proceseze.”
Nu toată lumea e convinsă. Unii cercetători subliniază că plictiseala cronică a fost asociată cu depresia și cu obiceiuri nesănătoase, precum mâncatul în exces. Există, susțin ei, o mare diferență între câteva minute de odihnă mintală și perioade lungi în care simți că viața nu are niciun rost.
Brandt acceptă această distincție, dar tot recomandă să ne permitem din când în când să ne plictisim. Sfatul ei e simplu: data viitoare când mergi cu trenul, lasă telefonul în buzunar și uită-te pe fereastră. „S-ar putea să fii surprins”, spune ea, „de locurile în care te duce mintea.”`,
      q: [
        ['mc', 'What does the writer say about people waiting for a bus?', 'Ce spune autorul despre oamenii care așteaptă autobuzul?', ['They usually look at their phones.', 'They enjoy doing nothing.', 'They often feel bored and angry.']],
        ['mc', 'In the experiment, what did participants do after the boring task?', 'În experiment, ce au făcut participanții după sarcina plictisitoare?', ['They thought of uses for plastic cups.', 'They copied more names.', 'They described their feelings.']],
        ['tf', 'People who did the dull task produced fewer ideas.', 'Cei care au făcut sarcina plictisitoare au avut mai puține idei.', false],
        ['mc', 'According to Brandt, why does boredom help creativity?', 'Potrivit lui Brandt, de ce ajută plictiseala creativitatea?', ['A wandering mind connects ideas in new ways.', 'It makes people work faster.', 'It reduces stress.']],
        ['tf', 'Some researchers link long-term boredom to health problems.', 'Unii cercetători asociază plictiseala de lungă durată cu probleme de sănătate.', true],
        ['mc', 'What does Brandt suggest doing on a train?', 'Ce sugerează Brandt să facem în tren?', ['looking out of the window', 'reading a book', 'checking messages less often']],
      ] },
    { id: 'x-b2-r2', level: 'B2', kind: 'Texte multiple (Reading Part 7)', title: 'Working from home: four views',
      en: `Four people describe their experience of working from home.
Kenji, software developer, Osaka: I was delighted when my company let us work from home permanently. I'd been spending nearly three hours a day commuting, and suddenly I had all that time back. The downside is that I find it hard to switch off. My laptop is always there, and I often end up answering emails at midnight.
Fatima, accountant, Birmingham: At first I hated it. I live alone, and I missed the chats with colleagues over coffee. What saved me was joining a co-working space two days a week. It isn't free, but being around other people has made a huge difference to my mood.
Carlos, graphic designer, Mexico City: Honestly, I'm more productive at home than I ever was in the office. There are no interruptions, and I can work when I have the most energy, which for me is early in the morning. My manager was {sceptical|skeptical}, but my results have convinced her.
Ingrid, teacher, Oslo: I only worked from home during the pandemic, and I wouldn't want to do it again. Teaching through a screen was exhausting, and I could see that many of my students were struggling. Some jobs simply need people to be in the same room.`,
      ro: `Patru oameni își descriu experiența muncii de acasă.
Kenji, programator, Osaka: Am fost încântat când compania ne-a lăsat să lucrăm de acasă permanent. Petreceam aproape trei ore pe zi pe drum spre și de la serviciu, și dintr-odată am recâștigat tot timpul ăsta. Partea proastă e că îmi vine greu să mă deconectez. Laptopul e mereu acolo și ajung adesea să răspund la e-mailuri la miezul nopții.
Fatima, contabilă, Birmingham: La început am urât-o. Locuiesc singură și îmi lipseau discuțiile cu colegii la o cafea. M-a salvat faptul că m-am înscris la un spațiu de co-working două zile pe săptămână. Nu e gratuit, dar faptul că sunt printre oameni a contat enorm pentru starea mea.
Carlos, designer grafic, Ciudad de México: Sincer, sunt mai productiv acasă decât am fost vreodată la birou. Nu sunt întreruperi și pot lucra când am cea mai multă energie, adică, pentru mine, dimineața devreme. Șefa mea a fost sceptică, dar rezultatele mele au convins-o.
Ingrid, profesoară, Oslo: Am lucrat de acasă doar în timpul pandemiei și n-aș vrea s-o mai fac. Să predai printr-un ecran era epuizant și vedeam că mulți dintre elevii mei se chinuiau. Unele meserii pur și simplu cer ca oamenii să fie în aceeași încăpere.`,
      q: [
        ['mc', 'Who pays to work somewhere outside their home?', 'Cine plătește ca să lucreze altundeva decât acasă?', ['Fatima', 'Kenji', 'Carlos']],
        ['mc', 'Who finds it difficult to stop working in the evening?', 'Cui îi e greu să se oprească din lucru seara?', ['Kenji', 'Ingrid', 'Fatima']],
        ['mc', 'Whose manager had doubts at first?', 'Al cui șef a avut îndoieli la început?', ['Carlos', 'Kenji', 'Fatima']],
        ['mc', 'Who believes their job cannot be done well from home?', 'Cine crede că meseria lui nu poate fi făcută bine de acasă?', ['Ingrid', 'Carlos', 'Fatima']],
        ['tf', 'Kenji used to spend a long time {travelling|traveling} to work.', 'Kenji petrecea mult timp pe drum spre serviciu.', true],
        ['tf', 'Fatima enjoyed working from home from the beginning.', 'Fatimei i-a plăcut munca de acasă de la început.', false],
      ] },
    { id: 'x-b2-r3', level: 'B2', kind: 'Extras de roman (Reading Part 5)', title: 'The interview',
      en: `Marta had arrived forty minutes early, which, she now {realised|realized}, had been a mistake. Forty minutes was long enough to read the company's website twice, rehearse her answers in the reflection of the {lift|elevator} doors and convince herself that she was completely unqualified for the job.
The receptionist, a young man with an expensive haircut, had offered her a coffee, but she had refused, afraid that her hands would shake. Instead, she sat on the edge of a white leather sofa and watched people hurrying past with laptops under their arms. They all looked as if they knew exactly where they were going.
At ten o'clock precisely, a tall woman in a {grey|gray} suit appeared. "Ms Kowalczyk? I'm Diane Price. Thank you for coming." Her handshake was firm and brief. Marta followed her down a long corridor, trying to remember the opening sentence she had {practised|practiced} all week.
The interview room was smaller than she had expected, and the panel consisted of only two people: Diane and an older man who did not introduce himself and spent most of the time looking out of the window. The questions were exactly the ones Marta had prepared for, and to her surprise she heard herself answering calmly and in detail.
Then, just as she was beginning to relax, the older man turned from the window. "Tell me," he said, "about a time you failed." Marta's mind went blank. She had prepared stories about her successes, but none about failure. After a long pause she told the truth: about the project she had managed badly in her first job, and what she had learned from it.
The man nodded slowly and, for the first time, smiled. Two days later, Diane phoned to offer her the job. "It was your last answer," she explained. "Everyone tells us about their successes. Hardly anyone is honest about their mistakes."`,
      ro: `Marta ajunsese cu patruzeci de minute mai devreme, ceea ce, își dădea seama acum, fusese o greșeală. Patruzeci de minute erau destul cât să citească de două ori site-ul companiei, să-și repete răspunsurile în reflexia ușilor liftului și să se convingă că nu e deloc calificată pentru post.
Recepționerul, un tânăr cu o tunsoare scumpă, îi oferise o cafea, dar ea refuzase, de teamă să nu-i tremure mâinile. În schimb, stătea pe marginea unei canapele de piele albă și privea oamenii care treceau grăbiți cu laptopuri sub braț. Toți arătau de parcă știau exact încotro merg.
Fix la ora zece a apărut o femeie înaltă, într-un costum gri. „Doamna Kowalczyk? Sunt Diane Price. Vă mulțumesc că ați venit.” Strângerea ei de mână a fost fermă și scurtă. Marta a urmat-o pe un coridor lung, încercând să-și amintească fraza de început pe care o exersase toată săptămâna.
Sala de interviu era mai mică decât se așteptase, iar comisia era formată din doar două persoane: Diane și un bărbat mai în vârstă, care nu s-a prezentat și a stat aproape tot timpul cu privirea pe fereastră. Întrebările erau exact cele pentru care se pregătise Marta și, spre surprinderea ei, s-a auzit răspunzând calm și detaliat.
Apoi, tocmai când începea să se relaxeze, bărbatul mai în vârstă s-a întors de la fereastră. „Spuneți-mi”, a zis el, „despre o situație în care ați eșuat.” Mintea Martei s-a golit. Pregătise povești despre succesele ei, dar niciuna despre eșec. După o pauză lungă a spus adevărul: despre proiectul pe care îl gestionase prost la primul ei loc de muncă și ce învățase din asta.
Bărbatul a dat încet din cap și, pentru prima dată, a zâmbit. Două zile mai târziu, Diane a sunat să-i ofere postul. „A fost ultimul răspuns”, i-a explicat. „Toată lumea ne vorbește despre succesele ei. Aproape nimeni nu e sincer în privința greșelilor.”`,
      q: [
        ['mc', 'Why was arriving early a mistake?', 'De ce a fost o greșeală să ajungă devreme?', ['It gave Marta time to lose confidence.', 'The receptionist was annoyed.', 'She missed the start of the interview.']],
        ['tf', 'Marta accepted the coffee she was offered.', 'Marta a acceptat cafeaua care i s-a oferit.', false],
        ['mc', 'What did Marta think of the people walking past?', 'Ce credea Marta despre oamenii care treceau pe lângă ea?', ['They seemed confident and busy.', 'They looked tired.', 'They were unfriendly.']],
        ['mc', 'What surprised Marta in the first part of the interview?', 'Ce a surprins-o pe Marta în prima parte a interviului?', ['how calm she was', 'how difficult the questions were', 'how many people were on the panel']],
        ['tf', 'Marta had prepared an answer about failure.', 'Marta pregătise un răspuns despre eșec.', false],
        ['mc', 'Why did Marta get the job?', 'De ce a primit Marta postul?', ['She was honest about a mistake.', 'She had the most experience.', 'She arrived early.']],
      ] },
  ],
  listening: [
    { id: 'x-b2-l1', level: 'B2', kind: 'Interviu radio (Listening Part 4)', title: 'Bees on the roof',
      en: `Presenter: With me today is Daniel Okafor, who keeps bees on the roofs of office buildings in New York. Daniel, how did you get into this?
Daniel: Completely by accident. I was working in finance, and a colleague who kept bees asked me to look after his hives while he was {on holiday|on vacation}. I was terrified at first, but by the end of the two weeks I was hooked.
Presenter: Isn't the city a strange place for bees?
Daniel: People assume that, but city bees often do better than country bees. In the countryside there are huge fields of just one crop, and a lot of pesticides. In the city there are parks, gardens and balconies full of different flowers, so the bees have a more varied diet.
Presenter: How many hives do you look after now?
Daniel: About sixty, on twenty-two buildings. Companies pay me to install and manage them. Partly it's good publicity, but many of them genuinely want to help the environment.
Presenter: And what happens to the honey?
Daniel: It goes back to the companies. They give it to staff and clients. Every building's honey tastes slightly different, depending on which flowers are nearby. One near Central Park tastes almost like mint.
Presenter: Have you ever been stung?
Daniel: Many times! It's part of the job. You learn to stay calm and move slowly. Bees only sting when they feel threatened.
Presenter: Any advice for listeners who'd like to help bees?
Daniel: You don't need to keep bees yourself. Just plant flowers, even in a window box, and avoid using chemicals in your garden.`,
      ro: `Prezentator: Alături de mine este azi Daniel Okafor, care crește albine pe acoperișurile clădirilor de birouri din New York. Daniel, cum ai ajuns la asta?
Daniel: Complet întâmplător. Lucram în finanțe, iar un coleg care avea albine m-a rugat să am grijă de stupii lui cât era în concediu. La început eram îngrozit, dar până la sfârșitul celor două săptămâni eram prins.
Prezentator: Nu e orașul un loc ciudat pentru albine?
Daniel: Așa presupun oamenii, dar albinele de oraș o duc adesea mai bine decât cele de la țară. La țară sunt câmpuri uriașe cu o singură cultură și multe pesticide. În oraș sunt parcuri, grădini și balcoane pline de flori diferite, așa că albinele au o hrană mai variată.
Prezentator: De câți stupi te ocupi acum?
Daniel: Cam șaizeci, pe douăzeci și două de clădiri. Companiile mă plătesc să-i instalez și să-i îngrijesc. În parte e o reclamă bună, dar multe chiar vor să ajute mediul.
Prezentator: Și ce se întâmplă cu mierea?
Daniel: Se întoarce la companii. O dau angajaților și clienților. Mierea fiecărei clădiri are un gust ușor diferit, în funcție de florile din apropiere. Una de lângă Central Park are gust aproape de mentă.
Prezentator: Ai fost vreodată înțepat?
Daniel: De multe ori! Face parte din meserie. Înveți să rămâi calm și să te miști încet. Albinele înțeapă doar când se simt amenințate.
Prezentator: Vreun sfat pentru ascultătorii care ar vrea să ajute albinele?
Daniel: Nu trebuie să ai albine. Plantează flori, chiar și într-o jardinieră la fereastră, și evită chimicalele în grădină.`,
      q: [
        ['mc', 'How did Daniel start keeping bees?', 'Cum a început Daniel să crească albine?', ['He looked after a colleague\'s bees.', 'He did a course at university.', 'His family had always kept bees.']],
        ['tf', 'Daniel enjoyed working with bees from the very first day.', 'Lui Daniel i-a plăcut lucrul cu albinele din prima zi.', false],
        ['mc', 'Why do city bees often do well, according to Daniel?', 'De ce o duc bine albinele de oraș, potrivit lui Daniel?', ['They can find many different flowers.', 'There are fewer bees competing for food.', 'The city is warmer.']],
        ['mc', 'Why do companies pay Daniel?', 'De ce îl plătesc companiile pe Daniel?', ['for publicity and to help the environment', 'to sell the honey in shops', 'because the law requires it']],
        ['tf', 'The honey from every building tastes the same.', 'Mierea de pe fiecare clădire are același gust.', false],
        ['mc', 'What does Daniel recommend to listeners?', 'Ce le recomandă Daniel ascultătorilor?', ['planting flowers and avoiding chemicals', 'buying local honey', 'starting their own hive']],
      ] },
    { id: 'x-b2-l2', level: 'B2', kind: 'Discuție (Listening Part 3)', title: 'A gap year?',
      en: `Olivia: So, have you decided what you're doing next year, Tariq?
Tariq: I think so. I'm going to take a gap year before university. I've applied to volunteer on a conservation project in Costa Rica.
Olivia: Really? I thought your parents wanted you to start your degree straight away.
Tariq: They did, at first. My dad was worried I'd lose the habit of studying. But I showed them some research suggesting that students who take a year out often do better at university, because they're more motivated.
Olivia: I can see that. But isn't it expensive? Those projects can cost thousands.
Tariq: This one's quite reasonable, actually, and I've been working weekends at a garden {centre|center} since March to pay for it. I've saved about two thirds already.
Olivia: Impressive. I'd love to do something like that, but I'm worried I'd fall behind my friends. They'll all be in their second year when I start.
Tariq: Does that really matter, though? In ten years' time, nobody will care whether you graduated at twenty-one or twenty-two.
Olivia: Maybe you're right. I suppose I'm just scared of not having a plan.
Tariq: But a gap year can be a plan. You just have to decide what you want to get out of it.`,
      ro: `Olivia: Deci, ai hotărât ce faci la anul, Tariq?
Tariq: Cred că da. O să iau un an de pauză înainte de facultate. Am aplicat ca voluntar la un proiect de conservare a naturii în Costa Rica.
Olivia: Serios? Credeam că părinții tăi voiau să începi facultatea imediat.
Tariq: Așa voiau la început. Tata se temea că o să pierd obiceiul de a învăța. Dar le-am arătat niște studii care arată că studenții care iau un an de pauză se descurcă adesea mai bine la facultate, pentru că sunt mai motivați.
Olivia: Înțeleg. Dar nu e scump? Proiectele astea pot costa mii.
Tariq: Ăsta e destul de rezonabil, de fapt, iar din martie lucrez în weekend la un centru de grădinărit ca să-l plătesc. Am strâns deja cam două treimi.
Olivia: Impresionant. Mi-ar plăcea să fac așa ceva, dar mă tem că aș rămâne în urma prietenilor. Toți vor fi în anul doi când încep eu.
Tariq: Chiar contează asta? Peste zece ani, nimănui n-o să-i pese dacă ai terminat facultatea la douăzeci și unu sau la douăzeci și doi de ani.
Olivia: Poate ai dreptate. Cred că mi-e doar frică să nu am un plan.
Tariq: Dar un an de pauză poate fi un plan. Trebuie doar să hotărăști ce vrei să obții din el.`,
      q: [
        ['mc', 'What is Tariq planning to do?', 'Ce plănuiește Tariq să facă?', ['volunteer on a conservation project', 'start university immediately', 'work at a garden {centre|center} full-time']],
        ['mc', 'Why was Tariq\'s father worried at first?', 'De ce era tatăl lui Tariq îngrijorat la început?', ['He thought Tariq would lose the habit of studying.', 'He thought it was too dangerous.', 'He did not want to pay for it.']],
        ['tf', 'Tariq has already saved all the money he needs.', 'Tariq a strâns deja toți banii de care are nevoie.', false],
        ['mc', 'What worries Olivia about taking a gap year?', 'Ce o îngrijorează pe Olivia în privința unui an de pauză?', ['falling behind her friends', 'missing her family', 'not finding a project']],
        ['tf', 'Tariq thinks the age at which you graduate is not very important.', 'Tariq crede că vârsta la care termini facultatea nu e foarte importantă.', true],
      ] },
  ],
  use: [
    M(MC, 'The company has ___ a new policy on working from home.', ['introduced', 'presented', 'produced'], 'introduced'),
    M(MC, 'She always ___ attention to detail in her work.', ['pays', 'gives', 'makes'], 'pays', 'pay attention = a fi atent.'),
    M(MC, 'He came ___ with a brilliant solution to the problem.', ['up', 'out', 'in'], 'up', 'come up with = a veni cu (o idee).'),
    M(MC, 'The new bypass should ___ traffic in the town {centre|center}.', ['reduce', 'decline', 'lessen down'], 'reduce'),
    T(OC, OCQ + '___ the rain, we enjoyed our day at the beach.', 'Despite', 'despite + substantiv (fără of).'),
    T(OC, OCQ + 'I wish I ___ told her the truth. Now it\'s too late.', 'had'),
    T(OC, OCQ + 'Hardly ___ I sat down when the phone rang.', 'had', 'Inversiune după Hardly.'),
    T(OC, OCQ + 'The more you {practise|practice}, ___ better you get.', 'the'),
    T(WF, WFQ + 'The ___ of the new bridge took two years. (CONSTRUCT)', 'construction'),
    T(WF, WFQ + 'It is ___ to drive without a seat belt. (LEGAL)', 'illegal'),
    T(WF, WFQ + 'She gave a very ___ speech that made everyone laugh. (ENTERTAIN)', 'entertaining'),
    T(WF, WFQ + 'He {apologised|apologized} for his ___ {behaviour|behavior}. (RESPONSIBLE)', 'irresponsible'),
    T(KW, KWQ + 'I started learning the guitar three years ago. <b>BEEN</b><br>I ___ the guitar for three years.', ['have been learning', '\'ve been learning', 'have been playing', '\'ve been playing']),
    T(KW, KWQ + '"I\'ll call you tomorrow," Anna said to me. <b>PROMISED</b><br>Anna ___ me the next day.', ['promised to call', 'promised she would call', 'promised that she would call']),
    T(KW, KWQ + 'It\'s a pity I didn\'t go to the concert. <b>WISH</b><br>I ___ to the concert.', ['wish I had gone', 'wish I\'d gone']),
    T(KW, KWQ + 'People say the castle is haunted. <b>SAID</b><br>The castle ___ haunted.', ['is said to be']),
  ],
  writing: { title: 'Essay: young people online', words: [140, 190],
    en: 'In your English class you have been talking about technology. Now your teacher has asked you to write an essay: „Some people say that young people today spend too much time online. Do you agree?” Write about: 1. learning and work, 2. friendships, 3. your own idea.',
    ro: 'La ora de engleză ați discutat despre tehnologie. Acum profesorul îți cere să scrii un eseu: „Unii spun că tinerii de azi petrec prea mult timp online. Ești de acord?” Scrie despre: 1. învățare și muncă, 2. prietenii, 3. o idee proprie.',
    points: ['learning and work', 'friendships', 'your own idea (for example, health)', 'give your opinion in the conclusion'],
    model: `These days it is almost impossible to imagine life without the internet, and it is true that many young people spend several hours a day online. But is this really too much?
On the one hand, the internet is an amazing tool for learning. Students can watch lectures from top universities, {practise|practice} languages with native speakers and find information in seconds. Many young people also use their online skills to find jobs or even start their own businesses.
On the other hand, spending too much time online can damage friendships. Chatting on social media is not the same as meeting face to face, and some teenagers feel lonelier than ever, despite having hundreds of online "friends".
Another problem is health. Sitting in front of a screen for hours means less exercise and, very often, less sleep, which affects both concentration and mood.
In my opinion, the problem is not the internet itself but the way we use it. As long as young people find a healthy balance between their online and offline lives, there is no reason to worry.` },
};
