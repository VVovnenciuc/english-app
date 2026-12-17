// Cultură: Marea Britanie și SUA.
// CULTURE: { id, flag, title, sub, sections: [{h, html}], quiz: [...] } · REGIONAL: cuvinte UK vs US { ro, uk, us }
const T = (q, a, ex = '', hint = '') => ({ t: 'type', q, a: [].concat(a), ex, hint });
const M = (q, opts, a, ex = '') => ({ t: 'mc', q, opts, a: [a], ex });

export const CULTURE = [
{
  id: 'cu-uk-polite', flag: '🇬🇧', title: 'Politețea britanică', sub: 'please, sorry, cozi, understatement, vremea',
  sections: [
    { h: 'Please, thank you, sorry', html: `<p>Britanicii spun foarte des <b>please</b>, <b>thank you / cheers</b> și <b>sorry</b> — chiar și când altcineva i-a călcat pe picior. O cerere fără <i>please</i> sună nepoliticos.</p>
<ul class="ex"><li>Could I have a coffee, please? — Aș putea primi o cafea, vă rog?</li><li>Sorry, is this seat free? — Scuzați, e liber locul?</li><li>Cheers! — Mersi! (informal; și „noroc!” la băut)</li></ul>
<div class="tip">În loc de „Vreau…” (<s>I want a coffee</s>), spune <b>Could I have…?</b> sau <b>I'd like…</b>.</div>` },
    { h: 'Coada (the queue)', html: `<p>Statul la coadă e aproape sacru. Nu te băga în față (<b>queue-jumping</b>). La autobuz, la bar, la casa de bilete — toată lumea așteaptă la rând.</p>
<ul class="ex"><li>Are you in the queue? — Stați la coadă?</li><li>Excuse me, I think I was next. — Scuzați, cred că eram eu următorul.</li></ul>` },
    { h: 'Understatement și indirectul', html: `<p>Britanicii spun lucrurile mai blând decât sunt:</p>
<table><tr><th>Ce spun</th><th>Ce înseamnă de fapt</th></tr>
<tr><td>Not bad.</td><td>Foarte bine.</td></tr><tr><td>That's quite interesting.</td><td>Adesea: nu mă interesează.</td></tr>
<tr><td>I'll bear it in mind.</td><td>Probabil n-o să fac nimic.</td></tr><tr><td>With the greatest respect…</td><td>Cred că greșești complet.</td></tr>
<tr><td>It's a bit chilly.</td><td>E foarte frig.</td></tr></table>` },
    { h: 'Small talk: vremea', html: `<p>Vremea e subiectul sigur pentru o conversație cu necunoscuți: <i>Lovely day, isn't it? — Terrible weather today!</i> Evită subiecte ca salariul, vârsta, religia sau politica la prima întâlnire.</p>` },
  ],
  quiz: [
    M('Cum ceri politicos o ceașcă de ceai într-o cafenea din Londra?', ['Could I have a cup of tea, please?', 'I want a tea.', 'Give me tea.'], 'Could I have a cup of tea, please?'),
    M('Un coleg britanic spune despre ideea ta: „I\'ll bear it in mind.” Probabil înseamnă:', ['Nu e prea entuziasmat.', 'O s-o aplice imediat.', 'Vrea să o discute mâine.'], 'Nu e prea entuziasmat.'),
    M('Ce e „queue-jumping”?', ['a te băga în fața cozii', 'a sări peste o barieră', 'a schimba coada la casă'], 'a te băga în fața cozii'),
    M('Care e un subiect sigur de small talk cu un necunoscut în Marea Britanie?', ['vremea', 'salariul lui', 'cu cine votează'], 'vremea'),
    M('„Not bad” spus de un britanic despre o mâncare înseamnă de obicei:', ['destul de bună, chiar foarte bună', 'proastă', 'prea scumpă'], 'destul de bună, chiar foarte bună'),
    T('Cum spui informal „mersi” în Marea Britanie? (un cuvânt, începe cu ch…)', ['cheers', 'Cheers'], '', 'ch…'),
  ],
},
{
  id: 'cu-us-polite', flag: '🇺🇸', title: 'Small talk și bacșiș în SUA', sub: 'How are you?, Have a nice day, tipping 15–20%',
  sections: [
    { h: '„How are you?” nu e o întrebare', html: `<p>În SUA (și în UK), <b>How are you?</b> sau <b>How's it going?</b> e un salut. Răspunsul scurt e normal: <i>Good, thanks! And you?</i> Nu se așteaptă detalii despre sănătate sau probleme.</p>
<ul class="ex"><li>Hi, how are you? — Good, thanks. How about you?</li><li>Have a nice day! — Thanks, you too!</li></ul>` },
    { h: 'Entuziasm și prietenie', html: `<p>Americanii vorbesc mai direct și mai entuziast: <i>That's awesome! Great job! I love it!</i> Vânzătorii și chelnerii sunt foarte prietenoși — e parte din serviciu. Prenumele se folosesc repede, chiar și cu șeful.</p>` },
    { h: 'Bacșișul (tipping)', html: `<p>În restaurantele din SUA bacșișul e practic <b>obligatoriu</b>: <b>15–20%</b> din notă (salariile chelnerilor depind de el). Se lasă bacșiș și la taxi, frizer, livrări, barman (~1–2 $ pe băutură).</p>
<p>Prețurile din magazine sunt de obicei <b>fără taxa pe vânzări</b> (sales tax), care se adaugă la casă și diferă de la stat la stat.</p>
<div class="note">În Marea Britanie bacșișul e mai mic (~10–12,5%) și adesea e deja inclus ca „service charge”.</div>` },
  ],
  quiz: [
    M('Un casier american te întreabă „How are you today?” Cel mai firesc răspuns:', ['Good, thanks! How are you?', 'Not very well, I have a headache and…', 'Why do you ask?'], 'Good, thanks! How are you?'),
    M('Cât bacșiș se lasă de obicei într-un restaurant din SUA?', ['15–20%', '0%', '5%'], '15–20%'),
    M('Ce e „sales tax”?', ['taxa adăugată la casă, nu e inclusă în prețul afișat', 'o reducere de sezon', 'o taxă pentru turiști la aeroport'], 'taxa adăugată la casă, nu e inclusă în prețul afișat'),
    M('Cineva îți spune „Have a nice day!” Răspunzi:', ['Thanks, you too!', 'Why?', 'Yes, I will have.'], 'Thanks, you too!'),
    M('În UK, „service charge” pe notă înseamnă că:', ['bacșișul e deja inclus', 'trebuie să mai plătești 20%', 'masa e gratuită'], 'bacșișul e deja inclus'),
    M('Cum reacționezi entuziast, în stil american, la o veste bună?', ["That's awesome!", "That's not bad, I suppose.", 'Fine.'], "That's awesome!"),
  ],
},
{
  id: 'cu-uk-life', flag: '🇬🇧', title: 'Viața în Marea Britanie', sub: 'NHS, GP, pub, ceai, chirie, council tax',
  sections: [
    { h: 'Sănătatea: NHS și GP', html: `<p><b>NHS</b> (National Health Service) este sistemul public de sănătate, gratuit la utilizare pentru rezidenți. Te înregistrezi la un <b>GP</b> (general practitioner = medic de familie) din zonă. Urgențele: <b>A&E</b> (Accident and Emergency), numărul <b>999</b> (sau 112). Pentru probleme nu foarte urgente: <b>111</b>.</p>
<ul class="ex"><li>I'd like to make an appointment with my GP. — Aș vrea o programare la medicul de familie.</li><li>Where's the nearest chemist's? — Unde e cea mai apropiată farmacie?</li></ul>` },
    { h: 'Pub-ul', html: `<p>Pub-ul (public house) e locul social principal. Nu există chelneri la masă: comanzi <b>la bar</b> și plătești imediat. Într-un grup se cumpără pe rând câte o <b>round</b> (tură) pentru toți: <i>It's my round. What are you having?</i> Bacșișul la bar nu e obligatoriu.</p>` },
    { h: 'Casa', html: `<p>Mulți închiriază un <b>flat</b> printr-un <b>letting agent</b>. Pe lângă chirie (<b>rent</b>) se plătește <b>council tax</b> (taxă locală) și facturile (<b>bills</b>: gas, electricity, water). Etajul de la stradă e <b>ground floor</b>; „first floor” e etajul 1.</p>` },
    { h: 'Ceaiul', html: `<p>Ceaiul negru cu lapte (<b>a cuppa</b>) se bea toată ziua. <i>Fancy a cuppa?</i> = Vrei un ceai? „Tea” poate însemna și cina, în nordul Angliei.</p>` },
  ],
  quiz: [
    M('Ce este un GP?', ['medicul de familie', 'un supermarket', 'o școală'], 'medicul de familie'),
    M('Numărul de urgență în Marea Britanie:', ['999', '911', '111 222'], '999'),
    M('Într-un pub, unde comanzi băuturile?', ['la bar', 'chelnerului la masă', 'online, înainte'], 'la bar'),
    M('„It\'s my round” înseamnă:', ['plătesc eu tura de băuturi pentru grup', 'e rândul meu la biliard', 'plec acasă'], 'plătesc eu tura de băuturi pentru grup'),
    M('Ce este „council tax”?', ['o taxă locală pentru locuință', 'taxa de la pub', 'amenda de parcare'], 'o taxă locală pentru locuință'),
    M('În UK, etajul de la nivelul străzii se numește:', ['ground floor', 'first floor', 'zero floor'], 'ground floor'),
    M('„Fancy a cuppa?” înseamnă:', ['Vrei un ceai?', 'Ai o ceașcă?', 'Îți place cupa?'], 'Vrei un ceai?'),
  ],
},
{
  id: 'cu-us-life', flag: '🇺🇸', title: 'Viața în SUA', sub: 'asigurare medicală, 911, mașina, mall, state',
  sections: [
    { h: 'Sănătatea', html: `<p>În SUA nu există un sistem public universal: majoritatea oamenilor au <b>health insurance</b> (asigurare) prin angajator. Fără asigurare, tratamentele sunt foarte scumpe. Urgențe: <b>911</b>; spitalul: <b>the ER</b> (emergency room). Farmacia: <b>drugstore</b> sau <b>pharmacy</b>.</p>` },
    { h: 'Mașina', html: `<p>În afara marilor orașe (New York, Chicago, San Francisco), aproape totul se face cu mașina. Drumurile sunt late, distanțele mari, benzina (<b>gas</b>) mai ieftină decât în Europa. Permisul de conducere (<b>driver's license</b>) servește adesea ca act de identitate. Vârsta legală pentru alcool: <b>21</b> de ani.</p>` },
    { h: 'Locuința și cumpărăturile', html: `<p>Mulți locuiesc în <b>suburbs</b> (cartiere de case la marginea orașelor). Cumpărăturile mari se fac la <b>mall</b> sau în hipermarketuri. Etajul de la stradă e <b>first floor</b> (în UK: ground floor).</p>` },
    { h: 'Statele', html: `<p>SUA au <b>50 de state</b>, fiecare cu legile și taxele sale. Capitala este <b>Washington, D.C.</b>, nu New York. Există 6 fusuri orare pe teritoriul SUA (inclusiv Alaska și Hawaii).</p>` },
  ],
  quiz: [
    M('Numărul de urgență în SUA:', ['911', '999', '112 doar'], '911'),
    M('Unde mergi în SUA cu o urgență medicală?', ['the ER', 'the GP', 'the A&E'], 'the ER'),
    M('Capitala SUA este:', ['Washington, D.C.', 'New York', 'Los Angeles'], 'Washington, D.C.'),
    M('Vârsta legală pentru a cumpăra alcool în SUA:', ['21', '18', '16'], '21'),
    M('Câte state are SUA?', ['50', '52', '48'], '50'),
    M('În SUA, „first floor” este:', ['etajul de la stradă', 'primul etaj de deasupra străzii', 'subsolul'], 'etajul de la stradă'),
    M('Cum se numește benzina în engleza americană?', ['gas', 'petrol', 'fuel oil'], 'gas'),
  ],
},
{
  id: 'cu-units', flag: '📏', title: 'Bani, măsuri, date și ore', sub: 'pounds & pence, dimes, miles, °F, 12/25 vs 25/12',
  sections: [
    { h: 'Bani', html: `<table><tr><th>🇬🇧 UK</th><th>🇺🇸 US</th></tr>
<tr><td>£1 = 100 pence (<b>p</b>): „a pound”, „50p”, „a quid” (informal)</td><td>$1 = 100 cents: „a buck” (informal)</td></tr>
<tr><td>£2.50 = „two pounds fifty”</td><td>monede: penny (1¢), nickel (5¢), dime (10¢), quarter (25¢)</td></tr></table>` },
    { h: 'Măsuri', html: `<p>SUA folosesc aproape doar sistemul imperial; UK e amestecat (metric în magazine, dar mile pe drumuri și pinte la pub).</p>
<ul><li>1 mile ≈ 1,6 km · 1 foot ≈ 30 cm · 1 inch ≈ 2,5 cm</li><li>1 pound (lb) ≈ 0,45 kg · în UK greutatea corporală se spune și în stone (1 stone = 14 lb ≈ 6,35 kg)</li><li>1 pint ≈ 0,57 l (UK) / 0,47 l (US) · 1 gallon (US) ≈ 3,8 l</li><li>Temperatura în SUA: Fahrenheit — 32°F = 0°C, 70°F ≈ 21°C, 100°F ≈ 38°C</li></ul>` },
    { h: 'Data', html: `<p>🇬🇧 zi/lună/an: <b>25/12/2026</b> — „the twenty-fifth of December” · 🇺🇸 lună/zi/an: <b>12/25/2026</b> — „December twenty-fifth”.</p>
<div class="tip">03/04 înseamnă 3 aprilie în UK, dar 4 martie în SUA! Scrie luna în litere ca să eviți confuzia.</div>` },
    { h: 'Ora', html: `<p>În vorbire se folosește ceasul de 12 ore: <b>a.m.</b> (dimineața, până la prânz) și <b>p.m.</b> (după prânz). 15:30 = <i>3:30 p.m.</i> = „half past three” (UK) / „three thirty”. Ora 24 apare la trenuri, avioane și în armată („military time” în SUA).</p>` },
  ],
  quiz: [
    M('Ce înseamnă data 04/07/2026 scrisă de un american?', ['4 iulie 2026', '7 aprilie 2026', '4 aprilie 2026'], '4 iulie 2026'),
    M('Ce înseamnă aceeași dată 04/07/2026 scrisă de un britanic?', ['4 iulie 2026', '7 aprilie 2026', '7 iulie 2026'], '4 iulie 2026'),
    M('Ce monedă americană valorează 25 de cenți?', ['a quarter', 'a dime', 'a nickel'], 'a quarter'),
    M('Prognoza la New York: 90°F. Cum e vremea?', ['foarte cald (~32°C)', 'frig (~0°C)', 'răcoare (~10°C)'], 'foarte cald (~32°C)'),
    M('Aproximativ câți kilometri are o milă?', ['1,6 km', '1 km', '3 km'], '1,6 km'),
    M('Cum se citește 7:15 p.m.?', ['quarter past seven in the evening', 'quarter to seven in the morning', 'seven fifteen in the morning'], 'quarter past seven in the evening'),
    M('„A quid” este, informal:', ['o liră sterlină', 'un dolar', 'o monedă de 10 penny'], 'o liră sterlină'),
  ],
},
{
  id: 'cu-uk-holidays', flag: '🎄', title: 'Sărbători în Marea Britanie', sub: 'Christmas, Boxing Day, Bonfire Night, bank holidays',
  sections: [
    { h: 'Crăciunul', html: `<p>Pe <b>25 decembrie</b> (Christmas Day) se deschid cadourile dimineața și se mănâncă <b>roast turkey</b> cu legume, apoi <b>Christmas pudding</b>. La masă se trag <b>crackers</b> (tuburi de hârtie cu o pocnitoare, o coroniță și o glumă). Mesajul regelui se transmite la TV la 15:00.</p>
<p><b>Boxing Day</b> (26 decembrie) e zi liberă — azi o zi de reduceri mari și meciuri de fotbal.</p>` },
    { h: 'Alte zile speciale', html: `<ul><li>Pancake Day (Shrove Tuesday) — se mănâncă clătite înainte de Postul Paștelui</li><li>Bonfire Night (5 noiembrie) — artificii și focuri, în amintirea complotului lui Guy Fawkes din 1605</li><li>Remembrance Day (11 noiembrie) — se poartă un mac roșu (poppy) în amintirea soldaților căzuți</li><li>Burns Night (25 ianuarie, Scoția) — poezie de Robert Burns și haggis</li><li>St Patrick's Day (17 martie) — ziua Irlandei, sărbătorită și în Irlanda de Nord</li></ul>` },
    { h: 'Bank holidays', html: `<p>Zilele libere legale se numesc <b>bank holidays</b> (multe sunt lunea, ca să fie un „long weekend”). Urare: <i>Merry Christmas and a Happy New Year!</i></p>` },
  ],
  quiz: [
    M('Ce este Boxing Day?', ['26 decembrie, zi liberă', 'o competiție de box de Paște', 'ziua în care se strâng cutiile de cadouri'], '26 decembrie, zi liberă'),
    M('Ce se sărbătorește pe 5 noiembrie?', ['Bonfire Night', 'Thanksgiving', 'Halloween'], 'Bonfire Night'),
    M('Ce se mănâncă de Pancake Day?', ['clătite', 'curcan', 'dovleac'], 'clătite'),
    M('Ce floare se poartă de Remembrance Day?', ['macul roșu', 'trandafirul', 'ghiocelul'], 'macul roșu'),
    M('Cum se numesc zilele libere legale în UK?', ['bank holidays', 'state days', 'free days'], 'bank holidays'),
    M('Ce sunt „Christmas crackers”?', ['tuburi de hârtie care pocnesc, cu o glumă înăuntru', 'biscuiți sărați', 'artificii mari'], 'tuburi de hârtie care pocnesc, cu o glumă înăuntru'),
  ],
},
{
  id: 'cu-us-holidays', flag: '🦃', title: 'Sărbători în SUA', sub: 'Thanksgiving, 4th of July, Halloween, Memorial Day',
  sections: [
    { h: 'Thanksgiving', html: `<p>A <b>patra joi din noiembrie</b>: familia se adună la o masă mare cu <b>turkey</b>, <b>stuffing</b>, <b>mashed potatoes</b>, <b>cranberry sauce</b> și <b>pumpkin pie</b>. Mulți spun pentru ce sunt recunoscători. A doua zi e <b>Black Friday</b>, ziua reducerilor.</p>` },
    { h: 'Independence Day', html: `<p><b>4 iulie</b> (the Fourth of July) — ziua independenței (1776): parade, grătare (<b>barbecue</b>), steaguri și artificii.</p>` },
    { h: 'Halloween și altele', html: `<ul><li>Halloween (31 octombrie) — copiii costumați merg din ușă în ușă: <i>Trick or treat!</i>; se sculptează dovleci (jack-o'-lanterns)</li><li>Memorial Day (ultima luni din mai) — pentru militarii căzuți; începutul neoficial al verii</li><li>Labor Day (prima luni din septembrie) — sfârșitul neoficial al verii</li><li>Martin Luther King Jr. Day (ianuarie)</li></ul>
<div class="note">Americanii urează adesea <i>Happy Holidays!</i> în decembrie, ca să includă toate sărbătorile (Crăciun, Hanuka etc.).</div>` },
  ],
  quiz: [
    M('Când este Thanksgiving?', ['a patra joi din noiembrie', '4 iulie', '31 octombrie'], 'a patra joi din noiembrie'),
    M('Ce se mănâncă tradițional de Thanksgiving?', ['curcan și plăcintă de dovleac', 'pește și cartofi prăjiți', 'clătite'], 'curcan și plăcintă de dovleac'),
    M('Ce spun copiii de Halloween la ușă?', ['Trick or treat!', 'Merry Christmas!', 'Cheers!'], 'Trick or treat!'),
    M('Ce se sărbătorește pe 4 iulie?', ['Ziua Independenței', 'Ziua Muncii', 'Ziua Recunoștinței'], 'Ziua Independenței'),
    M('Ce zi urmează după Thanksgiving și e faimoasă pentru reduceri?', ['Black Friday', 'Boxing Day', 'Cyber Sunday'], 'Black Friday'),
    M('De ce spun mulți americani „Happy Holidays!”?', ['ca să includă toate sărbătorile din decembrie', 'pentru că nu le place Crăciunul', 'pentru că e vacanța de vară'], 'ca să includă toate sărbătorile din decembrie'),
  ],
},
{
  id: 'cu-work', flag: '💼', title: 'La muncă: CV, interviu, e-mail', sub: 'CV vs résumé, fără poză, Dear… Kind regards',
  sections: [
    { h: 'CV / résumé', html: `<p>În UK se spune <b>CV</b> (2 pagini); în SUA <b>résumé</b> (de obicei 1 pagină). În ambele țări <b>nu</b> se pune poză, vârstă, stare civilă sau religie (ar putea duce la discriminare). Se pune accent pe realizări concrete: <i>Increased sales by 20%.</i></p>
<p>Aplicația se trimite de obicei cu o <b>cover letter</b> (scrisoare de intenție) adaptată postului.</p>` },
    { h: 'Interviul', html: `<ul class="ex"><li>Tell me about yourself. — Spune-mi câte ceva despre tine. (2 minute, profesional)</li><li>What are your strengths and weaknesses? — Care sunt punctele tale forte și slabe?</li><li>Why do you want to work here? — De ce vrei să lucrezi aici?</li><li>Do you have any questions for us? — Aveți întrebări? (Pune măcar una!)</li></ul>
<p>În SUA e normal să te „vinzi” cu încredere; în UK se apreciază un ton puțin mai modest.</p>` },
    { h: 'E-mailul de serviciu', html: `<table><tr><th></th><th>Formal</th><th>Semi-formal / colegi</th></tr>
<tr><td>Început</td><td>Dear Mr Smith, / Dear Ms Jones, / Dear Sir or Madam,</td><td>Hi Anna, / Hello Tom,</td></tr>
<tr><td>Încheiere</td><td>Yours sincerely, (știi numele) / Yours faithfully, (UK, nu știi numele)</td><td>Kind regards, / Best regards, / Best, / Thanks,</td></tr></table>
<div class="note">Ms (nu Miss/Mrs) e forma neutră pentru femei. În ambele țări colegii — chiar și șeful — își spun de obicei pe prenume.</div>` },
  ],
  quiz: [
    M('Ce NU pui pe un CV în Marea Britanie sau SUA?', ['o fotografie și vârsta', 'experiența de muncă', 'studiile'], 'o fotografie și vârsta'),
    M('Cum se numește CV-ul în SUA?', ['résumé', 'curriculum', 'profile'], 'résumé'),
    M('Un e-mail care începe cu „Dear Sir or Madam” se încheie (UK) cu:', ['Yours faithfully,', 'Cheers,', 'Love,'], 'Yours faithfully,'),
    M('Încheiere potrivită pentru un e-mail către un coleg:', ['Kind regards,', 'Yours faithfully,', 'Hugs and kisses,'], 'Kind regards,'),
    M('Forma de adresare neutră pentru o femeie, indiferent dacă e căsătorită:', ['Ms', 'Miss', 'Mrs'], 'Ms'),
    M('La finalul interviului te întreabă „Do you have any questions?” Cel mai bine:', ['pui o întrebare despre echipă sau post', 'spui „No.”', 'întrebi doar de concediu'], 'pui o întrebare despre echipă sau post'),
    T('Cum se numește scrisoarea de intenție care însoțește CV-ul? (două cuvinte)', ['cover letter', 'covering letter'], '', 'c… l…'),
  ],
},
{
  id: 'cu-school', flag: '🎓', title: 'Școala și universitatea', sub: 'GCSEs, A levels, high school, college, freshman',
  sections: [
    { h: 'Marea Britanie (Anglia)', html: `<ul><li>primary school (5–11 ani) → secondary school (11–16/18)</li><li>Year 1, Year 2 … Year 13</li><li>GCSEs — examene la 16 ani · A levels — examene la 18 ani, pentru universitate</li><li>university — student în anul I = <b>fresher</b></li><li>„public school” în Anglia = școală privată, scumpă (ex. Eton)!</li></ul>` },
    { h: 'SUA', html: `<ul><li>elementary school → middle school → high school (până la 18 ani)</li><li>1st grade, 2nd grade … 12th grade</li><li>clase de liceu: freshman (9), sophomore (10), junior (11), senior (12) — aceleași nume și la facultate</li><li><b>college</b> = universitate (în vorbire): <i>Where did you go to college?</i></li><li>public school = școală de stat, gratuită</li></ul>` },
    { h: 'Notele', html: `<p>În SUA notele sunt litere: <b>A</b> (cea mai bună), B, C, D, F (fail). La universitate contează <b>GPA</b> (media, maxim 4.0). În UK diploma de licență se dă cu calificativ: <b>First</b>, <b>2:1</b>, <b>2:2</b>, Third.</p>` },
  ],
  quiz: [
    M('Ce este „public school” în Anglia?', ['o școală privată, scumpă', 'o școală de stat gratuită', 'o școală online'], 'o școală privată, scumpă'),
    M('Ce înseamnă „college” pentru un american care spune „I went to college in Boston”?', ['facultate, universitate', 'liceu', 'școală profesională de 2 luni'], 'facultate, universitate'),
    M('Ce notă e cea mai bună în sistemul american?', ['A', 'F', '10'], 'A'),
    M('La ce vârstă dau elevii englezi A levels?', ['în jur de 18 ani', 'la 11 ani', 'la 14 ani'], 'în jur de 18 ani'),
    M('Cum se numește un elev în ultimul an de liceu în SUA?', ['senior', 'freshman', 'fresher'], 'senior'),
    M('Clasa a 7-a în SUA se spune:', ['7th grade', 'Year 7 class', 'seventh form'], '7th grade'),
  ],
},
{
  id: 'cu-countries', flag: '🏛️', title: 'Țările și instituțiile', sub: 'UK ≠ England, Parlament, Congres, președinte',
  sections: [
    { h: 'UK, Great Britain, England', html: `<p><b>United Kingdom</b> = England + Scotland + Wales + Northern Ireland. <b>Great Britain</b> = insula cu England, Scotland, Wales. Un scoțian sau un galez nu e „English” — e <b>British</b> (și Scottish / Welsh). Capitale: London, Edinburgh, Cardiff, Belfast.</p>` },
    { h: 'Sistemul politic britanic', html: `<p>Monarhie constituțională: regele e șeful statului, dar guvernează <b>Prime Minister</b> (premierul), care locuiește la <b>10 Downing Street</b>. Parlamentul de la Westminster are <b>House of Commons</b> (aleși) și <b>House of Lords</b>.</p>` },
    { h: 'Sistemul politic american', html: `<p>Republică federală: <b>the President</b> (ales la 4 ani, maxim două mandate) locuiește la <b>the White House</b>. <b>Congress</b> = <b>Senate</b> (2 senatori pe stat) + <b>House of Representatives</b>. Curtea supremă: <b>the Supreme Court</b>. Partide principale: Democrats și Republicans.</p>` },
    { h: 'Alte țări vorbitoare de engleză', html: `<p>Irlanda, Canada, Australia, Noua Zeelandă, plus engleza ca limbă oficială în India, Nigeria, Africa de Sud, Singapore și multe altele. Republica Irlanda <b>nu</b> face parte din UK.</p>` },
  ],
  quiz: [
    M('Ce țări formează Regatul Unit (UK)?', ['Anglia, Scoția, Țara Galilor, Irlanda de Nord', 'Anglia, Scoția, Irlanda', 'doar Anglia și Țara Galilor'], 'Anglia, Scoția, Țara Galilor, Irlanda de Nord'),
    M('Un om din Edinburgh este:', ['Scottish și British', 'English', 'Irish'], 'Scottish și British'),
    M('Unde locuiește premierul britanic?', ['10 Downing Street', 'Buckingham Palace', 'the White House'], '10 Downing Street'),
    M('Din ce se compune Congresul SUA?', ['Senat și Camera Reprezentanților', 'House of Commons și House of Lords', 'doar Senat'], 'Senat și Camera Reprezentanților'),
    M('Capitala Țării Galilor:', ['Cardiff', 'Belfast', 'Dublin'], 'Cardiff'),
    M('Republica Irlanda face parte din UK?', ['Nu', 'Da', 'Doar Dublinul'], 'Nu'),
    M('Câte mandate poate avea un președinte american?', ['maximum două', 'oricâte', 'unul singur'], 'maximum două'),
  ],
},
{
  id: 'cu-food', flag: '🍽️', title: 'Mâncare și restaurant', sub: 'full English, fish and chips, the bill / the check',
  sections: [
    { h: 'Mâncăruri tipice', html: `<ul><li>🇬🇧 full English breakfast — ouă, bacon, cârnați, fasole în sos (baked beans), ciuperci, roșii, pâine prăjită</li><li>🇬🇧 fish and chips — pește pane cu cartofi prăjiți, cu oțet și sare</li><li>🇬🇧 Sunday roast — friptură la cuptor duminica, cu Yorkshire pudding</li><li>🇬🇧 afternoon tea — ceai cu scones, gem și frișcă</li><li>🇺🇸 burgers, hot dogs, BBQ ribs, mac and cheese, pancakes cu maple syrup</li><li>🇺🇸 brunch — mic dejun târziu, duminica</li></ul>` },
    { h: 'La restaurant', html: `<ul class="ex"><li>A table for two, please. — O masă pentru doi, vă rog.</li><li>Are you ready to order? — Sunteți gata să comandați?</li><li>I'll have the chicken, please. — Eu iau puiul, vă rog.</li><li>Could we have the bill, please? (UK) / Could we get the check, please? (US) — Nota, vă rog.</li><li>For here or to go? (US) / Eat in or take away? (UK) — Aici sau la pachet?</li></ul>
<p>În SUA porțiile sunt mari și apa (cu gheață) vine adesea gratuit, cu <b>refill</b> la băuturi. Resturile se pot lua acasă: <i>Can I get a box for this?</i></p>` },
  ],
  quiz: [
    M('Cum ceri nota într-un restaurant din SUA?', ['Could we get the check, please?', 'Could we have the note, please?', 'Give me the account.'], 'Could we get the check, please?'),
    M('Ce conține un „full English breakfast”?', ['ouă, bacon, cârnați, fasole, pâine prăjită', 'cereale cu lapte', 'clătite cu sirop'], 'ouă, bacon, cârnați, fasole, pâine prăjită'),
    M('„For here or to go?” întreabă dacă:', ['mănânci acolo sau iei la pachet', 'plătești cash sau cu cardul', 'vrei masă afară sau înăuntru'], 'mănânci acolo sau iei la pachet'),
    M('Ce sunt „chips” în UK?', ['cartofi prăjiți', 'chipsuri din pungă', 'jetoane'], 'cartofi prăjiți'),
    M('„Brunch” este:', ['un mic dejun târziu, combinat cu prânzul', 'o gustare la miezul nopții', 'o cină festivă'], 'un mic dejun târziu, combinat cu prânzul'),
    M('Cum comanzi politicos?', ["I'll have the soup, please.", 'I want soup.', 'Soup!'], "I'll have the soup, please."),
  ],
},
{
  id: 'cu-travel', flag: '🚇', title: 'Transport și călătorii', sub: 'stânga în UK, Tube, subway, Greyhound, road trip',
  sections: [
    { h: 'Marea Britanie', html: `<p>Se circulă pe <b>stânga</b> — uită-te întâi la <b>dreapta</b> când traversezi (pe asfalt scrie <i>LOOK RIGHT</i>). Sunt multe sensuri giratorii (<b>roundabouts</b>). Metroul din Londra: <b>the Underground</b> sau <b>the Tube</b>; plătești cu <b>contactless</b> sau cardul <b>Oyster</b>. Biletele de tren sunt mult mai ieftine dacă le cumperi din timp.</p>
<ul class="ex"><li>A single / return ticket to Oxford, please. — Un bilet dus / dus-întors până la Oxford.</li><li>Mind the gap! — Atenție la spațiul dintre tren și peron!</li></ul>` },
    { h: 'SUA', html: `<p>Se circulă pe <b>dreapta</b>. Metroul: <b>subway</b> (New York), dar și alte nume (the T în Boston, the L în Chicago). Distanțele mari se fac cu avionul sau mașina — <b>road trip</b> e o tradiție. Autobuze interurbane: Greyhound; trenuri: Amtrak. La multe intersecții, după oprire, poți vira la dreapta pe roșu (<i>right on red</i>), dacă nu e interzis.</p>
<ul class="ex"><li>A one-way / round-trip ticket to Boston, please. — Un bilet dus / dus-întors până la Boston.</li></ul>` },
  ],
  quiz: [
    M('În ce parte a drumului se circulă în Marea Britanie?', ['pe stânga', 'pe dreapta', 'la mijloc'], 'pe stânga'),
    M('Cum se numește informal metroul din Londra?', ['the Tube', 'the Subway', 'the Metro Line'], 'the Tube'),
    M('„Bilet dus-întors” în engleza americană:', ['round-trip ticket', 'return ticket', 'back ticket'], 'round-trip ticket'),
    M('„Bilet dus-întors” în engleza britanică:', ['return ticket', 'round-trip ticket', 'two-way ticket'], 'return ticket'),
    M('„Mind the gap!” te avertizează despre:', ['spațiul dintre tren și peron', 'diferența de preț', 'pauza dintre trenuri'], 'spațiul dintre tren și peron'),
    M('Ce înseamnă „right on red” în SUA?', ['poți vira la dreapta pe roșu, după oprire', 'trebuie să stai pe banda din dreapta', 'roșul înseamnă „liber”'], 'poți vira la dreapta pe roșu, după oprire'),
  ],
},
];

