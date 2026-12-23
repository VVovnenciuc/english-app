// Colocații: cuvinte care merg împreună. Un rând:
//   [cuvântul de ales] restul expresiei|română|exemplu cu [forma cerută]|traducere|variante greșite
const C = (level, text) => text.trim().split('\n').map((l) => {
  const [ph, ro, ex, exRo, bad] = l.split(/\|(?![^{}]*\})/).map((x) => x.trim());
  const pick = (s) => (s.match(/\[([^\]]+)\]/) || [])[1];
  return { level, phrase: ph.replace(/[[\]]/g, ''), gap: ph.replace(/\[[^\]]+\]/, '_____'), key: pick(ph), ro, ex: ex.replace(/[[\]]/g, ''), exGap: ex.replace(/\[[^\]]+\]/, '_____'), form: pick(ex), exRo, bad: bad.split(',').map((x) => x.trim()) };
});

export const COLLOCATIONS = [
...C('A1', `
[have] breakfast|a lua micul dejun|We [have] breakfast at seven.|Luăm micul dejun la șapte.|make,take,do
[have] a shower|a face duș|I [have] a shower every morning.|Fac duș în fiecare dimineață.|make,do,go
[do] your homework|a-ți face temele|The children [do] their homework after school.|Copiii își fac temele după școală.|make,have,take
[make] a cake|a face un tort|I want to [make] a cake for Anna.|Vreau să fac un tort pentru Anna.|do,have,take
[take] a photo|a face o poză|Can you [take] a photo of us?|Ne poți face o poză?|make,do,have
[take] the bus|a lua autobuzul|I [take] the bus to work.|Iau autobuzul spre serviciu.|make,do,have
[go] shopping|a merge la cumpărături|They [go] shopping on Saturdays.|Merg la cumpărături sâmbăta.|make,do,take
[go] home|a merge acasă|Let's [go] home, it's late.|Hai acasă, e târziu.|do,have,make
[go] to bed|a se culca|The kids [go] to bed at eight.|Copiii se culcă la opt.|do,make,have
[get] dressed|a se îmbrăca|He [gets] dressed quickly.|Se îmbracă repede.|make,do,have
[play] the guitar|a cânta la chitară|My brother can [play] the guitar.|Fratele meu știe să cânte la chitară.|sing,make,do
[play] football|a juca fotbal|We [play] football in the park.|Jucăm fotbal în parc.|make,do,go
[watch] TV|a se uita la televizor|I don't [watch] TV in the morning.|Nu mă uit la televizor dimineața.|see,look,hear
[listen] to music|a asculta muzică|She likes to [listen] to music.|Îi place să asculte muzică.|hear,play,speak
[speak] English|a vorbi engleză|Do you [speak] English?|Vorbești engleza?|say,tell,talk
[ask] a question|a pune o întrebare|Can I [ask] a question?|Pot pune o întrebare?|put,make,do
[make] coffee|a face cafea|I'll [make] coffee for everybody.|Fac cafea pentru toată lumea.|do,build,create
[strong] coffee|cafea tare|He drinks very [strong] coffee.|Bea cafea foarte tare.|hard,heavy,powerful
[heavy] rain|ploaie puternică|There's [heavy] rain in the north.|În nord plouă tare.|strong,big,hard
a [big] family|o familie mare|She comes from a [big] family.|Provine dintr-o familie mare.|high,tall,strong
[tall] man|bărbat înalt|A [tall] man is at the door.|Un bărbat înalt e la ușă.|high,long,large
[fast] food|mâncare fast-food|We don't eat [fast] food.|Nu mâncăm fast-food.|quick,rapid,speedy
[Happy] birthday!|La mulți ani!|[Happy] birthday, Maria!|La mulți ani, Maria!|Good,Merry,Nice
[wash] the dishes|a spăla vasele|Who [washes] the dishes in your house?|Cine spală vasele la voi acasă?|make,brush,have
[wait] for the train|a aștepta trenul|We [wait] for the train here.|Așteptăm trenul aici.|look,stay,expect
[send] an email|a trimite un e-mail|I [send] ten emails every day.|Trimit zece e-mailuri în fiecare zi.|make,do,take
[have] fun|a se distra|[Have] fun at the party!|Distracție plăcută la petrecere!|make,do,take
[do] sport|a face sport|I [do] sport twice a week.|Fac sport de două ori pe săptămână.|make,go,take
`),
...C('A2', `
[make] a mistake|a face o greșeală|Everybody [makes] mistakes.|Toată lumea face greșeli.|do,have,take
[make] friends|a-și face prieteni|She [made] friends quickly at her new school.|Și-a făcut repede prieteni la noua școală.|do,have,take
[make] a phone call|a da un telefon|I need to [make] a phone call.|Trebuie să dau un telefon.|have,do,take
[make] the bed|a face patul|He never [makes] his bed.|Nu-și face niciodată patul.|do,have,put
[do] the housework|a face treabă în casă|We [do] the housework together.|Facem împreună treabă prin casă.|make,have,take
[do] the shopping|a face cumpărăturile|Dad [does] the shopping on Fridays.|Tata face cumpărăturile vinerea.|make,go,have
[do] someone a {favour|favor}|a face cuiva un serviciu|Could you [do] me a {favour|favor}?|Îmi poți face un serviciu?|make,give,have
[do] your best|a face tot posibilul|Don't worry, just [do] your best.|Nu-ți face griji, fă tot ce poți.|make,have,take
[have] a break|a lua o pauză|Let's [have] a break.|Hai să luăm o pauză.|make,do,go
[have] a good time|a se simți bine|Did you [have] a good time in Rome?|V-ați simțit bine la Roma?|make,do,feel
[have] a headache|a avea dureri de cap|I [have] a terrible headache.|Mă doare capul îngrozitor.|hurt,feel,make
[take] your time|a nu se grăbi|[Take] your time, there's no hurry.|Nu te grăbi, avem timp.|make,do,have
[take] medicine|a lua medicamente|You have to [take] this medicine twice a day.|Trebuie să iei medicamentul ăsta de două ori pe zi.|drink,eat,do
[take] an exam|a da un examen|She's [taking] an exam tomorrow.|Dă un examen mâine.|give,make,put
[pass] an exam|a lua (a promova) un examen|He studied hard and [passed] the exam.|A învățat mult și a luat examenul.|succeed,win,make
[get] married|a se căsători|They [got] married in June.|S-au căsătorit în iunie.|make,do,have
[get] lost|a se rătăci|We [got] lost in the old town.|Ne-am rătăcit în centrul vechi.|make,do,take
[catch] a cold|a răci|I always [catch] a cold in winter.|Răcesc mereu iarna.|take,do,make
[catch] a train|a prinde un tren|We have to [catch] the last train.|Trebuie să prindem ultimul tren.|hold,keep,arrive
[miss] the bus|a pierde autobuzul|Hurry or we'll [miss] the bus!|Grăbește-te, altfel pierdem autobuzul!|lose,fail,drop
[lose] weight|a slăbi|He wants to [lose] weight.|Vrea să slăbească.|miss,drop,make
[spend] money|a cheltui bani|We [spend] too much money on food.|Cheltuim prea mulți bani pe mâncare.|do,consume,give
[spend] time|a petrece timp|I want to [spend] more time with you.|Vreau să petrec mai mult timp cu tine.|pass,do,make
[save] money|a economisi bani|They're [saving] money for a car.|Economisesc bani pentru o mașină.|gather,win,store
[tell] the truth|a spune adevărul|Please [tell] me the truth.|Te rog, spune-mi adevărul.|say,speak,talk
[tell] a story|a spune o poveste|Grandpa [told] us a funny story.|Bunicul ne-a spus o poveste amuzantă.|say,speak,talk
[book] a table|a rezerva o masă|I'd like to [book] a table for four.|Aș vrea să rezerv o masă pentru patru.|order,keep,command
[order] a pizza|a comanda o pizza|Shall we [order] a pizza?|Comandăm o pizza?|command,demand,claim
[give] a present|a da un cadou|They [gave] her a lovely present.|I-au dat un cadou frumos.|make,do,put
[heavy] traffic|trafic intens|There's always [heavy] traffic at five.|La cinci e mereu trafic intens.|strong,hard,big
a [close] friend|un prieten apropiat|Ben is a [close] friend of mine.|Ben e un prieten apropiat de-al meu.|near,next,tight
[fair] hair|păr blond|She's got blue eyes and [fair] hair.|Are ochi albaștri și păr blond.|yellow,clear,bright
a [quick] look|o privire rapidă|Can you have a [quick] look at this?|Poți arunca o privire rapidă la asta?|fast,rapid,speedy
[good] at {maths|math}|bun la matematică|He's always been [good] at {maths|math}.|A fost mereu bun la matematică.|well,nice,fine
`),
...C('B1', `
[make] a decision|a lua o decizie|It's time to [make] a decision.|E timpul să luăm o decizie.|do,put,get
[make] an effort|a face un efort|You could at least [make] an effort.|Ai putea măcar să faci un efort.|do,give,have
[make] progress|a progresa|You've [made] a lot of progress this year.|Ai progresat mult anul ăsta.|do,have,take
[make] a living|a-și câștiga existența|She [makes] a living as an artist.|Își câștigă existența ca artistă.|do,win,gain
[make] a complaint|a face o reclamație|I'd like to [make] a complaint.|Aș vrea să fac o reclamație.|do,put,say
[make] sense|a avea sens|This sentence doesn't [make] sense.|Propoziția asta nu are sens.|have,do,get
[make] up your mind|a se hotărî|I can't [make] up my mind.|Nu mă pot hotărî.|do,take,put
[do] research|a face cercetări|They're [doing] research on sleep.|Fac cercetări despre somn.|make,have,take
[do] damage|a provoca pagube|The storm [did] a lot of damage.|Furtuna a provocat multe pagube.|make,have,take
[do] business|a face afaceri|We [do] business with Japan.|Facem afaceri cu Japonia.|make,have,take
[take] part in|a participa la|Over fifty people [took] part in the race.|Peste cincizeci de oameni au participat la cursă.|make,have,give
[take] care of|a avea grijă de|Who's [taking] care of the dog?|Cine are grijă de câine?|have,make,do
[take] notes|a lua notițe|[Take] notes during the lecture.|Luați notițe în timpul cursului.|put,do,get
[take] advantage of|a profita de|[Take] advantage of the sale while it lasts.|Profită de reduceri cât țin.|make,have,do
[take] place|a avea loc|The concert [takes] place on Sunday.|Concertul are loc duminică.|have,make,hold
[take] a risk|a-și asuma un risc|Sometimes you have to [take] a risk.|Uneori trebuie să-ți asumi un risc.|do,put,make
[have] an argument|a se certa|They [had] an argument about money.|S-au certat din cauza banilor.|make,do,take
[have] a word with|a sta puțin de vorbă cu|Can I [have] a word with you?|Pot să stau puțin de vorbă cu tine?|make,say,do
[pay] attention|a fi atent|[Pay] attention, this is important!|Fii atent, e important!|put,make,do
[pay] a visit|a face o vizită|We [paid] my aunt a visit.|I-am făcut o vizită mătușii mele.|do,take,put
[keep] a secret|a păstra un secret|Can you [keep] a secret?|Poți păstra un secret?|hold,save,close
[keep] in touch|a păstra legătura|Let's [keep] in touch!|Hai să păstrăm legătura!|hold,rest,have
[keep] a promise|a-și ține promisiunea|He always [keeps] his promises.|Își ține mereu promisiunile.|hold,do,save
[break] the law|a încălca legea|If you do that, you [break] the law.|Dacă faci asta, încalci legea.|crash,destroy,step
[break] a record|a doborî un record|She [broke] the world record.|A doborât recordul mondial.|pass,crash,destroy
[apply] for a job|a candida la un post|I've [applied] for three jobs.|Am candidat la trei posturi.|request,demand,claim
[meet] a deadline|a respecta un termen|We worked all night to [meet] the deadline.|Am lucrat toată noaptea ca să respectăm termenul.|respect,do,catch
[earn] money|a câștiga bani (din muncă)|She [earns] more money than her boss.|Câștigă mai mulți bani decât șeful ei.|win,gain,do
[solve] a problem|a rezolva o problemă|We [solved] the problem in an hour.|Am rezolvat problema într-o oră.|make,decide,do
[reach] an agreement|a ajunge la un acord|They finally [reached] an agreement.|Au ajuns în sfârșit la un acord.|arrive,get,do
[fall] in love|a se îndrăgosti|They [fell] in love at university.|S-au îndrăgostit la facultate.|drop,go,become
[fall] asleep|a adormi|I [fell] asleep during the film.|Am adormit la film.|go,become,sleep
a [strong] accent|un accent puternic|He speaks with a [strong] accent.|Vorbește cu un accent puternic.|hard,high,loud
a [heavy] smoker|un mare fumător|My uncle used to be a [heavy] smoker.|Unchiul meu era un mare fumător.|strong,hard,high
[high] quality|calitate înaltă|These shoes are of very [high] quality.|Pantofii ăștia sunt de foarte bună calitate.|tall,big,strong
a [wide] range of|o gamă largă de|The shop sells a [wide] range of teas.|Magazinul vinde o gamă largă de ceaiuri.|tall,long,strong
[deeply] sorry|profund îndurerat|I'm [deeply] sorry about what happened.|Îmi pare profund rău pentru ce s-a întâmplat.|strongly,highly,hardly
[fast] asleep|adormit buștean|The baby is [fast] asleep.|Bebelușul doarme buștean.|quick,hard,strong
[public] transport|transport în comun|I always use [public] transport.|Folosesc mereu transportul în comun.|common,general,people
[common] sense|bun-simț practic|It's just [common] sense.|Ține de bunul-simț.|public,normal,usual
`),
...C('B2', `
[draw] a conclusion|a trage o concluzie|What conclusion can we [draw] from this?|Ce concluzie putem trage din asta?|pull,extract,get
[raise] awareness|a crește gradul de conștientizare|The campaign [raised] awareness of the disease.|Campania a crescut gradul de conștientizare a bolii.|rise,grow,lift
[raise] money|a strânge bani|They're [raising] money for charity.|Strâng bani în scop caritabil.|rise,lift,grow
[raise] a question|a ridica o întrebare|His answer [raises] another question.|Răspunsul lui ridică altă întrebare.|rise,lift,put
[play] a role|a juca un rol|Diet [plays] an important role in health.|Alimentația joacă un rol important în sănătate.|make,do,act
[have] an impact on|a avea un impact asupra|The crisis [had] a big impact on tourism.|Criza a avut un impact mare asupra turismului.|do,give,put
[set] a goal|a-și stabili un obiectiv|[Set] yourself a realistic goal.|Stabilește-ți un obiectiv realist.|put,do,place
[set] an example|a da un exemplu|Parents should [set] a good example.|Părinții ar trebui să dea un exemplu bun.|put,do,place
[bear] in mind|a ține cont|[Bear] in mind that shops close early.|Ține cont că magazinele se închid devreme.|carry,take,put
[take] into account|a lua în considerare|We must [take] the cost into account.|Trebuie să luăm în considerare costul.|have,put,make
[take] responsibility|a-și asuma responsabilitatea|Nobody wanted to [take] responsibility.|Nimeni n-a vrut să-și asume responsabilitatea.|make,do,put
[take] sth for granted|a lua de-a gata|We [take] clean water for granted.|Apa curată ni se pare de la sine înțeleasă.|have,make,do
[lose] your temper|a-și pierde cumpătul|He [lost] his temper with a customer.|Și-a pierdut cumpătul cu un client.|miss,break,drop
[lose] track of time|a pierde noțiunea timpului|I was reading and [lost] track of time.|Citeam și am pierdut noțiunea timpului.|miss,forget,drop
[run] a business|a conduce o afacere|She [runs] a small business from home.|Conduce de acasă o mică afacere.|lead,guide,drive
[run] a risk|a risca|You [run] the risk of losing everything.|Riști să pierzi totul.|go,do,make
[launch] a product|a lansa un produs|The company will [launch] a new product in May.|Firma va lansa un produs nou în mai.|throw,push,drop
[gain] experience|a căpăta experiență|He [gained] experience as a volunteer.|A căpătat experiență ca voluntar.|win,make,catch
[catch] sb's eye|a-i atrage cuiva atenția|A red coat [caught] my eye.|Un palton roșu mi-a atras privirea.|take,hit,pull
[commit] a crime|a comite o infracțiune|He was in prison for a crime he didn't [commit].|A stat la închisoare pentru o infracțiune pe care n-a comis-o.|make,perform,realise
[give] a speech|a ține un discurs|The mayor [gave] a short speech.|Primarul a ținut un scurt discurs.|hold,say,tell
[hold] a meeting|a ține o ședință|They [hold] a meeting every Monday.|Țin o ședință în fiecare luni.|keep,put,do
[express] an opinion|a exprima o părere|Everyone is free to [express] an opinion.|Oricine e liber să-și exprime părerea.|say,tell,speak
[face] a problem|a se confrunta cu o problemă|The town is [facing] serious problems.|Orașul se confruntă cu probleme serioase.|head,see,stand
[highly] recommended|recomandat călduros|This restaurant is [highly] recommended.|Restaurantul ăsta e recomandat călduros.|hotly,heavily,hardly
[highly] unlikely|foarte puțin probabil|It's [highly] unlikely that they'll win.|E foarte puțin probabil să câștige.|heavily,strongly,deeply
[strongly] agree|a fi complet de acord|I [strongly] agree with you.|Sunt cu totul de acord cu tine.|highly,heavily,hardly
[completely] different|complet diferit|The twins are [completely] different.|Gemenii sunt complet diferiți.|strongly,highly,heavily
[bitterly] disappointed|amarnic dezamăgit|Fans were [bitterly] disappointed.|Fanii au fost amarnic dezamăgiți.|highly,strongly,heavily
[seriously] injured|grav rănit|Two people were [seriously] injured.|Două persoane au fost grav rănite.|strongly,hardly,highly
a [tight] budget|un buget restrâns|We're travelling on a [tight] budget.|Călătorim cu un buget restrâns.|narrow,close,thin
a [narrow] escape|o scăpare ca prin urechile acului|The climbers had a [narrow] escape.|Alpiniștii au scăpat ca prin urechile acului.|tight,thin,short
a [vicious] circle|un cerc vicios|Stress and bad sleep form a [vicious] circle.|Stresul și somnul prost formează un cerc vicios.|bad,evil,angry
a [steep] learning curve|o curbă abruptă de învățare|The first month was a [steep] learning curve.|Prima lună a trebuit să învăț enorm.|high,hard,strong
[broad] daylight|plină zi|He was robbed in [broad] daylight.|A fost jefuit în plină zi.|full,wide,big
[in] the long run|pe termen lung|It's cheaper [in] the long run.|Pe termen lung e mai ieftin.|on,at,by
[at] short notice|din scurt|Thanks for coming [at] such short notice.|Mulțumesc că ai venit așa, din scurt.|in,by,with
[on] purpose|intenționat|He broke it [on] purpose.|L-a spart intenționat.|in,by,with
[by] accident|din greșeală|I deleted the file [by] accident.|Am șters fișierul din greșeală.|on,in,from
[under] pressure|sub presiune|She works well [under] pressure.|Lucrează bine sub presiune.|in,on,with
`),
...C('C1', `
[pose] a threat|a reprezenta o amenințare|Plastic [poses] a threat to sea life.|Plasticul reprezintă o amenințare pentru viața marină.|put,place,stand
[shed] light on|a face lumină asupra|New evidence [sheds] light on the case.|Dovezi noi fac lumină în acest caz.|put,make,give
[strike] a balance|a găsi un echilibru|It's hard to [strike] a balance between work and family.|E greu să găsești un echilibru între muncă și familie.|hit,beat,knock
[strike] a deal|a încheia o înțelegere|The two firms [struck] a deal overnight.|Cele două firme au încheiat o înțelegere peste noapte.|hit,beat,knock
[reap] the benefits|a culege roadele|You'll [reap] the benefits later.|Vei culege roadele mai târziu.|pick,cut,plant
[meet] with resistance|a întâmpina rezistență|The plan [met] with fierce resistance.|Planul a întâmpinat o rezistență înverșunată.|face,see,find
[exert] influence|a exercita influență|Large companies [exert] great influence on politics.|Marile companii exercită o mare influență asupra politicii.|practise,push,do
[wield] power|a deține și exercita putere|The committee [wields] enormous power.|Comitetul deține o putere enormă.|wear,carry,drive
[bridge] the gap|a reduce decalajul|The course [bridges] the gap between school and work.|Cursul reduce decalajul dintre școală și muncă.|build,join,walk
[raise] the bar|a ridica ștacheta|This film [raises] the bar for everyone.|Filmul ăsta ridică ștacheta pentru toți.|rise,grow,jump
[jump] to conclusions|a trage concluzii pripite|Let's not [jump] to conclusions.|Să nu tragem concluzii pripite.|run,hurry,fall
[turn] a blind eye to|a închide ochii la|They [turned] a blind eye to the problem.|Au închis ochii la problemă.|close,shut,make
[come] to terms with|a se împăca cu|He has [come] to terms with the loss.|S-a împăcat cu pierderea.|go,arrive,get
[bear] the brunt of|a suporta greul|The poor [bear] the brunt of the crisis.|Săracii suportă greul crizei.|wear,hold,support
[lay] the foundations|a pune bazele|Her work [laid] the foundations of modern genetics.|Munca ei a pus bazele geneticii moderne.|lie,put,place
[voice] concerns|a-și exprima îngrijorarea|Residents have [voiced] concerns about noise.|Locuitorii și-au exprimat îngrijorarea față de zgomot.|tell,speak,say
[address] an issue|a aborda o problemă|The report fails to [address] the main issue.|Raportul nu abordează problema principală.|direct,speak,talk
[launch] an investigation|a deschide o anchetă|Police have [launched] an investigation.|Poliția a deschis o anchetă.|throw,put,release
[reach] a compromise|a ajunge la un compromis|After hours of talks they [reached] a compromise.|După ore de discuții au ajuns la un compromis.|arrive,touch,fulfil
[{harbour|harbor}] a grudge|a purta pică|She doesn't [{harbour|harbor}] any grudges.|Nu poartă pică nimănui.|wear,own,host
[utterly] ridiculous|de-a dreptul ridicol|The idea is [utterly] ridiculous.|Ideea e de-a dreptul ridicolă.|highly,strongly,heavily
[painfully] shy|teribil de timid|As a boy he was [painfully] shy.|În copilărie era teribil de timid.|hurtfully,heavily,strongly
[blissfully] unaware|complet neștiutor (și fericit)|They were [blissfully] unaware of the danger.|Habar n-aveau de pericol.|strongly,gladly,joyfully
[hotly] debated|intens dezbătut|This is a [hotly] debated topic.|E un subiect intens dezbătut.|warmly,burningly,boilingly
[widely] regarded as|considerat de mulți drept|She is [widely] regarded as the best in her field.|E considerată de mulți cea mai bună din domeniul ei.|strongly,deeply,hotly
[deeply] rooted|adânc înrădăcinat|The tradition is [deeply] rooted in the area.|Tradiția e adânc înrădăcinată în zonă.|highly,widely,heavily
[inextricably] linked|indisolubil legat|Language and culture are [inextricably] linked.|Limba și cultura sunt indisolubil legate.|inexplicably,hotly,highly
a [blatant] lie|o minciună sfruntată|That's a [blatant] lie!|E o minciună sfruntată!|loud,naked,rude
a [foregone] conclusion|un rezultat știut dinainte|The result was a [foregone] conclusion.|Rezultatul era știut dinainte.|past,forward,finished
a [glaring] error|o eroare strigătoare la cer|There's a [glaring] error on page one.|E o eroare flagrantă pe prima pagină.|shouting,shining,lighting
a [pressing] need|o nevoie stringentă|There is a [pressing] need for nurses.|E o nevoie stringentă de asistente.|pushing,squeezing,pulling
[far-reaching] effects|un efect de amploare|The law had [far-reaching] effects.|Legea a avut efecte de amploare.|far-going,long-coming,wide-going
[stark] contrast|contrast izbitor|His calm was in [stark] contrast to her anger.|Calmul lui era în contrast izbitor cu furia ei.|stiff,rough,hitting
[scant] regard for|prea puțin respect pentru|They showed [scant] regard for safety.|Au arătat prea puțin respect pentru siguranță.|short,thin,narrow
[rife] with corruption|plin de corupție|The system was [rife] with corruption.|Sistemul era plin de corupție.|ripe,full,plenty
[at] odds with|în contradicție cu|His words are [at] odds with his actions.|Vorbele lui sunt în contradicție cu faptele.|in,on,by
[in] the wake of|în urma|New rules came [in] the wake of the scandal.|Noi reguli au apărut în urma scandalului.|on,at,by
[on] the verge of|în pragul|The company is [on] the verge of collapse.|Firma e în pragul prăbușirii.|in,by,under
[with] regard to|în ceea ce privește|I'm writing [with] regard to your letter.|Vă scriu în legătură cu scrisoarea dumneavoastră.|by,on,at
[beyond] reasonable doubt|dincolo de orice îndoială rezonabilă|It was proved [beyond] reasonable doubt.|S-a dovedit dincolo de orice îndoială rezonabilă.|over,behind,across
`),
];
COLLOCATIONS.forEach((c) => { c.id = 'co:' + c.phrase.replace(/\{([^|{}]*)\|[^{}]*\}/g, '$1').replace(/[^A-Za-z]+/g, '-').replace(/-$/, ''); });
