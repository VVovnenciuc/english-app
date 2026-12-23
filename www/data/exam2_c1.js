// A doua simulare C1 Advanced (Cambridge English). Formatul e descris în exam_a2.js.
const T = (part, q, a, ex = '') => ({ t: 'type', part, q, a: [].concat(a), ex });
const M = (part, q, opts, a, ex = '') => ({ t: 'mc', part, q, opts, a: [a], ex });
const MC = 'Multiple-choice cloze', OC = 'Open cloze', WF = 'Word formation', KW = 'Key word transformation';
const OCQ = 'Completează cu UN cuvânt: ', WFQ = 'Formează cuvântul potrivit din cel cu majuscule: ', KWQ = 'Transformă propoziția folosind cuvântul dat, fără să-l schimbi (3–6 cuvinte):<br>';

export default {
  name: 'C1 Advanced', mins: 100, plays: 2,
  reading: [
    { id: 'x2-c1-r1', level: 'C1', kind: 'Articol (Reading Part 5)', title: 'The trouble with expertise',
      en: `Ask an experienced chess player to {memorise|memorize} the position of twenty pieces on a board, and the result will astonish you: after a five-second glance, most of the pieces will be put back exactly where they were. Place the same pieces at random, however, and the expert does scarcely better than a beginner. This experiment, first carried out in the middle of the last century, is usually cited to show that expertise is not a matter of superior memory but of {recognising|recognizing} meaningful patterns. What is mentioned less often is its darker implication: when the pattern disappears, so does the advantage.
For most of us, this hardly matters. A plumber may never encounter a house in which water flows uphill. Yet in fields where conditions change, the very habits that make experts fast can make them blind. Radiologists asked to look for signs of disease in a series of scans famously failed to notice the image of a gorilla that researchers had inserted into one of them. They were not careless. They were looking, with great skill, for something else.
It would be tempting to conclude that we should trust specialists less, and there is no shortage of commentators willing to say so. This is a serious misreading of the evidence. The untrained observers in such studies may spot the gorilla, but they miss the disease. The lesson is not that knowledge is overrated; it is that knowledge comes with a cost, and that the cost is rarely visible to the person paying it.
Some professions have found practical ways of dealing with the problem. Airlines train junior crew members to challenge their captains, and captains to welcome it. Certain hospitals hold meetings in which someone is formally appointed to argue against the diagnosis on which everyone else agrees. What these practices have in common is that they do not rely on individuals becoming humbler, which would be a slender hope, but build doubt into the system itself.
Perhaps the most useful thing an expert can learn, then, is when not to feel like one. The sensation of certainty, after all, is produced by familiarity, not by truth. It feels exactly the same whether we are right or wrong.`,
      ro: `Rugați un jucător de șah experimentat să memoreze poziția a douăzeci de piese pe tablă, iar rezultatul vă va uimi: după o privire de cinci secunde, cele mai multe piese vor fi puse la loc exact unde erau. Așezați însă aceleași piese la întâmplare, iar expertul abia dacă se descurcă mai bine decât un începător. Acest experiment, făcut pentru prima dată la mijlocul secolului trecut, e citat de obicei pentru a arăta că expertiza nu ține de o memorie superioară, ci de recunoașterea unor tipare cu sens. Mai rar se menționează implicația lui mai sumbră: când dispare tiparul, dispare și avantajul.
Pentru cei mai mulți dintre noi, asta nu prea contează. Un instalator s-ar putea să nu întâlnească niciodată o casă în care apa curge în sus. Totuși, în domeniile în care condițiile se schimbă, tocmai obiceiurile care îi fac rapizi pe experți îi pot orbi. Radiologii rugați să caute semne de boală într-o serie de scanări n-au observat, într-un caz celebru, imaginea unei gorile pe care cercetătorii o introduseseră într-una dintre ele. Nu erau neglijenți. Căutau, cu multă pricepere, altceva.
Ar fi tentant să concluzionăm că ar trebui să avem mai puțină încredere în specialiști, și nu lipsesc comentatorii dispuși s-o spună. E o interpretare profund greșită a dovezilor. Observatorii nepregătiți din astfel de studii poate că văd gorila, dar ratează boala. Lecția nu e că știința e supraevaluată; e că știința are un cost, iar costul e rareori vizibil pentru cel care îl plătește.
Unele profesii au găsit modalități practice de a trata problema. Companiile aeriene îi instruiesc pe membrii mai tineri ai echipajului să-și conteste căpitanii, iar pe căpitani să primească bine acest lucru. Anumite spitale țin ședințe în care cineva e desemnat oficial să argumenteze împotriva diagnosticului cu care toți ceilalți sunt de acord. Ce au în comun aceste practici e că nu se bazează pe ideea că oamenii vor deveni mai modești, o speranță firavă, ci introduc îndoiala în sistemul însuși.
Poate că lucrul cel mai util pe care îl poate învăța un expert este, așadar, când să nu se simtă expert. Senzația de certitudine, la urma urmei, e produsă de familiaritate, nu de adevăr. Se simte exact la fel, fie că avem dreptate, fie că greșim.`,
      q: [
        ['mc', 'What does the writer find significant about the chess experiment?', 'Ce i se pare important autorului la experimentul cu șahul?', ['Expertise fails when familiar patterns are missing.', 'Chess players have unusually good memories.', 'Beginners learn faster than experts expect.']],
        ['mc', 'Why does the writer mention the plumber?', 'De ce amintește autorul de instalator?', ['to show that in stable fields the problem rarely arises', 'to suggest that some jobs need no expertise', 'to compare physical and mental skills']],
        ['mc', 'What does the writer say about the radiologists?', 'Ce spune autorul despre radiologi?', ['They missed the gorilla because they were focused on their task.', 'They were not properly trained.', 'They were too tired to concentrate.']],
        ['tf', 'The writer agrees that we should have less trust in specialists.', 'Autorul e de acord că ar trebui să avem mai puțină încredere în specialiști.', false],
        ['mc', 'What do the airlines and hospitals mentioned have in common?', 'Ce au în comun companiile aeriene și spitalele menționate?', ['They make disagreement part of the procedure.', 'They choose people who are modest by nature.', 'They have replaced experts with junior staff.']],
        ['tf', 'According to the writer, feeling certain is no proof of being right.', 'Potrivit autorului, faptul că te simți sigur nu dovedește că ai dreptate.', true],
      ] },
    { id: 'x2-c1-r2', level: 'C1', kind: 'Texte multiple (Reading Part 6)', title: 'Should museums be free? Four opinions',
      en: `Four writers consider whether national museums should charge for entry.
Amara Nwosu, historian: Free admission is often defended as a way of attracting people from poorer backgrounds. The figures tell a less comfortable story: when charges are abolished, visits go up, but it is largely the same people coming more often. If we are serious about widening access, the money would be better spent on transport for schools and on opening in the evenings.
Dieter Kraus, museum director: My colleagues abroad envy our ticket income until I tell them what it costs to collect. Once you have paid for desks, staff and software, the profit is modest. What concerns me more is the effect on {behaviour|behavior}. People who have paid feel obliged to see everything in one exhausting afternoon, whereas free museums invite you to drop in for a single painting.
Sofia Lindgren, economist: Nothing is free; the only question is who pays. At present, a cleaner who never sets foot in a gallery helps to fund the visits of wealthy tourists. I would let residents in at no cost and charge everyone else, as many cities already do without any noticeable drop in numbers.
Tom Whitaker, art critic: A national collection belongs to the nation, and one does not buy a ticket to see one's own property. I accept that free entry has not transformed the social mix of visitors. But that is an argument for doing more, not for putting up a barrier which, once in place, will never be removed.`,
      ro: `Patru autori analizează dacă muzeele naționale ar trebui să perceapă taxă de intrare.
Amara Nwosu, istoric: Intrarea liberă e adesea apărată ca o cale de a atrage oameni din medii mai sărace. Cifrele spun o poveste mai puțin comodă: când taxele sunt desființate, numărul vizitelor crește, dar în mare parte vin aceiași oameni, mai des. Dacă vrem cu adevărat să lărgim accesul, banii ar fi mai bine cheltuiți pe transport pentru școli și pe program de seară.
Dieter Kraus, director de muzeu: Colegii mei din străinătate ne invidiază pentru veniturile din bilete până când le spun cât costă să le încasezi. După ce plătești ghișee, personal și programe, profitul e modest. Mă îngrijorează mai mult efectul asupra comportamentului. Cei care au plătit se simt obligați să vadă totul într-o singură după-amiază istovitoare, pe când muzeele gratuite te invită să intri pentru un singur tablou.
Sofia Lindgren, economistă: Nimic nu e gratuit; singura întrebare e cine plătește. În prezent, o femeie de serviciu care nu pune niciodată piciorul într-o galerie contribuie la vizitele unor turiști bogați. Eu i-aș lăsa pe localnici să intre fără plată și i-aș taxa pe toți ceilalți, cum fac deja multe orașe fără vreo scădere vizibilă a numărului de vizitatori.
Tom Whitaker, critic de artă: O colecție națională aparține națiunii, iar omul nu cumpără bilet ca să-și vadă propria proprietate. Accept că intrarea liberă n-a transformat componența socială a publicului. Dar ăsta e un argument ca să facem mai mult, nu ca să ridicăm o barieră care, odată pusă, nu va mai fi înlăturată niciodată.`,
      q: [
        ['mc', 'Who suggests that entry fees change the way people visit a museum?', 'Cine sugerează că taxa de intrare schimbă felul în care oamenii vizitează un muzeu?', ['Dieter Kraus', 'Amara Nwosu', 'Tom Whitaker']],
        ['mc', 'Who proposes treating two groups of visitors differently?', 'Cine propune ca două grupuri de vizitatori să fie tratate diferit?', ['Sofia Lindgren', 'Dieter Kraus', 'Amara Nwosu']],
        ['mc', 'Who shares Nwosu\'s view that free entry has not made audiences more varied?', 'Cine e de acord cu Nwosu că intrarea liberă n-a făcut publicul mai divers?', ['Tom Whitaker', 'Sofia Lindgren', 'Dieter Kraus']],
        ['mc', 'Who defends free entry as a matter of principle?', 'Cine apără intrarea liberă din principiu?', ['Tom Whitaker', 'Dieter Kraus', 'Amara Nwosu']],
        ['tf', 'Kraus claims that ticket sales are a major source of profit.', 'Kraus susține că vânzarea biletelor e o sursă importantă de profit.', false],
        ['tf', 'Nwosu thinks there are better ways of spending the money.', 'Nwosu crede că există moduri mai bune de a cheltui banii.', true],
      ] },
    { id: 'x2-c1-r3', level: 'C1', kind: 'Extras de memorii (Reading Part 5)', title: 'My mother\'s maps',
      en: `My mother drew maps for a living, and it was years before I grasped that other people's mothers did not lie to them about rivers. She would never have called it lying. When a tributary was too short to matter, she left it out; when a coastline was too ragged to print, she smoothed it. "A map that shows everything," she used to say, "is of no use to anybody. You would need a second map to find your way around it."
I was a literal-minded child, and this troubled me. At eleven, on {holiday|vacation} in the west of Ireland, I insisted on walking the edge of a small bay with a notebook, recording every inlet, and presented her that evening with the evidence that her version had omitted no fewer than nine of them. She studied my drawing for a long time. I was expecting to be congratulated, or possibly told off. Instead she asked me what I had seen on the walk, and I found, to my confusion, that I could not tell her. I had been counting.
I have thought about that conversation a good deal since she died. Clearing out her studio last autumn, I came across the drawing, folded inside an atlas she had worked on that same year. She had written the date in the corner and, underneath, in pencil, the names of all nine inlets, which she must have looked up afterwards. She had never mentioned it.
It is tempting to turn this into a lesson: that she had come round to my way of seeing, or I to hers. I am not sure that either is true. The published map, when I checked, still showed a single clean curve. She had kept the truth, and she had kept it to herself, and she had gone on leaving things out. I find that I can forgive her for this. What I would give a great deal to know is what else she decided I did not need to be shown.`,
      ro: `Mama desena hărți ca să-și câștige existența și mi-au trebuit ani ca să pricep că mamele altora nu îi mințeau în privința râurilor. Ea nu i-ar fi spus niciodată minciună. Când un afluent era prea scurt ca să conteze, îl omitea; când o linie de coastă era prea zdrențuită ca să poată fi tipărită, o netezea. „O hartă care arată totul”, obișnuia să spună, „nu-i folosește nimănui. Ai avea nevoie de o a doua hartă ca să te descurci pe ea.”
Eram un copil care lua totul ad litteram, iar asta mă tulbura. La unsprezece ani, în vacanță în vestul Irlandei, am insistat să merg pe marginea unui mic golf cu un carnețel, notând fiecare intrând, iar seara i-am prezentat dovada că versiunea ei omisese nu mai puțin de nouă. Mi-a studiat desenul îndelung. Mă așteptam să fiu lăudat sau poate certat. În schimb, m-a întrebat ce văzusem pe drum și am descoperit, spre zăpăceala mea, că nu puteam să-i spun. Numărasem.
M-am gândit mult la conversația aceea de când a murit. Toamna trecută, în timp ce îi goleam atelierul, am dat peste desen, împăturit într-un atlas la care lucrase chiar în anul acela. Scrisese data în colț și, dedesubt, cu creionul, numele tuturor celor nouă intrânduri, pe care probabil le căutase după aceea. Nu pomenise niciodată de asta.
E tentant să transform asta într-o lecție: că ea ajunsese să vadă lucrurile ca mine sau eu ca ea. Nu sunt sigur că vreuna dintre variante e adevărată. Harta publicată, când am verificat, arăta tot o singură curbă curată. Păstrase adevărul, îl păstrase pentru ea și continuase să lase lucruri deoparte. Constat că pot s-o iert pentru asta. Ce aș da mult să știu e ce altceva a hotărât că nu trebuie să mi se arate.`,
      q: [
        ['mc', 'What was the mother\'s attitude to accuracy in maps?', 'Care era atitudinea mamei față de exactitatea hărților?', ['Being useful mattered more than being complete.', 'Every detail had to be recorded.', 'Mistakes were unavoidable.']],
        ['mc', 'What did the narrator {realise|realize} when his mother questioned him?', 'Ce și-a dat seama naratorul când l-a întrebat mama lui?', ['He had been too busy counting to notice his surroundings.', 'He had made a mistake in his drawing.', 'He had annoyed her with his criticism.']],
        ['tf', 'The mother praised the narrator\'s drawing that evening.', 'Mama a lăudat desenul naratorului în seara aceea.', false],
        ['mc', 'What did the narrator learn from the drawing he found?', 'Ce a aflat naratorul din desenul găsit?', ['His mother had taken his work seriously.', 'His mother had corrected the published map.', 'His mother had thrown away most of her work.']],
        ['tf', 'The published map was changed to include the inlets.', 'Harta publicată a fost modificată ca să includă intrândurile.', false],
        ['mc', 'What feeling is the narrator left with at the end?', 'Cu ce sentiment rămâne naratorul la final?', ['curiosity about what his mother never told him', 'anger that she had lied to him', 'pride in having been right']],
      ] },
  ],
  listening: [
    { id: 'x2-c1-l1', level: 'C1', kind: 'Prelegere (Listening Part 2)', title: 'Listening to the ocean',
      en: `Good evening, everyone. When I tell people that I record the sea for a living, they tend to picture gentle waves. In fact, most of what I listen to happens hundreds of {metres|meters} down, and very little of it is gentle.
Let me start with a correction. The explorer Jacques Cousteau famously called the ocean "the silent world". It's a beautiful phrase, and it's quite wrong. Sound travels more than four times faster in water than in air, and, since light fades within the first couple of hundred {metres|meters}, many animals depend on hearing in the way that we depend on sight. Shrimps click, fish grunt, and certain whales can be heard across an entire ocean basin.
My own research concerns healthy and damaged reefs. A healthy reef crackles, rather like something frying in a pan. A damaged one is eerily quiet. A few years ago, a team of colleagues tried something that struck me at the time as slightly absurd: they placed loudspeakers on a dying reef and played recordings of a healthy one. To everyone's surprise, not least my own, twice as many young fish settled there. I should stress that sound alone won't restore a reef. If the water's too warm, the fish have simply been invited to a party with no food. But it may buy us time.
The other half of my work is about noise, and here the news is mixed. Shipping has made parts of the ocean dramatically louder over the past sixty years. Unlike plastic or oil, though, noise leaves nothing behind. When traffic stopped during the early months of the pandemic, the sea went quiet within days, and whales were recorded changing their calls almost at once. I know of no other form of pollution that can be reversed so quickly.
What would it take? Slower ships, chiefly. Reducing speed by just ten {per cent|percent} cuts the noise by far more than you'd expect, and saves fuel into the bargain. The obstacle isn't technology. It's our insistence on next-day delivery.`,
      ro: `Bună seara tuturor. Când le spun oamenilor că îmi câștig existența înregistrând marea, ei își imaginează de obicei valuri blânde. De fapt, cele mai multe lucruri pe care le ascult se petrec la sute de metri adâncime și foarte puține sunt blânde.
Să încep cu o corectare. Exploratorul Jacques Cousteau a numit oceanul, într-o expresie celebră, „lumea tăcerii”. E o expresie frumoasă și destul de greșită. Sunetul se propagă de peste patru ori mai repede în apă decât în aer și, cum lumina dispare în primele câteva sute de metri, multe animale depind de auz așa cum noi depindem de văz. Creveții pocnesc, peștii mormăie, iar anumite balene pot fi auzite de la un capăt la altul al unui bazin oceanic.
Cercetarea mea se ocupă de recifele sănătoase și de cele deteriorate. Un recif sănătos pârâie, cam ca ceva ce se prăjește în tigaie. Unul deteriorat e straniu de tăcut. Acum câțiva ani, o echipă de colegi a încercat ceva ce mi s-a părut atunci ușor absurd: au pus difuzoare pe un recif muribund și au redat înregistrări ale unuia sănătos. Spre surprinderea tuturor, inclusiv a mea, s-au stabilit acolo de două ori mai mulți pești tineri. Trebuie să subliniez că sunetul singur nu va reface un recif. Dacă apa e prea caldă, peștii au fost pur și simplu invitați la o petrecere fără mâncare. Dar s-ar putea să câștigăm timp.
Cealaltă jumătate a muncii mele e despre zgomot, iar aici veștile sunt amestecate. Navele au făcut părți ale oceanului mult mai zgomotoase în ultimii șaizeci de ani. Spre deosebire de plastic sau petrol, însă, zgomotul nu lasă nimic în urmă. Când traficul s-a oprit în primele luni ale pandemiei, marea s-a liniștit în câteva zile, iar balenele au fost înregistrate schimbându-și chemările aproape imediat. Nu cunosc altă formă de poluare care să poată fi inversată atât de repede.
De ce ar fi nevoie? În primul rând, de nave mai lente. O reducere a vitezei cu numai zece la sută scade zgomotul mult mai mult decât v-ați aștepta și, pe deasupra, economisește combustibil. Obstacolul nu e tehnologia. E insistența noastră de a primi coletul a doua zi.`,
      q: [
        ['mc', 'What does the speaker say about Cousteau\'s description of the ocean?', 'Ce spune vorbitorul despre descrierea oceanului făcută de Cousteau?', ['It is attractive but inaccurate.', 'It has been widely misunderstood.', 'It is true only at great depths.']],
        ['mc', 'Why is hearing so important for many sea animals?', 'De ce e auzul atât de important pentru multe animale marine?', ['There is little light below a certain depth.', 'Their eyes are damaged by salt water.', 'They live very far from each other.']],
        ['mc', 'How did the speaker first react to the loudspeaker experiment?', 'Cum a reacționat vorbitorul la început la experimentul cu difuzoare?', ['with doubt', 'with excitement', 'with anger']],
        ['mc', 'What point is made by the "party with no food" comparison?', 'Ce vrea să arate comparația cu „petrecerea fără mâncare”?', ['Sound cannot help if the conditions are wrong.', 'Fish need to be fed by scientists.', 'The experiment harmed the reef.']],
        ['tf', 'The speaker considers noise easier to reverse than other kinds of pollution.', 'Vorbitorul consideră că zgomotul e mai ușor de inversat decât alte tipuri de poluare.', true],
        ['mc', 'What does the speaker identify as the real obstacle?', 'Care e, după vorbitor, adevăratul obstacol?', ['consumers\' expectations of fast delivery', 'the cost of quieter engines', 'the lack of international research']],
      ] },
    { id: 'x2-c1-l2', level: 'C1', kind: 'Discuție (Listening Part 3)', title: 'The four-day week',
      en: `Presenter: We're discussing the four-day week with Helena Voss, who runs a design agency that has adopted it, and Marcus Bell, who studies working patterns. Helena, you were reluctant at first, weren't you?
Helena: Reluctant is putting it mildly. My business partner proposed it, and I thought it would finish us. I only agreed to a three-month trial because I was convinced it would fail and we could stop talking about it.
Marcus: Which is not unusual. A good many managers go into these trials hoping to be proved right.
Helena: Well, I was proved wrong. Our income stayed level, and people stopped leaving. That was the real saving: replacing a designer costs us about six months' salary.
Presenter: Marcus, is that typical?
Marcus: Broadly, yes, though I'd urge a little caution. The companies that volunteer for trials tend to be well run in the first place, and most of them are offices. We know far less about what happens in a hospital or a factory, where you can't simply cancel meetings to make up the time.
Helena: That's a fair point. The meetings were exactly where we found the time. We cut them by half, and nobody has asked for them back.
Presenter: Were there any disadvantages?
Helena: The four days are intense. We've lost a certain amount of chat, and I do mean lost. Some of our best ideas used to come out of people wasting time together. I haven't worked out how to replace that.
Marcus: That comes up in the research as well. People report being less stressed overall but more tired at the end of each working day. Whether that evens out over several years, nobody can say yet.
Presenter: Would you go back to five days, Helena?
Helena: I'd have a revolution on my hands. No, I wouldn't. But I've stopped telling other firms they must do it. I tell them to try it, and to decide beforehand what would make them stop.
Marcus: I couldn't have put it better myself.`,
      ro: `Prezentator: Discutăm despre săptămâna de patru zile cu Helena Voss, care conduce o agenție de design ce a adoptat-o, și cu Marcus Bell, care studiază programele de lucru. Helena, la început ai fost reticentă, nu-i așa?
Helena: Reticentă e puțin spus. Partenerul meu de afaceri a propus-o, iar eu am crezut că ne va distruge. Am acceptat o probă de trei luni doar pentru că eram convinsă că va eșua și că vom putea înceta să mai vorbim despre asta.
Marcus: Ceea ce nu e neobișnuit. Destui manageri intră în aceste probe sperând să li se confirme că au dreptate.
Helena: Ei bine, mi s-a dovedit că greșeam. Veniturile au rămas la fel, iar oamenii n-au mai plecat. Asta a fost economia adevărată: înlocuirea unui designer ne costă cam șase salarii lunare.
Prezentator: Marcus, e un caz tipic?
Marcus: În linii mari, da, deși aș recomanda puțină prudență. Companiile care se oferă pentru astfel de probe sunt de obicei bine conduse din capul locului, iar cele mai multe sunt birouri. Știm mult mai puțin despre ce se întâmplă într-un spital sau într-o fabrică, unde nu poți pur și simplu să anulezi ședințe ca să recuperezi timpul.
Helena: E o observație corectă. Exact în ședințe am găsit timpul. Le-am redus la jumătate și nimeni nu le-a cerut înapoi.
Prezentator: Au existat și dezavantaje?
Helena: Cele patru zile sunt intense. Am pierdut o parte din pălăvrăgeală, și chiar vreau să spun pierdut. Unele dintre cele mai bune idei ale noastre apăreau când oamenii pierdeau vremea împreună. Încă n-am găsit cu ce să înlocuiesc asta.
Marcus: Apare și în cercetări. Oamenii spun că sunt mai puțin stresați per total, dar mai obosiți la sfârșitul fiecărei zile de lucru. Dacă asta se echilibrează în câțiva ani, nimeni nu poate spune încă.
Prezentator: Te-ai întoarce la cinci zile, Helena?
Helena: Aș avea o revoluție pe cap. Nu, nu m-aș întoarce. Dar nu le mai spun altor firme că trebuie s-o facă. Le spun să încerce și să hotărască dinainte ce le-ar face să se oprească.
Marcus: Nici eu n-aș fi putut s-o spun mai bine.`,
      q: [
        ['mc', 'Why did Helena agree to the trial?', 'De ce a acceptat Helena proba?', ['She expected it to end the discussion.', 'She had read convincing research.', 'Her employees had threatened to leave.']],
        ['mc', 'What was the main financial benefit for Helena\'s agency?', 'Care a fost principalul câștig financiar pentru agenția Helenei?', ['It no longer had to replace staff so often.', 'Its income increased sharply.', 'It paid lower salaries.']],
        ['mc', 'Why does Marcus advise caution about the results?', 'De ce recomandă Marcus prudență în privința rezultatelor?', ['The companies studied are not representative.', 'The trials were too expensive.', 'Managers have hidden the negative effects.']],
        ['mc', 'What does Helena regret losing?', 'Ce regretă Helena că s-a pierdut?', ['informal conversations between colleagues', 'regular meetings', 'some of her best designers']],
        ['tf', 'Research shows that people feel less tired at the end of each working day.', 'Cercetările arată că oamenii se simt mai puțin obosiți la sfârșitul fiecărei zile de lucru.', false],
        ['tf', 'Helena and Marcus agree on the advice to give other companies.', 'Helena și Marcus sunt de acord asupra sfatului pentru alte companii.', true],
      ] },
  ],
  use: [
    M(MC, 'The minister refused to be ___ on the details of the plan.', ['drawn', 'pulled', 'taken'], 'drawn', 'be drawn on something = a se lăsa convins să dea detalii.'),
    M(MC, 'It\'s ___ likely that prices will fall this year.', ['highly', 'deeply', 'heavily'], 'highly', 'highly likely = foarte probabil.'),
    M(MC, 'The strike brought the whole city to a ___.', ['standstill', 'pause', 'break'], 'standstill', 'bring to a standstill = a paraliza.'),
    M(MC, 'She has a tendency to ___ to conclusions.', ['jump', 'run', 'fall'], 'jump', 'jump to conclusions = a trage concluzii pripite.'),
    T(OC, OCQ + 'Little ___ they know that the decision had already been made.', 'did', 'Inversiune după Little.'),
    T(OC, OCQ + '___ you need any further information, please do not hesitate to contact us.', 'Should', 'Should you need = If you should need.'),
    T(OC, OCQ + 'The more expensive model is not necessarily the better ___ the two.', 'of'),
    T(OC, OCQ + 'He speaks as ___ he had been there himself.', ['if', 'though']),
    T(WF, WFQ + 'The instructions were so ___ that nobody could follow them. (CLEAR)', 'unclear'),
    T(WF, WFQ + 'There has been a steady ___ in air quality. (IMPROVE)', 'improvement'),
    T(WF, WFQ + 'The two accounts are completely ___ and cannot both be true. (CONSISTENT)', 'inconsistent'),
    T(WF, WFQ + 'His ___ to compromise led to the failure of the talks. (WILLING)', 'unwillingness'),
    T(KW, KWQ + 'You should not open this door under any circumstances. <b>NO</b><br>Under ___ open this door.', ['no circumstances should you', 'no circumstances must you']),
    T(KW, KWQ + 'It was wrong of him to speak to her like that. <b>OUGHT</b><br>He ___ to her like that.', ['ought not to have spoken', 'oughtn\'t to have spoken']),
    T(KW, KWQ + 'They will probably postpone the meeting. <b>LIKELY</b><br>The meeting ___ postponed.', ['is likely to be', '\'s likely to be']),
    T(KW, KWQ + 'I would never have found the house without your directions. <b>BEEN</b><br>If it ___ your directions, I would never have found the house.', ['hadn\'t been for', 'had not been for']),
  ],
  writing: { title: 'A report on a work experience {programme|program}', words: [220, 260],
    en: 'You have just completed a two-month work placement in an international company. The director has asked you to write a report. Your report should describe the main strengths of the placement, explain any difficulties you had and recommend improvements for future trainees.',
    ro: 'Ai terminat un stagiu de două luni într-o companie internațională. Directorul te-a rugat să scrii un raport. Raportul trebuie să descrie principalele puncte forte ale stagiului, să explice dificultățile pe care le-ai avut și să recomande îmbunătățiri pentru viitorii stagiari.',
    points: ['describe the main strengths of the placement', 'explain the difficulties you had', 'recommend improvements', 'use headings and a formal register'],
    model: `Report on the summer work placement

Introduction
The aim of this report is to evaluate the two-month placement which I completed in the marketing department and to suggest how it might be improved for future trainees.

Strengths
The most valuable aspect of the placement was the level of responsibility I was given. Rather than being asked to observe, I was involved in a genuine project from the first week, and I presented the results to a client at the end of it. In addition, regular meetings with my supervisor ensured that I received detailed and constructive feedback.

Difficulties
The main problem was the lack of preparation. On arrival, I discovered that neither a computer nor an email account had been arranged, and as a result I lost almost three days. Furthermore, since trainees were based in separate departments, there was little opportunity to exchange experiences, which some of us found isolating.

Recommendations
In the light of the above, I would make the following suggestions:
- equipment and accounts should be set up at least a week before trainees arrive;
- a short introductory guide to the company and its software should be provided;
- a weekly lunch for all trainees could be {organised|organized} at very little cost.

Conclusion
Overall, the placement was an extremely rewarding experience, and I would not hesitate to recommend it. Were these relatively minor changes to be introduced, I believe that trainees would become productive far more quickly, which would benefit the company as well.` },
};
