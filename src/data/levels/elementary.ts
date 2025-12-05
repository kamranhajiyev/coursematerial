import { Level } from "../types";

export const elementaryLevel: Level = {
    id: "elementary",
    name: "Elementary",
    description: "Build your foundation",
    icon: "/icons/elementary.jpg",
    gradient: "primary",
    sections: [
        {
            id: "students-book",
            name: "Student's Book",
            type: "recordings",
            icon: "🎧",
            units: [
                {
                    id: 1,
                    title: "Unit 1",
                    recordings: [
                        {
                            id: 101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec1.mp3", transcript: `1
D = Dave	J = Jenny	A = Anthony	O = Omar

D:	Hi, Jenny. Hi, Anthony. Good to see you.
J:	Hi, Dave.
A:	Hey, Dave. How are you?
D:	Great, thanks. And you?
A:	Good.
J:	I'm fine.
D:	Hi, erm ...
J:	Oh, this is Omar.
D:	Hi, Omar. I'm Dave. Nice to meet you.
O:	And you.
D:	Can I join you?
J:	Sure, come and sit down.
D:	Are you in Jenny's class?
O:	No, we're friends. I'm not a student.
D:	Oh, so you are friends from school?
J:	Yes, we are. We're old friends from school. We ...

2
M = Marie	K = Ken	C = Chris

M:	Hey, Ken. How are you?
K:	Oh hi, Marie. Good to see you. I'm OK. How are things?
M:	Not bad. Busy.
K:	Yeah, me too. Hi, I'm Ken.
C:	I'm Chris. Nice to meet you.
M:	Oh sorry, yes, Ken, this is Chris; Chris, this is Ken.
K:	Pleased to meet you, Chris.
M:	He's here from the UK.
K:	Really? First time in Hong Kong?
C:	Yeah. First time.
K:	What do you think?
C:	It's fantastic. Beautiful.
K:	Great. Hey, nice to meet you.
C:	You too.
K:	And good to see you, Marie.
M:	Good to see you, too. Goodbye.

3
R = Rita	A = Andrea	L = Liz	M = Mark

R:	Good morning, everyone. This is Andrea. Andrea, this is Liz and Mark.
A:	Pleased to meet you.
L:	Good to meet you.
M:	Nice to meet you.
L:	Sorry, is your name Andrew?
A:	No, it isn't. It's Andrea. It's an Italian name.
L:	Oh, are you from Italy?
A:	My mother is, but no, I'm British.
M:	Coffee, Andrew? Ah, Andrea - sorry, I'm bad with names.
A:	No, thanks.` },
                        {
                            id: 102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec2.mp3", transcript: `1
A:	Hi, Omar. I'm Dave. Nice to meet you.
B:	And you.

2
A:	He's here from the UK.
B:	Really? First time in Hong Kong?

3
A:	Are you in Jenny's class?
B:	No, we're friends. I'm not a student.

4
A:	Oh, so are you friends from school?
B:	Yes, we are. We're old friends from school.

5
A:	Sorry, is your name Andrew?
B:	No, it isn't. It's Andrea.` },
                        {
                            id: 103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec3.mp3", transcript: `1
Poland, Polish
Spain, Spanish
Turkey, Turkish
The UK, British

2
Italy, Italian
Argentina, Argentinian
Russia, Russian
The USA, American

3
China, Chinese
Japan, Japanese` },
                        { id: 104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec4.mp3", transcript: `Recording 4 transcript will be available soon.` },
                        {
                            id: 105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec5.mp3", transcript: `a camera
a mobile phone
keys
a diary
a passport
a magazine
a credit card
an MP3 player and earphones
a newspaper
a toothbrush
a sweater
sunglasses
a watch
a purse
a ticket
a laptop
shampoo` },
                        {
                            id: 106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec6.mp3", transcript: `1
S = Security	W = Woman

S:	Is this your bag?
W:	Yes, it is.
S:	Could you open it, please?
W:	What's the problem?
S:	This is the problem.
W:	That's my shampoo.
S:	Sorry, it's over a hundred millilitres.
W:	Oh, sorry ... I forgot.
S:	Have a good day.

2
S = Security	M = Man

S:	Come through, please.
M:	OK.
S:	Come over here, please. What's that in your pocket?
M:	Ah, sorry, these are my keys.
S:	OK, go ahead.

3
M = Man	W = Woman

M:	Excuse me, those are my friend's bags. Can I ... ?
W:	Sorry, that's my bag. The black one in your hand.
M:	No, this is my friend's.
W:	Look, my name's on it. It's mine.
M:	Oh, sorry, you're right. It's yours.` },
                        {
                            id: 107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec7.mp3", transcript: `1
S = Security	W = Woman

S:	Is this your bag?
W:	Yes, it is.
S:	Could you open it, please?
W:	What's the problem?
S:	This is the problem.
W:	That's my shampoo.

2
S = Security	M = Man

S:	What's that in your pocket?
M:	Ah, sorry, these are my keys.
S:	OK, go ahead.

3
M = Man	W = Woman

M:	Excuse me, those are my friend's bags. Can I ... ?
W:	Sorry, that's my bag. The black one in your hand.
M:	No, this is my friend's.
W:	Look, my name's on it. It's mine.
M:	Oh sorry, you're right. It's yours.` },
                        {
                            id: 108, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec8.mp3", transcript: `1
Is this this your bag?

2
Are these your bags?

3
Is that that your bag?

4
Are those your bags?` },
                        {
                            id: 109, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec9.mp3", transcript: `1
a tourist shop
a postcard, a battery, a souvenir

2
a train station
a single ticket, a return ticket, a platform

3
a snack bar
an apple juice, a coffee, a sandwich` },
                        {
                            id: 110, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec10.mp3", transcript: `1
T = Tourist	S = Shop assistant

T:	Excuse me, do you speak English?
S:	Yes. Can I help you?
T:	Can I have one of those, please?
S:	One of these batteries? For your camera?
T:	Yes, that's right.
S:	OK. That's eleven euros, please.

2
T = Tourist	W = Waiter

T:	Can I have a sandwich and an apple juice, please?
W:	That's six euros.
T:	Ah, I only have five euros. How much is the sandwich?
W:	Four euros fifty. And the apple juice is one fifty.
T:	OK. Could I have the sandwich, but no juice?
W:	Yes, of course. That's four fifty.
T:	Thank you.

3
T = Tourist	TS = Ticket seller

TS:	Can I help you?
T:	Could I have a single to Sydney, please?
TS:	Today?
T:	Yes.
TS:	That's twenty-five dollars.
T:	Here you are. Which platform is it?
TS:	Platform three.
T:	Thanks.` },
                        {
                            id: 111, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec11.mp3", transcript: `1
Can I have a sandwich, please?

2
Can I have one of those batteries, please?

3
Could I have a single to Sydney, please?` },
                        {
                            id: 112, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec12.mp3", transcript: `1
Can I have a sandwich, please?

2
Can I have a sandwich, please?

3
Can I have one of those batteries, please?

4
Can I have one of those batteries, please?

5
Could I have a single to Sydney, please?

6
Could I have a single to Sydney, please?` },
                        {
                            id: 113, title: "Recording 13", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec13.mp3", transcript: `T = Tourist	W = Waiter

T:	Can I have a sandwich and an apple juice, please?
W:	That's six euros.
T:	Ah, I only have five euros. How much is the sandwich?
W:	Four euros fifty. And the apple juice is one fifty.
T:	OK. Could I have the sandwich, but no juice?
W:	That's four fifty.` },
                        {
                            id: 114, title: "Recording 14", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec14.mp3", transcript: `1
A:	How much is an apple juice, please?
B:	It's two euros twenty.

2
A single ticket is four euros eighty and a taxi is thirteen euros.

3
That's two euros fifty for the coffee and another three seventy-five for the sandwich and a bottle of water - that's one thirty. That's seven euros and fifty-five cents altogether.` },
                        {
                            id: 115, title: "Recording 15", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit1Rec15.mp3", transcript: `R = Receptionist	G = Guest

R:	Good evening. Can I help you?
G:	Good evening. Yes, I have a reservation. My name's Baumann.
R:	Ah, yes. Mr Baumann. For two nights?
G:	That's right.
R:	Could I ask you to complete this form?
G:	Oh, I haven't got my glasses. Can you help?
R:	Certainly. What's your surname?
G:	Baumann.
R:	Could you spell that?
G:	B-a-u-m-a-n-n.
R:	Is that double N?
G:	Yes, that's right.
R:	Your first name?
G:	Jeff.
R:	And what's your phone number?
G:	212 4742 285.
R:	OK. You're in room 407. That's on the fourth floor. The lift's over there.
G:	Room 407?
R:	Yes, and this is your keycard.
G:	Thank you. What's the WiFi code?
R:	It's PI936.
G:	Thank you. What time's breakfast?
R:	From seven to ten.
G:	And where is it?
R:	In the restaurant, over there.
G:	Thank you.
R:	Have a good stay.
G:	Thanks.` },
                    ],
                },
                {
                    id: 2,
                    title: "Unit 2",
                    recordings: [
                        {
                            id: 201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec1.mp3", transcript: `W = Woman	M = Man

1
W:	Do you want to practice your English?
M:	Yes, I do.

2
W:	Do you like meeting new people?
M:	No, I don't.` },
                        {
                            id: 202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec2.mp3", transcript: `P = Presenter	G = Gonzales	E = Emma

P:	And today on Radio 99 we talk to some high flyers - men and women who work in very high places around the world: high buildings or high mountains or planes. Our first guest is from the United States. His name is Gonzales Delgado and he has a great job. He works on bridges. Welcome, Gonzales.
G:	Good morning.
P:	So, tell us about your job.
G:	Well, I'm a painter and I work on bridges. Now I'm at the Mackinack Bridge, in Michigan.
P:	Oh yes. I have a photo of you on that bridge. It looks dangerous.
G:	Yeah, maybe, but I like it.
P:	What do you like about it?
G:	Well, I leave home at four in the morning and start work at five and it's quiet; no people, no cars - just me. I love the fresh air. It's great being outside. I like all that. The only problem is the wind and the cold ...
P:	Yes.
G:	... and then I finish work at two and get home at three and that's great!
P:	Yes. And do you come down to have lunch?
G:	No, I have a sandwich up on the bridge.
P:	And what does your family think about it?
G:	Oh well, my wife doesn't like it. She thinks it's dangerous. But she loves the money - it's very good money.
P:	I'm sure! Anyway, thanks, Gonzalez. Please don't go because our next guest is another high flyer. She's a pilot in Canada. Good morning, Emma. Can you hear me? Emma?
E:	Yes, fine. Hi.
P:	Where are you now?
E:	In Ottawa, Canada, at the airport.
P:	So, do you fly from Ottawa?
E:	Well, I live in Ottawa. But mostly I fly between small towns. I take food, post and other things out to small towns in Canada.
P:	Is that a lot of flying?
E:	Yes, it's, erm, four or five hours from one town to another.
P:	That's a lot of time. When do you eat?
E:	Oh, I don't eat on the plane. I have dinner in the towns, with friends.
P:	And you fly every week?
E:	Yeah. I leave home on Monday morning and I get back home on Thursday.
P:	Do you like your job?
E:	Oh yes, yes, I do. I love the mountains. They're, they're beautiful ...
P:	Yes.
E:	... really beautiful.
P:	And what does your family think about your job?
E:	Hmm ... so-so. I'm not home for three days a week, so that's a problem for my eight-year-old girl.
P:	Ah. What's her name?
E:	Her name's Alice.
P:	Does she want to be a pilot?
E:	No, Alice doesn't like flying. She wants to work with animals - she watches animal programmes on TV all the time.
P:	Thanks, Emma. Have a safe journey.
E:	No problem. Thank you.
P:	So, Gonzalez, do you ...` },
                        {
                            id: 203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec3.mp3", transcript: `works
has
loves
watches` },
                        {
                            id: 204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec4.mp3", transcript: `gets
leaves
phones
teaches
starts
likes
goes
wants
sees
finishes
stops` },
                        {
                            id: 205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec5.mp3", transcript: `Does she want to be a pilot?
What does your family think?` },
                        {
                            id: 206, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec6.mp3", transcript: `a
Order for table six - ready.

b
Stop. Stand still. Name?

c
Okay, that's finished. What do you think?

d
A:	Let me just listen. Okay, say 'aaah'.
B:	Aaah.

e
A:	Good morning, everyone.
B:	Good morning, Mr Green.

f
That'll be seven ninety-nine.` },
                        {
                            id: 207, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec7.mp3", transcript: `1
half past twelve

2
quarter past four

3
twenty to seven

4
twenty-five to five` },
                        {
                            id: 208, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec8.mp3", transcript: `A:	Oh look, tourist information. We can ask there.
B:	OK. You ask.
A:	No, you ask. My English isn't very good.
B:	You speak English very well. You ask.
A:	No, you ask.
B:	No, you ask.
A:	OK. Excuse me, do you speak English?
C:	Yes, can I help you?
A:	Yes, thank you. My friend has a question.
B:	No! Oh ... uh ... OK ... We want to take a tour.
C:	OK. Which tour is that? The hop-on-hop-off bus tour, the Golden Gate boat tour or the Chinatown walking tour?
B:	Uh ... I don't understand anything.
A:	She asked which tour.
B:	Oh, the Golden Gate boat tour.
C:	Ah, the boat tour. Good choice, and I think we have a couple of places left on the tour tomorrow morning if you're interested in that one ...
B:	Thank you, goodbye.
C:	Oh. Goodbye.
A:	What's the problem?
B:	I don't understand her. She speaks too fast!
A:	Oh come on! Let's go back.
B:	No, I don't want to. I feel so stupid!
A:	Oh come on!` },
                        {
                            id: 209, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec9.mp3", transcript: `1
What time does it start?

2
Where does it leave from?

3
When does the tour finish?

4
How much does it cost?

5
Do you take credit cards?` },
                        {
                            id: 210, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec10.mp3", transcript: `A:	Hello. We're back.
C:	Hello again! So do you want the Golden Gate boat tour?
A:	Er ... could you speak more slowly, please?
C:	Of course. Would you like the Golden Gate boat tour?
A:	Yes, tomorrow.
C:	Would you like the morning or afternoon tour?
A:	Tomorrow morning. What time does it start?
C:	At ten o'clock exactly.
A:	Excuse me, ten o'clock ...?
C:	Yes, at ten.
A:	And where does it leave from?
C:	From Pier forty-three. Or the minibus to the boat leaves from the front gate at nine forty-five.
A:	Sorry, could you repeat that?
C:	The minibus to the boat leaves from the front gate.
A:	The front gate? Here? Outside?
C:	Yes, just over there. Do you see the sign?
B:	Yes, I can see the sign. I can see it!
A:	Nine forty-five.
B:	Nine forty-five. OK. And when does the tour finish?
C:	The boat arrives back here at 1p.m.
A:	1p.m. OK. How much does it cost?
C:	Twenty-six dollars per person.
A:	Twenty-six dollars. So fifty-two dollars for two.
C:	That's right.
A:	OK, that's good. So could we have two tickets for tomorrow morning, please?
B:	Er ... do you take credit cards?
C:	Yes, of course.` },
                        {
                            id: 211, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec11.mp3", transcript: `A:	Hello. We're back.
C:	Hello again! So do you want the Golden Gate boat tour?
A:	Er ... could you speak more slowly, please?
C:	Of course. Would you like the Golden Gate boat tour?
A:	Yes, tomorrow.
C:	Would you like the morning or afternoon tour?
A:	Tomorrow morning. What time does it start?
C:	At ten o'clock exactly.
A:	Excuse me, ten o'clock ...?
C:	Yes, at ten.
A:	And where does it leave from?
C:	From Pier forty-three. Or the minibus to the boat leaves from the front gate at nine forty-five.
A:	Sorry, could you repeat that?
C:	The minibus to the boat leaves from the front gate.` },
                        {
                            id: 212, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec12.mp3", transcript: `Could you speak more slowly, please?
Excuse me, ten o'clock ...?
Sorry, could you repeat that?` },
                        {
                            id: 213, title: "Recording 13", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit2Rec13.mp3", transcript: `A:	What do you think? What does a good guest do?
B:	Erm, well, he ...
A:	Or she ...
B:	Yes, let's say he ...
A:	OK.
B:	He doesn't arrive early.
A:	For example?
B:	For example, he says seven o'clock and then he arrives at six o'clock. One hour early, and I'm not ready.
A:	Yes, I agree. That's bad.
B:	So, number one: a good guest doesn't arrive early.
A:	Not too early, not too late.
B:	Yes, that's good. What else?
A:	Erm, what about money?
B:	Hmm ... I don't know, what do you think?
A:	Well, I think it's important to give some money for your food.
B:	Oh no, I don't agree.
A:	Well, maybe you have dinner at a restaurant one evening and you pay.
B:	It depends. Not for one night.
A:	OK, when a guest stays three nights, he pays for dinner at a restaurant.
B:	I think that's strange, but OK.
A:	And language? Maybe the guest speaks a different language.
B:	Yeah. Well, then ...` },
                    ],
                },
                {
                    id: 3,
                    title: "Unit 3",
                    recordings: [
                        {
                            id: 301, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec1.mp3", transcript: `1
Kate's got five sisters.

2
I've got a sister and two brothers.

3
They haven't got a car.

4
He hasn't got a big family.` },
                        {
                            id: 302, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec2.mp3", transcript: `1
H = Hakim	M = Man

H:	I know a lot of people but I haven't got many close friends. Do you know Tomi?
M:	Yes, he works in your office.
H:	That's right. Well, we like doing the same things - sport, cinema, you know.
M:	Uh huh.
H:	Well, at the weekends we usually play football or go running together but I never talk about home life or personal things.
M:	Yeah, I know what you mean.
H:	I talk to Padma, my wife. Yes, Padma is my best friend. I don't need other people. I'm happy with my family.

2
B = Bridget	W = Woman

B:	I've got, erm, thirty-five online friends and I know them all. They're people in my family and my friends in real life.
W:	Really?
B:	But my son, Mark, has got about one thousand five hundred friends! I mean, one thousand five hundred friends!
W:	He doesn't know one thousand five hundred people!
B:	Of course not. He meets people at parties and he adds them to his friends or he meets them online.
W:	But they aren't real friends.
B:	I don't think so. But Mark is sometimes on his computer for eight hours or ten hours. Not every day, but two or three times a week.
W:	It's crazy!
B:	Yes, I think so.

3
J = Jane	W = Woman

J:	I think my sister is one of my real friends.
W:	Your sister, Diana?
J:	Yes, I think she's my best friend. She phones me every day and we talk about everything - our problems and our good times, everything.
W:	You're lucky. I haven't got any brothers or sisters.
J:	I know. She always listens to me and we often visit each other.
W:	That's nice.
J:	And then I've got a really good friend from school. Her name's Julie. We hardly ever see each other, erm, maybe three or four times in the last five years, but we often email or text each other.
W:	Yeah, I have a friend like that ...` },
                        {
                            id: 303, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec3.mp3", transcript: `stupid
intelligent
serious
funny
boring
interesting
unfriendly
quiet
talkative
unkind
kind` },
                        {
                            id: 304, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec4.mp3", transcript: `1
She's very interesting.

2
She's really interesting.

3
She's interesting.

4
She's not very interesting.` },
                        {
                            id: 305, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec5.mp3", transcript: `M = Max	R = Ron

M:	Hello?
R:	Hi, Max. It's Ron.
M:	Oh, hi. How are you?
R:	Fine, thanks. And you?
M:	OK.
R:	Uh, well, I'm at my new office - you know I've got a new job. Uh, the people are very friendly ... Hello, are you there?
M:	Yes. Yes, I'm still here.
R:	... and the work's really interesting ... Er, hello, are you there?
M:	Yes.
R:	Oh. And, well, it's not perfect. I haven't got my own office and my manager isn't very friendly ... Are you there?
M:	Yes, I'm here.
R:	Anyway, are you free tonight?
M:	Yeah, I think so.
R:	How about going to the cinema? I'd like to see the new Jennifer Lawrence film.
M:	Jennifer Lawrence ... Ah, wait, I'm busy. Sorry.
R:	Oh. OK, well, maybe next time.
M:	Yeah, see you.
R:	Bye.` },
                        {
                            id: 306, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec6.mp3", transcript: `A = Amy	R = Ron

A:	Hello?
R:	Hi, Amy. It's Ron.
A:	Oh, hi. How are you?
R:	Fine, thanks. And you?
A:	I'm OK. How's your new job?
R:	Good. The people are very friendly ...
A:	Uh-huh.
R:	... and the work's really interesting.
A:	That's great!
R:	It's not perfect. I haven't got my own office and my manager isn't very friendly.
A:	Oh, that's a shame!
R:	Yeah. Anyway, are you free tonight?
A:	Yes, I think so. What would you like to do?
R:	How about going to the cinema? I want to see the new Jennifer Lawrence film.
A:	Sounds good. Where's it showing?
R:	At the ABC in town.
A:	OK. What time does it start?
R:	Let me look. The film's at six o'clock and at half past eight. What time's good for you?
A:	I finish work at five, so six is good.
R:	Right. How about meeting at, er, half past five at the cinema?
A:	Yes, that's fine.
R:	Great! See you there.
A:	Yeah. Oh, how about asking Max?
R:	Hmm. You call him!
A:	OK. Bye.
R:	Bye.` },
                        {
                            id: 307, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec7.mp3", transcript: `That's great!
That's a shame!
That's terrible!
That's wonderful!
That's awful!
That's fantastic!` },
                        {
                            id: 308, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec8.mp3", transcript: `1
I've got a new job.

2
I haven't got any money.

3
I've got a new boyfriend.

4
And he's a very nice person.

5
Oh, look - rain!

6
My English teacher is great!` },
                        {
                            id: 309, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec9.mp3", transcript: `1
Are you free tonight?

2
What would you like to do?

3
How about going to the cinema?

4
Where's it showing?

5
What time does it start?

6
The film's at six o'clock.

7
What time's good for you?

8
How about meeting at half past five?` },
                        {
                            id: 310, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit3Rec10.mp3", transcript: `A:	What's a special occasion in your country?
B:	Hogmanay.
A:	Hog ... er ... man ...?
B:	Hog-man-ay. Let me tell you about it. OK, Hogmanay happens in Scotland on New Year's Day. In our families, on the day before Hogmanay, we always clean the house - all day - because it's important to start the New Year in a clean house. Then, in the evening, we usually have a big party with friends and family. At midnight we stand in a circle, join hands, sing Auld Lang Syne - you know: 'Should auld acquaintance be forgot.' I think people sing this in a lot of countries now. We also have a special custom. After midnight, the first person who visits the house gives presents to the family, usually shortbread or coal. This brings good luck. Then we eat and drink. The party often goes on all night. I like it because all our friends and family come together and it's a great start to the New Year!` },
                    ],
                },
                {
                    id: 4,
                    title: "Unit 4",
                    recordings: [
                        {
                            id: 401, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec1.mp3", transcript: `a sofa
an armchair
a carpet
a cupboard
a shower
a wardrobe
a table
a bedroom
a bathroom
a kitchen
an office
a terrace` },
                        {
                            id: 402, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec2.mp3", transcript: `J = Jamie	R = Renee

J:	Hi, it's Jamie.
R:	Oh hi, you got my email.
J:	Yeah, is it OK to talk now?
R:	Yes, that's fine.
J:	I've got two or three questions.
R:	Go ahead.
J:	So there's a roof terrace ...
R:	Uh huh.
J:	... so we can sit and enjoy the sun.
R:	Erm, yes, but it's very hot in the daytime. Erm, very hot, but it's good for the evening.
J:	Oh, to have dinner, that's good.
R:	Yeah, there are chairs and a table on the terrace.
J:	Right. There's no information about cooking. Is there a kitchen?
R:	Yes, oh yes, you're welcome to use our kitchen any time.
J:	Oh, so we share the kitchen.
R:	That's right. There isn't a separate kitchen.
J:	Oh, OK. And you say Valletta is only thirty minutes away.
R:	Er, yes - well, maybe forty minutes by bus.
J:	And are there buses at night?
R:	Erm, well, there aren't any buses late at night.
J:	I see.
R:	But they're good in the daytime. And the early evening.
J:	Uh huh. But there are lots of restaurants near the apartment, right?
R:	Yeah, some really good Italian and Greek restaurants on the sea front.
J:	OK, great! Well, two minutes from the sea - that sounds amazing! Great for my morning swim.
R:	Well, it's not really a swimming beach. But it's nice, the sea. We often walk there in the evening.
J:	Oh. Is there a good swimming beach somewhere?
R:	Erm, well, there's a swimming pool in a hotel about ten minutes away. The name ...` },
                        {
                            id: 403, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec3.mp3", transcript: `There's a roof terrace.
There are chairs and a table.
There isn't a separate kitchen.
There aren't any buses late at night.
Is there a kitchen?
Are there buses at night?` },
                        {
                            id: 404, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec4.mp3", transcript: `1
an art gallery

2
a post office

3
a cinema

4
a supermarket

5
a theatre

6
a sports centre

7
a pharmacy

8
a library

9
a police station

10
a museum` },
                        {
                            id: 405, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec5.mp3", transcript: `You can find books and magazines to read.
You can't send paper postcards.` },
                        {
                            id: 406, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec6.mp3", transcript: `1
You can't borrow DVDs.

2
You can watch short films there.

3
Can you buy medicine here?

4
You can't swim there.

5
Where can I change money?

6
We can't eat lunch here.` },
                        {
                            id: 407, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec7.mp3", transcript: `The supermarket is opposite the art gallery.
The cinema is on the right of the art gallery.
The post office is opposite the cinema and on the left of the supermarket.
The sports centre is near the post office.` },
                        {
                            id: 408, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec8.mp3", transcript: `a sports shop
a swimming costume
a football shirt
trainers
walking boots

An electronics shop
a printer
a SIM card
a tablet computer
memory stick

A clothes shop
a sweater
jeans
a jacket
a T-shirt` },
                        {
                            id: 409, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec9.mp3", transcript: `S = Shop assistant	C = Customer

1
S:	Can I help you?
C:	Yes, how much is this sweater?
S:	Erm, let me look. It's nineteen ninety-nine.
C:	And where are the changing rooms?
S:	Over there, next to the mirrors.
C:	Thanks.
S:	How is it?
C:	Hmm ... It's too small. Have you got it in large?
S:	Sorry, no.
C:	Mmm ... It really is too small. No, it isn't right. Thanks anyway.
S:	No problem.

2
C:	Uh, excuse me.
S:	Yes, can I help you?
C:	I need one of these for my mobile. Mine doesn't work in England.
S:	Let's see. What type is that?
C:	Uh, let's see ... Well, it's a normal SIM card, I think.
S:	Here you are.
C:	How much is it?
S:	It's eight ninety-nine. The PIN code is on the back. And the phone number is here.
C:	Does it work on my phone?
S:	Yes, it does. You can make local calls with it.
C:	That's fine. I'll take it.

3
S:	Can I help you?
C:	Yes, can I try these trainers?
S:	What size are you?
C:	Thirty-eight.
S:	These are size thirty-eight. How are they?
C:	Yes, um, good, thanks. How much are they?
S:	One hundred and twenty euros. Would you like to buy them?
C:	One hundred and twenty? I'm not sure. I need to think about it. Thanks.
S:	Fine. No problem.

4
S:	Can I help you?
C:	No, thanks. I'm just looking.` },
                        {
                            id: 410, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec10.mp3", transcript: `1
No, thanks.

2
I'm just looking.

3
No, it isn't right.

4
Thanks anyway.

5
I'm not sure.

6
I need to think about it.` },
                        {
                            id: 411, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec11.mp3", transcript: `S = Shop assistant	C = Customer

1
S:	Can I help you?

2
C:	Have you got it in large?
S:	Sorry, no.

3
C:	How much are they?
S:	One hundred and twenty euros. Would you like to buy them?` },
                        { id: 412, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit4Rec12.mp3", transcript: `One of my favourite places in the world is Lake Titicaca. It's between Bolivia and Peru and is, um, about four thousand metres above sea level. The water is always very, very cold. I go there every year with my family and we stay in a small town near the lake. When I'm there, I usually go out on the lake in a boat and sometimes I visit one of the small islands. Sometimes there are big waves on the lake but it's usually very quiet. So why do I like the lake? Well, I love its deep blue colour and it's a great place to relax.` },
                    ],
                },
                {
                    id: 5,
                    title: "Unit 5",
                    recordings: [
                        {
                            id: 501, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec1.mp3", transcript: `countable singular nouns
a banana
an apple
a pear

countable plural nouns
potatoes
eggs
strawberries
peppers

uncountable nouns
cheese
butter
garlic
chicken
salmon
broccoli
fruit juice` },
                        { id: 502, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec2.mp3", transcript: `I travel around the world and I usually stay with friends, not in hotels. I always take photos of my friends and last year I started taking photos of their fridges, too. It's amazing what a fridge can tell you about a person. Look at this picture. You can see right away it's a single person - probably lives alone. There isn't much food in this fridge and maybe he doesn't like cooking. There's some takeaway food here, Chinese takeaway. There's not a lot of food, but he's got some broccoli, some peppers and an apple up here. Oh and some garlic. I know he's a big meat eater; let's see, has he got any meat? OK, in this photo he hasn't got any meat, but I know he likes meat. Look at all these vegetables and fruit - I mean, he tries to be healthy. And I know him well. His name's Vinnie and he lives in New York City. He's single, a businessman, a quiet, serious guy. He buys fruit and vegetables, but he doesn't often cook; he often has takeaway food or goes out to restaurants. Look at this one. All this food - they've got some fish here, some chicken - a roast chicken, ready to eat - and there's a big pasta salad and some really nice cheese. They've got all this water because they do a lot of exercise and they like having water with them when they go running or play tennis. You can see they try to be very healthy - just look at all that fresh food. But the main thing is, all this food is ready to cook. That tells me that these people are friendly; they like having friends for dinner. And it's true, Mike and Liz are really friendly and I love staying with them because they're funny and intelligent and there are always lots of people around in their apartment. I stay with them every time I go to Lisbon.` },
                        {
                            id: 503, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec3.mp3", transcript: `He's got some broccoli, some peppers and an apple.
Has he got any meat in the fridge?
He hasn't got any meat.` },
                        {
                            id: 504, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec4.mp3", transcript: `four and a half
seven
twenty-one
sixty-one
nine hundred and eighty
one thousand two hundred
four thousand and ten
four thousand three hundred
thirty-five thousand
sixty thousand` },
                        {
                            id: 505, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec5.mp3", transcript: `How much food does an average person in a lifetime? And how much do they drink? The answer is a lot!!!

Do you eat meat? Meat-eaters in Europe eat twenty-one sheep, one thousand two hundred chickens and four and a half cows in their lifetime. Or do you prefer fish? Japanese people eat about sixty-nine kilos a year, that's an amazing four thousand eight hundred and thirty kilos in a lifetime.

If you're a vegetarian, do you like beans? On average, Brazilians eat about four thousand and ten kilos of beans in their lives. Beans are popular all around the world, from Latin America to Asia.

Why is weight a problem for so many people? The average American has about four thousand five hundred kilos of sugar a year, often as part of food and drink. Soft drinks have an average of seven spoonfuls of sugar in a can or bottle. And how many cookies do Americans eat in their lifetime? Over thirty five thousand!

How much water, tea and coffee do people drink? An average person drinks about sixty thousand litres of water in their lifetime. People in the UK drink about nine hundred and eighty cups of tea a year, and the top coffee-drinkers in the world are from Finland - they use thirteen kilos of coffee beans a year. Maybe it isn't surprising that people use sixty-one rolls of toilet paper a year! That's about four thousand three hundred in their lifetime!` },
                        {
                            id: 506, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec6.mp3", transcript: `Wa = Waiter	M = Man	W = Woman

Wa:	Good evening. A table for two?
M:	Yes, please.
Wa:	By the window?
M:	That's fine.
Wa:	Can I take your coats?
M&W:	Thank you.
Wa:	Would you like something to drink?
W:	Er, yes, please. Could I have an orange juice, please?
M:	And I'd like a cola, please. And can we have a bottle of mineral water, please?
Wa:	Certainly. The menu.
M:	Thank you.
Wa:	Tonight's special is Chicken á la Chef de Saint Germaine de Paris Rive Gauche.
W:	What's that?
Wa:	It's grilled chicken with potatoes and green beans.
W:	Is it French?
Wa:	Not really.
W:	But it has a French name.
Wa:	Well, that's true. It's very good.
Wa:	Are you ready to order?
M:	Yes, I'd like some soup and the special.
W:	The same for me, please.
Wa:	Thank you.` },
                        {
                            id: 507, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec7.mp3", transcript: `1
Could I have an orange juice, please?

2
Can we have a bottle of mineral water, please?

3
I'd like some soup, please.

4
The same for me, please.` },
                        {
                            id: 508, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec8.mp3", transcript: `1-2
Could I have an orange juice, please?

3-4
Can we have a bottle of mineral water, please?

5-6
I'd like some soup, please.

7-8
The same for me, please.` },
                        { id: 509, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec9.mp3", transcript: `Could I have an orange juice, please?` },
                        {
                            id: 510, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec10.mp3", transcript: `A:	Afternoon, what can I get you?
B:	Uh, the Jackpot special, please.
A:	Is that eat in or take away?
B:	Take away.
A:	Large fries with that?
B:	No, medium.
A:	Something to drink?
B:	A cola.
A:	Small, medium or large?
B:	Small.
A:	Anything else?
B:	No, thanks.
A:	That'll be nine ninety-five.
B:	OK.` },
                        {
                            id: 511, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec11.mp3", transcript: `1
Afternoon. What can I get you?

2
Small, medium or large?

3
Is that eat in or takeaway?

4
Anything else?

5
Thanks. Have a nice day!` },
                        {
                            id: 512, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit5Rec12.mp3", transcript: `One of my favourite dishes is American pancakes. I like them because they're easy to make and not too sweet. Americans often eat pancakes for breakfast, but I like eating them at any time, hot or cold.

So, you need some flour, some sugar and a bit of salt, some baking powder, a cup of milk, an egg and a little oil. Mix together the milk, egg and oil in a big bowl. Then add the flour, sugar and salt. Stir everything together.

After that, you put a little oil in a frying pan and heat it, but not too hot. Put some of the pancake mix into the pan. After about one minute turn the pancake over and then wait about two minutes. Take it out and make some more.

Pancakes are really good with butter and honey or with lemon and sugar, but some people like them plain, with nothing on them.` },
                    ],
                },
                {
                    id: 6,
                    title: "Unit 6",
                    recordings: [
                        {
                            id: 601, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec1.mp3", transcript: `1
Is Lionel Messi the best footballer in the world? A lot of people think so. Messi was born in Argentina. At school he was a very good student, but there was a problem: he was very small. Doctors in Spain helped him and now he lives in Spain and plays football for Barcelona. Interesting fact? He always plays with his hair wet.

2
Oprah Winfrey's life is amazing. She was born in 1954 in Mississippi, in the US. Oprah's parents were very poor, but at the age of thirty-two she was a millionaire from her radio and TV shows. She is also famous for her book club and her work with poor girls. Interesting fact? Oprah hates chewing gum.

3
Benedict Cumberbatch is an English actor, famous for Sherlock on the BBC and also many films, including The Hobbit and Star Trek. At school, his hobbies were acting, sport and painting. He is very popular in China and Korea. Interesting facts: he rides a motorbike around London. He was an English teacher for a year before he was an actor.

4
Taylor Swift is an American singer-songwriter. She was born in 1989 and her childhood was on a Christmas tree farm. Her first hobbies were horse riding and singing. She was a songwriter from the age of five and her first number one song was Our Song when she was eighteen years old. Her songs are about her life and loves. Interesting facts: her grandmother was an opera singer and her favourite number is thirteen.

5
Actress Michelle Yeoh was born in Malaysia. She was a dancer before she was an actress. As an actress, she was first famous in the West for her role in the James Bond film Tomorrow Never Dies, but Yeoh's first films weren't American - they were from Hong Kong. Interesting fact: she was the winner of the Miss Malaysia beauty contest in 1983.

6
Quentin Tarantino is a director, actor and producer and writer of movies such as Pulp Fiction and the Kill Bill films. His movies often have a lot of violence, but Tarantino says he hates violence. He plans to stop making movies at age sixty and write books instead. Interesting fact: His mother was part Irish and part Cherokee Indian.` },
                        {
                            id: 602, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec2.mp3", transcript: `1
She's very kind.

2
She was very kind.

3
They were my friends.

4
They're my friends.

5
It isn't very funny.

6
It wasn't very funny.

7
We were very happy.

8
We're very happy.` },
                        {
                            id: 603, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec3.mp3", transcript: `1
She was very kind.

2
They were my friends.

3
It wasn't very funny.

4
We were very happy.` },
                        {
                            id: 604, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec4.mp3", transcript: `1
nineteen ninety

2
two thousand and three

3
nineteen eighty-even

4
twenty twenty-one

5
nineteen fifty-one

6
seventeen seventy-two` },
                        {
                            id: 605, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec5.mp3", transcript: `January
February
March
April
May
June
July
August
September
October
November
December` },
                        {
                            id: 606, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec6.mp3", transcript: `A:	Do you know all the dates?
B:	Let's check. OK. Christmas Day is the twenty-fifth of December. Everyone knows that.
A:	And New Year's Day is January the first.
B:	Valentine's Day - well, you always forget - that's February the fourteenth. Halloween is the thirty-first of October ...
A:	And International Women's Day?
B:	I don't know. Let's do the next one.
A:	OK, but I know that one. Independence Day in the USA is the fourth of July.
B:	So International Women's Day is ... ?
A:	March the eighth.
B:	Bingo. Well done!` },
                        {
                            id: 607, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec7.mp3", transcript: `Samiya was born in Nigeria on the eighteenth of August 1993, in a village near Lagos. Her parents didn't have a lot of money, and the family lived in a small house. Samiya's father worked as a taxi driver and her mother was a teacher. In her childhood, Samiya was shy, but her parents knew she was very intelligent; she was really good at maths and computer games. When she was fifteen she went to university and studied information technology. In her fourth year at university she met her future husband, Obi, and after they finished university they got married. Samiya and Obi had some great ideas for apps and together they started a company. The company made apps for teaching children maths and English. Their apps made a lot of money and with the money, Samiya bought her parents a new house.

Lidia was born on the eighteenth of August 1993, in Poland, in a large town near Gdansk. She was tall for her age and very beautiful, but she was shy. She hated school, but she loved sport and played basketball every day after school with a group of boys. She wanted to be an international basketball star. When she was fifteen, her family moved to Italy. One day she went to a park in Rome to play basketball, and a man walked up to her and took pictures of her. Lidia thought 'This is it, it's my big moment!' It was her big moment, but she didn't become a basketball star; the man was a fashion photographer, and Lidia became a professional model. With the money from her first year's work, she bought her parents a new house.` },
                        {
                            id: 608, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec8.mp3", transcript: `finished
lived
started
wanted
worked
played` },
                        {
                            id: 609, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec9.mp3", transcript: `A = Ahmed	I = Isabel	J = Jane

1
A:	Hi, Isabel!
I:	Hi, Ahmed. How was your weekend?
A:	Good. And yours? What did you do?
I:	On Saturday I went for a walk. It was really good. Nice weather.
A:	Yes, it was lovely. Where did you go?
I:	Down by the sea. It was really beautiful.
A:	That sounds nice.
I:	And you? What did you do?
A:	Nothing much on Saturday but on Sunday we went running.
I:	Oh, who did you go with?
A:	Some old friends of mine from school. And then we saw a film in the evening.
I:	Oh, what was it?

2
A:	Oh look, there's Jane.
I:	Jane, hey, come and sit with us.
J:	Hi, guys.
A:	Did you have a good weekend?
J:	Weekend? Yes, it was OK.
I:	What did you do?
J:	I slept.
I:	You slept? You stayed in bed? All weekend?
J:	Yeah. Well, on Saturday. I was very tired. Oh, I saw some friends on Sunday afternoon, yesterday afternoon. We went into town and had a coffee.
I:	That sounds good.
J:	How about you? What did you do?
I:	Oh I went for a walk ...` },
                        {
                            id: 610, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec10.mp3", transcript: `Did you?

1
Did you have a good weekend?

2
What did you do?

3
Where did you go?

4
Who did you go with?` },
                        {
                            id: 611, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit6Rec11.mp3", transcript: `F = Fernanda	I = Interviewer

I:	Thank you for joining us today and welcome to the programme, Fernanda.
F:	Thank you.
I:	We are all very interested to know more about your work. but first of all, let's start from the beginning. Um, where were you born?
F:	I was born in San Pedro in Honduras in 1973.
I:	Can I ask you about your childhood?
F:	Yes, of course. I was the fourth child in a very big family - there were eleven of us. My father was a teacher and my mother cleaned houses for rich people.
I:	Did you go to school?
F:	Yes, I did. Education was very important to my parents.
I:	When did you decide to work with poor children?
F:	When I was in school, one of my friends lost his parents. He had no family, no living grandparents, so he moved to a house for orphans. I visited him and when I saw his life there, I decided to work with orphans - children with no parents or children who lost their parents.
I:	When did you open your orphanage?
F:	We opened it in 2006.
I:	We?
F:	Yes, my husband and I. We got married in 2000.
I:	And who's your hero?
F:	I'm glad you asked that - it's Mother Teresa. I often think about her words: 'I can do no great things, only small things with great love.'
I:	That's very true. So how many kids are there at the orphanage?
F:	At the moment we have about two hundred and fifty. We usually have between two and three hundred.
I:	You're very busy, then!
F:	Yes, I am.
I:	Do you ever have time to relax?
F:	Not much, but when I have time, I like to read.
I:	Ah, so what's your favourite book?
F:	Let me think about that. I like many books but Long Walk to Freedom is one of my favourites. It's the story of Nelson Mandela's life in his own words.
I:	That sounds interesting, thank you. OK, now, it's time to ask the audience for questions. Are there any questions for Fernanda? Yes, sir, you ...` },
                    ],
                },
                {
                    id: 7,
                    title: "Unit 7",
                    recordings: [
                        {
                            id: 701, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec1.mp3", transcript: `hot	cold
fast	slow
crowded	empty
expensive	cheap
comfortable	uncomfortable
interesting	boring
quiet	noisy` },
                        {
                            id: 702, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec2.mp3", transcript: `M = Man	W = Woman

M:	So, on holiday, how do you like travelling? By plane, train or car?
W:	Well, I don't like airports, so put 'train'. I hate travelling by car.
M:	Me too. I put 'plane' because, well, planes are faster than trains.
W:	Not always! OK, number two. It says, 'I like staying in a) a hotel, b) a self-catering apartment or c) a tent.'
M:	Forget the tent! Um, in an apartment. And you?
W:	In a hotel.
M:	Really? A hotel's more expensive than an apartment!
W:	Yeah, but it's more comfortable. Hmm ... next question. Do you prefer relaxing on a beach, doing something sporty or going sightseeing?
M:	What does it mean - something sporty?
W:	Erm, playing tennis or maybe golf.
M:	No, thank you! Not on holiday. But I hate staying on the beach all day. Boring!
W:	OK - there's one we answered the same. So we agree about that.
M:	Yeah, sightseeing's definitely more interesting than the beach!
W:	Right. When do you like going on holiday: in spring, summer or winter?
M:	In spring - I never go on holiday in winter, but I don't really like very hot weather. Tourist places are more crowded in summer.
W:	True. But the weather's better. Summer's hotter than spring. I love hot weather.
M:	Well, we don't agree there. Anyway, next question. What do you like eating: local dishes, the food you usually eat or fast food?
W:	Local dishes, I think. You?
M:	Definitely!
W:	Hmm, interesting. Next: in the evenings I like going for a walk, going to a restaurant or going to a nightclub.
M:	Erm, going to a restaurant.
W:	Oh, good. Me too. I don't like noisy places.
M:	Yes, I agree. Restaurants are quieter, more relaxing. But I like going for a walk, too, sometimes, so I'm not sure. OK, let's say 'going to a restaurant'.
W:	And the last question: how long is your perfect holiday?
M:	Three months.
W:	You can't have three months! The answer is: 'a weekend, a week or a month'.
M:	OK, a month then.
W:	Me too!
M:	Maybe we can travel together ...` },
                        {
                            id: 703, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec3.mp3", transcript: `1
Planes are faster than trains.

2
Summer's hotter than spring.

3
A hotel's more expensive than an apartment.` },
                        {
                            id: 704, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec4.mp3", transcript: `1
Is it the greatest journey in the world?

2
You see the most beautiful places in the world.

3
The best thing was the friendliness of the people.` },
                        {
                            id: 705, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec5.mp3", transcript: `I = Interviewer	J = Jeff

I:	So, Jeff, a few questions about the trip. What was the coldest place you visited?
J:	The coldest place was in the mountains in Kyrgyzstan. There was lots of snow, too.
I:	Really? And what was the hottest place?
J:	Well, it was Turpan, China. I think it was over fifty degrees centigrade.
I:	Ah, was it? And what was the friendliest place?
J:	That's an impossible question. I can't say. We met so many fantastic people. I think Iran - the people there were so kind. Perhaps that was my biggest surprise.
I:	OK. What was the longest you travelled in one day?
J:	One day we travelled about a hundred and fifty kilometres in Western China. That was a long day!
I:	Very! So what was the most beautiful building you saw?
J:	There were some great ones in all of the countries but my favourite building was the Bibi-Khanym Mosque in Uzbekistan. I think it's the most beautiful building in the world.
I:	Wow! So what was the most amazing experience of the journey?
J:	Arriving in Istanbul after twelve thousand kilometres. Amazing!` },
                        {
                            id: 706, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec6.mp3", transcript: `1
Turn right.

2
Turn left.

3
Go straight on.

4
Go past the cinema.

5
Stop at the traffic lights.

6
It's on the corner.

7
It's on the right.

8
It's on the left.` },
                        {
                            id: 707, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec7.mp3", transcript: `W = Woman	M = Man

1
W:	Excuse me.
M:	Yes?
W:	Can you tell me the way to the Beatles Story?
M:	Yeah. You go straight on here and can you see those traffic lights?
W:	Yes.
M:	Well, turn left at the traffic lights.
W:	Turn left?
M:	Yes. Then you go past some water - that's Salthouse Dock - and you come to some big red buildings - that's Albert Dock. You can't miss it.
W:	OK.
M:	There are always a lot of tour buses there. Go straight on for about a hundred metres and the Beatles Story is on your right.
W:	Thanks. So it's left at the traffic lights and then past some water and then it's on the right, at Alba ... ?
M:	Albert Dock.
W:	Albert Dock. Right, thanks.
M:	No problem.

2
W:	Excuse me, is there a cinema near here?
M:	Erm, let me think. Yes, there's a cinema in Liverpool One, the big shopping centre, but it's not very near.
W:	Can you tell me the way?
M:	I think the easiest way is, erm, OK, go straight on here and then turn right at the traffic lights. The name of the road is Liver Street.
W:	Liver Street.
M:	Yes, and keep walking. Go past the big car park on the left. There are traffic lights at Hanover Street. Go straight on at the traffic lights. There's a pedestrian street. I think it's called Paradise Street.
W:	Paradise Street. OK.
M:	Go straight on. The cinema is on the left. You can't miss it. It's really big.
W:	Can I just check the first part? So straight on here, then turn left at the traffic lights, ...
M:	No, turn right.
W:	Turn right and go straight on.
M:	Yes.
W:	Erm, can you repeat the last part?
M:	OK, at the traffic lights at Hanover Street, don't turn left or right, just go straight on.
W:	OK, and then the cinema's on the left.
M:	Yes.
W:	How far is it?
M:	Oh, about ten minutes from here.` },
                        {
                            id: 708, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec8.mp3", transcript: `W:	Excuse me.
M:	Yes.
W:	Can you tell me the way to the Beatles Story?
M:	Yeah. You go straight on here ...

W:	Excuse me. Is there a cinema near here?
M:	Erm. Let me think. Yes, there's a cinema in Liverpool One ...` },
                        {
                            id: 709, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec9.mp3", transcript: `W:	Excuse me, is there a cinema near here?
M:	Erm, let me think. Yes, there's a cinema in Liverpool One, the big shopping centre, but it's not very near.
W:	Can you tell me the way?
M:	I think the easiest way is, erm, OK, go straight on here and then turn right at the traffic lights. The name of the road is Liver Street.
W:	Liver Street.
M:	Yes, and keep walking. Go past the big car park on the left. There are traffic lights at Hanover Street. Go straight on at the traffic lights. There's a pedestrian street. I think it's called Paradise Street.
W:	Paradise Street. OK.
M:	Go straight on. The cinema is on the left. You can't miss it. It's really big.` },
                        {
                            id: 710, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec10.mp3", transcript: `1
A:	Turn left.
B:	No, turn right.

2
A:	So it's in Wood Road.
B:	No, it's in Wood Street.

3
A:	So it's in College Lane.
B:	No, it's in School Lane.

4
A:	So it's past the traffic lights.
B:	No, past the park.` },
                        { id: 711, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit7Rec11.mp3", transcript: `OK, so this place is in London. It's in the north of London and most tourists don't know about it. It's called Little Venice; Little Venice because it's next to the water - there's water everywhere. There are lots of boats, houseboats - people live in them. There are lots of good restaurants and cafés next to the water. I like it because I can sit there, have a coffee and watch people on the boats or by the water. Little Venice is a lovely place in the daytime or at night. And it's one of the best places to take photos. You can take a photo of the houseboats or the water or the people. Some of the people are very interesting. I think the best time to take a photo is in the early morning or in the early evening because it's really quiet and the light is beautiful.` },
                    ],
                },
                {
                    id: 8,
                    title: "Unit 8",
                    recordings: [
                        {
                            id: 801, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec1.mp3", transcript: `1
What are you thinking about?

2
What's he doing?` },
                        {
                            id: 802, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec2.mp3", transcript: `1
Think about a problem.

2
Listen to the radio.

3
Take a photo of a friend.

4
Wait for a train.

5
Read about a film star.

6
Chat with a friend.

7
Talk on the phone.

8
Ask about pronunciation.` },
                        {
                            id: 803, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec3.mp3", transcript: `A:	Amazing!
B:	What are you reading?
A:	Look at this.
B:	Who are they? Oh, that's Christian Bale, yeah?
A:	Yup, in one of the Batman films. And this?
B:	I don't know.
A:	It's the same actor. Christian Bale. All three of these.
B:	Wow, that is amazing! He's so ... different. He's a lot bigger here and he's got glasses.
A:	Yeah, and longer hair.
B:	Which film is that from?
A:	American Hustle.
B:	Oh yeah, I remember now. And this one?
A:	That's him, too, in The Machinist. He lost twenty-nine kilos for that film.
B:	Unbelievable! How did he do it?
A:	Erm, let me see. Erm, he just had one apple and a cup of coffee every day. And water. And he ran a lot.
B:	That's not very healthy.
A:	Then he put on fifty kilos for the next Batman film.
B:	Crazy!
A:	I think he's great, though. He always changes his appearance for each film.
B:	A lot of actors do that.
A:	Yeah, that's what this article is about. Look at these.
B:	That's, erm ... ah, don't tell me, don't tell me! Erm, I saw the film ... ah, Bridget Jones's Diary. I liked it. Oh what's her name?
A:	Renée Zellweger.
B:	Oh, that's right. That's an old film. And how old is she now?
A:	In her forties, I think. But she was in her early thirties when she was in Bridget Jones.
B:	I think she looks nice.
A:	Yeah, and look. This is her, too.
B:	Wow!
A:	This is her in Leatherheads. It came out in 2008.
B:	How did she do that?
A:	Erm, it says she put on ten kilos for Bridget Jones. Pizza, chocolate, doughnuts. And then she lost it. But she doesn't look so different.
B:	No, just thinner, really. And she's wearing black in this picture, so she looks thinner. Her face is the same. I actually think she looks better like this, in Bridget Jones.
A:	I know what you mean. Oh this is interesting.
B:	What?
A:	Zellweger ate doughnuts to put on weight. And what's the first thing Christian Bale ate when he wanted to put on weight?
B:	Doughnuts?
A:	Yup. Now I'm hungry!` },
                        {
                            id: 804, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec4.mp3", transcript: `1
A:	Is it a man or a woman?
B:	A woman.
A:	What does she look like?
B:	I think she's in her thirties. She's got straight blonde hair. She's a little overweight. She's reading something.
A:	Oh, it's Renée Zellweger in ...

2
A:	Is it a man or a woman?
B:	A man.
A:	What does he look like?
B:	He's got short brown hair. He's very thin.
A:	Oh, I know ... it's Christian Bale in ...` },
                        {
                            id: 805, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec5.mp3", transcript: `Is it a man or woman?
What does she look like?` },
                        {
                            id: 806, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec6.mp3", transcript: `DAH-di-di:
horror film, comedy, musical, action film, sci-fi film

DAH-di:
drama

di-DAH-di-di:
romantic film

DAH-di-di-di-di:
animated film` },
                        {
                            id: 807, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec7.mp3", transcript: `1
P = Phil	H = Harry

H:	... we went to a gig and we had a great time. Hey, Phil?
P:	Yeah?
H:	I've got a long train journey next week. I'm off to Edinburgh. Can you recommend a good film? For the journey?
P:	Erm ... let me think. What kind of films do you like?
H:	Well, action films and, er, dramas - that kind of thing.
P:	Erm, how about Gravity?
H:	Oh that film with, er, who's in it?
P:	Sandra Bullock and George Clooney. It's very good.
H:	Mmm ... I don't really like sci-fi films.
P:	I don't either but this one is good. It's got a lot of drama and the acting is great. Sandra Bullock is amazing!
H:	What's it about? It's two astronauts, yeah?
P:	Yes, it's about two astronauts and they have an accident in space and they try to get back home. That's all. But it's fantastic. The photography is great. I think you'd like it.
H:	OK. Sounds good. Thanks.
P:	No problem.

2
C = Clara	R = Rachel

R:	Hey, Clara. Can you recommend a good film?
C:	At home or at the cinema?
R:	At home.
C:	What kind of films do you like?
R:	Erm, different kinds, erm, comedies, dramas, romantic films ...
C:	Do you want a new film?
R:	No, it can be new or old.
C:	What about Let the Right One In? It's a kind of love story.
R:	Mmm ... I saw that on TV last year. It's more of a horror film. I don't really like horror films.
C:	Mmm ... let me think. Do you know Happy-Go-Lucky?
R:	No, I don't think so.
C:	Well, it's a comedy but also a drama. I really liked it. And I laughed a lot.
R:	What's it about?
C:	Erm, it's about a teacher in London. Her name's Poppy; she's really kind to everyone and she's always happy. It's about her life. Erm, she takes driving lessons and there are problems at her school and ... anyway, I think you'd like it.
R:	Sounds good. Who's in it?
C:	I don't know their names. But the actress playing Poppy is fantastic.
R:	OK. Thanks. I'll try it.` },
                        {
                            id: 808, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec8.mp3", transcript: `1
Can you recommend a good film?

2
What kind of films do you like?

3
How about Gravity?

4
I don't really like sci-fi films.

5
Do you know Happy-Go-Lucky?

6
What's it about?

7
Who's in it?

8
I think you'd like it.` },
                        {
                            id: 809, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec9.mp3", transcript: `A:	Can you recommend a good action film?
B:	Let me think. How about Unstoppable? Do you know it?
A:	No, I don't think so. What's it about?
B:	Well it's about two guys on a train. And the train is travelling fast into a city and it can't stop.
A:	Sounds good. Who's in it?
B:	Denzel Washington and Chris Pine.
A:	Oh, I like Denzel Washington.
B:	I enjoyed it a lot. I think you'd like it. It's very exciting.` },
                        {
                            id: 810, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec10.mp3", transcript: `1
Can you recommend a good action film?

2
How about Unstoppable?

3
Do you know it?

4
What's it about?

5
Who's in it?

6
I think you'd like it.` },
                        {
                            id: 811, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit8Rec11.mp3", transcript: `A:	Can I ask you a few questions?
B:	Sure.
A:	Do you often go to music festivals?
B:	Oh yes. I love festivals - not just music, but all types. I started going to music festivals when I was very young.
A:	Really? What kinds of festivals do you like?
B:	I like all kinds.
A:	For example?
B:	Rock festivals, folk festivals, theatre, literature ...
A:	Oh, so you really do like all kinds of festivals. Do you think festivals are very different now?
B:	Compared to years ago? Oh yes.
A:	How are they different?
B:	Well, lots of ways.
A:	OK, I'll say something about festivals, you tell me how it's different now.
B:	OK.
A:	Price?
B:	More expensive. Much more expensive.
A:	OK. What about, er, security?
B:	Well, security is much better now. Sometimes it's too good! They check your bag when you go in and it takes a long time.
A:	Mmm.
B:	And there are more security people around. But it feels safer at these big festivals now.
B:	That's interesting. Erm, how about what people wear? You know, fashion at festivals.
B:	Oh, I don't know. It depends on the festival.
A:	That's OK. One more thing: technology.
B:	Oh, that's a big change. Years ago you couldn't always get information on the internet. Or buy tickets.
A:	Wow! I can't imagine that!
M:	And a simple thing like mobile phones. Not everybody had one. So when you wanted to find your friend at a big festival, it was really difficult.
A:	That's really interesting. Thanks for your time.
B:	That's all right.` },
                    ],
                },
                {
                    id: 9,
                    title: "Unit 9",
                    recordings: [
                        {
                            id: 901, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec1.mp3", transcript: `fast	-	slow
safe	-	dangerous
healthy	-	unhealthy
easy	-	difficult
green	-	polluting
convenient	-	inconvenient
comfortable	-	uncomfortable` },
                        {
                            id: 902, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec2.mp3", transcript: `1
Adults can use the bikes.

2
Children can't use the bikes.

3
Users have to give their credit card details.

4
You don't have to pay for the first forty-five minutes.` },
                        {
                            id: 903, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec3.mp3", transcript: `A:	We never travel long distance. It's too expensive. And I hate travelling by plane.
B:	Really? What about trains or cars?
A:	Well, I like travelling by train and I love going by car because you can stop anywhere. But they're all too expensive now.
B:	Mmm, not really. You can travel for free.
A:	Sure, if you go by bike or on foot.
B:	No. Last year I was on holiday in the US and I drove across the country for free.
A:	How?
B:	I had a Driveaway car.
A:	A driveway?
B:	No, drive-A-way. Driveaway. It's a company.
A:	How does it work?
B:	Well, there was a family in New York, and they wanted to go to Los Angeles but they didn't want to drive there. It's almost five thousand kilometres. But they needed their car in Los Angeles. So they went by plane and I drove their car to Los Angeles, to their hotel in the city centre. I had a week to get there. I stopped in the Grand Canyon on the way. It was the best journey ever - I love driving and I love cars.
A:	That's amazing! And it's free?
B:	Yeah, I just paid for petrol.
A:	And did you have time to stop?
B:	I had a week, so I stopped in a few places. St Louis - I have friends there - the Grand Canyon.
A:	That sounds great.
B:	It was wonderful. Not good for everybody. You can't choose the date or the place you want to go. But good for me.
A:	Yes. And is that the longest journey? The longest you travelled for free?
B:	Erm, let me think. I once travelled about fourteen thousand kilometres for free, by ship. I was in Mombasa.
A:	Where's that?
B:	It's a city in Kenya.
A:	And?
B:	Well, it has a lot of big container ships. I found a ship that went to Indonesia.
A:	For free?
B:	Well, I worked on the ship.
A:	Oh, that sounds hard.
B:	Not really. Well, long days, yes. But I learnt a lot. And I loved the slow life. In the evenings I loved watching the sun go down.
A:	Was it difficult to find a ship?
B:	It wasn't easy. But if you have time, it's possible.
A:	That's the problem, isn't it? When I was younger, I had more time.
B:	Do you want to travel with me next summer?
A:	Where to?
B:	Around India.
A:	Mmm, maybe not.` },
                        {
                            id: 904, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec4.mp3", transcript: `But they needed their car in Los Angeles. So they went by plane, and I drove their car to Los Angeles, to their hotel in the city centre. I had a week to get there. I stopped in the Grand Canyon on the way. It was the best journey ever - I love driving and I love cars.`
                        },
                        {
                            id: 905, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec5.mp3", transcript: `1
I didn't have a car.

2
I learnt a lot.

3
It's the best way to travel.

4
On the way home.` },
                        {
                            id: 906, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec6.mp3", transcript: `1
I'm very sorry I'm late.

2
Sorry to be late.

3
I'm terribly sorry I'm late.

4
I'm really sorry I'm late.

5
I'm so sorry I missed the meeting. I feel awful about it.

6
I'm afraid I didn't hear my alarm clock.` },
                        {
                            id: 907, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec7.mp3", transcript: `K = Kamal	V = Val

K:	Hey, Val. Did you stay in bed too long this morning?
V:	Ha, ha! It's these trains - they're terrible!
K:	Why? What happened this time?
V:	Well, first of all, the train was late leaving the station, but only about a quarter of an hour or so. After that, it just went at walking speed - all the way to London. Really! There was a guy on a bicycle on the road next to us. I think he got to London before we did!
K:	Well, you're two hours late - and the boss wants to see you ...
K:	Hey, Val. The boss wants to see you. Whoa! What happened to you? You're all wet!
V:	Believe me, it's a long story. First of all, I got up late because I didn't hear my alarm, so I only woke up at 8.30. I ran to the train station - usually I walk - but I missed the train by two minutes! Then I waited for the next train, the nine-fifteen, and everything was fine until we just stopped - just stopped - in the middle of nowhere. The guard said that there was a signal problem. After that, the air-conditioning stopped working, so it was like an oven - at least a thousand degrees! Finally, after forty minutes, we started moving - very, very slowly. What could I do? Uh oh, there's the boss.
K:	Yeah. She's not happy. Two and a half hours late, Val. Good luck!` },
                        {
                            id: 908, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec8.mp3", transcript: `1
check in

2
go through security

3
go through passport control

4
wait in the departure lounge

5
do some tax-free shopping

6
go to the departure gate

7
get on the plane

8
the plane takes off` },
                        {
                            id: 909, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit9Rec9.mp3", transcript: `A = Attendant	P = Passenger

A:	Your meal, sir.
P:	Thank you. Um, excuse me.
A:	Yes, can I help you?
P:	Hope so! I'm sorry, but there's a small problem here. I ordered a vegetarian meal, but this is meat.
A:	Oh, just a moment. I checked and we don't have a record of your order.
P:	What?! But I always order vegetarian. I'm a frequent flyer.
A:	I understand, sir, but we don't have any more vegetarian meals.
P:	I don't believe it! You always have extra meals in business class.
A:	Yes, but this is economy class.
P:	You don't understand. Let me explain one more time. I don't eat meat. I ordered vegetarian. I can't fly to Tokyo without dinner. It's your job to bring me a meal. A business class vegetarian meal is fine.
A:	Just a moment. Here you are, sir. A vegetarian meal.
P:	Thank you - but this is already open. And it's cold! Can I speak to the person in charge, please?` },
                    ],
                },
                {
                    id: 10,
                    title: "Unit 10",
                    recordings: [
                        {
                            id: 1001, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec1.mp3", transcript: `I = Interviewer	J = Jean	M = Martin

I:	Jean and Martin, the luckiest couple in Australia today, welcome.
J&M:	Thank you.
I:	So Jean, when did you find out?
J:	Martin phoned me at work. I didn't believe him at first.
M:	She said, 'You're lying!' I said I didn't believe it myself.
J:	Yeah.
I:	And is it true that you're not going to stop working?
J:	That's right. We enjoy our jobs.
M:	Yes. People think gardening work is hard and boring, but it isn't. I work outdoors and I enjoy it. So yes, I'm going to stay in my job.
I:	So what are you going to do with the money?
M:	First thing, we plan to give some money to Jean's parents in England.
J:	They're retired and they need a little help.
I:	Oh, that's nice. And how about for yourselves? Any plans?
M:	Well, we got married last year but we didn't have a big party. So we're going to have a party and invite all our friends and family.
I:	Nice.
J:	And we'd like to move. At the moment we're living in a small apartment. So we're going to look for a house near the beach.
M:	Yes, maybe near the beach, or ...
I:	And are you going to take a break? Travel round the world?
J:	Not a big break, just a short holiday - to Thailand.
M:	I'm not sure about Thailand.
I:	Oh, what would you like to do, Martin?
M:	I'd like to go to Greece.
I:	Fabulous! And do you want to buy anything else? Maybe a new computer or ...
M:	Well, I want to buy a plane. Just a small one, a small plane.
I:	Oh. Do you fly?
M:	No, I ...
J:	He doesn't fly. The plane is a kind of dream.
M:	Well, I'd like to learn to fly.
I:	Sounds wonderful! Thanks very much for talking to us today. Oh, just one last question: you get the money tomorrow, yeah? What's the first thing you're going to do?
J:	He's going to buy a new car, of course! The old car didn't survive that tree.` },
                        {
                            id: 1002, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec2.mp3", transcript: `M = Martin	J = Jean

M:	I'm going to stay in my job.
J:	We're going to look for a house.
J:	He's going to buy a new car.
M:	I'd like to go to Greece.
J:	We'd like to move.
I:	What are you going to do?
I:	What would you like to do?` },
                        {
                            id: 1003, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec3.mp3", transcript: `1
You'll be safe inside a car.

2
A mobile often won't work because there's no signal.

3
A building might fall on you.` },
                        {
                            id: 1004, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec4.mp3", transcript: `1
You get too hot.	You'll get too hot.

2
We'll get cold.	We get cold.

3
They'll get tired.	They get tired.

4
I get hungry.	I'll get hungry.` },
                        {
                            id: 1005, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec5.mp3", transcript: `M = Man	W = Woman

W:	Hey, let's do something new this weekend.
M:	That's a good idea. Erm, what do you mean 'new'?
W:	I mean something we don't usually do. Something different. OK ... AlternativeCity. Hey, look at this.
W:	Silent disco? What's that? Dancing with no music?
M:	No, it's ... You get headphones, wireless headphones, and you can hear the music and you dance.
W:	I don't understand. Why?
M:	Well, there's different music and you can choose. So you dance to your favourite music, with headphones. Shall we try it?
W:	No. I don't feel like doing that. What's this one?
M:	Blind date cinema. That's ... Oh, we book a cinema ticket but they don't tell us the film.
W:	That doesn't sound very good. Fine if it's a good film, but if it's a bad film?
M:	No, it's OK. If we don't like the film, at the end they give us our money back.
W:	Mmm, no. It's not for me.
M:	OK, so how about going to the theatre?
W:	That's not new.
M:	No, playback theatre. It's a very small theatre. And people in the audience tell stories about their lives. The actors act out the stories.
W:	Oh. Do I have to tell a story?
M:	No, you can just watch. It says it can be very funny or more serious.
W:	OK. That sounds interesting.
M:	I'd like to go. Let's do that.
W:	Cool!
M:	OK, that's tomorrow evening at seven. And why don't we go to the museum in the afternoon?
W:	For ... museum meditation? What's that?
M:	Listen to this. You go with a small group into one of the rooms and meditate for an hour.
W:	Meditate? Do you look at the paintings or statues?
M:	Mmm, I don't know. Maybe you close your eyes.
W:	Oh, then you look at the paintings.
M:	Mmm, yes, and then talk about them.
W:	Brilliant! So shall we go to the theatre in the evening and the museum in the afternoon?
M:	Sounds great. And for dinner?
W:	Let me see. Oh, Dinner in the Dark?` },
                        {
                            id: 1006, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec6.mp3", transcript: `1
How about going to an exhibition?

2
Shall we go to a concert?

3
Why don't we go shopping?

4
Let's go to the park.` },
                        {
                            id: 1007, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec7.mp3", transcript: `1
W:	Hey, let's do something new this weekend.
M:	That's a good idea. Erm ... What do you mean ... new?
W:	I mean something we don't usually do. Something ... different.

2
M:	So you dance to your favourite music, with headphones. Shall we try it?
W:	No. I don't feel like doing that.

3
M:	Blind date cinema. That's ... Oh, we book a cinema ticket but ... they don't tell us the film.
W:	That doesn't sound very good. Fine if it's a good film, but if it's a bad film?
M:	No, it's OK. If we don't like the film, at the end they give us our money back.
W:	Mmm. No. It's not for me.

4
M:	No, playback theatre. It's a very small theatre. And people in the audience tell stories about their lives. The actors act out the stories.
W:	Oh. Do I have to tell a story?
M:	No, you can just watch. It says it can be very funny or more serious.
W:	OK. That sounds interesting.
M:	I'd like to go. Let's do that.
W:	Cool!

5
W:	Oh, THEN you look at the paintings.
M:	Mmmm yes, and then talk about them.
W:	Brilliant!` },
                        {
                            id: 1008, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec8.mp3", transcript: `In Dublin today, it'll be hot and sunny with temperatures up to twenty-five degrees Celsius. Tomorrow will be cloudy, but warm, with a high of twenty. Things will change on Friday night: it'll be a wet night with rain from midnight to early next morning. The temperature will fall to ten so it'll feel cool, but the rain will stop, so we'll have a dry day all Saturday. Sunday will be windy and cloudy ... and very cold, so make sure you wear your winter coat!`
                        },
                        {
                            id: 1009, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit10Rec9.mp3", transcript: `I can remember the sirocco very well. I was in Pisa, in Italy about five years ago. I worked there as a teacher for two years. I love hot, sunny weather and the summers were wonderful. I remember my first summer. It was very hot, but then one day the weather changed. It got hotter. I woke up one morning and everywhere was white; there was white sand over all the cars and the streets; and everything was dry - your eyes, your mouth, everything. The car was like an oven; the metal of the car door was really hot. It was difficult to breathe. People told me it was the sirocco. The sirocco is a strong wind from Africa, from the desert. At work everyone got very tired. Me too. I was glad when it was over.`
                        },
                    ],
                },
                {
                    id: 11,
                    title: "Unit 11",
                    recordings: [
                        {
                            id: 1101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec1.mp3", transcript: `1
I've got a headache.

2
I have stomach ache.

3
My leg hurts.

4
I've got a cold.

5
I have a temperature.

6
I've got a cough.

7
I have a sore throat.

8
I've got a runny nose.` },
                        {
                            id: 1102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec2.mp3", transcript: `P = Presenter	H = Dr Harper

P:	And this week in Health Matters, we're talking about colds and flu. What's the difference, and more importantly, what should you do when you have a cold or flu? With me in the studio is Dr Elizabeth Harper.
H:	Hello.
P:	Dr Harper, first, can you tell us, how is flu different from a cold?
H:	Well, one big difference is how they start. Flu starts very suddenly. One minute you're fine, you're OK, the next minute you feel terrible. You've got a headache - often a very bad headache - and sometimes a cough. You have a sore throat and your arms and legs hurt. You feel awful.
P:	OK. And do you usually have a temperature?
H:	Yes, you get very hot. Usually you have a temperature of over thirty-eight degrees centigrade and you're too ill to do anything. You can't work. You just want to go home and go to bed.
P:	So it's serious.
H:	Yes. Don't try to work. You should go to bed. Get lots of sleep. Sometimes you have to stay in bed for a week or more. You shouldn't go back to work too soon.
P:	Anything else?
H:	Yes, you should drink lots of water.
P:	Right. And what about a cold? How is a cold different from flu?
H:	Well, a cold starts slowly. Maybe it takes two or three days to start. It's a cold when you've got a bad throat or a cough and a runny nose and you don't feel very well. But - and here's the big difference - if you can get up and go to work, then you've probably got a cold, not flu.
P:	So should you go to work with a cold?
H:	Ah, it depends. You don't want to give your cold to other people at work, so some people take two or three days off work or work from home. But yes, you can usually work and after a week you usually feel better.
P:	And after flu?
H:	After flu you often feel very tired for a very long time - maybe three or four weeks.
P:	Should you rest a lot?
H:	Well, it depends, but be careful. For example, don't do too much sport or hard exercise until you feel better.
P:	Another question about colds and flu: what do you think about antibiotics?
H:	Well, you shouldn't take antibiotics with a cold ...` },
                        {
                            id: 1103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec3.mp3", transcript: `You should go to bed.
You shouldn't go back to work too soon.` },
                        {
                            id: 1104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec4.mp3", transcript: `You think you work quickly, but in fact you work slowly.`
                        },
                        {
                            id: 1105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec5.mp3", transcript: `1
A:	Oh, no.
B:	Here, let me help. What a mess!
A:	Thank you very much. It's my leg. It's difficult ...
B:	Oh, don't move. I'll do it.
A:	Thanks a lot.
B:	No problem.

2
A:	Er, excuse me?
B:	Yeah.
A:	You dropped this.
B:	Oh. Thanks so much.
A:	That's OK.

3
A:	Can I help you?
B:	Oh, thanks.
A:	The traffic's really bad here.
B:	Yes.
A:	Shall I carry your bag?
B:	No, no, it's fine, thanks.
A:	Here you are.
B:	Thanks very much. That's kind of you.
A:	You're welcome.` },
                        {
                            id: 1106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec6.mp3", transcript: `1
A
Let me help.

B
Let me help.

2
A
I'll do it.

B
I'll do it.

3
A
Can I help you?

B
Can I help you?

4
A
Shall I carry your bag?

B
Shall I carry your bag?` },
                        {
                            id: 1107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec7.mp3", transcript: `1
Let me help.

2
I'll do it.

3
Can I help you?

4
Shall I carry your bag?` },
                        {
                            id: 1108, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec8.mp3", transcript: `S1 = 1st Student	S2 = 2nd Student	S3 = 3rd Student	D = Doctor	H = Hilary

S1:	I've got a question for the doctor.
D:	Yes? What's your question?
S1:	Do you think these diets are dangerous?
D:	What do you mean?
S1:	Well, is it dangerous to eat only sugar or only fat?
D:	Yes, well, this was an experiment. You shouldn't go on a sugar or fat diet for a long time.
S2:	Hilary, do you agree with him?
H:	Yes, of course. These are not healthy diets.
S2:	So what do you recommend for people to eat and not eat?
H:	That's a very good question. The answer is complicated.
S2:	Well, should we stop eating anything?
H:	Well, some foods are bad for you.
S2:	Could you give an example?
H:	Well, we know that processed foods are bad for you. So try to eat less processed food.
S3:	How do we know what's processed?
H:	In the supermarket, look at the label. And of course, we should eat lots of fresh food, fruit and vegetables.
S3:	I see. Erm, I've got a question for Chris. Can I ask you about your diet? What was the worst thing about it?` },
                        {
                            id: 1109, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit11Rec9.mp3", transcript: `I think eating out is one of life's great pleasures. I love trying new restaurants and new types of food. I especially like going to restaurants with friends. We usually go out for dinner at the weekend, maybe once or twice a month. We like trying different types of cuisine - Italian, Chinese, Indian, Thai. There are so many good restaurants in the city where I live.

When I go to a restaurant, I like to try something new. I don't usually order the same thing twice. I like to be adventurous and try dishes I've never had before. Sometimes I ask the waiter for recommendations. They usually know what's good.

I think it's important to enjoy your food and to take your time. I don't like fast food restaurants where you have to eat quickly. I prefer restaurants where you can relax and enjoy your meal. And I think it's nice to have good conversation while you're eating. That's why I like going out with friends.` },
                    ],
                },
                {
                    id: 12,
                    title: "Unit 12",
                    recordings: [
                        {
                            id: 1201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec1.mp3", transcript: `I = Interviewer	S1 = 1st Student	S2 = 2nd Student	S3 = 3rd Student

1
I:	Excuse me, do you have a second? We're asking people about great experiences, unforgettable experiences.
S1:	Oh. Er, yes, if it's quick.
I:	Great! Could you look at this list? Have you done any of these things?
S1:	Hmm ... Yes, yes, I have. I've been to a karaoke bar, in Japan. I sometimes go to Tokyo on business.
I:	How was it?
S1:	Scary! I like singing, but I'm not a very good singer. Or my wife tells me I'm not a good singer. But at a karaoke bar in Japan, you have to get up and sing. Everyone does.
I:	And you did, too.
S1:	Yes. And it was amazing! Unforgettable! My Way - it's my favourite song, you know. Do you want me to sing it?
I:	Er, no, no. That's fine. Have you done anything else on the list?
S1:	No, no, I don't think so. Sorry, I have to run.

2
I:	Excuse me?
S2:	What?
I:	Have you ever ridden an elephant?
S2:	What? Why? Uh, no. No, I haven't
I:	We're doing a survey on unforgettable experiences. Can I show you this list? Have you done any of these activities?
S2:	Oh, OK. OK, let's see. Er, no, no, no, no. Oh, I've watched the sun rise - over Istanbul. So that's one thing. I never get up early, but I was with my husband on vacation and he was ill, so we were awake all night. So we saw the sun rise.
I:	Sounds great!
S2:	Well, I enjoyed it more than my husband did. It was amazing, really. Unforgettable.
I:	And anything else on the list?
S2:	Well, I've seen a volcano in Indonesia. And yes, I've climbed a volcano. In Italy, on vacation. I got very tired, but it was awesome!
I:	Really? Where was that?
S2:	Well, it was ...

3
I:	Excuse me. We're doing a survey about unforgettable experiences.
S3:	Right.
I:	Two minutes. Could you just look at this list? Have you done any of these things?
S3:	OK. Well, I'm not really an outdoor person, so I haven't slept outside or climbed a volcano. And I've never watched the sun rise. Mmm ... I've never done a bungee jump. I'd like to try it. It looks fun but scary! But I've never done that.
I:	And the other things?
S3:	Hmm ... oh yes, I've been in a film. I'm not a very good actor. In fact, I'm a terrible actor.
I:	Is it a famous film?
S3:	Well, no, it was a short video, a little drama. My friend makes short videos and once she asked me to act in one. It's on YouTube. It got over ten thousand hits. That was amazing!
I:	Wow! That's interesting. What was it about?
S3:	Well, I played this woman and she was ...` },
                        {
                            id: 1202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec2.mp3", transcript: `I've climbed a volcano.
I've never watched the sun rise.
I haven't slept outside.
Have you ever ridden an elephant?
No, I haven't.` },
                        {
                            id: 1203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec3.mp3", transcript: `/e/
slept, read, met

/u/
sung, won, done

/o/
spoken, flown, chosen

/i/
driven, written, given

/ou/
bought, thought, brought` },
                        {
                            id: 1204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec4.mp3", transcript: `1
A:	Hello.
B:	Hi, Sean. It's Debbie.
A:	Hi, Debbie. What's up?
B:	Is Kevin there?
A:	No, he's not. He went out about ten minutes ago.
B:	Oh.
A:	What's up?
B:	Well, I locked the keys in the car. Kevin has the spare key.
A:	Oh, what a drag!
B:	Could I leave a message for him?
A:	Of course.
B:	Just ask him to call me.
A:	On your mobile?
B:	No, that's in the car. I'll give you a number.
A:	Hold on ... OK, go ahead.
B:	OK, let's see. It's 3, double 2, 63 28.
A:	Got it. I'll tell him.
B:	Thanks, bye.
A:	Bye.

2
A:	Berkley Bank.
B:	Hello, could I speak to customer services, please?
A:	Just a moment.
C:	Customer services.
B:	Hello, this is Alan Simpson. I've got a problem. I think I've lost my credit card.
C:	I see. I'm sorry, this line is very bad. Where are you calling from?
B:	I'm in Madrid, actually. In fact, I'm calling from a public phone and I've only got one minute on this card. Could you ring me back?
C:	Of course. Could you give me the number there?
B:	Just a moment ... It's 34 for Spain, 91 for Madrid, then 308 5238.
C:	Let me check that. 34 91 308 5238.
B:	That's right.
C:	Fine. Now, hang up - I'll call you back straight away.
B:	Thank you.

3
A:	Hello.
B:	Oh, thank goodness! Hello, uh, who's this?
A:	My name's Marianne.
B:	Thanks for picking up.
A:	Well, the phone rang, so I picked it up.
B:	Yes, well, that's my cell phone. And you found it.
A:	Oh, OK. It's yours. Do you want to get it back?
B:	Yes, thanks. Where are you?
A:	Central Park, by the fountain. It was here in the grass.
B:	Ah, yes - I thought it might be.
A:	So where are you?
B:	Not far away. I can be there in ten minutes.
A:	OK, I'll wait here.
B:	Great. Thanks a lot!` },
                        {
                            id: 1205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec5.mp3", transcript: `1
B:	Hi, Sean. It's Debbie.
A:	Hi, Debbie. What's up?
B:	Is Kevin there?
A:	No, he's not. He went out about ten minutes ago.

2
B:	Could I leave a message for him?
A:	Of course.
B:	Just ask him to call me.

3
A:	Berkley Bank.
B:	Hello, could I speak to customer services, please?
A:	Just a moment.
C:	Customer services.
B:	Hello, this is Alan Simpson. I've got a problem.

4
B:	Could you ring me back?
C:	Of course. Could you give me the number there?
B:	Just a moment ... It's 34 for Spain, 91 for Madrid, then 308 5238.
C:	Let me check that. 34 91 308 5238.
B:	That's right.
C:	Fine. Now, hang up - I'll call you back straight away.` },
                        {
                            id: 1206, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec6.mp3", transcript: `1
It's Debbie.

2
Is Kevin there?

3
Could I leave a message for him?

4
Just ask him to call me.

5
Could I speak to customer services, please?

6
Just a moment.

7
Could you ring me back?

8
Could you give me the number there?

9
Let me check that.

10
I'll call you back straight away.` },
                        {
                            id: 1207, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec7.mp3", transcript: `Oh seven double six three double one four oh two oh`
                        },
                        {
                            id: 1208, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/st/Unit12Rec8.mp3", transcript: `This happened in Australia, when I was about twenty-five. I spent a few days at a hotel in Alice Springs and went to Ayers Rock and, well, anyway, one day, I went out for a walk, in the outback. It was a lovely day so I walked and walked, and then I realised I didn't really know where I was. I was a bit stupid, really, because I decided to go further. I guess I thought I'd find the way back. Um, anyway, after that I heard some dogs. First I heard them barking, and then I saw them - there was a group - maybe five or six dogs, wild dogs, coming towards me. I felt really frightened, but I remembered some advice I, I read in my guide book: don't move, and don't look at the dogs. So I froze, like a statue - I didn't move and I looked at a tree, not at the dogs, and didn't move my eyes. The dogs were all around me, jumping and barking. I thought they were going to bite me. Then one dog did bite my arm, just a little, but still, I didn't move. In the end, after about twenty minutes, the dogs went away. I stayed there for a few more minutes and then luckily, found my way back to the hotel. It was the most frightening experience I've ever had!`
                        },
                    ],
                },
            ],
        },
        {
            id: "workbook",
            name: "Workbook",
            type: "recordings",
            icon: "🎧",
            units: [
                {
                    id: 1,
                    title: "Unit 1",
                    recordings: [
                        { id: 101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec01.mp3", transcript: `Workbook Unit 1 Recording 1` },
                        { id: 102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec02.mp3", transcript: `Workbook Unit 1 Recording 2` },
                        { id: 103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec03.mp3", transcript: `Workbook Unit 1 Recording 3` },
                        { id: 104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec04.mp3", transcript: `Workbook Unit 1 Recording 4` },
                        { id: 105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec05.mp3", transcript: `Workbook Unit 1 Recording 5` },
                        { id: 106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec06.mp3", transcript: `Workbook Unit 1 Recording 6` },
                        { id: 107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit01Rec07.mp3", transcript: `Workbook Unit 1 Recording 7` },
                    ],
                },
                {
                    id: 2,
                    title: "Unit 2",
                    recordings: [
                        { id: 201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit02Rec01.mp3", transcript: `Workbook Unit 2 Recording 1` },
                        { id: 202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit02Rec02.mp3", transcript: `Workbook Unit 2 Recording 2` },
                        { id: 203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit02Rec03.mp3", transcript: `Workbook Unit 2 Recording 3` },
                        { id: 204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit02Rec04.mp3", transcript: `Workbook Unit 2 Recording 4` },
                        { id: 205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit02Rec05.mp3", transcript: `Workbook Unit 2 Recording 5` },
                    ],
                },
                {
                    id: 3,
                    title: "Unit 3",
                    recordings: [
                        { id: 301, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit03Rec01.mp3", transcript: `Workbook Unit 3 Recording 1` },
                        { id: 302, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit03Rec02.mp3", transcript: `Workbook Unit 3 Recording 2` },
                        { id: 303, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit03Rec03.mp3", transcript: `Workbook Unit 3 Recording 3` },
                    ],
                },
                {
                    id: 4,
                    title: "Unit 4",
                    recordings: [
                        { id: 401, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit04Rec01.mp3", transcript: `Workbook Unit 4 Recording 1` },
                        { id: 402, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit04Rec02.mp3", transcript: `Workbook Unit 4 Recording 2` },
                    ],
                },
                {
                    id: 5,
                    title: "Unit 5",
                    recordings: [
                        { id: 501, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit05Rec01.mp3", transcript: `Workbook Unit 5 Recording 1` },
                        { id: 502, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit05Rec02.mp3", transcript: `Workbook Unit 5 Recording 2` },
                        { id: 503, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit05Rec03.mp3", transcript: `Workbook Unit 5 Recording 3` },
                        { id: 504, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit05Rec04.mp3", transcript: `Workbook Unit 5 Recording 4` },
                    ],
                },
                {
                    id: 6,
                    title: "Unit 6",
                    recordings: [
                        { id: 601, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit06Rec01.mp3", transcript: `Workbook Unit 6 Recording 1` },
                        { id: 602, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit06Rec02.mp3", transcript: `Workbook Unit 6 Recording 2` },
                        { id: 603, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit06Rec03.mp3", transcript: `Workbook Unit 6 Recording 3` },
                        { id: 604, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit06Rec04.mp3", transcript: `Workbook Unit 6 Recording 4` },
                        { id: 605, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit06Rec05.mp3", transcript: `Workbook Unit 6 Recording 5` },
                    ],
                },
                {
                    id: 7,
                    title: "Unit 7",
                    recordings: [
                        { id: 701, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit07Rec01.mp3", transcript: `Workbook Unit 7 Recording 1` },
                        { id: 702, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit07Rec02.mp3", transcript: `Workbook Unit 7 Recording 2` },
                        { id: 703, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit07Rec03.mp3", transcript: `Workbook Unit 7 Recording 3` },
                    ],
                },
                {
                    id: 8,
                    title: "Unit 8",
                    recordings: [
                        { id: 801, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit08Rec01.mp3", transcript: `Workbook Unit 8 Recording 1` },
                        { id: 802, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit08Rec02.mp3", transcript: `Workbook Unit 8 Recording 2` },
                        { id: 803, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit08Rec03.mp3", transcript: `Workbook Unit 8 Recording 3` },
                    ],
                },
                {
                    id: 9,
                    title: "Unit 9",
                    recordings: [
                        { id: 901, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit09Rec01.mp3", transcript: `Workbook Unit 9 Recording 1` },
                        { id: 902, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit09Rec02.mp3", transcript: `Workbook Unit 9 Recording 2` },
                        { id: 903, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit09Rec03.mp3", transcript: `Workbook Unit 9 Recording 3` },
                    ],
                },
                {
                    id: 10,
                    title: "Unit 10",
                    recordings: [
                        { id: 1001, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit10Rec01.mp3", transcript: `Workbook Unit 10 Recording 1` },
                        { id: 1002, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit10Rec02.mp3", transcript: `Workbook Unit 10 Recording 2` },
                        { id: 1003, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit10Rec03.mp3", transcript: `Workbook Unit 10 Recording 3` },
                    ],
                },
                {
                    id: 11,
                    title: "Unit 11",
                    recordings: [
                        { id: 1101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit11Rec01.mp3", transcript: `Workbook Unit 11 Recording 1` },
                        { id: 1102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit11Rec02.mp3", transcript: `Workbook Unit 11 Recording 2` },
                        { id: 1103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit11Rec03.mp3", transcript: `Workbook Unit 11 Recording 3` },
                    ],
                },
                {
                    id: 12,
                    title: "Unit 12",
                    recordings: [
                        { id: 1201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit12Rec01.mp3", transcript: `Workbook Unit 12 Recording 1` },
                        { id: 1202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit12Rec02.mp3", transcript: `Workbook Unit 12 Recording 2` },
                        { id: 1203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/Unit12Rec03.mp3", transcript: `Workbook Unit 12 Recording 3` },
                    ],
                },
                {
                    id: 13,
                    title: "Revision",
                    recordings: [
                        { id: 1301, title: "Revision 1 - Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev1rec1.mp3", transcript: `Revision 1 Recording 1` },
                        { id: 1302, title: "Revision 1 - Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev1rec2.mp3", transcript: `Revision 1 Recording 2` },
                        { id: 1303, title: "Revision 1 - Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev1rec3.mp3", transcript: `Revision 1 Recording 3` },
                        { id: 1304, title: "Revision 2 - Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev2rec1.mp3", transcript: `Revision 2 Recording 1` },
                        { id: 1305, title: "Revision 3 - Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev3rec1.mp3", transcript: `Revision 3 Recording 1` },
                        { id: 1306, title: "Revision 4 - Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/ele/wk/rev4rec1.mp3", transcript: `Revision 4 Recording 1` },
                    ],
                },
            ],
        },
        {
            id: "video",
            name: "Video",
            type: "video",
            icon: "🎬",
            videos: [
                {
                    id: 1, title: "Unit 1", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit1.mp4", downloadUrl: "#", size: "Unknown", transcript: `Mn = Manuel	M = Major	BF = Basil Fawlty
Mn:	How are you, sir? You see, I speak English well. I learn it from a book. Hello, I am English. Hello. How are you, sir? I can speak English. Ah, hello, Major. How are you today?

M:	Oh ... I'm fine, thank you.

Mn:	It's a beautiful day, today.

M:	Is it? Oh ... Yes, yes. I suppose it is.

Mn:	Yes, I can speak English. I learn it from a book.

M:	Did you, did you really? ... Oh, there you are, Fawlty.

BF:	Yes. I'm just going to open up, Major.

M:	Oh, fine. I say, that's, that's a remarkable animal you have there, Fawlty. Er ... Where did you get it?

BF:	Er ... Samson's. In the town.

M:	Really? Well, was, was it expensive?

BF:	Er ... 12 pounds, I think.

M:	Good Lord! Japanese, was it?

BF:	Canadian, I think, Major.` },
                {
                    id: 2, title: "Unit 2", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit2.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator		S = Sass Willis	AL = Ana Lida	AN = Ana Lina	W1 = 1st Woman	W2 = 2nd Woman
N:	Sass Willis is a thirty-four-year-old woman from Oxford. She travels over 5,000 miles to the eastern coast of Panama to live with the Kuna Indians on the island of Niadup. On the island, Sass stays with fifty- five-year-old Ana Lida and her husband Diego.

S:	And who lives in this house?

AL:	[subtitle] I live here with my husband.

S:	Is that, erm, the bed?

AL:	[subtitle] I sleep in the hammock and my husband sleeps in the bed.

S:	Hi, my name is Sass. And your name is ... ?

AN:	[subtitle] Ana Lina.

S:	Ana Lina. Ahh ... And do you live, do you live here, or do you live nearby?

AN:	[subtitle] Yes, I live in the hut opposite, the door is open.

N:	Ana Lina wants to paint Sass's nose.

AN:	[subtitle] I'm very nervous. I like her laugh. It's finished.

S:	OK? Oh perfect.

N:	It's 5a.m. Ana Lida wakes Sass up. Her first job is to make the coffee.

S:	And is this coffee for breakfast for everybody?

AL:	[subtitle] Yes, the whole family is going to drink this coffee.

N:	Sass takes coffee to some men.

S:	We need one more.

N:	And then she starts learning her daily jobs.
S:	OK. And how often do you do this?
W1:	[subtitle] Every day, morning and evening.


AL:	[subtitle] Hold it like this. Yes, like that. Good, that's right.
S:	Oh no!
W2: [subtitle] She's sewn it onto her trousers. AL: [subtitle] Are you happy? Are you happy? S:  Yeah, embarrassed.
N:	It's time for Sass to put on Kuna clothes.

AL:	[subtitle] Take your shirt off.

S:	Beautiful. Beautiful.

AL:	[subtitle] You look so beautiful.

S:	I'm beautiful? Ooh.

AL:	[subtitle] You are such a beautiful woman and such a good woman. Oh my love.

S:	I feel so thankful that you can let me be here and be part of your family.

AL:	[subtitle] Thank you.

S:	Do you want a hand with the water?` },
                {
                    id: 3, title: "Unit 3", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit3.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator
N:	For more than a billion Hindus in India and all around the world, Diwali is the most important festival of the year. Diwali is full of light and colour, and that is why it is called the Festival of Light. Diwali comes every year in October or November, and people start to prepare many weeks before the festival begins.
First, people decorate their homes, and clean every part of every room. The Diwali festival is five days long, and every day has different customs.
On the first day of Diwali, people wash money, first in milk and then in water. This day is also an important day to buy gold and silver. Men usually buy jewellery for their wives.
It's the second day of Diwali. These women get up early in the morning to cook pakoras. But the pakoras are not for breakfast, they're for a special custom. The woman walks out into the road and throws a pakora in four directions. Then she pours water on the ground. She walks forward, and she doesn't look back. Diwali is about new beginnings, and this custom helps people forget the bad things in the past and go forward in their lives.
It's the third day of Diwali. People use bright colours to make a picture. This one is a picture of a lamp, an important idea in Diwali.
For many Hindus, this day is their New Year's Day. They buy and wear new clothes. It's a very busy time for clothes shops.
The third day is the actual Diwali day, the Hindu New Year's Day. On the third day people visit their parents and grandparents, and bow to show respect.
In families, people give presents to each other. People also send each other Diwali cards.
Diwali is also a time for the family to have a special meal together. Food is very important in Diwali. People buy sweets or sometimes make them at home. This is one part of Diwali that children particularly like.
And finally, this day ends with a big bang - with fireworks. All the family enjoy this colourful show of light and colour.
For the five days of Diwali light is everywhere, in the candles and lamps in the home, and in the fireworks in the sky. It's a new beginning for everyone in this festival of light.` },
                {
                    id: 4, title: "Unit 4", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit4.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	M1 = 1st Man	W1 = 1st Woman	M2 = 2nd Man
W2 = 2nd Woman	M3 = 3rd Man	W3 = 3rd Woman	M4 = 4th Man M5 = 5th Man	V = Voices of different speakers
N:	There are so many amazing places to see around the world. What are your top fifty? We asked our viewers, and here are some of their favourites.
Welcome to Bangkok! With over six million people, it's big, it's busy, and our viewers love it. It's great for shopping and the nightlife is great too.

M1:	It's got lots of clubs, bars, shops, food... Everything you need, really.

N:	Thailand is an important place for Buddhists around the world, and there are 400 temples in Bangkok alone. Tourists love to visit the temples too.
Another favourite is the Masai Mara in Kenya. It's a fantastic place to watch animals. Zebras, elephants, antelope, hippos, and lions. You can see them all. So, why is it so special?

W1:	I just love the wide, open spaces. The animals are amazing, and the people are so warm and friendly.

N:	And now from Africa to South America, it's the Iguacu Falls on the border of Argentina and Brazil. The name Iguacu means 'big water', and the falls certainly are big.
M2:	The falls are so big, so huge. You stand next to them and feel very, very small. It's the natural world at its best.

N:	Now a popular, romantic city... the city of lights, Paris.

W2:	To me Paris is elegant, romantic, and expensive.

N:	But beautiful. Enjoy the views of the city from the top of the Eiffel Tower.

N:	Back to Africa now, South Africa. Yes, it's Cape Town. And behind Cape Town is the 1,000 metre high Table Mountain, with its wonderful views.

M3:	We went there over New Year... Lovely, just a lovely lovely place.
N:	Everyone loves the mountains and beaches that make Cape Town so special. And these little guys-the penguins.
This is the big moment: the number one place to see before you die. The big favourite is... the Grand Canyon! The Grand Canyon is an

amazing place. You can read about the Grand Canyon and you can look at photographs and videos, but nothing can prepare you for the real thing.
M4:	There's so much to see that you never stop seeing something new.

M5:	The colours are just so... amazing.

W3:	With every changing inch of the sunset, the colours in the canyon change.
.
N:	But there's only one word that everyone says when they talk about the Grand Canyon.

V:	It really is awesome...
Just completely awesome... Awesome...
Awesome is the word... It was awesome... Awesome... Awesome...
Awesome's the only word...` },
                {
                    id: 5, title: "Unit 5", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit5.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	A = Ainsley Harriott
N:	Ainsley Harriott, the famous British chef travels all over the world to find new dishes and to cook them outside, on a barbecue. This week he travels to the beautiful Greek island of Alonissos to find out about the local cuisine. Ainsley meets people from across the island who show him how to cook some traditional seafood on a barbecue.
Today Ainsley's cooking barbecued squid stuffed with rice and spinach.

A:	These waters really are full of beautiful seafood, just like this squid.
Now, I'm going to do you a beautiful chargrilled squid stuffed with rice, mint and spinach.
Drizzle some oil inside. That's it. Chopped onion. Sprinkle that in. And of course one clove of garlic. That's perfect. I've got about three ounces of cooked rice. OK. A bit of lemon juice. Lovely. I've also got here some nice fresh mint. Sprinkle that in. Some pepper. Then we stuff our squid. That's lovely. That's beautiful. Once again, a touch of pepper. And a bit more salt. And a little bit more oil. Onto the barbie. Perfect. And remember, you don't need to cook this too long, five or six minutes. Doesn't that look beautiful? And it tastes good too.
.` },
                {
                    id: 6, title: "Unit 6", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit6.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	D = de Klerk	NC = Newscaster	M = Mandela DT = Desmond Tutu
N:	Nelson Mandela was born in 1918 in Qunu, a small village in South Africa.
When Mandela was nine years old, his father died. Mandela went to school and then in 1937 went to university, and after university, he went to Johannesburg. In Johannesburg he saw apartheid, the segregation of blacks and whites. He lived in a poor black township and saw the terrible life of black people in the city. This experience changed his life. In 1944, Mandela joined the ANC, the African National Congress. This was the start of the road to becoming a leader in the fight against apartheid.
He finished his studies and became a lawyer in 1952. He was more and more active in the fight against apartheid, and in 1962 the government put Mandela in prison. He spent twenty-seven years in prison. While Mandela was in prison, the fight against apartheid continued and people around the world called for Mandela's release. Finally, the President of South Africa, F.W. de Klerk decided to release Mandela.

D:	I wish to put it plainly, that the government has taken a firm decision to release Mr. Mandela unconditionally.

N:	Mandela finally left prison in February 1990.

NC:	There's Mr. Mandela, Mr. Nelson Mandela, a free man, taking his first steps into a new South Africa.

N:	But peace didn't come easily. It was a dangerous time, Mandela called for peace, but not everybody wanted peace.

M:	Take your guns, your knives and your pangas and throw them into the sea.
I said, 'If I am your leader, you have to listen to me. And if you don't want to listen to me, then drop me as a leader.'

N:	Four years after Mandela left prison, there were elections for president.
For the first time, blacks voted in a free election.

DT:	People can't believe it when you say, 'Hey, I'm free! I'm free!' and you're walking tall.
N:	And on May the 10th, 1994, Nelson Mandela became president of South Africa.

M:	I, Nelson Rolihlahla Mandela, do hereby swear to be faithful to the Republic of South Africa.
N:  In his five years as president, Mandela worked to bring peace between blacks and whites. Then, in 1999, he retired, but he didn't stop working. For the next five years, he travelled around the world and raised money for children, education and medical research.
Not long before his death, he visited the family grave. He said that when he died, he wanted to be buried in Qunu, his childhood home. Nelson Mandela died on December the 5th, 2013, at the age of ninety-five.` },
                {
                    id: 7, title: "Unit 7", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit7.mp4", downloadUrl: "#", size: "Unknown", transcript: `C = Carmen Roberts	M1 = 1st Man	W1 = 1st Woman	M2 = 2nd Man	W2 = 2nd Woman	M3 = 3rd Man	W3 = 3rd Woman	M4 = 4th Man		W4 = 4th Woman		M5 = 5th Man		M6 = 6th Man
C:	It's a city of seven million people in just over eleven hundred square kilometres. This is one of the most densely populated areas in the entire world. We're in Hong Kong. I'm Carmen Roberts and my job as a travel journalist is to ditch the skyscrapers and the shopping centres and get to the heart of Hong Kong and find out what makes this city tick. So my editor will text me a series of challenges. The only rules: no tourists and no guide books. We are going local.
First challenge: Where to find the best milk tea in Hong Kong? Gong yingman? Gong yingman?

M1:	What?

CR:	Do you speak English?

M1:	A little bit.

CR:	I'm looking for the best milk tea place in Hong Kong.

M1:	What?

W1:	Do you know the Lan Fong Yuen in Gage street? The milk flavour is so elegant and so smooth.

M2:	It's milk tea, the best.

C:	Okay. Milk tea. Ah, Lan Fong Yuen. Gong Laai cha. The tea is really really strong but it's also very sweet. It's quite refreshing actually when it's a hot day here in Hong Kong. Mmm.
Okay. Next challenge: find a shop where I can buy locally made goods. Hello, hello, hi there. Come on. I need some help. Just really quickly, really quickly. Surely this girl's local.
Where can I find a shop that sells locally made goods? Made in Hong Kong?

W2:	The steaming dim sum.

M3:	The steamer. You can buy in Sai Ying Pun area. You can take the tram.
C:	Thank you. This is a bit harder than I thought it would be. I found a place to go but how do I get there? There's some mini-buses,
mini-buses, taxis... Hugo, where's the tram? Oh.

Jackpot! Yes! Hello. It looks quite authentic. There's a man making bamboo baskets. It's amazing. Look at the rows and row and rows of bamboo baskets as far as the eye can see.
How long does is take you to make one?
M4:  About half hour.

C:	Half hour, that's all. Wow! You're fast. I've always wanted a bamboo steamer. Might make a present for my mum.
Final challenge: Where do locals go to have fun? What do you do for fun?

M5:  I break now. I go to lunch. I go dancing. Dancing. Hip hop. Yes. Oh.

C:   Hi there.

W3:  Hi.

C:   What do local people around here do for fun?

W3:  Oh. I think karaoke is good fun here.

M6:  Karaoke.

W3:	There's a place like right next door actually called Red Mister or something. It's good to make fun of yourself once in a while, right?

C:   Yeah. Easy for you to say.
Look, I see a sign. Red Mister. Ooh. Check it out. It's like a disco. There's these two people pashing in here! Ooh ooh, sorry. Ha ha! Oops.
Hi, can I join you?

W4:  Pick a song that you can definitely sing. A classic.

C:   Something easy.` },
                {
                    id: 8, title: "Unit 8", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit8.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	M = Man	W = Woman
N:	Where do you shop? In small local shops? In a large supershop? In a shopping mall? Or online? In tonight's programme, we look at where people shop now, and answer the big question: Do small shops have a future?
The small shop was once an important part of our lifestyle. It was the place where people met to chat and find out the latest news. It wasn't just a place to shop.
Then in the 1970s and 80s the shopping malls arrived. After that came the supershop, the hypermarket, those large shops out of town where people did their weekly shopping.
Finally, there's the internet. Internet shopping became the fashion, the way everyone wanted to shop. Life became very difficult for the small shops, as people went online for everything--books, music, clothes, food, you name it.

M:	I like shopping online because it's easy. I can stay home, have a coffee and do my shopping on my laptop. Maybe I'm lazy, but I enjoy shopping this way.

N:	But many shop owners don't agree. They say internet shopping isn't the same as the real thing.
Big shops and small shops are now more like car showrooms. Shoppers go there to look at, touch, and try on products. But do they buy?

W:	I enjoy going to real shops. I can use my mobile to go online and get all the information I need. I can find the best price, and order online.

N:	So what can small shops do to make customers come back? They have to offer something that people can't get anywhere else.
Some shops are finding new ways to attract customers. They are having fashion shows, concerts, and parties in the shop.
Finally, people are changing. A lot of people don't want to sit at home and shop. They want the lifestyle that small shops can give. The chance to meet people and chat. The chance to get away from the cold world of the internet and feel that shopping has a real human side.` },
                {
                    id: 9, title: "Unit 9", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit9.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	M1 = 1st Man	W1 = 1st Woman	M2 = 2nd Man W2 = 2nd Woman
N:	Heathrow Airport is having a bad day. Hundreds of passengers can't fly because of a computer problem in air traffic control. In terminal 1, things are getting worse. More and more passengers are arriving.
Some aeroplanes are leaving, but many flights are cancelled. Everyone is hoping to find a flight. Some of the waiting passengers are having a snack, while others are spending their time outside. It's a hot summer day. Back inside the terminal, it's getting hotter and hotter. Some people came here five hours ago.

W1:	I'm here with my grandmother and my parents and it's terrible for us to wait here for such a long time now. We have to sleep at the airport because no hotel is available. So it's just terrible.

M1:	Have a look at this. Improvisation at its best. I'm glad they're sleeping now. I was hoping to get to Berlin soon.

N:	People are still trying to find a flight.

W2:	I've had my son go on the internet. My daughter be in one queue, me be in the other queue and on the mobile, all at the same time, trying to get to Amsterdam for 9.30 tomorrow morning.

M2:	After five hours queuing you really become really Zen, you know... and here it's pretty calm.

N:	The airport managers find an interesting solution to one of the problems... garden chairs. With the chairs to relax in, some passengers are finding new ways to pass the time.
Inside terminal 1, it's late at night, after midnight. And many passengers are still here, waiting for their flight.
Around 300 flights left Heathrow that day, but 319 flights were cancelled, and over 500 people spent the night in the terminal.` },
                {
                    id: 10, title: "Unit 10", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit10.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	D = Donal MacIntyre	S = Shopkeeper	B = Benedikte N:	This is a journey with water around the planet: from the oceans to the
clouds; from a storm to a flood. Intrepid adventurer, Donal MacIntyre, is going to experience the worst it can get.
The journey with water begins in the wettest place in Western Europe: Bergen, city of rain on Norway's western coast. It rains here two out of every three days.

D:	So, what's the one thing you need in a city like this?

N:	Umbrellas - lots of them.

S:	We have some special umbrella for little rain, lot of rain and storm.

D:	For every occasion?

S:	Yes.

N:	The city is so proud of its rain they can it and sell it to the tourists, because they've got a lot of it.

D:	And crashing down on the roof of the average family house every month is a staggering 18 tonnes of rain. That's 225 tonnes a year. This place is seriously wet.

N:	This is TV2, Bergen's local television station. Benedikte Rasmussen has the unenviable job of presenting the weather.

B:	The longest period of rain was in 1990. And I know this because I've checked it now, but it turns out that it was raining from the 3rd of January to the 26th of March that year and that's about eighty-three days, and I can't remember, but I, I think I was quite fed up of rain after those days.` },
                {
                    id: 11, title: "Unit 11", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit11.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	X = Xand	C = Chris	A = Amanda Ursell
X&C: We're doctors, brothers and twins. And we both love to eat. Which is worse for us: fat or sugar?

N:	It's the hottest question in nutrition right now. Is sugar really public enemy number one or is it fat? Twin doctors, Xand in London and Chris, in New York, want to find out. One twin is going to eat only fat and the other twin only sugar. They want to try and answer the big question, which is worse for your health?
Nutritionist Amanda Ursell helps them choose what to eat, and what not to eat.

A:		So, you are allowed bread and bagels, pasta, rice, potatoes, any description of breakfast cereals and you can have some fruit and veg. For Xand, this is your bit here. Basically you can have cheese, you can have meat, you can have steak, you can have burgers, it's chicken with the skin on, you can have double cream in your coffee, you can have mayonnaise, but you're not allowed any fruit, and you're not allowed very much of this veggie stuff at all.

N:	After two weeks, in one experiment, the twins go on a bike race up a hill. 'Fat', Xand is in red, and 'sugar', Chris is in blue. Who will win? After a time, 'sugar', Chris, in blue, is in front, while 'fat', Xand almost doesn't get to the top of the hill.
So in this experiment sugar wins. But in other experiments fat wins. So what's the final answer? The answer might be here, in the doughnut test.

C:	What I want you to do is look at this tray of doughnuts, and think about which one you'd choose if you could have any of them. Got it? Now, this is like a card trick. I want you to remember the doughnut you chose, and we're going to see if the people in New York will choose the same one as you.
All you have to do is choose a doughnut.

N:	In London, Xand is doing the same experiment. And something interesting happens. The people in London and the people in New York prefer the same doughnut. The glazed doughnut. Why is this?

C:	This is double cream. And it's thick, it's luxurious, it's rich, it's creamy, and it's really boring. This is sugar. After even one mouthful it's too sweet and overpowering. But if we mix them together... Now that stuff I could eat all day. And in fact we do eat this all the time.

X:	Now remember the most popular doughnut was this one: the glazed ring. And there's something really special about this doughnut: it's got an exactly 50-50 mixture of fat and sugar. The pink one-that's got extra sugar on the top. And this one is filled with cream. So there's no question we absolutely love this combination of fat and sugar.

N:	So the problem is not fat and it's not sugar. It's the 50-50 mix of fat and sugar. It's the same 50-50 mix that we find in so many processed foods.

C:  So in the end as doctors we'd love to be able to give one simple rule, give you a pill that would fix all this... but we can't. In the end it's up to you.

X:	It's up to you.` },
                {
                    id: 12, title: "Unit 12", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/ele/unit12.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	T = Tanya Streeter	J = Jim Abernathy
N:	Tanya Streeter is a world famous diver but she's afraid of sharks. So she decides to go for ... shark therapy. At first, it isn't easy. The sharks arrive. Tanya feels nervous as she watches the sharks from the boat.

T:	I didn't think that there were going to be this many of them. And I didn't think that they were going to be ... quite so ... erm, big.

N:	Tanya prepares to dive. She's feeling very frightened.

T:	This isn't good. I've got to get more brave.

N:  Tanya dives into the water, and the sharks swim towards her, the shiny suit attracts them. When she swims back to the boat, one shark follows her!

T:	OK.

N:	Not a good start for Tanya's shark therapy so she asks the shark expert Jim Abernathy to help.

T:  And how about my suit because I have noticed that the Caribbean reef sharks in particular seem to be quite interested in my rather shiny suit.

J:	Er, I noticed the suit and I think we should change the suit completely and I think we should go with all black.

T:	All black? OK.

N:	And it's time for the big dive - with the tiger sharks. Jim throws
fish-heads into the water to attract the sharks. And as Tanya dives, the sharks come to her straightaway. Jim gives Tanya a stick to protect herself.

T:	Oh my gosh! Thank you.

J:	Tanya, there's another one behind you. Keep the stick vertical.

T:	That's a big shark.

J:  Tanya, it just turned back towards you. Tanya, Tanya ... Tanya! Tanya, look behind you over on your left. Use the stick first.
N:	After some time, Tanya starts to feel more comfortable with the sharks.

T:	It's just beautiful.
N:	Her fear has gone. The shark therapy has been successful.
J:	That was wonderful! Tanya did great.
T:	It's a real relief to have done this today. I do feel like I've accomplished something. I've started to overcome my very real fear.` },
            ],
        },
        {
            id: "books",
            name: "Books",
            type: "books",
            icon: "📚",
            books: [
                { id: 1, title: "Student's Book", downloadUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/pdf/ele/Speakout_Elementary_Students_Book_2015_2nd_176p.pdf", format: "PDF" },
                { id: 2, title: "Workbook", downloadUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/pdf/ele/Speakout-Elementary-Workbook-With-Key-2015-2nd-96p.pdf", format: "PDF" },
            ],
        },
    ],
};
