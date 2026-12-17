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
...PV(`
look up|a căuta (un cuvânt, o informație)|Look up the word in the dictionary.|Caută cuvântul în dicționar.|Look up
look forward to|a aștepta cu nerăbdare|I'm looking forward to the holidays.|Abia aștept vacanța.|looking forward to|După „to” vine substantiv sau -ing: I'm looking forward to seeing you.
give up|a renunța la, a se lăsa de|My dad gave up smoking last year.|Tata s-a lăsat de fumat anul trecut.|gave up|give up + -ing: give up eating sugar.
run out of|a rămâne fără|We've run out of milk.|Am rămas fără lapte.|run out of
get back|a se întoarce (acasă)|What time did you get back last night?|La ce oră te-ai întors aseară?|get back
break down|a se strica (mașina, un aparat)|Our car broke down on the motorway.|Ni s-a stricat mașina pe autostradă.|broke down
call back|a suna înapoi|I'm busy now — can I call you back?|Sunt ocupat acum — te pot suna înapoi?|call you back|Pronumele stă la mijloc: call me back.
put away|a pune la loc, a strânge|Put away your toys, please.|Strânge-ți jucăriile, te rog.|Put away
take out|a scoate; a duce (gunoiul)|I took out some money from the cash machine.|Am scos niște bani de la bancomat.|took out
go on|a continua|Please go on — I'm listening.|Te rog, continuă — te ascult.|go on|go on + -ing: He went on talking.
get on with|a se înțelege cu|Do you get on with your colleagues?|Te înțelegi cu colegii?|get on with|US: get along with.
fall over|a cădea (pe jos)|She fell over and hurt her knee.|A căzut și s-a lovit la genunchi.|fell over
lie down|a se întinde (în pat)|I'm tired — I need to lie down.|Sunt obosit — trebuie să mă întind.|lie down
calm down|a se calma|Calm down — everything is OK.|Calmează-te — totul e în regulă.|Calm down
cheer up|a se înveseli, a înveseli|Cheer up! It's not the end of the world.|Capul sus! Nu e sfârșitul lumii.|Cheer up
work out|a face sport; a rezolva, a-și da seama|I work out at the gym three times a week.|Fac sport la sală de trei ori pe săptămână.|work out|Și: I can't work out the answer. (nu-mi dau seama)
sign up|a se înscrie|I signed up for a cooking class.|M-am înscris la un curs de gătit.|signed up
move in|a se muta (într-o locuință)|Our new neighbours moved in yesterday.|Noii noștri vecini s-au mutat ieri.|moved in
move out|a se muta (dintr-o locuință)|I moved out of my parents' house at twenty.|M-am mutat de la părinți la douăzeci de ani.|moved out
hang up|a închide (telefonul)|Don't hang up! I haven't finished.|Nu închide! N-am terminat.|hang up
switch off|a opri, a închide (un aparat)|Switch off the lights when you leave.|Stinge luminile când pleci.|Switch off|Același sens ca turn off.
get together|a se întâlni, a se aduna|Let's get together next weekend.|Hai să ne vedem weekendul viitor.|get together
show around|a arăta (un loc cuiva), a conduce prin|Can you show me around the office?|Îmi poți arăta biroul?|show me around
take back|a returna (un produs)|I took the shoes back because they were too small.|Am dus pantofii înapoi pentru că erau prea mici.|took the shoes back
drop off|a lăsa (pe cineva undeva, cu mașina)|Can you drop me off at the station?|Mă poți lăsa la gară?|drop me off
go up|a crește (prețuri)|Prices have gone up again.|Prețurile au crescut din nou.|gone up|Opusul: go down.
come round|a veni în vizită (GB; US: come over)|Come round for dinner on Friday!|Vino la cină vineri!|Come round
hold on|a aștepta (puțin)|Hold on, I'll get a pen.|Stai puțin, iau un pix.|Hold on
fill up|a umple (rezervorul, paharul)|I need to fill up the car.|Trebuie să fac plinul la mașină.|fill up
check out|a pleca de la hotel (a elibera camera)|We have to check out before eleven.|Trebuie să eliberăm camera înainte de unsprezece.|check out|Opusul: check in.
turn around|a se întoarce (cu fața)|Turn around and look at me.|Întoarce-te și uită-te la mine.|Turn around|GB și: turn round.
put down|a pune jos|Put down that knife!|Pune jos cuțitul ăla!|Put down
tidy up|a face ordine|Tidy up your room before dinner.|Fă ordine în cameră înainte de cină.|Tidy up
wash up|a spăla vasele (GB)|I'll cook and you can wash up.|Eu gătesc, iar tu speli vasele.|wash up|În SUA wash up = a se spăla pe mâini.
set off|a porni la drum|We set off early in the morning.|Am pornit la drum dis-de-dimineață.|set off
pay back|a da înapoi (bani)|I'll pay you back tomorrow.|Îți dau banii înapoi mâine.|pay you back
join in|a se alătura, a participa|Everyone was singing, so I joined in.|Toată lumea cânta, așa că m-am alăturat.|joined in
go off|a suna (alarma); a se strica (mâncarea)|My alarm went off at six.|Alarma mi-a sunat la șase.|went off
come across|a da peste (din întâmplare)|I came across an old photo of my parents.|Am dat peste o poză veche cu părinții mei.|came across
take part in|a lua parte la|Thirty schools took part in the competition.|Treizeci de școli au participat la concurs.|took part in
`, 'A2'),
...PV(`
bring up|a crește (un copil); a aduce vorba despre|She was brought up by her aunt in Lagos.|A fost crescută de mătușa ei în Lagos.|brought up|Și: Don't bring up politics at dinner. (nu aduce vorba)
fall out|a se certa (și a nu mai vorbi)|I fell out with my neighbour over the parking space.|M-am certat cu vecinul din cauza locului de parcare.|fell out|fall out with somebody.
make up|a se împăca; a inventa|They had a big argument, but they made up the next day.|S-au certat rău, dar s-au împăcat a doua zi.|made up|Și: He made up an excuse. (a inventat o scuză)
break up|a se despărți|Lena and Tom broke up after five years.|Lena și Tom s-au despărțit după cinci ani.|broke up|break up with somebody.
put up with|a suporta, a tolera|I can't put up with this noise any longer.|Nu mai pot suporta zgomotul ăsta.|put up with
look up to|a admira, a respecta|I've always looked up to my older sister.|Mereu am admirat-o pe sora mea mai mare.|looked up to|Opusul: look down on (a disprețui).
look down on|a privi de sus, a disprețui|Don't look down on people with less money.|Nu-i privi de sus pe cei cu mai puțini bani.|look down on
let down|a dezamăgi (pe cineva)|I promised to help, and I won't let you down.|Am promis că te ajut și n-o să te dezamăgesc.|let you down
turn up|a apărea, a veni|Only five people turned up to the meeting.|Doar cinci oameni au venit la ședință.|turned up|Și: Turn up the music. (dă mai tare)
take after|a semăna cu (o rudă)|She takes after her father — they're both stubborn.|Seamănă cu tatăl ei — amândoi sunt încăpățânați.|takes after
get away|a scăpa; a pleca în vacanță|The thieves got away in a red car.|Hoții au scăpat cu o mașină roșie.|got away|Și: We need to get away for a few days.
break into|a pătrunde prin efracție|Someone broke into our garage last night.|Cineva ne-a spart garajul azi-noapte.|broke into
get away with|a scăpa nepedepsit|He cheated in the exam and got away with it.|A copiat la examen și a scăpat nepedepsit.|got away with
carry on|a continua|Carry on — I didn't mean to interrupt.|Continuă — n-am vrut să te întrerup.|Carry on|carry on + -ing: She carried on working.
set up|a înființa; a instala|She set up her own company in 2018.|Și-a înființat propria firmă în 2018.|set up|Și: Can you help me set up the printer?
take over|a prelua (controlul, o firmă)|A big American company took over the business.|O mare companie americană a preluat afacerea.|took over
take on|a angaja; a-și asuma|The restaurant is taking on new staff for the summer.|Restaurantul angajează personal nou pentru vară.|taking on|Și: Don't take on too much work.
turn down|a refuza (o ofertă)|He turned down the job because the salary was too low.|A refuzat jobul pentru că salariul era prea mic.|turned down
point out|a atrage atenția asupra, a sublinia|She pointed out a mistake in my report.|Mi-a atras atenția asupra unei greșeli din raport.|pointed out
come up with|a veni cu (o idee)|We need to come up with a better plan.|Trebuie să venim cu un plan mai bun.|come up with
go through|a trece prin (o perioadă grea); a parcurge|He went through a difficult time after the divorce.|A trecut printr-o perioadă grea după divorț.|went through|Și: Let's go through the report together.
run out|a se termina (o rezervă)|My patience is running out!|Mi se termină răbdarea!|running out|run out OF something: We've run out of time.
cut down on|a reduce (consumul de)|I'm trying to cut down on coffee.|Încerc să reduc cafeaua.|cut down on
take up|a se apuca de (un hobby)|My dad took up painting when he retired.|Tata s-a apucat de pictură când s-a pensionat.|took up
get over|a-și reveni după (o boală, o despărțire)|It took her months to get over the flu.|I-au trebuit luni să-și revină după gripă.|get over
come down with|a se îmbolnăvi de (ceva ușor)|I think I'm coming down with a cold.|Cred că mă ia o răceală.|coming down with
pass out|a leșina|It was so hot that a man passed out on the train.|Era atât de cald că un bărbat a leșinat în tren.|passed out
cut down|a tăia (copaci)|They cut down the old trees to build a car park.|Au tăiat copacii bătrâni ca să construiască o parcare.|cut down
die out|a dispărea (o specie, un obicei)|Many old traditions are dying out.|Multe tradiții vechi dispar.|dying out
use up|a consuma complet|We've used up all the hot water.|Am consumat toată apa caldă.|used up
sort out|a rezolva, a pune în ordine|Don't worry, I'll sort out the problem.|Nu-ți face griji, rezolv eu problema.|sort out
look into|a investiga, a analiza|The police are looking into the robbery.|Poliția investighează jaful.|looking into
drop out|a abandona (școala, un curs)|He dropped out of university after a year.|A abandonat facultatea după un an.|dropped out|drop out OF something.
back up|a face copie de rezervă; a susține|Always back up your work.|Fă mereu copie de rezervă a muncii tale.|back up|Și: My colleagues backed me up. (m-au susținut)
log on|a se conecta (la un sistem)|I can't log on to the company network.|Nu mă pot conecta la rețeaua firmei.|log on|Același sens ca log in.
shut down|a închide (un calculator, o firmă)|Save your work before you shut down the computer.|Salvează-ți munca înainte să închizi calculatorul.|shut down
keep up with|a ține pasul cu|It's hard to keep up with new technology.|E greu să ții pasul cu tehnologia nouă.|keep up with
catch up|a recupera, a ajunge din urmă|I missed a week of classes, so I need to catch up.|Am lipsit o săptămână de la cursuri, așa că trebuie să recuperez.|catch up|Și: Let's meet and catch up! (să ne povestim noutățile)
end up|a ajunge (până la urmă) să|We got lost and ended up in a different town.|Ne-am rătăcit și am ajuns până la urmă în alt oraș.|ended up|end up + -ing: I ended up paying for everyone.
put off|a amâna|Don't put off going to the dentist.|Nu amâna mersul la dentist.|put off|put off + -ing.
`, 'B1'),
...PV(`
come across as|a părea, a da impresia că e|He comes across as arrogant, but he's actually very shy.|Pare arogant, dar de fapt e foarte timid.|comes across as|Diferit de come across (a da peste).
bring about|a provoca, a aduce (o schimbare)|The internet has brought about huge changes in society.|Internetul a adus schimbări uriașe în societate.|brought about
fall through|a eșua, a pica (un plan)|Our plans to buy the house fell through.|Planurile noastre de a cumpăra casa au picat.|fell through
get across|a transmite (o idee)|She found it hard to get her message across.|I-a fost greu să-și transmită mesajul.|get her message across|Separabil: get your point across.
get round to|a ajunge (în sfârșit) să faci ceva|I finally got round to fixing the bike.|Am apucat în sfârșit să repar bicicleta.|got round to|În SUA: get around to.
go along with|a fi de acord cu, a accepta|I went along with the plan, although I had doubts.|Am acceptat planul, deși aveam îndoieli.|went along with
hold back|a(-și) reține, a ascunde (emoții)|She couldn't hold back her tears.|Nu și-a putut reține lacrimile.|hold back
lay off|a disponibiliza (angajați)|The factory laid off two hundred workers.|Fabrica a disponibilizat două sute de muncitori.|laid off
live up to|a fi la înălțimea (așteptărilor)|The film didn't live up to my expectations.|Filmul n-a fost la înălțimea așteptărilor mele.|live up to
make out|a desluși, a distinge|I could just make out a figure in the fog.|Abia am putut desluși o siluetă în ceață.|make out|Și: I can't make out what he's saying.
own up|a recunoaște (o vină)|Nobody owned up to breaking the window.|Nimeni n-a recunoscut că a spart geamul.|owned up|own up TO + -ing.
pull off|a reuși (ceva dificil)|It was a risky plan, but they pulled it off.|A fost un plan riscant, dar au reușit.|pulled it off
put forward|a propune (o idee, un plan)|She put forward an interesting proposal.|A propus o idee interesantă.|put forward
run into|a da peste (cineva); a întâmpina (probleme)|I ran into an old friend at the airport.|Am dat peste un vechi prieten la aeroport.|ran into|Și: We ran into problems with the software.
set back|a întârzia, a da înapoi (un proiect)|The bad weather set the project back by two weeks.|Vremea rea a întârziat proiectul cu două săptămâni.|set the project back
stand out|a ieși în evidență|Her red coat made her stand out in the crowd.|Haina ei roșie a făcut-o să iasă în evidență în mulțime.|stand out
step down|a se retrage (dintr-o funcție)|The CEO stepped down after the scandal.|Directorul general s-a retras după scandal.|stepped down
take in|a înțelege, a asimila; a păcăli|It was a lot of information to take in.|Au fost multe informații de asimilat.|take in|Și: Don't be taken in by his charm. (nu te lăsa păcălit)
talk into|a convinge (pe cineva) să facă ceva|My friend talked me into running a marathon.|Prietenul meu m-a convins să alerg un maraton.|talked me into|Opusul: talk somebody out of something.
talk out of|a convinge (pe cineva) să NU facă ceva|My parents talked me out of leaving university.|Părinții m-au convins să nu abandonez facultatea.|talked me out of
think over|a cântări, a se gândi bine|I need a few days to think it over.|Am nevoie de câteva zile să mă gândesc bine.|think it over
turn out|a se dovedi, a ieși (într-un fel)|The party turned out to be really fun.|Petrecerea s-a dovedit foarte distractivă.|turned out|turn out + to be / that…
wear off|a trece (efectul)|The painkillers are starting to wear off.|Efectul analgezicelor începe să treacă.|wear off
back down|a da înapoi (într-o dispută)|The government refused to back down.|Guvernul a refuzat să dea înapoi.|back down
brush up on|a reîmprospăta (cunoștințe)|I need to brush up on my French before the trip.|Trebuie să-mi reîmprospătez franceza înainte de călătorie.|brush up on
call off|a anula|The match was called off because of the snow.|Meciul a fost anulat din cauza zăpezii.|called off
fall apart|a se destrăma, a se strica|Their marriage fell apart after a few years.|Căsnicia lor s-a destrămat după câțiva ani.|fell apart
get down to|a se apuca serios de|Let's get down to business.|Hai să trecem la treabă.|get down to
give in|a ceda|After hours of arguing, he finally gave in.|După ore de ceartă, a cedat în sfârșit.|gave in
iron out|a rezolva (detalii, probleme mici)|We need to iron out a few problems before the launch.|Trebuie să rezolvăm câteva probleme înainte de lansare.|iron out
kick off|a începe (un meci, un eveniment)|The match kicks off at three.|Meciul începe la trei.|kicks off
opt out|a renunța, a se retrage (dintr-un sistem)|You can opt out of the newsletter at any time.|Te poți dezabona de la newsletter oricând.|opt out|opt out OF something.
play down|a minimaliza|The minister played down the problem.|Ministrul a minimalizat problema.|played down|Opusul: play up (a exagera).
see through|a nu se lăsa păcălit de|I saw through his excuses immediately.|Am înțeles imediat că scuzele lui erau false.|saw through
settle in|a se acomoda|It took the kids a few weeks to settle in at their new school.|Copiilor le-au trebuit câteva săptămâni să se acomodeze la noua școală.|settle in
sum up|a rezuma|To sum up, the project was a success.|Pe scurt, proiectul a fost un succes.|sum up
weigh up|a cântări (avantaje, dezavantaje)|Weigh up the pros and cons before you decide.|Cântărește avantajele și dezavantajele înainte să decizi.|Weigh up
wipe out|a distruge complet, a nimici|The disease wiped out the whole population of frogs.|Boala a nimicit toată populația de broaște.|wiped out
come up against|a se confrunta cu|We came up against a lot of opposition.|Ne-am confruntat cu multă opoziție.|came up against
stick to|a se ține de (un plan, o regulă)|Let's stick to the plan.|Hai să ne ținem de plan.|stick to
`, 'B2'),
...PV(`
account for|a explica; a reprezenta (o proporție)|How do you account for the drop in sales?|Cum explici scăderea vânzărilor?|account for|Și: Women account for 60% of students. (reprezintă)
allude to|a face aluzie la|She alluded to problems in her marriage.|A făcut aluzie la probleme în căsnicie.|alluded to
bank on|a conta pe|Don't bank on getting a pay rise this year.|Nu conta pe o mărire de salariu anul ăsta.|bank on
bear out|a confirma, a susține (o teorie)|The results bear out our theory.|Rezultatele ne confirmă teoria.|bear out
boil down to|a se reduce la, a ține în esență de|It all boils down to money.|Totul se reduce la bani.|boils down to
bow out|a se retrage (elegant)|After forty years on stage, she decided to bow out.|După patruzeci de ani pe scenă, a decis să se retragă.|bow out
brush aside|a da la o parte, a ignora (o obiecție)|The minister brushed aside the criticism.|Ministrul a ignorat criticile.|brushed aside
buckle down|a se apuca serios de treabă|You'll have to buckle down if you want to pass.|Va trebui să te apuci serios de treabă dacă vrei să treci.|buckle down
butt in|a se băga în vorbă|Sorry to butt in, but you're wrong about the date.|Scuze că mă bag, dar greșești data.|butt in
cave in|a ceda (la presiuni); a se prăbuși|The government finally caved in to public pressure.|Guvernul a cedat în cele din urmă presiunii publice.|caved in|Și: The roof caved in. (s-a prăbușit)
chip in|a contribui (cu bani); a interveni|We all chipped in to buy her a present.|Am contribuit toți ca să-i cumpărăm un cadou.|chipped in
crack down on|a lua măsuri dure împotriva|The police are cracking down on {drink-driving|drunk driving}.|Poliția ia măsuri dure împotriva condusului sub influența alcoolului.|cracking down on
dawn on|a-și da seama brusc (it dawned on me)|It suddenly dawned on me that I'd left my passport at home.|Mi-am dat seama brusc că îmi lăsasem pașaportul acasă.|dawned on|Subiectul e lucrul înțeles: It dawned on me that…
delve into|a cerceta în profunzime|The book delves into the history of the city.|Cartea cercetează în profunzime istoria orașului.|delves into
dwell on|a se gândi întruna la (ceva neplăcut)|Try not to dwell on your mistakes.|Încearcă să nu te gândești întruna la greșelile tale.|dwell on
egg on|a îndemna, a instiga|His friends egged him on to jump into the lake.|Prietenii l-au tot îndemnat să sară în lac.|egged him on
factor in|a lua în calcul|Remember to factor in the cost of transport.|Nu uita să iei în calcul costul transportului.|factor in
fend off|a respinge, a ține la distanță|She fended off questions from journalists.|A ținut la distanță întrebările jurnaliștilor.|fended off
flesh out|a dezvolta, a detalia (o idee)|We need to flesh out the plan before the meeting.|Trebuie să detaliem planul înainte de ședință.|flesh out
gloss over|a trece repede peste (ceva neplăcut)|The report glosses over the company's losses.|Raportul trece repede peste pierderile companiei.|glosses over
hinge on|a depinde în totalitate de|Everything hinges on the result of the vote.|Totul depinde de rezultatul votului.|hinges on
lash out|a izbucni (verbal sau fizic) împotriva cuiva|He lashed out at the journalists.|S-a răstit la jurnaliști.|lashed out
mull over|a cântări, a rumega (o idee)|I need some time to mull it over.|Am nevoie de timp să mă gândesc bine.|mull it over
phase out|a elimina treptat|{Petrol|Gas} cars will be phased out by 2035.|Mașinile pe benzină vor fi eliminate treptat până în 2035.|phased out
pore over|a studia cu mare atenție|She spent hours poring over old maps.|A petrecut ore studiind cu atenție hărți vechi.|poring over
rule out|a exclude (o posibilitate)|The police haven't ruled out murder.|Poliția n-a exclus crima.|ruled out
scale back|a reduce (amploarea)|The company has scaled back its plans.|Compania și-a redus planurile.|scaled back
shrug off|a trata cu indiferență, a ignora|She shrugged off the injury and kept playing.|A ignorat accidentarea și a continuat să joace.|shrugged off
single out|a evidenția, a alege (dintr-un grup)|The teacher singled her out for praise.|Profesorul a lăudat-o în mod special.|singled her out
spell out|a explica foarte clar, punct cu punct|Do I have to spell it out for you?|Trebuie să-ți explic literă cu literă?|spell it out
stave off|a amâna, a ține la distanță (un rău)|We ate {biscuits|cookies} to stave off hunger.|Am mâncat biscuiți ca să ne ținem foamea în frâu.|stave off
stem from|a proveni din, a-și avea originea în|Many of his problems stem from his childhood.|Multe dintre problemele lui își au originea în copilărie.|stem from
tie in with|a se lega de, a corespunde cu|Her story doesn't tie in with the evidence.|Povestea ei nu se potrivește cu dovezile.|tie in with
tip off|a da un pont (poliției, cuiva)|Someone tipped off the police about the robbery.|Cineva i-a dat poliției un pont despre jaf.|tipped off
touch on|a atinge (pe scurt) un subiect|The lecture only touched on the issue of cost.|Prelegerea a atins doar în treacăt problema costului.|touched on
usher in|a marca începutul, a inaugura|The internet ushered in a new era.|Internetul a marcat începutul unei noi ere.|ushered in
water down|a dilua, a îndulci (un plan, o lege)|The proposals were watered down after protests.|Propunerile au fost îndulcite după proteste.|watered down
whip up|a stârni (emoții); a pregăti repede (mâncare)|The speech whipped up anger among the crowd.|Discursul a stârnit furie în mulțime.|whipped up|Și: I'll whip up a quick lunch.
bounce back|a-și reveni rapid|The economy bounced back after the crisis.|Economia și-a revenit rapid după criză.|bounced back
drag on|a se prelungi (plictisitor)|The meeting dragged on for hours.|Ședința s-a prelungit ore întregi.|dragged on
`, 'C1'),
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

