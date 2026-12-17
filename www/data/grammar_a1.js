// Lecții de gramatică A1 (partea 1)
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });
const O = (q, a, ex = '') => ({ t: 'order', q, a: [].concat(a), ex });

export default [
{
  id: 'a1-01', level: 'A1', title: 'Alfabetul și pronunția', sub: 'litere, sunete, th, w, vocale scurte și lungi',
  sections: [
    { h: 'Engleza nu se citește cum se scrie', html: `<p>Spre deosebire de română, în engleză aceeași literă se poate citi în mai multe feluri. De aceea învățăm cuvintele <b>cu sunetul lor</b>: atinge orice exemplu ca să-l auzi.</p>
<table><tr><th>Scris</th><th>Sună aproximativ</th><th>Exemple</th></tr>
<tr><td>th</td><td>limba între dinți (fără s, f sau d!)</td><td>think, three · this, mother</td></tr>
<tr><td>w</td><td>„u” scurt cu buzele rotunjite (nu v!)</td><td>water, window, we</td></tr>
<tr><td>sh</td><td>ș</td><td>she, shop</td></tr>
<tr><td>ch</td><td>ci</td><td>chair, cheese</td></tr>
<tr><td>j / g (înainte de e, i)</td><td>ge, gi</td><td>job, page</td></tr>
<tr><td>ee / ea</td><td>i lung</td><td>see, tea</td></tr>
<tr><td>oo</td><td>u lung (sau scurt)</td><td>food, school · book</td></tr>
<tr><td>a + consoană + e</td><td>ei</td><td>name, cake, late</td></tr>
<tr><td>i + consoană + e</td><td>ai</td><td>time, nice, five</td></tr>
<tr><td>o + consoană + e</td><td>ou</td><td>home, phone</td></tr>
</table>
<div class="tip">„e”-ul de la final (name, time, home) <b>nu se citește</b>, dar schimbă vocala dinainte: <i>hat</i> (het) → <i>hate</i> (heit).</div>` },
    { h: 'Alfabetul (spelling)', html: `<p>La telefon, la hotel sau la aeroport ți se cere des: <i>Can you spell that, please?</i> (Poți să-l silabisești?) Literele care îi încurcă pe români:</p>
<ul><li><b>A</b> = ei · <b>E</b> = i · <b>I</b> = ai</li>
<li><b>G</b> = gi · <b>J</b> = gei</li>
<li><b>R</b> = ar · <b>Y</b> = uai · <b>W</b> = dabliu</li>
<li><b>Z</b> = zed (GB) / zi (US) · <b>H</b> = eici</li></ul>
<ul class="ex"><li>My name is Kim, K-I-M. — Numele meu e Kim, K-I-M.</li><li>How do you spell your surname? — Cum se scrie numele tău de familie?</li></ul>` },
    { h: 'Litere mari', html: `<p>Cu majusculă se scriu: <b>I</b> (eu) mereu, zilele și lunile (<i>Monday, May</i>), țările, limbile și naționalitățile (<i>England, English, Romanian</i>). Atenție: în română scriem „luni, mai, englez” cu literă mică!</p>` },
  ],
  exercises: [
    M('Cum se citește litera <b>A</b> în alfabet?', ['ei', 'a', 'i'], 'ei', 'A = ei, E = i, I = ai.'),
    M('Cum se citește litera <b>E</b> în alfabet?', ['i', 'e', 'ei'], 'i', 'E se citește „i”.'),
    M('Cum se citește litera <b>I</b> în alfabet?', ['ai', 'i', 'ei'], 'ai', 'I se citește „ai” — exact ca pronumele I (eu).'),
    M('Litera <b>J</b> se citește…', ['gei', 'iot', 'ji'], 'gei'),
    M('Cum pronunți <b>w</b> din <i>water</i>?', ['ca un „u” scurt, cu buzele rotunjite', 'ca v', 'ca f'], 'ca un „u” scurt, cu buzele rotunjite', 'Greșeală tipică: „vater”. Corect: u-o-ter.'),
    M('Sunetul <b>th</b> din <i>think</i> se face…', ['cu limba între dinți', 'ca s', 'ca f'], 'cu limba între dinți', 'Nu „sink” (a se scufunda) și nici „fink”.'),
    M('În <b>name</b>, „e”-ul de la final…', ['nu se citește, dar „a” devine „ei”', 'se citește ca e', 'se citește ca i'], 'nu se citește, dar „a” devine „ei”'),
    M('Care se scrie corect?', ['I live in Spain.', 'i live in spain.', 'I live in spain.'], 'I live in Spain.', 'I și numele țărilor — mereu cu majusculă.'),
    M('Care se scrie corect?', ['See you on Monday.', 'See you on monday.', 'see you On Monday.'], 'See you on Monday.', 'Zilele săptămânii se scriu cu majusculă.'),
    T('Scrie corect (limba engleză, cu majusculă): english', 'English', 'Limbile și naționalitățile au majusculă.'),
    T('Scrie corect: my name is anna and i am from italy.', 'My name is Anna and I am from Italy.', 'Majusculă la început, la I, la nume și la țări.'),
    M('Cum se citește <b>ee</b> în <i>see</i>?', ['i lung', 'e', 'ei'], 'i lung'),
  ],
},
{
  id: 'a1-02', level: 'A1', title: 'Verbul „to be”', sub: 'I am, you are, he is · negația și întrebarea',
  sections: [
    { h: 'Afirmativ', html: `<table><tr><th>Formă lungă</th><th>Formă scurtă</th><th>Română</th></tr>
<tr><td>I am</td><td>I'm</td><td>eu sunt</td></tr>
<tr><td>you are</td><td>you're</td><td>tu ești / dvs. sunteți</td></tr>
<tr><td>he / she / it is</td><td>he's / she's / it's</td><td>el / ea este</td></tr>
<tr><td>we are</td><td>we're</td><td>noi suntem</td></tr>
<tr><td>you are</td><td>you're</td><td>voi sunteți</td></tr>
<tr><td>they are</td><td>they're</td><td>ei / ele sunt</td></tr></table>
<div class="note">În engleză <b>subiectul e obligatoriu</b>. Română: „Este frig.” → engleză: <b>It</b> is cold. „Sunt obosit.” → <b>I</b>'m tired. Nu poți spune doar „Is cold.”</div>
<p><b>you</b> înseamnă și „tu”, și „voi”, și „dumneavoastră” — politețea se arată prin ton și prin <i>please</i>, nu prin alt pronume.</p>` },
    { h: 'Negativ și întrebări', html: `<table><tr><th>Negativ</th><th>Întrebare</th><th>Răspuns scurt</th></tr>
<tr><td>I'm not</td><td>Am I…?</td><td>Yes, I am. / No, I'm not.</td></tr>
<tr><td>you aren't (you're not)</td><td>Are you…?</td><td>Yes, you are. / No, you aren't.</td></tr>
<tr><td>he isn't (he's not)</td><td>Is he…?</td><td>Yes, he is. / No, he isn't.</td></tr>
<tr><td>we/they aren't</td><td>Are they…?</td><td>Yes, they are. / No, they aren't.</td></tr></table>
<p>La întrebare, <b>verbul trece în fața subiectului</b>: <i>You are ready.</i> → <i>Are you ready?</i></p>
<div class="tip">În răspunsul scurt afirmativ nu folosim forma scurtă: <i>Yes, I am.</i> (nu „Yes, I'm.”).</div>
<ul class="ex"><li>Is she a doctor? — No, she isn't. She's a nurse.</li><li>Are you from Brazil? — Yes, I am.</li><li>It isn't far. — Nu e departe.</li></ul>` },
    { h: 'Vârsta și starea: tot cu „be”', html: `<p>Românii spun „am 20 de ani”, „mi-e foame”, „mi-e frig”. În engleză toate sunt cu <b>be</b>:</p>
<ul class="ex"><li>I'm twenty (years old). — Am douăzeci de ani.</li><li>I'm hungry. — Mi-e foame.</li><li>Are you cold? — Ți-e frig?</li><li>She's afraid of dogs. — Îi e frică de câini.</li></ul>
<div class="note">Greșit: <s>I have 20 years.</s> Corect: <b>I am 20.</b></div>` },
  ],
  exercises: [
    T('Completează: I ___ a student.', 'am'),
    T('Completează: She ___ from Canada.', 'is'),
    T('Completează: They ___ my friends.', 'are'),
    T('Completează: We ___ in London.', 'are'),
    T('Completează (negativ, formă scurtă): He ___ at home.', ['isn\'t', 'is not'], 'he is not = he isn\'t = he\'s not'),
    T('Completează întrebarea: ___ you ready?', 'Are'),
    M('Răspuns scurt: Is it cold? — Yes, ___', ['it is.', 'it\'s.', 'is.'], 'it is.', 'În răspunsul scurt afirmativ nu contragem: Yes, it is.'),
    M('Cum spui „Am 25 de ani”?', ['I\'m 25.', 'I have 25 years.', 'I have 25.'], 'I\'m 25.', 'Vârsta se spune cu „be”.'),
    M('Cum spui „Mi-e foame”?', ['I\'m hungry.', 'I have hungry.', 'Is hungry to me.'], 'I\'m hungry.'),
    M('Cum spui „Este târziu”?', ['It\'s late.', 'Is late.', 'It late.'], 'It\'s late.', 'Subiectul (it) e obligatoriu.'),
    T('Tradu: Nu sunt obosit.', ['I\'m not tired.', 'I am not tired.']),
    T('Tradu: Ești din Spania?', ['Are you from Spain?']),
    O('Ordonează întrebarea: from / is / where / she / ?', 'Where is she from?'),
    O('Ordonează: not / they / are / here', 'They are not here.'),
  ],
},
{
  id: 'a1-03', level: 'A1', title: 'Pronume personale și posesive', sub: 'I/me/my/mine · Ana\'s book',
  sections: [
    { h: 'Subiect, complement, posesiv', html: `<table><tr><th>Subiect</th><th>Complement</th><th>Adjectiv posesiv</th><th>Pronume posesiv</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
<ul class="ex"><li>She loves him. — Ea îl iubește.</li><li>This is my bag. — Aceasta e geanta mea.</li><li>This bag is mine. — Geanta asta e a mea.</li></ul>` },
    { h: 'his sau her? După posesor, nu după obiect!', html: `<p>În română: „mama <b>lui</b>”, „mama <b>ei</b>” — la fel în engleză: <b>his</b> = al/a lui, <b>her</b> = al/a ei. Contează <b>cine are</b>, nu genul obiectului.</p>
<ul class="ex"><li>Tom and his sister. — Tom și sora lui.</li><li>Maria and her brother. — Maria și fratele ei.</li></ul>
<div class="note">Atenție: <b>its</b> (al lui, pentru lucruri/animale) ≠ <b>it's</b> (= it is). <i>The dog wants its food.</i></div>` },
    { h: 'Genitivul cu \'s', html: `<p>Pentru persoane folosim <b>'s</b>: <i>Ana's car</i> (mașina Anei), <i>my brother's room</i> (camera fratelui meu). La plural cu -s, doar apostrof: <i>my parents' house</i> (casa părinților mei).</p>
<ul class="ex"><li>This is Peter's phone. — Acesta e telefonul lui Peter.</li><li>The children's toys. — Jucăriile copiilor.</li></ul>` },
  ],
  exercises: [
    T('Completează (eu → al meu): This is ___ book.', 'my'),
    T('Completează: Tom is with ___ sister. (sora lui)', 'his'),
    T('Completează: Maria is with ___ brother. (fratele ei)', 'her'),
    T('Completează: We love ___ house. (casa noastră)', 'our'),
    T('Completează: Call ___ tomorrow. (sună-mă)', 'me'),
    T('Completează: I don\'t know ___. (pe ei)', 'them'),
    M('The bag is ___. (a mea)', ['mine', 'my', 'me'], 'mine', 'Fără substantiv după → mine.'),
    M('Is this ___ coat? (haina ta)', ['your', 'yours', 'you'], 'your'),
    M('The dog is eating ___ food.', ['its', 'it\'s', 'his'], 'its', 'its = al lui (lucru/animal); it\'s = it is.'),
    M('Mașina Anei:', ['Ana\'s car', 'the car of Ana', 'Anas car'], 'Ana\'s car'),
    M('Casa părinților mei:', ['my parents\' house', 'my parent\'s house', 'my parents house'], 'my parents\' house', 'Plural în -s → doar apostrof.'),
    T('Tradu: Ea îl ajută.', 'She helps him.'),
    O('Ordonează: is / brother / this / Anna\'s', 'This is Anna\'s brother.'),
  ],
},
{
  id: 'a1-04', level: 'A1', title: 'Articolele a / an / the', sub: 'a book, an apple, the sun · fără articol',
  sections: [
    { h: 'a sau an? După SUNET', html: `<p><b>a</b> înaintea unui sunet consonantic, <b>an</b> înaintea unui sunet vocalic. Contează cum se <b>aude</b>, nu cum se scrie:</p>
<ul class="ex"><li>a book, a car, a dog</li><li>an apple, an egg, an orange</li><li>an hour (h mut), an honest man</li><li>a university, a European country (se aude „iu”)</li></ul>` },
    { h: 'a/an = „un, o”; the = „-ul, -a”', html: `<p><b>a/an</b>: ceva nou, unul oarecare, sau <b>meseria</b>. <b>the</b>: ceva cunoscut, deja menționat, unic.</p>
<ul class="ex"><li>I have a cat. The cat is black. — Am o pisică. Pisica e neagră.</li><li>The sun is hot. — Soarele e fierbinte.</li><li>Close the door, please. — Închide ușa (asta), te rog.</li></ul>
<div class="note"><b>Meseria cere a/an!</b> Română: „Sunt profesor.” → engleză: I'm <b>a</b> teacher. Greșeală tipică: <s>I am teacher.</s></div>` },
    { h: 'Fără articol', html: `<p>Nu punem articol la: <b>plural sau nenumărabil luat în general</b>, nume de persoane, majoritatea țărilor și orașelor, mese, limbi, sporturi, și în expresii ca <i>at home, at work, to school, by bus</i>.</p>
<ul class="ex"><li>I like dogs. — Îmi plac câinii (în general).</li><li>Water is important. — Apa e importantă.</li><li>We have breakfast at eight. — Luăm micul dejun la opt.</li><li>She plays tennis. — Joacă tenis.</li></ul>
<div class="note">Română: „<b>Câinii</b> sunt loiali.” → engleză: <b>Dogs</b> are loyal. (fără the!). <i>The dogs</i> = câinii aceia anume.</div>` },
  ],
  exercises: [
    M('___ apple', ['an', 'a', 'the'], 'an'),
    M('___ hour', ['an', 'a'], 'an', 'h nu se pronunță în hour → sunet vocalic.'),
    M('___ university', ['a', 'an'], 'a', 'university începe cu sunetul „iu” → a.'),
    M('___ umbrella', ['an', 'a'], 'an'),
    M('___ European city', ['a', 'an'], 'a', 'European se citește „iu-” → a.'),
    T('Completează: I\'m ___ engineer.', 'an', 'Meseria are mereu a/an.'),
    T('Completează: She\'s ___ doctor.', 'a'),
    M('I have a dog. ___ dog is very small.', ['The', 'A', '–'], 'The', 'A doua oară e cunoscut → the.'),
    M('___ sun is very hot today.', ['The', 'A', '–'], 'The', 'Lucru unic → the.'),
    M('I love ___ music.', ['–', 'the', 'a'], '–', 'Muzica în general → fără articol.'),
    M('We have ___ lunch at one.', ['–', 'a', 'the'], '–', 'Mesele zilei: fără articol.'),
    M('He is ___ at work.', ['–', 'the', 'a'], '–', 'Expresie fixă: at work, at home.'),
    T('Tradu: Sunt profesoară.', ['I\'m a teacher.', 'I am a teacher.']),
    T('Tradu: Pisicile sunt animale independente. (în general)', 'Cats are independent animals.'),
  ],
},
{
  id: 'a1-05', level: 'A1', title: 'Pluralul și this / that / these / those', sub: 'books, boxes, children · this is / these are',
  sections: [
    { h: 'Pluralul regulat', html: `<table><tr><th>Regula</th><th>Exemple</th></tr>
<tr><td>+ s (regula generală)</td><td>book → books, car → cars</td></tr>
<tr><td>după s, sh, ch, x, z → + es</td><td>bus → buses, dish → dishes, box → boxes</td></tr>
<tr><td>consoană + y → ies</td><td>city → cities, baby → babies</td></tr>
<tr><td>vocală + y → + s</td><td>day → days, boy → boys</td></tr>
<tr><td>unele în -o → es</td><td>potato → potatoes, tomato → tomatoes</td></tr>
<tr><td>f / fe → ves</td><td>knife → knives, wife → wives</td></tr></table>` },
    { h: 'Pluraluri neregulate și nenumărabile', html: `<ul><li>man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b></li>
<li>foot → <b>feet</b>, tooth → <b>teeth</b>, mouse → <b>mice</b>, fish → <b>fish</b></li></ul>
<p><b>Nenumărabile</b> (fără plural, fără a/an): <i>water, money, bread, information, advice, furniture, news, homework</i>.</p>
<div class="note">Greșeli tipice: <s>informations</s>, <s>advices</s>, <s>furnitures</s>. Corect: <b>information</b>, <b>some advice</b>, <b>a piece of furniture</b>. Și <i>news</i> e singular: <i>The news <b>is</b> good.</i></div>
<p><b>people</b> e plural: <i>People <b>are</b> friendly here.</i></p>` },
    { h: 'this / that / these / those', html: `<table><tr><th></th><th>aproape</th><th>departe</th></tr>
<tr><td>singular</td><td><b>this</b> (acesta, aceasta)</td><td><b>that</b> (acela, aceea)</td></tr>
<tr><td>plural</td><td><b>these</b> (aceștia, acestea)</td><td><b>those</b> (aceia, acelea)</td></tr></table>
<ul class="ex"><li>This is my phone. — Acesta e telefonul meu.</li><li>These shoes are new. — Pantofii ăștia sunt noi.</li><li>Who is that man? — Cine e omul acela?</li><li>Those are my keys. — Acelea sunt cheile mele.</li></ul>
<div class="tip">Pronunție: <i>this</i> (i scurt) ≠ <i>these</i> (i lung).</div>` },
  ],
  exercises: [
    T('Pluralul: box', 'boxes'),
    T('Pluralul: city', 'cities'),
    T('Pluralul: day', 'days'),
    T('Pluralul: child', 'children'),
    T('Pluralul: woman', 'women'),
    T('Pluralul: knife', 'knives'),
    T('Pluralul: tooth', 'teeth'),
    M('Care e corect?', ['some information', 'some informations', 'an information'], 'some information', 'information e nenumărabil.'),
    M('The news ___ good today.', ['is', 'are'], 'is'),
    M('People ___ very friendly here.', ['are', 'is'], 'are'),
    M('___ are my children. (aici, lângă mine)', ['These', 'This', 'That'], 'These'),
    M('Who is ___ woman over there?', ['that', 'this', 'those'], 'that'),
    M('___ shoes over there are expensive.', ['Those', 'These', 'That'], 'Those'),
    T('Tradu: Acestea sunt cheile mele.', 'These are my keys.'),
  ],
},
{
  id: 'a1-06', level: 'A1', title: 'Numere, ora și data', sub: 'thirteen/thirty · half past · on 5 May',
  sections: [
    { h: 'Numere', html: `<p>1–12: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. 13–19 se termină în <b>-teen</b> (accent pe final): thir<b>TEEN</b>. Zecile în <b>-ty</b> (accent pe început): <b>THIR</b>ty.</p>
<ul><li>21 twenty-one · 35 thirty-five (cu cratimă)</li><li>100 a/one hundred · 250 two hundred <b>and</b> fifty (GB; în US și fără and)</li><li>1,000 a thousand · 1,000,000 a million</li></ul>
<div class="note">Virgula și punctul sunt <b>invers</b> față de română: engleză <b>1,500</b> = o mie cinci sute; <b>2.5</b> = doi virgulă cinci (two point five).</div>
<p>Ordinale: 1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 12th twelfth, 20th twentieth, 21st twenty-first.</p>` },
    { h: 'Ora', html: `<table><tr><td>7:00</td><td>seven o'clock</td></tr>
<tr><td>7:15</td><td>(a) quarter past seven · seven fifteen</td></tr>
<tr><td>7:30</td><td>half past seven · seven thirty</td></tr>
<tr><td>7:45</td><td>(a) quarter to eight · seven forty-five</td></tr>
<tr><td>7:10</td><td>ten past seven</td></tr>
<tr><td>7:50</td><td>ten to eight</td></tr></table>
<div class="note"><b>half past seven</b> = 7:30, nu 6:30! (în română „șapte și jumătate”, deci aici e la fel). În SUA se spune des <i>a quarter after seven</i> și <i>ten of eight</i>.</div>
<p><b>a.m.</b> = dimineața (00–12), <b>p.m.</b> = după-amiaza/seara. Întrebare: <i>What time is it?</i> / <i>What's the time?</i></p>` },
    { h: 'Data', html: `<p>GB: <i>5 May</i> sau <i>5th May</i>, citit „the fifth of May”. US: <i>May 5</i>, citit „May fifth”. Atenție la cifre: <b>05/06</b> = 5 iunie în GB, dar 6 mai în SUA!</p>
<ul class="ex"><li>My birthday is on the 3rd of March. — Ziua mea e pe 3 martie.</li><li>I was born in 1998 (nineteen ninety-eight). — M-am născut în 1998.</li><li>2025: twenty twenty-five</li></ul>` },
  ],
  exercises: [
    T('Scrie în cifre: thirteen', '13'),
    T('Scrie în cifre: thirty', '30'),
    T('Scrie în litere: 21', 'twenty-one'),
    T('Scrie în litere: 12', 'twelve'),
    T('Ordinal (al treilea): third / 3rd. Scrie „al doilea”:', 'second'),
    M('7:30 =', ['half past seven', 'half past six', 'half seven past'], 'half past seven'),
    M('8:45 =', ['a quarter to nine', 'a quarter past eight', 'a quarter to eight'], 'a quarter to nine'),
    M('10:10 =', ['ten past ten', 'ten to ten', 'ten after past ten'], 'ten past ten'),
    M('1,500 în engleză înseamnă…', ['o mie cinci sute', 'unu virgulă cinci', 'o sută cincizeci'], 'o mie cinci sute'),
    M('Cum citești „2.5”?', ['two point five', 'two comma five', 'two and five'], 'two point five'),
    M('Cum citești data „5 May” (GB)?', ['the fifth of May', 'the five May', 'May the five'], 'the fifth of May'),
    T('Completează: What ___ is it? — It\'s six o\'clock.', 'time'),
    T('Ordinal: 20th =', 'twentieth'),
  ],
},
{
  id: 'a1-07', level: 'A1', title: 'Present Simple — afirmativ', sub: 'I work, she works · rutină și adevăruri',
  sections: [
    { h: 'Când îl folosim', html: `<p>Present Simple descrie <b>obiceiuri, rutine, fapte permanente și adevăruri generale</b>:</p>
<ul class="ex"><li>I work in an office. — Lucrez într-un birou.</li><li>She drinks tea every morning. — Bea ceai în fiecare dimineață.</li><li>Water boils at 100 degrees. — Apa fierbe la 100 de grade.</li></ul>
<div class="note">NU pentru ce se întâmplă chiar acum (pentru asta e Present Continuous, lecția a1-15).</div>` },
    { h: 'Forma: -s la persoana a III-a!', html: `<table><tr><td>I / you / we / they</td><td><b>work</b></td></tr>
<tr><td>he / she / it</td><td><b>works</b></td></tr></table>
<p>Ortografia lui -s:</p>
<ul><li>după s, sh, ch, x, o → <b>-es</b>: watch → watch<b>es</b>, go → go<b>es</b>, do → do<b>es</b></li>
<li>consoană + y → <b>-ies</b>: study → stud<b>ies</b>; dar play → play<b>s</b></li>
<li>have → <b>has</b></li></ul>
<div class="note">Greșeala nr. 1 a începătorilor: <s>She work</s>, <s>He like</s>. Corect: She work<b>s</b>, He like<b>s</b>.</div>` },
    { h: 'Pronunția lui -s', html: `<ul><li>/s/ după p, t, k, f: works, stops, likes</li><li>/z/ după celelalte: plays, lives, goes</li><li>/iz/ după s, sh, ch, x, z, ge: watches, washes, uses</li></ul>` },
  ],
  exercises: [
    T('Completează: She ___ (work) in a bank.', 'works'),
    T('Completează: He ___ (watch) TV every evening.', 'watches'),
    T('Completează: My sister ___ (study) law.', 'studies'),
    T('Completează: Tom ___ (play) football.', 'plays'),
    T('Completează: It ___ (have) four rooms.', 'has'),
    T('Completează: The bus ___ (go) to the airport.', 'goes'),
    T('Completează: We ___ (live) in Leeds.', 'live'),
    T('Completează: They ___ (speak) Spanish.', 'speak'),
    M('Care e corect?', ['She likes coffee.', 'She like coffee.', 'She liking coffee.'], 'She likes coffee.'),
    M('Care e corect?', ['My parents live in Rome.', 'My parents lives in Rome.'], 'My parents live in Rome.', 'parents = they → fără -s.'),
    M('Present Simple se folosește pentru…', ['obiceiuri și fapte generale', 'ce se întâmplă chiar acum', 'acțiuni terminate ieri'], 'obiceiuri și fapte generale'),
    T('Tradu: El lucrează într-un spital.', 'He works in a hospital.'),
    O('Ordonează: every / she / to / walks / day / work', 'She walks to work every day.'),
  ],
},
{
  id: 'a1-08', level: 'A1', title: 'Present Simple — negativ și întrebări', sub: 'don\'t / doesn\'t · Do you…? Does she…?',
  sections: [
    { h: 'Negativul cu do / does', html: `<table><tr><td>I / you / we / they</td><td><b>don't</b> (do not) + verb</td></tr>
<tr><td>he / she / it</td><td><b>doesn't</b> (does not) + verb</td></tr></table>
<ul class="ex"><li>I don't eat meat. — Nu mănânc carne.</li><li>She doesn't like coffee. — Nu-i place cafeaua.</li></ul>
<div class="note">După <b>doesn't</b> verbul rămâne <b>fără -s</b>: <s>She doesn't likes</s> → She doesn't <b>like</b>. „-s”-ul s-a mutat pe does.</div>` },
    { h: 'Întrebări', html: `<table><tr><th>Întrebare</th><th>Răspuns scurt</th></tr>
<tr><td><b>Do</b> you speak English?</td><td>Yes, I do. / No, I don't.</td></tr>
<tr><td><b>Does</b> he work here?</td><td>Yes, he does. / No, he doesn't.</td></tr></table>
<p>Cu cuvânt interogativ: <i><b>Where do</b> you live? <b>What does</b> she do?</i> (Cu ce se ocupă?)</p>
<div class="note">În română întrebăm doar prin intonație („Vorbești engleză?”). În engleză e nevoie de <b>do/does</b>: <s>You speak English?</s> → <b>Do</b> you speak English?</div>` },
    { h: 'Excepția: to be', html: `<p><b>be</b> nu folosește do: <i>Are you tired?</i> (nu <s>Do you are…</s>), <i>She isn't here.</i></p>` },
  ],
  exercises: [
    T('Negativ: I like fish. → I ___ like fish.', ['don\'t', 'do not']),
    T('Negativ: She works on Sundays. → She ___ work on Sundays.', ['doesn\'t', 'does not']),
    T('Întrebare: ___ you live here?', 'Do'),
    T('Întrebare: ___ your brother speak French?', 'Does'),
    M('Care e corect?', ['He doesn\'t like tea.', 'He doesn\'t likes tea.', 'He don\'t like tea.'], 'He doesn\'t like tea.'),
    M('Care e corect?', ['Does she work here?', 'Does she works here?', 'Do she work here?'], 'Does she work here?'),
    M('Do you like pizza? — Yes, ___', ['I do.', 'I like.', 'I am.'], 'I do.'),
    M('Does he drive? — No, ___', ['he doesn\'t.', 'he don\'t.', 'he isn\'t.'], 'he doesn\'t.'),
    M('___ you tired?', ['Are', 'Do', 'Does'], 'Are', 'Cu „be” nu folosim do.'),
    T('Completează: Where ___ she live?', 'does'),
    T('Tradu: Nu vorbesc germana.', ['I don\'t speak German.', 'I do not speak German.']),
    T('Tradu: Cu ce te ocupi? (What…)', 'What do you do?'),
    O('Ordonează: you / do / where / work / ?', 'Where do you work?'),
    O('Ordonează: doesn\'t / meat / Kenji / eat', 'Kenji doesn\'t eat meat.'),
  ],
},
{
  id: 'a1-09', level: 'A1', title: 'Adverbe de frecvență și in/on/at (timp)', sub: 'always, usually, never · at 5, on Monday, in May',
  sections: [
    { h: 'Cât de des?', html: `<p>always (100%) · usually · often · sometimes · rarely · never (0%)</p>
<p>Locul lor: <b>înaintea verbului principal</b>, dar <b>după be</b>:</p>
<ul class="ex"><li>I <b>usually</b> get up at seven. — De obicei mă trezesc la șapte.</li><li>She is <b>always</b> late. — Întârzie mereu.</li><li>We <b>never</b> eat meat. — Nu mâncăm niciodată carne.</li></ul>
<div class="note"><b>never</b> e deja negativ: <s>I don't never…</s> → I never… Româna folosește dubla negație („nu… niciodată”), engleza nu.</div>
<p>Alte expresii (la final): <i>every day, once a week, twice a month, three times a year</i>.</p>` },
    { h: 'in / on / at pentru timp', html: `<table><tr><th>at</th><th>on</th><th>in</th></tr>
<tr><td>ora exactă: at 5 o'clock<br>at night, at the weekend (GB)<br>at Christmas</td><td>zile și date: on Monday<br>on 5 May<br>on my birthday<br>on the weekend (US)</td><td>luni, ani, anotimpuri: in May<br>in 2020, in summer<br>in the morning / afternoon / evening</td></tr></table>
<div class="tip">Truc: <b>at</b> = un punct, <b>on</b> = o zi, <b>in</b> = o perioadă mai lungă. Atenție: <i>in the morning</i>, dar <i>on Monday morning</i> și <i>at night</i>.</div>
<p>Fără prepoziție înainte de <i>every, next, last, this, today, tomorrow</i>: <i>I'll see you next week.</i> (nu <s>in next week</s>)</p>` },
  ],
  exercises: [
    M('Unde pui „always”? She ___ late.', ['is always', 'always is'], 'is always', 'După be.'),
    M('Unde pui „usually”? I ___ at 7.', ['usually get up', 'get usually up', 'get up usually'], 'usually get up', 'Înaintea verbului principal.'),
    M('Care e corect?', ['I never drink coffee.', 'I don\'t never drink coffee.', 'I drink never coffee.'], 'I never drink coffee.'),
    T('Completează: The film starts ___ 8 o\'clock.', 'at'),
    T('Completează: My birthday is ___ June.', 'in'),
    T('Completează: See you ___ Friday!', 'on'),
    T('Completează: I work ___ the morning.', 'in'),
    T('Completează: I sleep ___ night.', 'at'),
    T('Completează: She was born ___ 1995.', 'in'),
    T('Completează: We meet ___ 3 March.', 'on'),
    M('I\'ll call you ___ next week.', ['– (fără prepoziție)', 'in', 'on'], '– (fără prepoziție)'),
    M('___ Monday morning', ['On', 'In', 'At'], 'On'),
    O('Ordonează: often / we / to / go / cinema / the', 'We often go to the cinema.'),
    T('Tradu: Nu sunt niciodată obosit dimineața.', 'I\'m never tired in the morning.'),
  ],
},
{
  id: 'a1-10', level: 'A1', title: 'There is / there are · some / any', sub: 'există, este, sunt · some, any, a lot of',
  sections: [
    { h: 'There is / There are', html: `<p>Când spui că <b>există</b> ceva undeva (în română „este/sunt” sau „există”):</p>
<table><tr><td><b>There is</b> (there's) + singular</td><td>There's a bank near here.</td></tr>
<tr><td><b>There are</b> + plural</td><td>There are two bedrooms.</td></tr>
<tr><td>Negativ</td><td>There isn't a {lift|elevator}. / There aren't any shops.</td></tr>
<tr><td>Întrebare</td><td>Is there a café? — Yes, there is. / Are there any buses? — No, there aren't.</td></tr></table>
<div class="note">Greșeala tipică: <s>It is a bank near here.</s> / <s>Is a bank near here.</s> Corect: <b>There is</b> a bank near here.</div>` },
    { h: 'some / any', html: `<ul><li><b>some</b> în propoziții afirmative: <i>There are some apples.</i> (niște mere)</li>
<li><b>any</b> în negative și întrebări: <i>There isn't any milk. Are there any eggs?</i></li>
<li><b>some</b> în oferte și cereri: <i>Would you like some tea? Can I have some water?</i></li></ul>
<p><b>a lot of</b> = mult/mulți: <i>There are a lot of tourists.</i> <b>no</b> = niciun: <i>There's no milk.</i> (= There isn't any milk.)</p>` },
  ],
  exercises: [
    T('Completează: There ___ a sofa in the living room.', 'is'),
    T('Completează: There ___ three chairs in the kitchen.', 'are'),
    M('___ a supermarket near here?', ['Is there', 'There is', 'Is it'], 'Is there'),
    M('Are there any shops? — No, ___', ['there aren\'t.', 'there isn\'t.', 'they aren\'t.'], 'there aren\'t.'),
    M('There aren\'t ___ eggs.', ['any', 'some', 'a'], 'any'),
    M('There are ___ apples on the table.', ['some', 'any', 'a'], 'some'),
    M('Would you like ___ coffee?', ['some', 'any'], 'some', 'Ofertă → some.'),
    M('Is there ___ milk in the fridge?', ['any', 'some', 'a'], 'any'),
    M('Cum spui „E o bancă aici aproape”?', ['There\'s a bank near here.', 'It\'s a bank near here.', 'Is a bank near here.'], 'There\'s a bank near here.'),
    T('Completează (nu e niciun lapte): There\'s ___ milk.', 'no'),
    T('Tradu: Sunt doi băieți în parc.', 'There are two boys in the park.'),
    T('Tradu: Există un lift?', 'Is there a {lift|elevator}?'),
    O('Ordonează: any / there / aren\'t / buses', 'There aren\'t any buses.'),
  ],
},
];
