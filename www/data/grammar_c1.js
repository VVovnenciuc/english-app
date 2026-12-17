// Lecții de gramatică C1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'c1-01', level: 'C1', title: 'Nuanțele timpurilor', sub: 'I was wondering… · He\'s always complaining · I\'m hoping',
  sections: [
    { h: 'Trecutul pentru politețe și distanță', html: `<p>La C1, timpul verbului nu arată doar <b>când</b>, ci și <b>atitudinea</b>. Trecutul (mai ales continuu) face o cerere mai politicoasă, mai puțin directă:</p>
<ul class="ex"><li>I <b>was wondering</b> if you could help me. — Mă întrebam dacă m-ați putea ajuta.</li><li>We <b>were hoping</b> you'd join us. — Speram să ni te alături.</li><li><b>Did</b> you <b>want</b> some coffee? — Doriți o cafea?</li></ul>
<div class="tip">Comparați: <i>I want to ask you something</i> (direct) → <i>I was wanting to ask you…</i> (foarte delicat, britanic).</div>` },
    { h: 'Continuul pentru iritare și pentru ceva temporar', html: `<ul class="ex"><li>He's <b>always leaving</b> his socks on the floor! — Mereu își lasă șosetele pe jos! (iritare)</li><li>She <b>was forever borrowing</b> money. — Tot împrumuta bani.</li><li>I'm <b>living</b> with my parents at the moment. — Locuiesc temporar la părinți.</li></ul>
<p>Verbele de stare pot avea formă continuă când arată o <b>acțiune</b> sau un comportament temporar: <i>You're <b>being</b> very rude. I'm <b>seeing</b> the doctor tomorrow. We're <b>having</b> lunch.</i></p>` },
    { h: 'Present Perfect pentru știri; prezentul pentru rezumate', html: `<ul class="ex"><li>Scientists <b>have discovered</b> a new planet. — titlu de știre: Present Perfect, apoi detaliile la Past Simple: <i>They <b>found</b> it in May.</i></li><li>In the novel, the hero <b>leaves</b> home and <b>meets</b> a stranger. — Rezumatele de cărți/filme se scriu la prezent.</li></ul>
<div class="tip">Româna folosește perfectul compus și pentru știri, și pentru povestire; engleza le separă.</div>` },
  ],
  exercises: [
    T("Completează politicos: I ___ (wonder) if you could lend me your notes.", ["was wondering", "am wondering"], 'Trecutul continuu e cel mai politicos.'),
    T("Completează (iritare): My brother is always ___ (interrupt) me!", ["interrupting"]),
    T("Completează: You ___ (be) very selfish today — that's not like you.", ["are being", "'re being"], 'Comportament temporar → be în forma continuă.'),
    T("Completează (știre): Police ___ (arrest) three men in connection with the robbery.", ["have arrested"]),
    M("Care formulare e cea mai politicoasă?", ["I was hoping you could give me a lift.", "I hope you give me a lift.", "Give me a lift."], "I was hoping you could give me a lift."),
    M("She ___ always ___ her keys — it drives me mad!", ["is / losing", "does / lose", "has / lost"], "is / losing"),
    M("I ___ the dentist at four tomorrow.", ["'m seeing", "see", "'m going see"], "'m seeing", 'Programare → Present Continuous.'),
    M("This soup ___ delicious.", ["tastes", "is tasting", "has tasted being"], "tastes", 'taste = stare (cum este), nu acțiune.'),
    M("The chef ___ the soup to check the salt.", ["is tasting", "tastes being", "has been taste"], "is tasting", 'Aici taste = acțiune.'),
    M("În rezumatul unui film: „At the end, the detective ___ the truth.”", ["discovers", "discovered", "has discovered"], "discovers"),
    M("„A fost găsit un tablou pierdut de Van Gogh” (titlu de știre):", ["A lost Van Gogh painting has been found.", "A lost Van Gogh painting was finding.", "A lost Van Gogh painting is found yesterday."], "A lost Van Gogh painting has been found."),
    M("We ___ to ask whether you'd like to speak at the conference.", ["were wanting", "are want", "wanted being"], "were wanting", 'Foarte politicos, mai ales în engleza britanică.'),
    O("Ordonează: wondering / I / was / you / if / free / were", "I was wondering if you were free."),
  ],
},
{
  id: 'c1-02', level: 'C1', title: 'Obiceiuri și comportament tipic', sub: 'She will talk for hours · he would sit · tend to · keep -ing',
  sections: [
    { h: 'will / would pentru comportament caracteristic', html: `<p><b>will</b> + infinitiv descrie un obicei sau o trăsătură tipică în prezent; <b>would</b> — în trecut:</p>
<ul class="ex"><li>She'<b>ll</b> sit for hours reading. — Poate sta ore în șir citind (așa e ea).</li><li>When I was a child, my grandfather <b>would</b> tell us stories. — Bunicul ne spunea povești.</li></ul>
<p>Cu accent pe <b>will/would</b> = iritare: <i>He <b>WILL</b> leave the door open! — Lasă mereu ușa deschisă, ce să-i faci!</i> · <i>“He said it was my fault.” “He <b>WOULD</b> say that.”</i> (Tipic pentru el.)</p>` },
    { h: 'used to vs would', html: `<table><tr><th>used to</th><th>would</th></tr><tr><td>obiceiuri <b>și stări</b> din trecut</td><td>doar <b>acțiuni</b> repetate</td></tr>
<tr><td>I used to live in Leeds. ✔</td><td><s>I would live in Leeds.</s> ✘</td></tr>
<tr><td>We used to go camping.</td><td>We would go camping every summer.</td></tr></table>
<div class="tip">Nu confunda cu <b>be used to + -ing</b> (a fi obișnuit cu): <i>I'm used to getting up early.</i></div>` },
    { h: 'tend to, keep -ing, be forever -ing', html: `<ul class="ex"><li>People <b>tend to</b> overestimate their abilities. — Oamenii au tendința să-și supraestimeze abilitățile.</li><li>I <b>keep forgetting</b> his name. — Tot îi uit numele.</li><li>He <b>was forever</b> complaining. — Se plângea întruna.</li><li><b>As a rule</b>, I don't work weekends. — De regulă, nu lucrez în weekend.</li></ul>` },
  ],
  exercises: [
    T("Completează (obicei în trecut, acțiune): Every Sunday my father ___ (cook) a huge lunch. (would)", ["would cook", "'d cook"]),
    T("Completează (stare în trecut): I ___ (have) long hair when I was a student.", ["used to have"]),
    T("Completează: I ___ (keep / make) the same mistake!", ["keep making"]),
    T("Completează: Students ___ (tend / leave) everything until the last minute.", ["tend to leave"]),
    M("When we were kids, we ___ in a small house by the sea.", ["used to live", "would live", "were used to live"], "used to live", 'live = stare → doar used to.'),
    M("“He forgot my birthday again.” “Well, he ___!”", ["would", "used to", "will be"], "would", 'Tipic pentru el (cu accent).'),
    M("My cat ___ sit by the window for hours, watching birds.", ["will", "is used to", "uses to"], "will", 'Comportament caracteristic în prezent.'),
    M("I'm not used to ___ on the left.", ["driving", "drive", "drove"], "driving"),
    M("She ___ complaining about her job.", ["was forever", "would forever be", "used forever"], "was forever"),
    M("„De regulă, nu răspund la telefon seara.”", ["As a rule, I don't answer the phone in the evening.", "Like a rule, I don't answer the phone in the evening.", "By rule, I'm not answering the phone in the evening."], "As a rule, I don't answer the phone in the evening."),
    M("Care propoziție e GREȘITĂ?", ["I would have a dog when I was young.", "I used to have a dog when I was young.", "I would walk the dog every morning."], "I would have a dog when I was young.", 'have (a deține) = stare → nu merge cu would.'),
    M("He ___ leave the lights on, however many times I tell him!", ["WILL", "used to", "is used to"], "WILL", 'Accent pe will = iritare.'),
    O("Ordonează: would / grandmother / my / sing / to / us", "My grandmother would sing to us."),
  ],
},
{
  id: 'c1-03', level: 'C1', title: 'Modale nuanțate', sub: 'may well · might as well · be bound to · could hardly · should',
  sections: [
    { h: 'may / might / could well', html: `<p><b>well</b> după modal = probabilitate <b>mai mare</b>:</p>
<ul class="ex"><li>She <b>may well</b> be right. — S-ar putea foarte bine să aibă dreptate.</li><li>Prices <b>could well</b> rise again. — E foarte posibil ca prețurile să crească din nou.</li></ul>
<p><b>might/may as well</b> = n-avem altceva mai bun de făcut: <i>The bus has gone — we <b>might as well</b> walk.</i> (Mai bine mergem pe jos.)</p>` },
    { h: 'Certitudine și așteptare', html: `<ul class="ex"><li>It's <b>bound to</b> rain. — Sigur o să plouă.</li><li>The parcel <b>should</b> arrive tomorrow. — Coletul ar trebui să ajungă mâine (așa ne așteptăm).</li><li>You <b>should have</b> received the email by now. — Ar fi trebuit să fi primit deja e-mailul.</li><li>I <b>could hardly</b> believe my eyes. — Abia îmi venea să-mi cred ochilor.</li></ul>` },
    { h: 'Nuanțe de obligație și permisiune', html: `<ul class="ex"><li>You <b>needn't</b> come. = Nu e nevoie să vii. · You <b>needn't have</b> come. = Ai venit, dar n-a fost nevoie.</li><li>You <b>are to</b> report to the manager. — Trebuie să vă prezentați la manager (ordin oficial).</li><li><b>Might</b> I make a suggestion? — Pot să fac o sugestie? (foarte formal)</li><li>You <b>could have</b> told me! — Puteai să-mi spui! (reproș)</li></ul>` },
  ],
  exercises: [
    T("Completează: We've missed the last train, so we ___ as well get a taxi.", ["might", "may"]),
    T("Completează: Don't worry about the exam — you're ___ to pass. (sigur)", "bound"),
    T("Completează (reproș): You ___ have warned me! (puteai să mă avertizezi)", "could"),
    T("Completează: I ___ hardly hear what she was saying.", "could"),
    M("The forecast is good, so the match ___ go ahead.", ["should", "must have", "can't"], "should", 'Așteptare rezonabilă.'),
    M("He ___ well be the best candidate we've ever had.", ["may", "must", "needs"], "may"),
    M("I bought far too much food. I ___.", ["needn't have bothered", "mustn't have bothered", "didn't need bother"], "needn't have bothered"),
    M("All visitors ___ sign in at reception. (regulament)", ["are to", "might", "would"], "are to"),
    M("„E foarte posibil ca ea să se fi rătăcit.”", ["She may well have got lost.", "She may as well have got lost.", "She must well get lost."], "She may well have got lost."),
    M("There's nothing on TV. We ___ go to bed.", ["might as well", "may well", "are bound to"], "might as well"),
    M("___ I ask you a personal question? (foarte politicos)", ["Might", "Must", "Shall to"], "Might"),
    M("It's eight o'clock. They ___ arrived by now.", ["should have", "should", "must to have"], "should have"),
    O("Ordonează: bound / is / to / she / find out", "She is bound to find out."),
  ],
},
{
  id: 'c1-04', level: 'C1', title: 'Limbajul precaut (hedging)', sub: 'It would seem that · tend to · arguably · to some extent',
  sections: [
    { h: 'De ce „hedging”?', html: `<p>În engleza academică și profesională, afirmațiile prea categorice par aroganțe sau neștiințifice. Se „îndulcesc” cu verbe, adverbe și structuri precaute:</p>
<ul class="ex"><li>Categoric: <i>This proves that diet causes cancer.</i></li><li>Precaut: <i>This <b>suggests</b> that diet <b>may</b> be <b>linked to</b> cancer.</i></li></ul>` },
    { h: 'Instrumente', html: `<table><tr><th>tip</th><th>exemple</th></tr>
<tr><td>verbe</td><td>seem, appear, tend, suggest, indicate</td></tr>
<tr><td>structuri</td><td><b>It would seem/appear that</b>… · <b>There is some evidence that</b>… · <b>It could be argued that</b>…</td></tr>
<tr><td>adverbe</td><td>arguably, possibly, apparently, largely, relatively</td></tr>
<tr><td>cuantificatori</td><td>to some extent, in some cases, a number of, the majority of</td></tr></table>
<ul class="ex"><li>The results <b>appear to</b> confirm our theory.</li><li>Older drivers <b>tend to</b> be more careful.</li></ul>` },
    { h: 'Hedging în conversație', html: `<ul class="ex"><li><b>I'd say</b> it's about fifty {kilometres|kilometers}. — Aș zice că…</li><li><b>I may be wrong, but</b> isn't that against the rules?</li><li>It's <b>sort of / kind of</b> complicated. (informal)</li><li><b>As far as I know</b>, the shop is still open.</li></ul>` },
  ],
  exercises: [
    T("Completează: It would ___ that the meeting has been {cancelled|canceled}. (seem/appear)", ["seem", "appear"]),
    T("Completează: Women ___ to live longer than men. (tend)", "tend"),
    T("Completează: The data ___ to suggest a link. (appear)", ["appears", "seem", "seems"]),
    T("Completează: It could be ___ that the policy has failed. (argue)", "argued"),
    M("Care variantă e cea mai precaută?", ["The findings suggest that sleep may improve memory.", "The findings prove that sleep improves memory.", "Sleep improves memory, end of story."], "The findings suggest that sleep may improve memory."),
    M("I agree with you ___ some extent.", ["to", "in", "at"], "to"),
    M("She is ___ the greatest writer of her generation.", ["arguably", "arguing", "argued"], "arguably", 'arguably = se poate susține că.'),
    M("___ I know, the offer is still valid.", ["As far as", "As long", "So far that"], "As far as"),
    M("„Pare că cineva a intrat în birou.”", ["It appears that someone has entered the office.", "It is appearing someone entered the office.", "It appears someone to have entered the office."], "It appears that someone has entered the office."),
    M("There is some evidence ___ the drug is effective.", ["that", "what", "which"], "that"),
    M("The problem is ___ due to poor planning.", ["largely", "largely of", "large"], "largely"),
    M("I ___ be wrong, but I think we've met before.", ["may", "must", "shall"], "may"),
    O("Ordonează: seem / would / it / that / mistake / a / there / was", "It would seem that there was a mistake."),
  ],
},
{
  id: 'c1-05', level: 'C1', title: 'Subjunctive și structuri formale', sub: 'I insist that he be · it\'s essential that · were I to · lest',
  sections: [
    { h: 'Subjunctivul prezent', html: `<p>După verbe și expresii de <b>cerere, recomandare, necesitate</b>, engleza formală folosește <b>forma de bază</b> a verbului pentru toate persoanele (fără -s, fără „should”):</p>
<ul class="ex"><li>They insisted that he <b>leave</b> immediately. — Au insistat să plece imediat.</li><li>It is essential that every student <b>be</b> present. — Este esențial ca fiecare student să fie prezent.</li><li>I suggest that she <b>not sign</b> the contract. — Negația: <b>not + verb</b>.</li></ul>
<p>Verbe: <b>insist, demand, recommend, suggest, propose, request, require</b>. Expresii: <b>it is essential / vital / crucial / important / imperative that</b>.</p>
<div class="tip">În engleza britanică e frecventă și varianta cu <b>should</b>: <i>I suggest that she should not sign.</i> Ambele sunt corecte.</div>` },
    { h: 'Expresii fixe cu subjunctiv', html: `<ul class="ex"><li><b>Be that as it may</b>, … — Oricum ar fi, …</li><li><b>Long live</b> the King! — Trăiască regele!</li><li><b>If need be</b>, we'll work at the weekend. — Dacă va fi nevoie, …</li><li><b>Suffice it to say</b> that we weren't happy. — Ajunge să spun că…</li><li><b>Come what may</b>, I'll be there. — Orice s-ar întâmpla, …</li></ul>` },
    { h: 'were (subjunctivul trecut) și lest', html: `<ul class="ex"><li>If I <b>were</b> you, I'd {apologise|apologize}. · I wish he <b>were</b> here.</li><li><b>Were</b> he to resign, there would be an election. — Dacă ar fi să demisioneze, …</li><li>They spoke quietly <b>lest</b> anyone <b>hear</b> them. — …ca nu cumva să-i audă cineva (foarte formal; azi: <i>in case</i>).</li></ul>` },
  ],
  exercises: [
    T("Completează cu forma corectă: The doctor recommended that he ___ (stop) smoking.", ["stop", "should stop"]),
    T("Completează: It is vital that she ___ (be) informed at once.", ["be", "should be"]),
    T("Completează (negativ): We requested that the building ___ (not / be) demolished.", ["not be", "should not be", "shouldn't be"]),
    T("Completează expresia: If need ___, I can stay late.", "be"),
    M("The committee demanded that the report ___ published.", ["be", "is", "was being"], "be"),
    M("I insist that he ___ for the damage.", ["pay", "pays", "paid"], "pay"),
    M("___ it to say, the evening was a disaster.", ["Suffice", "Sufficient", "Suffices"], "Suffice"),
    M("___ what may, we will finish this project.", ["Come", "Comes", "Coming"], "Come"),
    M("„Este esențial ca fiecare angajat să urmeze instruirea.”", ["It is essential that every employee attend the training.", "It is essential that every employee attends to the training.", "It is essential every employee to attend the training."], "It is essential that every employee attend the training."),
    M("She hid the letter lest her husband ___ it.", ["find", "finds", "will find"], "find"),
    M("___ I to win the lottery, I would travel the world.", ["Were", "Was", "If"], "Were"),
    M("Care propoziție e GREȘITĂ?", ["It's essential that he is being there.", "It's essential that he be there.", "It's essential that he should be there."], "It's essential that he is being there."),
    O("Ordonează: that / insisted / she / we / leave", "She insisted that we leave."),
  ],
},
{
  id: 'c1-06', level: 'C1', title: 'Condiționale avansate', sub: 'Should you need · Had I known · but for · otherwise · if it weren\'t for',
  sections: [
    { h: 'Inversiunea în locul lui if', html: `<table><tr><th>cu if</th><th>cu inversiune (formal)</th></tr>
<tr><td>If you need help, call me.</td><td><b>Should</b> you need help, call me.</td></tr>
<tr><td>If I were in your position…</td><td><b>Were</b> I in your position…</td></tr>
<tr><td>If they were to offer me the job…</td><td><b>Were</b> they to offer me the job…</td></tr>
<tr><td>If we had known…</td><td><b>Had</b> we known…</td></tr></table>
<p>Negația: <b>Had I not</b> seen it… (nu <s>Hadn't I seen</s>).</p>` },
    { h: 'but for, if it weren\'t for, otherwise', html: `<ul class="ex"><li><b>But for</b> your help, we would have failed. — Fără ajutorul tău, am fi eșuat.</li><li><b>If it weren't for</b> my sister, I'd be lost. — Dacă n-ar fi sora mea, …</li><li><b>If it hadn't been for</b> the rain, we'd have won. — Dacă n-ar fi fost ploaia, …</li><li>Leave now; <b>otherwise</b> you'll miss the train. — Altfel, …</li></ul>` },
    { h: 'Alte conjuncții condiționale', html: `<ul class="ex"><li><b>Supposing / Suppose</b> you lost your job, what would you do?</li><li>You can borrow it <b>on condition that</b> you return it tomorrow.</li><li><b>Even if</b> it rains, we'll go. — Chiar dacă plouă…</li><li><b>If anything</b>, the situation has got worse. — Dacă e ceva, situația s-a înrăutățit.</li><li><b>If so</b>, … / <b>If not</b>, … — Dacă da / Dacă nu, …</li></ul>` },
  ],
  exercises: [
    T("Rescrie începutul: If you should have any questions… → ___ you have any questions, please ask.", "Should"),
    T("Completează: ___ I known about the problem, I would have helped. (inversiune)", "Had"),
    T("Completează: ___ for the doctors, he would have died. (fără medici)", "But"),
    T("Completează: If it ___ for his talent, he wouldn't have got the part. (n-ar fi fost talentul lui)", ["hadn't been", "had not been"]),
    M("___ I in charge, I would change everything.", ["Were", "Was", "Had"], "Were"),
    M("___ we not left early, we would have missed the flight.", ["Had", "Have", "Should"], "Had", 'Negația: Had we not…'),
    M("Take a map; ___ you might get lost.", ["otherwise", "unless", "if not that"], "otherwise"),
    M("___ you won a million euros, what would you buy?", ["Supposing", "Providing not", "Unless"], "Supposing"),
    M("The new rules haven't helped. If ___, they've made things worse.", ["anything", "something", "so"], "anything"),
    M("„Dacă ar fi să se întoarcă, l-am primi.”", ["Were he to come back, we would welcome him.", "Was he come back, we would welcome him.", "Had he come back, we welcome him."], "Were he to come back, we would welcome him."),
    M("If it ___ for the internet, I couldn't work from home.", ["weren't", "isn't", "hadn't"], "weren't"),
    M("Should the alarm ___, leave the building immediately.", ["go off", "goes off", "went off"], "go off"),
    O("Ordonează: known / had / I / I / would / come / have", "Had I known, I would have come."),
  ],
},
{
  id: 'c1-07', level: 'C1', title: 'Inversiunea avansată', sub: 'Not only… · Little did I know · Under no circumstances · So great was…',
  sections: [
    { h: 'Expresii negative sau restrictive la început', html: `<p>Când propoziția începe cu o expresie negativă/restrictivă, urmează <b>auxiliar + subiect</b> (ca la întrebare):</p>
<ul class="ex"><li><b>Never have I</b> seen such a mess. — N-am văzut niciodată o asemenea dezordine.</li><li><b>Little did she know</b> what was waiting for her. — Nici nu bănuia ce o așteaptă.</li><li><b>Under no circumstances should you</b> open this door. — În niciun caz să nu deschizi ușa.</li><li><b>Not only did he</b> lie, <b>but</b> he also stole. — Nu numai că a mințit, dar a și furat.</li><li><b>At no time was</b> the public in danger.</li></ul>` },
    { h: 'Only…, Not until…, No sooner…', html: `<ul class="ex"><li><b>Only when</b> I got home <b>did I {realise|realize}</b> my wallet was gone. — Abia când am ajuns acasă mi-am dat seama…</li><li><b>Not until</b> the next day <b>did they</b> find him.</li><li><b>No sooner had</b> we sat down <b>than</b> the phone rang. — Nici nu ne-am așezat bine, că a sunat telefonul.</li><li><b>Hardly / Scarcely had</b> I arrived <b>when</b> it started to rain.</li><li><b>Only by</b> working together <b>can we</b> solve this.</li></ul>
<div class="tip">Inversiunea e în propoziția <b>principală</b>: <i>Only when I got home did I {realise|realize}</i> (nu <s>did I get home</s>).</div>` },
    { h: 'So / Such și locuri', html: `<ul class="ex"><li><b>So great was</b> the demand that tickets sold out in minutes.</li><li><b>Such was</b> his anger that he couldn't speak.</li><li><b>On no account</b> must you tell her.</li><li>(literar) <b>Down came</b> the rain. <b>Here comes</b> the bus.</li></ul>` },
  ],
  exercises: [
    T("Completează: Never ___ I been so embarrassed in my life.", "have"),
    T("Completează: Little ___ we know that the house was haunted.", "did"),
    T("Completează: No sooner had she left ___ he arrived.", "than"),
    T("Completează: Not only ___ she speak French, but she also speaks Arabic.", "does"),
    M("Under no circumstances ___ leave your bag unattended.", ["should you", "you should", "you must to"], "should you"),
    M("Only when the music stopped ___ how late it was.", ["did we notice", "we noticed", "noticed we"], "did we notice"),
    M("Hardly had I closed my eyes ___ the baby started crying.", ["when", "than", "that"], "when"),
    M("So ___ that nobody could hear her.", ["quietly did she speak", "quietly she spoke", "quiet she did speak"], "quietly did she speak"),
    M("___ was the noise that we couldn't sleep.", ["Such", "So", "Too"], "Such"),
    M("„Abia după ce a plecat am înțeles ce voia să spună.”", ["Only after he had left did I understand what he meant.", "Only after he had left I understood what he meant.", "Only after did he leave I understood what he meant."], "Only after he had left did I understand what he meant."),
    M("At no time ___ the passengers in any danger.", ["were", "they were", "was being"], "were"),
    M("Not until the end of the film ___ who the killer was.", ["did we find out", "we found out", "found we out"], "did we find out"),
    O("Ordonează: account / on / no / must / tell / you / him", "On no account must you tell him."),
  ],
},
{
  id: 'c1-08', level: 'C1', title: 'Cleft sentences și fronting', sub: 'It\'s not that… · What I can\'t stand is… · Strange as it may seem',
  sections: [
    { h: 'Cleft avansat (recapitulare + extindere)', html: `<ul class="ex"><li><b>It was</b> only when she spoke <b>that</b> I {recognised|recognized} her. — Abia când a vorbit am recunoscut-o.</li><li><b>What</b> really annoys me <b>is</b> the noise. — Ce mă enervează de fapt e zgomotul.</li><li><b>It's not that</b> I don't like him; <b>it's just that</b> he talks too much. — Nu că nu l-aș plăcea, doar că vorbește prea mult.</li><li><b>The reason (why)</b> I called <b>is that</b> I need your help.</li><li><b>What</b> they did <b>was (to)</b> cancel the whole event.</li></ul>` },
    { h: 'Fronting: aducerea unui element în față', html: `<p>Pentru contrast sau efect, un complement sau adjectiv poate trece la începutul propoziției:</p>
<ul class="ex"><li><b>That</b> I can understand. <b>This</b> I can't accept. — Asta pot să înțeleg. Asta nu pot accepta.</li><li><b>Strange as it may seem</b>, I enjoyed the exam. — Oricât de ciudat ar părea, …</li><li><b>Much as</b> I admire her, I can't agree. — Oricât de mult o admir, …</li><li><b>Try as he might</b>, he couldn't open it. — Oricât a încercat, …</li></ul>` },
    { h: 'Nor / Neither și so cu inversiune', html: `<ul class="ex"><li>I don't eat meat, <b>nor do I</b> eat fish. — Nu mănânc carne, nici pește.</li><li>She was tired, <b>as were</b> the others. — Era obosită, ca și ceilalți.</li><li>He can't swim, and <b>neither can</b> his brother.</li></ul>` },
  ],
  exercises: [
    T("Completează: It's not ___ I'm angry; it's just that I'm disappointed.", "that"),
    T("Completează: ___ I need most right now is a long holiday.", "What"),
    T("Completează: Strange ___ it may seem, I've never seen the sea.", "as"),
    T("Completează: ___ as I like him, I can't lend him any more money.", "Much"),
    M("It was the manager ___ made the final decision.", ["who", "which", "what"], "who"),
    M("___ he did was to resign on the spot.", ["What", "That", "Which"], "What"),
    M("Try ___ she might, she couldn't remember his name.", ["as", "though", "so"], "as"),
    M("I've never been to Asia, ___ have I ever wanted to.", ["nor", "neither not", "or"], "nor"),
    M("The reason I'm late ___ my car broke down.", ["is that", "is because of", "because"], "is that"),
    M("„Nu că n-aș vrea să vin, doar că sunt foarte ocupat.”", ["It's not that I don't want to come; it's just that I'm very busy.", "It's not what I don't want to come; just I'm very busy.", "Not that I don't want come, only I'm very busy."], "It's not that I don't want to come; it's just that I'm very busy."),
    M("She voted for the plan, as ___ most of her colleagues.", ["did", "were", "had done it"], "did"),
    M("___ I can't understand is why she said yes.", ["What", "That", "It"], "What"),
    O("Ordonează: as / it / may / sound / strange / , / I / agree", "Strange as it may sound, I agree."),
  ],
},
{
  id: 'c1-09', level: 'C1', title: 'Emfaza', sub: 'I do understand · the very best · no doubt whatsoever · Why on earth…?',
  sections: [
    { h: 'do / does / did emfatic', html: `<p>În afirmative, <b>do/does/did + infinitiv</b> subliniază sau contrazice:</p>
<ul class="ex"><li>I <b>do</b> understand your point. — Chiar înțeleg ce vrei să spui.</li><li>She <b>did</b> call — you just didn't hear the phone. — Chiar a sunat.</li><li><b>Do</b> sit down! — Luați loc, vă rog! (invitație caldă)</li></ul>
<p>Cu alte auxiliare se accentuează auxiliarul: <i>I <b>HAVE</b> finished!</i> · <i>It <b>IS</b> important.</i></p>` },
    { h: 'Cuvinte de intensificare', html: `<ul class="ex"><li><b>the very</b>: This is <b>the very</b> book I was looking for. — Exact cartea pe care o căutam. · at <b>the very</b> end</li><li><b>whatsoever / at all</b> după negații: I have no doubt <b>whatsoever</b>. — Nu am absolut nicio îndoială.</li><li><b>on earth / ever</b> în întrebări: What <b>on earth</b> are you doing? · Why <b>ever</b> did you say that?</li><li><b>-self</b> pentru accent: The president <b>himself</b> came. — A venit chiar președintele.</li><li><b>such / so</b>: It was <b>such</b> a relief! · I'm <b>so</b> sorry.</li></ul>` },
    { h: 'Repetare și structuri de accent', html: `<ul class="ex"><li>We waited and waited. — Am tot așteptat.</li><li>The <b>more</b> I think about it, the <b>less</b> I like it.</li><li><b>Not a single</b> person helped. — Nici măcar o persoană n-a ajutat.</li><li><b>By far</b> the best. · <b>Easily</b> the most expensive.</li></ul>` },
  ],
  exercises: [
    T("Completează (emfază): I ___ hope you'll come to the party. (do)", "do"),
    T("Completează: He ___ {apologise|apologize} in the end, although it took him a week. (did)", "did"),
    T("Completează: There is no evidence ___. (absolut deloc)", ["whatsoever", "at all"]),
    T("Completează: What on ___ is that noise?", "earth"),
    M("That's ___ thing I was going to say!", ["the very", "the much", "very the"], "the very"),
    M("“You didn't lock the door.” “I ___ lock it!”", ["did", "do", "have"], "did"),
    M("The queen ___ opened the new hospital.", ["herself", "her own", "by herself alone"], "herself"),
    M("___ a single person came to the meeting.", ["Not", "No", "None"], "Not"),
    M("___ sit down and make yourself at home!", ["Do", "Does", "Be"], "Do"),
    M("„Chiar îmi place ideea ta.”", ["I do like your idea.", "I like do your idea.", "I am do like your idea."], "I do like your idea."),
    M("It's ___ the best film I've seen this year.", ["by far", "by much", "very far"], "by far"),
    M("Why ___ did you agree to that?", ["ever", "never", "even"], "ever"),
    O("Ordonează: do / I / think / you / should / {apologise|apologize}", "I do think you should {apologise|apologize}."),
  ],
},
{
  id: 'c1-10', level: 'C1', title: 'Elipsa și substituția', sub: 'I think so · I hope not · do so · one / ones · I\'d love to',
  sections: [
    { h: 'so / not în loc de o propoziție', html: `<ul class="ex"><li>“Will it rain?” “I <b>think so</b>. / I <b>hope not</b>.” — Cred că da. / Sper că nu.</li><li>“Is he coming?” “I'm <b>afraid not</b>.” · “I <b>suppose so</b>.”</li><li>Cu think/believe/expect, negația se pune de obicei pe verb: <i>I <b>don't think so</b></i> (mai natural decât <i>I think not</i>).</li></ul>` },
    { h: 'do so, one/ones, that of', html: `<ul class="ex"><li>He promised to call, but he didn't <b>do so</b>. — …dar n-a făcut-o.</li><li>“Which jacket?” “The blue <b>one</b>.” · I prefer the old <b>ones</b>.</li><li>The population of Tokyo is larger than <b>that of</b> London. — …decât cea a Londrei.</li><li>Her results are better than <b>those of</b> her classmates.</li></ul>` },
    { h: 'Elipsa: omiterea cuvintelor repetate', html: `<ul class="ex"><li>“Are you coming?” “I'd love <b>to</b>.” — păstrezi <b>to</b>, omiți verbul.</li><li>She can't swim, but her brother <b>can</b>. · I haven't finished, but Tom <b>has</b>.</li><li>(informal) “<b>Sounds</b> good.” “<b>Anything</b> else?” “<b>Seen</b> Maria?”</li><li>He said he would help, and he <b>did</b>.</li></ul>
<div class="tip">Româna repetă adesea verbul sau folosește „da/nu”; engleza preferă auxiliarul: <i>“Do you like it?” “Yes, I do.”</i></div>` },
  ],
  exercises: [
    T("Răspunde: “Is the shop open on Sunday?” “I think ___.” (cred că da)", "so"),
    T("Răspunde: “Will it be expensive?” “I hope ___.” (sper că nu)", "not"),
    T("Completează: “Would you like to join us?” “I'd love ___.”", "to"),
    T("Completează: The climate of Spain is warmer than ___ of Scotland.", "that"),
    M("“Did you lock the car?” “I ___.”", ["don't think so", "don't think it", "think not so"], "don't think so"),
    M("Applicants who wish to apply should ___ by Friday.", ["do so", "do it so", "make so"], "do so"),
    M("I don't like these shoes. Can I see the black ___?", ["ones", "one", "those ones of"], "ones"),
    M("He said he'd finish it, and he ___.", ["did", "finished it did", "was"], "did"),
    M("I can't speak Chinese, but my sister ___.", ["can", "does", "speaks it can"], "can"),
    M("“Is there any coffee left?” “I'm afraid ___.”", ["not", "no", "so"], "not"),
    M("Her paintings are more popular than ___ of her husband.", ["those", "that ones", "them"], "those"),
    M("„— Ai terminat? — Încă nu.”", ["“Have you finished?” “Not yet.”", "“Have you finished?” “Yet not.”", "“Have you finished?” “No still.”"], "“Have you finished?” “Not yet.”"),
    O("Ordonează: so / don't / I / think", "I don't think so."),
  ],
},
];
