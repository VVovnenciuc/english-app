// Lecții de gramatică B2 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'b2-01', level: 'B2', title: 'Past Perfect Continuous', sub: 'She had been waiting for hours · timpurile povestirii (recapitulare)',
  sections: [
    { h: 'Forma și sensul', html: `<p><b>had been + verb-ing</b> = o activitate care a durat <b>până la</b> un moment din trecut (sau chiar înainte de el).</p>
<ul class="ex"><li>When I arrived, she <b>had been waiting</b> for two hours. — Când am ajuns, aștepta de două ore.</li><li>His eyes were red because he <b>had been crying</b>. — Avea ochii roșii pentru că plânsese.</li></ul>
<div class="tip">Este „trecutul” lui Present Perfect Continuous: <i>I've been waiting</i> (acum) → <i>I'd been waiting</i> (atunci).</div>` },
    { h: 'Simplu sau continuu?', html: `<table><tr><th>Past Perfect Simple</th><th>Past Perfect Continuous</th></tr>
<tr><td>rezultat, acțiune încheiată, „câte”</td><td>durată, activitate, „cât timp”</td></tr>
<tr><td>She had written three chapters.</td><td>She had been writing all morning.</td></tr></table>
<p>Verbele de stare (know, believe, own, be) nu au formă continuă: <i>I <b>had known</b> him for years</i> (nu <s>had been knowing</s>).</p>` },
    { h: 'Timpurile povestirii — recapitulare', html: `<ul class="ex"><li><b>Past Simple</b> — evenimentele principale, în ordine: <i>He opened the door and walked in.</i></li><li><b>Past Continuous</b> — fundalul: <i>It was raining and people were hurrying home.</i></li><li><b>Past Perfect</b> — ce se întâmplase înainte: <i>Someone had left the window open.</i></li><li><b>Past Perfect Continuous</b> — ce durase până atunci: <i>He had been walking for hours.</i></li></ul>` },
  ],
  exercises: [
    T("Completează: When the bus finally came, we ___ (wait) for forty minutes.", ["had been waiting", "'d been waiting"]),
    T("Completează: She was tired because she ___ (work) all night.", ["had been working", "'d been working"]),
    T("Completează (negativ): He failed the test because he ___ (not / study).", ["hadn't been studying", "had not been studying"]),
    T("Completează: How long ___ you been living there when you met Tom?", "had"),
    M("The ground was wet. It ___.", ["had been raining", "has been raining", "was rained"], "had been raining"),
    M("By the time she retired, she ___ in the same company for forty years.", ["had been working", "has worked", "was working"], "had been working"),
    M("I ___ him for ten years when he moved abroad.", ["had known", "had been knowing", "was knowing"], "had known", "know = verb de stare."),
    M("She ___ three novels before she was thirty.", ["had written", "had been writing", "was writing"], "had written", "Un număr (three novels) → forma simplă."),
    M("„Când am ajuns, ei se certau de o oră.”", ["When I arrived, they had been arguing for an hour.", "When I arrived, they argued since an hour.", "When I arrived, they have been arguing for an hour."], "When I arrived, they had been arguing for an hour."),
    M("While we ___ dinner, the lights went out.", ["were having", "had been having", "had had"], "were having", "Fundalul întrerupt de un eveniment → Past Continuous."),
    M("He was out of breath because he ___.", ["had been running", "has been running", "had run for"], "had been running"),
    M("When I got to the station, the train ___.", ["had already left", "already left", "has already left"], "had already left"),
    O("Ordonează: been / had / she / for / crying / hours", "She had been crying for hours."),
  ],
},
{
  id: 'b2-02', level: 'B2', title: 'Future Continuous și Future Perfect', sub: 'I\'ll be working · I\'ll have finished · by Friday',
  sections: [
    { h: 'Future Continuous: will be + -ing', html: `<p>O acțiune <b>în desfășurare</b> la un moment din viitor:</p>
<ul class="ex"><li>This time tomorrow I'<b>ll be lying</b> on a beach. — Mâine pe vremea asta o să stau întins pe o plajă.</li><li>Don't call at eight — we'<b>ll be having</b> dinner. — Nu suna la opt — o să fim la cină.</li></ul>
<p>Și pentru întrebări politicoase despre planuri: <i><b>Will you be using</b> the car tonight?</i> (Ai nevoie de mașină diseară?)</p>` },
    { h: 'Future Perfect: will have + participiu', html: `<p>O acțiune <b>încheiată până la</b> un moment din viitor. Cuvântul-cheie: <b>by</b>.</p>
<ul class="ex"><li>By Friday I'<b>ll have finished</b> the report. — Până vineri voi fi terminat raportul.</li><li>By 2030 they <b>will have built</b> the new bridge.</li></ul>
<div class="tip"><b>by</b> = cel târziu la (nu „până” continuu): <i>by Monday</i> ≠ <i>until Monday</i>.</div>` },
    { h: 'Future Perfect Continuous', html: `<p><b>will have been + -ing</b> = cât timp va fi durat ceva până la un moment din viitor:</p>
<ul class="ex"><li>In June I'<b>ll have been working</b> here for ten years. — În iunie se împlinesc zece ani de când lucrez aici.</li></ul>` },
  ],
  exercises: [
    T("Completează: This time next week I ___ (fly) to Tokyo.", ["will be flying", "'ll be flying"]),
    T("Completează: By the end of the year she ___ (save) enough money.", ["will have saved", "'ll have saved"]),
    T("Completează: By 10 p.m. we ___ (finish) dinner.", ["will have finished", "'ll have finished"]),
    T("Completează (negativ): Don't worry, I ___ (not / forget) by tomorrow.", ["won't have forgotten", "will not have forgotten"]),
    T("Completează cu by sau until: I'll have finished ___ Monday.", "by"),
    M("Don't phone at nine — I ___ my {favourite|favorite} show.", ["'ll be watching", "'ll have watched", "watch"], "'ll be watching"),
    M("___ the car this evening? I need it.", ["Will you be using", "Will you have used", "Are you use"], "Will you be using", "Întrebare politicoasă despre planuri."),
    M("By the time you arrive, the film ___.", ["will have started", "will be starting", "starts already"], "will have started"),
    M("Next month I ___ here for five years.", ["will have been living", "will be living", "am living"], "will have been living"),
    M("„Până la vară voi fi învățat 2.000 de cuvinte.”", ["By the summer I will have {learnt|learned} 2,000 words.", "Until the summer I will learn 2,000 words.", "By the summer I learn 2,000 words."], "By the summer I will have {learnt|learned} 2,000 words."),
    M("At midnight we ___ — the party ends at eleven.", ["won't be dancing", "won't have danced", "don't dance"], "won't be dancing"),
    M("In ten years, robots ___ many of our jobs.", ["will have taken over", "will be take over", "have taken over"], "will have taken over"),
    O("Ordonează: time / this / tomorrow / I'll / be / sailing", "This time tomorrow I'll be sailing."),
  ],
},
{
  id: 'b2-03', level: 'B2', title: 'Alte forme de viitor', sub: 'be about to · be due to · be bound to · be likely to',
  sections: [
    { h: 'Viitorul imediat și programat', html: `<ul class="ex"><li><b>be about to</b> + verb = gata să, pe punctul de a: <i>Hurry up, the train <b>is about to leave</b>!</i></li><li><b>be on the point / verge of</b> + -ing: <i>The company is <b>on the verge of</b> closing.</i></li><li><b>be due to</b> + verb = programat să: <i>The plane <b>is due to land</b> at six.</i> · <i>The baby is due in May.</i></li></ul>` },
    { h: 'Probabilitate', html: `<ul class="ex"><li><b>be bound to</b> = sigur o să: <i>Don't worry, you'<b>re bound to</b> pass.</i></li><li><b>be likely to</b> = probabil o să: <i>It'<b>s likely to</b> rain.</i> · <i>Prices <b>are unlikely to</b> fall.</i></li><li><b>be sure / certain to</b>: <i>She's sure to call.</i></li></ul>
<div class="tip">Româna: „<b>e probabil să</b> plouă” → engleza preferă subiectul persoană/lucru: <b>It's likely to rain</b> sau <b>He's likely to be late</b> (nu <s>It's probable that he...</s>, deși e posibil).</div>` },
    { h: 'be to (formal)', html: `<p>În știri și anunțuri oficiale: <b>be to</b> + verb = e planificat / trebuie.</p>
<ul class="ex"><li>The Prime Minister <b>is to visit</b> India next month.</li><li>All staff <b>are to</b> wear a badge. (= trebuie)</li></ul>` },
  ],
  exercises: [
    T("Completează: Quick! The film is ___ to start.", "about"),
    T("Completează: The train is ___ to arrive at 9:15. (programat)", "due"),
    T("Completează: Take an umbrella — it's ___ to rain. (probabil)", "likely"),
    T("Completează: She's so talented — she's ___ to win. (sigur)", "bound"),
    M("The company is on the verge of ___.", ["closing", "close", "to close"], "closing"),
    M("Prices are ___ to fall this year. (nu e probabil)", ["unlikely", "not likely that", "improbable"], "unlikely"),
    M("„Eram pe punctul să plec când a sunat.”", ["I was about to leave when she called.", "I was about leaving when she called.", "I was due to leave when she called."], "I was about to leave when she called."),
    M("The President ___ visit Canada next week. (știre oficială)", ["is to", "is about", "is bound"], "is to"),
    M("Her baby is ___ in March.", ["due", "about", "likely"], "due"),
    M("If you keep shouting, someone is ___ to complain.", ["bound", "due", "about"], "bound"),
    M("Care e corect?", ["He's likely to be late.", "It's likely that he be late.", "He's probable to be late."], "He's likely to be late."),
    M("All passengers ___ show their passports.", ["are to", "are about to", "are due"], "are to", "be to = obligație (formal)."),
    O("Ordonează: is / to / plane / about / take / the / off", "The plane is about to take off."),
  ],
},
{
  id: 'b2-04', level: 'B2', title: 'Condiționale mixte', sub: 'If I had studied, I would be… · If I were…, I would have…',
  sections: [
    { h: 'Trecut → prezent', html: `<p>O condiție ireală <b>în trecut</b> cu un rezultat <b>în prezent</b>:</p>
<p><b>If + Past Perfect, would + verb</b></p>
<ul class="ex"><li>If I <b>had taken</b> the job, I <b>would be</b> rich now. — Dacă aș fi acceptat jobul, acum aș fi bogat.</li><li>If she <b>hadn't missed</b> the plane, she <b>would be</b> here.</li></ul>` },
    { h: 'Prezent → trecut', html: `<p>O caracteristică <b>permanentă</b> (ireală) cu un rezultat <b>în trecut</b>:</p>
<p><b>If + Past Simple, would have + participiu</b></p>
<ul class="ex"><li>If I <b>were</b> braver, I <b>would have said</b> something. — Dacă aș fi mai curajos, aș fi spus ceva.</li><li>If he <b>didn't speak</b> Spanish, he <b>wouldn't have got</b> the job.</li></ul>` },
    { h: 'Recapitulare: 0, 1, 2, 3', html: `<table><tr><th>tip</th><th>if</th><th>rezultat</th></tr>
<tr><td>0 — adevăr general</td><td>present</td><td>present</td></tr>
<tr><td>1 — real, viitor</td><td>present</td><td>will</td></tr>
<tr><td>2 — ireal, prezent</td><td>past</td><td>would</td></tr>
<tr><td>3 — ireal, trecut</td><td>past perfect</td><td>would have</td></tr></table>
<div class="tip">Româna folosește „aș” în ambele părți. În engleză, <b>would nu stă după if</b>: <s>If I would have known</s> → <b>If I had known</b>.</div>` },
  ],
  exercises: [
    T("Completează: If I had listened to you, I ___ (not / be) in trouble now.", ["wouldn't be", "would not be"]),
    T("Completează: If she ___ (not / miss) the bus, she would be here now.", ["hadn't missed", "had not missed"]),
    T("Completează: If I were more {organised|organized}, I ___ (not / forget) your birthday yesterday.", ["wouldn't have forgotten", "would not have forgotten"]),
    T("Completează: If we ___ (buy) that house in 2010, it would be worth a fortune now.", ["had bought", "'d bought"]),
    M("If I hadn't moved to London, I ___ my wife.", ["wouldn't have met", "wouldn't meet", "didn't meet"], "wouldn't have met", "Ambele în trecut → condiționalul 3."),
    M("If I had won the lottery last week, I ___ at work now.", ["wouldn't be", "wouldn't have been", "won't be"], "wouldn't be"),
    M("If he ___ so shy, he would have asked her out.", ["weren't", "hadn't been", "isn't"], "weren't", "O trăsătură permanentă → past simple."),
    M("„Dacă aș fi învățat medicina, acum aș fi medic.”", ["If I had studied medicine, I would be a doctor now.", "If I would have studied medicine, I would be a doctor now.", "If I studied medicine, I would have been a doctor now."], "If I had studied medicine, I would be a doctor now."),
    M("If you ___ me earlier, I could have helped.", ["had told", "would tell", "told"], "had told"),
    M("If water reaches 100°C, it ___.", ["boils", "will boil", "would boil"], "boils", "Condiționalul 0."),
    M("I ___ so tired today if I had gone to bed earlier.", ["wouldn't be", "won't be", "wouldn't have"], "wouldn't be"),
    M("If I spoke Italian, I ___ the menu yesterday.", ["would have understood", "would understand", "understood"], "would have understood"),
    O("Ordonează: if / I / had / saved / I / would / be / rich / now", "If I had saved, I would be rich now."),
  ],
},
{
  id: 'b2-05', level: 'B2', title: 'Alternative pentru if; inversiunea condițională', sub: 'provided that · otherwise · Had I known… · Should you need…',
  sections: [
    { h: 'Conectori condiționali', html: `<ul class="ex"><li><b>unless</b> = dacă nu: <i>I won't go unless you come.</i></li><li><b>provided / providing (that)</b>, <b>as long as</b> = cu condiția să: <i>You can go <b>as long as</b> you're back by ten.</i></li><li><b>suppose / supposing</b> = să zicem că: <i><b>Supposing</b> you lost your job, what would you do?</i></li><li><b>otherwise</b> = altfel: <i>Hurry, <b>otherwise</b> we'll be late.</i></li><li><b>in case</b> = în caz că (precauție): <i>Take a coat <b>in case</b> it gets cold.</i></li><li><b>but for</b> + substantiv = dacă n-ar fi fost: <i><b>But for</b> your help, I'd have failed.</i></li></ul>
<div class="note">După aceste cuvinte, pentru viitor folosim <b>prezentul</b>: <i>as long as you <b>are</b> careful</i> (nu <s>will be</s>).</div>` },
    { h: 'Inversiunea (stil formal)', html: `<p>Se poate renunța la <b>if</b> și se inversează auxiliarul:</p>
<ul class="ex"><li><b>Had I known</b>, I would have called. = If I had known…</li><li><b>Were she</b> here, she would agree. = If she were here…</li><li><b>Should you need</b> help, call me. = If you (should) need help…</li></ul>
<div class="tip">Forma negativă nu se contractă: <b>Had I not seen</b> it… (nu <s>Hadn't I seen</s>).</div>` },
  ],
  exercises: [
    T("Completează: I'll lend you the money ___ long as you pay me back next week.", "as"),
    T("Completează: Take some cash ___ case the card doesn't work.", "in"),
    T("Completează (inversiune): ___ I known about the problem, I would have helped.", "Had"),
    T("Completează (inversiune): ___ you need any help, please contact reception.", "Should"),
    T("Completează: Leave now, ___ you'll miss the train. (altfel)", "otherwise"),
    M("You can borrow my car ___ you drive carefully.", ["provided that", "unless", "in case"], "provided that"),
    M("___ you hadn't helped me, I would have failed.", ["If", "Unless", "Provided"], "If"),
    M("___ the rain, we would have won.", ["But for", "Unless", "Provided"], "But for"),
    M("___ I rich, I would travel the world.", ["Were", "Was", "Had"], "Were"),
    M("We'll go to the beach as long as it ___.", ["doesn't rain", "won't rain", "wouldn't rain"], "doesn't rain"),
    M("___ you lost your phone, what would you do?", ["Supposing", "Providing", "Unless"], "Supposing"),
    M("Care e corect?", ["Had I not seen it, I wouldn't have believed it.", "Hadn't I seen it, I wouldn't have believed it.", "Had not I seen it, I wouldn't believe it."], "Had I not seen it, I wouldn't have believed it."),
    O("Ordonează: should / you / have / any / questions / call / me", "Should you have any questions, call me."),
  ],
},
{
  id: 'b2-06', level: 'B2', title: 'wish, if only, I\'d rather, it\'s time', sub: 'I wish you would stop · I\'d rather you didn\'t · It\'s time we left',
  sections: [
    { h: 'wish / if only — recapitulare și extindere', html: `<table><tr><th>regret despre</th><th>formă</th><th>exemplu</th></tr>
<tr><td>prezent</td><td>wish + past</td><td>I wish I <b>had</b> more time.</td></tr>
<tr><td>trecut</td><td>wish + past perfect</td><td>I wish I <b>had studied</b> harder.</td></tr>
<tr><td>comportamentul altcuiva (enervare)</td><td>wish + would</td><td>I wish you <b>would stop</b> talking!</td></tr>
<tr><td>abilitate</td><td>wish + could</td><td>I wish I <b>could</b> swim.</td></tr></table>
<p><b>If only</b> = mai emoțional: <i>If only I hadn't said that!</i></p>
<div class="tip">Nu folosi <b>wish + would</b> despre tine însuți: <s>I wish I would…</s> → <b>I wish I could…</b></div>` },
    { h: 'I\'d rather / would sooner', html: `<ul class="ex"><li>I'd rather <b>stay</b> at home. (eu) — Aș prefera să stau acasă.</li><li>I'd rather <b>you didn't</b> smoke here. (altcineva → past) — Aș prefera să nu fumezi aici.</li><li>I'd rather <b>you hadn't told</b> him. (trecut)</li></ul>` },
    { h: 'It\'s (high / about) time', html: `<p><b>It's time + subiect + past</b> = e timpul (deja târziu) să…</p>
<ul class="ex"><li>It's time we <b>went</b> home. — E timpul să mergem acasă.</li><li>It's high time you <b>found</b> a job! — Era și timpul să-ți găsești un job!</li></ul>
<p>Fără subiect: <b>It's time to go.</b></p>` },
  ],
  exercises: [
    T("Completează: I wish I ___ (have) a bigger flat.", "had"),
    T("Completează: I wish I ___ (not / eat) so much last night.", ["hadn't eaten", "had not eaten"]),
    T("Completează: I wish you ___ (stop) interrupting me!", "would stop"),
    T("Completează: It's high time you ___ (start) studying.", "started"),
    T("Completează: I'd rather you ___ (not / tell) anyone.", ["didn't tell", "did not tell"]),
    M("„Aș vrea să știu să cânt la pian.”", ["I wish I could play the piano.", "I wish I would play the piano.", "I wish I can play the piano."], "I wish I could play the piano."),
    M("If only I ___ to you!", ["had listened", "listened", "would listen"], "had listened", "Regret despre trecut."),
    M("I'd rather ___ the train.", ["take", "to take", "took"], "take", "Același subiect → forma de bază."),
    M("I'd rather you ___ the train.", ["took", "take", "to take"], "took", "Alt subiect → past."),
    M("It's time ___ .", ["to go", "going", "we go"], "to go"),
    M("It's about time the government ___ something.", ["did", "does", "will do"], "did"),
    M("I wish it ___ raining. I want to go out!", ["would stop", "stopped", "had stopped"], "would stop", "Dorință de schimbare, enervare."),
    O("Ordonează: wish / I / I / had / known / earlier", "I wish I had known earlier."),
  ],
},
{
  id: 'b2-07', level: 'B2', title: 'Deducții despre trecut; needn\'t have', sub: 'must have been · can\'t have seen · might have been sleeping',
  sections: [
    { h: 'Modale + have + participiu', html: `<table><tr><th>sigur DA</th><th>posibil</th><th>sigur NU</th></tr>
<tr><td>must have done</td><td>may / might / could have done</td><td>can't / couldn't have done</td></tr></table>
<ul class="ex"><li>The lights are off. They <b>must have gone</b> out. — Probabil au ieșit (sigur).</li><li>She <b>might have missed</b> the bus. — Poate a pierdut autobuzul.</li><li>He <b>can't have seen</b> us. — E imposibil să ne fi văzut.</li></ul>
<div class="tip">Opusul lui <b>must have</b> este <b>can't have</b>, nu <s>mustn't have</s>.</div>
<p>Cu forma continuă: <i>She didn't answer — she <b>might have been sleeping</b>.</i></p>` },
    { h: 'needn\'t have vs didn\'t need to', html: `<ul class="ex"><li><b>needn't have + participiu</b> = am făcut, dar n-a fost necesar: <i>I <b>needn't have cooked</b> — they'd already eaten.</i></li><li><b>didn't need to + verb</b> = nu era necesar (de obicei nici n-am făcut): <i>I <b>didn't need to</b> cook, so I watched TV.</i></li></ul>` },
    { h: 'should have / could have — critică', html: `<ul class="ex"><li>You <b>should have told</b> me! — Trebuia să-mi spui!</li><li>You <b>could have warned</b> me! — Puteai să mă avertizezi!</li></ul>` },
  ],
  exercises: [
    T("Completează: The ground is wet. It ___ have rained last night. (sigur)", "must"),
    T("Completează: She ___ have stolen it — she was with me all evening. (imposibil)", ["can't", "couldn't", "cannot", "could not"]),
    T("Completează: I'm not sure where he is. He ___ have gone home. (posibil)", ["might", "may", "could"]),
    T("Completează: I ___ have bought milk — there were three bottles in the fridge. (n-a fost necesar)", ["needn't", "need not"]),
    M("He's not answering. He ___ asleep.", ["might have been", "must be have", "can't have"], "might have been"),
    M("You ___ seen Tom yesterday — he's in Australia!", ["can't have", "mustn't have", "shouldn't have"], "can't have"),
    M("Her eyes are red. She ___ crying.", ["must have been", "can't have been", "should have been"], "must have been"),
    M("„N-a fost nevoie să iau taxiul (și nu l-am luat), pentru că m-a dus Ana.”", ["I didn't need to take a taxi because Ana drove me.", "I needn't have taken a taxi because Ana drove me.", "I mustn't take a taxi because Ana drove me."], "I didn't need to take a taxi because Ana drove me."),
    M("You ___ me you were coming! I would have cooked.", ["should have told", "must have told", "can't have told"], "should have told"),
    M("I can't find my keys. I ___ them at the office.", ["may have left", "must leave", "can't have left"], "may have left"),
    M("They ___ the email — I sent it to the wrong address.", ["can't have received", "must have received", "should have received"], "can't have received"),
    M("We ___ hurried — the meeting started late.", ["needn't have", "didn't need", "mustn't have"], "needn't have"),
    O("Ordonează: must / have / forgotten / she / about / the / meeting", "She must have forgotten about the meeting."),
  ],
},
{
  id: 'b2-08', level: 'B2', title: 'Obligație, permisiune, sfat', sub: 'be supposed to · be allowed to · had better · ought to · needn\'t',
  sections: [
    { h: 'Ce se așteaptă: be supposed to', html: `<ul class="ex"><li>You'<b>re supposed to</b> wear a helmet. — Ar trebui (conform regulii) să porți cască.</li><li>The film <b>is supposed to</b> be good. — Se zice că filmul e bun.</li><li>I <b>was supposed to</b> call her, but I forgot. — Trebuia s-o sun, dar am uitat.</li></ul>` },
    { h: 'Permisiune: be allowed to, let, can', html: `<ul class="ex"><li>We <b>aren't allowed to</b> use phones at work. — N-avem voie să folosim telefoanele.</li><li>My parents <b>let</b> me stay out late. (let + persoană + verb, fără to)</li><li>Trecut: <i>I <b>was allowed to</b> go</i> / <i>I <b>could</b> go</i> (permisiune generală).</li></ul>
<div class="tip">„Mi s-a permis” = <b>I was allowed to</b> (nu <s>I was let to</s>).</div>` },
    { h: 'Sfat și avertisment', html: `<ul class="ex"><li><b>had better (not)</b> + verb = ar fi bine să (altfel…): <i>You'<b>d better</b> hurry. · You'<b>d better not</b> be late.</i></li><li><b>ought to</b> = should: <i>You <b>ought to</b> see a doctor.</i></li><li><b>needn't / don't have to</b> = nu e necesar · <b>mustn't</b> = e interzis.</li></ul>` },
  ],
  exercises: [
    T("Completează: You're ___ to check in two hours before the flight. (așa se cere)", "supposed"),
    T("Completează: Visitors aren't ___ to take photos in the museum.", "allowed"),
    T("Completează: You'd ___ take an umbrella — it's going to rain.", "better"),
    T("Completează: You ___ to {apologise|apologize} to her. (ar trebui — ought)", "ought"),
    M("You'd better ___ late again!", ["not be", "not to be", "don't be"], "not be"),
    M("My parents didn't ___ me go to the concert.", ["let", "allow", "permit"], "let", "let + persoană + verb fără to."),
    M("„Mi s-a permis să plec mai devreme.”", ["I was allowed to leave early.", "I was let to leave early.", "I was permitted leave early."], "I was allowed to leave early."),
    M("I ___ meet Ana at six, but my train was late.", ["was supposed to", "had better", "ought"], "was supposed to"),
    M("You ___ smoke in here. It's forbidden.", ["mustn't", "needn't", "don't have to"], "mustn't"),
    M("You ___ bring anything — we have plenty of food.", ["needn't", "mustn't", "had better not"], "needn't"),
    M("That new restaurant is ___ be excellent.", ["supposed to", "allowed to", "had better"], "supposed to", "be supposed to = se zice că."),
    M("Children under twelve ___ to swim without an adult.", ["aren't allowed", "mustn't", "don't let"], "aren't allowed"),
    O("Ordonează: you / had / better / tell / the / truth", "You had better tell the truth."),
  ],
},
{
  id: 'b2-09', level: 'B2', title: 'Pasivul impersonal', sub: 'It is said that… · He is believed to have…',
  sections: [
    { h: 'It + pasiv + that', html: `<p>Cu verbe ca <b>say, think, believe, know, report, expect, claim</b>, când nu contează cine o spune:</p>
<ul class="ex"><li><b>It is said that</b> the castle is haunted. — Se spune că în castel bântuie fantome.</li><li><b>It was reported that</b> two people were injured. — S-a anunțat că două persoane au fost rănite.</li></ul>` },
    { h: 'Subiect + pasiv + to-infinitiv', html: `<ul class="ex"><li>The castle <b>is said to be</b> haunted. (acum → acum)</li><li>He <b>is believed to have left</b> the country. (acum → trecut: <b>to have + participiu</b>)</li><li>The president <b>is expected to arrive</b> tomorrow.</li><li>She <b>is thought to be living</b> in Spain. (continuu)</li></ul>
<div class="tip">Româna: „<b>se crede că</b> a plecat”. Engleza are două variante: <i>It is believed that he left</i> = <i>He is believed to have left</i>. A doua e foarte frecventă în știri și la examene.</div>` },
    { h: 'there is said to be', html: `<ul class="ex"><li><b>There is thought to be</b> gold in these hills. — Se crede că există aur în dealurile astea.</li></ul>` },
  ],
  exercises: [
    T("Completează: It ___ said that he was a spy.", "is"),
    T("Completează: The thief is believed ___ escaped through the window.", "to have"),
    T("Completează: She is said ___ be the richest woman in the country.", "to"),
    T("Completează: The minister is expected ___ resign. (to + verb)", "to"),
    M("It ___ that the economy will grow next year.", ["is expected", "expects", "is expecting"], "is expected"),
    M("He is thought ___ the money last year.", ["to have stolen", "to steal", "that he stole"], "to have stolen", "Acțiune în trecut → to have + participiu."),
    M("„Se spune că pictura valorează milioane.”", ["The painting is said to be worth millions.", "The painting says to be worth millions.", "It says that the painting is worth millions."], "The painting is said to be worth millions."),
    M("Ten people are reported ___ injured in the crash.", ["to have been", "to have", "that were"], "to have been"),
    M("There ___ to be over a thousand species in the park.", ["are thought", "think", "are thinking"], "are thought"),
    M("The singer is believed ___ on a new album at the moment.", ["to be working", "to have worked", "working"], "to be working"),
    M("It ___ that the company had lied to its customers.", ["was claimed", "claimed", "was claiming"], "was claimed"),
    M("Alege varianta echivalentă: People say he is very rich.", ["He is said to be very rich.", "He is said being very rich.", "It is said him to be very rich."], "He is said to be very rich."),
    O("Ordonează: is / believed / to / have / left / the / country / he", "He is believed to have left the country."),
  ],
},
{
  id: 'b2-10', level: 'B2', title: 'Construcții cauzative', sub: 'have/get something done · get someone to do · have someone do',
  sections: [
    { h: 'have / get something done', html: `<p>Altcineva face ceva pentru noi (de obicei contra cost):</p>
<ul class="ex"><li>I <b>had my hair cut</b> yesterday. — M-am tuns ieri (la frizer).</li><li>We'<b>re getting</b> the kitchen <b>painted</b>. — Ne zugrăvim bucătăria (cineva o face).</li><li>She <b>had her bag stolen</b>. — I s-a furat geanta. (o experiență neplăcută)</li></ul>
<div class="tip">Româna: „<b>mi-am tăiat</b> părul” poate însemna că l-a tăiat altcineva. Engleza: <i>I cut my hair</i> = l-am tăiat singur! Corect: <b>I had/got my hair cut</b>.</div>` },
    { h: 'get someone to do / have someone do', html: `<ul class="ex"><li>I <b>got</b> my brother <b>to help</b> me. — L-am convins pe fratele meu să mă ajute. (get + persoană + <b>to</b>)</li><li>I'll <b>have</b> the receptionist <b>call</b> you a taxi. — O să o rog pe recepționeră să vă cheme un taxi. (have + persoană + verb <b>fără to</b>)</li></ul>` },
    { h: 'make / let', html: `<ul class="ex"><li>She <b>made</b> me <b>wait</b> an hour. — M-a făcut să aștept o oră. (obligare, fără to)</li><li>Pasiv: I <b>was made to wait</b>. (cu <b>to</b>!)</li><li>They <b>let</b> us <b>leave</b> early. — Ne-au lăsat să plecăm devreme.</li></ul>` },
  ],
  exercises: [
    T("Completează: I need to have my car ___ (repair).", "repaired"),
    T("Completează: We're getting our house ___ (paint) next week.", "painted"),
    T("Completează: I got my sister ___ (look) after the kids.", "to look"),
    T("Completează: She had her phone ___ (steal) on the train.", "stolen"),
    M("„M-am tuns ieri (la frizer).”", ["I had my hair cut yesterday.", "I cut my hair yesterday.", "I had cut my hair yesterday."], "I had my hair cut yesterday."),
    M("I'll have my assistant ___ you the documents.", ["send", "to send", "sent"], "send"),
    M("Can you get someone ___ the printer?", ["to fix", "fix", "fixed"], "to fix"),
    M("The teacher made us ___ the essay again.", ["write", "to write", "written"], "write"),
    M("We were made ___ for two hours.", ["to wait", "wait", "waiting"], "to wait", "La pasiv, make primește to."),
    M("Where do you usually ___?", ["have your eyes tested", "test your eyes", "have tested your eyes"], "have your eyes tested"),
    M("My boss won't ___ me work from home.", ["let", "allow", "make to"], "let"),
    M("I'm going to get my suit ___ before the wedding.", ["cleaned", "clean", "to clean"], "cleaned"),
    O("Ordonează: we / had / the / roof / repaired / last / year", "We had the roof repaired last year."),
  ],
},
];
