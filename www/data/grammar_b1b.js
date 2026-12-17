// Lecții de gramatică B1 (partea 2)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b1-11', level: 'B1', title: 'Vorbirea indirectă: afirmații', sub: 'She said (that) she was tired · say sau tell',
  sections: [
    { h: 'Timpul „face un pas înapoi”', html: `<p>Când redai ce a spus cineva cu <b>said</b> (trecut), verbul trece de obicei mai în trecut:</p>
<table><tr><th>Vorbire directă</th><th>Vorbire indirectă</th></tr>
<tr><td>"I <b>am</b> tired."</td><td>She said (that) she <b>was</b> tired.</td></tr>
<tr><td>"I <b>'m working</b>."</td><td>He said he <b>was working</b>.</td></tr>
<tr><td>"I <b>saw</b> it." / "I<b>'ve seen</b> it."</td><td>She said she <b>had seen</b> it.</td></tr>
<tr><td>"I <b>will</b> call."</td><td>He said he <b>would</b> call.</td></tr>
<tr><td>"I <b>can</b> swim."</td><td>She said she <b>could</b> swim.</td></tr></table>
<div class="tip">În română timpul rămâne: „A zis că e obosită.” În engleză: <i>She said she <b>was</b> tired.</i></div>` },
    { h: 'Se schimbă și pronumele și reperele de timp', html: `<p>today → <b>that day</b> · tomorrow → <b>the next day</b> · yesterday → <b>the day before</b> · here → <b>there</b> · this → <b>that</b> · now → <b>then</b></p>
<ul class="ex"><li>"I'll see you tomorrow." → He said he would see me <b>the next day</b>.</li></ul>
<p>Dacă ce s-a spus e încă adevărat, timpul poate rămâne: <i>She said she <b>lives</b> in Rome.</i></p>` },
    { h: 'say sau tell?', html: `<ul class="ex"><li><b>say</b> (something): She <b>said</b> (that) she was busy. · He said hello.</li><li><b>tell</b> + persoană: She <b>told me</b> (that) she was busy.</li></ul>
<div class="note">Greșit: <s>She said me</s>, <s>She told that</s>. Corect: <b>She told me</b> / <b>She said to me</b>.</div>` },
  ],
  exercises: [
    T("Indirect: \"I'm hungry.\" → He said he ___ hungry.", "was"),
    T("Indirect: \"I can't come.\" → She said she ___ come.", ["couldn't", "could not"]),
    T("Indirect: \"I'll help you.\" → He said he ___ help me.", "would"),
    T("Indirect: \"We're leaving.\" → They said they ___ leaving.", "were"),
    M("Indirect: \"I lost my keys.\" → She said she ___ her keys.", ["had lost", "has lost", "loses"], "had lost"),
    M("He ___ me that he was moving to Canada.", ["told", "said", "spoke"], "told"),
    M("She ___ that she was tired.", ["said", "told", "told to"], "said"),
    M("\"I'll call you tomorrow.\" → He said he would call me ___.", ["the next day", "tomorrow day", "the day before"], "the next day"),
    M("\"I saw her yesterday.\" → He said he had seen her ___.", ["the day before", "the next day", "yesterday ago"], "the day before"),
    M("Care e corect?", ["She told me she was ill.", "She said me she was ill.", "She told that she was ill."], "She told me she was ill."),
    M("\"I'm working here now.\" → She said she was working there ___.", ["then", "now ago", "today"], "then"),
    T("Indirect: \"I have finished.\" → He said he ___ finished.", "had"),
    O("Ordonează: me / he / that / told / was / he / busy", "He told me that he was busy."),
  ],
},
{
  id: 'b1-12', level: 'B1', title: 'Vorbirea indirectă: întrebări și cereri', sub: 'She asked where I lived · He told me to wait',
  sections: [
    { h: 'Întrebări cu cuvânt interogativ', html: `<p>În întrebarea indirectă ordinea devine ca la afirmație: <b>subiect + verb</b>, fără do/did și fără semn de întrebare.</p>
<ul class="ex"><li>"Where do you live?" → She asked me where I <b>lived</b>.</li><li>"What time is it?" → He asked what time it <b>was</b>.</li></ul>
<div class="note">Greșit: <s>She asked where did I live.</s> Corect: <b>She asked where I lived.</b></div>` },
    { h: 'Întrebări da/nu: if / whether', html: `<ul class="ex"><li>"Are you tired?" → He asked <b>if</b> I was tired.</li><li>"Did you see the match?" → She asked <b>whether</b> I had seen the match.</li></ul>` },
    { h: 'Ordine și rugăminți: tell / ask + to', html: `<ul class="ex"><li>"Wait here." → He <b>told me to wait</b> there.</li><li>"Don't be late." → She told us <b>not to be</b> late.</li><li>"Could you help me?" → She <b>asked me to help</b> her.</li></ul>
<p>Alte verbe utile: <b>advise, warn, remind, invite, offer, promise, refuse</b> (+ to): <i>He offered to drive me. · She reminded me to buy milk.</i></p>` },
  ],
  exercises: [
    T("Indirect: \"Where do you work?\" → She asked me where I ___.", "worked"),
    T("Indirect: \"Are you OK?\" → He asked ___ I was OK.", ["if", "whether"]),
    T("Indirect: \"Close the door.\" → She told me ___ close the door.", "to"),
    T("Indirect: \"Don't touch it!\" → He told me ___ touch it.", "not to"),
    M("\"What's your name?\" → He asked me ___.", ["what my name was", "what was my name", "what is my name?"], "what my name was"),
    M("\"Did you enjoy the film?\" → She asked ___ the film.", ["if I had enjoyed", "did I enjoy", "if had I enjoyed"], "if I had enjoyed"),
    M("\"Can you help me?\" → She ___ me to help her.", ["asked", "said", "told that"], "asked"),
    M("„Mi-a spus să nu-mi fac griji.”", ["He told me not to worry.", "He told me don't worry.", "He said me not worry."], "He told me not to worry."),
    M("\"I'll drive you.\" → He ___ to drive me.", ["offered", "asked", "said"], "offered"),
    M("They asked us where we ___ from.", ["were", "are we", "did we come"], "were"),
    M("\"Remember to call Grandma.\" → Mum ___ me to call Grandma.", ["reminded", "remembered", "said"], "reminded"),
    T("Indirect: \"How old are you?\" → She asked how old I ___.", "was"),
    O("Ordonează: asked / me / she / I / where / lived", "She asked me where I lived."),
  ],
},
{
  id: 'b1-13', level: 'B1', title: 'Pasivul în toate timpurile', sub: 'is being built · has been sold · will be finished · can be done',
  sections: [
    { h: 'be (la timpul potrivit) + participiu', html: `<table><tr><th>Timp</th><th>Pasiv</th></tr>
<tr><td>Present Simple</td><td>The rooms <b>are cleaned</b> every day.</td></tr>
<tr><td>Present Continuous</td><td>The road <b>is being repaired</b>.</td></tr>
<tr><td>Past Simple</td><td>The bridge <b>was built</b> in 1900.</td></tr>
<tr><td>Past Continuous</td><td>The car <b>was being washed</b>.</td></tr>
<tr><td>Present Perfect</td><td>My bike <b>has been stolen</b>!</td></tr>
<tr><td>Past Perfect</td><td>The tickets <b>had been sold</b>.</td></tr>
<tr><td>will / going to</td><td>It <b>will be finished</b> soon. · It's <b>going to be opened</b>.</td></tr>
<tr><td>modale</td><td>It <b>can be done</b>. · It <b>must be signed</b>.</td></tr></table>` },
    { h: 'Când folosim pasivul', html: `<p>Când nu știm, nu contează sau e evident cine face acțiunea, ori când vrem să punem accentul pe obiect:</p>
<ul class="ex"><li>A new hospital <b>is being built</b> in our town. — Se construiește un spital nou în oraș.</li><li>Millions of plastic bottles <b>are thrown</b> away every day.</li></ul>
<div class="tip">Româna folosește des „se”: „se construiește”, „s-a vândut”. Engleza folosește pasivul: <i>it's being built</i>, <i>it was sold</i>.</div>` },
    { h: 'it is said / he is thought to', html: `<p>În știri: <b>It is said that…</b> (se spune că), <b>It is believed that…</b>, <b>He is thought to be…</b> (se crede că e…):</p>
<ul class="ex"><li>It is believed that the fire started in the kitchen.</li><li>The painting is said to be worth millions.</li></ul>` },
  ],
  exercises: [
    T("Pasiv (Present Continuous): They are repairing the road. → The road ___ repaired.", "is being"),
    T("Pasiv (Present Perfect): Someone has stolen my bike. → My bike ___ stolen.", "has been"),
    T("Pasiv (will): They will finish the work tomorrow. → The work ___ finished tomorrow.", "will be"),
    T("Pasiv (modal): You must sign the form. → The form must ___ signed.", "be"),
    M("A new school ___ in our village at the moment.", ["is being built", "is building", "has built"], "is being built"),
    M("The tickets ___ before we got there.", ["had been sold", "have been sold", "were selling"], "had been sold"),
    M("„Mi s-a furat portofelul!” (tocmai)", ["My wallet has been stolen!", "My wallet has stolen!", "My wallet is stealing!"], "My wallet has been stolen!"),
    M("This problem can ___ easily.", ["be solved", "solved", "be solve"], "be solved"),
    M("The letters ___ when I arrived. (în desfășurare)", ["were being delivered", "were delivering", "had delivered"], "were being delivered"),
    M("It ___ that the castle is haunted. (se spune)", ["is said", "says", "is saying"], "is said"),
    M("The results ___ next week.", ["will be announced", "will announce", "are announcing"], "will be announced"),
    M("Has the email ___ yet?", ["been sent", "sent", "be sent"], "been sent"),
    O("Ordonează: being / my / is / repaired / car", "My car is being repaired."),
  ],
},
{
  id: 'b1-14', level: 'B1', title: 'Have / get something done', sub: 'I had my hair cut · a pune pe altcineva să facă',
  sections: [
    { h: 'Forma cauzativă', html: `<p><b>have + obiect + participiu</b> = cineva face ceva <b>pentru tine</b> (de obicei contra cost):</p>
<ul class="ex"><li>I <b>had my hair cut</b> yesterday. — M-am tuns ieri (la frizer).</li><li>We're <b>having the kitchen painted</b>. — Ne zugrăvim bucătăria (cineva ne-o zugrăvește).</li><li>You should <b>have your eyes tested</b>.</li></ul>
<div class="tip">Româna spune „m-am tuns” chiar dacă te-a tuns frizerul. „I cut my hair” înseamnă că te-ai tuns singur!</div>` },
    { h: 'get something done', html: `<p><b>get</b> în loc de have e mai colocvial: <i>I need to <b>get my car repaired</b>.</i></p>
<p>Toate timpurile: <i>I'm having my phone fixed. · I've had my teeth cleaned. · I'll get it done tomorrow.</i></p>` },
    { h: 'Și pentru lucruri neplăcute', html: `<p>Aceeași structură pentru ceva rău care ți s-a întâmplat:</p>
<ul class="ex"><li>She <b>had her bag stolen</b> on the bus. — I s-a furat geanta în autobuz.</li><li>He <b>had his car broken into</b>.</li></ul>` },
  ],
  exercises: [
    T("Completează: I ___ my hair cut last Saturday.", "had"),
    T("Completează: We're having our windows ___ (clean) tomorrow.", "cleaned"),
    T("Completează: You should get your eyes ___ (test).", "tested"),
    M("„Mi-am reparat mașina (la service).”", ["I had my car repaired.", "I repaired my car.", "I had repaired my car."], "I had my car repaired."),
    M("She had her phone ___ on the train.", ["stolen", "stole", "steal"], "stolen"),
    M("Where do you ___ your hair done?", ["get", "make", "do"], "get"),
    M("We're ___ a new kitchen fitted next month.", ["having", "making", "doing"], "having"),
    M("I need to ___ my laptop fixed.", ["get", "make", "let"], "get"),
    M("„Mi-am făcut o poză pentru pașaport.” (la fotograf)", ["I had my passport photo taken.", "I took my passport photo myself.", "I had taken my passport photo."], "I had my passport photo taken."),
    M("They've just had their house ___.", ["painted", "paint", "painting"], "painted"),
    M("Ordinea corectă:", ["I had my watch repaired.", "I had repaired my watch by someone.", "I had my repaired watch."], "I had my watch repaired."),
    T("Completează: Have you ___ (have) your teeth checked recently?", "had"),
    O("Ordonează: cut / I / my / hair / had", "I had my hair cut."),
  ],
},
{
  id: 'b1-15', level: 'B1', title: 'Modale de deducție (prezent)', sub: 'must be · might be · can\'t be',
  sections: [
    { h: 'Cât de sigur ești?', html: `<table><tr><th>Sigur</th><th>Posibil</th><th>Imposibil</th></tr>
<tr><td><b>must</b> + verb</td><td><b>might / may / could</b> + verb</td><td><b>can't</b> + verb</td></tr>
<tr><td>She must be tired. (sigur e obosită)</td><td>He might be at home. (poate e acasă)</td><td>That can't be true! (nu se poate)</td></tr></table>
<ul class="ex"><li>You've been working all day — you <b>must be</b> exhausted.</li><li>Take an umbrella. It <b>might rain</b>.</li><li>He <b>can't be</b> Brazilian — he doesn't speak Portuguese.</li></ul>` },
    { h: 'Atenție la contrarii', html: `<p>Opusul lui <b>must</b> (deducție) este <b>can't</b>, nu mustn't:</p>
<ul class="ex"><li>It must be Jo at the door. ↔ It <b>can't</b> be Jo — she's in Paris.</li><li><b>mustn't</b> = interdicție: You mustn't smoke here.</li></ul>
<p>Pentru acțiuni în desfășurare: <b>must / might / can't + be + -ing</b>: <i>They must be having dinner.</i></p>` },
    { h: 'Despre trecut (pe scurt)', html: `<p><b>must have / might have / can't have + participiu</b>:</p>
<ul class="ex"><li>The ground is wet. It <b>must have rained</b>. — Probabil a plouat.</li><li>She <b>can't have seen</b> me. — Nu se poate să mă fi văzut.</li></ul>` },
  ],
  exercises: [
    T("Completează (sigur): He's been running for an hour. He ___ be tired.", "must"),
    T("Completează (imposibil): That ___ be Tom. Tom is in Australia.", ["can't", "cannot"]),
    M("I'm not sure where Lina is. She ___ be in the library.", ["might", "must", "can't"], "might"),
    M("That ___ be the right answer — it's impossible!", ["can't", "mustn't", "might"], "can't", "Opusul lui must (deducție) = can't."),
    M("The lights are on. They ___ be at home.", ["must", "can't", "mustn't"], "must"),
    M("Take a coat — it ___ get cold later.", ["could", "must", "can't"], "could"),
    M("„Sigur glumești!”", ["You must be joking!", "You can't be joking!", "You might joke!"], "You must be joking!"),
    M("She isn't answering. She ___ be driving.", ["might", "can't", "mustn't"], "might"),
    M("The grass is wet. It ___ rained.", ["must have", "must", "can't have"], "must have"),
    M("He ___ have stolen the money — he was with me all day.", ["can't", "must", "might"], "can't"),
    M("Care exprimă o interdicție, nu o deducție?", ["You mustn't park here.", "You must be hungry.", "It can't be true."], "You mustn't park here."),
    T("Completează (poate): I don't know. It ___ be true.", ["might", "may", "could"]),
    O("Ordonează: be / you / must / tired", "You must be tired."),
  ],
},
{
  id: 'b1-16', level: 'B1', title: 'Modale în trecut', sub: 'had to · could / was able to · should have',
  sections: [
    { h: 'Obligație în trecut: had to', html: `<p><b>must</b> nu are trecut. Folosim <b>had to</b>:</p>
<ul class="ex"><li>I <b>had to</b> work late yesterday. — A trebuit să lucrez până târziu ieri.</li><li>We <b>didn't have to</b> pay. — N-a trebuit să plătim.</li><li><b>Did</b> you <b>have to</b> wait long?</li></ul>` },
    { h: 'Abilitate în trecut: could, was able to, managed to', html: `<ul class="ex"><li><b>could</b> = abilitate generală: I <b>could</b> swim when I was five.</li><li><b>was able to / managed to</b> = am reușit într-o situație anume: The fire was big, but everyone <b>was able to</b> escape. · I <b>managed to</b> find a taxi.</li></ul>
<div class="note">La negativ, couldn't merge în ambele cazuri: <i>I couldn't find a taxi.</i></div>` },
    { h: 'should have = regret, critică', html: `<p><b>should have + participiu</b> = ar fi trebuit (dar nu s-a întâmplat):</p>
<ul class="ex"><li>You <b>should have told</b> me! — Ar fi trebuit să-mi spui!</li><li>I <b>shouldn't have eaten</b> so much. — N-ar fi trebuit să mănânc atât.</li></ul>
<p><b>could have</b> = ar fi putut (dar n-a făcut): <i>You could have called me!</i></p>` },
  ],
  exercises: [
    T("Completează: Yesterday I ___ (have to) get up at five.", "had to"),
    T("Completează (negativ): We ___ wear a uniform at my school.", ["didn't have to", "did not have to"]),
    T("Completează: You ___ (should / tell) me earlier!", ["should have told", "should've told"]),
    M("Când eram mic, ___ să citesc la patru ani.", ["I could read", "I must read", "I was could read"], "I could read"),
    M("The exam was hard, but I ___ pass it.", ["managed to", "could", "must"], "managed to", "Reușită într-o situație anume."),
    M("„Ar fi trebuit să plec mai devreme.”", ["I should have left earlier.", "I should leave earlier.", "I must have left earlier."], "I should have left earlier."),
    M("___ you have to show your passport at the border?", ["Did", "Had", "Must"], "Did"),
    M("I'm so tired. I ___ gone to bed so late.", ["shouldn't have", "mustn't have", "couldn't"], "shouldn't have"),
    M("The door was locked, so we ___ get in.", ["couldn't", "mustn't", "shouldn't have"], "couldn't"),
    M("Why did you walk? You ___ taken a taxi!", ["could have", "can have", "must"], "could have"),
    M("Despite the snow, they ___ to reach the village.", ["were able", "could", "must"], "were able"),
    T("Completează: I ___ (not / should / say) that. I'm sorry.", ["shouldn't have said", "should not have said"]),
    O("Ordonează: had / we / to / taxi / a / take", "We had to take a taxi."),
  ],
},
{
  id: 'b1-17', level: 'B1', title: 'Propoziții relative: definitorii și explicative', sub: 'who, which, that, whose, where · virgulele contează',
  sections: [
    { h: 'Pronumele relative', html: `<table><tr><th>Pronume</th><th>Pentru</th><th>Exemplu</th></tr>
<tr><td>who</td><td>persoane</td><td>the woman who lives next door</td></tr>
<tr><td>which</td><td>lucruri, animale</td><td>the car which I bought</td></tr>
<tr><td>that</td><td>persoane sau lucruri (doar fără virgule)</td><td>the book that you gave me</td></tr>
<tr><td>whose</td><td>al cărui, a cărei</td><td>the man whose car was stolen</td></tr>
<tr><td>where</td><td>locuri</td><td>the hotel where we stayed</td></tr>
<tr><td>when</td><td>timp</td><td>the day when we met</td></tr></table>` },
    { h: 'Definitorie (fără virgule) vs explicativă (cu virgule)', html: `<ul class="ex"><li><b>Definitorie</b> — spune <b>care</b>: My brother <b>who lives in Oslo</b> is a doctor. (am mai mulți frați; cel din Oslo)</li><li><b>Explicativă</b> — informație în plus: My brother, <b>who lives in Oslo</b>, is a doctor. (am un singur frate)</li></ul>
<div class="note">În propozițiile cu virgule <b>nu</b> se folosește <b>that</b>, iar pronumele nu poate lipsi: <i>Paris, <b>which</b> I love, is…</i> (nu <s>Paris, that I love</s>).</div>` },
    { h: 'Când poate lipsi pronumele', html: `<p>În propozițiile definitorii, când who/which/that e <b>complement</b> (nu subiect), poate lipsi:</p>
<ul class="ex"><li>The film (that) we saw was great. ✔</li><li>The man who called you… — who e subiect, nu poate lipsi.</li></ul>
<p><b>which</b> se poate referi la toată propoziția: <i>He passed the exam, <b>which</b> surprised everyone.</i></p>` },
  ],
  exercises: [
    T("Completează: That's the man ___ car was stolen.", "whose"),
    T("Completează: This is the café ___ we first met.", "where"),
    T("Completează: The woman ___ lives next door is a nurse.", ["who", "that"]),
    M("My sister, ___ works in a bank, is getting married.", ["who", "that", "which"], "who", "Cu virgule → fără that."),
    M("London, ___ is the capital of the UK, has nine million people.", ["which", "that", "where"], "which"),
    M("Care propoziție poate pierde pronumele relativ?", ["The book that I bought is great.", "The girl who sings is my cousin.", "The dog which bit me ran away."], "The book that I bought is great."),
    M("He was late again, ___ made his boss angry.", ["which", "what", "that"], "which"),
    M("I remember the day ___ I started school.", ["when", "which", "where"], "when"),
    M("„Prietenul meu, al cărui tată e pilot, zboară gratis.”", ["My friend, whose father is a pilot, flies for free.", "My friend, who's father is a pilot, flies for free.", "My friend, that father is a pilot, flies for free."], "My friend, whose father is a pilot, flies for free."),
    M("The people ___ on holiday were from Chile.", ["we met", "who we met them", "which we met"], "we met"),
    M("Is this the hotel ___ you stayed last year?", ["where", "which", "who"], "where"),
    T("Completează: Is there anything ___ I can do to help?", ["that", "which"]),
    O("Ordonează: the / is / who / man / that / helped / me", "That is the man who helped me."),
  ],
},
{
  id: 'b1-18', level: 'B1', title: 'Gerunziu sau infinitiv (avansat)', sub: 'remember / stop / try / forget + -ing sau to',
  sections: [
    { h: 'Verbe care își schimbă sensul', html: `<table><tr><th>Verb</th><th>+ -ing</th><th>+ to</th></tr>
<tr><td>remember</td><td>îmi amintesc că am făcut: I remember <b>meeting</b> her.</td><td>nu uit să fac: Remember <b>to lock</b> the door.</td></tr>
<tr><td>forget</td><td>nu uit că am făcut: I'll never forget <b>seeing</b> the sea.</td><td>uit să fac: I forgot <b>to call</b> you.</td></tr>
<tr><td>stop</td><td>mă opresc din: He stopped <b>smoking</b>.</td><td>mă opresc ca să: He stopped <b>to smoke</b>.</td></tr>
<tr><td>try</td><td>încerc (ca experiment): Try <b>restarting</b> it.</td><td>încerc (efort): I tried <b>to open</b> it, but I couldn't.</td></tr>
<tr><td>regret</td><td>regret că am făcut: I regret <b>saying</b> that.</td><td>regret să anunț: We regret <b>to inform</b> you…</td></tr></table>` },
    { h: 'Verb + persoană + to', html: `<p>Verbe ca <b>want, would like, ask, tell, expect, allow, encourage, persuade, teach</b>: verb + obiect + <b>to</b>:</p>
<ul class="ex"><li>I want <b>you to</b> come. — Vreau să vii. (nu <s>I want that you come</s>)</li><li>My parents didn't allow <b>me to</b> go.</li></ul>
<p><b>let</b> și <b>make</b> + obiect + verb fără to: <i>They let me <b>stay</b>. · She made me <b>laugh</b>.</i></p>` },
    { h: 'După prepoziții: -ing', html: `<ul class="ex"><li>I'm interested <b>in learning</b> Arabic.</li><li>She left <b>without saying</b> goodbye.</li><li>Thanks <b>for helping</b> me.</li><li>I'm looking forward <b>to seeing</b> you. (to = prepoziție!)</li></ul>` },
  ],
  exercises: [
    T("Completează: Remember ___ (buy) some bread on your way home.", "to buy"),
    T("Completează: I'll never forget ___ (see) the Northern Lights.", "seeing"),
    T("Completează: Thanks for ___ (help) me yesterday.", "helping"),
    M("He stopped ___ two years ago. Now he's healthier.", ["smoking", "to smoke", "smoke"], "smoking"),
    M("We stopped ___ a coffee on the way. (ca să bem)", ["to have", "having", "have"], "to have"),
    M("„Vreau să vii cu mine.”", ["I want you to come with me.", "I want that you come with me.", "I want you come with me."], "I want you to come with me."),
    M("If your laptop is slow, try ___ it.", ["restarting", "to restarting", "restart to"], "restarting", "Încercare/experiment → -ing."),
    M("I tried ___ the window, but it was stuck.", ["to open", "opening", "open"], "to open"),
    M("My parents made me ___ my room.", ["tidy", "to tidy", "tidying"], "tidy"),
    M("I remember ___ here as a child.", ["coming", "to come", "come"], "coming"),
    M("Oh no! I forgot ___ the oven off!", ["to turn", "turning", "turn"], "to turn"),
    M("She left without ___ goodbye.", ["saying", "to say", "say"], "saying"),
    O("Ordonează: me / let / my / stay / parents / up / late", "My parents let me stay up late."),
  ],
},
{
  id: 'b1-19', level: 'B1', title: 'Question tags și întrebări indirecte', sub: 'isn\'t it? · don\'t you? · Could you tell me where…?',
  sections: [
    { h: 'Question tags („nu-i așa?”)', html: `<p>Afirmativ → tag negativ; negativ → tag afirmativ. Folosești auxiliarul din propoziție (sau do/does/did):</p>
<ul class="ex"><li>It's cold, <b>isn't it</b>?</li><li>You don't eat meat, <b>do you</b>?</li><li>She lives in Lisbon, <b>doesn't she</b>?</li><li>They went home, <b>didn't they</b>?</li><li>You've been to Wales, <b>haven't you</b>?</li><li>He can drive, <b>can't he</b>?</li></ul>
<div class="note">Excepții: <i>I'm late, <b>aren't I</b>?</i> · <i>Let's go, <b>shall we</b>?</i> · <i>Close the door, <b>will you</b>?</i></div>` },
    { h: 'Întrebări indirecte (politicoase)', html: `<p>După <b>Could you tell me…? / Do you know…? / I wonder…</b> ordinea devine ca la afirmație, fără do/does/did:</p>
<ul class="ex"><li>Where is the station? → Could you tell me where <b>the station is</b>?</li><li>What time does it open? → Do you know what time <b>it opens</b>?</li><li>Is she coming? → Do you know <b>if</b> she's coming?</li></ul>
<div class="tip">Greșeală tipică: <s>Can you tell me where is the station?</s> Corect: <b>where the station is</b>.</div>` },
  ],
  exercises: [
    T("Completează: It's a nice day, ___ it?", "isn't"),
    T("Completează: You like coffee, ___ you?", "don't"),
    T("Completează: She didn't call, ___ she?", "did"),
    T("Completează: They've finished, ___ they?", "haven't"),
    M("I'm right, ___?", ["aren't I", "am not I", "isn't I"], "aren't I"),
    M("Let's go to the cinema, ___?", ["shall we", "don't we", "will we not"], "shall we"),
    M("He can't swim, ___?", ["can he", "can't he", "does he"], "can he"),
    M("Could you tell me where ___?", ["the bank is", "is the bank", "does the bank be"], "the bank is"),
    M("Do you know what time ___?", ["the shop closes", "does the shop close", "closes the shop"], "the shop closes"),
    M("I wonder ___ he's still angry.", ["if", "that", "what"], "if"),
    M("„Știți cât costă?”", ["Do you know how much it costs?", "Do you know how much does it cost?", "Do you know how much costs it?"], "Do you know how much it costs?"),
    T("Completează: Your sister works in a hospital, ___ she?", "doesn't"),
    O("Ordonează: you / tell / me / the / could / where / museum / is / ?", "Could you tell me where the museum is?"),
  ],
},
{
  id: 'b1-20', level: 'B1', title: 'Cuvinte de legătură: contrast, scop, rezultat', sub: 'although / despite / however · so / such · in order to',
  sections: [
    { h: 'Contrast', html: `<table><tr><th>Cuvânt</th><th>Urmează</th><th>Exemplu</th></tr>
<tr><td>although / even though</td><td>propoziție</td><td><b>Although</b> it was cold, we swam.</td></tr>
<tr><td>despite / in spite of</td><td>substantiv sau -ing</td><td><b>Despite</b> the cold, we swam. · Despite <b>being</b> tired, she went out.</td></tr>
<tr><td>however</td><td>propoziție nouă, cu virgulă</td><td>It was cold. <b>However</b>, we swam.</td></tr></table>
<div class="note">Greșit: <s>Despite it was cold</s>. Corect: <b>Despite the cold</b> / <b>Despite the fact that</b> it was cold.</div>` },
    { h: 'Scop și rezultat', html: `<ul class="ex"><li><b>to / in order to + verb</b>: I went out <b>to buy</b> milk. (nu <s>for to buy</s>, nu <s>for buy</s>)</li><li><b>so that + propoziție</b>: I wrote it down <b>so that</b> I wouldn't forget.</li><li><b>so / therefore / as a result</b>: It was late, <b>so</b> we took a taxi.</li></ul>` },
    { h: 'so și such', html: `<ul class="ex"><li><b>so + adjectiv/adverb</b>: The film was <b>so boring</b> that I fell asleep.</li><li><b>such (a/an) + (adjectiv) + substantiv</b>: It was <b>such a boring film</b> that I fell asleep. · They're <b>such nice people</b>!</li></ul>` },
  ],
  exercises: [
    T("Completează: ___ the rain, we enjoyed the trip.", ["Despite", "In spite of"]),
    T("Completează: It was ___ a good film that I watched it twice.", "such"),
    T("Completează: The soup was ___ hot that I couldn't eat it.", "so"),
    M("___ she was tired, she finished the report.", ["Although", "Despite", "However"], "Although"),
    M("He's rich. ___, he isn't happy.", ["However", "Although", "Despite"], "However"),
    M("Despite ___ ill, she went to work.", ["feeling", "she felt", "to feel"], "feeling"),
    M("„Am venit să te ajut.”", ["I came to help you.", "I came for help you.", "I came for to help you."], "I came to help you."),
    M("Speak slowly ___ everyone can understand.", ["so that", "in order to", "such"], "so that"),
    M("They're ___ friendly people!", ["such", "so", "such a"], "such"),
    M("It was raining, ___ we stayed inside.", ["so", "although", "despite"], "so"),
    M("I left early ___ catch the first train.", ["in order to", "so that", "for"], "in order to"),
    M("___ the fact that he's eighty, he still runs every day.", ["Despite", "Although", "However"], "Despite"),
    O("Ordonează: although / we / tired / were / out / went / we", "Although we were tired, we went out."),
  ],
},
];
