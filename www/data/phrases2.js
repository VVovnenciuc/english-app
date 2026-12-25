// Fraze utile în plus: @capitol, apoi un rând = engleză|română. Se adaugă la frazele din chapters.js.
const TEXT = `
@k-a1-1
Good morning! How are you?|Bună dimineața! Ce mai faci?
I'm fine, thanks. And you?|Bine, mulțumesc. Tu?
See you tomorrow!|Pe mâine!
@k-a1-2
Who's this in the photo?|Cine e în poză?
She's my sister's daughter.|E fiica surorii mele.
What's the date today?|În ce dată suntem azi?
@k-a1-3
Whose bag is this?|A cui e geanta asta?
This one is mine.|Asta e a mea.
Have you got a pen, please?|Ai un pix, te rog?
@k-a1-4
I'm always tired on Mondays.|Lunea sunt mereu obosit.
How often do you cook?|Cât de des gătești?
I go to bed late on Fridays.|Vinerea mă culc târziu.
@k-a1-5
Where's the bathroom, please?|Unde e baia, vă rog?
There isn't {a lift|an elevator}.|Nu este lift.
Come in, please. Sit down.|Intrați, vă rog. Luați loc.
@k-a1-6
I'm hungry. Let's eat something.|Mi-e foame. Hai să mâncăm ceva.
How many eggs do we need?|De câte ouă avem nevoie?
I don't eat meat.|Nu mănânc carne.
@k-a1-7
I'm lost. Can you help me, please?|M-am rătăcit. Mă puteți ajuta, vă rog?
What time is the next train?|La ce oră e următorul tren?
It's a ten-minute walk.|Sunt zece minute de mers pe jos.
@k-a1-8
What's your {favourite|favorite} sport?|Care e sportul tău preferat?
Let's go for a walk!|Hai să ne plimbăm!
It's raining. Take an umbrella.|Plouă. Ia o umbrelă.
@k-a1-9
Can you help me with this, please?|Mă poți ajuta cu asta, te rog?
I'm busy at the moment.|Sunt ocupat în momentul ăsta.
What time does the meeting start?|La ce oră începe ședința?
@k-a1-10
How was your weekend?|Cum a fost weekendul tău?
I didn't sleep well last night.|N-am dormit bine azi-noapte.
Get well soon!|Însănătoșire grabnică!
@k-a2-1
We have the same sense of {humour|humor}.|Avem același simț al umorului.
She's not as shy as she looks.|Nu e atât de timidă pe cât pare.
I'm terrible at remembering names.|Nu mă pricep deloc să țin minte nume.
@k-a2-2
Guess what happened to me!|Ghici ce mi s-a întâmplat!
Suddenly, the lights went out.|Deodată s-a stins lumina.
That's a funny story!|Ce poveste amuzantă!
@k-a2-3
I've just landed.|Tocmai am aterizat.
Have you ever {travelled|traveled} alone?|Ai călătorit vreodată singur?
I've lost my passport.|Mi-am pierdut pașaportul.
@k-a2-4
I haven't finished yet.|N-am terminat încă.
Whose turn is it to cook?|Cui îi vine rândul la gătit?
Can you give me a hand?|Îmi dai o mână de ajutor?
@k-a2-5
What time shall we meet?|La ce oră ne întâlnim?
Shall I bring anything?|Să aduc ceva?
I'm looking forward to it!|Abia aștept!
@k-a2-6
I'm allergic to nuts.|Sunt alergic la nuci.
You don't have to pay for it.|Nu trebuie să plătești pentru asta.
It hurts when I move my arm.|Mă doare când mișc brațul.
@k-a2-7
Is there anything without milk?|Aveți ceva fără lapte?
It's too expensive for me.|E prea scump pentru mine.
Could I have the receipt, please?|Îmi puteți da bonul, vă rog?
@k-a2-8
I used to work in a shop.|Lucram într-un magazin.
What are your strengths?|Care sunt punctele tale forte?
When can you start?|Când puteți începe?
@k-a2-9
The battery is almost empty.|Bateria e aproape descărcată.
Could you speak up? I can't hear you.|Poți vorbi mai tare? Nu te aud.
How do I turn it off?|Cum îl opresc?
@k-a2-10
It's getting dark.|Se întunecă.
Look at that view!|Uite ce priveliște!
This cheese is made in our village.|Brânza asta se face în satul nostru.
@k-b1-1
We've been friends for ages.|Suntem prieteni de o veșnicie.
I'm sorry, I didn't mean to hurt you.|Iartă-mă, n-am vrut să te rănesc.
I can't stand being ignored.|Nu suport să fiu ignorat.
@k-b1-2
I had never seen him before.|Nu-l mai văzusem niciodată.
Can you describe the man?|Îl puteți descrie pe bărbat?
Something didn't feel right.|Ceva nu era în regulă.
@k-b1-3
How far is it from the nearest shop?|Cât de departe e de cel mai apropiat magazin?
We're moving house next month.|Ne mutăm luna viitoare.
I'm not used to driving on the left.|Nu sunt obișnuit să conduc pe stânga.
@k-b1-4
I'm a bit short of money this month.|Stau cam prost cu banii luna asta.
What would you do in my place?|Ce ai face în locul meu?
It's not worth the money.|Nu merită banii.
@k-b1-5
He told me not to worry.|Mi-a spus să nu-mi fac griji.
Could we reschedule the meeting?|Am putea reprograma ședința?
I'll get back to you by Friday.|Revin cu un răspuns până vineri.
@k-b1-6
A lot of water is wasted every day.|Se irosește multă apă în fiecare zi.
Nothing will change unless we act.|Nu se schimbă nimic dacă nu acționăm.
It was discovered by accident.|A fost descoperit din întâmplare.
@k-b1-7
Could you tell me how to get there?|Îmi puteți spune cum ajung acolo?
We should have booked in advance.|Ar fi trebuit să rezervăm din timp.
You've been here before, haven't you?|Ai mai fost aici, nu-i așa?
@k-b1-8
I'm fed up with this cold.|M-am săturat de răceala asta.
She can't be serious!|Nu poate să vorbească serios!
Take a deep breath and calm down.|Respiră adânc și liniștește-te.
@k-b1-9
I'm having my car repaired.|Îmi repară mașina la service.
It stopped working all of a sudden.|A încetat brusc să funcționeze.
Would you mind sending it again?|Te-ar deranja să-l trimiți încă o dată?
@k-b1-10
As far as I know, it's not true.|Din câte știu eu, nu e adevărat.
It depends on the situation.|Depinde de situație.
Let me give you an example.|Să-ți dau un exemplu.
@k-b2-1
It never occurred to me before.|Nu mi-a trecut niciodată prin minte până acum.
I've come a long way since then.|Am evoluat mult de atunci.
There's no point in regretting it.|N-are rost să regreți.
@k-b2-2
We'll have finished it by Friday.|Până vineri îl vom fi terminat.
I'll do my best, but I can't promise.|O să fac tot posibilul, dar nu pot promite.
It's not up to me to decide.|Nu depinde de mine să hotărăsc.
@k-b2-3
I could do with a good night's sleep.|Mi-ar prinde bine un somn bun.
It's nothing to worry about.|Nu e motiv de îngrijorare.
You needn't have come so early.|Nu era nevoie să vii atât de devreme.
@k-b2-4
There must be another explanation.|Trebuie să existe altă explicație.
I didn't see it coming.|Nu m-am așteptat la asta.
What makes you think so?|Ce te face să crezi asta?
@k-b2-5
It's supposed to save time.|Ar trebui să economisească timp.
How does it work, exactly?|Cum funcționează, mai exact?
It's still in its early stages.|E încă la început.
@k-b2-6
Where did you get that information from?|De unde ai informația asta?
You're taking it out of context.|Scoți lucrurile din context.
I didn't mean it like that.|N-am vrut să spun asta.
@k-b2-7
It's now or never.|Acum ori niciodată.
The sooner we start, the better.|Cu cât începem mai repede, cu atât mai bine.
It could have been much worse.|Putea fi mult mai rău.
@k-b2-8
I can't recommend it highly enough.|Îl recomand din toată inima.
It wasn't my cup of tea.|N-a fost pe gustul meu.
I'd go back in a heartbeat.|M-aș întoarce fără să stau pe gânduri.
@k-b2-9
In spite of everything, I'm hopeful.|În ciuda tuturor, sunt plin de speranță.
That's easier said than done.|E mai ușor de zis decât de făcut.
We need to find a compromise.|Trebuie să găsim un compromis.
@k-b2-10
I'm a bit rusty.|Mi-am cam ieșit din mână.
Practice makes perfect.|Exersând ajungi la perfecțiune.
I learned it by heart.|L-am învățat pe de rost.
@k-c1-1
I've changed my mind about that.|M-am răzgândit în privința asta.
It speaks volumes about his character.|Spune multe despre caracterul lui.
I can't quite put my finger on it.|Nu pot spune exact ce anume e.
@k-c1-2
Let's agree to disagree.|Să rămânem fiecare la părerea lui.
What would it take to change your mind?|Ce te-ar face să te răzgândești?
I'd like to run something by you.|Aș vrea să-ți cer părerea despre ceva.
@k-c1-3
The benefits outweigh the risks.|Beneficiile sunt mai mari decât riscurile.
Correlation is not causation.|Corelația nu înseamnă cauzalitate.
It raises more questions than it answers.|Ridică mai multe întrebări decât lămurește.
@k-c1-4
It's a step in the right direction.|E un pas în direcția bună.
No one is above the law.|Nimeni nu e mai presus de lege.
Change won't happen overnight.|Schimbarea nu vine peste noapte.
@k-c1-5
It's too good to be true.|E prea frumos ca să fie adevărat.
You get what you pay for.|Primești cât plătești.
It all comes down to supply and demand.|Totul se reduce la cerere și ofertă.
@k-c1-6
Don't jump to conclusions.|Nu trage concluzii pripite.
Let's look at the bigger picture.|Să privim imaginea de ansamblu.
That's beside the point.|Asta n-are legătură cu subiectul.
@k-c1-7
It left a lasting impression on me.|Mi-a lăsat o impresie de durată.
It's open to interpretation.|Poate fi interpretat în mai multe feluri.
There's more to it than meets the eye.|E mai mult decât pare la prima vedere.
@k-c1-8
We can't afford to look the other way.|Nu ne permitem să întoarcem privirea.
Prevention is better than cure.|E mai bine să previi decât să tratezi.
We're running out of time.|Nu mai avem timp.
@k-c1-9
There are two sides to every story.|Orice poveste are două fețe.
Justice must be seen to be done.|Dreptatea trebuie și să se vadă că se face.
They finally buried the hatchet.|În sfârșit au îngropat securea războiului.
@k-c1-10
I stand corrected.|Recunosc că am greșit.
It's on the tip of my tongue.|Îmi stă pe limbă.
You took the words right out of my mouth.|Mi-ai luat vorba din gură.
`;

export const PHRASES2 = {};
let cur;
for (const l of TEXT.trim().split('\n')) {
  if (l[0] === '@') { cur = PHRASES2[l.slice(1)] = []; continue; }
  const [en, ro] = l.split(/\|(?![^{}]*\})/).map((x) => x.trim());
  cur.push({ en, ro });
}