// ---------------- A2
const M2 = (q, opts, a, ex = '') => M(q, opts, a, ex, 'A2');
MINI.art.push(
  M2('She\'s ___ best student in the class.', ['the', 'a', '–', 'an'], 'the', 'Superlativul are mereu the.'),
  M2('I go to ___ gym three times a week.', ['the', '–', 'a', 'an'], 'the', 'go to the gym, the cinema, the doctor — expresii cu the.'),
  M2('My brother is in ___ hospital. He broke his leg.', ['–', 'the', 'a', 'an'], '–', 'GB: in hospital / at school / in prison (ca pacient, elev) — fără articol. US: in the hospital.'),
  M2('We visited ___ British Museum.', ['the', '–', 'a', 'an'], 'the', 'Muzee, teatre, hoteluri: the.'),
  M2('___ Lake Como is in Italy.', ['–', 'The', 'A', 'An'], '–', 'Lacurile singulare: fără articol. Dar: the Danube, the Atlantic (râuri, oceane).'),
  M2('We sailed across ___ Atlantic.', ['the', '–', 'a', 'an'], 'the', 'Oceane, mări, râuri: the.'),
  M2('___ life is short.', ['–', 'The', 'A', 'An'], '–', 'Noțiuni generale (life, love, music): fără articol.'),
  M2('He plays ___ violin in an orchestra.', ['the', '–', 'a', 'an'], 'the'),
  M2('What ___ awful weather!', ['–', 'an', 'a', 'the'], '–', 'weather e nenumărabil: What awful weather! (fără a/an).'),
  M2('I had ___ amazing time in Spain.', ['an', 'a', 'the', '–'], 'an'),
);
MINI.prep.push(
  M2('I\'ve lived here ___ 2015.', ['since', 'for', 'from'], 'since'),
  M2('She\'s been ill ___ three days.', ['for', 'since', 'during'], 'for'),
  M2('I fell asleep ___ the film.', ['during', 'while', 'for'], 'during', 'during + substantiv; while + propoziție.'),
  M2('We arrived ___ the airport at six.', ['at', 'to', 'in'], 'at', 'arrive at (clădire, loc mic) / arrive in (oraș, țară) — niciodată „arrive to”.'),
  M2('They arrived ___ Paris on Friday.', ['in', 'at', 'to'], 'in'),
  M2('I\'m good ___ {maths|math}.', ['at', 'in', 'on'], 'at', 'good at = bun la.'),
  M2('She\'s afraid ___ dogs.', ['of', 'from', 'by'], 'of'),
  M2('It depends ___ the weather.', ['on', 'of', 'from'], 'on', 'depend ON (nu „of”, ca în română „depinde de”).'),
  M2('I\'m interested ___ history.', ['in', 'for', 'on'], 'in'),
  M2('We talked ___ the problem.', ['about', 'of', 'on'], 'about'),
  M2('Let\'s meet ___ Saturday morning.', ['on', 'in', 'at'], 'on', 'zi + parte a zilei: on Saturday morning.'),
  M2('I\'ll be back ___ an hour.', ['in', 'after', 'for'], 'in', 'in an hour = peste o oră (de acum).'),
);
MINI.adj.push(
  M2('Ordinea corectă:', ['a lovely old wooden house', 'a wooden lovely old house', 'an old lovely wooden house'], 'a lovely old wooden house', 'Părere – vârstă – material.'),
  M2('Ordinea corectă:', ['a small round black table', 'a black small round table', 'a round small black table'], 'a small round black table', 'Mărime – formă – culoare.'),
  M2('Ordinea corectă:', ['a beautiful long silk dress', 'a long beautiful silk dress', 'a silk beautiful long dress'], 'a beautiful long silk dress'),
  M2('Ordinea corectă:', ['an expensive new German car', 'a new expensive German car', 'a German expensive new car'], 'an expensive new German car', 'Părere – vârstă – origine.'),
  M2('Ordinea corectă:', ['a tall young Swedish man', 'a young tall Swedish man', 'a Swedish tall young man'], 'a tall young Swedish man'),
  M2('Ordinea corectă:', ['a nice big blue sleeping bag', 'a big nice blue sleeping bag', 'a blue nice big sleeping bag'], 'a nice big blue sleeping bag', 'Scopul (sleeping) stă lângă substantiv.'),
  M2('Ordinea corectă:', ['two little brown dogs', 'little two brown dogs', 'two brown little dogs'], 'two little brown dogs', 'Numerele vin primele.'),
  M2('Ordinea corectă:', ['the first three days', 'the three first days'], 'the first three days', 'Ordinalul (first) înaintea numărului.'),
  M2('Care e corect?', ['I\'m bored. The film is boring.', 'I\'m boring. The film is bored.'], 'I\'m bored. The film is boring.', '-ed = cum te simți; -ing = ce produce sentimentul.'),
  M2('Care e corect?', ['The news was surprising.', 'The news was surprised.'], 'The news was surprising.'),
);

