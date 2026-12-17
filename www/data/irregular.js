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
