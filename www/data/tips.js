// „Cum înveți eficient”: regulile de învățare (ce, de ce, cum faci în aplicație). go = ecranul deschis de buton.
export const TIPS = [
  { ic: '📅', t: 'Puțin în fiecare zi', why: 'Același timp împărțit pe mai multe zile dă rezultate mai bune decât o singură sesiune lungă.', how: 'Mai bine 20 de minute zilnic decât două ore duminica. În zilele grele fă doar pasul „Repetă”.' },
  { ic: '🔁', t: 'Întâi repeți, apoi înveți ceva nou', why: 'Repetarea chiar înainte să uiți e momentul în care memoria se întărește cel mai mult.', how: 'Când se adună multe repetări, aplicația reduce singură cuvintele noi. Nu sări peste ele.', go: 'rev', b: 'Repetă acum' },
  { ic: '🧠', t: 'Încearcă să-ți amintești înainte să te uiți', why: 'Efortul de a scoate cuvântul din memorie învață mai mult decât recitirea.', how: 'Spune răspunsul cu voce tare înainte să întorci cartonașul. Dacă ai ghicit, apasă „Greu”, nu „Știu”.' },
  { ic: '🔀', t: 'Amestecă regulile', why: 'Exersezi întâi o regulă separat, apoi amestecată cu altele: așa înveți să ALEGI regula, ca într-o conversație reală.', how: 'După fiecare 2–3 lecții fă o recapitulare mixtă.', go: 'mix', b: 'Recapitulare mixtă' },
  { ic: '⚖️', t: 'Patru părți egale', why: 'Un curs echilibrat împarte timpul cam egal între: înțeles (citit, ascultat), exprimat (vorbit, scris), studiu (gramatică, cuvinte) și fluență.', how: 'Nu face doar cartonașe. Sesiunea zilei include pe rând un text, vorbire și scriere.' },
  { ic: '🗣️', t: 'Vorbește din prima săptămână', why: 'Vorbirea se formează doar vorbind, iar greșelile fac parte din proces.', how: 'Shadowing 5 minute pe zi: asculți propoziția și o repeți imediat, imitând melodia.', go: 'shadow', b: 'Shadowing' },
  { ic: '🎧', t: 'Ascultă înainte să citești', why: 'Engleza nu se citește cum se scrie. Dacă vezi întâi textul, îl pronunți în minte ca în română.', how: 'La fiecare text: ascultă o dată fără text, apoi citește, apoi ascultă din nou.', go: 'text', b: 'Următorul text' },
  { ic: '🧩', t: 'Învață fraze, nu cuvinte izolate', why: 'Nativii combină cuvintele fix: make a decision, heavy rain, wait for someone.', how: 'Notează cuvântul cu prepoziția și perechea lui. Citește mereu ambele exemple de pe cartonaș.', go: 'col', b: 'Colocații' },
  { ic: '🚫', t: 'Nu traduce cuvânt cu cuvânt', why: '„Am 30 de ani” nu e „I have 30 years”, iar „actual” nu înseamnă „actual”.', how: 'Întreabă-te: cum ar spune un englez ideea asta? Exersează capcanele RO→EN.', go: 'traps', b: 'Capcane RO→EN' },
  { ic: '📌', t: 'Fă ceva cu fiecare greșeală', why: 'O greșeală corectată imediat și reluată după câteva zile dispare. Una ignorată devine obicei.', how: 'Citește „Regula pe scurt” după un răspuns greșit, apoi fă antrenamentul țintit.', go: 'target', b: 'Antrenament țintit' },
  { ic: '✍️', t: 'Folosește azi ce ai învățat azi', why: 'Un cuvânt pe care l-ai folosit într-o propoziție a ta se ține minte mult mai ușor.', how: 'Scrie seara 3 propoziții despre ziua ta cu 3 cuvinte noi și cu regula din lecție.', go: 'write', b: 'Teme de scriere' },
  { ic: '♻️', t: 'Refă aceeași sarcină', why: 'A doua oară vorbești sau scrii mai repede și mai corect: așa se construiește fluența.', how: 'Reia după o săptămână același text, aceeași temă de scriere sau același role-play și compară.' },
  { ic: '📖', t: 'Citește ușor, mult și din plăcere', why: 'Textele în care știi aproape toate cuvintele fixează vocabularul fără efort.', how: 'Alege texte cu 📗 peste 95%. Sub 80% e prea greu: revino mai târziu.', go: 'lib', b: 'Biblioteca' },
  { ic: '🎯', t: 'Obiective mici și verificabile', why: '„Vreau să știu engleză” nu se poate bifa. „Pot comanda la restaurant” se poate.', how: 'Folosește obiectivele fiecărui capitol: treci mai departe când le poți face fără ajutor.' },
];
// săptămâna-model (30–60 min/zi)
export const WEEK = [
  ['Luni', 'lecție nouă + exerciții'], ['Marți', 'text: ascultat, apoi citit'], ['Miercuri', 'vorbire: shadowing sau role-play'],
  ['Joi', 'lecție nouă + exersare suplimentară'], ['Vineri', 'scriere: un text scurt'], ['Sâmbătă', 'recapitulare mixtă + test de capitol'], ['Duminică', 'doar repetări și ceva plăcut în engleză'],
];
// ore orientative de studiu ghidat, cumulate (Cambridge English)
export const HOURS = { A1: 95, A2: 190, B1: 375, B2: 550, C1: 750 };
