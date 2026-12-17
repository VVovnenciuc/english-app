// Lecții de gramatică C1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'c1-11', level: 'C1', title: 'Nominalizarea (stilul academic)', sub: 'They decided → The decision · the failure to act',
  sections: [
    { h: 'Ce este nominalizarea', html: `<p>Stilul formal transformă <b>verbele și adjectivele în substantive</b>. Textul devine mai dens, mai impersonal și mai „academic”:</p>
<ul class="ex"><li>The government <b>decided</b> to raise taxes, which <b>surprised</b> everyone. → <b>The government's decision</b> to raise taxes came as <b>a surprise</b> to everyone.</li><li>Prices <b>increased</b> sharply. → There was <b>a sharp increase</b> in prices.</li><li>Because the team <b>failed to act</b>… → <b>The team's failure to act</b>…</li></ul>
<div class="tip">Adverbul devine adjectiv: <i>increased <b>sharply</b></i> → <i>a <b>sharp</b> increase</i>.</div>` },
    { h: 'Sufixe frecvente', html: `<table><tr><th>verb/adjectiv</th><th>substantiv</th></tr>
<tr><td>decide, conclude, expand</td><td>decision, conclusion, expansion</td></tr>
<tr><td>fail, refuse, approve</td><td>failure, refusal, approval</td></tr>
<tr><td>develop, achieve, improve</td><td>development, achievement, improvement</td></tr>
<tr><td>available, possible, complex</td><td>availability, possibility, complexity</td></tr>
<tr><td>aware, effective, willing</td><td>awareness, effectiveness, willingness</td></tr></table>` },
    { h: 'Atenție la exagerare', html: `<p>Prea multă nominalizare face textul greu: <i><s>The implementation of the introduction of the policy…</s></i>. La C1 Advanced, folosește-o în eseuri și rapoarte, dar păstrează verbele în e-mailuri informale și povestiri.</p>
<ul class="ex"><li>Prepoziții tipice: <b>an increase in</b>, <b>a decline in</b>, <b>the effect of X on Y</b>, <b>a lack of</b>, <b>the failure to</b>, <b>a refusal to</b>.</li></ul>` },
  ],
  exercises: [
    T("Substantivul de la „refuse”:", "refusal"),
    T("Substantivul de la „available”:", "availability"),
    T("Substantivul de la „fail”:", "failure"),
    T("Completează: There has been a sharp ___ in unemployment. (rise/increase)", ["rise", "increase"]),
    M("„Prices fell dramatically.” → There was a ___ fall in prices.", ["dramatic", "dramatically", "drama"], "dramatic"),
    M("„They were not aware of the danger.” → Their lack of ___ was worrying.", ["awareness", "aware", "awaring"], "awareness"),
    M("The ___ of the new rules caused confusion.", ["introduction", "introduce", "introducing of"], "introduction"),
    M("There has been a decline ___ the number of visitors.", ["in", "of", "at"], "in"),
    M("„The company expanded quickly, which created many jobs.”", ["The company's rapid expansion created many jobs.", "The company rapid expanding created many jobs.", "The company's rapidly expand created many jobs."], "The company's rapid expansion created many jobs."),
    M("The minister's ___ to answer questions angered journalists.", ["refusal", "refuse", "refusing of"], "refusal"),
    M("We were impressed by the ___ of the system.", ["complexity", "complex", "complexness"], "complexity"),
    M("The effect of social media ___ young people is widely discussed.", ["on", "to", "at"], "on"),
    O("Ordonează: decision / the / surprised / everyone / government's", "The government's decision surprised everyone."),
  ],
},
{
  id: 'c1-12', level: 'C1', title: 'Pasivul avansat', sub: 'get-passive · to be done · being done · having been told',
  sections: [
    { h: 'Infinitivul și gerunziul pasiv', html: `<ul class="ex"><li>I want <b>to be told</b> the truth. — Vreau să mi se spună adevărul.</li><li>She hates <b>being interrupted</b>. — Urăște să fie întreruptă.</li><li>He was proud of <b>having been chosen</b>. — Era mândru că fusese ales.</li><li>The work needs <b>to be finished</b> / needs <b>finishing</b> by Friday.</li></ul>` },
    { h: 'get-passive', html: `<p><b>get + participiu</b> = pasiv informal, mai ales pentru ceva neașteptat sau neplăcut:</p>
<ul class="ex"><li>He <b>got fired</b> last week. — A fost concediat.</li><li>Our car <b>got stolen</b>. · I <b>got stuck</b> in traffic.</li><li>Expresii: get married, get dressed, get lost, get involved, get paid.</li></ul>` },
    { h: 'Pasivul cu verbe de opinie și verbe cu două obiecte', html: `<ul class="ex"><li><b>It is thought that</b> the painting is fake. = The painting <b>is thought to be</b> fake.</li><li>The thieves <b>are believed to have escaped</b> abroad. — Se crede că hoții au fugit în străinătate.</li><li>She <b>was given</b> an award. (mai natural decât <i>An award was given to her</i>)</li><li><b>There is said to be</b> gold in these hills. — Se spune că ar fi aur…</li></ul>
<div class="tip">Româna folosește adesea „se” (<i>se crede, se spune</i>); engleza — pasivul personal.</div>` },
  ],
  exercises: [
    T("Completează: I don't like ___ (tell) what to do.", "being told"),
    T("Completează: The documents need ___ (sign) by tomorrow.", ["to be signed", "signing"]),
    T("Completează: He's believed ___ (leave) the country last night.", "to have left"),
    T("Completează (get-passive): My phone ___ (steal) on the train yesterday.", "got stolen"),
    M("She was delighted at ___ for the job.", ["having been chosen", "having chosen", "being choose"], "having been chosen"),
    M("The minister is said ___ about the problem for months.", ["to have known", "to know having", "having known"], "to have known"),
    M("There ___ to be over a million people at the concert.", ["are reported", "reported", "is reporting"], "are reported"),
    M("I hope ___ to the party.", ["to be invited", "being invite", "to invite me"], "to be invited"),
    M("They ___ married last spring.", ["got", "were get", "had got been"], "got"),
    M("„Se crede că artistul s-a născut la Napoli.”", ["The artist is believed to have been born in Naples.", "The artist is believed being born in Naples.", "It believes the artist was born in Naples."], "The artist is believed to have been born in Naples."),
    M("The children were ___ a lesson in road safety.", ["given", "giving", "give to"], "given"),
    M("Nobody likes ___ at.", ["being laughed", "to laugh", "be laughed"], "being laughed"),
    O("Ordonează: is / thought / painting / the / to / be / fake", "The painting is thought to be fake."),
  ],
},
{
  id: 'c1-13', level: 'C1', title: 'Construcții participiale și absolute', sub: 'Having finished · Given the time · Weather permitting · With prices rising',
  sections: [
    { h: 'Participiile pentru a lega idei', html: `<ul class="ex"><li><b>Having finished</b> the report, she went home. — După ce a terminat raportul, …</li><li><b>Not knowing</b> what to say, I kept quiet. — Neștiind ce să spun, …</li><li><b>Built</b> in 1890, the bridge is still in use. — Construit în 1890, …</li><li><b>Having been warned</b>, we took extra care.</li></ul>
<div class="tip">Subiectul participiului trebuie să fie <b>același</b> cu cel al propoziției principale: <s>Walking down the street, the rain started</s> (ploaia nu merge pe stradă!).</div>` },
    { h: 'Construcții absolute (cu subiect propriu)', html: `<ul class="ex"><li><b>The work done</b>, we went out for dinner. — Odată treaba făcută, …</li><li><b>Weather permitting</b>, we'll eat outside. — Dacă vremea permite, …</li><li><b>With prices rising</b>, many families are struggling. — Cu prețurile în creștere, …</li><li><b>All things considered</b>, it was a success.</li></ul>` },
    { h: 'Participii folosite ca prepoziții', html: `<ul class="ex"><li><b>Given</b> the circumstances, you did well. — Având în vedere circumstanțele…</li><li><b>Considering</b> his age, he's very fit.</li><li><b>Judging by</b> her face, the news was bad.</li><li><b>Generally speaking</b>, people are kind.</li><li><b>Provided / Providing</b> (that) you pay, you can stay.</li></ul>` },
  ],
  exercises: [
    T("Completează: ___ (finish) his speech, he sat down. (după ce terminase)", "Having finished"),
    T("Completează: ___ (not / have) a key, she had to wait outside.", "Not having"),
    T("Completează: Weather ___, the concert will be held outdoors.", "permitting"),
    T("Completează: ___ by her expression, she wasn't pleased. (judge)", "Judging"),
    M("___ in 1850, the hotel has been fully restored.", ["Built", "Building", "Having built"], "Built"),
    M("Care propoziție e corectă?", ["Walking home, I saw an accident.", "Walking home, an accident happened.", "Walking home, the accident was seen."], "Walking home, I saw an accident."),
    M("___ the circumstances, I think we did quite well.", ["Given", "Giving", "Gave"], "Given"),
    M("With unemployment ___, the government is under pressure.", ["rising", "rises", "rose"], "rising"),
    M("___ been told the truth, he felt betrayed.", ["Having", "Has", "Being"], "Having"),
    M("„Odată formalitățile încheiate, am putut intra.”", ["The formalities completed, we were allowed in.", "The formalities completing, we were allowed in.", "Completed the formalities, we allowed in."], "The formalities completed, we were allowed in."),
    M("___ his lack of experience, he did a great job.", ["Considering", "Considered", "To consider"], "Considering"),
    M("___ speaking, men are taller than women.", ["Generally", "General", "{Generalising|Generalizing}"], "Generally"),
    O("Ordonează: lost / having / map / the / we / asked / for / directions", "Having lost the map, we asked for directions."),
  ],
},
{
  id: 'c1-14', level: 'C1', title: 'Relative avansate', sub: 'whereby · in which case · some of whom · whoever · whatever',
  sections: [
    { h: 'Prepoziție + which / whom (formal)', html: `<ul class="ex"><li>The person <b>to whom</b> I spoke was very helpful. (informal: <i>The person I spoke to</i>)</li><li>The company <b>for which</b> she works is Swiss.</li><li>a system <b>whereby</b> users vote online — un sistem prin care…</li><li>the extent <b>to which</b> … — măsura în care…</li></ul>` },
    { h: 'Cuantificatori + of whom / of which', html: `<ul class="ex"><li>I have three brothers, <b>all of whom</b> live abroad. — …care locuiesc toți în străinătate.</li><li>She wrote ten novels, <b>the best of which</b> is her first. — …dintre care cel mai bun…</li><li>He made two offers, <b>neither of which</b> was accepted.</li><li>The train may be late, <b>in which case</b> we'll take a taxi. — …caz în care…</li><li>He passed the exam, <b>which</b> surprised everyone. (which = întreaga propoziție)</li></ul>` },
    { h: 'whoever, whatever, wherever, however', html: `<ul class="ex"><li><b>Whoever</b> wins will get a prize. — Oricine câștigă…</li><li>Take <b>whatever</b> you need. — Ia tot ce-ți trebuie.</li><li><b>However</b> hard I try, I can't do it. — Oricât de mult încerc…</li><li><b>Whatever</b> happens, stay calm. · Sit <b>wherever</b> you like.</li></ul>` },
  ],
  exercises: [
    T("Completează: The woman to ___ I was introduced is a famous architect.", "whom"),
    T("Completează: I've got two cars, neither of ___ works.", "which"),
    T("Completează: She has four children, all of ___ are musicians.", "whom"),
    T("Completează: It may rain, in ___ case we'll stay inside.", "which"),
    M("They introduced a scheme ___ employees can buy shares cheaply.", ["whereby", "whereas", "wherever"], "whereby"),
    M("___ broke the window must pay for it.", ["Whoever", "Whatever", "Who"], "Whoever"),
    M("___ hard he works, he never earns enough.", ["However", "Whatever", "Although"], "However"),
    M("The speed at ___ technology changes is amazing.", ["which", "that", "what"], "which"),
    M("He {apologised|apologized}, ___ was the right thing to do.", ["which", "that", "what"], "which"),
    M("„Am citit trei rapoarte, dintre care niciunul nu era util.”", ["I read three reports, none of which was useful.", "I read three reports, none of them which was useful.", "I read three reports, which none was useful."], "I read three reports, none of which was useful."),
    M("You can invite ___ you like.", ["whoever", "whatever", "wherever"], "whoever"),
    M("The extent ___ which the policy has worked is unclear.", ["to", "in", "of"], "to"),
    O("Ordonează: whatever / you / happens / don't / panic", "Whatever happens, don't panic."),
  ],
},
{
  id: 'c1-15', level: 'C1', title: 'Structuri verbale avansate', sub: 'I\'d rather you didn\'t · it\'s high time · have someone do · can\'t help -ing',
  sections: [
    { h: 'would rather / it\'s time + trecut', html: `<ul class="ex"><li>I'd rather <b>you didn't</b> smoke here. — Aș prefera să nu fumezi aici.</li><li>I'd rather <b>you had told</b> me earlier. — Aș fi preferat să-mi fi spus mai devreme.</li><li>It's (high) time we <b>left</b>. — E (cu adevărat) timpul să plecăm.</li><li>I'd sooner walk than wait. — Aș prefera să merg pe jos decât să aștept.</li></ul>` },
    { h: 'Verb + obiect + infinitiv / -ing', html: `<ul class="ex"><li>I'll <b>have</b> the receptionist <b>call</b> you. — O să o rog pe recepționeră să te sune.</li><li>She <b>got</b> him <b>to fix</b> the car. — L-a convins să repare mașina.</li><li>I can't <b>imagine</b> him <b>working</b> in an office.</li><li>They <b>made</b> us <b>wait</b>. → pasiv: We <b>were made to wait</b>.</li><li>I <b>saw</b> her <b>cross</b> the road (toată acțiunea) / <b>crossing</b> (o parte din ea).</li></ul>` },
    { h: 'Expresii urmate de -ing', html: `<ul class="ex"><li>I <b>can't help laughing</b>. — Nu mă pot abține să nu râd.</li><li><b>It's no use / no good</b> complaining. — N-are rost să te plângi.</li><li><b>There's no point in</b> waiting.</li><li>The film is <b>worth seeing</b>.</li><li>I <b>look forward to hearing</b> from you.</li><li>She <b>objects to being</b> called “dear”.</li></ul>` },
  ],
  exercises: [
    T("Completează: I'd rather you ___ (not / tell) anyone about this.", ["didn't tell", "did not tell"]),
    T("Completează: It's high time you ___ (find) a job.", "found"),
    T("Completează: I can't help ___ (worry) about her.", "worrying"),
    T("Completează: I'll have the technician ___ (check) your computer.", "check"),
    M("It's no use ___ to him — he never listens.", ["talking", "to talk", "talk"], "talking"),
    M("We were made ___ for two hours.", ["to wait", "wait", "waiting"], "to wait", 'La pasiv, make primește to.'),
    M("She finally got her brother ___ her move house.", ["to help", "help", "helped"], "to help"),
    M("I'd rather you ___ me the truth yesterday.", ["had told", "told", "have told"], "had told"),
    M("The museum is well worth ___.", ["visiting", "to visit", "visit"], "visiting"),
    M("„Aș prefera să nu vii mâine.”", ["I'd rather you didn't come tomorrow.", "I'd rather you don't to come tomorrow.", "I'd prefer you not coming tomorrow would."], "I'd rather you didn't come tomorrow."),
    M("I look forward to ___ you next week.", ["meeting", "meet", "be meeting"], "meeting"),
    M("I heard someone ___ my name, so I turned round.", ["call", "to call", "called"], "call"),
    O("Ordonează: time / it's / we / went / home", "It's time we went home."),
  ],
},
{
  id: 'c1-16', level: 'C1', title: 'Comparații avansate', sub: 'every bit as · all the more · nowhere near · as if · like vs as',
  sections: [
    { h: 'Grade fine de comparație', html: `<ul class="ex"><li>She's <b>every bit as</b> talented <b>as</b> her sister. — E la fel de talentată în toate privințele.</li><li>It's <b>nowhere near as</b> good <b>as</b> the book. — Nici pe departe la fel de bun.</li><li>This is <b>considerably / significantly</b> more expensive.</li><li>He's <b>marginally / slightly</b> taller.</li><li>It was <b>all the more</b> surprising <b>because</b> nobody expected it. — Cu atât mai surprinzător cu cât…</li></ul>` },
    { h: 'as if / as though', html: `<ul class="ex"><li>He talks <b>as if</b> he knows everything. (poate chiar știe)</li><li>He talks <b>as if</b> he <b>knew</b> everything. (dar nu știe — ireal)</li><li>She looked <b>as though</b> she <b>had seen</b> a ghost.</li><li>(informal) It looks <b>like</b> it's going to rain.</li></ul>` },
    { h: 'like vs as', html: `<table><tr><th>like = asemănător cu</th><th>as = în calitate de / cum</th></tr>
<tr><td>She works <b>like</b> a slave. (dar nu e sclavă)</td><td>She works <b>as</b> a teacher. (e profesoară)</td></tr>
<tr><td><b>like</b> + substantiv</td><td><b>as</b> + propoziție: Do <b>as</b> I say.</td></tr></table>
<ul class="ex"><li><b>As</b> I said, … · <b>As</b> expected, … · <b>Such as</b> = cum ar fi.</li></ul>` },
  ],
  exercises: [
    T("Completează: The sequel is nowhere ___ as good as the original.", "near"),
    T("Completează: He's every ___ as clever as his father.", "bit"),
    T("Completează: She works ___ a nurse in a big hospital. (as/like)", "as"),
    T("Completează: The victory was all the ___ impressive because two players were injured.", "more"),
    M("He spends money as if he ___ a millionaire. (dar nu e)", ["were", "is", "has been"], "were"),
    M("Don't treat me ___ a child!", ["like", "as", "such"], "like"),
    M("___ I told you yesterday, the meeting is at ten.", ["As", "Like", "Such"], "As"),
    M("The new model is ___ more efficient than the old one.", ["considerably", "considerable", "very"], "considerably"),
    M("She looked as though she ___ all night.", ["hadn't slept", "doesn't sleep", "hasn't sleep"], "hadn't slept"),
    M("„Nu e nici pe departe atât de greu pe cât crezi.”", ["It's nowhere near as difficult as you think.", "It's not near so difficult like you think.", "It's anywhere near difficult as you think."], "It's nowhere near as difficult as you think."),
    M("We visited several cities, ___ Rome and Florence.", ["such as", "like as", "as like"], "such as"),
    M("It looks ___ it's going to snow.", ["as if", "as", "such as"], "as if"),
    O("Ordonează: as / bit / every / she's / good / as / her / brother", "She's every bit as good as her brother."),
  ],
},
{
  id: 'c1-17', level: 'C1', title: 'Concesie și legături formale', sub: 'albeit · much as · however much · notwithstanding · whereas',
  sections: [
    { h: 'Concesie avansată', html: `<ul class="ex"><li><b>Much as</b> I love him, I can't live with him. — Oricât de mult îl iubesc…</li><li><b>However much</b> you pay, it won't be enough.</li><li>The plan worked, <b>albeit</b> slowly. — …deși încet (albeit + adjectiv/adverb/substantiv).</li><li><b>Notwithstanding</b> the cost, the project went ahead. — În ciuda costului…</li><li><b>Even though</b> / <b>Even if</b> — chiar dacă (real / ipotetic).</li></ul>` },
    { h: 'Cauză, rezultat, scop (formal)', html: `<table><tr><th>sens</th><th>conectori</th></tr>
<tr><td>cauză</td><td>given that, in view of, on the grounds that, seeing that</td></tr>
<tr><td>rezultat</td><td>hence, thus, thereby, consequently</td></tr>
<tr><td>scop</td><td>with a view to + -ing, so as to, to that end</td></tr>
<tr><td>condiție</td><td>in the event of, provided that, insofar as</td></tr></table>
<ul class="ex"><li>Costs rose; <b>hence</b> the price increase.</li><li>She moved to Paris <b>with a view to</b> study<b>ing</b> art.</li></ul>` },
    { h: 'Punctuația conectorilor', html: `<ul class="ex"><li><b>However</b>, <b>Nevertheless</b>, <b>Consequently</b> — la început de propoziție, urmați de virgulă.</li><li><b>whereas / while</b> leagă două propoziții în aceeași frază.</li><li><b>Despite / In spite of</b> + substantiv sau -ing: <i>Despite feeling ill, she went.</i></li></ul>` },
  ],
  exercises: [
    T("Completează: ___ as I admire her work, I find her difficult. (oricât)", "Much"),
    T("Completează: It was a success, ___ a modest one. (deși)", "albeit"),
    T("Completează: ___ the bad weather, the race went ahead. (notwithstanding/despite)", ["Notwithstanding", "Despite"]),
    T("Completează: He's learning Spanish with a view ___ moving to Madrid.", "to"),
    M("___ much money he makes, he's never satisfied.", ["However", "Whatever", "Although"], "However"),
    M("The roads were icy; ___ the accident.", ["hence", "whereas", "albeit"], "hence"),
    M("Some prefer the city, ___ others prefer the country.", ["whereas", "whereby", "hence"], "whereas"),
    M("___ feeling tired, she finished the marathon.", ["Despite", "Although", "Even"], "Despite"),
    M("I'll lend you the car ___ you drive carefully.", ["provided that", "in spite of", "albeit"], "provided that"),
    M("„Cu toate dovezile, juriul l-a achitat.”", ["Notwithstanding the evidence, the jury acquitted him.", "Notwithstanding of the evidence, the jury acquitted him.", "Despite of the evidence, the jury acquitted him."], "Notwithstanding the evidence, the jury acquitted him."),
    M("He signed the contract, ___ agreeing to all the terms.", ["thereby", "whereby", "whereas"], "thereby"),
    M("I'll come ___ I have to walk all the way. (chiar dacă — ipotetic)", ["even if", "even though", "albeit"], "even if"),
    O("Ordonează: as / love / I / much / him", "Much as I love him."),
  ],
},
{
  id: 'c1-18', level: 'C1', title: 'Colocații', sub: 'heavy rain · bitterly disappointed · pose a threat · draw a conclusion',
  sections: [
    { h: 'Adjectiv + substantiv', html: `<p>Colocațiile sunt combinații pe care vorbitorii nativi le folosesc automat. Traducerea cuvânt cu cuvânt dă greșeli:</p>
<ul class="ex"><li><b>heavy</b> rain/traffic (nu <s>strong rain</s>) · <b>strong</b> coffee/wind · <b>high</b> temperature/price</li><li>a <b>narrow</b> escape — scăpare la limită · a <b>broad</b> range · a <b>sharp</b> rise</li><li><b>common</b> sense · <b>vast</b> majority · <b>fierce</b> competition</li></ul>` },
    { h: 'Adverb + adjectiv', html: `<ul class="ex"><li><b>bitterly</b> disappointed/cold · <b>deeply</b> concerned/moved</li><li><b>highly</b> unlikely/recommended · <b>fully</b> aware · <b>utterly</b> ridiculous</li><li><b>painfully</b> slow/shy · <b>widely</b> known/regarded</li></ul>` },
    { h: 'Verb + substantiv', html: `<table><tr><th>verb</th><th>colocații</th></tr>
<tr><td>draw</td><td>a conclusion, a distinction, attention to</td></tr>
<tr><td>pose</td><td>a threat, a question, a problem</td></tr>
<tr><td>raise</td><td>awareness, a family, concerns</td></tr>
<tr><td>meet</td><td>a deadline, a need, expectations</td></tr>
<tr><td>pay</td><td>attention, tribute, a compliment</td></tr>
<tr><td>strike</td><td>a balance, a deal, a chord</td></tr></table>` },
  ],
  exercises: [
    T("Completează: There was ___ traffic on the motorway. (intens)", "heavy"),
    T("Completează: We need to ___ a balance between work and rest. (strike/find)", ["strike", "find"]),
    T("Completează: Climate change ___ a serious threat to coastal cities.", ["poses", "represents"]),
    T("Completează: I was ___ disappointed with the result. (amarnic)", "bitterly"),
    M("The film is ___ recommended.", ["highly", "highly much", "high"], "highly"),
    M("We managed to ___ the deadline.", ["meet", "reach at", "do"], "meet"),
    M("What conclusions can we ___ from the data?", ["draw", "pull", "make out"], "draw"),
    M("She had a ___ escape when a tree fell next to her car.", ["narrow", "thin", "short"], "narrow"),
    M("The ___ majority of people support the plan.", ["vast", "wide", "big much"], "vast"),
    M("„Am fost profund mișcat de discursul ei.”", ["I was deeply moved by her speech.", "I was strongly moved by her speech.", "I was heavily moved by her speech."], "I was deeply moved by her speech."),
    M("The new law has ___ concerns among teachers.", ["raised", "risen", "arisen"], "raised"),
    M("There is ___ competition between the two companies.", ["fierce", "hard-working", "heavy"], "fierce"),
    O("Ordonează: are / fully / we / aware / of / risks / the", "We are fully aware of the risks."),
  ],
},
{
  id: 'c1-19', level: 'C1', title: 'Idiomuri și expresii fixe', sub: 'binomials · the tip of the iceberg · sit on the fence',
  sections: [
    { h: 'Binomiale (perechi fixe)', html: `<p>Ordinea cuvintelor e fixă — nu se inversează:</p>
<ul class="ex"><li><b>pros and cons</b> — avantaje și dezavantaje</li><li><b>sick and tired</b> of — sătul până peste cap</li><li><b>by and large</b> — în general · <b>now and then</b> — din când în când</li><li><b>peace and quiet</b> · <b>safe and sound</b> · <b>trial and error</b> · <b>odds and ends</b> (mărunțișuri) · <b>first and foremost</b></li></ul>` },
    { h: 'Idiomuri frecvente la C1', html: `<ul class="ex"><li><b>the tip of the iceberg</b> — vârful aisbergului</li><li><b>a blessing in disguise</b> — un rău spre bine</li><li><b>sit on the fence</b> — a nu lua poziție</li><li><b>cut corners</b> — a lucra de mântuială</li><li><b>the last straw</b> — picătura care a umplut paharul</li><li><b>turn a blind eye</b> — a închide ochii</li><li><b>up in the air</b> — nehotărât</li></ul>` },
    { h: 'Cum să folosești idiomurile', html: `<p>Idiomurile sunt potrivite în vorbire și în texte semi-formale (articol, recenzie, e-mail către prieten). Evită-le în rapoarte și eseuri formale. Nu schimba cuvintele: <i>the tip of the iceberg</i>, nu <s>the top of the iceberg</s>.</p>` },
  ],
  exercises: [
    T("Completează perechea: the pros and ___", "cons"),
    T("Completează: I'm sick and ___ of waiting for him.", "tired"),
    T("Completează: The children came home safe and ___.", "sound"),
    T("Completează: These complaints are just the tip of the ___.", "iceberg"),
    M("We learned to cook by trial and ___.", ["error", "mistake", "failure"], "error"),
    M("Losing that job was a blessing in ___ — now I love my new one.", ["disguise", "hiding", "secret"], "disguise"),
    M("You can't sit on the ___ forever — choose a side!", ["fence", "wall", "chair"], "fence"),
    M("When he was rude to my mother, that was the last ___.", ["straw", "drop", "stick"], "straw"),
    M("Our plans for the summer are still up in the ___.", ["air", "sky", "clouds"], "air"),
    M("„Nu lucra de mântuială când e vorba de siguranță.”", ["Don't cut corners when it comes to safety.", "Don't cut edges when it comes to safety.", "Don't make corners when it comes to safety."], "Don't cut corners when it comes to safety."),
    M("By and ___, the reaction has been positive.", ["large", "big", "wide"], "large"),
    M("The teacher turned a ___ eye to the students' phones.", ["blind", "closed", "dark"], "blind"),
    O("Ordonează: some / need / I / peace / and / quiet", "I need some peace and quiet."),
  ],
},
{
  id: 'c1-20', level: 'C1', title: 'Formarea cuvintelor (avansat)', sub: 'over- / under- / counter- · -wise · compuse · schimbări de accent',
  sections: [
    { h: 'Prefixe cu sens precis', html: `<table><tr><th>prefix</th><th>sens</th><th>exemple</th></tr>
<tr><td>over- / under-</td><td>prea mult / prea puțin</td><td>overestimate, underpaid, overcrowded</td></tr>
<tr><td>counter-</td><td>contra</td><td>counterproductive, counterattack</td></tr>
<tr><td>mis-</td><td>greșit</td><td>misinterpret, misleading</td></tr>
<tr><td>out-</td><td>a depăși</td><td>outnumber, outgrow, outperform</td></tr>
<tr><td>self- / co-</td><td>de sine / împreună</td><td>self-sufficient, co-author</td></tr>
<tr><td>pre- / post-</td><td>înainte / după</td><td>pre-war, postgraduate</td></tr></table>` },
    { h: 'Sufixe mai rare', html: `<ul class="ex"><li><b>-wise</b> = în privința: <i>Money-wise, we're fine.</i></li><li><b>-ify / -ise</b>: clarify, intensify, {prioritise|prioritize}</li><li><b>-hood / -ship / -dom</b>: childhood, leadership, freedom</li><li><b>-ible / -able</b>: feasible, sustainable · <b>-ive</b>: decisive, persuasive</li><li><b>-ee</b> (cel care suferă acțiunea): employee, trainee, interviewee</li></ul>` },
    { h: 'Schimbări de accent și de formă', html: `<ul class="ex"><li>substantiv vs verb: a <b>RE</b>cord / to re<b>CORD</b> · an <b>OB</b>ject / to ob<b>JECT</b> · a <b>PRO</b>test / to pro<b>TEST</b></li><li>schimbări de rădăcină: deep → depth · broad → breadth · long → length · strong → strength · proud → pride</li><li>la C1 Advanced (Part 3) se cer adesea <b>două</b> modificări: <i>sense → in<b>sens</b>itive</i>, <i>courage → dis<b>courag</b>ing</i>.</li></ul>` },
  ],
  exercises: [
    T("Formează substantivul de la „deep”:", "depth"),
    T("Formează substantivul de la „strong”:", "strength"),
    T("Completează (prea puțin plătit): Nurses are often ___. (pay)", "underpaid"),
    T("Completează: The plan proved ___. (productive — a avut efectul opus)", "counterproductive"),
    M("The advert was deliberately ___. (lead)", ["misleading", "underleading", "outleading"], "misleading"),
    M("In the hall, women ___ men three to one.", ["outnumbered", "overnumbered", "misnumbered"], "outnumbered"),
    M("___, the job is great, but the hours are long. (în privința banilor)", ["Money-wise", "Moneyhood", "Moneyship"], "Money-wise"),
    M("The island is almost ___ in food. (suffice)", ["self-sufficient", "co-sufficient", "oversufficient"], "self-sufficient"),
    M("Her comments were rather ___. (sense — lipsite de tact)", ["insensitive", "unsensible", "missensitive"], "insensitive"),
    M("The width and ___ of the river surprised us. (broad)", ["breadth", "broadness", "broadth"], "breadth"),
    M("Unde cade accentul în verbul „to record”?", ["re-CORD", "RE-cord", "pe ambele silabe"], "re-CORD"),
    M("„Nu supraestima riscul.”", ["Don't overestimate the risk.", "Don't outestimate the risk.", "Don't misestimate over the risk."], "Don't overestimate the risk."),
    O("Ordonează: the / results / were / discouraging / rather", "The results were rather discouraging."),
  ],
},
];
