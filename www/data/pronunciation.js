// Pronunție: sunetele grele pentru vorbitorii de română.
// PRON: { id, title, sub, sections, pairs: [[cuvânt1, cuvânt2, sens1, sens2]], exercises: [mc] }
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const say = (w) => `<span class="say" data-say="${w.toLowerCase()}">🔊 ${w}</span>`;

export const PRON = [
{
  id: 'pr-th', title: 'th: /θ/ și /ð/', sub: 'think ≠ sink, three ≠ tree, they ≠ day',
  sections: [
    { h: 'Cum se pronunță', html: `<p>Sunetul <b>th</b> nu există în română. Pune <b>vârful limbii între dinți</b> (sau atinge ușor dinții de sus) și suflă aerul.</p>
<ul><li>/θ/ — fără voce (ca un „s” cu limba între dinți): think, thank you, three, bath, month</li><li>/ð/ — cu voce (ca un „z” cu limba între dinți): this, that, the, mother, they, with</li></ul>
<div class="tip">Greșeli tipice: <i>think</i> pronunțat „sink” sau „fink”, <i>the</i> pronunțat „de” sau „ze”. Exersează încet în fața oglinzii: trebuie să-ți vezi limba.</div>` },
    { h: 'Exersează', html: `<ul class="ex"><li>Thank you for the birthday present. — Mulțumesc pentru cadoul de ziua mea.</li><li>I think there are three of them. — Cred că sunt trei.</li><li>My mother and father are both thirty-three. — Mama și tata au amândoi 33 de ani.</li></ul>` },
  ],
  pairs: [['think', 'sink', 'a gândi', 'chiuvetă'], ['thin', 'tin', 'subțire', 'cutie de tablă'], ['three', 'tree', 'trei', 'copac'], ['mouth', 'mouse', 'gură', 'șoarece'], ['they', 'day', 'ei', 'zi'], ['then', 'den', 'apoi', 'vizuină'], ['thank', 'tank', 'a mulțumi', 'rezervor'], ['breathe', 'breeze', 'a respira', 'adiere'], ['thick', 'sick', 'gros', 'bolnav'], ['thought', 'taught', 'gând', 'a predat (trecut)'], ['path', 'pass', 'potecă', 'a trece'], ['thumb', 'some', 'deget mare', 'niște'], ['thigh', 'tie', 'coapsă', 'cravată'], ['thread', 'tread', 'ață', 'a călca'], ['faith', 'face', 'credință', 'față'], ['both', 'boat', 'amândoi', 'barcă'], ['tenth', 'tent', 'al zecelea', 'cort'], ['worth', 'worse', 'care merită', 'mai rău'], ['those', 'doze', 'aceia', 'a moțăi'], ['three', 'free', 'trei', 'liber'], ['growth', 'gross', 'creștere', 'brut'], ['theme', 'team', 'temă', 'echipă']],
  exercises: [
    M('Care cuvânt conține /ð/ (th cu voce)?', ['mother', 'month', 'think'], 'mother'),
    M('Care cuvânt conține /θ/ (th fără voce)?', ['bath', 'this', 'with them'], 'bath'),
    M('Unde stă limba pentru „th”?', ['între dinți', 'în spatele gâtului', 'pe cerul gurii, ca la „r”'], 'între dinți'),
    M('Ce înțelege un englez dacă spui „sink” în loc de „think”?', ['chiuvetă', 'a gândi', 'nimic, e același cuvânt'], 'chiuvetă'),
  ],
},
{
  id: 'pr-wv', title: 'w și v', sub: 'west ≠ vest, wine ≠ vine, wet ≠ vet',
  sections: [
    { h: 'Diferența', html: `<ul><li><b>w</b> — buzele rotunjite, ca pentru „u” scurt; <b>dinții nu ating buza</b>: we, water, window, week, what</li><li><b>v</b> — dinții de sus ating buza de jos (ca în română): very, video, seven, live</li></ul>
<div class="tip">Românii spun adesea „vot” în loc de <i>what</i> sau „vindou” în loc de <i>window</i>. Gândește-te la „w” ca la un „u” foarte scurt: <b>u-indou</b>, <b>u-ot</b>.</div>` },
    { h: 'Exersează', html: `<ul class="ex"><li>We were very worried. — Eram foarte îngrijorați.</li><li>What would you like to drink: wine or water? — Ce ai vrea să bei: vin sau apă?</li><li>Victor visited Washington on Wednesday. — Victor a vizitat Washingtonul miercuri.</li></ul>` },
  ],
  pairs: [['west', 'vest', 'vest (punct cardinal)', 'maiou'], ['wine', 'vine', 'vin', 'viță'], ['wet', 'vet', 'ud', 'veterinar'], ['worse', 'verse', 'mai rău', 'vers'], ['wail', 'veil', 'a se tângui', 'văl'], ['wheel', 'veal', 'roată', 'carne de vițel'], ['wary', 'very', 'precaut', 'foarte'], ['while', 'vile', 'în timp ce', 'josnic'], ['wiper', 'viper', 'ștergător de parbriz', 'viperă'], ['went', 'vent', 'a mers (trecut)', 'gură de aerisire'], ['whale', 'veil', 'balenă', 'văl'], ['wane', 'vein', 'a descrește', 'venă'], ['wow', 'vow', 'uau', 'jurământ'], ['wary', 'vary', 'precaut', 'a varia']],
  exercises: [
    M('La sunetul „w”, dinții ating buza de jos?', ['nu, buzele se rotunjesc', 'da, ca la „v”', 'doar la începutul cuvântului'], 'nu, buzele se rotunjesc'),
    M('Care cuvânt începe cu sunetul /w/?', ['one', 'van', 'oven'], 'one', 'one se pronunță /wʌn/ — „uan”.'),
    M('„I need a vet” înseamnă:', ['am nevoie de un veterinar', 'sunt ud', 'am nevoie de vest'], 'am nevoie de un veterinar'),
    M('Care cuvânt are /w/ deși nu se scrie cu w?', ['queen', 'very', 'knee'], 'queen', 'qu = /kw/: queen, quick, question.'),
  ],
},
{
  id: 'pr-ii', title: 'Vocale lungi și scurte: ship / sheep', sub: 'i scurt /ɪ/ vs i lung /iː/, u scurt vs u lung',
  sections: [
    { h: 'i scurt și i lung', html: `<ul><li>/ɪ/ scurt, relaxat, aproape de „î”/„e”: ship, sit, live, bit, fill, hit</li><li>/iː/ lung și întins, ca un „ii” zâmbit: sheep, seat, leave, beat, feel, heat</li></ul>
<div class="tip">Româna are un singur „i”. Dacă spui <i>sheet</i> sau <i>beach</i> cu „i” scurt, poate ieși un cuvânt nepoliticos! Lungește clar vocala: <b>shee-eet</b>, <b>bee-each</b>.</div>` },
    { h: 'u scurt și u lung', html: `<ul><li>/ʊ/ scurt: full, pull, look, good, book</li><li>/uː/ lung: fool, pool, food, moon, blue</li></ul>` },
  ],
  pairs: [['ship', 'sheep', 'navă', 'oaie'], ['live', 'leave', 'a locui', 'a pleca'], ['sit', 'seat', 'a sta jos', 'loc, scaun'], ['fill', 'feel', 'a umple', 'a simți'], ['hit', 'heat', 'a lovi', 'căldură'], ['bin', 'bean', 'coș de gunoi', 'boabă de fasole'], ['full', 'fool', 'plin', 'prost'], ['pull', 'pool', 'a trage', 'piscină'], ['chip', 'cheap', 'cartof prăjit; cip', 'ieftin'], ['slip', 'sleep', 'a aluneca', 'a dormi'], ['lip', 'leap', 'buză', 'salt'], ['list', 'least', 'listă', 'cel mai puțin'], ['fit', 'feet', 'în formă', 'picioare'], ['rich', 'reach', 'bogat', 'a ajunge'], ['pick', 'peak', 'a alege', 'vârf'], ['it', 'eat', 'el, ea (lucru)', 'a mânca'], ['mill', 'meal', 'moară', 'masă (de mâncare)'], ['grin', 'green', 'a rânji', 'verde'], ['bit', 'beat', 'bucățică', 'a bate'], ['dip', 'deep', 'a înmuia', 'adânc'], ['still', 'steal', 'încă', 'a fura'], ['sin', 'seen', 'păcat', 'văzut'], ['knit', 'neat', 'a tricota', 'ordonat'], ['pitch', 'peach', 'teren de joc', 'piersică'], ['risen', 'reason', 'ridicat', 'motiv'], ['look', 'Luke', 'a privi', 'Luke (nume)'], ['hill', 'heel', 'deal', 'călcâi']],
  exercises: [
    M('Care cuvânt are /iː/ (i lung)?', ['green', 'big', 'six'], 'green'),
    M('Care cuvânt are /ɪ/ (i scurt)?', ['fish', 'tea', 'meet'], 'fish'),
    M('„I want to leave” înseamnă:', ['vreau să plec', 'vreau să locuiesc', 'vreau să trăiesc'], 'vreau să plec'),
    M('Care cuvânt are u lung /uː/?', ['food', 'good', 'book'], 'food', 'good și book au u scurt, deși se scriu tot cu oo.'),
  ],
},
{
  id: 'pr-ae', title: 'æ, e și ʌ: bad / bed / bud', sub: 'cat ≠ cut, man ≠ men, cap ≠ cup',
  sections: [
    { h: 'Trei vocale diferite', html: `<ul><li>/æ/ — gura larg deschisă, între „a” și „e”: cat, bad, man, hat, black, apple</li><li>/e/ — ca „e” românesc: bed, men, red, pen, said</li><li>/ʌ/ — scurt, ca un „ă”/„a” deschis: cup, but, love, mother, money, sun</li></ul>
<div class="tip">Românii pronunță adesea și <i>cat</i>, și <i>cut</i> ca „cat”. Pentru /æ/ deschide gura mult, ca și cum ai spune „e” cu falca lăsată în jos.</div>` },
    { h: 'Scrierea înșală', html: `<p>/ʌ/ se scrie des cu <b>o</b>: <i>son, love, money, come, mother, Monday</i>. Iar <i>said</i>, <i>any</i>, <i>many</i> au /e/.</p>` },
  ],
  pairs: [['bad', 'bed', 'rău', 'pat'], ['man', 'men', 'bărbat', 'bărbați'], ['cat', 'cut', 'pisică', 'a tăia'], ['hat', 'hut', 'pălărie', 'colibă'], ['cap', 'cup', 'șapcă', 'ceașcă'], ['sad', 'said', 'trist', 'a spus'], ['ran', 'run', 'a alergat', 'a alerga'], ['pan', 'pen', 'tigaie', 'pix'], ['bag', 'beg', 'geantă', 'a cerși'], ['land', 'lend', 'pământ', 'a da cu împrumut'], ['sand', 'send', 'nisip', 'a trimite'], ['had', 'head', 'a avut', 'cap'], ['bat', 'but', 'liliac (animal)', 'dar'], ['match', 'much', 'meci', 'mult'], ['track', 'truck', 'pistă', 'camion'], ['drank', 'drunk', 'a băut (trecut)', 'beat (stare)'], ['fan', 'fun', 'ventilator', 'distracție'], ['paddle', 'puddle', 'vâslă', 'băltoacă'], ['sang', 'sung', 'a cântat (trecut)', 'cântat (participiu)'], ['sat', 'set', 'a stat jos (trecut)', 'set'], ['gas', 'guess', 'gaz', 'a ghici'], ['hang', 'hung', 'a atârna', 'atârnat']],
  exercises: [
    M('Care cuvânt are /ʌ/ (ca în „cup”)?', ['money', 'many', 'man'], 'money'),
    M('Care cuvânt are /æ/ (ca în „cat”)?', ['black', 'bed', 'but'], 'black'),
    M('„said” se pronunță ca:', ['/sed/ — rimă cu bed', '/seɪd/ — rimă cu paid', '/sæd/ — ca sad'], '/sed/ — rimă cu bed'),
    M('Care cuvânt NU are /ʌ/?', ['home', 'come', 'love'], 'home', 'home are diftongul /əʊ/ (UK) / /oʊ/ (US).'),
  ],
},
{
  id: 'pr-schwa', title: 'Schwa /ə/ și formele slabe', sub: 'cel mai des sunet din engleză · to, for, can, of',
  sections: [
    { h: 'Ce e schwa', html: `<p><b>/ə/</b> este un „ă” scurt și relaxat. E cel mai frecvent sunet din engleză: apare în aproape toate silabele <b>neaccentuate</b>, indiferent cum se scriu.</p>
<ul><li>a<b>bout</b> /əˈbaʊt/ · <b>ba</b>nan<b>a</b> /bəˈnɑːnə/ · <b>doc</b>tor /ˈdɒktə/ · <b>fa</b>mous /ˈfeɪməs/ · to<b>day</b> /təˈdeɪ/</li></ul>
<div class="tip">Românii citesc fiecare vocală clar („ba-na-na”, „doc-tor”). Accentuează o singură silabă și „înghite” restul în /ə/: <b>bə-NAA-nə</b>.</div>` },
    { h: 'Formele slabe', html: `<p>Cuvintele mici (prepoziții, auxiliare, articole) se pronunță cu /ə/ în propoziție:</p>
<table><tr><th>Cuvânt</th><th>Formă slabă</th><th>Exemplu</th></tr>
<tr><td>to</td><td>/tə/</td><td>I want to go. — „ai uonț tə gou”</td></tr>
<tr><td>for</td><td>/fə/</td><td>It's for you.</td></tr>
<tr><td>can</td><td>/kən/</td><td>I can swim.</td></tr>
<tr><td>of</td><td>/əv/</td><td>a cup of tea — „ə cap əv tii”</td></tr>
<tr><td>and</td><td>/ən/</td><td>fish and chips — „fiș ən cips”</td></tr>
<tr><td>was</td><td>/wəz/</td><td>He was late.</td></tr></table>
<p>Forma tare apare doar la final sau când e accentuată: <i>Yes, I <b>can</b>. Who's it <b>for</b>?</i></p>` },
  ],
  pairs: [],
  exercises: [
    M('Ce sunet are prima silabă din „about”?', ['/ə/ (schwa)', '/æ/', '/a:/ lung'], '/ə/ (schwa)'),
    M('În „a cup of tea”, cum se pronunță „of”?', ['/əv/ — slab', '/ɒf/ — tare', '/of/ ca în română'], '/əv/ — slab'),
    M('Unde e accentul și unde e schwa în „banana”?', ['bə-NAA-nə', 'BA-NA-NA', 'BA-na-na'], 'bə-NAA-nə'),
    M('În care propoziție „can” are forma TARE /kæn/?', ['Yes, I can.', 'I can swim.', 'She can help you.'], 'Yes, I can.'),
    M('Ce silabă din „doctor” conține schwa?', ['a doua (-tor)', 'prima (doc-)', 'niciuna'], 'a doua (-tor)'),
    M('Câte silabe au schwa în „photographer” (fə-TOG-rə-fə)?', ['trei', 'una', 'niciuna'], 'trei'),
  ],
},
{
  id: 'pr-stress', title: 'Accentul cuvântului', sub: 'PHOtograph · phoTOgraphy · REcord / reCORD',
  sections: [
    { h: 'De ce contează', html: `<p>În engleză, accentul greșit face cuvântul greu de recunoscut — mai greu decât un sunet greșit. Silaba accentuată e mai lungă, mai tare și mai înaltă; restul se reduc (adesea la /ə/).</p>
<ul><li>${say('PHOtograph')} · ${say('phoTOgraphy')} · ${say('photoGRAPHic')}</li><li>${say('eCONomy')} · ${say('ecoNOMic')}</li></ul>` },
    { h: 'Reguli utile', html: `<ul><li>Substantive și adjective de 2 silabe: de obicei pe prima — <b>TA</b>ble, <b>HAP</b>py, <b>WIN</b>dow</li><li>Verbe de 2 silabe: de obicei pe a doua — be<b>GIN</b>, de<b>CIDE</b>, re<b>LAX</b></li><li>Aceeași scriere, două accente: a <b>RE</b>cord (n) / to re<b>CORD</b> (v); a <b>PRE</b>sent / to pre<b>SENT</b>; an <b>OB</b>ject / to ob<b>JECT</b></li><li>Terminații care atrag accentul înaintea lor: -tion, -sion, -ic, -ity: infor<b>MA</b>tion, eco<b>NOM</b>ic, uni<b>VER</b>sity</li></ul>
<div class="tip">Cuvinte pe care românii le accentuează greșit: ho<b>TEL</b> (corect pe a doua!), <b>COM</b>fortable, <b>VEG</b>etable, <b>IN</b>teresting, <b>CHOC</b>olate, de<b>VEL</b>op, e<b>VENT</b>.</div>` },
  ],
  pairs: [],
  exercises: [
    M('Unde cade accentul în „hotel”?', ['hoTEL', 'HOtel', 'egal pe ambele'], 'hoTEL'),
    M('Unde cade accentul în „comfortable”?', ['COMfortable', 'comFORtable', 'comforTAble'], 'COMfortable'),
    M('„to record” (verb) se accentuează:', ['reCORD', 'REcord', 'RE-CORD egal'], 'reCORD'),
    M('Unde cade accentul în „photography”?', ['phoTOgraphy', 'PHOtography', 'photoGRAphy'], 'phoTOgraphy'),
    M('Unde cade accentul în „information”?', ['inforMAtion', 'INformation', 'informaTION'], 'inforMAtion', '-tion: accentul pe silaba dinaintea terminației.'),
    M('Unde cade accentul în „vegetable”?', ['VEGetable', 'vegeTAble', 'veGEtable'], 'VEGetable', 'Se pronunță adesea în 3 silabe: VEJ-tə-bl.'),
    M('Unde cade accentul în „develop”?', ['deVELop', 'DEvelop', 'deveLOP'], 'deVELop'),
    M('Unde cade accentul în „university”?', ['uniVERsity', 'UNIversity', 'universiTY'], 'uniVERsity'),
  ],
},
{
  id: 'pr-ed', title: 'Terminația -ed: /t/, /d/, /ɪd/', sub: 'worked · played · wanted',
  sections: [
    { h: 'Trei pronunții', html: `<table><tr><th>Sunet</th><th>Când</th><th>Exemple</th></tr>
<tr><td>/ɪd/ — silabă în plus</td><td>după t sau d</td><td>${say('wanted')}, ${say('needed')}, ${say('decided')}, ${say('started')}</td></tr>
<tr><td>/t/</td><td>după sunete fără voce: p, k, s, ʃ, tʃ, f, θ</td><td>${say('worked')}, ${say('stopped')}, ${say('watched')}, ${say('laughed')}, ${say('missed')}</td></tr>
<tr><td>/d/</td><td>după vocale și restul consoanelor</td><td>${say('played')}, ${say('lived')}, ${say('called')}, ${say('opened')}</td></tr></table>
<div class="tip">Greșeala românească: „uor-ked”, „plei-ed”. Doar după t/d se adaugă o silabă! <i>worked</i> = o silabă: „uorkt”.</div>` },
  ],
  pairs: [],
  exercises: [
    M('Cum se pronunță -ed în „worked”?', ['/t/', '/d/', '/ɪd/'], '/t/'),
    M('Cum se pronunță -ed în „played”?', ['/d/', '/t/', '/ɪd/'], '/d/'),
    M('Cum se pronunță -ed în „wanted”?', ['/ɪd/', '/t/', '/d/'], '/ɪd/'),
    M('Câte silabe are „stopped”?', ['una', 'două', 'trei'], 'una'),
    M('Câte silabe are „decided”?', ['trei', 'două', 'una'], 'trei'),
    M('Care verb are -ed pronunțat /ɪd/?', ['needed', 'cleaned', 'washed'], 'needed'),
    M('Cum se pronunță -ed în „watched”?', ['/t/', '/d/', '/ɪd/'], '/t/'),
    M('Cum se pronunță -ed în „called”?', ['/d/', '/t/', '/ɪd/'], '/d/'),
  ],
},
{
  id: 'pr-s', title: 'Terminația -s: /s/, /z/, /ɪz/', sub: 'cats · dogs · buses · watches',
  sections: [
    { h: 'Trei pronunții', html: `<p>Pentru plural (books), persoana a III-a (works) și posesiv (Tom's):</p>
<table><tr><th>Sunet</th><th>Când</th><th>Exemple</th></tr>
<tr><td>/ɪz/ — silabă în plus</td><td>după s, z, ʃ, tʃ, dʒ (sh, ch, ge, x)</td><td>${say('buses')}, ${say('watches')}, ${say('boxes')}, ${say('pages')}, ${say("George's")}</td></tr>
<tr><td>/s/</td><td>după p, t, k, f, θ</td><td>${say('cats')}, ${say('books')}, ${say('stops')}, ${say('laughs')}</td></tr>
<tr><td>/z/</td><td>după vocale și restul consoanelor</td><td>${say('dogs')}, ${say('plays')}, ${say('lives')}, ${say('cars')}</td></tr></table>
<div class="tip">Românii spun mai tot timpul /s/. Ascultă bine: <i>dogs</i> se termină cu un „z” scurt.</div>
<p>La fel, consoana finală schimbă cuvântul: <i>back</i> ≠ <i>bag</i>, <i>leaf</i> ≠ <i>leave</i>. Înaintea consoanei sonore (b, d, g, v, z) vocala e mai lungă.</p>` },
  ],
  pairs: [['price', 'prize', 'preț', 'premiu'], ['place', 'plays', 'loc', 'joacă'], ['bus', 'buzz', 'autobuz', 'bâzâit'], ['ice', 'eyes', 'gheață', 'ochi'], ['advice', 'advise', 'sfat', 'a sfătui'], ['rice', 'rise', 'orez', 'a crește'], ['loose', 'lose', 'larg', 'a pierde'], ['peace', 'peas', 'pace', 'mazăre'], ['race', 'raise', 'cursă', 'a ridica'], ['back', 'bag', 'spate', 'geantă'], ['leaf', 'leave', 'frunză', 'a pleca'], ['safe', 'save', 'sigur', 'a salva'], ['half', 'halve', 'jumătate', 'a înjumătăți'], ['write', 'ride', 'a scrie', 'a călări'], ['feet', 'feed', 'picioare', 'a hrăni'], ['cap', 'cab', 'șapcă', 'taxi'], ['pick', 'pig', 'a alege', 'porc'], ['rope', 'robe', 'frânghie', 'robă'], ['seat', 'seed', 'loc, scaun', 'sămânță'], ['dock', 'dog', 'doc', 'câine'], ['once', 'ones', 'o dată', 'unele']],
  exercises: [
    M('Cum se pronunță -s în „dogs”?', ['/z/', '/s/', '/ɪz/'], '/z/'),
    M('Cum se pronunță -s în „books”?', ['/s/', '/z/', '/ɪz/'], '/s/'),
    M('Cum se pronunță -es în „watches”?', ['/ɪz/', '/s/', '/z/'], '/ɪz/'),
    M('Câte silabe are „boxes”?', ['două', 'una', 'trei'], 'două'),
    M('Care cuvânt se termină cu /ɪz/?', ['oranges', 'apples', 'bananas'], 'oranges'),
    M('Cum se pronunță -s în „plays”?', ['/z/', '/s/', '/ɪz/'], '/z/'),
  ],
},
{
  id: 'pr-silent', title: 'Litere mute', sub: 'knife, write, island, Wednesday, hour',
  sections: [
    { h: 'Litere care nu se pronunță', html: `<table><tr><th>Literă mută</th><th>Exemple</th></tr>
<tr><td>k înainte de n</td><td>${say('knife')}, ${say('know')}, ${say('knee')}, ${say('knock')}</td></tr>
<tr><td>w înainte de r (și în who)</td><td>${say('write')}, ${say('wrong')}, ${say('answer')}, ${say('who')}</td></tr>
<tr><td>b după m</td><td>${say('climb')}, ${say('comb')}, ${say('thumb')}, ${say('doubt')}</td></tr>
<tr><td>h la început</td><td>${say('hour')}, ${say('honest')}, ${say('honour')} — de aceea: <b>an</b> hour</td></tr>
<tr><td>l</td><td>${say('half')}, ${say('walk')}, ${say('talk')}, ${say('could')}, ${say('salmon')}</td></tr>
<tr><td>s, t, d, gh</td><td>${say('island')}, ${say('listen')}, ${say('castle')}, ${say('Wednesday')}, ${say('night')}, ${say('daughter')}</td></tr></table>
<div class="tip">Wednesday = „UENZ-dei” (două silabe). Island = „AI-lənd”. Listen = „LI-sən”.</div>` },
  ],
  pairs: [],
  exercises: [
    M('Ce literă e mută în „knife”?', ['k', 'n', 'f'], 'k'),
    M('Ce literă e mută în „island”?', ['s', 'l', 'd'], 's'),
    M('Câte silabe are „Wednesday”?', ['două', 'trei', 'patru'], 'două'),
    M('De ce spunem „an hour”?', ['pentru că h nu se pronunță', 'pentru că hour e plural', 'e o excepție fără motiv'], 'pentru că h nu se pronunță'),
    M('Ce literă e mută în „listen”?', ['t', 's', 'n'], 't'),
    M('Ce literă e mută în „climb”?', ['b', 'm', 'c'], 'b'),
    M('Ce literă e mută în „walk”?', ['l', 'w', 'k'], 'l'),
    M('În care cuvânt w NU e mut?', ['window', 'write', 'answer'], 'window'),
  ],
},
{
  id: 'pr-h', title: 'h și ng', sub: 'heat ≠ eat, hair ≠ air, sing ≠ sin',
  sections: [
    { h: 'h englezesc', html: `<p><b>h</b> englezesc e doar o <b>expirație ușoară</b> (ca atunci când aburești o oglindă), mult mai slab decât „h” românesc din „hrean”. Dar trebuie să se audă: fără h, <i>heat</i> devine <i>eat</i>.</p>
<ul class="ex"><li>How are you? · Happy holidays! · He has a house in Hull.</li></ul>` },
    { h: 'ng /ŋ/', html: `<p>La sfârșitul cuvintelor, <b>ng</b> e un singur sunet nazal, <b>fără „g”</b> la final: <i>sing</i> = „siŋ”, nu „sing-g”. Româna are sunetul în „lungă” sau „bancă”, dar nu la final.</p>
<ul><li>${say('singing')} · ${say('thing')} · ${say('morning')} · ${say('long')}</li><li>Atenție: în <i>finger</i>, <i>longer</i>, <i>English</i> se aude și „g”.</li></ul>` },
  ],
  pairs: [['heat', 'eat', 'căldură', 'a mânca'], ['hair', 'air', 'păr', 'aer'], ['hold', 'old', 'a ține', 'vechi'], ['hill', 'ill', 'deal', 'bolnav'], ['sing', 'sin', 'a cânta', 'păcat'], ['thing', 'thin', 'lucru', 'subțire'], ['ran', 'rang', 'a alergat', 'a sunat'], ['hall', 'all', 'hol', 'tot'], ['heart', 'art', 'inimă', 'artă'], ['hedge', 'edge', 'gard viu', 'margine'], ['harm', 'arm', 'vătămare', 'braț'], ['high', 'eye', 'înalt', 'ochi'], ['hate', 'eight', 'a urî', 'opt'], ['hear', 'ear', 'a auzi', 'ureche'], ['win', 'wing', 'a câștiga', 'aripă'], ['ban', 'bang', 'interdicție', 'bubuitură'], ['sun', 'sung', 'soare', 'cântat (participiu)'], ['fan', 'fang', 'ventilator', 'colț (dinte)'], ['rum', 'rung', 'rom', 'treaptă de scară']],
  exercises: [
    M('Cum e „h” englezesc față de cel românesc?', ['mult mai slab, doar o expirație', 'mai puternic, din gât', 'nu se pronunță niciodată'], 'mult mai slab, doar o expirație'),
    M('Se aude „g” la finalul lui „sing”?', ['nu', 'da, clar', 'doar în engleza americană'], 'nu'),
    M('În care cuvânt se aude și „g” după /ŋ/?', ['finger', 'singer', 'thing'], 'finger'),
    M('„It\'s very hot in here” — fără h ar suna ca:', ['„it\'s very ’ot” — greu de înțeles', 'perfect normal', 'un alt cuvânt politicos'], '„it\'s very ’ot” — greu de înțeles'),
  ],
},
{
  id: 'pr-ukus', title: 'Pronunția UK vs US', sub: 'r, t din water, can\'t, tomato, schedule',
  sections: [
    { h: 'Sunetul r', html: `<p>În engleza americană <b>r</b> se pronunță peste tot (<b>rhotic</b>): <i>car, water, hard</i>. În engleza britanică standard, r după vocală <b>nu</b> se pronunță: <i>car</i> = „kaa”, <i>hard</i> = „haad”. Oricare variantă, r englezesc <b>nu vibrează</b> ca în română: limba nu atinge cerul gurii.</p>` },
    { h: 't între vocale', html: `<p>În SUA, t între vocale devine un „d” rapid (<b>flap T</b>): <i>water</i> ≈ „uadăr”, <i>better</i> ≈ „bedăr”, <i>city</i> ≈ „sidi”. În UK se aude t clar (sau, în vorbire relaxată, oprit în gât).</p>` },
    { h: 'Vocale și cuvinte diferite', html: `<table><tr><th>Cuvânt</th><th>🇬🇧 UK</th><th>🇺🇸 US</th></tr>
<tr><td>can't, bath, dance, ask</td><td>/ɑː/ lung — „caant”</td><td>/æ/ — „kænt”</td></tr>
<tr><td>hot, stop, lot</td><td>/ɒ/ — „o” scurt</td><td>/ɑː/ — „haat”</td></tr>
<tr><td>go, no, home</td><td>/əʊ/ — „ău”</td><td>/oʊ/ — „ou”</td></tr>
<tr><td>tomato</td><td>to-MAA-to</td><td>to-MEI-do</td></tr>
<tr><td>schedule</td><td>SHED-yool</td><td>SKED-jool</td></tr>
<tr><td>either</td><td>AI-dhə (și II-dhə)</td><td>II-dhər</td></tr>
<tr><td>garage</td><td>GA-raj</td><td>gə-RAAJ</td></tr>
<tr><td>advertisement</td><td>ad-VER-tis-mənt</td><td>AD-ver-taiz-mənt</td></tr></table>
<div class="note">Vocea aplicației folosește varianta aleasă în Setări (🇬🇧 sau 🇺🇸). Ambele sunt corecte — alege una și fii consecvent.</div>` },
  ],
  pairs: [],
  exercises: [
    M('În ce variantă se pronunță „r” din „car”?', ['americană', 'britanică standard', 'în niciuna'], 'americană'),
    M('Cum sună „water” în engleza americană?', ['„uadăr” (t devine d rapid)', '„uo-tă” cu t clar', '„ua-ter” cu r vibrant'], '„uadăr” (t devine d rapid)'),
    M('„can\'t” cu /ɑː/ lung („caant”) e tipic pentru:', ['engleza britanică', 'engleza americană', 'ambele'], 'engleza britanică'),
    M('„SKED-jool” (schedule) e pronunția:', ['americană', 'britanică', 'greșită'], 'americană'),
    M('Cum e r englezesc față de cel românesc?', ['nu vibrează', 'vibrează mai tare', 'e identic'], 'nu vibrează'),
    M('„to-MAA-to” este pronunția:', ['britanică', 'americană', 'australiană doar'], 'britanică'),
  ],
},
];
