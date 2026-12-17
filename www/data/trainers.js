// Antrenori specifici englezei: phrasal verbs + mini-antrenori (articole, prepoziții, ordinea adjectivelor).
// PHRASAL: { verb, part (particula de ales), ro, ex, exRo, hl (fragmentul din ex care conține particula), note, level }
const PV = (text, level) => text.trim().split('\n').map((l) => {
  const [vp, ro, ex, exRo, hl, note = ''] = l.split(/\|(?![^{}]*\})/).map((x) => x.trim());
  const [verb, ...rest] = vp.split(' ');
  return { verb, part: rest.join(' '), ro, ex, exRo, hl, note, level };
});

export const PHRASAL = [
...PV(`
get up|a se trezi, a se da jos din pat|I get up at seven every day.|Mă trezesc la șapte în fiecare zi.|get up|wake up = a se trezi; get up = a se ridica din pat.
wake up|a se trezi|I usually wake up before my alarm.|De obicei mă trezesc înainte de alarmă.|wake up
sit down|a se așeza|Please sit down.|Vă rog, luați loc.|sit down
stand up|a se ridica în picioare|Stand up, please.|Ridicați-vă, vă rog.|Stand up
come in|a intra|Come in! The door is open.|Intră! Ușa e deschisă.|Come in
go out|a ieși (în oraș)|We go out on Friday evenings.|Ieșim în oraș vineri seara.|go out
come back|a se întoarce (aici)|Come back soon!|Întoarce-te curând!|Come back
go back|a se întoarce (acolo)|I want to go back to Italy.|Vreau să mă întorc în Italia.|go back
turn on|a porni (un aparat)|Can you turn on the light?|Poți aprinde lumina?|turn on|Opusul: turn off.
turn off|a opri (un aparat)|Turn off your phone, please.|Închideți telefonul, vă rog.|Turn off
put on|a(-și) pune (haine)|Put on your coat, it's cold.|Pune-ți haina, e frig.|Put on
take off|a(-și) scoate (haine); a decola|Take off your shoes, please.|Descălțați-vă, vă rog.|Take off|Și: The plane takes off at six. (decolează)
try on|a proba (haine)|Can I try on this jacket?|Pot să probez geaca asta?|try on
look at|a se uita la|Look at this photo!|Uită-te la poza asta!|Look at
look for|a căuta|I'm looking for my keys.|Îmi caut cheile.|looking for|look for = a căuta; find = a găsi.
listen to|a asculta|I listen to music on the bus.|Ascult muzică în autobuz.|listen to|În engleză: listen TO something.
wait for|a aștepta (pe cineva / ceva)|We're waiting for the bus.|Așteptăm autobuzul.|waiting for
get on|a urca (în autobuz, tren)|Get on the bus here.|Urcă în autobuz aici.|Get on|Pentru mașină/taxi: get in.
get off|a coborî (din autobuz, tren)|Get off at the next stop.|Coboară la următoarea stație.|Get off|Pentru mașină/taxi: get out.
get in|a urca (în mașină)|Get in the car, we're late!|Urcă în mașină, am întârziat!|Get in
get out|a coborî (din mașină); a ieși|Get out of the taxi carefully.|Coboară din taxi cu grijă.|Get out
come on|haide! (încurajare)|Come on, you can do it!|Haide, poți s-o faci!|Come on
hurry up|a se grăbi|Hurry up! The train is leaving.|Grăbește-te! Pleacă trenul.|Hurry up
slow down|a încetini|Slow down, please — you're driving too fast.|Încetinește, te rog — conduci prea repede.|Slow down
write down|a nota|Write down my phone number.|Notează-ți numărul meu de telefon.|Write down
pick up|a ridica, a lua (de jos / pe cineva)|Can you pick me up at the station?|Poți să mă iei de la gară?|pick me up
fill in|a completa (un formular)|Fill in this form, please.|Completați formularul acesta, vă rog.|Fill in|În SUA se spune și fill out.
log in|a se autentifica|Log in with your email and password.|Autentifică-te cu e-mailul și parola.|Log in
log out|a se deconecta|Don't forget to log out.|Nu uita să te deconectezi.|log out
go away|a pleca (de undeva)|Go away! I'm busy.|Pleacă! Sunt ocupat.|Go away
grow up|a crește (a deveni adult)|I grew up in a small village.|Am crescut într-un sat mic.|grew up
give back|a da înapoi|Can you give back my pen?|Îmi dai înapoi pixul?|give back
look after|a avea grijă de|My mum looks after my kids on Mondays.|Mama are grijă de copiii mei lunea.|looks after
clean up|a face curat|Let's clean up the kitchen.|Hai să facem curat în bucătărie.|clean up
turn up|a da mai tare (volumul)|Can you turn up the music?|Poți da muzica mai tare?|turn up|Opusul: turn down.
turn down|a da mai încet (volumul)|Please turn down the TV.|Te rog, dă televizorul mai încet.|turn down
throw away|a arunca (la gunoi)|Don't throw away that box.|Nu arunca cutia aia.|throw away
check in|a face check-in (hotel, aeroport)|We check in at the hotel at two.|Ne cazăm la hotel la două.|check in
find out|a afla|I want to find out the train times.|Vreau să aflu orele trenurilor.|find out
eat out|a mânca în oraș|We eat out every Saturday.|Mâncăm în oraș în fiecare sâmbătă.|eat out
`, 'A1'),
];

