// Test de plasare adaptiv: bancă de 300 de întrebări (60 pe nivel, A1→C1).
// Pe nivel: 24 gramatică (g), 15 vocabular/colocații (v), 12 citire (r), 9 ascultare (l, citit de vocea aplicației).
// Format: g|abilitate|întrebare|corect|greșit|greșit|greșit · v|abilitate|… · r|cheie text|întrebare|… · l|text audio|întrebare|…
// Abilitățile (pentru „puncte slabe”) sunt descrise în SKILLS. Marcaj {GB|US} acceptat.

export const SKILLS = {
  be: 'verbul „to be” și „have got”', present: 'Present Simple / Continuous', past: 'Past Simple / Continuous',
  perfect: 'timpurile perfecte (Present / Past Perfect)', future: 'viitorul (will, going to, Present Continuous)',
  modals: 'verbele modale', cond: 'propozițiile condiționale', passive: 'diateza pasivă', reported: 'vorbirea indirectă',
  articles: 'articolele (a/an/the)', prep: 'prepozițiile', compar: 'comparativul și superlativul', quest: 'întrebările',
  relative: 'propozițiile relative', verbpat: 'gerunziu / infinitiv după verbe', quant: 'cuantificatorii (some, any, much…)',
  pronouns: 'pronumele', advanced: 'structurile avansate (inversiune, cleft, subjonctiv)', linkers: 'cuvintele de legătură',
  vocab: 'vocabularul', colloc: 'colocațiile', phrasal: 'phrasal verbs', wordform: 'formarea cuvintelor',
  reading: 'înțelegerea textului citit', listening: 'înțelegerea după auz',
};

const TEXTS = {
  a1a: 'Hi, I\'m Ana. I\'m from Spain, but I live in London. I work in a café near the station. I start work at seven o\'clock in the morning. On Sundays I don\'t work. I go to the park with my dog.',
  a1b: 'Tom\'s family is small. He has one sister, Lucy. She is twelve and he is fifteen. Their mother is a doctor and their father is a teacher. They have a cat called Max. Max sleeps all day.',
  a1c: 'NOTICE: The library is open from Monday to Friday, 9 am to 6 pm. On Saturdays it opens at 10 am and closes at 1 pm. It is closed on Sundays. Please do not eat or drink in the library.',
  a1d: 'Dear Sam, I\'m on holiday in Italy with my friends. The weather is hot and sunny. Our hotel is next to the beach. We swim every morning and in the evening we eat pizza. See you next week! Mia',
  a1e: 'Kenji gets up at six thirty. He has a shower and drinks a cup of green tea. He doesn\'t eat breakfast at home. He takes the bus to work and buys a sandwich at a shop near his office.',
  a1f: 'For sale: a blue bicycle, three years old, in very good condition. Price: £60. It is good for a child of ten to fourteen. Call Peter after 5 pm on 07700 900123.',
  a2a: 'Last summer, Carla visited her grandparents in a small village in Portugal. She stayed there for three weeks. Every day she helped her grandfather in the garden. She didn\'t miss the city at all, but she missed her friends.',
  a2b: 'The museum is closed for repairs until 15 March. During this time, our shop and café will stay open. School groups who booked visits for February can choose a new date or get their money back.',
  a2c: 'Hi Leo, thanks for the invitation! I\'d love to come to your party on Saturday, but I can\'t arrive before nine because I\'m working until eight. Shall I bring something to drink? Ravi',
  a2d: 'Many people think that cats don\'t like water, but some cats love it. The Turkish Van, for example, often swims in lakes. Experts say it is important to let a cat decide for itself.',
  a2e: 'Our town has a new sports {centre|center}. It has a swimming pool, a gym and two tennis courts. It\'s cheaper for students: they pay half price from Monday to Thursday. It opens at 6 am, so you can swim before work.',
  a2f: 'When Nadia moved to Canada, she couldn\'t speak much English. She took evening classes and watched films with subtitles. After a year she found a job at a hotel, where she now uses English every day.',
  b1a: 'More and more people are choosing to work from home at least two days a week. Supporters say it saves time and money on travel, but some managers worry that teams communicate less. Recent surveys suggest that most employees would leave a job that did not allow any remote work.',
  b1b: 'When I arrived at the airport, I {realised|realized} I had left my passport on the kitchen table. Luckily, my flight was in the evening, so my brother had time to bring it. I\'ve never been so grateful to him, and since then I always check my documents twice.',
  b1c: 'The city council has decided to close the main street to cars every Sunday from May to September. Shop owners were worried at first, but a trial last year showed that more people came to the {centre|center} on foot and by bike, and many shops actually sold more.',
  b1d: 'Volunteering is not only good for the community but also for the volunteers themselves. Studies show that people who help others regularly feel less stressed and more satisfied with their lives. Even one hour a week can make a difference.',
  b1e: 'Dear Ms Novak, I am writing to complain about the headphones I ordered from your website. They arrived two weeks late and one side does not work. I would like a full refund rather than a replacement. Yours sincerely, David Okafor',
  b1f: 'Although the film had received excellent reviews, I found it disappointing. The first half was slow, and the ending was easy to guess. However, the actors were brilliant, especially the young girl who played the main character.',
  b2a: 'The idea that we only use ten per cent of our brains is a myth. Brain scans show that we use virtually every part of the brain, and that even simple tasks activate several areas. The myth probably survives because it suggests we have huge untapped potential, which is an attractive thought.',
  b2b: 'Despite repeated warnings from scientists, the town went ahead with building houses on the flood plain. Three years later, after the heaviest rainfall in a century, hundreds of homes were damaged. Residents are now demanding to know why the council ignored the experts.',
  b2c: 'Remote villages in Scotland are offering free land and cheap housing to young families in an attempt to reverse decades of population decline. Not everyone is convinced: critics argue that without reliable internet and public transport, newcomers are unlikely to stay for long.',
  b2d: 'I had always assumed that learning to play the piano as an adult would be pointless, since children seem to pick it up so much faster. But after six months of lessons I can play simple pieces, and the sense of achievement has been worth every frustrating hour of practice.',
  b2e: 'Fast fashion has made clothes cheaper than ever, but at a cost. The industry is responsible for a significant share of global water pollution, and many garments are worn only a handful of times before being thrown away. Some brands now offer repair services to encourage customers to keep clothes longer.',
  b2f: 'Job interviews are notoriously poor at predicting how well someone will perform. Interviewers tend to {favour|favor} candidates who are similar to themselves, and first impressions often outweigh actual evidence. Structured interviews, in which every candidate answers the same questions, are considerably more reliable.',
  c1a: 'Proponents of a four-day working week contend that productivity need not suffer when hours are reduced; indeed, several trials have reported gains. {Sceptics|Skeptics}, however, point out that such trials tend to involve self-selecting companies, which makes it hard to generalise the findings to the economy as a whole.',
  c1b: 'It was not until the letters were discovered in an attic in 1987 that historians began to reassess the poet\'s reputation. Far from being the recluse portrayed by early biographers, she had maintained a lively correspondence with many of the leading intellectuals of her day.',
  c1c: 'Few would dispute that social media has transformed political campaigning. What remains contested is whether it has strengthened democracy by giving a voice to the marginalised, or eroded it by rewarding outrage and fragmenting public debate into isolated echo chambers.',
  c1d: 'The museum\'s decision to return the bronzes to their country of origin has been hailed as a landmark. Yet some curators fear it sets a precedent that could empty Western collections, while others counter that such fears merely reveal how much of those collections was acquired through dubious means.',
  c1e: 'Had the engineers heeded the early warning signs, the bridge might never have collapsed. The subsequent inquiry concluded that a culture of cost-cutting, rather than any single error, lay at the root of the disaster, and recommended sweeping changes to the way public contracts are awarded.',
  c1f: '{Behavioural|Behavioral} economists have long argued that people are not the rational actors of classical theory. We overvalue what we already own, fear losses more than we value equivalent gains, and are swayed by the way choices are framed. Governments have increasingly drawn on these insights to "nudge" citizens towards better decisions.',
};