const R = (ro, uk, us) => ({ ro, uk, us });
export const REGIONAL = [
  R('apartament', 'flat', 'apartment'), R('lift', 'lift', 'elevator'), R('biscuit', 'biscuit', 'cookie'),
  R('cartofi prăjiți', 'chips', 'French fries'), R('chipsuri', 'crisps', 'chips'), R('benzină', 'petrol', 'gas'),
  R('trotuar', 'pavement', 'sidewalk'), R('metrou', 'underground', 'subway'), R('camion', 'lorry', 'truck'),
  R('vacanță', 'holiday', 'vacation'), R('toamnă', 'autumn', 'fall'), R('pantaloni', 'trousers', 'pants'),
  R('lenjerie (chiloți)', 'pants', 'underwear'), R('pulover', 'jumper', 'sweater'), R('adidași', 'trainers', 'sneakers'),
  R('magazin', 'shop', 'store'), R('nota de plată', 'bill', 'check'), R('coadă (șir de oameni)', 'queue', 'line'),
  R('gunoi', 'rubbish', 'garbage'), R('coș de gunoi', 'bin', 'trash can'), R('robinet', 'tap', 'faucet'),
  R('lanternă', 'torch', 'flashlight'), R('telefon mobil', 'mobile phone', 'cell phone'), R('film', 'film', 'movie'),
  R('cinematograf', 'cinema', 'movie theater'), R('parcare', 'car park', 'parking lot'), R('autostradă', 'motorway', 'highway'),
  R('permis de conducere', "driving licence", "driver's license"), R('portbagaj', 'boot', 'trunk'), R('capotă', 'bonnet', 'hood'),
  R('bilet dus', 'single ticket', 'one-way ticket'), R('bilet dus-întors', 'return ticket', 'round-trip ticket'), R('orar', 'timetable', 'schedule'),
  R('farmacie', "chemist's", 'drugstore'), R('dulap (de haine)', 'wardrobe', 'closet'), R('parter', 'ground floor', 'first floor'),
  R('scutec', 'nappy', 'diaper'), R('cărucior de copil', 'pram', 'stroller'), R('bomboane', 'sweets', 'candy'),
  R('dovlecel', 'courgette', 'zucchini'), R('vânătă', 'aubergine', 'eggplant'), R('a sta la coadă', 'queue up', 'line up'),
  R('cod poștal', 'postcode', 'zip code'), R('poștă (scrisori)', 'post', 'mail'), R('a închiria (o mașină)', 'hire', 'rent'),
  R('fotbal', 'football', 'soccer'), R('matematică', 'maths', 'math'), R('notă (la școală)', 'mark', 'grade'),
  R('trimestru, semestru', 'term', 'semester'), R('liceu', 'secondary school', 'high school'), R('pauză (la școală)', 'break', 'recess'),
  R('stradă principală', 'high street', 'main street'), R('sens giratoriu', 'roundabout', 'traffic circle'), R('trecere de pietoni', 'zebra crossing', 'crosswalk'),
  R('a suna (la telefon)', 'ring', 'call'), R('gumă de mestecat', 'chewing gum', 'gum'), R('CV', 'CV', 'résumé'),
  R('centru comercial', 'shopping centre', 'mall'), R('prospect, pliant', 'leaflet', 'flyer'), R('mâncare la pachet (pentru prânz)', 'packed lunch', 'bag lunch'),
];