// Mini-antrenori: exerciții (t: 'mc' sau 'type'), cu nivel.
const M = (q, opts, a, ex = '', level = 'A1') => ({ t: 'mc', q, opts, a: [a], ex, level });

export const MINI = {
  // a / an / the / – (fără articol)
  art: [
    M('I\'m ___ architect.', ['an', 'a', 'the', '–'], 'an', 'Meseria cere a/an; architect începe cu sunet vocalic.'),
    M('She\'s ___ nurse.', ['a', 'an', 'the', '–'], 'a'),
    M('It takes ___ hour.', ['an', 'a', 'the', '–'], 'an', 'h mut: an hour.'),
    M('He studies at ___ university in Boston.', ['a', 'an', 'the', '–'], 'a', 'university = „iu-” → a.'),
    M('I love ___ chocolate.', ['–', 'the', 'a', 'an'], '–', 'În general, nenumărabil → fără articol.'),
    M('___ dogs are friendly animals.', ['–', 'The', 'A', 'An'], '–', 'Generalizare la plural → fără articol.'),
    M('Can you close ___ window, please?', ['the', 'a', 'an', '–'], 'the', 'Fereastra anume, pe care o știm amândoi.'),
    M('___ moon is very bright tonight.', ['The', 'A', '–', 'An'], 'The', 'Lucru unic.'),
    M('We have ___ dinner at eight.', ['–', 'a', 'the', 'an'], '–', 'Mesele: fără articol.'),
    M('She plays ___ tennis.', ['–', 'the', 'a', 'an'], '–', 'Sporturi: fără articol.'),
    M('He plays ___ piano.', ['the', '–', 'a', 'an'], 'the', 'Instrumente muzicale: the (play the guitar).'),
    M('I go to work by ___ bus.', ['–', 'the', 'a', 'an'], '–', 'by bus, by car — fără articol.'),
    M('I saw ___ good film yesterday. ___ film was French.', ['a / The', 'the / A', 'a / A', '– / The'], 'a / The', 'Prima mențiune a, apoi the.'),
    M('My sister lives in ___ United States.', ['the', '–', 'a', 'an'], 'the', 'the United States, the UK — țări cu „states/kingdom”.'),
    M('My cousin lives in ___ Canada.', ['–', 'the', 'a', 'an'], '–', 'Majoritatea țărilor: fără articol.'),
    M('I\'m at ___ home.', ['–', 'the', 'a', 'an'], '–', 'at home, at work — expresii fixe.'),
    M('It\'s ___ easy question.', ['an', 'a', 'the', '–'], 'an'),
    M('I speak ___ English.', ['–', 'the', 'an', 'a'], '–', 'Limbile: fără articol.'),
    M('What ___ beautiful day!', ['a', 'the', '–', 'an'], 'a', 'What a…! (exclamație)'),
    M('He\'s ___ honest man.', ['an', 'a', 'the', '–'], 'an', 'h mut în honest.'),
  ],
  // in / on / at (timp și loc)
  prep: [
    M('The meeting is ___ 10 o\'clock.', ['at', 'on', 'in'], 'at'),
    M('I was born ___ 1999.', ['in', 'on', 'at'], 'in'),
    M('See you ___ Tuesday.', ['on', 'in', 'at'], 'on'),
    M('We go skiing ___ winter.', ['in', 'on', 'at'], 'in'),
    M('I read ___ night.', ['at', 'in', 'on'], 'at'),
    M('She works ___ the morning.', ['in', 'on', 'at'], 'in'),
    M('My birthday is ___ 2 July.', ['on', 'in', 'at'], 'on'),
    M('The shops are closed ___ Christmas Day.', ['on', 'at', 'in'], 'on', 'O zi anume (Christmas Day) → on; perioada (at Christmas) → at.'),
    M('I live ___ Madrid.', ['in', 'at', 'on'], 'in'),
    M('The picture is ___ the wall.', ['on', 'in', 'at'], 'on'),
    M('He\'s ___ work now.', ['at', 'in', 'on'], 'at'),
    M('The milk is ___ the fridge.', ['in', 'on', 'at'], 'in'),
    M('Let\'s meet ___ the bus stop.', ['at', 'in', 'on'], 'at'),
    M('She\'s ___ the train to Leeds.', ['on', 'in', 'at'], 'on'),
    M('He\'s waiting ___ the car.', ['in', 'on', 'at'], 'in', 'în mașină/taxi: in.'),
    M('My office is ___ the fifth floor.', ['on', 'in', 'at'], 'on'),
    M('The children are ___ school.', ['at', 'in', 'on'], 'at'),
    M('I\'ll call you ___ the weekend. (GB)', ['at', 'in', 'on'], 'at', 'GB: at the weekend · US: on the weekend.'),
    M('We arrived ___ London ___ Monday.', ['in / on', 'at / in', 'on / at'], 'in / on'),
    M('The film starts ___ 8 p.m. ___ Friday.', ['at / on', 'on / at', 'in / on'], 'at / on'),
  ],
  // ordinea adjectivelor: părere – mărime – vârstă – formă – culoare – origine – material – scop + substantiv
  adj: [
    M('Ordinea corectă:', ['a big black dog', 'a black big dog'], 'a big black dog', 'Mărime înainte de culoare.'),
    M('Ordinea corectă:', ['a beautiful old house', 'an old beautiful house'], 'a beautiful old house', 'Părerea vine prima.'),
    M('Ordinea corectă:', ['a small Italian car', 'an Italian small car'], 'a small Italian car', 'Mărime înainte de origine.'),
    M('Ordinea corectă:', ['a red cotton shirt', 'a cotton red shirt'], 'a red cotton shirt', 'Culoare înainte de material.'),
    M('Ordinea corectă:', ['a nice new jacket', 'a new nice jacket'], 'a nice new jacket', 'Părere înainte de vârstă.'),
    M('Ordinea corectă:', ['long brown hair', 'brown long hair'], 'long brown hair', 'Mărime/lungime înainte de culoare.'),
    M('Ordinea corectă:', ['a lovely little café', 'a little lovely café'], 'a lovely little café', 'Părere, apoi mărime.'),
    M('Ordinea corectă:', ['an old wooden table', 'a wooden old table'], 'an old wooden table', 'Vârstă înainte de material.'),
    M('Ordinea corectă:', ['a big round table', 'a round big table'], 'a big round table', 'Mărime înainte de formă.'),
    M('Ordinea corectă:', ['a young Japanese woman', 'a Japanese young woman'], 'a young Japanese woman', 'Vârstă înainte de origine.'),
    M('Ordinea corectă:', ['a white plastic bag', 'a plastic white bag'], 'a white plastic bag'),
    M('Ordinea corectă:', ['delicious French food', 'French delicious food'], 'delicious French food'),
    M('Unde stă adjectivul în engleză?', ['înaintea substantivului: a red car', 'după substantiv: a car red'], 'înaintea substantivului: a red car', 'Spre deosebire de română („o mașină roșie”), adjectivul stă înainte.'),
    M('Adjectivele au plural în engleză?', ['nu: big cars', 'da: bigs cars'], 'nu: big cars', 'Adjectivul nu se schimbă niciodată după număr sau gen.'),
  ],
};