const BANK = `
#A1
g|be|My brother ___ a doctor.|is|are|am|be
g|be|___ you from Italy?|Are|Is|Do|Am
g|be|They ___ at home now.|are|is|am|be
g|be|I ___ hungry. Let's eat!|am|is|are|have
g|present|She ___ in a bank.|works|work|working|is work
g|present|We ___ coffee in the morning.|drink|drinks|drinking|are drink
g|present|___ he like football?|Does|Do|Is|Has
g|present|I ___ like fish.|don't|doesn't|am not|not
g|present|Look! The children ___ in the garden.|are playing|play|plays|is playing
g|articles|I have ___ apple in my bag.|an|a|the|–
g|articles|She is ___ teacher.|a|an|the|–
g|prep|My birthday is ___ May.|in|on|at|to
g|prep|The meeting is ___ Monday.|on|in|at|to
g|prep|I get up ___ seven o'clock.|at|in|on|to
g|quest|___ do you live? – In Paris.|Where|What|Who|When
g|quest|___ is your name?|What|Who|How|Where
g|pronouns|This is my sister. ___ name is Eva.|Her|She|His|Hers
g|pronouns|Can you help ___, please?|me|I|my|mine
g|quant|There ___ two books on the table.|are|is|be|has
g|quant|How ___ is this T-shirt? – Ten pounds.|much|many|old|long
g|past|I ___ in Rome last year.|was|am|were|is
g|past|We ___ a film yesterday.|watched|watch|watching|watches
g|modals|___ you swim?|Can|Do|Are|Does
g|compar|My house is ___ than your house.|bigger|big|biggest|more big
v|vocab|The opposite of "hot" is ___.|cold|warm|big|wet
v|vocab|My father's mother is my ___.|grandmother|aunt|sister|cousin
v|vocab|You sleep in a ___.|bedroom|kitchen|garden|bathroom
v|vocab|We eat soup with a ___.|spoon|knife|fork|plate
v|vocab|Monday, Tuesday, ___, Thursday.|Wednesday|Friday|Sunday|Saturday
v|vocab|I buy bread at the ___.|baker's|library|bank|station
v|vocab|It's raining. Take an ___.|umbrella|ice cream|orange|egg
v|vocab|Ce înseamnă „expensive”?|scump|ieftin|frumos|mare
v|vocab|Ce înseamnă „tired”?|obosit|bolnav|fericit|ocupat
v|vocab|A ___ takes you to the hospital in an emergency.|ambulance|taxi|bike|lorry
v|colloc|I ___ my homework every evening.|do|make|have|take
v|colloc|Let's ___ a photo!|take|do|make|go
v|colloc|She ___ breakfast at eight.|has|does|makes|takes
v|vocab|Twelve plus eight is ___.|twenty|eighteen|thirty|twelve
v|vocab|I'm thirsty. Can I have a glass of ___?|water|bread|cheese|rice
r|a1a|Where does Ana work?|in a café|at the station|in a park|in Spain
r|a1a|When does Ana not work?|on Sundays|in the morning|on Mondays|at seven
r|a1b|How old is Tom?|fifteen|twelve|ten|thirteen
r|a1b|What does Tom's mother do?|She's a doctor.|She's a teacher.|She's a student.|She works in a shop.
r|a1c|When does the library close on Saturdays?|at 1 pm|at 6 pm|at 10 am|It doesn't open.
r|a1c|What can't you do in the library?|eat|read|study|use computers
r|a1d|Where is Mia's hotel?|next to the beach|in the city {centre|center}|near the mountains|next to a restaurant
r|a1d|What's the weather like?|hot and sunny|cold|rainy|windy
r|a1e|How does Kenji go to work?|by bus|by car|on foot|by train
r|a1e|Where does Kenji buy his sandwich?|at a shop near his office|at home|on the bus|at a café near his house
r|a1f|How much is the bicycle?|£60|£16|£600|£6
r|a1f|Who is the bicycle good for?|a child of ten to fourteen|an adult|a baby|a student
l|Hello, my name is David and I'm twenty-five years old.|How old is David?|25|35|52|15
l|The bus leaves at half past eight.|What time does the bus leave?|8:30|8:00|9:30|8:15
l|I'd like a cheese sandwich and an orange juice, please.|What does the person want to drink?|orange juice|apple juice|coffee|water
l|My sister lives in Berlin. She's a nurse.|What's the sister's job?|nurse|teacher|doctor|student
l|The shop is next to the post office, opposite the park.|Where is the shop?|next to the post office|next to the park|behind the bank|opposite the post office
l|It's cold and windy today, so wear a warm coat.|What's the weather like?|cold and windy|hot and sunny|rainy|warm
l|We have English on Tuesdays and Thursdays.|When do they have English?|Tuesdays and Thursdays|Mondays and Wednesdays|every day|at the weekend
l|That's twelve pounds fifty, please.|How much does it cost?|£12.50|£15.20|£2.50|£20.50
l|My phone number is oh seven seven, four nine two.|What is the number?|077 492|077 942|066 492|077 429
#A2
g|past|I ___ my keys yesterday.|lost|lose|have lost|was losing
g|past|What ___ you do last weekend?|did|do|were|have
g|past|I ___ TV when the phone rang.|was watching|watched|am watching|watch
g|past|She ___ to the party because she was ill.|didn't go|didn't went|not went|wasn't go
g|perfect|___ you ever been to London?|Have|Did|Are|Were
g|perfect|I've ___ finished my homework.|just|yet|ever|since
g|perfect|She has lived here ___ 2015.|since|for|from|ago
g|future|Look at those clouds! It ___ rain.|is going to|will|is raining|rains
g|future|I'm tired. I think I ___ go to bed.|will|am going|going to|go to
g|future|We ___ dinner with Sara tomorrow – it's all arranged.|are having|have|will have had|had
g|compar|This is the ___ film I've ever seen.|best|better|good|most good
g|compar|Is French ___ than English?|more difficult|difficulter|most difficult|more difficulter
g|compar|He isn't as tall ___ his brother.|as|than|like|that
g|modals|You ___ wear a seat belt. It's the law.|must|mustn't|don't have to|can
g|modals|You ___ bring food – there's plenty here.|don't have to|mustn't|must|can't
g|modals|___ I open the window? It's hot.|Shall|Will|Do|Must
g|verbpat|I enjoy ___ in the sea.|swimming|swim|to swim|swam
g|verbpat|She wants ___ a doctor.|to become|becoming|become|became
g|quant|We haven't got ___ milk.|any|some|many|a
g|quant|How ___ people came to the party?|many|much|lot|few
g|quant|There's ___ sugar left – just a little.|not much|not many|a lot|few
g|prep|I'm interested ___ history.|in|on|at|of
g|prep|We arrived ___ the airport late.|at|to|in|on
g|relative|That's the man ___ lives next door.|who|which|where|what
v|vocab|I need to ___ some money from the cash machine.|take out|take off|take up|take on
v|vocab|The opposite of "cheap" is ___.|expensive|poor|rich|free
v|vocab|We stayed in a ___ near the beach.|hotel|hospital|factory|prison
v|vocab|My flight was ___, so I waited for three hours.|delayed|{cancelled|canceled}|missed|booked
v|colloc|Can you ___ me a {favour|favor}?|do|make|give|take
v|colloc|I need to ___ an appointment with the dentist.|make|do|have|take
v|colloc|Don't ___ a noise – the baby's asleep.|make|do|give|have
v|phrasal|Please ___ your coat. It's warm in here.|take off|put on|turn off|get off
v|phrasal|Can you ___ the music? It's too loud.|turn down|turn up|turn on|turn over
v|vocab|Ce înseamnă „to borrow”?|a împrumuta (de la cineva)|a da înapoi|a cumpăra|a vinde
v|vocab|Ce înseamnă „crowded”?|aglomerat|liniștit|murdar|gol
v|vocab|A person who repairs cars is a ___.|mechanic|chef|plumber|pilot
v|prep|I'm looking forward ___ seeing you.|to|for|at|of
v|wordform|She is a very ___ person. (FRIEND)|friendly|friend|friendship|friendless
v|vocab|I have a terrible ___. I ate too much.|stomach ache|headache|toothache|cold
r|a2a|How long did Carla stay with her grandparents?|three weeks|three days|all summer|one month
r|a2a|What did Carla miss?|her friends|the city|her grandfather|the garden
r|a2b|What is closed until 15 March?|the museum|the shop|the café|the school
r|a2b|What can school groups with February bookings do?|choose another date or get a refund|visit the shop free|come in February anyway|only get a new date
r|a2c|Why can't Ravi arrive before nine?|He's working.|He's ill.|He has another party.|He doesn't like parties.
r|a2c|What does Ravi offer to do?|bring drinks|bring food|come early|help clean up
r|a2d|What is true about the Turkish Van?|It often swims.|It hates water.|It lives only in Turkey.|It is very small.
r|a2d|What do experts say?|A cat should decide for itself.|All cats need a bath.|Cats should not swim.|Cats like lakes.
r|a2e|Who pays half price?|students, from Monday to Thursday|everyone at weekends|children under ten|people who swim early
r|a2e|Why does the writer mention 6 am?|You can swim before work.|It's the cheapest time.|It closes then.|Tennis starts then.
r|a2f|How did Nadia improve her English?|evening classes and films|living with a family|working in a school|reading newspapers
r|a2f|Where does Nadia work now?|in a hotel|in a school|in a cinema|in a shop
l|I'm sorry, I can't come on Friday. How about Saturday afternoon?|When does the speaker suggest meeting?|Saturday afternoon|Friday afternoon|Friday morning|Sunday
l|The train to Manchester will leave from platform four, not platform two.|Which platform does the train leave from?|four|two|fourteen|twelve
l|I usually cycle to work, but today I took the bus because it was raining.|How did the speaker travel today?|by bus|by bike|on foot|by car
l|We bought the sofa in the sale. It was half price – only two hundred pounds.|How much did the sofa cost?|£200|£400|£100|£250
l|My brother is older than me, but my sister is the oldest in the family.|Who is the oldest?|the sister|the brother|the speaker|the parents
l|The museum is free on Sundays, but on other days tickets cost eight pounds.|When is the museum free?|on Sundays|on Saturdays|every day|on Mondays
l|I've lost my wallet. I think I left it in the taxi.|Where does the speaker think the wallet is?|in the taxi|at home|in the shop|on the bus
l|Turn left at the traffic lights, and the bank is on your right.|Where is the bank?|on the right after turning left|on the left|straight on|behind the traffic lights
l|The doctor said I should stay in bed for two days and drink lots of water.|What did the doctor say?|stay in bed for two days|go to work|take some tablets|go to hospital
#B1
g|perfect|I ___ here for five years, and I still love it.|have worked|work|am working|worked
g|perfect|When we got to the cinema, the film ___.|had already started|already started|has already started|was already starting
g|perfect|How long ___ English?|have you been learning|are you learning|do you learn|did you learn
g|perfect|She ___ her leg, so she can't play tomorrow.|has broken|broke|had broken|breaks
g|present|This soup ___ delicious.|tastes|is tasting|taste|has tasted
g|present|I ___ what you mean.|understand|am understanding|understands|have understood
g|past|I ___ play tennis a lot when I was a child.|used to|use to|was used to|am used to
g|cond|If it rains tomorrow, we ___ at home.|will stay|would stay|stay|stayed
g|cond|If I ___ more money, I would travel the world.|had|have|would have|will have
g|cond|What would you do if you ___ a famous person?|met|meet|will meet|would meet
g|passive|This bridge ___ in 1890.|was built|built|is building|has built
g|passive|English ___ in many countries.|is spoken|speaks|is speaking|spoke
g|reported|She said that she ___ tired.|was|is|be|has
g|reported|He asked me where I ___.|lived|do live|did live|live
g|modals|You ___ have seen him – he's in Spain this week!|can't|mustn't|shouldn't|needn't
g|modals|You look exhausted. You ___ take a break.|should|must to|ought|had
g|verbpat|I'm thinking of ___ my job.|changing|to change|change|changed
g|verbpat|He stopped ___ two years ago and feels much healthier.|smoking|to smoke|smoke|smoked
g|verbpat|Remember ___ the door when you leave.|to lock|locking|lock|locked
g|relative|The town ___ I grew up is very small.|where|which|who|what
g|relative|My car, ___ is ten years old, still runs well.|which|that|who|what
g|articles|___ life is too short to worry.|–|The|A|An
g|quant|___ of my friends live in London. Both of them!|Both|All|Each|Every
g|linkers|___ it was raining, we went for a walk.|Although|Because|However|Despite
v|vocab|The company decided to ___ fifty new employees.|hire|fire|retire|resign
v|vocab|She ___ the exam and was very disappointed.|failed|passed|missed|lost
v|colloc|We need to ___ a decision soon.|make|do|take on|give
v|colloc|He ___ an effort to be polite.|made|did|took|put
v|colloc|I couldn't ___ attention in class.|pay|give|make|do
v|phrasal|I'll ___ you up at the station at six.|pick|take|get|bring
v|phrasal|We've ___ out of milk. Can you buy some?|run|gone|got|come
v|phrasal|She ___ after her mother – they look very similar.|takes|looks|gets|goes
v|phrasal|The meeting was ___ off because the manager was ill.|called|put|turned|taken
v|wordform|There was a huge ___ in prices last year. (INCREASE)|increase|increasing|increased|increasement
v|wordform|It's ___ to drive so fast. (DANGER)|dangerous|danger|dangerously|endangered
v|vocab|Ce înseamnă „actually”?|de fapt|actualmente|imediat|probabil
v|vocab|Ce înseamnă „sensible”?|chibzuit, rezonabil|sensibil|simpatic|serios
v|vocab|A ___ is someone who travels to work every day from another town.|commuter|tourist|passenger|{traveller|traveler}
v|vocab|I'd like to ___ a complaint about the service.|make|do|say|tell
r|b1a|What do supporters of working from home say?|It saves time and money.|Teams communicate better.|Managers prefer it.|Employees work longer hours.
r|b1a|What do recent surveys suggest?|Most workers would quit a job with no remote work.|Most managers want people in the office.|Remote work is becoming less popular.|People work better in teams.
r|b1b|What problem did the writer have?|He had left his passport at home.|He missed his flight.|His brother lost his passport.|His flight was cancelled.
r|b1b|What has the writer done since then?|He checks his documents twice.|He travels only in the evening.|He never flies alone.|He gives his passport to his brother.
r|b1c|What did the trial last year show?|More people came to the {centre|center}, and many shops sold more.|Shops lost customers.|Fewer people visited the centre.|Cars were still necessary.
r|b1c|How did shop owners feel at first?|worried|excited|angry|pleased
r|b1d|According to the text, volunteering helps volunteers to ___.|feel less stressed|earn more money|find a job|make more friends
r|b1d|How much time does the text say can make a difference?|one hour a week|one day a week|one hour a day|a few minutes a day
r|b1e|What does David want?|his money back|new headphones|a discount|a faster delivery
r|b1e|What was wrong with the headphones? (two problems)|They were late and one side didn't work.|They were the wrong {colour|color}.|They were too expensive.|They arrived broken in two.
r|b1f|What did the writer like about the film?|the actors|the ending|the first half|the story
r|b1f|What does "disappointing" suggest here?|The film was worse than expected.|The film was better than expected.|The film was very long.|The film was frightening.
l|I was going to take the train, but there's a strike, so my sister's driving me instead.|How will the speaker travel?|by car|by train|by bus|by plane
l|The course costs three hundred pounds, but if you book before the end of May, you get a twenty per cent discount.|How do you get a discount?|book before the end of May|book after May|pay in cash|bring a friend
l|I've been working here since I left university, so that's almost six years now.|How long has the speaker worked there?|almost six years|six months|since last year|two years
l|We'd planned a picnic, but the weather forecast says it'll rain all afternoon, so we'll go to a museum instead.|What will they do?|go to a museum|have a picnic|stay at home|go to the beach
l|If I were you, I'd {apologise|apologize} to her before the meeting, not after.|What does the speaker advise?|{apologise|apologize} before the meeting|{apologise|apologize} after the meeting|not {apologise|apologize}|miss the meeting
l|The new library will open next month. It was supposed to open in January, but the building work took longer than expected.|Why is the library opening late?|The building work took longer.|There was no money.|The staff weren't ready.|It opened in January.
l|Sorry I'm late – I missed the bus and had to wait twenty minutes for the next one.|Why was the speaker late?|They missed the bus.|There was traffic.|They overslept.|The bus broke down.
l|I don't mind cooking, but I really hate washing up afterwards.|What does the speaker dislike?|washing up|cooking|shopping|eating out
l|Could you remind me to call the bank tomorrow? I keep forgetting.|What does the speaker want?|a reminder to call the bank|someone to call the bank|the bank's number|to go to the bank now
#B2
g|perfect|By the time she retires, she ___ here for forty years.|will have worked|will work|has worked|works
g|perfect|I ___ for hours when I finally found the right street.|had been walking|have been walking|was walked|walked
g|cond|If I had known about the problem, I ___ you.|would have told|would tell|had told|will tell
g|cond|___ you need any help, just call me.|Should|Would|Had|Were
g|cond|I wish I ___ so much last night. I feel awful.|hadn't eaten|didn't eat|wouldn't eat|haven't eaten
g|cond|Unless you ___ harder, you'll fail.|work|don't work|will work|worked
g|passive|The results ___ announced next week.|will be|will|are being been|will have
g|passive|He is said ___ a fortune in the 1990s.|to have made|to make|that he made|making
g|passive|I had my car ___ yesterday.|repaired|repair|to repair|repairing
g|reported|She told me she ___ the report the day before.|had finished|has finished|finished|would finish
g|reported|He suggested ___ a taxi.|taking|to take|that take|take
g|modals|She ___ have left already – her coat isn't here.|must|can|should|would
g|modals|You ___ have told me! I would have helped.|should|must|can|would
g|modals|We ___ hurry – the train doesn't leave for an hour.|needn't|mustn't|can't|shouldn't
g|verbpat|I regret ___ you that your application was unsuccessful.|to inform|informing|inform|to informing
g|verbpat|She's used to ___ up early.|getting|get|got|have got
g|verbpat|It's no use ___ about it now.|worrying|to worry|worry|worried
g|relative|The man, ___ car had been stolen, called the police.|whose|who|which|that
g|relative|That's the reason ___ I left.|why|which|what|for
g|compar|The more you {practise|practice}, the ___ you get.|better|best|good|more better
g|articles|She plays ___ violin beautifully.|the|a|–|an
g|quant|Hardly ___ came to the meeting.|anyone|someone|no one|everyone
g|linkers|He kept working ___ feeling ill.|despite|although|in spite|even though
g|linkers|You can borrow my car ___ you drive carefully.|as long as|unless|in case|otherwise
v|colloc|The government has ___ a new law on recycling.|introduced|made|done|put
v|colloc|It's a ___ of time arguing about it.|waste|loss|lack|spending
v|colloc|She ___ a strong influence on her students.|had|made|did|got
v|colloc|We came to the ___ that the plan wouldn't work.|conclusion|decision|end|result
v|phrasal|I can't ___ up with this noise any longer.|put|keep|catch|make
v|phrasal|The idea ___ up during the meeting.|came|went|put|took
v|phrasal|We need to ___ out how to fix this.|figure|find|look|turn
v|phrasal|Don't let me ___ – I'm counting on you.|down|off|out|up
v|wordform|The ___ of the new system took two years. (IMPLEMENT)|implementation|implement|implementing|implemental
v|wordform|His story was completely ___. (BELIEVE)|unbelievable|believable|disbelief|believing
v|wordform|There's been a ___ improvement in her work. (SIGNIFY)|significant|signify|significance|signification
v|vocab|The film was so ___ that I fell asleep.|dull|thrilling|gripping|moving
v|vocab|Ce înseamnă „eventually”?|în cele din urmă|eventual|imediat|uneori
v|vocab|He's very ___ – he never gives up.|determined|reluctant|stubborn about|careless
v|vocab|The new evidence ___ doubt on his story.|casts|throws away|makes|puts up
r|b2a|Why, according to the writer, does the ten-per-cent myth survive?|It suggests we have great hidden potential.|Brain scans support it.|Scientists still believe it.|Simple tasks use only one area.
r|b2a|What do brain scans show?|We use virtually all of the brain.|We use only ten per cent of the brain.|Simple tasks use one area.|The brain has unused parts.
r|b2b|What happened three years after the houses were built?|Hundreds of homes were damaged by floods.|The council moved the houses.|Scientists left the town.|There was a drought.
r|b2b|What do residents want now?|an explanation for ignoring the experts|new houses for free|more rain warnings|to leave the town
r|b2c|Why are Scottish villages offering free land?|to attract families and stop population decline|to build new roads|to sell houses to tourists|to improve the internet
r|b2c|What is the critics' main concern?|Newcomers may not stay without good internet and transport.|The land is too expensive.|Villages are too crowded.|Young families don't like Scotland.
r|b2d|What had the writer assumed before?|Learning piano as an adult would be pointless.|Children learn piano slowly.|Piano lessons are expensive.|Practice is never frustrating.
r|b2d|How does the writer feel now?|It was worth the effort.|It was a waste of time.|He should have started as a child.|He wants to stop.
r|b2e|What does the text say about many garments?|They are worn only a few times.|They are repaired often.|They are made without water.|They are very expensive.
r|b2e|Why do some brands offer repair services?|to make customers keep clothes longer|to make more money|to reduce prices|to sell more clothes
r|b2f|According to the text, interviewers tend to ___.|prefer candidates similar to themselves|ignore first impressions|focus only on evidence|ask everyone the same questions
r|b2f|What does the writer say about structured interviews?|They are more reliable.|They are less fair.|They take too long.|They predict nothing.
l|Had I known the tickets would sell out so quickly, I'd have booked them last week.|What does the speaker regret?|not booking earlier|booking too early|buying expensive tickets|going to the concert
l|The meeting's been brought forward to Tuesday, so we'll have to finish the report by Monday evening.|What has changed?|The meeting is earlier.|The meeting is later.|The report is cancelled.|The meeting is on Monday.
l|I'm not saying the plan is bad, I just think we've underestimated how long it will take.|What is the speaker's concern?|the time the plan will need|the cost of the plan|the plan is bad|nobody agrees
l|She'd have got the job if she hadn't arrived half an hour late for the interview.|Why didn't she get the job?|She was late for the interview.|She wasn't qualified.|She didn't go.|She refused the offer.
l|Contrary to what most people think, the museum is actually busiest on weekday mornings, because of school groups.|When is the museum busiest?|weekday mornings|weekends|evenings|holidays
l|We were supposed to fly out on Friday, but the airline {cancelled|canceled} the flight, so we ended up going by train.|How did they travel in the end?|by train|by plane on Friday|by car|They didn't travel.
l|I'd rather you didn't mention this to anyone until it's been officially announced.|What does the speaker want?|to keep it secret for now|to tell everyone|to announce it today|to cancel the announcement
l|The figures look good at first glance, but once you take inflation into account, sales have actually fallen.|What has happened to sales, really?|They have fallen.|They have risen sharply.|They have stayed the same.|They doubled.
l|It's not that I don't like the flat; it's just that it's too far from where I work.|What is the problem with the flat?|It's too far from work.|It's too small.|It's too expensive.|The speaker doesn't like it.
#C1
g|advanced|Not only ___ late, but he also forgot the documents.|did he arrive|he arrived|arrived he|he did arrive
g|advanced|Rarely ___ such a beautiful sunset.|have I seen|I have seen|I saw|seen I have
g|advanced|___ had I sat down than the phone rang.|No sooner|Hardly|Barely|As soon as
g|advanced|It's high time we ___ a decision.|made|make|will make|had made
g|advanced|The committee recommended that he ___ immediately.|resign|resigns|resigned|will resign
g|advanced|What I need ___ a long holiday.|is|are|be|being
g|advanced|It was Maria ___ found the solution, not Paul.|who|which|whom|what
g|cond|If she hadn't missed the train, she ___ here now.|would be|would have been|will be|is
g|cond|If he were more {organised|organized}, he ___ the deadline last week.|wouldn't have missed|wouldn't miss|didn't miss|won't miss
g|cond|___ for your help, I would never have finished.|Were it not|If it wasn't|Had it not been|Unless
g|cond|Suppose you ___ the lottery – what would you do?|won|win|will win|had won
g|passive|The suspect is thought ___ the country last night.|to have left|to leave|that he left|having left
g|passive|It ___ that the company will be sold.|is {rumoured|rumored}|rumours|is {rumouring|rumoring}|has {rumoured|rumored}
g|modals|You ___ have mentioned it earlier – now it's too late!|might|must|can|will
g|modals|He ___ well be right, but I'd like more evidence.|may|must|should|can't
g|verbpat|I don't recall ___ you before.|meeting|to meet|meet|having to meet
g|verbpat|She's accustomed to ___ under pressure.|working|work|be working|have worked
g|perfect|This is the first time I ___ such a complicated case.|have dealt with|deal with|dealt with|am dealing with
g|reported|She denied ___ the money.|having taken|to have taken|to take|that take
g|relative|He gave me two options, neither of ___ appealed to me.|which|them|that|whom
g|linkers|___ the high cost, the project was approved.|Notwithstanding|Nevertheless|Although|Even so
g|linkers|The plan is risky; ___, it may be our only option.|nonetheless|whereas|despite|therefore not
g|quant|___ of the two candidates was suitable.|Neither|None|Either|No one
g|articles|He was elected ___ president of the club.|–|a|an|one
v|colloc|The report ___ serious concerns about safety.|raises|rises|arises|lifts
v|colloc|She ___ a great deal of criticism for her decision.|came in for|came up with|went through with|put up with
v|colloc|The new policy has ___ fierce opposition.|met with|met|faced off|run with
v|colloc|It goes without ___ that we'll help.|saying|telling|speaking|doubt
v|phrasal|The negotiations ___ down after three days.|broke|fell|went|turned
v|phrasal|I can't ___ out what he's trying to say.|make|take|bring|work up
v|vocab|The scandal could ___ his chances of re-election.|undermine|underline|undertake|underestimate
v|wordform|The decision was taken ___. (UNANIMOUS)|unanimously|unanimous|unanimity|unanimousness
v|wordform|There is a ___ of qualified nurses in rural areas. (SHORT)|shortage|shortness|shortening|shortfall of
v|wordform|His {behaviour|behavior} was utterly ___. (EXCUSE)|inexcusable|excusable|unexcused|excuseless
v|vocab|The minister tried to ___ the scale of the problem.|downplay|outplay|overplay down|play off
v|vocab|Her argument was ___ – nobody could find a flaw in it.|watertight|airtight|far-fetched|half-baked
v|vocab|Ce înseamnă „to be at a loss”?|a nu ști ce să faci/spui|a pierde bani|a fi învins|a fi pierdut pe drum
v|vocab|The film received ___ reviews – critics loved it.|rave|raving|raw|rough
v|vocab|He's in his ___ – a world-class player at his peak.|prime|primary|premier|premium
r|c1a|What is the {sceptics'|skeptics'} main objection?|The companies in the trials chose to take part, so results may not apply generally.|Productivity always falls with shorter hours.|The trials were too short.|Workers dislike a four-day week.
r|c1a|The word "contend" in the text is closest in meaning to ___.|claim|compete|deny|wonder
r|c1b|What did the discovery of the letters show?|The poet was not the recluse she had been thought to be.|Early biographers were right.|The poet lived in an attic.|She disliked intellectuals.
r|c1b|"It was not until 1987 that…" implies that historians ___.|only started reassessing her after 1987|reassessed her before 1987|never changed their view|found the letters by accident in 1887
r|c1c|According to the text, what is still disputed?|whether social media has helped or harmed democracy|whether social media has changed campaigning|who invented social media|whether people use social media
r|c1c|"Echo chambers" here refers to ___.|groups where people only hear views like their own|loud political debates|television studios|empty public spaces
r|c1d|What do some curators fear?|that returning the bronzes will set a precedent|that the bronzes are fake|that visitors will stop coming|that the bronzes will be damaged
r|c1d|What do the critics of those curators suggest?|Many collections were acquired dubiously.|Western museums should buy more objects.|The bronzes should stay where they are.|No precedent has been set.
r|c1e|What did the inquiry conclude?|A culture of cost-cutting caused the collapse.|A single engineer made a mistake.|The bridge was well designed.|The warning signs were impossible to see.
r|c1e|"Had the engineers heeded the warning signs" means ___.|if the engineers had paid attention to the signs|because the engineers noticed the signs|although the engineers saw the signs|when the engineers ignored the signs
r|c1f|According to {behavioural|behavioral} economists, people ___.|fear losses more than they value equal gains|always make rational decisions|value gains more than losses|ignore how choices are framed
r|c1f|What does "nudge" mean in the text?|gently influence people's choices|force people to obey|punish bad decisions|give people money
l|Far from solving the problem, the new regulations have, if anything, made matters worse.|What is the speaker's view of the regulations?|They have made things worse.|They solved the problem.|They had no effect.|They are too new to judge.
l|I wouldn't go so far as to call it a failure, but it certainly fell short of what we'd hoped for.|How does the speaker describe the result?|disappointing but not a complete failure|a total failure|a great success|exactly as hoped
l|Little did we {realise|realize} at the time just how much that decision would cost us.|What does the speaker mean?|They didn't {realise|realize} the cost of the decision then.|They knew the cost exactly.|The decision cost little.|They {realised|realized} immediately.
l|Much as I admire her work, I can't help feeling that this latest novel is rather self-indulgent.|What is the speaker's opinion of the latest novel?|critical, despite admiring the author|entirely positive|they haven't read it|they don't admire the author
l|The proposal was shelved, not because it lacked merit, but because the timing was simply wrong.|Why was the proposal shelved?|The timing was wrong.|It lacked merit.|It was too expensive.|Nobody liked it.
l|Should the situation deteriorate any further, we'll have no option but to evacuate the building.|When will they evacuate?|if the situation gets worse|immediately|never|after the situation improves
l|It's all very well talking about cutting costs, but nobody's prepared to say which jobs should go.|What is the speaker's point?|People avoid the hard choices behind cutting costs.|Cutting costs is easy.|Everyone agrees which jobs to cut.|Costs should rise.
l|Given how little time they had to prepare, the team's performance was nothing short of remarkable.|How does the speaker judge the performance?|remarkably good considering the circumstances|disappointing|average|short and poor
l|I'd take those figures with a pinch of salt – the survey only asked a few hundred people.|What does the speaker suggest?|be {sceptical|skeptical} about the figures|the figures are completely reliable|add more salt|survey more people next year
`;

const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const SPLIT = /\|(?![^{}]*\})/;
export const PLACEMENT = [];
let level = 'A1';
for (const raw of BANK.split('\n')) {
  const line = raw.trim();
  if (!line) continue;
  if (line.startsWith('#')) { level = line.slice(1).trim(); continue; }
  const [k, x, q, ...opts] = line.split(SPLIT).map((s) => s.trim());
  const it = { id: `pl:${level}:${PLACEMENT.filter((p) => p.lv === level).length}`, lv: level, li: LV.indexOf(level) + 1, k, q, a: opts[0], opts };
  if (k === 'g' || k === 'v') it.sk = x;
  else if (k === 'r') { it.sk = 'reading'; it.text = TEXTS[x]; it.tk = x; }
  else if (k === 'l') { it.sk = 'listening'; it.audio = x; }
  PLACEMENT.push(it);
}
