// Verbe neregulate (pe grupuri de tipar) + verbe regulate pentru exersarea timpurilor.
// forma de bază|traducere|Past Simple|Past Participle|nivel|grup|-ing (doar dacă e neregulat la scriere)
// Variante: „/” = ambele corecte (learnt/learned); {GB|US} = după engleza aleasă. Câmpuri goale la verbele regulate = se calculează (-ed).
export const GROUPS = [
  { id: 'uni', title: 'Cele mai importante (forme unice)', pat: 'be – was/were – been · go – went – gone · do – did – done', tip: 'Nu urmează niciun tipar — se învață primele, pe de rost. Apar în aproape orice propoziție.' },
  { id: 'aaa', title: 'A – A – A (aceeași formă)', pat: 'cut – cut – cut', tip: 'Cele mai ușoare: nu se schimbă deloc. Atenție la read: se scrie la fel, dar la trecut se pronunță /red/.' },
  { id: 'ought', title: '-ought / -aught', pat: 'buy – bought – bought', tip: 'Past și participiul sunt identice și se termină în -ought sau -aught (pronunțat la fel: /ɔːt/).' },
  { id: 'ee-e', title: 'Vocala se scurtează (+ -t / -d)', pat: 'keep – kept – kept', tip: 'ee / ea devine e scurt: sleep – slept, meet – met, leave – left, mean – meant.' },
  { id: 'd-t', title: '-d devine -t', pat: 'send – sent – sent', tip: 'Verbele în -nd / -ld schimbă d în t: spend – spent, build – built.' },
  { id: 'abb', title: 'A – B – B (alte verbe)', pat: 'make – made – made', tip: 'Past Simple și Past Participle sunt identice — înveți o singură formă nouă.' },
  { id: 'i-a-u', title: 'i – a – u', pat: 'drink – drank – drunk', tip: 'i la prezent, a la trecut, u la participiu. Nu confunda: I drank (ieri) / I have drunk (Present Perfect).' },
  { id: 'aba', title: 'A – B – A', pat: 'come – came – come', tip: 'Participiul e identic cu forma de bază: run – ran – run, become – became – become.' },
  { id: 'ow-own', title: '-ew / -own', pat: 'know – knew – known', tip: 'Trecutul în -ew, participiul în -own / -awn: grow – grew – grown, draw – drew – drawn.' },
  { id: 'en', title: 'A – B – C cu -en', pat: 'write – wrote – written', tip: 'Participiul se termină în -en / -n: speak – spoke – spoken, take – took – taken, eat – ate – eaten.' },
  { id: 'ore-orn', title: '-ore / -orn', pat: 'wear – wore – worn', tip: 'Un grup mic și regulat: tear – tore – torn, swear – swore – sworn.' },
  { id: 'dual', title: 'Două forme corecte', pat: 'learn – learned / learnt', tip: 'În engleza britanică apar și formele în -t (learnt, dreamt, burnt); americanii folosesc de obicei -ed. Ambele sunt corecte.' },
  { id: 'ed-n', title: '-ed, participiu cu -n', pat: 'prove – proved – proved / proven', tip: 'Past Simple e regulat (-ed), dar la participiu apare și forma în -n, folosită des ca adjectiv: a swollen ankle, a proven method.' },
  { id: 'pref', title: 'Verbe derivate și compuse', pat: 'take – took – taken → overtake – overtook – overtaken', tip: 'Se conjugă exact ca verbul de la final: write → rewrite, understand → misunderstand, sit → babysit. Dacă știi verbul de bază, le știi și pe acestea.' },
  { id: 'rar', title: 'Rare, literare sau vechi', pat: 'smite – smote – smitten', tip: 'Le întâlnești în cărți, în Biblie sau în expresii (smitten with love, laden with gifts). E destul să le recunoști.' },
];

