// Capcane RO→EN: falși prieteni și greșelile tipice ale vorbitorilor de română.
// FRIENDS: { en, right (ce înseamnă), wrong (ce crede românul), instead (cum se spune ce crede românul), ex, exRo, src }
const F = (en, right, wrong, instead, ex, exRo) => ({ en, right, wrong, instead: [].concat(instead), ex, exRo, src: 'RO' });

export const FRIENDS = [
  F('actual', 'real, adevărat', 'actual (de acum)', ['current', 'present'], 'The actual cost was much higher than the estimate.', 'Costul real a fost mult mai mare decât estimarea.'),
  F('actually', 'de fapt, în realitate', 'actualmente', ['currently', 'at the moment'], "I thought he was Irish, but actually he's from Wales.", 'Credeam că e irlandez, dar de fapt e din Țara Galilor.'),
  F('eventually', 'în cele din urmă', 'eventual', ['possibly', 'perhaps'], 'After three hours, the train eventually arrived.', 'După trei ore, trenul a sosit în cele din urmă.'),
  F('eventual', 'final (care se întâmplă la sfârșit)', 'eventual (posibil)', ['possible', 'potential'], 'The eventual winner was a student from Kenya.', 'Câștigătorul final a fost un student din Kenya.'),
  F('sensible', 'rezonabil, cu bun-simț', 'sensibil', ['sensitive'], "It's sensible to take an umbrella in London.", 'E înțelept să iei o umbrelă la Londra.'),
  F('library', 'bibliotecă', 'librărie', ['bookshop', 'bookstore'], 'You can borrow books from the library for free.', 'Poți împrumuta gratuit cărți de la bibliotecă.'),
  F('magazine', 'revistă', 'magazin', ['shop', 'store'], 'She reads a science magazine every month.', 'Citește o revistă de știință în fiecare lună.'),
  F('sympathetic', 'compătimitor, înțelegător', 'simpatic', ['nice', 'friendly'], 'My boss was very sympathetic when I was ill.', 'Șeful meu a fost foarte înțelegător când am fost bolnav.'),
  F('agenda', 'ordinea de zi (a unei ședințe)', 'agendă (carnețel)', ['diary', 'planner'], 'The first point on the agenda is the budget.', 'Primul punct de pe ordinea de zi este bugetul.'),
  F('fabric', 'material textil', 'fabrică', ['factory'], 'This shirt is made of a light cotton fabric.', 'Cămașa asta e făcută dintr-un material ușor de bumbac.'),
  F('lecture', 'prelegere, curs (la universitate)', 'lectură', ['reading'], 'The professor gave a lecture on climate change.', 'Profesorul a ținut o prelegere despre schimbările climatice.'),
  F('novel', 'roman', 'nuvelă', ['short story'], 'Her first novel was translated into twenty languages.', 'Primul ei roman a fost tradus în douăzeci de limbi.'),
  F('camera', 'aparat foto, cameră video', 'cameră (încăpere)', ['room'], 'Tom bought a new camera for his holiday.', 'Tom și-a cumpărat un aparat foto nou pentru vacanță.'),
  F('assist', 'a ajuta', 'a asista (a fi de față)', ['attend', 'be present'], 'A nurse assisted the doctor during the operation.', 'O asistentă l-a ajutat pe medic în timpul operației.'),
  F('pretend', 'a se preface', 'a pretinde (a cere)', ['claim', 'demand'], 'The child pretended to be asleep.', 'Copilul s-a prefăcut că doarme.'),
  F('notice', 'a observa; anunț', 'notiță', ['note'], "Did you notice that Maria wasn't at the meeting?", 'Ai observat că Maria nu era la ședință?'),
  F('pathetic', 'jalnic, penibil', 'patetic (emoționant)', ['moving', 'emotional'], 'That was a pathetic excuse.', 'Aceea a fost o scuză jalnică.'),
  F('gymnasium', 'sală de sport', 'gimnaziu', ['secondary school', 'middle school'], 'The students play basketball in the gymnasium.', 'Elevii joacă baschet în sala de sport.'),
  F('mark', 'notă (la școală), semn, pată', 'marcă', ['brand'], 'Ahmed got the highest mark in the class.', 'Ahmed a luat cea mai mare notă din clasă.'),
  F('corn', 'porumb (US); cereale (UK)', 'corn (de animal)', ['horn'], 'Farmers in Iowa grow corn and soybeans.', 'Fermierii din Iowa cultivă porumb și soia.'),
  F('casserole', 'tocăniță gătită la cuptor', 'cratiță', ['saucepan', 'pan'], 'We had a chicken casserole for dinner.', 'Am mâncat tocăniță de pui la cuptor la cină.'),
  F('chef', 'bucătar-șef', 'șef', ['boss'], 'The chef at this restaurant is from Italy.', 'Bucătarul-șef de la acest restaurant e din Italia.'),
  F('concurrence', 'acord; coincidență în timp', 'concurență', ['competition'], 'There is strong competition between the two companies.', 'Există o concurență puternică între cele două companii.'),
  F('consistent', 'constant, coerent', 'consistent (sățios)', ['filling', 'substantial'], 'Her work has been consistent all year.', 'Munca ei a fost constantă tot anul.'),
  F('control', 'a controla (a stăpâni, a conduce)', 'a controla (a verifica)', ['check', 'inspect'], 'The police checked our passports at the border.', 'Poliția ne-a verificat pașapoartele la graniță.'),
  F('costume', 'costum de scenă, deghizare', 'costum (bărbătesc)', ['suit'], 'The children wore costumes for Halloween.', 'Copiii au purtat costume de Halloween.'),
  F('genial', 'prietenos, cordial', 'genial', ['brilliant'], 'Our host was a genial old man from Dublin.', 'Gazda noastră era un domn în vârstă, cordial, din Dublin.'),
  F('hazard', 'pericol, risc', 'hazard (noroc)', ['chance', 'luck'], 'Smoking is a serious health hazard.', 'Fumatul este un pericol serios pentru sănătate.'),
  F('lunatic', 'nebun', 'lunatic (somnambul)', ['sleepwalker'], 'He drives like a lunatic.', 'Conduce ca un nebun.'),
  F('ordinary', 'obișnuit, normal', 'ordinar (vulgar)', ['vulgar', 'rude'], "It was just an ordinary day at the office.", 'A fost doar o zi obișnuită la birou.'),
  F('patron', 'client fidel; sponsor (al artelor)', 'patron (proprietar)', ['owner', 'boss'], 'The library thanked its patrons for their support.', 'Biblioteca le-a mulțumit susținătorilor pentru sprijin.'),
  F('petrol', 'benzină (UK)', 'petrol (țiței)', ['crude oil', 'oil'], 'Petrol is more expensive in the UK than in the US.', 'Benzina e mai scumpă în Marea Britanie decât în SUA.'),
  F('prospect', 'perspectivă, șansă', 'prospect (pliant)', ['leaflet', 'brochure'], 'The job offers good prospects for promotion.', 'Postul oferă perspective bune de promovare.'),
  F('{realise|realize}', 'a-și da seama', 'a realiza (a înfăptui)', ['achieve', 'carry out'], "I didn't {realise|realize} it was so late.", 'Nu mi-am dat seama că era atât de târziu.'),
  F('replica', 'copie, reproducere', 'replică (răspuns)', ['reply', 'retort'], 'The museum shows a replica of the ship.', 'Muzeul expune o reproducere a navei.'),
  F('scholar', 'savant, erudit', 'școlar', ['pupil', 'schoolchild'], 'She is a respected scholar of ancient history.', 'Este o savantă respectată în istorie antică.'),
  F('spectacle', 'priveliște impresionantă (spectacles = ochelari)', 'spectacol (de teatru)', ['show', 'performance'], 'The fireworks were an amazing spectacle.', 'Artificiile au fost o priveliște uimitoare.'),
  F('terrific', 'grozav, excelent', 'teribil', ['terrible', 'awful'], 'We had a terrific time in New York.', 'Ne-am simțit grozav la New York.'),
  F('deception', 'înșelăciune', 'deziluzie', ['disappointment'], 'The film was a big disappointment.', 'Filmul a fost o mare dezamăgire.'),
  F('crayon', 'creion colorat cerat', 'creion', ['pencil'], 'The little girl drew a house with crayons.', 'Fetița a desenat o casă cu creioane cerate.'),
  F('intoxication', 'beție, stare de ebrietate', 'intoxicație (alimentară)', ['food poisoning', 'poisoning'], 'He got food poisoning from a bad sandwich.', 'A făcut toxiinfecție alimentară de la un sandviș stricat.'),
  F('recipe', 'rețetă culinară', 'rețetă (de la medic)', ['prescription'], 'Can you give me the recipe for this cake?', 'Îmi dai rețeta pentru prăjitura asta?'),
  F('rest', 'odihnă; restul (ce rămâne)', 'rest (bani primiți înapoi)', ['change'], 'Keep the change!', 'Păstrați restul!'),
  F('transpire', 'a ieși la iveală', 'a transpira', ['sweat'], 'It later transpired that the report was false.', 'Mai târziu a ieșit la iveală că raportul era fals.'),
  F('dome', 'cupolă, dom (acoperiș rotund)', 'dom (catedrală)', ['cathedral'], 'The dome of St Paul\'s can be seen from far away.', 'Cupola Catedralei St Paul se vede de departe.'),
  F('nervous', 'emoționat, agitat, neliniștit', 'nervos (supărat)', ['angry', 'annoyed'], 'I always feel nervous before an exam.', 'Am mereu emoții înainte de un examen.'),
];

