// Sarcini de scriere — una pe capitol (în stilul Cambridge „Writing”).
// en: sarcina în engleză · ro: traducere · points: ce trebuie să conțină · words: [min, max] · model: text model
export default [
// ---------------- A1 (25–40 de cuvinte)
{ id: 'w-a1-1', ch: 'k-a1-1', level: 'A1', title: 'Introduce yourself', words: [25, 40],
  en: 'You are new in an English class. Write a short text about yourself.',
  ro: 'Ești nou la un curs de engleză. Scrie un text scurt despre tine.',
  points: ['name and country', 'where you live', 'your job', 'languages'],
  model: `Hello! My name is Aisha and I'm from Egypt. I live in Leeds with my husband. I'm a nurse and I work in a hospital. I speak Arabic, French and a little English. Now I'm learning English every day.` },
{ id: 'w-a1-2', ch: 'k-a1-2', level: 'A1', title: 'My family', words: [25, 40],
  en: 'Write an email to a friend about your family.',
  ro: 'Scrie un e-mail unui prieten despre familia ta.',
  points: ['who is in your family', 'how old they are', 'where they live'],
  model: `Hi Anna,
My family isn't very big. My father is Paolo and he's sixty-four. My mother, Giulia, is sixty. I've got one brother. He's thirty-five and he lives in Milan. My parents live in Turin.
Love,
Marco` },
{ id: 'w-a1-3', ch: 'k-a1-3', level: 'A1', title: 'My bag', words: [25, 40],
  en: 'Describe your bag (or your desk) and the things in it.',
  ro: 'Descrie geanta ta (sau biroul tău) și lucrurile din ea.',
  points: ['colour and size', 'what is in it (a/an, plural)', 'your favourite thing'],
  model: `My bag is big and brown. It's quite old. In my bag there's a phone, a book, two pens and an umbrella. There are also some keys and my glasses. My {favourite|favorite} thing is my notebook.` },
{ id: 'w-a1-4', ch: 'k-a1-4', level: 'A1', title: 'My day', words: [25, 40],
  en: 'Write about a normal day in your life.',
  ro: 'Scrie despre o zi obișnuită din viața ta.',
  points: ['when you get up', 'work or school', 'the evening', 'how often (always, usually, never)'],
  model: `I usually get up at seven o'clock. I have coffee and toast for breakfast. I start work at nine and I finish at five. In the evening I cook dinner and I watch TV. I never go to bed after midnight.` },
{ id: 'w-a1-5', ch: 'k-a1-5', level: 'A1', title: 'My home', words: [25, 40],
  en: 'You have a new home. Write a message to a friend.',
  ro: 'Ai o casă nouă. Scrie un mesaj unui prieten.',
  points: ['how big it is', 'what rooms there are', 'what you like'],
  model: `Hi Paul,
I've got a new {flat|apartment}! It's on the third floor. There are two bedrooms, a living room, a kitchen and a bathroom. There's a big balcony next to the kitchen — I love it! Come and see it soon!
Luke` },
{ id: 'w-a1-6', ch: 'k-a1-6', level: 'A1', title: 'A shopping list', words: [25, 40],
  en: 'Your friend is going to the supermarket. Write a note: what do you need?',
  ro: 'Prietenul tău merge la supermarket. Scrie un bilet: de ce ai nevoie?',
  points: ['food and drinks (some / any)', 'how much / how many', 'where the money is'],
  model: `Hi Sam,
Can you buy some things for dinner, please? We need some bread, a kilo of potatoes, six eggs and some cheese. We haven't got any milk, so get two bottles. The money is on the kitchen table. Thanks!
Kate` },
{ id: 'w-a1-7', ch: 'k-a1-7', level: 'A1', title: 'Directions', words: [25, 40],
  en: 'A friend is coming to your house. Write how to get there from the station.',
  ro: 'Un prieten vine la tine. Scrie cum ajunge de la gară.',
  points: ['directions (turn left/right, go straight on)', 'what is near your house', 'transport'],
  model: `Hi Maria! From the station, turn right and go straight on. Then turn left at the supermarket. My house is opposite the park, next to a small café. It's number 7. You can walk — it's only ten minutes.` },
{ id: 'w-a1-8', ch: 'k-a1-8', level: 'A1', title: 'A postcard', words: [25, 40],
  en: 'You are on holiday. Write a postcard to a friend.',
  ro: 'Ești în vacanță. Scrie o carte poștală unui prieten.',
  points: ['where you are', 'the weather', 'what you are doing now', 'what you do every day'],
  model: `Hi Ben,
I'm in Lisbon with my sister. It's sunny and hot! Right now I'm sitting in a café near the sea. Every day we swim, we walk in the old town and we eat fish. It's great!
See you soon,
Nora` },
{ id: 'w-a1-9', ch: 'k-a1-9', level: 'A1', title: 'An email to IT', words: [25, 40],
  en: 'Your computer has a problem. Write an email to the help desk.',
  ro: 'Calculatorul tău are o problemă. Scrie un e-mail la asistența IT.',
  points: ['who you are and where you work', 'what the problem is', 'when you can meet'],
  model: `Hello,
My name is Lena Fischer and I work in the sales team on the second floor. My laptop is very slow and I can't open my emails. Yesterday the printer didn't work too. Can you help me today after two o'clock?
Thank you,
Lena` },
{ id: 'w-a1-10', ch: 'k-a1-10', level: 'A1', title: 'My last holiday', words: [25, 40],
  en: 'Write about your last holiday and your plans for next year.',
  ro: 'Scrie despre ultima ta vacanță și planurile pentru anul viitor.',
  points: ['where you went and with who', 'what you did (Past Simple)', 'your plans (going to)'],
  model: `Last summer I went to Greece with my friends. We stayed in a small hotel near the beach. We swam every day and we ate a lot of fish. It was fantastic! Next year I'm going to visit Ireland.` },
// ---------------- A2 (35–55 de cuvinte, ca la A2 Key: e-mail / poveste)
{ id: 'w-a2-1', ch: 'k-a2-1', level: 'A2', title: 'My best friend', words: [35, 55],
  en: 'Write about your best friend for a school magazine.',
  ro: 'Scrie despre cel mai bun prieten al tău pentru revista școlii.',
  points: ['what he/she looks like', 'his/her personality', 'how you are different (comparative)'],
  model: `My best friend is Lucía. She's tall and slim, with long dark hair and a lovely smile. She's very kind and generous, and she's the funniest person I know. She's more confident than me, but I'm tidier than her! We've been friends since primary school.` },
{ id: 'w-a2-2', ch: 'k-a2-2', level: 'A2', title: 'A bad day', words: [35, 55],
  en: 'Look at the idea: „The day everything went wrong”. Write the story.',
  ro: 'Pornește de la ideea: „Ziua în care totul a mers prost”. Scrie povestea.',
  points: ['what you were doing when it started', 'what happened (Past Simple)', 'how the day ended'],
  model: `Last Monday I woke up late because my alarm didn't ring. While I was running to the bus stop, it started to rain. Then I missed the bus! When I finally arrived at work, I realised I had my brother's phone. In the evening I went to bed at nine.` },
{ id: 'w-a2-3', ch: 'k-a2-3', level: 'A2', title: 'Holiday email', words: [35, 55],
  en: 'You are on holiday. Write an email to an English friend.',
  ro: 'Ești în vacanță. Scrie un e-mail unui prieten englez.',
  points: ['where you are and who with', 'what you have done so far', 'something you have never done before'],
  model: `Hi Tom,
I'm in Lisbon with my sister. We've been here for four days. We've visited the castle, eaten lots of fish and walked everywhere. Yesterday we took the old yellow tram. I've never seen such a beautiful city!
See you soon,
Andrei` },
{ id: 'w-a2-4', ch: 'k-a2-4', level: 'A2', title: 'Note to a flatmate', words: [35, 55],
  en: 'You are going away for the weekend. Write a note to your flatmate about the housework.',
  ro: 'Pleci în weekend. Scrie un bilet colegului de apartament despre treburile casnice.',
  points: ['what you have already done', 'what he/she needs to do', 'thank him/her'],
  model: `Hi Jamie,
I'm at my parents' until Sunday. I've already done the washing and I've cleaned the kitchen. Could you take out the {rubbish|garbage} on Saturday and water the plants? Please don't forget to lock the door. Thanks a lot — I'll do the shopping next week!
Ana` },
{ id: 'w-a2-5', ch: 'k-a2-5', level: 'A2', title: 'Reply to an invitation', words: [35, 55],
  en: 'Your friend has invited you to a party. Reply to the invitation.',
  ro: 'Un prieten te-a invitat la o petrecere. Răspunde la invitație.',
  points: ['thank him/her', 'say if you can come', 'offer to bring something / ask a question'],
  model: `Hi Olivia,
Thanks for the invitation! I'd love to come to your party. I'm working until six on Saturday, so I'll be a bit late. Shall I bring a chocolate cake? Is it OK if I bring my cousin? She's visiting me that weekend.
See you soon,
Maya` },
{ id: 'w-a2-6', ch: 'k-a2-6', level: 'A2', title: 'Advice for a friend', words: [35, 55],
  en: 'Your friend wants to get fit but has no time. Write an email with advice.',
  ro: 'Prietenul tău vrea să se pună în formă, dar n-are timp. Scrie-i un e-mail cu sfaturi.',
  points: ['what he/she should do', 'what he/she shouldn\'t do', 'something you do yourself'],
  model: `Hi Ben,
You don't have to go to the gym every day. You should walk or cycle to work, and you could take the stairs, not the lift. You shouldn't eat fast food so often. I jog for twenty minutes every morning — it really helps!
Good luck,
Sara` },
{ id: 'w-a2-7', ch: 'k-a2-7', level: 'A2', title: 'A restaurant review', words: [35, 55],
  en: 'Write a short review of a restaurant or café you went to.',
  ro: 'Scrie o recenzie scurtă despre un restaurant sau o cafenea unde ai fost.',
  points: ['where it is and what kind of food', 'what you ate', 'the service and the price'],
  model: `Last week I went to Spice House, a small Indian restaurant near the station. I had a chicken curry and my friend had a vegetarian dish. The food was delicious but quite spicy. The waiters were very friendly and it wasn't too expensive. I'll definitely go back!` },
{ id: 'w-a2-8', ch: 'k-a2-8', level: 'A2', title: 'Job application', words: [35, 55],
  en: 'You saw an advert for a summer job in a hotel. Write an email to apply.',
  ro: 'Ai văzut un anunț pentru un job de vară la un hotel. Scrie un e-mail ca să aplici.',
  points: ['which job you want', 'your experience and skills', 'when you can start'],
  model: `Dear Sir or Madam,
I'd like to apply for the job of receptionist. I used to work in a café, so I have experience with customers. I speak English, Spanish and a little French. I'm friendly and hard-working. I can start in June. I've attached my {CV|résumé}.
Yours faithfully,
Pablo Ruiz` },
{ id: 'w-a2-9', ch: 'k-a2-9', level: 'A2', title: 'Instructions', words: [35, 55],
  en: 'Your grandmother has a new smartphone. Write instructions to help her send a photo.',
  ro: 'Bunica ta are un smartphone nou. Scrie-i instrucțiuni ca să trimită o poză.',
  points: ['first / then / after that / finally', 'what to click or tap', 'what to do if something goes wrong'],
  model: `First, open the app with the green icon. Then tap on my name. After that, tap the small picture at the bottom and choose a photo. Finally, press the blue arrow to send it. If nothing happens, check the Wi-Fi or call me — don't worry!` },
{ id: 'w-a2-10', ch: 'k-a2-10', level: 'A2', title: 'Our planet', words: [35, 55],
  en: 'Write a short post about what you do to protect the environment.',
  ro: 'Scrie o postare scurtă despre ce faci ca să protejezi mediul.',
  points: ['what you recycle', 'how you travel', 'one thing you would like to change'],
  model: `In my family we recycle paper, glass and plastic. I cycle to work, and my children walk to school. We don't buy water in plastic bottles. I'd like to use the car less, but the buses in my town aren't very good. Every small thing helps!` },
// ---------------- B1 (80–120 de cuvinte, ca la B1 Preliminary: e-mail / articol / poveste)
{ id: 'w-b1-1', ch: 'k-b1-1', level: 'B1', title: 'An important person', words: [80, 120],
  en: 'You see this notice in an English-language magazine: „Tell us about a person who is important in your life.” Write an article.',
  ro: 'Vezi acest anunț într-o revistă în limba engleză: „Povestește-ne despre o persoană importantă din viața ta.” Scrie un articol.',
  points: ['who the person is and how long you have known them', 'what he/she is like', 'why he/she is important to you'],
  model: `The most important person in my life is my grandmother, Rosa. I've known her all my life, of course, but we have become really close in the last few years. She is eighty, but she's still very curious and easy-going. She has been learning to use a tablet, and now she sends me messages every day! She's also the most generous person I know. When I was going through a difficult time at university, she supported me and never judged me. She taught me to be patient and honest. I think everyone needs a person like her.` },
{ id: 'w-b1-2', ch: 'k-b1-2', level: 'B1', title: 'The night the lights went out', words: [80, 120],
  en: 'Write a story that begins with this sentence: „When I got home, I realised that someone had been in my flat.”',
  ro: 'Scrie o poveste care începe cu propoziția: „Când am ajuns acasă, mi-am dat seama că fusese cineva în apartamentul meu.”',
  points: ['use Past Simple, Past Continuous and Past Perfect', 'describe how you felt', 'give the story a clear ending'],
  model: `When I got home, I realised that someone had been in my flat. The door wasn't locked and the lights were on, although I had turned them off that morning. I was terrified. I picked up my umbrella and walked slowly into the kitchen. Somebody had made a cup of tea and there was a cake on the table. Suddenly I heard a noise behind me. I turned around, ready to scream. It was my sister! She had flown in from Canada to surprise me for my birthday. In the end, we laughed for hours.` },
{ id: 'w-b1-3', ch: 'k-b1-3', level: 'B1', title: 'Then and now', words: [80, 120],
  en: 'Write an email to an English friend about how your life has changed since you moved to a new place.',
  ro: 'Scrie un e-mail unui prieten englez despre cum ți s-a schimbat viața de când te-ai mutat.',
  points: ['what you used to do before', 'what you are getting used to now', 'your plans for the next months'],
  model: `Hi Sam,
Sorry I haven't written for so long! As you know, I moved from the city centre to a small town three months ago. In the city I used to go out every night and I never cooked. Now I go for a walk after work and I've taken up cooking. I'm still getting used to the quiet — at first I couldn't sleep because there was no noise! The neighbourhood is friendly and the rent is much cheaper. When the weather gets better, I'm going to explore the hills. Come and visit as soon as you can!
Best wishes,
Ana` },
{ id: 'w-b1-4', ch: 'k-b1-4', level: 'B1', title: 'If I had a year off', words: [80, 120],
  en: 'Your English teacher has asked you to write an article: „What would you do if you had a year off with enough money?”',
  ro: 'Profesorul de engleză ți-a cerut un articol: „Ce ai face dacă ai avea un an liber, cu destui bani?”',
  points: ['where you would go and why', 'what you would learn or achieve', 'something you wish you had done already'],
  model: `If I had a year off with enough money, I wouldn't spend it on the beach. First, I would travel around South America, because I've always wanted to see the Andes. I would stay with local families so that I could improve my Spanish. After that, I'd volunteer at an animal hospital, which has been my dream since I was a child. I would also learn to play the guitar properly. To be honest, I wish I had done something like this when I was younger and had fewer responsibilities. Maybe one day I'll finally do it!` },
{ id: 'w-b1-5', ch: 'k-b1-5', level: 'B1', title: 'A job application', words: [80, 120],
  en: 'You saw an advertisement for a summer job at an international hotel. Write an email to the manager to apply.',
  ro: 'Ai văzut un anunț pentru un job de vară la un hotel internațional. Scrie un e-mail managerului ca să aplici.',
  points: ['which job you are applying for', 'your experience and skills', 'when you are available and a question about the job'],
  model: `Dear Ms Jenkins,
I am writing to apply for the receptionist job which I saw on your website. I am twenty-two and I am studying tourism at university. Last summer I worked at a campsite in Croatia, where I dealt with guests from many countries. My manager said I was reliable and very good with customers. I speak English, Romanian and some Italian. I am available from 1 June to 15 September. Could you tell me if accommodation is included? I have attached my CV and I look forward to hearing from you.
Yours sincerely,
Elena Popa` },
{ id: 'w-b1-6', ch: 'k-b1-6', level: 'B1', title: 'Saving the planet', words: [80, 120],
  en: 'Write an article for your school website: „Small changes that can help the environment.”',
  ro: 'Scrie un articol pentru site-ul școlii: „Schimbări mici care pot ajuta mediul.”',
  points: ['a problem in your town', 'two things people can do (use conditionals)', 'what is already being done'],
  model: `In my town, too much waste is thrown away every day, and the river is polluted. However, small changes can make a big difference. If everyone took a reusable bag to the shop, we would use thousands fewer plastic bags every week. Also, if you cycle or walk short distances, you will save money and reduce pollution. The good news is that things are already being done. New bike lanes are being built and solar panels have been installed on the town hall. Unless we all act now, our children will pay the price.` },
{ id: 'w-b1-7', ch: 'k-b1-7', level: 'B1', title: 'A trip to remember', words: [80, 120],
  en: 'Write a review of a place you visited for a travel website.',
  ro: 'Scrie o recenzie despre un loc pe care l-ai vizitat, pentru un site de călătorii.',
  points: ['where and when you went', 'what you liked and what went wrong', 'what you would have done differently (third conditional)'],
  model: `Last spring I spent a week in Edinburgh, and I'd definitely recommend it. The old town is full of history, and the view from the castle is breathtaking. We went on a guided tour at night, which was scary but fun! The only problem was our hotel. It was in the suburbs and the buses were slow. If we had booked earlier, we would have found accommodation in the centre. Also, it rained almost every day, so if I'd checked the weather, I would have packed a better coat. Still, it's a fantastic city!` },
{ id: 'w-b1-8', ch: 'k-b1-8', level: 'B1', title: 'Advice for a friend', words: [80, 120],
  en: 'Your friend has written to you: „I\'m always tired and stressed. What should I do?” Write an email with advice.',
  ro: 'Un prieten ți-a scris: „Sunt mereu obosit și stresat. Ce să fac?” Scrie un e-mail cu sfaturi.',
  points: ['what you think the reason might be (must / might / can\'t)', 'two pieces of advice', 'something you should have done in a similar situation'],
  model: `Hi Marco,
I'm sorry you're feeling so tired. You must be working too much — you told me you often stay at the office until nine! It might also be your phone. If you look at the screen late at night, you can't sleep well. My advice is to go for a walk every evening and to switch off your phone an hour before bed. You should also see a doctor for a check-up. Last year I had the same problem, and I should have asked for help much earlier. Take care of yourself!
Love,
Ioana` },
{ id: 'w-b1-9', ch: 'k-b1-9', level: 'B1', title: 'Tech problems at work', words: [80, 120],
  en: 'Write an email to your team leader explaining a technical problem with a project and what you have done about it.',
  ro: 'Scrie un e-mail șefului de echipă în care explici o problemă tehnică a proiectului și ce ai făcut în privința ei.',
  points: ['what the problem is', 'what you have tried / had done', 'what you need and a new estimate'],
  model: `Hi Priya,
I'm writing to update you on the payment feature. Since yesterday's release, the app crashes when users try to pay by card. I've been debugging the code all morning, and I think the problem is in the new library we installed. I tried restarting the server, but it didn't help. I've asked Tom to review my changes, and I've had the database checked by the security team. I'm afraid we won't be on track for Friday. I'd estimate two more days. Could we discuss this at tomorrow's stand-up?
Thanks,
Daniel` },
{ id: 'w-b1-10', ch: 'k-b1-10', level: 'B1', title: 'For and against', words: [80, 120],
  en: 'Write an essay: „Social media is a good source of news.” Do you agree?',
  ro: 'Scrie un eseu: „Rețelele sociale sunt o sursă bună de știri.” Ești de acord?',
  points: ['one advantage', 'one disadvantage', 'your opinion (use although / however / despite)'],
  model: `Nowadays many people, especially young people, get their news from social media. On the one hand, it is fast and convenient. You can read about breaking news as soon as it happens, and you can see opinions from all over the world. On the other hand, a lot of the information is not accurate. Fake news spreads quickly, and many users never check the source. In my opinion, social media can be useful. However, despite its advantages, it should not be our only source of news. Although it takes more time, we should also read reliable newspapers.` },
// ---------------- B2 (140–190 de cuvinte, ca la B2 First: eseu / articol / recenzie / e-mail / raport)
{ id: 'w-b2-1', ch: 'k-b2-1', level: 'B2', title: 'A decision that changed my life', words: [140, 190],
  en: 'You see this announcement on an English-language website: „Articles wanted: A decision that changed my life. Tell us about the decision, why you made it and how your life would be different without it.” Write your article.',
  ro: 'Vezi acest anunț pe un site în limba engleză: „Căutăm articole: O decizie care mi-a schimbat viața. Povestește-ne despre decizie, de ce ai luat-o și cum ar fi viața ta fără ea.” Scrie articolul.',
  points: ['give the article a title and speak to the reader', 'use narrative tenses (had been doing, had done)', 'use a mixed conditional (If I hadn\'t…, I wouldn\'t be…)'],
  model: `Why I said goodbye to the city

Have you ever felt that you were living someone else's life? That's exactly how I felt five years ago. I had been working in a bank in the city {centre|center} for almost a decade, and although the salary was good, I was exhausted and stressed all the time.

One Sunday I visited my grandparents' village. I had forgotten how quiet it was, and how friendly people were. On the way home, I made up my mind: I would leave my job and open a small bakery there.

My friends thought I had lost my mind. To be honest, the first year was incredibly hard, and there were days when I almost gave up. However, little by little, the business grew.

Looking back, it was the best decision I've ever made. If I hadn't taken that risk, I would still be sitting in an office, dreaming of a different life. Instead, I wake up every morning knowing that I'm doing something I love.` },
{ id: 'w-b2-2', ch: 'k-b2-2', level: 'B2', title: 'The four-day week', words: [140, 190],
  en: 'In your English class you have been talking about work. Now your teacher has asked you to write an essay: „Should all companies introduce a four-day working week?” Notes: write about 1. productivity, 2. costs for employers, 3. your own idea.',
  ro: 'La ora de engleză ați discutat despre muncă. Profesorul îți cere un eseu: „Ar trebui ca toate companiile să introducă săptămâna de lucru de patru zile?” Note: scrie despre 1. productivitate, 2. costurile pentru angajatori, 3. o idee proprie.',
  points: ['introduction – two paragraphs with arguments – conclusion', 'use linkers: whereas, however, as a result, on the other hand', 'give your opinion clearly in the conclusion'],
  model: `In recent years, several companies have experimented with a four-day week. But should every business follow their example?

On the one hand, there is evidence that shorter weeks make employees more productive. People who are well rested make fewer mistakes, and they are less likely to take sick days. Furthermore, companies that offer a better work-life balance find it easier to attract and keep talented staff.

On the other hand, the model does not suit every type of business. Hospitals, shops and restaurants need staff every day, so they would have to employ more people, which would increase their costs. As a result, some smaller firms might not survive.

Another point to consider is that people are different. Whereas some workers would love a three-day weekend, others might find ten-hour days exhausting.

In conclusion, I believe the four-day week is a promising idea, but it should not be compulsory. Each company should be free to decide what works best for its employees and its customers.` },
{ id: 'w-b2-3', ch: 'k-b2-3', level: 'B2', title: 'Advice to a friend', words: [140, 190],
  en: 'You have received this email from your English-speaking friend Sam: „I want to get fit and eat better, but I never have time and I always give up after a week. What should I do?” Write your email.',
  ro: 'Ai primit acest e-mail de la prietenul tău vorbitor de engleză, Sam: „Vreau să-mi intru în formă și să mănânc mai sănătos, dar n-am niciodată timp și renunț mereu după o săptămână. Ce să fac?” Scrie e-mailul de răspuns.',
  points: ['informal style: contractions, friendly phrases', 'give practical advice (you\'d better, why don\'t you, it\'s time you…)', 'use a condition with provided / as long as'],
  model: `Hi Sam,

Thanks for your email! Don't worry, you're definitely not the only one with this problem.

I think the mistake most people make is trying to change everything at once. Instead, why don't you start with something small? For example, you could walk or cycle to work two days a week. That way, exercise becomes part of your routine rather than something extra.

As for food, it's time you stopped buying snacks for the office! If there are no biscuits in your bag, you won't eat them. You'd better prepare a healthy lunch the night before, too – it saves money as well.

Another thing that helped me was finding a friend to train with. It's much harder to give up when someone is waiting for you at the gym.

Finally, be patient. You'll see results, provided that you keep going for a couple of months. And if you miss a day, it's not the end of the world.

Let me know how it goes!

Best wishes,
Alex` },
{ id: 'w-b2-4', ch: 'k-b2-4', level: 'B2', title: 'The mystery at the station', words: [140, 190],
  en: 'You have seen this notice in an international magazine: „Story competition. Your story must begin with this sentence: The station was empty, except for a small suitcase on the platform.” Write your story.',
  ro: 'Ai văzut acest anunț într-o revistă internațională: „Concurs de povestiri. Povestea trebuie să înceapă cu propoziția: Gara era goală, cu excepția unei valize mici pe peron.” Scrie povestea.',
  points: ['use past modals of deduction (must have, can\'t have, might have)', 'build suspense and use varied vocabulary', 'give the story a surprising ending'],
  model: `The station was empty, except for a small suitcase on the platform. Maya looked around nervously. Someone must have forgotten it, she thought, but there was nobody in sight. The last train had left twenty minutes earlier.

She walked closer. The suitcase was old and expensive, and there was a label with her own name on it. Maya froze. It couldn't have been a coincidence. Who could have known she would be here at midnight?

Her heart was beating fast as she opened it. Inside there was a letter and a key. The letter was written in her grandfather's handwriting – but her grandfather had died ten years ago.

"If you are reading this," it said, "you have finally come back home. The key opens the door I never showed you."

Maya read it three times. Her grandfather might have planned this years ago, she {realised|realized}, and someone must have been keeping his secret ever since. Holding the key tightly, she stepped out of the station into the dark, ready to find the door.` },
{ id: 'w-b2-5', ch: 'k-b2-5', level: 'B2', title: 'Technology at school: a report', words: [140, 190],
  en: 'The director of your school wants to improve the use of technology in lessons. Write a report describing how technology is used at the moment, the problems that exist and your recommendations.',
  ro: 'Directorul școlii vrea să îmbunătățească folosirea tehnologiei la ore. Scrie un raport care descrie cum e folosită tehnologia acum, ce probleme există și ce recomandări ai.',
  points: ['use headings (Introduction, Current situation, Problems, Recommendations)', 'formal style, no contractions', 'use the passive and impersonal structures (It is believed that…)'],
  model: `Introduction
The aim of this report is to describe how technology is used in our school and to suggest ways of improving it.

Current situation
Most classrooms are equipped with a projector, and tablets are used in some science lessons. Students are also allowed to use their phones to look up information.

Problems
Several problems were mentioned by the students I interviewed. Firstly, the Wi-Fi connection is very slow, so videos often cannot be played. Secondly, many of the computers in the library are obsolete and keep crashing. Finally, it is believed that some teachers do not feel confident using new software.

Recommendations
I would recommend that the school should upgrade the internet connection as soon as possible. In addition, the oldest computers should be replaced. It would also be useful to {organise|organize} short training sessions for teachers.

Conclusion
If these steps are taken, technology will become a useful tool rather than a source of frustration.` },
{ id: 'w-b2-6', ch: 'k-b2-6', level: 'B2', title: 'Can we trust the news?', words: [140, 190],
  en: 'Your teacher has asked you to write an essay: „Young people today get their news from social media. Is this a problem?” Notes: write about 1. speed and convenience, 2. fake news, 3. your own idea.',
  ro: 'Profesorul îți cere un eseu: „Tinerii de azi își iau știrile de pe rețelele sociale. E o problemă?” Note: scrie despre 1. viteză și comoditate, 2. știri false, 3. o idee proprie.',
  points: ['use reporting verbs (claim, argue, admit, suggest)', 'use relative clauses (which, whose, most of whom)', 'balanced argument, clear conclusion'],
  model: `It is often claimed that young people no longer read newspapers and get all their news from social media. But is this really a cause for concern?

There is no doubt that social media has advantages. News appears instantly, it is free, and it often includes videos from people who were actually there. Many teenagers, most of whom never buy a newspaper, are better informed about world events than their parents were at their age.

However, the information they find is not always reliable. Fake stories, which are often more exciting than the truth, spread extremely fast. Furthermore, algorithms tend to show users only the opinions they already agree with, which can make people more narrow-minded.

In my view, the real problem is not where young people get their news, but whether they know how to check it. Some experts suggest that media education should be taught at school, and I strongly agree.

In conclusion, social media is not dangerous in itself, as long as users learn to think critically about what they read.` },
{ id: 'w-b2-7', ch: 'k-b2-7', level: 'B2', title: 'Saving our planet', words: [140, 190],
  en: 'You see this announcement in an English-language magazine: „What is the most important thing ordinary people can do to protect the environment? Write an article and tell us what you think.”',
  ro: 'Vezi acest anunț într-o revistă în limba engleză: „Care e cel mai important lucru pe care oamenii obișnuiți îl pot face pentru a proteja mediul? Scrie un articol și spune-ne ce crezi.”',
  points: ['catchy title and a question to the reader', 'use inversion for emphasis (Not only…, Never…)', 'use a participle clause (Having…, Living…)'],
  model: `Small changes, big difference

Do you sometimes feel that one person can't save the planet? You're not alone. Faced with melting ice caps and extreme weather, many of us simply give up. But never has it been more important to act.

In my opinion, the most effective thing we can do is change the way we travel. Not only do cars produce greenhouse gases, but they also fill our cities with noise and smog. Walking, cycling or taking public transport, even just twice a week, can reduce your carbon footprint dramatically.

Food is another area where we can make a difference. Having read about the impact of meat production, I decided to eat meat only at weekends. It wasn't as hard as I expected, and I feel healthier too.

Of course, governments and big companies must do much more. However, they react to what people want. If enough of us change our habits, they will be forced to follow.

So why not start today? Every little helps.` },
{ id: 'w-b2-8', ch: 'k-b2-8', level: 'B2', title: 'A film review', words: [140, 190],
  en: 'You see this notice on an English-language website: „Reviews wanted! Have you seen a film recently that made you think? Write a review: tell us what it was about, what you liked and didn\'t like, and whether you would recommend it.”',
  ro: 'Vezi acest anunț pe un site în limba engleză: „Căutăm recenzii! Ai văzut recent un film care te-a pus pe gânduri? Scrie o recenzie: spune-ne despre ce era, ce ți-a plăcut și ce nu, și dacă l-ai recomanda.”',
  points: ['vocabulary for films: plot, cast, setting, soundtrack, gripping, overrated', 'use cleft sentences (What I loved was…, It was… that…)', 'clear recommendation at the end'],
  model: `I recently watched Coda, a film which I had heard a lot about but had never seen. I'm so glad I finally did.

The film tells the story of Ruby, a teenage girl who is the only hearing person in her deaf family. While she helps her parents run their fishing business, she discovers that she has a talent for singing. The problem is that following her dream means leaving her family behind.

What I loved most was the way the film shows family life. The characters argue, joke and support each other, and it all feels very real. It was the scene in which Ruby's father "listens" to her singing by touching her throat that made me cry. The cast are excellent, and the soundtrack is beautiful.

If I had to {criticise|criticize} something, it would be that the story is a little predictable. You can guess the ending quite early.

Nevertheless, this is a moving and thought-provoking film. I would highly recommend it to anyone who enjoys stories about families and following your dreams.` },
{ id: 'w-b2-9', ch: 'k-b2-9', level: 'B2', title: 'Life in the city', words: [140, 190],
  en: 'Your teacher has asked you to write an essay: „Is it better to live in a big city or in a small town?” Notes: write about 1. cost of living, 2. opportunities, 3. your own idea.',
  ro: 'Profesorul îți cere un eseu: „E mai bine să locuiești într-un oraș mare sau într-un oraș mic?” Note: scrie despre 1. costul vieții, 2. oportunități, 3. o idee proprie.',
  points: ['use advanced comparisons (far more, twice as…, the more…, the…)', 'use few / a few, little / a little correctly', 'balanced essay with your opinion'],
  model: `More and more people are moving to big cities. But is city life really better than life in a small town?

One of the main disadvantages of big cities is the cost of living. Rents in capital cities can be twice as high as in smaller towns, and few young people can afford to buy a home. The more a city grows, the more expensive it becomes.

On the other hand, cities offer far more opportunities. There are a lot more jobs, universities and cultural events, whereas in many small towns there is little to do in the evenings and young people often have to leave to find work.

Another important factor is quality of life. Small towns are usually quieter, safer and less polluted, and people tend to know their {neighbours|neighbors}. In a big city, it is surprisingly easy to feel lonely.

In my opinion, there is no perfect answer. I would prefer to live in a city while I am young and building a career, and move to a smaller town later, when I have a family.` },
{ id: 'w-b2-10', ch: 'k-b2-10', level: 'B2', title: 'Learning languages online', words: [140, 190],
  en: 'You have seen this question on an English learning website: „Can you really learn a language using only apps and the internet?” Write an essay giving your opinion. Notes: write about 1. cost and flexibility, 2. speaking practice, 3. your own idea.',
  ro: 'Ai văzut această întrebare pe un site pentru învățarea englezei: „Poți învăța cu adevărat o limbă doar cu aplicații și internetul?” Scrie un eseu cu părerea ta. Note: scrie despre 1. cost și flexibilitate, 2. exersarea vorbirii, 3. o idee proprie.',
  points: ['use B2 linkers: whereas, nevertheless, consequently, in other words', 'use word formation (flexibility, effective, unlikely…)', 'conclusion with a clear opinion'],
  model: `Nowadays there are hundreds of apps and websites for language learners. But can they replace a teacher and a classroom?

The main advantage of online learning is its flexibility. Learners can study whenever they want, for example on the bus or during a lunch break. Moreover, many resources are free or inexpensive, whereas private lessons can cost a fortune.

Nevertheless, apps have some important limitations. Most of them focus on vocabulary and grammar exercises, but speaking is much harder to {practise|practice} alone. Consequently, many learners understand a lot but feel nervous when they have to have a real conversation.

However, the internet also offers solutions to this problem. Video calls with online tutors or language exchange partners make it possible to talk to native speakers from home. In other words, technology itself is not the problem; the way we use it is.

In conclusion, I believe it is possible to learn a language online, provided that learners are disciplined and find regular opportunities to speak. Without real conversation, however, they are unlikely to become fluent.` },
];