// ---------------- B1
const M3 = (q, opts, a, ex = '') => M(q, opts, a, ex, 'B1');
MINI.art.push(
  M3('She plays ___ piano beautifully.', ['the', '–', 'a', 'an'], 'the', 'Instrumente muzicale: the piano, the guitar.'),
  M3('He plays ___ tennis every weekend.', ['–', 'the', 'a', 'an'], '–', 'Sporturi: fără articol.'),
  M3('___ rich should pay more tax.', ['The', '–', 'A', 'Some'], 'The', 'the + adjectiv = un grup de oameni: the rich, the poor, the elderly.'),
  M3('My sister is studying ___ medicine.', ['–', 'the', 'a', 'an'], '–', 'Materii, discipline: fără articol.'),
  M3('They live in ___ United States.', ['the', '–', 'a', 'an'], 'the', 'the + țări cu States, Kingdom, Republic: the UK, the USA, the Czech Republic.'),
  M3('We climbed ___ Mount Snowdon.', ['–', 'the', 'a', 'an'], '–', 'Un singur munte: fără articol. Lanțuri: the Alps, the Andes.'),
  M3('It\'s ___ most beautiful city I\'ve ever seen.', ['the', 'a', '–', 'an'], 'the'),
  M3('She goes to ___ church on Sundays.', ['–', 'the', 'a', 'an'], '–', 'go to church / school / bed / work — pentru scopul obișnuit.'),
  M3('I\'ll meet you at ___ church. It\'s next to the bank.', ['the', '–', 'a', 'an'], 'the', 'Clădirea anume, nu scopul ei.'),
  M3('What ___ beautiful day!', ['a', '–', 'the', 'an'], 'a', 'What + a + substantiv numărabil la singular.'),
);
MINI.prep.push(
  M3('I\'m not used ___ getting up so early.', ['to', 'with', 'at'], 'to', 'be used to + -ing.'),
  M3('She succeeded ___ passing the exam.', ['in', 'to', 'at'], 'in'),
  M3('He {apologised|apologized} ___ being late.', ['for', 'about', 'of'], 'for'),
  M3('I\'m responsible ___ the marketing team.', ['for', 'of', 'about'], 'for'),
  M3('We\'re looking forward ___ the holidays.', ['to', 'for', 'at'], 'to'),
  M3('She insisted ___ paying for dinner.', ['on', 'to', 'for'], 'on'),
  M3('He was accused ___ stealing the money.', ['of', 'for', 'about'], 'of'),
  M3('I\'m proud ___ you.', ['of', 'for', 'about'], 'of'),
  M3('Prices have increased ___ ten percent.', ['by', 'with', 'of'], 'by', 'increase BY (cu cât) — nu „with”.'),
  M3('There\'s been an increase ___ crime.', ['in', 'of', 'at'], 'in'),
  M3('We\'ll finish the project ___ Friday. (cel târziu vineri)', ['by', 'until', 'till'], 'by', 'by = cel târziu la; until = până (continuu).'),
  M3('I\'ll wait ___ six o\'clock, then I\'m leaving.', ['until', 'by', 'to'], 'until'),
);
MINI.adj.push(
  M3('Ordinea corectă:', ['a beautiful old Italian leather bag', 'an old beautiful Italian leather bag', 'a leather beautiful old Italian bag'], 'a beautiful old Italian leather bag', 'Părere – vârstă – origine – material.'),
  M3('Ordinea corectă:', ['a huge round wooden table', 'a wooden huge round table', 'a round huge wooden table'], 'a huge round wooden table', 'Mărime – formă – material.'),
  M3('Ordinea corectă:', ['an amazing new Japanese sports car', 'a new amazing Japanese sports car', 'an amazing Japanese new sports car'], 'an amazing new Japanese sports car'),
  M3('Ordinea corectă:', ['a lovely little white cottage', 'a little lovely white cottage', 'a white lovely little cottage'], 'a lovely little white cottage'),
  M3('Care e corect?', ['I was so disappointed with the film.', 'I was so disappointing with the film.'], 'I was so disappointed with the film.'),
  M3('Care e corect?', ['The instructions were confusing.', 'The instructions were confused.'], 'The instructions were confusing.'),
  M3('Care e corect?', ['It was such a long journey.', 'It was so a long journey.'], 'It was such a long journey.', 'such a + adjectiv + substantiv; so + adjectiv.'),
  M3('Care e corect?', ['She\'s not old enough to drive.', 'She\'s not enough old to drive.'], 'She\'s not old enough to drive.', 'enough stă DUPĂ adjectiv.'),
  M3('Care e corect?', ['a ten-minute walk', 'a ten-minutes walk'], 'a ten-minute walk', 'Adjectivele compuse cu număr nu au plural.'),
  M3('Care e corect?', ['He\'s the least patient person I know.', 'He\'s the less patient person I know.'], 'He\'s the least patient person I know.'),
);