const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });

export const TRAP_LESSONS = [
{
  id: 'tr-be', title: '„I am agree” · be sau have', sub: 'I agree · I\'m 25 · I\'m cold · I\'m right',
  sections: [
    { h: 'agree e verb, nu adjectiv', html: `<p>În română spunem „sunt de acord”, așa că românii pun <b>am / is / are</b> în fața lui <b>agree</b>. Dar <b>agree</b> este deja verb:</p>
<ul class="ex"><li>I agree with you. — Sunt de acord cu tine.</li><li>She doesn't agree. — Ea nu e de acord.</li><li>Do you agree? — Ești de acord?</li></ul>
<div class="tip">Greșit: <s>I am agree</s>, <s>Are you agree?</s> Corect: <b>I agree</b>, <b>Do you agree?</b></div>` },
    { h: 'Unde româna are „a avea”, engleza are be', html: `<table><tr><th>Română</th><th>Engleză</th></tr>
<tr><td>Am 25 de ani.</td><td>I'm 25 (years old).</td></tr><tr><td>Mi-e frig / cald.</td><td>I'm cold / hot.</td></tr>
<tr><td>Mi-e foame / sete.</td><td>I'm hungry / thirsty.</td></tr><tr><td>Am dreptate.</td><td>I'm right.</td></tr>
<tr><td>Mi-e frică.</td><td>I'm afraid / scared.</td></tr><tr><td>Am noroc.</td><td>I'm lucky.</td></tr>
<tr><td>Mi-e somn.</td><td>I'm sleepy.</td></tr><tr><td>Mi-e rușine.</td><td>I'm ashamed / embarrassed.</td></tr></table>
<div class="note">Niciodată <s>I have 25 years</s>, <s>I have cold</s>, <s>I have right</s>.</div>` },
    { h: 'Și invers: have unde româna are alte verbe', html: `<ul class="ex"><li>have breakfast / lunch / dinner — a lua micul dejun / prânzul / cina</li><li>have a shower / a bath — a face duș / baie</li><li>have a good time — a se distra</li><li>have a look — a se uita</li></ul>` },
  ],
  exercises: [
    T('Tradu: „Sunt de acord cu tine.”', ['I agree with you.', 'I agree with you'], 'agree e verb: fără am.'),
    T('Tradu: „Ești de acord?”', ['Do you agree?', 'Do you agree'], 'Întrebarea se face cu do.'),
    T('Tradu: „Am 30 de ani.”', ["I'm 30.", "I'm 30 years old.", 'I am 30.', 'I am 30 years old.', "I'm thirty.", "I'm thirty years old."]),
    T('Tradu: „Mi-e frig.”', ["I'm cold.", 'I am cold.']),
    T('Tradu: „Ai dreptate.”', ["You're right.", 'You are right.']),
    M('Alege varianta corectă:', ["She doesn't agree.", "She isn't agree.", "She doesn't agrees."], "She doesn't agree."),
    M('„Mi-e foame.”', ["I'm hungry.", 'I have hunger.', 'I have hungry.'], "I'm hungry."),
    M('„Mi-e frică de câini.”', ["I'm afraid of dogs.", 'I have fear of dogs.', 'I am fear of dogs.'], "I'm afraid of dogs."),
    M('„Am noroc!”', ["I'm lucky!", 'I have luck!', 'I am luck!'], "I'm lucky!"),
    M('„Fac duș dimineața.”', ['I have a shower in the morning.', 'I make a shower in the morning.', 'I do a shower in the morning.'], 'I have a shower in the morning.', 'În engleza americană se spune des și take a shower.'),
  ],
},
{
  id: 'tr-since', title: '„Since 5 years” · de… în engleză', sub: 'for vs since · Present Perfect, nu prezent',
  sections: [
    { h: 'for + durată, since + moment', html: `<p>Româna are un singur cuvânt: <b>de</b> („de 5 ani”, „de luni”). Engleza are două:</p>
<ul class="ex"><li>for five years, for two hours, for a long time — durată</li><li>since 2020, since Monday, since I was a child — momentul de început</li></ul>
<div class="tip">Greșit: <s>since 5 years</s>, <s>from 5 years</s>. Corect: <b>for 5 years</b>.</div>` },
    { h: 'Timpul verbului: nu prezentul!', html: `<p>„Locuiesc aici de 5 ani” e prezent în română, dar în engleză acțiunea care a început în trecut și continuă cere <b>Present Perfect</b>:</p>
<ul class="ex"><li>I've lived here for five years. — Locuiesc aici de cinci ani.</li><li>I've been learning English since September. — Învăț engleză din septembrie.</li><li>I've known her for ages. — O cunosc de foarte mult timp.</li></ul>
<div class="note">Greșit: <s>I live here for five years</s> (asta ar însemna „voi locui aici cinci ani”).</div>` },
    { h: 'De când…? = How long…?', html: `<ul class="ex"><li>How long have you lived here? — De când locuiești aici?</li><li>How long have you been waiting? — De cât timp aștepți?</li></ul><p><i>Since when…?</i> sună surprins sau agresiv („de când, mă rog?”).</p>` },
    { h: 'ago = în urmă', html: `<ul class="ex"><li>I moved here five years ago. — M-am mutat aici acum cinci ani. (Past Simple)</li></ul><p><b>ago</b> stă după perioadă și cere Past Simple: <s>before five years</s>, <s>ago five years</s>.</p>` },
  ],
  exercises: [
    T('Completează cu for sau since: I\'ve worked here ___ 2019.', 'since'),
    T('Completează cu for sau since: She\'s been ill ___ three days.', 'for'),
    T('Tradu: „Locuiesc aici de cinci ani.”', ["I've lived here for five years.", "I've been living here for five years.", 'I have lived here for five years.', 'I have been living here for five years.']),
    T('Tradu: „De când înveți engleză?” (How long…)', ['How long have you been learning English?', 'How long have you learned English?', 'How long have you learnt English?']),
    T('Tradu: „Am venit aici acum doi ani.”', ['I came here two years ago.']),
    M('„Îl cunosc de zece ani.”', ["I've known him for ten years.", 'I know him since ten years.', "I've known him since ten years."], "I've known him for ten years."),
    M('„Aștept de o oră!”', ["I've been waiting for an hour!", "I'm waiting since an hour!", 'I wait from an hour!'], "I've been waiting for an hour!"),
    M('Care e corectă?', ['She left three days ago.', 'She left before three days.', 'She has left three days ago.'], 'She left three days ago.', 'ago cere Past Simple.'),
    M('„Nu l-am văzut de luni.”', ["I haven't seen him since Monday.", "I don't see him from Monday.", "I didn't see him since Monday."], "I haven't seen him since Monday."),
  ],
},
{
  id: 'tr-unc', title: '„Informations” · substantive nenumărabile', sub: 'information, advice, news, furniture, money, people',
  sections: [
    { h: 'Fără plural, fără a/an', html: `<p>Unele substantive sunt numărabile în română, dar <b>nenumărabile</b> în engleză: nu primesc -s și nu stau după <b>a/an</b>.</p>
<table><tr><th>Engleză (fără -s)</th><th>Română</th><th>Un singur…</th></tr>
<tr><td>information</td><td>informații</td><td>a piece of information</td></tr>
<tr><td>advice</td><td>sfaturi</td><td>a piece of advice</td></tr>
<tr><td>news</td><td>știri, vești</td><td>a piece of news</td></tr>
<tr><td>furniture</td><td>mobilă</td><td>a piece of furniture</td></tr>
<tr><td>luggage / baggage</td><td>bagaje</td><td>a suitcase, a bag</td></tr>
<tr><td>homework</td><td>teme</td><td>an exercise</td></tr>
<tr><td>equipment</td><td>echipamente</td><td>a piece of equipment</td></tr>
<tr><td>research</td><td>cercetări</td><td>a study</td></tr></table>
<div class="tip">Greșit: <s>informations, advices, an advice, furnitures</s>. Corect: <b>some information, some advice, a piece of advice</b>.</div>` },
    { h: 'Verbul la singular', html: `<ul class="ex"><li>The news is good. — Veștile sunt bune.</li><li>Your advice was very useful. — Sfaturile tale au fost foarte utile.</li><li>The money is on the table. — Banii sunt pe masă.</li></ul>
<p>Invers: <b>people</b> și <b>police</b> sunt la plural: <i>People <b>are</b> friendly here. The police <b>are</b> coming.</i></p>
<div class="note">hair (părul de pe cap) e nenumărabil: <i>Her hair <b>is</b> long.</i> (nu <s>hairs</s>, care înseamnă fire de păr).</div>` },
  ],
  exercises: [
    T('Corectează: Can you give me some informations?', ['Can you give me some information?']),
    T('Corectează: He gave me a good advice.', ['He gave me a good piece of advice.', 'He gave me some good advice.', 'He gave me good advice.']),
    T('Completează cu is sau are: The news ___ really bad.', 'is'),
    T('Completează cu is sau are: People ___ very friendly in Scotland.', 'are'),
    M('„Am cumpărat mobilă nouă.”', ['We bought some new furniture.', 'We bought new furnitures.', 'We bought a new furniture.'], 'We bought some new furniture.'),
    M('„Banii sunt în portofel.”', ['The money is in the wallet.', 'The money are in the wallet.', 'The moneys are in the wallet.'], 'The money is in the wallet.'),
    M('„Câte bagaje ai?”', ['How much luggage do you have?', 'How many luggages do you have?', 'How many luggage do you have?'], 'How much luggage do you have?'),
    M('„Părul ei e foarte lung.”', ['Her hair is very long.', 'Her hairs are very long.', 'Her hair are very long.'], 'Her hair is very long.'),
    M('„Am multe teme.”', ['I have a lot of homework.', 'I have many homeworks.', 'I have a lot of homeworks.'], 'I have a lot of homework.'),
  ],
},
{
  id: 'tr-make', title: 'make sau do', sub: 'make a mistake, do homework, make a decision…',
  sections: [
    { h: 'Regula aproximativă', html: `<p>Româna are un singur verb, <b>a face</b>. Engleza are două:</p>
<ul><li><b>do</b> — activități, muncă, sarcini (fără rezultat concret): do homework, do the shopping, do the washing-up, do a job, do exercise, do your best</li>
<li><b>make</b> — a crea, a produce ceva: make a cake, make a mistake, make a decision, make money, make a noise, make a phone call, make friends, make an effort</li></ul>` },
    { h: 'Expresii fixe de învățat', html: `<table><tr><th>make</th><th>do</th></tr>
<tr><td>make a mistake — a greși</td><td>do homework — a face temele</td></tr>
<tr><td>make a decision — a lua o decizie</td><td>do the dishes — a spăla vasele</td></tr>
<tr><td>make the bed — a face patul</td><td>do business — a face afaceri</td></tr>
<tr><td>make a plan — a face un plan</td><td>do someone a favour — a face cuiva o favoare</td></tr>
<tr><td>make an appointment — a face o programare</td><td>do research — a face cercetare</td></tr>
<tr><td>make progress — a face progrese</td><td>do damage — a face rău, a strica</td></tr></table>
<div class="note">„A face o poză” = <b>take</b> a photo (nu make, nu do). „A face o plimbare” = <b>go for / take</b> a walk. „A face duș” = <b>have / take</b> a shower.</div>` },
  ],
  exercises: [
    T('Completează cu make sau do: I always ___ mistakes with prepositions.', 'make'),
    T('Completează cu make sau do: Have you ___ your homework? (participiu)', 'done'),
    T('Completează cu make sau do: We need to ___ a decision today.', 'make'),
    T('Completează cu make sau do: Could you ___ me a favour?', 'do'),
    T('Completează: Can I ___ a photo of you? (a face o poză)', 'take'),
    M('„Am făcut progrese mari.”', ["I've made a lot of progress.", "I've done a lot of progress.", "I've made a lot of progresses."], "I've made a lot of progress."),
    M('„Cine spală vasele azi?”', ['Who is doing the dishes today?', 'Who is making the dishes today?', 'Who is washing up the dish today?'], 'Who is doing the dishes today?'),
    M('„Face mulți bani.”', ['She makes a lot of money.', 'She does a lot of money.', 'She wins a lot of money.'], 'She makes a lot of money.'),
    M('„Am făcut o programare la dentist.”', ["I've made an appointment with the dentist.", "I've done an appointment with the dentist.", "I've taken a programme at the dentist."], "I've made an appointment with the dentist."),
  ],
},
{
  id: 'tr-prep', title: 'Prepoziții traduse cuvânt cu cuvânt', sub: 'depend on, married to, listen to, wait for…',
  sections: [
    { h: 'Verbe cu altă prepoziție decât în română', html: `<table><tr><th>Română</th><th>✅ Engleză</th><th>❌ Greșit</th></tr>
<tr><td>depinde de</td><td>depend <b>on</b></td><td><s>depend of</s></td></tr>
<tr><td>căsătorit cu</td><td>married <b>to</b></td><td><s>married with</s></td></tr>
<tr><td>interesat de</td><td>interested <b>in</b></td><td><s>interested of</s></td></tr>
<tr><td>mă gândesc la</td><td>think <b>about / of</b></td><td><s>think at</s></td></tr>
<tr><td>a ajunge la / în</td><td>arrive <b>at</b> (loc) / <b>in</b> (oraș, țară)</td><td><s>arrive to</s></td></tr>
<tr><td>bun la</td><td>good <b>at</b></td><td><s>good in</s></td></tr>
<tr><td>a se teme de</td><td>be afraid <b>of</b></td><td><s>afraid from</s></td></tr>
<tr><td>a râde de</td><td>laugh <b>at</b></td><td><s>laugh of</s></td></tr></table>` },
    { h: 'Unde româna NU are prepoziție, engleza are (și invers)', html: `<ul class="ex"><li>listen <b>to</b> music — a asculta muzică</li><li>wait <b>for</b> someone — a aștepta pe cineva</li><li>look <b>for</b> my keys — a-mi căuta cheile</li><li>pay <b>for</b> the meal — a plăti masa</li><li>ask <b>for</b> help — a cere ajutor</li></ul>
<ul class="ex"><li>enter the room — a intra <b>în</b> cameră (fără into)</li><li>discuss the problem — a discuta <b>despre</b> problemă (fără about)</li><li>call / phone someone — a suna <b>la</b> cineva</li><li>explain something <b>to</b> me — a-mi explica ceva (nu <s>explain me</s>)</li></ul>` },
  ],
  exercises: [
    T('Completează: It depends ___ the weather.', 'on'),
    T('Completează: She\'s married ___ a doctor from Canada.', 'to'),
    T('Completează: Are you interested ___ history?', 'in'),
    T('Completează: I\'m waiting ___ the bus.', 'for'),
    T('Completează: We arrived ___ London at midnight.', 'in'),
    M('„Ascult muzică.”', ["I'm listening to music.", "I'm listening music.", "I'm hearing to music."], "I'm listening to music."),
    M('„Poți să-mi explici regula?”', ['Can you explain the rule to me?', 'Can you explain me the rule?', 'Can you explain to me the rule?'], 'Can you explain the rule to me?'),
    M('„Am discutat despre plan.”', ['We discussed the plan.', 'We discussed about the plan.', 'We discussed of the plan.'], 'We discussed the plan.'),
    M('„Mă gândesc la tine.”', ["I'm thinking about you.", "I'm thinking at you.", "I'm thinking to you."], "I'm thinking about you."),
    M('„E foarte bun la matematică.”', ["He's very good at maths.", "He's very good in maths.", "He's very good on maths."], "He's very good at maths.", 'maths (UK) = math (US).'),
  ],
},
{
  id: 'tr-art', title: 'Articole: the life, he is engineer', sub: 'generalizări fără the · a/an la meserii',
  sections: [
    { h: 'Generalizări: fără the', html: `<p>Româna pune articol hotărât când vorbim în general („<b>viața</b> e frumoasă”, „îmi place <b>muzica</b>”). Engleza <b>nu</b>:</p>
<ul class="ex"><li>Life is beautiful. — Viața e frumoasă.</li><li>I love music. — Iubesc muzica.</li><li>Cats are independent. — Pisicile sunt independente.</li><li>Money doesn't bring happiness. — Banii nu aduc fericirea.</li></ul>
<p><b>the</b> apare doar când e ceva anume: <i>The music at the party was too loud.</i></p>` },
    { h: 'Meserii: a / an obligatoriu', html: `<ul class="ex"><li>She's a teacher. — Este profesoară.</li><li>He's an engineer. — Este inginer.</li></ul><div class="tip">Greșit: <s>He is engineer</s>.</div>` },
    { h: 'Sporturi, mese, locuri', html: `<ul><li>play football / tennis (fără the) — dar play <b>the</b> piano / <b>the</b> guitar</li><li>have breakfast / lunch (fără the)</li><li>go to school / to work / to bed / home (fără the; home fără to)</li><li>by bus, by car, by train (fără the)</li></ul>` },
  ],
  exercises: [
    T('Tradu: „Viața e scurtă.”', ['Life is short.', "Life's short."]),
    T('Tradu: „Ea este medic.”', ["She's a doctor.", 'She is a doctor.']),
    T('Tradu: „El este arhitect.”', ["He's an architect.", 'He is an architect.']),
    M('„Îmi place natura.”', ['I love nature.', 'I love the nature.', 'I love a nature.'], 'I love nature.'),
    M('„Joacă fotbal în fiecare sâmbătă.”', ['He plays football every Saturday.', 'He plays the football every Saturday.', 'He plays a football every Saturday.'], 'He plays football every Saturday.'),
    M('„Cânt la pian.”', ['I play the piano.', 'I play piano the.', 'I play at piano.'], 'I play the piano.', 'În engleza americană se spune și „I play piano”.'),
    M('„Merg acasă.”', ["I'm going home.", "I'm going to home.", "I'm going to the home."], "I'm going home."),
    M('„Merg la serviciu cu autobuzul.”', ['I go to work by bus.', 'I go to the work with the bus.', 'I go at work by the bus.'], 'I go to work by bus.'),
    M('„Femeile trăiesc mai mult decât bărbații.”', ['Women live longer than men.', 'The women live longer than the men.', 'The women live longer than men.'], 'Women live longer than men.'),
  ],
},
{
  id: 'tr-q', title: 'Întrebări și negații: You like it?', sub: 'do/does · I don\'t know anything · ordinea cuvintelor',
  sections: [
    { h: 'Întrebarea are nevoie de auxiliar', html: `<p>În română întrebarea se face doar din intonație („Îți place?”). În engleză e nevoie de <b>do / does / did</b> sau de inversiune:</p>
<ul class="ex"><li>Do you like it? — Îți place?</li><li>Where does she work? — Unde lucrează ea?</li><li>What did you say? — Ce ai spus?</li><li>Where are you going? — Unde mergi?</li></ul>
<div class="tip">Greșit: <s>Where she works?</s>, <s>What you want?</s>, <s>Why you didn't come?</s> Corect: <b>Why didn't you come?</b></div>` },
    { h: 'O singură negație', html: `<p>Româna dublează negația („Nu știu <b>nimic</b>”, „N-am văzut pe <b>nimeni</b>”). Engleza standard folosește <b>una singură</b>:</p>
<ul class="ex"><li>I don't know anything. = I know nothing. — Nu știu nimic.</li><li>I didn't see anybody. = I saw nobody. — N-am văzut pe nimeni.</li><li>She never says anything. — Ea nu spune niciodată nimic.</li></ul>
<div class="note">Greșit: <s>I don't know nothing</s>, <s>I didn't see nobody</s>.</div>` },
    { h: 'Ordinea cuvintelor', html: `<ul class="ex"><li>I like English very much. — Îmi place foarte mult engleza. (nu <s>I like very much English</s>)</li><li>She always arrives late. — Ea întârzie mereu. (adverbul de frecvență înaintea verbului)</li><li>Could you tell me where the station is? — Îmi puteți spune unde e gara? (fără inversiune în întrebarea indirectă)</li></ul>` },
  ],
  exercises: [
    T('Corectează: Where she lives?', ['Where does she live?']),
    T('Corectează: What you want?', ['What do you want?']),
    T('Corectează: I don\'t know nothing.', ["I don't know anything.", 'I know nothing.', 'I do not know anything.']),
    T('Corectează: I like very much London.', ['I like London very much.']),
    M('„De ce n-ai venit?”', ["Why didn't you come?", "Why you didn't come?", "Why you not came?"], "Why didn't you come?"),
    M('„N-am întâlnit pe nimeni.”', ["I didn't meet anyone.", "I didn't meet no one.", "I not met nobody."], "I didn't meet anyone."),
    M('„Ea bea mereu cafea dimineața.”', ['She always drinks coffee in the morning.', 'She drinks always coffee in the morning.', 'Always she drinks coffee in the morning.'], 'She always drinks coffee in the morning.'),
    M('„Știi unde e banca?”', ['Do you know where the bank is?', 'Do you know where is the bank?', 'You know where is the bank?'], 'Do you know where the bank is?'),
    M('„Îți place?”', ['Do you like it?', 'You like?', 'Like you it?'], 'Do you like it?'),
  ],
},
{
  id: 'tr-tense', title: 'Timpuri: „If I will have time”', sub: 'if / when + prezent · Tomorrow I go? · I am here since…',
  sections: [
    { h: 'După if / when / as soon as: prezent, nu will', html: `<p>Româna spune „Dacă <b>voi avea</b> timp…” sau „Când <b>voi ajunge</b>…”. În engleză, după <b>if, when, as soon as, before, after, until</b> se folosește prezentul pentru viitor:</p>
<ul class="ex"><li>If I have time, I'll call you. — Dacă voi avea timp, te sun.</li><li>When I get home, I'll send you the file. — Când ajung acasă, îți trimit fișierul.</li><li>I'll wait until you come back. — Te aștept până te întorci.</li></ul>
<div class="tip">Greșit: <s>If I will have time</s>, <s>When I will arrive</s>.</div>` },
    { h: 'Viitorul nu e prezentul simplu', html: `<p>„Mâine merg la Londra” — în engleză un plan se spune cu <b>Present Continuous</b> sau <b>going to</b>, o decizie spontană cu <b>will</b>:</p>
<ul class="ex"><li>I'm going to London tomorrow. — Mâine merg la Londra (e plănuit).</li><li>I'll help you. — Te ajut eu (decid acum).</li></ul>
<p>Prezentul simplu pentru viitor = doar orare: <i>The train leaves at 7.</i></p>` },
    { h: 'Acum vs în general', html: `<ul class="ex"><li>I'm working now. — Lucrez acum. (Present Continuous)</li><li>I work in a bank. — Lucrez la o bancă. (în general)</li></ul><p>Româna are un singur prezent; engleza are două. Greșit: <s>Look! It rains.</s> Corect: <b>Look! It's raining.</b></p>` },
  ],
  exercises: [
    T('Completează (have): If I ___ time tomorrow, I\'ll visit you.', 'have'),
    T('Completează (arrive): I\'ll call you when I ___ at the airport.', 'arrive'),
    T('Completează (rain): Look! It ___. (acum)', ["'s raining", 'is raining']),
    M('„Dacă va ploua, rămânem acasă.”', ['If it rains, we\'ll stay at home.', 'If it will rain, we stay at home.', 'If it will rain, we will stay at home.'], "If it rains, we'll stay at home."),
    M('„Mâine plec la Manchester.” (e plănuit, am biletul)', ["I'm leaving for Manchester tomorrow.", 'I leave for Manchester tomorrow.', 'I will leaving for Manchester tomorrow.'], "I'm leaving for Manchester tomorrow."),
    M('„Sună telefonul! — Răspund eu.”', ["The phone's ringing! — I'll get it.", 'The phone rings! — I get it.', "The phone's ringing! — I get it now."], "The phone's ringing! — I'll get it."),
    M('„Ce faci?” (în acest moment)', ['What are you doing?', 'What do you do?', 'What you do?'], 'What are you doing?', 'What do you do? = Cu ce te ocupi?'),
    M('„Te sun imediat ce termin.”', ["I'll call you as soon as I finish.", 'I call you as soon as I will finish.', "I'll call you as soon as I will finish."], "I'll call you as soon as I finish."),
  ],
},
{
  id: 'tr-verbs', title: 'Verbe care se confundă', sub: 'say/tell, borrow/lend, learn/teach, remember/remind…',
  sections: [
    { h: 'Perechi cu un singur echivalent în română', html: `<table><tr><th>Engleză</th><th>Diferența</th></tr>
<tr><td><b>say</b> / <b>tell</b></td><td>say something (to someone) · tell <b>someone</b> something: <i>She said hello. She told me the truth.</i></td></tr>
<tr><td><b>borrow</b> / <b>lend</b></td><td>borrow = a lua cu împrumut · lend = a da cu împrumut: <i>Can I borrow your pen? Can you lend me your pen?</i></td></tr>
<tr><td><b>learn</b> / <b>teach</b></td><td>learn = a învăța (eu) · teach = a învăța pe altcineva: <i>She teaches me English.</i></td></tr>
<tr><td><b>remember</b> / <b>remind</b></td><td>remember = a-și aminti · remind = a-i aminti cuiva: <i>Remind me to buy milk.</i></td></tr>
<tr><td><b>rob</b> / <b>steal</b></td><td>rob a person / a bank · steal money / a phone</td></tr>
<tr><td><b>bring</b> / <b>take</b></td><td>bring = a aduce (spre mine) · take = a duce (de la mine)</td></tr>
<tr><td><b>win</b> / <b>earn</b></td><td>win a prize / a match · earn money (salariu)</td></tr>
<tr><td><b>look</b> / <b>see</b> / <b>watch</b></td><td>look at = a te uita · see = a vedea · watch TV / a film = a urmări</td></tr></table>` },
    { h: 'Atenție la turnurile românești', html: `<ul class="ex"><li>Can you tell me…? — nu <s>Can you say me…?</s></li><li>She taught me to swim. — nu <s>She learned me to swim.</s></li><li>How much do you earn? — Cât câștigi? (nu <s>How much do you win?</s>)</li></ul>` },
  ],
  exercises: [
    T('Completează cu say sau tell: Can you ___ me the time?', 'tell'),
    T('Completează cu say sau tell: What did she ___? (fără „me”)', 'say'),
    T('Completează cu borrow sau lend: Could you ___ me ten pounds?', 'lend'),
    T('Completează cu learn sau teach: My grandfather taught me to fish. → He ___ me how to fish. (trecut)', 'taught'),
    T('Completează cu remember sau remind: Please ___ me to call Ana.', 'remind'),
    M('„Mi-au furat telefonul.”', ['Someone stole my phone.', 'Someone robbed my phone.', 'Someone stealed my phone.'], 'Someone stole my phone.'),
    M('„Câștigă 3000 de dolari pe lună.”', ['He earns 3,000 dollars a month.', 'He wins 3,000 dollars a month.', 'He gains 3,000 dollars per month.'], 'He earns 3,000 dollars a month.'),
    M('„Adu-mi o cafea, te rog.”', ['Bring me a coffee, please.', 'Take me a coffee, please.', 'Carry me a coffee, please.'], 'Bring me a coffee, please.'),
    M('„Ne uităm la un film.”', ["We're watching a film.", "We're looking a film.", "We're seeing at a film."], "We're watching a film.", 'film (UK) = movie (US).'),
  ],
},
{
  id: 'tr-poss', title: 'Posesivul: the car of my brother', sub: '\'s · his/her · its/it\'s · a friend of mine',
  sections: [
    { h: 'Posesivul cu \'s', html: `<p>Pentru persoane (și animale) engleza preferă <b>'s</b>, nu <i>of</i>:</p>
<ul class="ex"><li>my brother's car — mașina fratelui meu</li><li>Anna's flat — apartamentul Annei</li><li>my parents' house — casa părinților mei (plural în -s: doar apostrof)</li></ul>
<div class="tip">Nu greșit gramatical, dar nenatural: <s>the car of my brother</s>.</div>` },
    { h: 'his sau her — după posesor', html: `<p>În română „mașina <b>lui</b> / <b>ei</b>” e la fel ca în engleză, dar „<b>sa</b>” / „<b>său</b>” se acordă cu obiectul. În engleză contează <b>cine are</b>:</p>
<ul class="ex"><li>Maria and her husband — Maria și soțul ei (her = al Mariei)</li><li>Tom and his sister — Tom și sora lui</li></ul>` },
    { h: 'its / it\'s · a friend of mine', html: `<ul><li>its = al lui / al ei (pentru lucruri, animale): <i>The company changed its name.</i></li><li>it's = it is / it has: <i>It's late.</i></li><li>a friend of mine — un prieten de-al meu (nu <s>a friend of me</s>)</li><li>Whose is this? — It's mine. — Al cui e? — E al meu.</li></ul>` },
  ],
  exercises: [
    T('Tradu cu \'s: „bicicleta surorii mele”', ["my sister's bike", "my sister's bicycle"]),
    T('Completează cu his sau her: Elena called ___ mother.', 'her'),
    T('Completează cu its sau it\'s: The dog is eating ___ dinner.', 'its'),
    T('Completează: He\'s a colleague of ___. (al meu)', 'mine'),
    M('„Casa părinților mei.”', ["My parents' house", "My parent's house", 'The house of my parents\'s'], "My parents' house"),
    M('„Paul și soția lui locuiesc în Leeds.”', ['Paul and his wife live in Leeds.', 'Paul and her wife live in Leeds.', 'Paul and its wife live in Leeds.'], 'Paul and his wife live in Leeds.'),
    M('„Al cui e telefonul ăsta?”', ['Whose phone is this?', 'Who phone is this?', "Who's phone is this?"], 'Whose phone is this?'),
    M('„E un prieten de-al nostru.”', ["He's a friend of ours.", "He's a friend of us.", "He's a friend of our."], "He's a friend of ours."),
  ],
},
{
  id: 'tr-lit', title: 'Expresii traduse literal', sub: 'turn off the light, take a photo, What\'s it called?',
  sections: [
    { h: 'Acasă și în viața de zi cu zi', html: `<table><tr><th>Română</th><th>✅ Engleză</th><th>❌ Literal</th></tr>
<tr><td>a închide / deschide lumina</td><td>turn off / turn on the light</td><td><s>close / open the light</s></td></tr>
<tr><td>a deschide televizorul</td><td>turn on the TV</td><td><s>open the TV</s></td></tr>
<tr><td>a face o poză</td><td>take a photo</td><td><s>make a photo</s></td></tr>
<tr><td>Cum se numește?</td><td>What's it called?</td><td><s>How is it called?</s></td></tr>
<tr><td>Cum arată?</td><td>What does it look like?</td><td><s>How does it look like?</s></td></tr>
<tr><td>Poftă bună!</td><td>Enjoy your meal!</td><td><s>Good appetite!</s></td></tr>
<tr><td>Ce mai faci?</td><td>How are you?</td><td><s>What do you do?</s> (= cu ce te ocupi)</td></tr>
<tr><td>Mi-e dor de tine.</td><td>I miss you.</td><td><s>I have longing of you.</s></td></tr></table>` },
    { h: 'La școală și la serviciu', html: `<ul><li>a da un examen — take an exam (pass = a lua / a promova)</li><li>a lua o notă bună — get a good mark</li><li>a avea o întrebare — I have a question.</li><li>a-și lua liber — take a day off</li><li>a lua o pauză — take a break</li><li>în weekend — at the weekend (UK) / on the weekend (US)</li></ul>
<div class="note">„Am dat examenul” ≠ <i>I passed the exam</i> (= l-am promovat). „Am dat examenul, dar l-am picat” = <i>I took the exam, but I failed.</i></div>` },
  ],
  exercises: [
    T('Tradu: „Închide lumina, te rog.”', ['Turn off the light, please.', 'Switch off the light, please.', 'Please turn off the light.', 'Turn the light off, please.']),
    T('Tradu: „Cum se numește asta în engleză?”', ["What's this called in English?", 'What is this called in English?']),
    T('Tradu: „Mi-e dor de familia mea.”', ['I miss my family.']),
    M('„Putem face o poză aici?”', ['Can we take a photo here?', 'Can we make a photo here?', 'Can we do a photo here?'], 'Can we take a photo here?'),
    M('„Cum arată noul tău șef?”', ['What does your new boss look like?', 'How does your new boss look like?', 'How looks your new boss?'], 'What does your new boss look like?'),
    M('„Mâine dau examenul de conducere.”', ["I'm taking my driving test tomorrow.", "I'm giving my driving test tomorrow.", "I'm passing my driving test tomorrow."], "I'm taking my driving test tomorrow."),
    M('Ce spui când începe masa?', ['Enjoy your meal!', 'Good appetite!', 'Nice eating!'], 'Enjoy your meal!'),
    M('„Deschide televizorul.”', ['Turn on the TV.', 'Open the TV.', 'Start the TV on.'], 'Turn on the TV.'),
  ],
},
{
  id: 'tr-adj', title: 'Adjective și adverbe: I feel good, he drives careful?', sub: '-ly · -ed/-ing · very/too · the same like?',
  sections: [
    { h: 'Adverbul are de obicei -ly', html: `<p>În română „frumos” e și adjectiv, și adverb („o casă frumoasă”, „cântă frumos”). Engleza le deosebește:</p>
<ul><li>She's a careful driver. → She drives carefully.</li><li>He's a quick learner. → He learns quickly.</li><li>good → <b>well</b>: She speaks English well. (nu <s>good</s>)</li></ul>
<p>După verbele de percepție/stare (be, feel, look, sound, taste, seem) stă <b>adjectivul</b>: <i>I feel good. It sounds great. You look tired.</i></p>` },
    { h: '-ed sau -ing', html: `<ul class="ex"><li>I'm bored. — Mă plictisesc. / The film is boring. — Filmul e plictisitor.</li><li>I'm interested. — Sunt interesat. / It's interesting. — E interesant.</li></ul><div class="tip">Greșit: <s>I'm boring</s> (= sunt un om plictisitor!).</div>` },
    { h: 'Comparații', html: `<ul class="ex"><li>the same <b>as</b> — la fel ca (nu <s>the same like</s>)</li><li>different <b>from</b> — diferit de</li><li>bigger <b>than</b> — mai mare decât (nu <s>more big</s>, nu <s>bigger like</s>)</li><li>as tall <b>as</b> — la fel de înalt ca</li></ul>` },
  ],
  exercises: [
    T('Completează (careful): Please drive ___.', 'carefully'),
    T('Completează cu good sau well: She plays the guitar very ___.', 'well'),
    T('Completează (bore): This lecture is so ___!', 'boring'),
    M('„Mă plictisesc.”', ["I'm bored.", "I'm boring.", 'I bore.'], "I'm bored."),
    M('„Telefonul meu e la fel ca al tău.”', ['My phone is the same as yours.', 'My phone is the same like yours.', 'My phone is same like yours.'], 'My phone is the same as yours.'),
    M('„Supa miroase bine.”', ['The soup smells good.', 'The soup smells well.', 'The soup smells goodly.'], 'The soup smells good.'),
    M('„Londra e mai mare decât Bristol.”', ['London is bigger than Bristol.', 'London is more big than Bristol.', 'London is bigger like Bristol.'], 'London is bigger than Bristol.'),
    M('„Vorbește foarte repede.”', ['He speaks very fast.', 'He speaks very fastly.', 'He speaks very quick.'], 'He speaks very fast.', 'fast, hard, late, early au aceeași formă și ca adverb.'),
  ],
},
];