export default `
# forme unice
be|a fi|was/were|been|A1|uni|being
go|a merge|went|gone|A1|uni
do|a face|did|done|A1|uni
lie|a sta întins|lay|lain|B2|uni|lying
# A – A – A
cut|a tăia|cut|cut|A1|aaa
put|a pune|put|put|A1|aaa
read|a citi|read|read|A1|aaa
cost|a costa|cost|cost|A1|aaa
let|a lăsa, a permite|let|let|A2|aaa
hit|a lovi|hit|hit|A2|aaa
hurt|a durea, a răni|hurt|hurt|A2|aaa
shut|a închide|shut|shut|A2|aaa
set|a stabili, a seta|set|set|A2|aaa
quit|a renunța, a ieși din|quit|quit|B1|aaa|quitting
spread|a (se) răspândi, a întinde|spread|spread|B1|aaa
split|a împărți, a despărți|split|split|B1|aaa
upset|a supăra|upset|upset|B1|aaa|upsetting
fit|a se potrivi|fit/fitted|fit/fitted|B1|aaa
bet|a paria|bet|bet|B2|aaa
cast|a arunca, a distribui (roluri)|cast|cast|B2|aaa
burst|a izbucni, a se sparge|burst|burst|B2|aaa
broadcast|a transmite (radio, TV)|broadcast|broadcast|B2|aaa
forecast|a prognoza|forecast|forecast|B2|aaa
reset|a reseta|reset|reset|A2|aaa|resetting
knit|a tricota|knitted/knit|knitted/knit|B1|aaa
bid|a licita, a oferi un preț (bid – bid); a ura, a porunci (formal: bade – bidden)|bid/bade|bid/bidden|B2|aaa
input|a introduce (date)|input/inputted|input/inputted|B2|aaa|inputting
rid|a scăpa, a elibera (de ceva)|rid|rid|B2|aaa
shed|a pierde (frunze, blană), a vărsa (lacrimi)|shed|shed|B2|aaa
sweat|a transpira|sweated/sweat|sweated/sweat|B2|aaa
wet|a uda|wet/wetted|wet/wetted|B2|aaa
beset|a copleși, a asalta (cu probleme)|beset|beset|C1|aaa|besetting
bust|a sparge, a strica (informal)|busted/bust|busted/bust|C1|aaa
offset|a compensa|offset|offset|C1|aaa|offsetting
slit|a tăia (o deschizătură îngustă), a cresta|slit|slit|C1|aaa
sublet|a subînchiria|sublet|sublet|C1|aaa|subletting
thrust|a împinge cu forță, a înfige|thrust|thrust|C1|aaa
wed|a se căsători (literar, în ziare)|wed/wedded|wed/wedded|C1|aaa
# -ought / -aught
buy|a cumpăra|bought|bought|A1|ought
bring|a aduce|brought|brought|A1|ought
think|a gândi, a crede|thought|thought|A1|ought
teach|a preda, a învăța pe cineva|taught|taught|A1|ought
catch|a prinde|caught|caught|A2|ought
fight|a lupta, a se certa|fought|fought|A2|ought
seek|a căuta (formal)|sought|sought|B2|ought
# vocala se scurtează
sleep|a dormi|slept|slept|A1|ee-e
feel|a (se) simți|felt|felt|A1|ee-e
meet|a (se) întâlni, a cunoaște|met|met|A1|ee-e
leave|a pleca, a lăsa|left|left|A1|ee-e
mean|a însemna|meant|meant|A1|ee-e
keep|a păstra, a ține|kept|kept|A2|ee-e
feed|a hrăni|fed|fed|A2|ee-e
lead|a conduce, a duce|led|led|B1|ee-e
sweep|a mătura|swept|swept|B1|ee-e
bleed|a sângera|bled|bled|B1|ee-e
deal|a se ocupa (de), a împărți|dealt|dealt|B2|ee-e
flee|a fugi (de pericol)|fled|fled|B2|ee-e
weep|a plânge (literar)|wept|wept|B2|ee-e
creep|a se furișa|crept|crept|B2|ee-e
kneel|a îngenunchea|knelt/kneeled|knelt/kneeled|B2|ee-e
speed|a goni, a accelera|sped/speeded|sped/speeded|B2|ee-e
breed|a se înmulți; a crește (animale)|bred|bred|B2|ee-e
# -d → -t
send|a trimite|sent|sent|A1|d-t
spend|a cheltui, a petrece (timp)|spent|spent|A1|d-t
lend|a împrumuta (cuiva)|lent|lent|A2|d-t
build|a construi|built|built|A2|d-t
bend|a (se) îndoi, a se apleca|bent|bent|B1|d-t
# A – B – B
have|a avea|had|had|A1|abb|having
make|a face, a fabrica|made|made|A1|abb
say|a spune, a zice|said|said|A1|abb
pay|a plăti|paid|paid|A1|abb
hear|a auzi|heard|heard|A1|abb
sell|a vinde|sold|sold|A1|abb
tell|a spune (cuiva), a povesti|told|told|A1|abb
find|a găsi|found|found|A1|abb
stand|a sta în picioare|stood|stood|A1|abb
understand|a înțelege|understood|understood|A1|abb
sit|a sta jos, a se așeza|sat|sat|A1|abb
lose|a pierde|lost|lost|A1|abb
get|a primi, a obține, a ajunge|got|{got|gotten}|A1|abb
win|a câștiga|won|won|A1|abb
hold|a ține (în mână)|held|held|A2|abb
light|a aprinde|lit/lighted|lit/lighted|A2|abb
shoot|a trage (cu arma), a filma|shot|shot|B1|abb
stick|a lipi, a înfige|stuck|stuck|B1|abb
hang|a atârna, a agăța|hung|hung|B1|abb
dig|a săpa|dug|dug|B1|abb
lay|a pune, a așeza (ceva)|laid|laid|B1|abb
shine|a străluci|shone|shone|B1|abb
slide|a aluneca, a glisa|slid|slid|B2|abb
spin|a (se) învârti|spun|spun|B2|abb
swing|a (se) legăna|swung|swung|B2|abb
strike|a lovi, a face grevă|struck|struck|B2|abb
sting|a înțepa|stung|stung|B2|abb
wind|a răsuci, a întoarce (ceasul)|wound|wound|B2|abb
babysit|a avea grijă de copii|babysat|babysat|B1|abb|babysitting
bind|a lega|bound|bound|B2|abb
cling|a se agăța, a se ține strâns|clung|clung|B2|abb
grind|a măcina, a râșni|ground|ground|B2|abb
spit|a scuipa|{spat|spit/spat}|{spat|spit/spat}|B2|abb
string|a înșira (pe ață), a pune corzi|strung|strung|C1|abb
fling|a azvârli|flung|flung|C1|abb
sling|a arunca, a atârna (pe umăr)|slung|slung|C1|abb
slink|a se strecura, a se furișa|slunk|slunk|C1|abb
wring|a stoarce (rufe), a frânge (mâinile)|wrung|wrung|C1|abb
# i – a – u
begin|a începe|began|begun|A1|i-a-u|beginning
drink|a bea|drank|drunk|A1|i-a-u
sing|a cânta (cu vocea)|sang|sung|A1|i-a-u
swim|a înota|swam|swum|A1|i-a-u
ring|a suna|rang|rung|A2|i-a-u
sink|a se scufunda|sank|sunk|B1|i-a-u
shrink|a se micșora|shrank|shrunk|B2|i-a-u
spring|a sări, a țâșni|sprang|sprung|B2|i-a-u
stink|a puți|stank|stunk|B2|i-a-u
# A – B – A
come|a veni|came|come|A1|aba
run|a alerga, a conduce (o firmă)|ran|run|A1|aba
become|a deveni|became|become|A2|aba
overcome|a depăși (o problemă)|overcame|overcome|B2|aba
# -ew / -own
know|a ști, a cunoaște|knew|known|A1|ow-own
fly|a zbura|flew|flown|A1|ow-own
grow|a crește|grew|grown|A2|ow-own
throw|a arunca|threw|thrown|A2|ow-own
draw|a desena|drew|drawn|A2|ow-own
show|a arăta|showed|shown|A2|ow-own
blow|a sufla|blew|blown|B1|ow-own
withdraw|a retrage (bani)|withdrew|withdrawn|B2|ow-own
# A – B – C cu -en
see|a vedea|saw|seen|A1|en
write|a scrie|wrote|written|A1|en
drive|a conduce (mașina)|drove|driven|A1|en
speak|a vorbi|spoke|spoken|A1|en
wake|a (se) trezi|woke|woken|A1|en
forget|a uita|forgot|forgotten|A1|en|forgetting
give|a da|gave|given|A1|en
take|a lua|took|taken|A1|en
eat|a mânca|ate|eaten|A1|en
ride|a merge cu (bicicleta), a călări|rode|ridden|A2|en
break|a sparge, a strica|broke|broken|A2|en
choose|a alege|chose|chosen|A2|en
fall|a cădea|fell|fallen|A2|en
hide|a (se) ascunde|hid|hidden|A2|en
rise|a crește, a se ridica|rose|risen|B1|en
freeze|a îngheța|froze|frozen|B1|en
steal|a fura|stole|stolen|B1|en
forgive|a ierta|forgave|forgiven|B1|en
shake|a scutura, a da mâna|shook|shaken|B1|en
beat|a bate, a învinge|beat|beaten|B1|en
bite|a mușca|bit|bitten|B1|en
mistake|a confunda|mistook|mistaken|B2|en
forbid|a interzice|forbade|forbidden|B2|en|forbidding
arise|a apărea (o problemă)|arose|arisen|B2|en
strive|a se strădui|strove/strived|striven/strived|B2|en
weave|a țese, a împleti|wove|woven|B2|en
tread|a călca, a păși|trod|trodden/trod|B2|en
awake|a se trezi (literar)|awoke|awoken|C1|en
stride|a merge cu pași mari|strode|stridden|C1|en
forsake|a părăsi, a abandona (literar)|forsook|forsaken|C1|en
partake|a lua parte (formal)|partook|partaken|C1|en
slay|a ucide (literar)|slew|slain|C1|en
# -ore / -orn
wear|a purta (haine)|wore|worn|A1|ore-orn
tear|a rupe|tore|torn|B1|ore-orn
swear|a jura, a înjura|swore|sworn|B2|ore-orn
bear|a suporta, a purta|bore|borne/born|B2|ore-orn
# două forme
learn|a învăța|learned/learnt|learned/learnt|A1|dual
dream|a visa|dreamed/dreamt|dreamed/dreamt|A2|dual
burn|a arde|burned/burnt|burned/burnt|A2|dual
smell|a mirosi|smelled/smelt|smelled/smelt|A2|dual
spell|a spune pe litere|spelled/spelt|spelled/spelt|A2|dual
spill|a vărsa (un lichid)|spilled/spilt|spilled/spilt|B1|dual
spoil|a strica, a răsfăța|spoiled/spoilt|spoiled/spoilt|B1|dual
lean|a se sprijini, a se apleca|leaned/leant|leaned/leant|B2|dual
leap|a sări|leaped/leapt|leaped/leapt|B2|dual
dive|a se scufunda, a sări în apă|{dived|dived/dove}|dived|B1|dual
sneak|a se strecura, a se furișa|sneaked/snuck|sneaked/snuck|B2|dual
dwell|a locui; a stărui (asupra)|dwelt/dwelled|dwelt/dwelled|B2|dual
plead|a implora, a pleda|{pleaded|pleaded/pled}|{pleaded|pleaded/pled}|B2|dual
thrive|a prospera, a înflori|thrived/throve|thrived/thriven|B2|dual
clothe|a îmbrăca (formal)|clothed/clad|clothed/clad|C1|dual
# -ed, dar participiul și cu -n
prove|a dovedi|proved|proved/proven|B1|ed-n
sew|a coase|sewed|sewn/sewed|B1|ed-n
saw|a tăia cu ferăstrăul|sawed|{sawn|sawed/sawn}|B2|ed-n
shave|a (se) bărbieri, a (se) rade|shaved|shaved/shaven|B1|ed-n
swell|a (se) umfla|swelled|swollen/swelled|B2|ed-n
mow|a tunde (iarba)|mowed|mown/mowed|B2|ed-n
sow|a semăna|sowed|sown/sowed|C1|ed-n
disprove|a infirma, a demonstra că e fals|disproved|disproved/disproven|C1|ed-n
shear|a tunde (oi)|sheared|shorn/sheared|C1|ed-n
hew|a ciopli, a tăia (cu toporul)|hewed|hewn/hewed|C1|ed-n
strew|a presăra, a împrăștia|strewed|strewn/strewed|C1|ed-n
# derivate: se conjugă ca verbul de bază
misunderstand|a înțelege greșit|misunderstood|misunderstood|B1|pref
rewrite|a rescrie|rewrote|rewritten|B1|pref
redo|a reface|redid|redone|B1|pref
undo|a desface, a anula|undid|undone|B1|pref
rebuild|a reconstrui|rebuilt|rebuilt|B2|pref
repay|a rambursa, a răsplăti|repaid|repaid|B2|pref
retake|a relua, a da din nou (un examen)|retook|retaken|B2|pref
retell|a repovesti|retold|retold|B2|pref
rethink|a regândi|rethought|rethought|B2|pref
rewind|a derula înapoi|rewound|rewound|B2|pref
remake|a reface, a face din nou (un film)|remade|remade|B2|pref
reread|a reciti|reread|reread|B2|pref
rerun|a rula din nou, a difuza din nou|reran|rerun|B2|pref|rerunning
resell|a revinde|resold|resold|B2|pref
resend|a retrimite|resent|resent|B2|pref
resit|a da din nou (un examen)|resat|resat|B2|pref|resitting
redraw|a redesena|redrew|redrawn|C1|pref
regrow|a crește din nou|regrew|regrown|C1|pref
rebind|a lega din nou (o carte)|rebound|rebound|C1|pref
rebroadcast|a retransmite|rebroadcast|rebroadcast|C1|pref
recast|a reformula, a schimba distribuția|recast|recast|C1|pref
refreeze|a recongela|refroze|refrozen|C1|pref
relay|a pune din nou (gresie, un covor)|relaid|relaid|C1|pref
relearn|a învăța din nou|relearned/relearnt|relearned/relearnt|C1|pref
relight|a reaprinde|relit/relighted|relit/relighted|C1|pref
reshoot|a filma din nou|reshot|reshot|C1|pref
restring|a schimba corzile|restrung|restrung|C1|pref
oversleep|a dormi prea mult, a nu se trezi la timp|overslept|overslept|B1|pref
overhear|a auzi din întâmplare|overheard|overheard|B2|pref
overtake|a depăși (în trafic)|overtook|overtaken|B2|pref
overeat|a mânca prea mult|overate|overeaten|B2|pref
overdo|a exagera|overdid|overdone|B2|pref
overpay|a plăti prea mult|overpaid|overpaid|B2|pref
overspend|a cheltui prea mult|overspent|overspent|B2|pref
overthink|a analiza prea mult|overthought|overthought|B2|pref
overthrow|a răsturna (un guvern)|overthrew|overthrown|C1|pref
overwrite|a suprascrie|overwrote|overwritten|C1|pref
oversee|a supraveghea, a coordona|oversaw|overseen|C1|pref
override|a anula, a trece peste|overrode|overridden|C1|pref
overrun|a invada; a depăși (timpul)|overran|overrun|C1|pref|overrunning
overdraw|a depăși soldul (contului)|overdrew|overdrawn|C1|pref
overhang|a atârna deasupra, a ieși în afară|overhung|overhung|C1|pref
overgrow|a crește peste, a năpădi (plante)|overgrew|overgrown|C1|pref
overlay|a acoperi (cu un strat)|overlaid|overlaid|C1|pref
overlie|a se afla deasupra|overlay|overlain|C1|pref
overshoot|a depăși (ținta)|overshot|overshot|C1|pref
oversell|a vinde peste stoc, a lăuda prea mult|oversold|oversold|C1|pref
overbid|a oferi prea mult (la licitație)|overbid|overbid|C1|pref|overbidding
overfeed|a hrăni prea mult|overfed|overfed|C1|pref
overspread|a se întinde peste, a acoperi|overspread|overspread|C1|pref
undergo|a suferi, a trece prin|underwent|undergone|B2|pref
undertake|a se angaja să facă, a întreprinde|undertook|undertaken|C1|pref
underlie|a sta la baza|underlay|underlain|C1|pref
undercut|a vinde mai ieftin decât alții, a submina|undercut|undercut|C1|pref|undercutting
underpay|a plăti prea puțin|underpaid|underpaid|C1|pref
undersell|a vinde sub preț|undersold|undersold|C1|pref
underspend|a cheltui sub buget|underspent|underspent|C1|pref
underwrite|a garanta, a subscrie (un risc)|underwrote|underwritten|C1|pref
underfeed|a hrăni insuficient|underfed|underfed|C1|pref
undershoot|a nu atinge (ținta)|undershot|undershot|C1|pref
underbid|a oferi mai puțin (la licitație)|underbid|underbid|C1|pref|underbidding
mislead|a induce în eroare|misled|misled|B2|pref
misread|a citi greșit, a interpreta greșit|misread|misread|B2|pref
mishear|a auzi greșit|misheard|misheard|B2|pref
misspell|a scrie greșit (un cuvânt)|misspelled/misspelt|misspelled/misspelt|B2|pref
mislay|a rătăci, a pune undeva și a nu mai găsi|mislaid|mislaid|C1|pref
misspend|a cheltui prost, a irosi|misspent|misspent|C1|pref
misspeak|a se exprima greșit|misspoke|misspoken|C1|pref
miscast|a distribui nepotrivit (un actor)|miscast|miscast|C1|pref
misdeal|a împărți greșit (cărțile)|misdealt|misdealt|C1|pref
unwind|a se relaxa, a desfășura|unwound|unwound|B2|pref
unfreeze|a dezgheța, a debloca|unfroze|unfrozen|C1|pref
unbend|a (se) îndrepta, a se destinde|unbent|unbent|C1|pref
unbind|a dezlega|unbound|unbound|C1|pref
unlearn|a se dezvăța|unlearned/unlearnt|unlearned/unlearnt|C1|pref
unstick|a dezlipi|unstuck|unstuck|C1|pref
unsay|a-și retrage cuvintele|unsaid|unsaid|C1|pref
outdo|a întrece|outdid|outdone|C1|pref
outgrow|a crește mai mare decât, a nu mai încăpea în|outgrew|outgrown|C1|pref
outrun|a alerga mai repede decât, a depăși|outran|outrun|C1|pref|outrunning
outbid|a oferi mai mult (la licitație)|outbid|outbid|C1|pref|outbidding
outsell|a se vinde mai bine decât|outsold|outsold|C1|pref
outshine|a eclipsa, a pune în umbră|outshone|outshone|C1|pref
outspend|a cheltui mai mult decât|outspent|outspent|C1|pref
outthink|a fi mai isteț decât|outthought|outthought|C1|pref
outfight|a învinge în luptă|outfought|outfought|C1|pref
outride|a călări mai repede decât|outrode|outridden|C1|pref
outwear|a ține mai mult decât (haine)|outwore|outworn|C1|pref
foresee|a prevedea|foresaw|foreseen|B2|pref
foretell|a prezice|foretold|foretold|C1|pref
forgo|a renunța la|forwent|forgone|C1|pref
withstand|a rezista|withstood|withstood|B2|pref
withhold|a reține, a nu da|withheld|withheld|C1|pref
uphold|a susține, a menține (o lege, un principiu)|upheld|upheld|C1|pref
upsell|a convinge clientul să ia varianta mai scumpă|upsold|upsold|C1|pref
befall|a i se întâmpla (ceva rău), a se abate asupra|befell|befallen|C1|pref
cross-sell|a vinde produse complementare|cross-sold|cross-sold|B2|pref
prepay|a plăti în avans|prepaid|prepaid|B2|pref
preset|a seta dinainte|preset|preset|C1|pref|presetting
proofread|a face corectura (unui text)|proofread|proofread|B2|pref
lip-read|a citi pe buze|lip-read|lip-read|C1|pref
sight-read|a cânta la prima vedere (muzică)|sight-read|sight-read|C1|pref
breastfeed|a alăpta|breastfed|breastfed|B2|pref
bottle-feed|a hrăni cu biberonul|bottle-fed|bottle-fed|C1|pref
force-feed|a hrăni cu forța|force-fed|force-fed|C1|pref
spoon-feed|a hrăni cu lingurița, a da totul de-a gata|spoon-fed|spoon-fed|C1|pref
crossbreed|a încrucișa (rase)|crossbred|crossbred|C1|pref
interbreed|a (se) încrucișa (specii)|interbred|interbred|C1|pref
inbreed|a înmulți între rude (animale)|inbred|inbred|C1|pref
interweave|a împleti, a întrețese|interwove|interwoven|C1|pref
inlay|a încrusta|inlaid|inlaid|C1|pref
inset|a insera, a monta în interior|inset|inset|C1|pref|insetting
typeset|a culege, a pagina (un text)|typeset|typeset|C1|pref|typesetting
typecast|a distribui mereu în același tip de rol|typecast|typecast|C1|pref
telecast|a transmite la televizor|telecast|telecast|C1|pref
simulcast|a transmite simultan (radio și TV)|simulcast|simulcast|C1|pref
webcast|a transmite pe internet|webcast|webcast|C1|pref
house-sit|a avea grijă de casa cuiva|house-sat|house-sat|C1|pref|house-sitting
ghostwrite|a scrie în numele altcuiva|ghostwrote|ghostwritten|C1|pref
handwrite|a scrie de mână|handwrote|handwritten|C1|pref
test-drive|a proba (o mașină)|test-drove|test-driven|C1|pref
joyride|a face o plimbare cu o mașină furată|joyrode|joyridden|C1|pref
deep-freeze|a congela rapid|deep-froze|deep-frozen|C1|pref
floodlight|a lumina cu reflectoare|floodlit|floodlit|C1|pref
spotlight|a pune în lumină, a evidenția|spotlighted/spotlit|spotlighted/spotlit|C1|pref
browbeat|a intimida, a forța prin amenințări|browbeat|browbeaten|C1|pref
backslide|a recădea în obiceiuri vechi|backslid|backslid|C1|pref
countersink|a îngropa capul unui șurub|countersank|countersunk|C1|pref
hamstring|a împiedica, a paraliza (o activitate)|hamstrung|hamstrung|C1|pref
# rare, literare sau vechi
abide|a respecta (abide by); a suporta|abided/abode|abided/abode|C1|rar
alight|a coborî (din tren, formal); a se așeza (păsări)|alighted/alit|alighted/alit|C1|rar
beget|a da naștere la, a zămisli|begot|begotten|C1|rar|begetting
behold|a privi, a zări|beheld|beheld|C1|rar
bereave|a lăsa fără cineva drag|bereaved/bereft|bereaved/bereft|C1|rar
beseech|a implora|beseeched/besought|beseeched/besought|C1|rar
bespeak|a dovedi, a trăda (o calitate)|bespoke|bespoken|C1|rar
bestride|a sta călare pe, a sta cu un picior de o parte și de alta|bestrode|bestridden|C1|rar
backbite|a bârfi, a vorbi pe la spate|backbit|backbitten|C1|rar
bless|a binecuvânta|blessed/blest|blessed/blest|C1|rar
bide|a aștepta (bide your time)|bided/bode|bided|C1|rar
chide|a dojeni, a certa|chided/chid|chided/chidden|C1|rar
cleave|a despica|cleaved/cleft/clove|cleaved/cleft/cloven|C1|rar
crow|a cânta (cocoșul); a se lăuda|crowed/crew|crowed|C1|rar
forbear|a se abține|forbore|forborne|C1|rar
forego|a preceda (a foregone conclusion)|forewent|foregone|C1|rar
forswear|a se lepăda de, a renunța la|forswore|forsworn|C1|rar
gainsay|a contrazice, a nega|gainsaid|gainsaid|C1|rar
gild|a auri|gilded/gilt|gilded/gilt|C1|rar
gird|a încinge, a înconjura|girded/girt|girded/girt|C1|rar
heave|a ridica, a trage cu efort (hove: la nave)|heaved/hove|heaved/hove|C1|rar
lade|a încărca (o navă)|laded|laden/laded|C1|rar
misdo|a greși, a face rău|misdid|misdone|C1|rar
overbear|a domina, a copleși|overbore|overborne|C1|rar
rend|a sfâșia|rent|rent|C1|rar
rive|a despica, a sfâșia|rived|riven|C1|rar
shoe|a potcovi, a încălța|shod/shoed|shod/shoed|C1|rar
shrive|a spovedi|shrove/shrived|shriven/shrived|C1|rar
smite|a lovi, a izbi|smote|smitten|C1|rar
spellbind|a vrăji, a fermeca|spellbound|spellbound|C1|rar
stave|a sparge (stave in); a preveni (stave off)|staved/stove|staved/stove|C1|rar
waylay|a ține calea, a opri pe cineva din drum|waylaid|waylaid|C1|rar
# verbe regulate (pentru exersarea timpurilor)
work|a lucra, a funcționa||| A1|R
play|a se juca, a cânta (la un instrument)|||A1|R
live|a locui, a trăi|||A1|R
study|a studia|||A1|R
watch|a privi, a se uita la|||A1|R
listen|a asculta|||A1|R
like|a plăcea|||A1|R
love|a iubi|||A1|R
want|a vrea|||A1|R
need|a avea nevoie|||A1|R
help|a ajuta|||A1|R
open|a deschide|||A1|R
close|a închide|||A1|R
start|a începe|||A1|R
finish|a termina|||A1|R
stop|a (se) opri|||A1|R
travel|a călători|{travelled|traveled}||A1|R|{travelling|traveling}
visit|a vizita|||A1|R
call|a suna, a chema|||A1|R
ask|a întreba, a cere|||A1|R
answer|a răspunde|||A1|R
cook|a găti|||A1|R
clean|a curăța, a face curat|||A1|R
wash|a spăla|||A1|R
walk|a merge pe jos|||A1|R
talk|a vorbi, a discuta|||A1|R
use|a folosi|||A1|R
try|a încerca|||A1|R
carry|a căra, a duce|||A1|R
arrive|a sosi|||A1|R
stay|a sta, a rămâne|||A1|R
wait|a aștepta|||A1|R
look|a se uita, a arăta (bine)|||A1|R
dance|a dansa|||A1|R
enjoy|a se bucura de, a-i plăcea|||A1|R
hate|a urî|||A1|R
check|a verifica|||A1|R
plan|a planifica|||A1|R
chat|a sta de vorbă|||A1|R
shop|a face cumpărături|||A1|R
change|a (se) schimba|||A2|R
move|a (se) muta, a mișca|||A2|R
prefer|a prefera|preferred||A2|R|preferring
remember|a-și aminti|||A2|R
decide|a decide|||A2|R
explain|a explica|||A2|R
invite|a invita|||A2|R
agree|a fi de acord|||A2|R
believe|a crede|||A2|R
install|a instala|||A2|R
update|a actualiza|||A2|R
save|a salva, a economisi|||A2|R
delete|a șterge|||A2|R
print|a printa|||A2|R
copy|a copia|||A2|R
test|a testa|||A2|R
fix|a repara, a rezolva|||A2|R
repair|a repara|||A2|R
deliver|a livra|||A2|R
paint|a picta, a vopsi|||A2|R
cancel|a anula|{cancelled|canceled}||A2|R|{cancelling|canceling}
own|a deține|||B1|R
belong|a aparține|||B1|R
seem|a părea|||B1|R
store|a stoca, a păstra|||B1|R
produce|a produce|||B1|R
invent|a inventa|||B1|R
discover|a descoperi|||B1|R
translate|a traduce|||B1|R
`;