// ---------------- B2
const M4 = (q, opts, a, ex = '') => M(q, opts, a, ex, 'B2');
MINI.art.push(
  M4('___ unemployed often find it hard to get a loan.', ['The', '–', 'An', 'A'], 'The', 'the + adjectiv = grup de oameni.'),
  M4('___ life is too short to worry about small things.', ['–', 'The', 'A', 'An'], '–', 'Concept abstract, în general: fără articol.'),
  M4('___ life of a soldier is very hard.', ['The', '–', 'A', 'An'], 'The', 'Specific (of…): the.'),
  M4('She gave me ___ excellent advice.', ['–', 'an', 'a', 'the'], '–', 'advice e nenumărabil.'),
  M4('___ computer has changed the way we work.', ['The', '–', 'A', 'An'], 'The', 'Invenția ca întreg: the + singular.'),
  M4('He was elected ___ president in 2020.', ['–', 'the', 'a', 'an'], '–', 'Funcție unică după elect/appoint: fără articol.'),
  M4('I\'ve been studying English for ___ hour and a half.', ['an', 'a', 'the', '–'], 'an'),
  M4('She plays ___ violin in an orchestra.', ['the', '–', 'a', 'an'], 'the'),
  M4('We stayed at ___ Hilton in Prague.', ['the', '–', 'a', 'an'], 'the', 'Hoteluri, muzee, teatre: the.'),
  M4('They sailed across ___ Pacific.', ['the', '–', 'a', 'an'], 'the', 'Oceane, mări, râuri: the.'),
);
MINI.prep.push(
  M4('She has a talent ___ languages.', ['for', 'in', 'of'], 'for'),
  M4('There\'s no point ___ waiting any longer.', ['in', 'of', 'to'], 'in', 'There\'s no point in + -ing.'),
  M4('He takes pride ___ his work.', ['in', 'of', 'on'], 'in', 'take pride IN, dar be proud OF.'),
  M4('The decision is ___ the manager.', ['up to', 'up for', 'on to'], 'up to', 'It\'s up to you = depinde de tine.'),
  M4('I\'m not familiar ___ this software.', ['with', 'to', 'of'], 'with'),
  M4('She objected ___ being treated like a child.', ['to', 'for', 'against'], 'to', 'object to + -ing.'),
  M4('We have no alternative ___ {cancelling|canceling} the trip.', ['but', 'than', 'to'], 'but'),
  M4('The book is based ___ a true story.', ['on', 'in', 'of'], 'on'),
  M4('He was sentenced ___ ten years in prison.', ['to', 'for', 'at'], 'to'),
  M4('There has been a rise ___ unemployment.', ['in', 'of', 'at'], 'in'),
  M4('Prices rose ___ 5% last year.', ['by', 'with', 'of'], 'by'),
  M4('I came ___ an old photo while I was tidying up.', ['across', 'over', 'into'], 'across'),
);
MINI.adj.push(
  M4('Care e corect?', ['It\'s by far the best restaurant in town.', 'It\'s by far best restaurant in town.', 'It\'s far the best restaurant in town.'], 'It\'s by far the best restaurant in town.'),
  M4('Care e corect?', ['The flat is twice as big as ours.', 'The flat is twice bigger as ours.', 'The flat is two times as bigger as ours.'], 'The flat is twice as big as ours.'),
  M4('Care e corect?', ['The more I read, the better I get.', 'More I read, more better I get.', 'The more I read, the more better I get.'], 'The more I read, the better I get.'),
  M4('Care e corect?', ['It\'s getting harder and harder.', 'It\'s getting more hard and hard.', 'It\'s getting hard and harder.'], 'It\'s getting harder and harder.'),
  M4('Ordinea corectă:', ['a stunning eighteenth-century stone castle', 'an eighteenth-century stunning stone castle', 'a stone stunning eighteenth-century castle'], 'a stunning eighteenth-century stone castle', 'Părere – vârstă – material.'),
  M4('Ordinea corectă:', ['a pair of elegant long black leather boots', 'a pair of long elegant black leather boots', 'a pair of black elegant long leather boots'], 'a pair of elegant long black leather boots', 'Părere – mărime – culoare – material.'),
  M4('Care e corect?', ['She\'s nowhere near as experienced as him.', 'She\'s nowhere near experienced as him.', 'She\'s nowhere as near experienced than him.'], 'She\'s nowhere near as experienced as him.'),
  M4('Care e corect?', ['It\'s a highly successful company.', 'It\'s a high successful company.', 'It\'s a highly success company.'], 'It\'s a highly successful company.', 'highly = foarte (cu adjective ca successful, likely, recommended).'),
  M4('Care e corect?', ['I was utterly exhausted.', 'I was very exhausted utterly.', 'I was utter exhausted.'], 'I was utterly exhausted.', 'Adjective extreme (exhausted, amazing) merg cu absolutely / utterly, nu cu very.'),
  M4('Care e corect?', ['The test was absolutely impossible.', 'The test was very impossible.', 'The test was a bit impossible.'], 'The test was absolutely impossible.'),
);


