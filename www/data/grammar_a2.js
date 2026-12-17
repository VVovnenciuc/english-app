// Lecții de gramatică A2 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a2-01', level: 'A2', title: 'Past Simple: verbe neregulate și întrebări', sub: 'went, saw, bought · ago · Who called? vs Who did you call?',
  sections: [
    { h: 'Verbele neregulate se învață pe grupuri', html: `<p>La A1 ai învățat <i>went, had, was</i>. La A2 ai nevoie de încă vreo 60. Le înveți mai ușor dacă le grupezi după tipar (vezi și secțiunea <b>Verbe</b>):</p>
<table><tr><th>Tipar</th><th>Exemple</th></tr>
<tr><td>-ought / -aught</td><td>buy → bought · bring → brought · think → thought · catch → caught · teach → taught</td></tr>
<tr><td>i → a</td><td>begin → began · drink → drank · swim → swam · sing → sang · ring → rang</td></tr>
<tr><td>-ew</td><td>know → knew · grow → grew · fly → flew · throw → threw · draw → drew</td></tr>
<tr><td>vocală scurtă + t/d</td><td>meet → met · feel → felt · keep → kept · sleep → slept · leave → left · send → sent · spend → spent</td></tr>
<tr><td>neschimbate</td><td>put → put · cut → cut · cost → cost · hit → hit · let → let</td></tr>
<tr><td>o</td><td>write → wrote · ride → rode · drive → drove · speak → spoke · break → broke · choose → chose</td></tr></table>
<div class="tip">La negație și întrebare verbul revine la forma de bază: <i>I <b>didn't buy</b> it</i> (nu <s>didn't bought</s>). <i>Did you <b>see</b> him?</i></div>` },
    { h: 'ago = „acum … (în urmă)”', html: `<p><b>ago</b> stă <b>după</b> perioada de timp și cere Past Simple:</p>
<ul class="ex"><li>I moved here three years ago. — M-am mutat aici acum trei ani.</li><li>She called ten minutes ago. — A sunat acum zece minute.</li></ul>
<div class="note">Greșit: <s>before two days</s>, <s>ago two days</s>. Corect: <b>two days ago</b>.</div>` },
    { h: 'Întrebări despre subiect: Who called?', html: `<p>Când întrebi <b>cine/ce a făcut</b> acțiunea (who/what = subiectul), <b>nu</b> folosești did:</p>
<ul class="ex"><li>Who called you? — Rosa called me. (cine a sunat?)</li><li>What happened? — Ce s-a întâmplat?</li></ul>
<p>Când întrebi despre complement (pe cine/ce), folosești <b>did</b>:</p>
<ul class="ex"><li>Who did you call? — I called Rosa. (pe cine ai sunat?)</li><li>What did you buy? — Ce ai cumpărat?</li></ul>` },
  ],
  exercises: [
    T("Past Simple: buy → ?", "bought"),
    T("Past Simple: think → ?", "thought"),
    T("Past Simple: begin → ?", "began"),
    T("Past Simple: know → ?", "knew"),
    T("Past Simple: leave → ?", "left"),
    T("Past Simple: write → ?", "wrote"),
    T("Completează: Yesterday I ___ (meet) an old friend.", "met"),
    T("Completează: The tickets ___ (cost) forty pounds.", "cost", "cost — cost — cost (neschimbat)."),
    T("Completează (negativ): I ___ (not / see) the film.", ["didn't see", "did not see"], "După didn't — forma de bază."),
    M("Cum spui „acum două zile”?", ["two days ago", "before two days", "ago two days"], "two days ago"),
    M("Alege întrebarea corectă (cine a câștigat?):", ["Who won the match?", "Who did win the match?", "Who did won the match?"], "Who won the match?", "who = subiectul → fără did."),
    M("Alege întrebarea corectă (pe cine ai invitat?):", ["Who did you invite?", "Who you invited?", "Who invited you?"], "Who did you invite?"),
    M("Did she ___ the bus?", ["catch", "caught", "catched"], "catch"),
    O("Ordonează: did / where / last / you / go / summer / ?", "Where did you go last summer?"),
  ],
},
{
  id: 'a2-02', level: 'A2', title: 'Past Continuous', sub: 'I was working · when / while · fundalul unei povești',
  sections: [
    { h: 'Forma', html: `<p><b>was / were + verb-ing</b> = o acțiune în desfășurare la un moment din trecut.</p>
<table><tr><th></th><th>Afirmativ</th><th>Negativ</th><th>Întrebare</th></tr>
<tr><td>I / he / she / it</td><td>was working</td><td>wasn't working</td><td>Was he working?</td></tr>
<tr><td>you / we / they</td><td>were working</td><td>weren't working</td><td>Were you working?</td></tr></table>
<ul class="ex"><li>At eight o'clock I was having dinner. — La ora opt luam cina.</li><li>What were you doing at midnight? — Ce făceai la miezul nopții?</li></ul>
<div class="tip">Româna folosește aici imperfectul: <i>citeam, ploua, dormeau</i>. Imperfect „în desfășurare” ≈ Past Continuous.</div>` },
    { h: 'Past Continuous + Past Simple', html: `<p>Acțiunea lungă (fundalul) e la Past Continuous; acțiunea scurtă care o întrerupe e la Past Simple:</p>
<ul class="ex"><li>I was walking home <b>when</b> it started to rain. — Mergeam spre casă când a început să plouă.</li><li><b>While</b> I was cooking, the phone rang. — În timp ce găteam, a sunat telefonul.</li></ul>
<p><b>while</b> + acțiunea lungă · <b>when</b> + de obicei acțiunea scurtă.</p>
<div class="note">Acțiuni scurte una după alta = toate la Past Simple: <i>I opened the door, turned on the light and sat down.</i></div>` },
    { h: 'Atenție la verbele de stare', html: `<p>Verbele de stare (know, like, want, believe…) nu stau la forma continuă nici în trecut: <i>I <b>knew</b> the answer</i> (nu <s>was knowing</s>).</p>` },
  ],
  exercises: [
    T("Completează: At 7 p.m. I ___ (watch) TV.", "was watching"),
    T("Completează: They ___ (play) football when it started to rain.", "were playing"),
    T("Completează (negativ): She ___ (not / listen) to the teacher.", ["wasn't listening", "was not listening"]),
    T("Completează întrebarea: What ___ you doing at ten last night?", "were"),
    M("While I ___ a shower, someone knocked on the door.", ["was having", "had", "have"], "was having"),
    M("I was reading when the lights ___ out.", ["went", "were going", "go"], "went", "Acțiunea scurtă care întrerupe → Past Simple."),
    M("___ I was waiting for the bus, I met Leila.", ["While", "During", "When I"], "While"),
    M("I ___ the answer, so I put up my hand.", ["knew", "was knowing", "know"], "knew", "know = verb de stare."),
    M("Cum traduci „Ploua când am ieșit.”?", ["It was raining when I went out.", "It rained when I was going out.", "It was rain when I went out."], "It was raining when I went out."),
    T("Completează: The sun ___ (shine) and the birds were singing.", "was shining"),
    M("He fell off his bike while he ___ to school.", ["was cycling", "cycled", "cycles"], "was cycling"),
    M("When she arrived, we ___ dinner. (eram la mijlocul cinei)", ["were having", "had", "have had"], "were having"),
    O("Ordonează: was / she / when / sleeping / called / I", "She was sleeping when I called."),
  ],
},
{
  id: 'a2-03', level: 'A2', title: 'Present Perfect: experiențe', sub: 'I have been · ever / never · been sau gone?',
  sections: [
    { h: 'Forma: have / has + participiul trecut', html: `<table><tr><th></th><th>Afirmativ</th><th>Negativ</th><th>Întrebare</th></tr>
<tr><td>I / you / we / they</td><td>have ('ve) seen</td><td>haven't seen</td><td>Have you seen…?</td></tr>
<tr><td>he / she / it</td><td>has ('s) seen</td><td>hasn't seen</td><td>Has she seen…?</td></tr></table>
<p>Participiul (forma a 3-a): la verbele regulate e ca la trecut (<i>worked, visited</i>); la cele neregulate se învață: <i>be → been, see → seen, eat → eaten, do → done, go → gone, write → written</i>.</p>` },
    { h: 'Experiențe de viață (fără să spui când)', html: `<p>Folosește Present Perfect când vorbești despre ce ai făcut <b>în viață până acum</b>, fără un moment anume:</p>
<ul class="ex"><li>Have you ever been to Ireland? — Ai fost vreodată în Irlanda?</li><li>I've never eaten sushi. — N-am mâncat niciodată sushi.</li><li>She has visited twenty countries. — A vizitat douăzeci de țări.</li></ul>
<div class="note"><b>ever</b> (vreodată) apare de obicei în întrebări; <b>never</b> (niciodată) face propoziția negativă — nu se pune și not: <s>I haven't never</s> → <b>I've never</b>.</div>` },
    { h: 'been sau gone?', html: `<ul class="ex"><li>She has <b>been</b> to Paris. — A fost la Paris (și s-a întors).</li><li>She has <b>gone</b> to Paris. — A plecat la Paris (e acolo acum).</li></ul>` },
  ],
  exercises: [
    T("Participiul: see → ?", "seen"),
    T("Participiul: eat → ?", "eaten"),
    T("Participiul: write → ?", "written"),
    T("Participiul: do → ?", "done"),
    T("Completează: I ___ (never / be) to Australia.", ["have never been", "'ve never been", "I've never been"], "never stă între have și participiu."),
    T("Completează: She ___ (visit) Rome three times.", ["has visited", "'s visited"]),
    T("Completează întrebarea: ___ you ever ridden a horse?", "Have"),
    M("Have you ever ___ snails?", ["eaten", "ate", "eat"], "eaten"),
    M("Cum spui „N-am fost niciodată în Scoția”?", ["I've never been to Scotland.", "I haven't never been to Scotland.", "I was never in Scotland never."], "I've never been to Scotland."),
    M("Tom isn't here. He has ___ to the shops.", ["gone", "been", "go"], "gone", "E plecat acum → gone."),
    M("I've ___ to Japan twice. It's amazing.", ["been", "gone", "went"], "been", "Am fost și m-am întors → been."),
    M("He ___ a famous person.", ["has never met", "has met never", "never has met"], "has never met"),
    O("Ordonează: you / have / ever / London / been / to / ?", "Have you ever been to London?"),
  ],
},
{
  id: 'a2-04', level: 'A2', title: 'Present Perfect sau Past Simple?', sub: 'greșeala nr. 1 a românilor · când? → Past Simple',
  sections: [
    { h: 'Regula de aur', html: `<p>În română, „am mâncat” acoperă ambele situații. În engleză trebuie să alegi:</p>
<table><tr><th>Present Perfect</th><th>Past Simple</th></tr>
<tr><td>fără moment precizat, legat de acum</td><td>moment terminat, precizat sau știut</td></tr>
<tr><td>I've lost my keys. (nu le am acum)</td><td>I lost my keys yesterday.</td></tr>
<tr><td>Have you ever been to Spain?</td><td>When did you go to Spain?</td></tr>
<tr><td>ever, never, yet, already, just, so far</td><td>yesterday, last week, in 2010, ago, when…?</td></tr></table>
<div class="note">Greșit: <s>I have seen him yesterday.</s> Corect: <b>I saw him yesterday.</b> Dacă spui CÂND, folosești Past Simple.</div>` },
    { h: 'Conversația tipică', html: `<p>Începi cu Present Perfect (experiența), apoi treci la Past Simple (detaliile):</p>
<ul class="ex"><li>Have you ever been to New York? — Yes, I have. I went there in 2022.</li><li>What did you do there? — I visited the museums and I saw a musical.</li></ul>` },
    { h: 'Perioadă terminată sau neterminată?', html: `<ul class="ex"><li>I've drunk three coffees <b>today</b>. (ziua nu s-a terminat)</li><li>I drank three coffees <b>yesterday</b>. (ziua s-a terminat)</li><li>Shakespeare wrote many plays. (el nu mai trăiește → perioadă încheiată)</li></ul>` },
  ],
  exercises: [
    M("I ___ him yesterday.", ["saw", "have seen", "have saw"], "saw", "yesterday → Past Simple."),
    M("___ you ever ___ to Canada?", ["Have / been", "Did / go", "Have / gone"], "Have / been"),
    M("We ___ to Spain in 2019.", ["went", "have gone", "have been"], "went"),
    M("Oh no! I ___ my wallet. I can't pay.", ["'ve lost", "lost", "was losing"], "'ve lost", "Rezultat acum, fără moment → Present Perfect."),
    M("When ___ you start learning English?", ["did", "have", "do"], "did", "When…? → Past Simple."),
    M("I ___ three emails this morning. (acum e seară)", ["wrote", "have written", "was writing"], "wrote", "Dimineața s-a terminat."),
    M("I ___ three emails today. (ziua continuă)", ["'ve written", "wrote", "write"], "'ve written"),
    T("Completează: She ___ (live) in Rome when she was a child.", "lived"),
    T("Completează: I ___ (never / try) Indian food.", ["have never tried", "'ve never tried", "I've never tried"]),
    T("Completează: Have you ___ (see) the new James Bond film?", "seen"),
    T("Completează: Yes, I saw it last week. — Did you ___ (like) it?", "like"),
    M("Corectează: „I have finished school in 2015.”", ["I finished school in 2015.", "I have finish school in 2015.", "I had finished school in 2015."], "I finished school in 2015."),
    O("Ordonează: did / you / when / arrive / ?", "When did you arrive?"),
  ],
},
{
  id: 'a2-05', level: 'A2', title: 'just, already, yet · for și since', sub: 'I\'ve just arrived · for 5 years / since 2020',
  sections: [
    { h: 'just, already, yet', html: `<table><tr><th>Cuvânt</th><th>Sens</th><th>Poziție</th><th>Exemplu</th></tr>
<tr><td><b>just</b></td><td>tocmai</td><td>între have și participiu</td><td>I've just had lunch.</td></tr>
<tr><td><b>already</b></td><td>deja</td><td>între have și participiu</td><td>She's already left.</td></tr>
<tr><td><b>yet</b></td><td>încă (neg.) / deja (întreb.)</td><td>la final</td><td>I haven't finished yet. Have you finished yet?</td></tr></table>
<div class="tip">În engleza americană se aude des Past Simple cu aceste cuvinte (<i>I just ate. Did you eat yet?</i>). La examenele Cambridge și în exercițiile de aici folosește Present Perfect.</div>` },
    { h: 'for sau since? (greșeala „since 5 years”)', html: `<p>Pentru ceva care <b>a început în trecut și continuă și acum</b>, româna folosește prezentul („Locuiesc aici de cinci ani”). Engleza folosește <b>Present Perfect</b>:</p>
<ul class="ex"><li>I've lived here <b>for</b> five years. — Locuiesc aici de cinci ani.</li><li>I've lived here <b>since</b> 2020. — Locuiesc aici din 2020.</li><li>How long have you known her? — De când o cunoști?</li></ul>
<table><tr><th>for + perioadă</th><th>since + moment de început</th></tr>
<tr><td>for ten minutes, for two weeks, for a long time</td><td>since 9 o'clock, since Monday, since I was a child</td></tr></table>
<div class="note">Greșit: <s>I live here since five years.</s> · <s>I am here for two hours.</s><br>Corect: <b>I've lived here for five years.</b> · <b>I've been here for two hours.</b></div>` },
  ],
  exercises: [
    M("„Locuiesc la Londra de trei ani.”", ["I've lived in London for three years.", "I live in London since three years.", "I live in London for three years."], "I've lived in London for three years."),
    M("I've worked here ___ 2018.", ["since", "for", "from"], "since"),
    M("We've been married ___ ten years.", ["for", "since", "during"], "for"),
    M("I haven't seen her ___ Christmas.", ["since", "for", "ago"], "since"),
    M("She's had that car ___ a long time.", ["for", "since", "ago"], "for"),
    T("Completează (de când?): How long have you ___ (know) Ben?", "known"),
    T("Completează: I've ___ arrived — give me five minutes. (tocmai)", "just"),
    T("Completează: Have you finished your homework ___? (deja — la final)", "yet"),
    T("Completează: I haven't called him ___. (încă)", "yet"),
    T("Completează: Don't worry, I've ___ paid the bill. (deja)", "already"),
    M("Unde stă „already”?", ["I've already eaten.", "I've eaten already yet.", "Already I've eaten yet."], "I've already eaten."),
    M("„Sunt aici de două ore.”", ["I've been here for two hours.", "I am here since two hours.", "I am here for two hours."], "I've been here for two hours."),
    O("Ordonează: just / has / she / home / come", "She has just come home."),
  ],
},
{
  id: 'a2-06', level: 'A2', title: 'Viitorul: will, going to, Present Continuous', sub: 'decizii, predicții, planuri și aranjamente',
  sections: [
    { h: 'Trei feluri de a vorbi despre viitor', html: `<table><tr><th>Formă</th><th>Când</th><th>Exemplu</th></tr>
<tr><td><b>will</b></td><td>decizie pe loc, ofertă, promisiune, predicție (părere)</td><td>I'll help you. · I think it'll rain.</td></tr>
<tr><td><b>going to</b></td><td>plan / intenție deja hotărâtă; predicție pe baza a ce vezi</td><td>I'm going to buy a car. · Look at those clouds! It's going to rain.</td></tr>
<tr><td><b>Present Continuous</b></td><td>aranjament fixat (cu oră, loc, alte persoane)</td><td>I'm meeting Sara at six.</td></tr></table>` },
    { h: 'will: forma', html: `<p><b>will ('ll) + verb</b> la toate persoanele · negativ <b>won't</b> (will not) · întrebare <b>Will you…?</b></p>
<ul class="ex"><li>The phone's ringing. — I'll get it! (decizie pe loc)</li><li>I won't tell anyone, I promise. — Nu spun nimănui, promit.</li><li>Will you help me? — Mă ajuți?</li></ul>
<div class="note">Româna spune „Îți dau mâine” (prezent). Engleza nu acceptă prezentul simplu pentru o decizie: <s>I give it to you tomorrow</s> → <b>I'll give it to you tomorrow.</b></div>` },
    { h: 'Shall I / Shall we…?', html: `<p>Pentru oferte și sugestii (mai ales GB): <i>Shall I open the window?</i> — Să deschid geamul? · <i>Shall we go?</i> — Mergem?</p>` },
  ],
  exercises: [
    M("It's cold. — I ___ close the window.", ["'ll", "'m going to", "'m closing"], "'ll", "Decizie pe loc → will."),
    M("We've bought the tickets. We ___ visit Prague in May.", ["are going to", "will", "visit"], "are going to", "Plan deja hotărât."),
    M("I ___ my dentist at 4 p.m. tomorrow. (programare)", ["'m seeing", "'ll see", "see"], "'m seeing", "Aranjament fixat → Present Continuous."),
    M("Look at that car! It ___ crash!", ["'s going to", "will", "crashes"], "'s going to", "Predicție din ce vezi acum."),
    M("I think Brazil ___ the World Cup.", ["will win", "is winning", "wins"], "will win", "Părere despre viitor → will."),
    T("Completează (negativ cu will): Don't worry, I ___ be late.", ["won't", "will not"]),
    T("Completează: ___ I carry your bag? (ofertă, GB)", "Shall"),
    T("Completează: What ___ you going to do this weekend?", "are"),
    T("Completează: I promise I ___ call you tonight.", ["'ll", "will"]),
    M("„Îți dau banii mâine.” (promisiune)", ["I'll give you the money tomorrow.", "I give you the money tomorrow.", "I'm giving you the money tomorrow."], "I'll give you the money tomorrow."),
    M("What time ___ the train leave? (orar)", ["does", "will", "is"], "does", "Orare și programe: Present Simple."),
    M("A: I've got a headache. B: ___ get you an aspirin.", ["I'll", "I'm going to", "I get"], "I'll"),
    O("Ordonează: are / you / going / what / to / wear / ?", "What are you going to wear?"),
  ],
},
{
  id: 'a2-07', level: 'A2', title: 'Comparativul', sub: 'bigger, more expensive, better · than · as … as',
  sections: [
    { h: 'Cum se formează', html: `<table><tr><th>Adjectiv</th><th>Regulă</th><th>Exemplu</th></tr>
<tr><td>o silabă</td><td>+ er</td><td>cheap → cheaper · tall → taller</td></tr>
<tr><td>terminat în -e</td><td>+ r</td><td>nice → nicer · large → larger</td></tr>
<tr><td>vocală + consoană</td><td>dublează consoana</td><td>big → bigger · hot → hotter · thin → thinner</td></tr>
<tr><td>consoană + y</td><td>y → ier</td><td>easy → easier · happy → happier · busy → busier</td></tr>
<tr><td>două+ silabe</td><td>more + adj</td><td>expensive → more expensive · interesting → more interesting</td></tr>
<tr><td>neregulate</td><td>—</td><td>good → <b>better</b> · bad → <b>worse</b> · far → <b>further/farther</b></td></tr></table>
<p><b>than</b> = decât: <i>My brother is older than me.</i></p>
<div class="note">Greșit: <s>more bigger</s>, <s>more better</s>, <s>gooder</s>. Folosești <b>ori</b> -er, <b>ori</b> more.</div>` },
    { h: 'as … as · not as … as', html: `<ul class="ex"><li>She's as tall as her mother. — E la fel de înaltă ca mama ei.</li><li>The film wasn't as good as the book. — Filmul n-a fost la fel de bun ca cartea.</li></ul>
<p>Mai mult/mai puțin: <i>much bigger</i> (mult mai mare), <i>a bit cheaper</i> (puțin mai ieftin), <i>less expensive</i> (mai puțin scump).</p>` },
  ],
  exercises: [
    T("Comparativ: cheap → ?", "cheaper"),
    T("Comparativ: big → ?", "bigger"),
    T("Comparativ: easy → ?", "easier"),
    T("Comparativ: expensive → ?", "more expensive"),
    T("Comparativ: good → ?", "better"),
    T("Comparativ: bad → ?", "worse"),
    T("Completează: London is ___ (big) than Manchester.", "bigger"),
    T("Completează: My new job is ___ (interesting) than my old one.", "more interesting"),
    M("This hotel is ___ than the other one.", ["better", "more better", "gooder"], "better"),
    M("Alege traducerea: „Sunt mai înalt decât tine.”", ["I'm taller than you.", "I'm more tall than you.", "I'm taller that you."], "I'm taller than you."),
    M("The train isn't ___ fast ___ the plane.", ["as / as", "so / than", "more / than"], "as / as"),
    M("Today is ___ hotter than yesterday. (mult mai)", ["much", "very", "more"], "much", "much / a lot / a bit + comparativ; nu „very”."),
    O("Ordonează: my / than / older / is / sister / me", "My sister is older than me."),
  ],
},
{
  id: 'a2-08', level: 'A2', title: 'Superlativul', sub: 'the biggest, the most beautiful, the best · in / of',
  sections: [
    { h: 'Forma', html: `<p>Superlativul are mereu <b>the</b> în față:</p>
<table><tr><th>Adjectiv</th><th>Comparativ</th><th>Superlativ</th></tr>
<tr><td>tall</td><td>taller</td><td>the tallest</td></tr>
<tr><td>big</td><td>bigger</td><td>the biggest</td></tr>
<tr><td>happy</td><td>happier</td><td>the happiest</td></tr>
<tr><td>beautiful</td><td>more beautiful</td><td>the most beautiful</td></tr>
<tr><td>good</td><td>better</td><td><b>the best</b></td></tr>
<tr><td>bad</td><td>worse</td><td><b>the worst</b></td></tr></table>` },
    { h: 'in sau of? + Present Perfect', html: `<ul class="ex"><li>the tallest building <b>in</b> the world / in the city / in my family (loc, grup)</li><li>the best day <b>of</b> my life / of the year</li><li>It's the best film I've <b>ever</b> seen. — E cel mai bun film pe care l-am văzut vreodată.</li></ul>
<div class="note">Româna: „cel mai bun din lume”. Engleza: <b>in</b> the world, nu <s>of the world</s>.</div>` },
  ],
  exercises: [
    T("Superlativ: cheap → ?", "the cheapest"),
    T("Superlativ: hot → ?", "the hottest"),
    T("Superlativ: funny → ?", "the funniest"),
    T("Superlativ: good → ?", "the best"),
    T("Superlativ: bad → ?", "the worst"),
    T("Superlativ: important → ?", "the most important"),
    T("Completează: It's the ___ (beautiful) beach in Portugal.", "most beautiful"),
    M("Mount Everest is the highest mountain ___ the world.", ["in", "of", "from"], "in"),
    M("It was the best day ___ my life.", ["of", "in", "from"], "of"),
    M("She's the ___ student in the class.", ["cleverest", "most clever est", "more clever"], "cleverest", "Se acceptă și „the most clever”, dar „cleverest” e forma clasică."),
    M("This is the ___ pizza I've ever eaten!", ["best", "better", "goodest"], "best"),
    M("„Cel mai rău film din an”", ["the worst film of the year", "the baddest film of the year", "the worse film in the year"], "the worst film of the year"),
    O("Ordonează: is / the / what / city / in / biggest / Europe / ?", "What is the biggest city in Europe?"),
  ],
},
{
  id: 'a2-09', level: 'A2', title: 'must, have to, mustn\'t, don\'t have to', sub: 'obligație, interdicție, lipsă de obligație',
  sections: [
    { h: 'Obligație: must și have to', html: `<ul class="ex"><li>I <b>must</b> call my mum. — Trebuie s-o sun pe mama. (o simt eu, regula mea)</li><li>I <b>have to</b> wear a uniform at work. — Trebuie să port uniformă la muncă. (regula vine din afară)</li><li>She <b>has to</b> get up at five. — Trebuie să se scoale la cinci.</li></ul>
<p><b>must</b> nu are trecut: pentru trecut folosești <b>had to</b> — <i>I had to work late yesterday.</i></p>
<div class="tip">După must și după alte modale verbul e fără „to”: <i>You must <b>go</b></i> (nu <s>must to go</s>).</div>` },
    { h: 'mustn\'t ≠ don\'t have to', html: `<p>Aici greșesc mulți — sensurile sunt foarte diferite:</p>
<table><tr><th>Formă</th><th>Sens</th><th>Exemplu</th></tr>
<tr><td><b>mustn't</b></td><td>e interzis</td><td>You mustn't smoke here. — Nu ai voie să fumezi aici.</td></tr>
<tr><td><b>don't have to</b></td><td>nu e nevoie (poți, dar nu trebuie)</td><td>You don't have to come. — Nu e nevoie să vii.</td></tr></table>
<p>Întrebare: <i>Do you have to work on Saturdays?</i> — Trebuie să lucrezi sâmbăta?</p>` },
  ],
  exercises: [
    M("You ___ smoke in the hospital. It's not allowed.", ["mustn't", "don't have to", "must"], "mustn't"),
    M("It's Sunday. I ___ get up early.", ["don't have to", "mustn't", "must"], "don't have to", "Nu e obligatoriu."),
    M("She ___ wear glasses to drive.", ["has to", "have to", "must to"], "has to"),
    M("Yesterday I ___ work until nine.", ["had to", "must", "have to"], "had to", "must nu are trecut."),
    M("You must ___ your passport.", ["bring", "to bring", "brings"], "bring"),
    T("Completează (interdicție): You ___ touch that. It's hot! (formă scurtă)", ["mustn't", "must not"]),
    T("Completează: ___ you have to wear a uniform at school?", "Do"),
    T("Completează (nu e nevoie): You ___ pay — it's free. (formă scurtă)", ["don't have to", "do not have to"]),
    T("Completează (trecut): We ___ wait an hour for the bus.", "had to"),
    T("Completează: He ___ to leave early today. (have → he …)", "has"),
    M("„Nu e nevoie să-mi răspunzi azi.”", ["You don't have to answer me today.", "You mustn't answer me today.", "You haven't to answer me today."], "You don't have to answer me today."),
    M("Passengers ___ use their phones during take-off. (regulă)", ["mustn't", "don't have to", "haven't"], "mustn't"),
    O("Ordonează: to / have / do / we / now / leave / ?", "Do we have to leave now?"),
  ],
},
{
  id: 'a2-10', level: 'A2', title: 'should, could, might', sub: 'sfaturi · posibilități · cereri politicoase',
  sections: [
    { h: 'should = ar trebui (sfat)', html: `<ul class="ex"><li>You should see a doctor. — Ar trebui să mergi la doctor.</li><li>You shouldn't eat so much sugar. — N-ar trebui să mănânci atâta zahăr.</li><li>What should I do? — Ce ar trebui să fac?</li></ul>
<p>Alte feluri de a da un sfat: <i>Why don't you…? · If I were you, I'd…</i></p>` },
    { h: 'might / may / could = poate, s-ar putea', html: `<ul class="ex"><li>It might rain later. — S-ar putea să plouă mai târziu.</li><li>I may be late. — S-ar putea să întârzii.</li><li>She might not come. — S-ar putea să nu vină.</li></ul>
<div class="note">„Poate” din română are două traduceri: <b>maybe</b> (adverb) — <i>Maybe I'll come</i> · <b>might</b> (verb) — <i>I might come</i>. Nu spune <s>I maybe come</s>.</div>` },
    { h: 'could: abilitate în trecut și cereri', html: `<ul class="ex"><li>I could swim when I was five. — Știam să înot la cinci ani.</li><li>Could you help me, please? — Ați putea să mă ajutați?</li><li>Could I use your phone? — Aș putea folosi telefonul dvs.?</li></ul>
<p>Toate modalele: fără „to” după ele, fără -s la persoana a III-a: <i>She should go</i> (nu <s>shoulds</s>, nu <s>should to go</s>).</p>` },
  ],
  exercises: [
    M("You look tired. You ___ go to bed.", ["should", "might", "could to"], "should"),
    M("Take an umbrella. It ___ rain.", ["might", "should", "must"], "might"),
    M("___ you open the window, please?", ["Could", "Should", "Might"], "Could"),
    M("When I was a child, I ___ run very fast.", ["could", "can", "might"], "could"),
    M("„S-ar putea să nu vin.”", ["I might not come.", "I maybe not come.", "I mightn't to come."], "I might not come."),
    M("She ___ smoke. It's bad for her.", ["shouldn't", "mightn't", "couldn't to"], "shouldn't"),
    T("Completează (sfat): You ___ drink more water.", "should"),
    T("Completează (posibilitate): I'm not sure. I ___ go to the party. (might)", "might"),
    T("Completează (cerere politicoasă): ___ I have a glass of water?", ["Could", "Can", "May"]),
    M("He should ___ more careful.", ["be", "to be", "is"], "be"),
    M("Care e corect?", ["She should study more.", "She shoulds study more.", "She should to study more."], "She should study more."),
    M("What do you think I ___ do?", ["should", "might to", "musts"], "should"),
    O("Ordonează: should / I / what / wear / ?", "What should I wear?"),
  ],
},
];
