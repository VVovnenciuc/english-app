// Întrebări orale pe capitol: @capitol, apoi un rând = întrebarea|traducerea|răspuns-model.
const TEXT = `
@k-a1-1
What's your name and where are you from?|Cum te cheamă și de unde ești?|My name is Omar and I'm from Egypt. I live in Cairo with my family.
Which languages do you speak?|Ce limbi vorbești?|I speak Spanish and a little English. I'm learning English because I like films.
@k-a1-2
Tell me about your family.|Povestește-mi despre familia ta.|I have a small family. My mother is a nurse and my father is a driver. I have one sister, and her name is Lucy.
When is your birthday? How old are you?|Când e ziua ta? Câți ani ai?|My birthday is on the 3rd of June. I'm twenty-eight years old.
@k-a1-3
What have you got in your bag?|Ce ai în geantă?|I've got my phone, my keys and an umbrella. I've also got a small book and a bottle of water.
Describe one of your {favourite|favorite} things.|Descrie unul dintre lucrurile tale preferate.|My {favourite|favorite} thing is my bike. It's red and quite old, but it's very good.
@k-a1-4
What do you do on a normal day?|Ce faci într-o zi obișnuită?|I get up at seven and have breakfast. I start work at nine and finish at five. In the evening I cook and read.
What do you usually do at the weekend?|Ce faci de obicei în weekend?|On Saturdays I usually go shopping. On Sundays I never get up early. I often have lunch with my friends.
@k-a1-5
Describe your home.|Descrie-ți locuința.|I live in a small {flat|apartment}. There are two rooms, a kitchen and a bathroom. There isn't a garden, but there's a nice balcony.
What is there in your {favourite|favorite} room?|Ce este în camera ta preferată?|My {favourite|favorite} room is the living room. There's a big sofa under the window and there are some plants on the table.
@k-a1-6
What do you usually eat and drink for breakfast?|Ce mănânci și ce bei de obicei la micul dejun?|I usually have some bread with cheese and a cup of tea. At the weekend I eat eggs. I don't drink much coffee.
You are in a café. What would you like to order?|Ești într-o cafenea. Ce ai vrea să comanzi?|I'd like a tomato soup and a cheese sandwich, please. And can I have some water, please?
@k-a1-7
How do I get from your home to the nearest shop?|Cum ajung de la tine de acasă la cel mai apropiat magazin?|Go out of the house and turn right. Go straight on for five minutes. The shop is on the left, next to the school.
How do you travel to work or school?|Cum mergi la serviciu sau la școală?|I usually go by bus because it's cheap. It takes about twenty minutes. Sometimes I walk.
@k-a1-8
What do you like doing in your free time?|Ce îți place să faci în timpul liber?|I like playing tennis and listening to music. I can play the guitar, but I can't sing!
What are you wearing today? What's the weather like?|Cu ce ești îmbrăcat azi? Cum e vremea?|I'm wearing jeans and a blue {jumper|sweater}. It's cold and windy today, but it isn't raining.
@k-a1-9
What do you do? Do you like your job?|Cu ce te ocupi? Îți place munca ta?|I'm a cook in a small restaurant. I like my job because the people are friendly, but I work in the evenings.
Where were you yesterday?|Unde ai fost ieri?|I was at work in the morning. In the evening I was at home with my children. We were very tired.
@k-a1-10
What did you do last weekend?|Ce ai făcut weekendul trecut?|On Saturday I visited my grandparents and we had lunch together. On Sunday I stayed at home and watched a film.
What are you going to do next summer?|Ce ai de gând să faci vara viitoare?|I'm going to travel to Greece with two friends. We're going to swim every day and eat a lot of fish.
@k-a2-1
Describe your best friend.|Descrie-ți cel mai bun prieten.|My best friend is called Ana. She's tall with short dark hair. She's more talkative than me and she's the funniest person I know.
Who are you most similar to in your family?|Cu cine semeni cel mai mult din familie?|I'm similar to my father. We're both quiet and we like the same music. But he's more patient than I am.
@k-a2-2
Tell me about something funny that happened to you.|Povestește-mi ceva amuzant ce ți s-a întâmplat.|Last year I was waiting for a train when I fell asleep. When I woke up, the train was leaving. A man was laughing, and then I started to laugh too.
What were you doing at eight o'clock last night?|Ce făceai aseară la ora opt?|At eight o'clock I was cooking dinner. My brother was watching TV and the dog was sleeping on the sofa.
@k-a2-3
What's the most interesting place you have ever visited?|Care e cel mai interesant loc pe care l-ai vizitat vreodată?|I've been to many places, but the most interesting was Istanbul. I went there two years ago. The food was fantastic and I met some lovely people.
Is there something you have never done but would like to do?|E ceva ce n-ai făcut niciodată, dar ai vrea să faci?|I've never seen the Northern Lights. I'd like to go to Norway one winter, but it's quite expensive.
@k-a2-4
Who does the housework in your home?|Cine face treburile casnice la tine acasă?|We share it. My wife does the cooking and I do the washing-up. I've already {hoovered|vacuumed} this week, but I haven't cleaned the windows yet.
How long have you lived in your home? Do you like it?|De când locuiești în casa ta? Îți place?|I've lived here for five years, since 2020. I like it because it's light and quiet, but the kitchen is too small.
@k-a2-5
What are your plans for next weekend?|Ce planuri ai pentru weekendul viitor?|On Saturday I'm meeting my cousin for lunch. If the weather is good, we'll go to the lake. On Sunday I'm not doing anything.
How do people celebrate birthdays in your family?|Cum se sărbătoresc zilele de naștere în familia ta?|We always have a cake and invite the family. This year I'm going to have a party in the garden. I think about twenty people will come.
@k-a2-6
What do you do to stay healthy?|Ce faci ca să rămâi sănătos?|I go swimming twice a week and I try to sleep for eight hours. I know I should eat less sugar.
Your friend has a bad cold. What advice can you give?|Prietenul tău e răcit rău. Ce sfaturi îi poți da?|You should stay in bed and drink a lot of tea. You shouldn't go to work. If you don't feel better in three days, you should see a doctor.
@k-a2-7
Do you prefer shopping online or in shops? Why?|Preferi cumpărăturile online sau în magazine? De ce?|I prefer shops because I can try the clothes on. Online shopping is quicker, but sometimes things are too small and I have to send them back.
How do you make your {favourite|favorite} dish?|Cum prepari mâncarea ta preferată?|I love vegetable soup. You need some potatoes, a few carrots and a little salt. First, cut the vegetables. Then cook them for thirty minutes.
@k-a2-8
What was your {favourite|favorite} subject at school?|Care era materia ta preferată la școală?|I liked history best because we had a teacher who told great stories. I used to hate {maths|math}, but now I use it every day.
Describe your perfect job.|Descrie-ți locul de muncă perfect.|I'd like a job which isn't boring. I want to work with people who are friendly, and I'd like to work from home two days a week.
@k-a2-9
What do you use your phone for?|La ce îți folosești telefonul?|I use it for almost everything: messages, photos, maps and music. I also use it to pay in shops. I don't play games on it.
Tell me about a problem you had with technology.|Povestește despre o problemă pe care ai avut-o cu tehnologia.|Last month I couldn't log in to my email because I had a new phone. I called the help desk and they told me what to do. It took an hour.
@k-a2-10
Do you prefer the city or the countryside? Why?|Preferi orașul sau satul? De ce?|I prefer the countryside because it's quieter and the air is cleaner. But there are more things to do in the city.
What do you do to protect the environment?|Ce faci pentru a proteja mediul?|I recycle paper and glass, and I take my own bags to the shop. In my town, plastic is collected every Tuesday.
@k-b1-1
How long have you known your closest friend, and how did you meet?|De când îl știi pe cel mai apropiat prieten și cum v-ați cunoscut?|I've known Karim for twelve years. We met at university, when we were sharing a kitchen. We've been playing football together every Thursday since then.
What makes a good relationship?|Ce face ca o relație să fie bună?|I think trust is the most important thing. You also have to listen to each other. My grandparents have been together for fifty years, and they still laugh a lot.
@k-b1-2
Tell me about a time when something was lost or stolen.|Povestește despre o dată când s-a pierdut sau s-a furat ceva.|A few years ago I left my wallet on a train. By the time I noticed, the train had already left. Luckily, a student had found it and she posted it to me.
Do you enjoy crime stories? Why do you think they are so popular?|Îți plac poveștile polițiste? De ce crezi că sunt atât de populare?|Yes, I do. I like trying to guess who did it. I think people enjoy them because the mystery is usually solved in the end.
@k-b1-3
How has your lifestyle changed in the last ten years?|Cum ți s-a schimbat stilul de viață în ultimii zece ani?|I used to go out every weekend, but now I prefer quiet evenings. I've taken up cooking, and I'm still getting used to waking up early.
Describe the house you would like to live in.|Descrie casa în care ai vrea să locuiești.|I'd like a small house near a forest, with a big kitchen and lots of light. As soon as I've saved enough money, I'll start looking for one.
@k-b1-4
What would you do if you won a million euros?|Ce ai face dacă ai câștiga un milion de euro?|If I won a million euros, I'd buy a house for my parents first. I wouldn't stop working, but I'd work fewer hours and travel more.
Are you good at saving money?|Te pricepi să economisești?|Not really. I try to save a little every month, but I often spend it on books. I wish I were more careful, like my sister.
@k-b1-5
Tell me about a conversation you had at work or school recently.|Povestește despre o discuție recentă de la serviciu sau de la școală.|Last week my boss asked me if I could work on a new project. I told her that I was very busy, and she said she would find someone to help me.
Would you rather work in a team or alone?|Ai prefera să lucrezi în echipă sau singur?|It depends on the task. I enjoy working in a team because you can share ideas. However, when I have to concentrate, I'd rather work alone.
@k-b1-6
What is the biggest environmental problem in your area?|Care e cea mai mare problemă de mediu din zona ta?|I'd say it's traffic. Too many people drive to work, so the air is polluted. If the buses were more frequent, people would leave their cars at home.
Which invention could you not live without?|Fără ce invenție n-ai putea trăi?|I couldn't live without the washing machine! It was invented a long time ago, but it still saves us hours every week.
@k-b1-7
Describe a trip that didn't go as planned.|Descrie o călătorie care n-a mers conform planului.|Two years ago we missed our ferry because we had read the timetable wrong. If we had checked it, we would have arrived on time. In the end we found a lovely little hotel.
Which customs from your country would surprise visitors?|Ce obiceiuri din țara ta i-ar surprinde pe vizitatori?|In my country you should take off your shoes when you enter a house. Guests are always given something to eat, even if they aren't hungry!
@k-b1-8
What do you do when you feel stressed?|Ce faci când ești stresat?|I usually go for a long walk without my phone. When I had exams, I should have done that more often. Talking to a friend also helps me calm down.
What makes you really happy?|Ce te face cu adevărat fericit?|Small things, mostly: a good breakfast, a call from my son, or finishing a difficult job. I feel proud when I manage to do something new.
@k-b1-9
Could you live without the internet for a week?|Ai putea trăi o săptămână fără internet?|It would be difficult, because I work online. But I might enjoy it on {holiday|vacation}. I'd read more and I'd have time to think.
Do you repair things or have them repaired?|Repari lucrurile sau le dai la reparat?|I can fix simple things, like a bike. But I have my car serviced once a year, and last month I had my laptop repaired.
@k-b1-10
Where do you get your news, and do you trust it?|De unde îți iei știrile și ai încredere în ele?|I read two news websites and listen to the radio. I don't believe everything I see on social media. If a story sounds strange, I check it somewhere else.
Should public transport be free? Give your opinion.|Ar trebui să fie gratuit transportul public? Spune-ți părerea.|In my opinion, it should. On the one hand, it would be expensive for the city. On the other hand, there would be fewer cars, which would make the air cleaner.
@k-b2-1
Describe a decision that changed your life.|Descrie o decizie care ți-a schimbat viața.|I'd been working in a bank for six years when I decided to retrain as a nurse. It was a risk, but by the end of the first month I knew I had made the right choice.
What will your life look like in ten years' time?|Cum va arăta viața ta peste zece ani?|I hope I'll be living closer to the sea. By then I'll have paid off my {flat|apartment}, and my children will have left home. I may even have learned to sail.
@k-b2-2
What does success mean to you?|Ce înseamnă succesul pentru tine?|For me, success isn't about money. It's being able to choose how I spend my time. Unless I enjoy what I do, a high salary means very little.
What are the advantages and disadvantages of working for yourself?|Care sunt avantajele și dezavantajele de a lucra pe cont propriu?|You're free to make your own decisions, and nobody tells you when to start. The downside is that your income is uncertain, and you're likely to work longer hours.
@k-b2-3
Why do so many people find it hard to change unhealthy habits?|De ce le e greu atâtor oameni să-și schimbe obiceiurile nesănătoase?|I suppose it's because the benefits aren't immediate. If you skip the gym today, nothing happens. People ought to start with something so small that they can't fail.
Is stress always bad for us?|E stresul mereu dăunător?|Not necessarily. A little stress can help you concentrate. It becomes harmful when you can't switch off. I wish I had understood that when I was younger.
@k-b2-4
What should you do if you witness a crime?|Ce ar trebui să faci dacă ești martor la o infracțiune?|You should call the police and try to remember as many details as possible. You'd better not get involved yourself, because it might be dangerous.
Is prison the best way to deal with criminals?|E închisoarea cea mai bună cale de a trata infractorii?|For violent crimes it may be necessary. However, people who have made a small mistake could be given community service instead. Otherwise they may come out worse than before.
@k-b2-5
Which recent invention has had the greatest impact on daily life?|Ce invenție recentă a avut cel mai mare impact asupra vieții de zi cu zi?|Probably the smartphone, which has replaced the camera, the map and the diary. It's thought to have changed the way we concentrate too, and not always for the better.
Should we be worried about artificial intelligence?|Ar trebui să ne îngrijoreze inteligența artificială?|To some extent. It can detect diseases earlier than doctors can, which is wonderful. What worries me is that decisions may be made by systems nobody fully understands.
@k-b2-6
How can you tell whether a news story is reliable?|Cum îți dai seama dacă o știre e de încredere?|First, I look at who published it and when. If other newspapers haven't reported it, I'm suspicious. I'd also recommend checking whether the photo is genuine.
Has social media improved the way we communicate?|Au îmbunătățit rețelele sociale modul în care comunicăm?|In some ways, yes. It's helped me keep in touch with relatives abroad. That said, people tend to react before thinking, and arguments get out of hand very easily.
@k-b2-7
Who should do more for the planet: governments or individuals?|Cine ar trebui să facă mai mult pentru planetă: guvernele sau oamenii?|Both, but governments have more power. Not only can they change laws, but they can also invest in clean energy. If they had acted sooner, we wouldn't be in this situation now.
Would you give up flying to protect the climate?|Ai renunța la avion ca să protejezi clima?|I'd find it hard, because my family lives abroad. I'd rather fly less and stay longer. For shorter trips, I always take the train.
@k-b2-8
Tell me about a book or film that really moved you.|Povestește despre o carte sau un film care te-a emoționat cu adevărat.|What I loved about the film was its silence. It's about an old man who teaches a girl to play the piano. It sounds sentimental, but it isn't. I ended up seeing it three times.
What is the difference between a tourist and a {traveller|traveler}?|Care e diferența dintre un turist și un călător?|A tourist ticks off the sights, whereas a {traveller|traveler} is curious about how people live. Having said that, I've been both, sometimes on the same day.
@k-b2-9
Is the gap between rich and poor growing in your country?|Crește diferența dintre bogați și săraci în țara ta?|It seems so. Although wages have gone up, rents have risen twice as fast. As a result, many young people can't afford to leave home, even though they work full-time.
Should rich people pay much higher taxes?|Ar trebui ca cei bogați să plătească impozite mult mai mari?|I'm in {favour|favor} of it, as long as the money is spent wisely. On the other hand, if taxes are too high, some companies will move elsewhere so as to pay less.
@k-b2-10
Is a university degree still worth it?|Mai merită o diplomă universitară?|It depends on the field. You can't become a surgeon without one, whereas many programmers are self-taught. What matters most is that you never stop learning.
What is the best way to learn a foreign language?|Care e cea mai bună metodă de a învăța o limbă străină?|Little and often, I'd say. Neither grammar books nor films are enough on their own. I only made real progress once I'd stopped being afraid of making mistakes.
@k-c1-1
To what extent are we shaped by our childhood?|În ce măsură ne modelează copilăria?|Considerably, I'd argue, though not irreversibly. What we experience early on sets a pattern, but it needn't be our fate. I know people who had every reason to be bitter and yet are remarkably generous.
Do you trust your intuition?|Ai încredere în intuiția ta?|Up to a point. When it comes to people, my gut feeling is seldom wrong. With money, however, I'd much rather rely on figures, having learned that the hard way.
@k-c1-2
What distinguishes a great leader from a good one?|Ce îl deosebește pe un lider extraordinar de unul bun?|A good leader makes sound decisions; a great one makes other people capable of making them. It takes a certain humility to hire people who are cleverer than you are.
Describe a negotiation or compromise you were part of.|Descrie o negociere sau un compromis la care ai luat parte.|My brother and I inherited {a flat|an apartment}. He wanted to sell; I didn't. Had we not brought in a neutral friend, we might still be arguing. In the end we rented it out and split the income.
@k-c1-3
Should scientists be free to research anything they like?|Ar trebui ca oamenii de știință să poată cerceta orice?|Curiosity should be free, but its applications shouldn't. It's essential that research with irreversible effects be reviewed independently. Otherwise we risk asking whether we should only after we have.
Would you want to know your genetic risk of disease?|Ai vrea să-ți cunoști riscul genetic de boală?|I'm in two minds about it. If something could be done, then by all means. But were it an incurable condition, I suspect the knowledge would cast a shadow over the healthy years.
@k-c1-4
Why has trust in politicians declined?|De ce a scăzut încrederea în politicieni?|I'd put it down to broken promises and a lack of accountability. Rarely does anyone admit to a mistake. What people resent is not the failure itself so much as the excuses.
How can ordinary people influence those in power?|Cum pot oamenii obișnuiți să-i influențeze pe cei de la putere?|More than they imagine, especially locally. Not until our street got {organised|organized} did the council take us seriously. A petition may be ignored; two hundred people at a meeting can't be.
@k-c1-5
Has {globalisation|globalization} done more good than harm?|A făcut globalizarea mai mult bine decât rău?|On balance, yes, but the benefits have been unevenly spread. It has lifted millions out of poverty, while whole industrial towns have been left behind. The two facts are equally true.
How much are you influenced by advertising?|Cât de mult ești influențat de reclame?|I'd love to say not at all, but that would be naive. I know perfectly well that a discount is meant to create urgency, and yet I do fall for it from time to time.
@k-c1-6
Should there be limits to freedom of speech?|Ar trebui să existe limite ale libertății de exprimare?|There already are: inciting violence, for instance. The tricky part is who decides. I'd be wary of giving that power to governments, let alone to companies whose profits depend on outrage.
How do you avoid living in an information bubble?|Cum eviți să trăiești într-o bulă informațională?|I make a point of reading a newspaper I disagree with. It's irritating, admittedly, but it has changed my mind more than once. An algorithm would never have suggested it.
@k-c1-7
Can art be separated from the artist?|Poate fi arta separată de artist?|It's a question I keep coming back to. A painting doesn't become ugly because its painter was cruel. Still, once you know, you can't unsee it, and I find myself less willing to pay for the ticket.
Is it worth spending public money on the arts?|Merită cheltuiți bani publici pentru artă?|I firmly believe so. A society that funds only what is useful soon forgets what usefulness is for. That said, the money should reach small {theatres|theaters}, not just the grand opera houses.
@k-c1-8
What would a truly sustainable city look like?|Cum ar arăta un oraș cu adevărat sustenabil?|Everything you need would be within a fifteen-minute walk. Rainwater would be collected, roofs would be green, and cars would be the exception rather than the rule. It's nowhere near as utopian as it sounds.
Are you optimistic about the future of the planet?|Ești optimist în privința viitorului planetei?|Cautiously so. The solutions exist; what's lacking is the will to apply them. The longer we wait, the more it will cost, but giving up strikes me as a luxury we can't afford.
@k-c1-9
Can a country come to terms with a difficult past?|Poate o țară să se împace cu un trecut dificil?|It can, provided it's prepared to look at it honestly. Monuments alone aren't enough; what counts is what is taught in schools. Silence, however well meant, tends to pass the wound on.
Is the law always just?|E legea mereu dreaptă?|By no means. Slavery was once perfectly legal. The law reflects the values of its time, and it falls to each generation to question it, preferably through the courts rather than in the streets.
@k-c1-10
How has learning English changed you?|Cum te-a schimbat învățarea limbii engleze?|It's made me more patient, chiefly with myself. I've also become more direct at work, oddly enough. There are things I find easier to say in English, as though the distance gave me courage.
What advice would you give someone who has just started learning?|Ce sfat i-ai da cuiva care abia a început să învețe?|Speak from the very first day, however clumsily. Nobody remembers your mistakes but you. And find something you'd enjoy even if it weren't good for your English; that's what will keep you going.
`;

const cut = (s) => s.split(/\|(?![^{}]*\})/).map((x) => x.trim());
export const ORAL = {};
let cur;
for (const l of TEXT.trim().split('\n')) {
  if (l[0] === '@') { cur = ORAL[l.slice(1)] = []; continue; }
  const [en, ro, model] = cut(l);
  cur.push({ en, ro, model });
}