// ---------------- C1
const M5 = (q, opts, a, ex = '') => M(q, opts, a, ex, 'C1');
MINI.art.push(
  M5('She was appointed ___ head of the department.', ['–', 'the', 'a', 'an'], '–', 'După appoint/elect/name, funcția unică nu are articol.'),
  M5('___ more you {practise|practice}, ___ easier it gets.', ['The / the', '– / –', 'A / the', 'The / –'], 'The / the', 'the + comparativ …, the + comparativ.'),
  M5('He was ___ honest man, ___ quality that is rare in politics.', ['an / a', 'a / a', 'an / the', '– / a'], 'an / a', 'Apoziție: „o calitate” → a quality.'),
  M5('___ Smiths have invited us to dinner.', ['The', '–', 'A', 'An'], 'The', 'Familia: the + nume la plural.'),
  M5('I\'ve got ___ terrible headache.', ['a', '–', 'the', 'an'], 'a', 'a headache, a cold, a sore throat; dar: flu (fără articol, des).'),
  M5('Is there ___ Mr Patel here?', ['a', 'the', '–', 'an'], 'a', '„Un oarecare domn Patel” (pe care nu-l cunoaștem).'),
  M5('She\'s studying ___ history of ___ Roman Empire.', ['the / the', '– / the', 'the / –', '– / –'], 'the / the'),
  M5('___ violence is never the answer.', ['–', 'The', 'A', 'An'], '–', 'Concept abstract în general.'),
  M5('It was ___ sheer luck that we found it.', ['–', 'a', 'the', 'an'], '–', 'sheer luck — nenumărabil.'),
  M5('He went to ___ prison to visit his brother. (în vizită, nu ca deținut)', ['the', '–', 'a', 'an'], 'the', 'go to prison = ca deținut; go to the prison = ca vizitator.'),
);
MINI.prep.push(
  M5('There\'s been a sharp decline ___ the number of visitors.', ['in', 'of', 'at'], 'in'),
  M5('The decision was taken ___ the grounds that it was too expensive.', ['on', 'in', 'for'], 'on'),
  M5('Your success will depend ___ large part on your attitude.', ['in', 'on', 'at'], 'in', 'in large part = în mare parte.'),
  M5('She is widely regarded ___ the best in her field.', ['as', 'like', 'for'], 'as'),
  M5('He was acquitted ___ all charges.', ['of', 'from', 'for'], 'of'),
  M5('The project is ___ risk of being {cancelled|canceled}.', ['at', 'in', 'on'], 'at', 'at risk of + -ing.'),
  M5('The new law came ___ force in January.', ['into', 'in', 'to'], 'into', 'come into force = a intra în vigoare.'),
  M5('She has an aptitude ___ languages.', ['for', 'in', 'to'], 'for'),
  M5('The changes are ___ line with the new regulations.', ['in', 'on', 'at'], 'in', 'in line with = în conformitate cu.'),
  M5('There is a growing demand ___ renewable energy.', ['for', 'of', 'on'], 'for'),
  M5('He was charged ___ fraud.', ['with', 'of', 'for'], 'with', 'charge somebody WITH; accuse somebody OF.'),
  M5('The plan is ___ no means perfect.', ['by', 'in', 'on'], 'by'),
);
MINI.adj.push(
  M5('Care e corect?', ['She\'s every bit as talented as her sister.', 'She\'s every bit so talented as her sister.', 'She\'s each bit as talented than her sister.'], 'She\'s every bit as talented as her sister.'),
  M5('Care e corect?', ['It was all the more impressive because he was injured.', 'It was all more impressive because he was injured.', 'It was the all more impressive because he was injured.'], 'It was all the more impressive because he was injured.'),
  M5('Care e corect?', ['The sequel is nowhere near as good as the original.', 'The sequel is nowhere near good as the original.', 'The sequel is anywhere near as good than the original.'], 'The sequel is nowhere near as good as the original.'),
  M5('Ordinea corectă:', ['a fascinating little-known nineteenth-century French novel', 'a French little-known fascinating nineteenth-century novel', 'a nineteenth-century fascinating French little-known novel'], 'a fascinating little-known nineteenth-century French novel', 'Părere – (descriere) – vârstă – origine.'),
  M5('Care e corect?', ['It\'s a highly unlikely scenario.', 'It\'s a strongly unlikely scenario.', 'It\'s a heavily unlikely scenario.'], 'It\'s a highly unlikely scenario.', 'Colocație: highly unlikely.'),
  M5('Care e corect?', ['I was bitterly disappointed.', 'I was heavily disappointed.', 'I was strongly disappointed.'], 'I was bitterly disappointed.'),
  M5('Care e corect?', ['The people involved were interviewed.', 'The involved people were interviewed.'], 'The people involved were interviewed.', 'Unele adjective stau DUPĂ substantiv: the people involved/concerned, the members present.'),
  M5('Care e corect?', ['Is there anything interesting in the paper?', 'Is there interesting anything in the paper?'], 'Is there anything interesting in the paper?', 'something/anything/nothing + adjectiv.'),
  M5('Care e corect?', ['She looked as though she had seen a ghost.', 'She looked as though she has seen a ghost.', 'She looked like as she had seen a ghost.'], 'She looked as though she had seen a ghost.'),
  M5('Care e corect?', ['He\'s considerably more experienced than me.', 'He\'s considerable more experienced than me.', 'He\'s very more experienced than me.'], 'He\'s considerably more experienced than me.'),
);
