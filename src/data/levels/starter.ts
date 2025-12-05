import { Level } from "../types";

export const starterLevel: Level = {
    id: "starter",
    name: "Starter",
    description: "Start your English journey",
    icon: "/icons/sta.jpg",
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
                            id: 101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec01.mp3", transcript: `D = Diana	C = Carmen

Conversation 1
D:	Hello, I'm Diana
C:	Hi, I'm Carmen.
D:	Nice to meet you.
C:	You too.
D:	Where are you from?
C:	I'm from Spain.
D:	Oh, where in Spain?
C:	From Madrid

Conversation 2
T = Tom	K = Katie
T:	Hi, I'm Tom.
K:	Hi, I'm Katie.
T:	Nice to meet you.
K:	You too.
T:	Are you from Ireland?
K:	Yes, I am.
T:	Oh, where in Ireland?
K:	From Dublin.

Conversation 3
J = James	S = Steve
J:	Hi, I'm James.
S:	Hello, I'm Steve.
J:	Nice to meet you.
S:	You too.
J:	Where are you from?
S:	I'm from Australia
J:	Oh. Are you from Sydney?
S:	No, I'm not. I'm from Melbourne.` },
                        {
                            id: 102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec02.mp3", transcript: `C = Carmen	D = Diana	J = James	K = Katie	T = Tom

C:	I'm Carmen. I'm from Spain.
D:	Where are you from?
J:	Are you from Sydney?
K:	Yes, I am.
T:	No, I'm not.` },
                        {
                            id: 103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec03.mp3", transcript: `Conversation 1
J = Janet	O = Oscar
J:	Hello, I'm Janet.
O:	Hi, I'm Oscar. Nice to meet you.
J:	You too. Where are you from?
O:	I'm from Colombia.
J:	Oh, where in Colombia?
O:	From Bogota.

Conversation 2
K = Kasia	P = Peter
K:	Hello, I'm Kasia.
P:	Hi, I'm Peter.
K:	Nice to meet you.
P:	You too. Where are you from?
K:	I'm from Poland.
P:	Are you from Warsaw?
K:	No, I'm not. I'm from Gdansk.` },
                        {
                            id: 104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec04.mp3", transcript: `1
Russia

2
China

3
the UK

4
Brazil

5
the USA

6
Germany

7
Turkey

8
Italy` },
                        {
                            id: 105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec05.mp3", transcript: `1
a teacher

2
a waiter

3
a doctor

4
a singer

5
an engineer

6
a businessman, a businesswoman

7
a taxi driver

8
an actor` },
                        {
                            id: 106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec06.mp3", transcript: `1
He's an actor.

2
She's a student.

3
Is he from India?

4
Is it your first time here?

5
Yes, it is.

6
Where's she from?` },
                        { id: 107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec07.mp3", transcript: `A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z` },
                        {
                            id: 108, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec08.mp3", transcript: `1
A, H, J, K

2
B, C, D, E, G, P, T, V

3
F, L, M, N, S, X

4
I, Y

5
O

6
Q, U, W

7
R` },
                        {
                            id: 109, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec09.mp3", transcript: `Conversation 1
A = Assistant	M = Michael
A:	OK, what's your surname?
M:	Thompson, T-H-O-M-P-S-O-N
A:	Ah-huh. And what's your first name?
M:	Michael.
A:	How do you spell that?
M:	M-i-c-h-a-e-l.
A:	Ah yes, for the fitness class in room ten.
M:	That's right.
A:	What's your phone number?
M:	Er ... it's oh five three two, four one nine.
A:	And what's your email address?
M:	It's mike at bmail dot com.
A:	OK, thank you.

Conversation 2
A = Assistant	AB = Allen Byrne
A:	Good morning. Can I help you?
AB:	Yes. My name's Byrne. Allen Byrne.
A:	How do you spell that?
AB:	B-y-r-n-e.
A:	B-y-r-n-e.
AB:	Yes.
A:	And your first name?
AB:	It's Allen.
A:	A-l-l ... is it a-n?
AB:	No, e. E as in England. A-l-l-e-n.
A:	Thanks. OK, here's your visitor's name badge. The conference is in room 379.
AB:	Thank you.
A:	You're welcome.

Conversation 3
A = Assistant	AA = Anabella Almeida
A:	Can I help you?
AA:	Yes, I'm a student, a new student.
A:	Oh, welcome to the school. What's your surname?
AA:	Almeida.
A:	How do you spell Almeida?
AA:	A-l-m-e-i-d-a.
A:	And what's your first name?
AA:	Anabella.
A:	OK, Anabella. Here's your student card.
AA:	Thank you. Oh, my first name's wrong.
A:	Oh, sorry. How do you spell it?
AA:	It's Anabella, A-n-a-b-e-l-l-a.
A:	A-n-a-b-e-l-l-a.
AA:	That's right.
A:	OK, Anabella. You're in room 124.
AA:	124?
A:	Yes.` },
                        {
                            id: 110, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec10.mp3", transcript: `1
What's your phone number?

2
What's your email address?` },
                        {
                            id: 111, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec11.mp3", transcript: `A = Assistant	AB = Allen Byrne
A:	And your first name?
AB:	It's Allen.
A:	A-l-l ... is it a-n?
AB:	No, e. E as in England. A-l-l-e-n.` },
                        {
                            id: 112, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit01Rec12.mp3", transcript: `A = Alex	C = Catarina
A:	So, your name's Catherine?
C:	No, it's Catarina.
A:	Catarina?
C:	Yes, it's an Italian name. I'm from Italy.
A:	Yeah? Where in Italy?
C:	I'm from Positano.
A:	Positano! I don't know it. Is it big?
C:	No, it isn't. It's very small. Very small and very old. Look. Here is a photo.
A:	Oh, it's beautiful!
C:	Yes ... I love it.
A:	And um ... what's your job?
C:	In Dublin?
A:	Yes, here in Dublin.
C:	I'm a hotel receptionist here in the centre of the city.
A:	Oh really? So English is important for you.
C:	Yes, of course. In my job I speak English, and I also speak German and Italian of course. Italian people visit Dublin a lot. They love it.
A:	And you? Do you like Dublin?
C:	Oh, yes. I really love it here.
A:	Why? What's good about it?
C:	Well, the countryside here is very beautiful, with mountains, rivers and the sea. And the villages are old and beautiful. I really love it here. And you ... are you Irish?
A:	Yes, but not from Dublin I'm from a small town in County Wexford.` },
                    ],
                },
                {
                    id: 2,
                    title: "Unit 2",
                    recordings: [
                        {
                            id: 201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec01.mp3", transcript: `1
husband and wife

2
brother and sisters

3
father and son

4
mother and daughter

5
parents and children` },
                        {
                            id: 202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec02.mp3", transcript: `Conversation 1
A = Alex	L = Lucy
A:	Hi, Lucy. Coffee?
L:	No thanks.
A:	Hey, photos. Let's see ...
L:	Yes, from the weekend.
A:	Uh huh. Is this your family?
L:	Yes, me, my husband, my son Johnny and my daughter Amy.
A:	How old are they?
L:	Erm, Johnny's three and Amy's six.
A:	Where are you?
L:	We're in the park.
A:	Great photo. Lovely family.
L:	Thanks. It's Johnny's first time on a bike ...

Conversation 2
A = Alex	L = Lucy
L:	... and this is a photo of the children.
A:	Oh, it's a great picture.
L:	Yeah.
A:	Let's see. This is, erm, Amy?
L:	Yes, that's right.
A:	And Johnny ...
L:	Yes ...
A:	... and in the middle? Your other daughter?
L:	Yes. Jennifer. She's ten now.
A:	Oh. And Jennifer and Amy, are they at the same school?
L:	No, they aren't, Jennifer's at a special music school. Violin, piano ...
A:	Really? Wow, a real musician.
L:	Well, she's only ten, so ...
A:	But that's great. And the other children?
L:	Amy's on the football team. ...

Conversation 3
A = Alex	L = Lucy
L:	This is Tim ...
A:	Your husband.
L:	Yeah. And Johnny.
A:	Is Tim British?
L:	Oh yes, he's from Cambridge.
A:	And you, you aren't British. You're from China, right?
L:	No, I'm from the US.
A:	Oh ...
L:	My father's Chinese and my mother's American.
A:	I see. Interesting. Erm, is your husband a businessman?
L:	Yes, he's in the hotel and restaurant business.
A:	Oh. What's his job?
L:	He's a hotel manager.
A:	Oh, what's the name of the hotel?` },
                        {
                            id: 203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec03.mp3", transcript: `1
you're / you're / You're from China.

2
we're / we're / We're students.

3
they're / they're / They're American.` },
                        {
                            id: 204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec04.mp3", transcript: `1
We're from England.

2
They're actors.

3
We're in Japan.

4
You're right.

5
We're in class.

6
They're here.` },
                        {
                            id: 205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec05.mp3", transcript: `A:	This is a photo of Dan.
B:	Are you brothers?
A:	No, we aren't. We're good friends.
B:	And this photo? Are they your sisters?
A:	No, they aren't. This is my wife, Maria, with Tina. Tina and Maria are sisters. The photo is in Peru.
B:	Are they from Peru?
A:	No, they aren't. They're from Uruguay.
B:	Is your wife a teacher?
A:	Yes. She and Tina are teachers.` },
                        { id: 206, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec06.mp3", transcript: `eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty` },
                        {
                            id: 207, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec07.mp3", transcript: `thirty forty fifty sixty seventy eighty ninety
a hundred` },
                        {
                            id: 208, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec08.mp3", transcript: `forty, fourteen
fifty, fifteen
sixty, sixteen
seventy, seventeen
eighty, eighteen
ninety, nineteen` },
                        {
                            id: 209, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec09.mp3", transcript: `1
67

2
82

3
12

4
57

5
93

6
39

7
28

8
11` },
                        {
                            id: 210, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec10.mp3", transcript: `A
I'm hot.

B
I'm hungry.

C
I'm tired.

D
I'm cold.

E
I'm thirsty.

F
I'm bored.` },
                        {
                            id: 211, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec11.mp3", transcript: `Conversation 1
A:	Good class.
B:	Yes, very good.
A:	I'm hungry.
B:	Yeah, me too. Let's eat something.
A:	OK. Where?
B:	Erm ... that Italian café? What's its name?
A:	Lugo?
B:	Yeah, that's right. Let's go to Café Lugo.
A:	OK, good idea.

Conversation 2
L = Lena	K = Ken
L:	Hello, are you Mr Tajima?
K:	Yes.
L:	I'm Lena Smith.
K:	Oh, hello. Nice to meet you Ms. Smith.
L:	And you. Please call me Lena.
K:	OK, Lena. And I'm Ken.
L:	Let's sit down. Coffee?
K:	Erm ... Yes, please.

Conversation 3
A:	Let's have a break.
B:	Good idea. I'm tired
A:	Me too.
B:	... and hot.
A:	Yeah. Let's stop.
B:	Yeah, OK. Let's have a drink.
A:	OK.` },
                        {
                            id: 212, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec12.mp3", transcript: `1
Let's eat something.

2
Let's sit down.

3
Let's have a break.

4
Let's stop.

5
Let's have a drink.` },
                        {
                            id: 213, title: "Recording 13", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec13.mp3", transcript: `1
A:	Let's have a break.
B:	Good idea.

2
A:	Let's sit down.
B:	OK.

3
C:	Let's have a coffee.
D:	OK.

4
C:	Let's eat something.
D:	OK.

5
E:	Let's go.
F:	Great.

6
E:	Let's stop.
F:	Yes, let's.` },
                        {
                            id: 214, title: "Recording 14", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit02Rec14.mp3", transcript: `J = Jo	T = Tom
J:	OK, five people in my life.
T:	Yeah, who's first?
J:	The first is Duncan. Duncan's my brother.
T:	How old is he?
J:	He's thirty-one, and he's a businessman.
T:	And Sarah ... Who is she?
J:	Sarah's a very good friend, my best friend really.
T:	Where's she from?
J:	She's from Scotland and she's a teacher.
T:	Uh-huh ...
J:	We're on the phone a lot! She's great.
T:	Nice. And Mark? Who is Mark?
J:	Mark is from work. I'm an office worker and Mark's my manager.
T:	Is he friendly?
J:	Yes, he's very nice, very friendly.
T:	Um, and Wendy?
J:	Wendy is in my class. We are in a Spanish class together.
T:	Who's your teacher?
J:	Her name's Rosa. She's from Madrid in Spain. Wendy and I sit together in the class and now we're friends.
T:	Is your class good?
J:	Yes, the class is good ... but our Spanish isn't very good!` },
                    ],
                },
                {
                    id: 3,
                    title: "Unit 3",
                    recordings: [
                        {
                            id: 301, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec01.mp3", transcript: `/s/	books	cups
/z/	keys	pens
/ɪz/	boxes	glasses` },
                        {
                            id: 302, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec02.mp3", transcript: `Conversation 1
N = Nasrin	L = Leyla
L:	Hi Nasrin.
N:	Hi Leyla. How are you?
L:	Fine thanks. You?
N:	Yeah good.
L:	Sit down.
N:	Hey Leyla, what's that?
L:	It's our homework.
N:	For this lesson?
L:	Yes, Nasrin.
N:	Oh no!

Conversation 2
D = Denise	T = Tanya	S = Stan
D:	Hi Tanya. What are those books?
T:	Hi Denise. These books? They're for my English class.
D:	Wow! They're big!
S:	Shhh!
T:	Sorry Stan! Oh, they're not so big. They're really good!
D:	Who's your teacher?
T:	Mr White.
D:	Ah. He's good.
S:	Shhh! This is a library! Please be quiet!
T/D:	Sorry Stan!

Conversation 3
D = Dave	K = Kate
D:	Hey Kate, what's in these two boxes?
K:	My cups are in that box. My glasses are in this one.
D:	Yeah, this one's very heavy.
K:	Yeah it's ... Oh, be careful!
D:	Oh, no. Sorry.
K:	Oh, Dave ...
D:	Really, I'm sorry.

Conversation 4
O = Oliver	S = Sam
O:	Wait a minute!
S:	What's the problem?
O:	Sam, is that my coffee?
S:	This one?
O:	Yes.
S:	Oh, yes it is. Sorry Oliver.
O:	And this is your coffee.
S:	Oh. Let's get new cups.
O:	Good idea.` },
                        {
                            id: 303, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec03.mp3", transcript: `1
that, this

2
this, that

3
those, these

4
these, those

5
this, these

6
these, this` },
                        {
                            id: 304, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec04.mp3", transcript: `1
brown shoes

2
a green jacket

3
a black hat

4
a red sweater

5
a white shirt

6
blue jeans` },
                        {
                            id: 305, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec05.mp3", transcript: `1
A:	Are these Nico's books?
B:	Yes, they are.

2
A:	Is that Yasmin's bag?
B:	Yes, it is.

3
A:	Are those James's books?
B:	No, they aren't.

4
A:	Is this Kate's phone?
B:	No, it isn't.` },
                        {
                            id: 306, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec06.mp3", transcript: `Conversation 1
C = Customer	W = Waiter
C:	Can I have a coffee, please?
W:	With milk?
C:	No thanks. Black.
W:	Sugar?
C:	Yes, please. One.
W:	One black coffee with sugar! That's four euros.

Conversation 2
C = Customer	W = Waiter
C:	Can I have two coffees, please?
W:	Espresso or cappuccino?
C:	Oh, espresso, please.
W:	Anything else?
C:	No thanks. How much is that?
W:	That's five euros fifty.

Conversation 3
C = Customer	W = Waiter
W:	Hi.
C:	Hi. Can I have an egg sandwich, please?
W:	White or brown bread?
C:	Oh, brown bread, please.
W:	Anything else?
C:	Yeah, can I have one of those cakes?
W:	These ones?
C:	No, the chocolate ones.
W:	Anything to drink?
C:	Yes, a mineral water, please. How much is that?
W:	That's four euros for the sandwich, three for the cake and two for the mineral water. That's nine euros.
C:	Here you are.

Conversation 4
C = Customer	W = Waiter
C:	Can I have a mineral water, please?
W:	Still or sparkling?
C:	Sparkling, please.
W:	Anything else?
C:	No, thank you. How much is that?
W:	That's three euros.` },
                        {
                            id: 307, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec07.mp3", transcript: `C = Customer	W = Waiter
C:	Can I have a mineral water, please?
W:	Still or sparkling?
C:	Sparkling, please.
W:	Anything else?
C:	No, thank you. How much is that?
W:	That's three euros.` },
                        { id: 308, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec08.mp3", transcript: `Still or sparkling?` },
                        {
                            id: 309, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec09.mp3", transcript: `one euro fifty
three euros
two euros fifty
twelve seventy-five
five twenty
ten euros` },
                        {
                            id: 310, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec10.mp3", transcript: `Conversation 1
C = Customer	W = Waiter
C:	How much are those cakes?
W:	These ones?
C:	Yeah.
W:	They're one eighty.

Conversation 2
C = Customer	W = Waiter
C:	How much is that?
W:	That's four euros fifteen.
C:	Fifty?
W:	No, fifteen.

Conversation 3
C = Customer	W = Waiter
C:	Is this sandwich three euros?
W:	No, it's two euros ninety.
C:	Here you are.
W:	Thanks.

Conversation 4
C = Customer	W = Waiter
W:	So that's two coffees and a mineral water.
C:	That's right.
W:	So that's six thirty-five.

Conversation 5
C = Customer	W = Waiter
W:	That's eleven euros forty.
C:	Here you are.
W:	No, forty, not fourteen.
C:	Oh. Sorry.` },
                        {
                            id: 311, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit03Rec11.mp3", transcript: `A:
B:	Excuse me.
A:	Yes.
B:	Where are those lamps from?
A:	They're from Turkey.
B:	Can I have a look?
A:	Yes. This one?
B:	No, that one. The blue one.
A:	It's very nice.
B:	How much is it?
A:	It's two hundred.
B:	That's expensive. Hmm. Fifty.
A:	One hundred and fifty.
B:	Seventy-five.
A:	For you, a special discount. Only one hundred.
B:	OK. One hundred.
A:	It's a very good price.` },
                    ],
                },
                {
                    id: 4,
                    title: "Unit 4",
                    recordings: [
                        {
                            id: 401, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec01.mp3", transcript: `Conversation 1
M = Man	W = Woman
M:	Excuse me. Do you have a moment?
W:	Yes?
M:	You aren't American?
W:	No, no, I'm from Japan. I'm on holiday here.
M:	OK. So, my question is: what's different for you about life here?
W:	Um ... well, here people live in houses ... they live in big houses. I'm from Tokyo, and we live in flats, small flats. So that's very different.

Conversation 2
M1 = Man 1	M2 = Man 2
M1:	... and so for you, what's different about life here?
M2:	Um ... well I study at university here. And it's very different from my country because here in the United States, the students have jobs. They work in the evenings, maybe ten hours a week.
M1:	And you? Do you work?
M2:	Me? No, I don't. I don't have time. And in my country students don't work, they only study.

Conversation 3
W = Woman	M = Man
W:	What's different here? Um ... oh yeah, people drive everywhere. I mean, they drive two hundred metres to the shops.
M:	Do you have a car?
W:	Yes, I do, but I don't drive to the shops. Not two hundred metres! I walk.
M:	And where are you from?
W:	I'm from England.

Conversation 4
M1 = Man 1	M2 = Man 2
M1:	I think it's not so different. I'm from Italy and my American friends are not so different from me. Er ... we like sport ... we like clothes ... We, er ... we go to the cinema, restaurants, have a coffee ...
M2:	So you like the same things.
M1:	Yeah, the same ... not different.` },
                        {
                            id: 402, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec02.mp3", transcript: `A:	Where do you live?
B:	In London.
A:	Do you live in a flat?
B:	Yes, I do. And you?
A:	No, I don't. I live in a house.` },
                        {
                            id: 403, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec03.mp3", transcript: `1
lives

2
works

3
teaches

4
goes

5
talks

6
watches

7
costs

8
does` },
                        {
                            id: 404, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec04.mp3", transcript: `Monday
Tuesday
Wednesday
Thursday
Friday
Saturday
Sunday` },
                        {
                            id: 405, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec05.mp3", transcript: `Conversation 1
M = Mia	P = Pete
M:	Hi Pete,
P:	Hi Mia. London tomorrow!
M:	Yeah! Great! Um, I just want to check the times.
P:	OK.
M:	Um. What time's the concert?
P:	Let me check. It's at half past six. Yes, The Shakes ... concert at the A1 ... half past six.
M:	Half past six. So do you want to go at six?
P:	Um ... Let's go at quarter to six. And erm, Mia, the food festival is in the afternoon. The international food festival.
M:	But the afternoon is the party. Susie's party.
P:	Oh yes. Um ... maybe you ...
M:	No, the invitation is for Mia and Pete. For me and you.
P:	OK. What time's the party?
M:	From three o'clock to six o'clock. So that's only two hours at the party because of the concert.
P:	So the party in the afternoon and the concert in the evening.
M:	Yes.
P:	Ok. See you tomorrow at the station. What time ...

Conversation 2
P = Pete	M = Mia
P:	Good concert!
M:	Yes, great!
P:	Hey, Mia. You like Shakespeare, yes?
M:	Yes. Why?
P:	I have tickets for Hamlet at the Round Theatre, tomorrow.
M:	Really! My favourite play! Afternoon or evening?
P:	In the evening.
M:	What time in the evening?
P:	Half past seven. Seven thirty.
M:	Seven thirty. That's good.
P:	And in the afternoon ... the food festival?
M:	Ah, but tomorrow is the football. It's the final.
P:	Oh yes. I want to watch that. What time is the match?
M:	It's at quarter past two.
P:	Sorry, What time?
M:	Quarter past two.
P:	Quarter past two. Ok. Let's watch the match and go to the theatre after that.
M:	Ok. I'm tired. What time is it?
P:	It's quarter past twelve. Let's get a taxi ...` },
                        {
                            id: 406, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec06.mp3", transcript: `A
ten o'clock

B
quarter past ten

C
half past ten

D
quarter to eleven` },
                        { id: 407, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec07.mp3", transcript: `Sorry? What time?` },
                        {
                            id: 408, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit04Rec08.mp3", transcript: `S = Sam	I = Isabelle	M = Milan
S:	I'll go first. My question is about a), the computer and TV. The Amish family doesn't have these things. Do you think that's a good thing? Isabelle?
I:	Well, for me it isn't a good thing.
S:	Why not?
I:	A computer is important for information, from the internet.
S:	How about you Milan?
M:	I think it is a good thing. I have a computer but I think I use it too much.
S:	And TV?
M:	I don't have a TV.
I:	I do, but I don't watch it. How about you Sam?
S:	I have both a computer and a TV and they're important for me. So for me, the Amish lifestyle with no computer or TV is a bad thing.
I:	OK, my turn. My question is about e), the woman does the housework and f): the man has a job. A good thing or bad thing? Milan?
M:	In my family, this is normal. I think it's OK.
S:	Really? I think it's a problem. Maybe the woman wants to work.
M:	Well in this family, I think they're all happy. Miriam is happy at home.
S:	We don't know that. Isabelle, what do you think?
I:	I think you're right, Sam. But ... I think housework is a job. It's a very big job.
M:	Hmm ... Well, it's hard but it's not a job ...` },
                    ],
                },
                {
                    id: 5,
                    title: "Unit 5",
                    recordings: [
                        {
                            id: 501, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec01.mp3", transcript: `A = Anna	B: Ben	C = Chris	W: Waitress
1
[man groans and sighs]

2
A:	Morning, Ben.
B:	Hi, Mum.

3
[train sounds]

4
C:	An egg sandwich, please.
W:	Anything else?
C:	Yes, a cola.

5
C:	Hi, Anna.
A:	Oh, hi love. How are you? Good day at work?

6
C:	Ben! Dinner.
B:	OK.

7
C:	What's the time?
A:	Eleven o'clock. Late.
C:	Yeah. OK, time for bed.` },
                        {
                            id: 502, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec02.mp3", transcript: `Conversation 1
M = Man	W = Woman
M:	How's the family?
W:	Fine. Well, you remember Clara?
M:	Clara, your daughter? Yes, how old is she now?
W:	She's seventeen.
M:	She isn't at school?
W:	No.
M:	Does she have a job?
W:	No, she doesn't. That's the problem.
M:	So what does she do all day?
W:	Well, she listens to her music and ... and she sleeps a lot.
M:	What time does she get up?
W:	I don't know because I'm at work. At the weekend she gets up at eleven.
M:	Does she want a job?
W:	I don't know. She doesn't talk much.
M:	What do you mean?
W:	Well, for example, in the evenings, we have dinner together. But Clara just sits there and listens to her music. Or she answers her phone and talks to her friends, but not to her family. It drives me crazy.
M:	Does she ...?

Conversation 2
W = Woman	P = Paula
W:	Hi, Paula.
P:	Hi. What's the problem? You look bad.
W:	It's Julio.
P:	Julio?
W:	Yeah. Well, he doesn't listen to me.
P:	What do you mean?
W:	Well, I talk about my problems and he just checks his text messages or watches TV.
P:	Does he talk to you?
W:	Yeah ... well, no ... he says 'Mmmm'.
P:	'Mmmm'! What does that mean?
W:	It means he doesn't really listen.
P:	Oh, my boyfriend is exactly the same.

Conversation 3
M = Man 1	W = Wayne
M:	Hey, Wayne. What's up? You look tired.
W:	Yeah. No sleep.
M:	What's the problem?
W:	Neighbours. Problem neighbours. Or just one, the man in the flat upstairs.
M:	Why? Does he play loud music? Big parties?
W:	No, he doesn't. The problem is he works at night. He goes to work at six in the evening. I get home and I see him go to work every night.
M:	What's his job?
W:	He sells coffee in a snack bar at the train station.
M:	And when does he get home?
W:	About half past four. And then he watches television for two or three hours.
M:	So when does he go to bed?
W:	Oh, about six or seven.
M:	And what time do you get up?
W:	Huh! Now I get up at five. It's impossible to sleep. So I listen to music, drink coffee then I go to work around eight.
M:	And when do you go to bed?
W:	Late. Midnight or one a.m.
M:	Ooh, four hours' sleep. Not good.` },
                        {
                            id: 503, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec03.mp3", transcript: `1
What does it mean?

2
When does he go to bed?

3
Does she have a job?` },
                        {
                            id: 504, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec04.mp3", transcript: `1
pasta

2
steak

3
chicken

4
rice

5
fish

6
fruit

7
vegetables

8
eggs

9
cheese

10
biscuits` },
                        {
                            id: 505, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec05.mp3", transcript: `always
usually
often
sometimes
not often
never` },
                        {
                            id: 506, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec06.mp3", transcript: `MS = Miss Shannon	R = Receptionist
MS:	Excuse me?
R:	Yes, can I help you?
MS:	Yes. I have a reservation for tonight.
R:	And your name?
MS:	Shannon.
R:	Ah, yes. Miss Shannon. A single for two nights.
MS:	That's right.
R:	I'm sorry. Your room isn't ready.
MS:	That's a shame. Am I early? What time is check-in?
R:	Two p.m. usually. Your room is almost ready. Please have a seat.
MS:	Thank you. I have one question.
R:	Yes?
MS:	When does the gym open?
R:	It opens from six a.m. to ten p.m., except lunchtime. It closes from twelve to one.
MS:	Thanks. Oh, just one more question. What time is breakfast?
R:	From half past six to nine o'clock.
MS:	And where is it?
R:	Breakfast is in the restaurant.
MS:	Right. Thank you. The restaurant ...?
R:	Over there.
MS:	Right. Oh I have one more question.
R:	Sure.
MS:	Do you have a hairdresser's in the hotel?
R:	Yes, it opens every day except today, Monday.
MS:	That's too bad.
R:	Yes, I'm sorry. But tomorrow is OK.
MS:	Tomorrow.
R:	Yes, from ten to six. Actually, I'm wrong. On Tuesdays, it closes at nine o'clock in the evening.
MS:	Right. Thank you.
R:	You're welcome.
***
R:	Excuse me, madam.
MS:	Yes?
R:	Your room's ready now. Here's your key card. Room five three eight on the fifth floor.
MS:	Thank you.
R:	No problem. Enjoy your stay.
MS:	Oh, but I have one more question.
R:	Yes?
MS:	I want to go on a guided tour of the old town. Do you know a good one?
R:	Ah, yes. We do a tour from the hotel.
MS:	Great. When does the tour leave?
R:	It leaves at nine a.m. and at three p.m.
MS:	How much does it cost?
R:	It costs fifteen euros.
MS:	Right. Thank you. Do you have a map of the city?
R:	Yes, here you are.
MS:	Thank you.
R:	Have a nice day.
MS:	You too.
R:	Any more questions I can help you with?
MS:	No, thank you. Oh, just one ...` },
                        {
                            id: 507, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec07.mp3", transcript: `1
When does the gym open?

2
It opens from six a.m to ten p.m.

3
What time is breakfast?

4
From half past six to nine o'clock.

5
Do you have a hairdresser's in the hotel?

6
Yes, it opens every day except Monday.

7
When does the tour leave?

8
It leaves at nine a.m. and at three p.m.

9
How much does it cost?

10
It costs fifteen euros.` },
                        {
                            id: 508, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec08.mp3", transcript: `1
R:	I'm sorry, but your room isn't ready.
MS:	That's a shame.

2
R:	Breakfast is in the restaurant, over there.
MS:	Right. Thank you.

3
MS:	Thank you.
R:	You're welcome.

4
R:	We do a tour from the hotel.
MS:	Great. Thanks.

5
MS:	Do you have a map of the city?
R:	Yes, here you are.

6
R:	Have a nice day.
MS:	You too.` },
                        {
                            id: 509, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit05Rec09.mp3", transcript: `M = Man	W = Woman
M:	What's on your list?
W:	Well, number one on my list is fruit.
M:	Fruit? Why fruit?
W:	It's good for you.
M:	Do you really like it?
W:	I like bananas and apples.
M:	Bananas and apples. That's two things.
W:	OK, fine. One is bananas and two is apples.
M:	And what's number three on your list?
W:	Number three is cake. I love chocolate cake.
M:	Me too. It's on my list.
W:	Maybe it's bad for you, but er ...
M:	Chocolate cake and fruit. That's OK.
W:	Yeah, with fruit, it's good.
M:	And number four?
W:	Pasta with cheese.
M:	Mmm ... that's two.
W:	No, I think it's one. I eat pasta every day. With cheese.
M:	OK, pasta and cheese, fine. And number five is cereal.
W:	Really? Do you really like cereal?
W:	I do, yes.
M:	What about drinks?
W:	Milk for my cereal.
M:	Yes. And what other drink do you have?
W:	I have tea. English tea.
M:	Of course. Me too.` },
                    ],
                },
                {
                    id: 6,
                    title: "Unit 6",
                    recordings: [
                        {
                            id: 601, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec01.mp3", transcript: `an internet café
a newsagent's
a hotel
a café
a restaurant
a pharmacy
a payphone
a cash machine` },
                        {
                            id: 602, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec02.mp3", transcript: `P = Pete	W1 = Woman 1	M = Megan	M1 = Man 1	W2 = Woman 2
P:	Excuse me?
W:	Yes?
P:	Is there a train to York tonight?
W:	No, sorry, there aren't any trains tonight. It's the weather. It's very bad.
P:	Not any trains? Not one?
W:	No, not tonight. Maybe tomorrow. They ...
P:	Sorry, excuse me.
M:	Hello? Pete, where are you?
P:	Hi, I'm here in London, in the station, but there aren't any trains and ... Megan, Megan ...? Oh, no ... Excuse me, is there a payphone near here? My phone's dead.
M1:	Yes. There's a payphone over there.
P:	Thanks. Oh, and is there an internet café?
M1:	Erm ... I don't think so. No, there isn't an internet café. Not in the station but there's one in Judd Street.
P:	Judd Street. Thanks.
M1:	You're welcome.

W2:	Can I help you?
P:	Yes. Are there any restaurants in the station?
W2:	Yes, there are ... but ... what's the time?
P:	Um ... Half past eleven.
W2:	Ah, they're closed now, but there's a café over there. That's open.
P:	And is there a cash machine here?
W2:	Yes, over there.
P:	Right. And hotels?
W2:	There are two hotels near here. The Charlotte Street Hotel ... that's about two hundred and fifty pounds a night.
P:	Two hundred and fifty pounds? That's expensive.
W2:	And there's the Ridgemount, that's about eighty pounds.
P:	Where's that?
W2:	It's here on the map.
P:	Great ... thanks for your help.
W2:	No problem.` },
                        {
                            id: 603, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec03.mp3", transcript: `1
There's a payphone over there.

2
There are two hotels near here.

3
There isn't an internet café.

4
There aren't any trains.

5
Is there a train to York tonight?

6
Are there any restaurants in the station?

7
Yes, there is.

8
Yes, there are.

9
No, there isn't.

10
No, there aren't.` },
                        {
                            id: 604, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec04.mp3", transcript: `1
A:	There's a train at four o'clock.

2
B:	There are some buses this afternoon.

3
A:	There are a lot of cars.

4
B:	There isn't an airport here.

5
A:	There aren't any cars in the centre.

6
B:	Is there a bus to the airport?

7
A:	Are there any taxis?` },
                        {
                            id: 605, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec05.mp3", transcript: `A:	There's a...There's a train at four o'clock.
B:	There are some...There are some buses this afternoon.
A:	There are a lot of ...There are a lot of cars.
B:	There isn't an...There isn't an airport here.
A:	There aren't any...There aren't any cars in the centre.
B:	Is there a...Is there a bus to the airport?
A:	Are there any...	Are there any taxis?` },
                        {
                            id: 606, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec06.mp3", transcript: `W = Woman	M = Man
W:	A ticket to Amsterdam, please.
M:	Single or return?
W:	A return, please.
M:	Leaving today?
W:	Yes.
M:	When do you want to come back?
W:	Tomorrow afternoon.
M:	OK. That's twenty-nine euros.
W:	Sorry? How much?
M:	Twenty-nine euros.
W:	What time's the next bus?
M:	There's one at half past two.
W:	Right. What time does it arrive in Amsterdam?
M:	At quarter past four. Here's your ticket.
W:	Thank you. Which gate is it?
M:	The bus leaves from gate twenty-four.
W:	Sorry? Gate thirty-four?
M:	No, gate twenty-four.
W:	Thanks a lot.` },
                        {
                            id: 607, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec07.mp3", transcript: `W = Woman	M = Man
W:	A ticket to Amsterdam, please.
M:	Single or return?
W:	A return, please.
M:	Leaving today?
W:	Yes.
M:	When do you want to come back?
W:	Tomorrow afternoon.
M:	OK. That's twenty-nine euros.
W:	Sorry? How much?
M:	Twenty-nine euros.
W:	What time's the next bus?
M:	There's one at half past two.
W:	Right. What time does it arrive in Amsterdam?
M:	At quarter past four. Here's your ticket.
W:	Thank you. Which gate is it?
M:	The bus leaves from gate twenty-four.` },
                        {
                            id: 608, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec08.mp3", transcript: `M:	The bus leaves from gate twenty-four.
W:	Sorry? Gate thirty-four?
M:	No, gate twenty-four.
W:	Thanks a lot.` },
                        { id: 609, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit06Rec09.mp3", transcript: `I live in Sao Paulo, Brazil but I'm from the countryside. Brazilian people love their cars, but it's difficult to drive in Sao Paulo - there are too many cars and it's very, very slow. There's a good public transport system and a lot of people use the underground or buses, and the suburban train. More and more people go to work by bike but I don't. I think bikes are dangerous in the city. The best way to travel in the city centre is by underground, but it's very crowded in the mornings. In the countryside, a lot of people drive, of course, or they use buses. In my village, I go everywhere by bike.` },
                    ],
                },
                {
                    id: 7,
                    title: "Unit 7",
                    recordings: [
                        {
                            id: 701, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec01.mp3", transcript: `1
I was at home with my parents and my brother and sister. There was a family party, but nothing really special. There were fireworks on TV ... but I think I was asleep at midnight. I don't really remember.

2
We were in Miami, Florida, at a concert. The bands were great - the Gipsy Kings and some other local bands. It was great.

3
I was at work in Sydney. I work at a club, and of course it was a very big night for us. The money was good. Everybody was happy, crazy. There were fantastic fireworks over the Sydney Opera House.

4
I was on a beach in Fiji with my friends. There was a beautiful sunrise. We were the first people to see the start of the year 2000. And we weren't alone - there were hundreds of people on the beach with us. It was a beautiful morning, very peaceful ...

5
I was in hospital. I was born on January 1st, 2000. My mother says there was a party. Maybe it was for the New Year ... or was the party for me?` },
                        {
                            id: 702, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec02.mp3", transcript: `1
I was at home.

2
We were tired.

3
She was at work.

4
They were here.

5
He wasn't well.

6
You weren't in class.` },
                        {
                            id: 703, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec03.mp3", transcript: `January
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
                            id: 704, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec04.mp3", transcript: `1
the first of December

2
It's the fifteenth of October.

3
My birthday's on the twenty-fifth of March.

4
Tomorrow's the twenty-first of September.

5
Yesterday was the sixteenth of April.

6
We come home on the eighth of August.` },
                        {
                            id: 705, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec05.mp3", transcript: `1
[starting gun, followed by cheering crowd]

2
[people moving furniture]

3
[car braking fiercely]

4
[snatch of dialogue]

5
W:	Hi John.

6
M:	It's half past eight. Where is she?

7
[airport sounds]

8
[tennis sounds]

9
A:	The window doesn't open.
B:	Here, let me ... No, it doesn't open.

10
[footsteps]` },
                        {
                            id: 706, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec06.mp3", transcript: `started
talked
arrived
played
waited
moved
tried
stopped
travelled
finished
wanted
asked` },
                        {
                            id: 707, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec07.mp3", transcript: `/t/ talked stopped finished asked
/d/ arrived played moved tried travelled
/id/ started waited wanted` },
                        {
                            id: 708, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec08.mp3", transcript: `Conversation 1
M1 = Man 1	E = Emma	M2 = Man 2
M:	Hey, Emma, let's go!
E:	What?
M:	Let's go!
E:	Why? What's the problem?
M:	This film. It's terrible.
E:	Really? I think it's all right.
M:	Oh, come on. Let's go.
E:	No, I want to stay.` },
                        {
                            id: 709, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec09.mp3", transcript: `1
M:	How was your steak?
W:	Delicious, just right.

2
W:	How was your chicken?
M:	It wasn't very good.

3
M:	What do you think of the ice cream?
W:	It's fantastic!

4
W:	How was the party?
M:	It was boring.` },
                        {
                            id: 710, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec10.mp3", transcript: `all right
terrible
fantastic
great
delicious
not very good
boring
interesting
awful
not bad` },
                        {
                            id: 711, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec11.mp3", transcript: `1
M:	How was your steak?
W:	Delicious, just right.

2
W:	How was your chicken?
M:	It wasn't very good.

3
M:	What do you think of the ice cream?
W:	It's fantastic!

4
W:	How was the party?
M:	It was boring.` },
                        {
                            id: 712, title: "Recording 12", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit07Rec12.mp3", transcript: `W:	OK, so which was first?
M:	I think the first man on the moon.
W:	Yes, I agree. But which date - 1969 or 1975?
M:	I think it was 1969.
W:	OK, let's put that. So, what was next?
M:	I think Google started.
W:	I'm not sure. Maybe the Japanese tsunami?
M:	No, Google was before the Japanese tsunami.
W:	OK. Um, which date?
M:	Erm ... 1987, I think.
W:	Was there internet in 1987?
M:	Sure. Well, I think so. Maybe.
W:	OK. 1987.
M:	And I think the Japanese tsunami was next, in twenty eleven.
W:	Not two thousand and seven?
M:	No, twenty eleven. I remember it well because I was in London at that time.
W:	OK, so that's twenty eleven. And Nelson Mandela?
M:	He died in twenty thirteen, I think.
W:	Twenty thirteen. Right, let's check the answers. OK, we were right about three answers. The first man on the moon was in 1969, the Japanese tsunami was in twenty eleven and Nelson Mandela died in twenty thirteen.
M:	But we were wrong about Google?
W:	Yes. Google didn't start in 1987. It started in 1996.` },
                    ],
                },
                {
                    id: 8,
                    title: "Unit 8",
                    recordings: [
                        {
                            id: 801, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec01.mp3", transcript: `1
meet	met

2
come	came

3
take	took

4
think	thought

5
become	became

6
break	broke

7
go	went

8
have	had

9
sit	sat

10
say	said` },
                        {
                            id: 802, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec02.mp3", transcript: `1
/e/	met, said, went, ate

2
/eɪ/	came, became, gave

3
/ʊ/	took, put

4
/æ/	had, sat

5
/əʊ/	broke, drove

6
/ɔː/	thought, saw` },
                        {
                            id: 803, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec03.mp3", transcript: `P = radio presenter	K = Ken	C = Clare	D = Dan
P:	Welcome to Good and Bad. This week we talk about holidays - good holidays and bad holidays. Our hotline is 123 2222. And here's our first caller. Hello, Ken?
K:	Hi.
P:	So, tell us about your two holidays.
K:	Yeah, well my family went camping in Canada when I was twelve. We had one tent for six people, and we didn't have water or electricity.
P:	Oh, right. Did you like it?
K:	Yes, I did. It was ... fantastic. No TV, no internet ... we cooked on a fire and played games.
P:	Sounds great. And your other holiday?
K:	Last year, I went to Australia with my girlfriend, to Surfer's Paradise. I lost my passport on the first day.
P:	Sorry to hear that.
K:	But the beach at Surfer's Paradise was beautiful. The water was fantastic. We went swimming and just relaxed ... but then I ate some bad food ... fish ... and I became very ill. I was ill for a week.
P:	Ow. So that was a bad holiday. But as you say Surfer's Paradise is a beautiful place.
K:	Yes, it is.` },
                        {
                            id: 804, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec04.mp3", transcript: `Did you like it?
Did you speak English? Yes, I did.
No, I didn't.
Where did you go? What did you do?` },
                        {
                            id: 805, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec05.mp3", transcript: `A
in front of

B
behind

C
next to

D
near

E
on the left of

F
on the right of

G
opposite

H
between` },
                        {
                            id: 806, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec06.mp3", transcript: `Conversation 1
A:	Excuse me, where's the fruit?
B:	Do you see the vegetables over there?
A:	Vegetables? What are they?
B:	Vegetables ... you know, tomatoes, potatoes, carrots.
A:	Oh, vegetables.
B:	Yeah. Vegetables.
A:	OK ... vegetables.
B:	The fruit's behind the vegetables.
A:	Sorry?
B:	You see the vegetables? They're in front of the fruit. Over there.
A:	Let me check. The fruit's behind the vegetables.
B:	Yes, that's right.
A:	Oh, OK. Thanks.
B:	No problem.

Conversation 2
A:	Excuse me, where's the bread?
B:	Er ... Do you see the snacks?
A:	Snacks? I don't know 'snacks'.
B:	Snacks, for example, chocolate, nuts and crisps.
A:	Oh, I understand.
B:	The bread is on the right of the snacks.
A:	Can I check? On the right of the snacks?
B:	Yes. Opposite the fruit.
A:	Thank you.
B:	You're welcome.

Conversation 3
A:	Excuse me, where are the cakes?
B:	I think they're near the snacks.
A:	Near the snacks. Which way?
B:	I'm not sure. I know the cereal is opposite the snacks ...
A:	Cereal? What's that?
B:	Cereal. Like Corn Flakes.
A:	Er ...?
B:	Erm, for breakfast. You have it with milk.
A:	Oh, OK.
B:	Yes, so the cereal is opposite the snacks.
A:	OK, and the cakes?
B:	I think they're on the right of the cereal.
A:	On the right. Thank you.
B:	No problem. Or maybe ...
A:	Thank you!` },
                        {
                            id: 807, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec07.mp3", transcript: `M = Man	W = Woman
1
M:	Vegetables? What are they?
W:	Vegetables ... you know, tomatoes, potatoes, carrots.
M:	Oh, vegetables.

2
W:	Do you see the snacks?
M:	Snacks? I don't know 'snacks'.
W:	Snacks, for example, chocolate, nuts and crisps.
M:	Oh, I understand.

3
W:	Cereal? What's that?
M:	Cereal. Like Corn Flakes.` },
                        { id: 808, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit08Rec08.mp3", transcript: `This is my bad holiday story. Last year I went to Hawaii on holiday. First, I missed my plane, so I took another plane. I arrived in Honolulu one day late. The weather was very bad, and it rained for the first three days. I stayed in my hotel room and read a book. The hotel was noisy because my room was next to the road. There was a restaurant, but the food was expensive, and it wasn't very good. I was there for two weeks, and I was very happy to go home.` },
                    ],
                },
                {
                    id: 9,
                    title: "Unit 9",
                    recordings: [
                        {
                            id: 901, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec01.mp3", transcript: `1
buy	bought
I bought it for my mother.

2
sell	sold
I sold it on e-bay.

3
pay	paid
I paid ten dollars for a coffee!

4
cost	cost
It cost five hundred euros.

5
give	gave
I gave it to a friend.

6
get	got
I got it for my birthday.` },
                        {
                            id: 902, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec02.mp3", transcript: `1
A shopping mistake? Um ... well my boyfriend wanted to go camping, so I bought him a tent. It was a good tent. I paid seventy pounds for it. Anyway, he put it up in the garden - once, I think. Imagine that, just one time! He never used it again. It was a waste of money. The truth is he really likes hotels!

2
I don't really know ... Oh yeah, last year my wife bought me an exercise bike. I thought it was a good idea, too, but you know, I think I used it three times. It was hard work! A real waste of money!

3
Shopping mistakes? Oh, that's easy. Clothes. I often buy clothes and then when I get them home I don't like them. For example, last month I went shopping with a friend and I bought a hat. It cost a hundred euros. My friend said it looked beautiful. My boyfriend said it was terrible ... so I sold it ... on the internet. I got fifty euros for it. It was a real waste of money.

4
A shopping mistake? Oh yes, all the time. For example, I got my sister's little boy some drums, for his birthday. I thought it was a good idea. He loves those drums. He plays them all day. So he's happy ... but my sister isn't happy.
Now she doesn't talk to me! I phoned her yesterday, but she didn't answer.

5
A shopping mistake. Erm ... oh yeah, my mother gave us a lamp. We didn't like it, but I know it cost her a lot of money. Then after a week I broke it. I tried to fix it but it was impossible. Whoops!` },
                        {
                            id: 903, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec03.mp3", transcript: `I used it.
She gave us a lamp.
I bought him a tent.
I phoned her yesterday.` },
                        {
                            id: 904, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec04.mp3", transcript: `I love flowers.
We like going shopping.
He doesn't like flying.
She hates chocolates.
Do you like peaches?
Does he like getting gifts?` },
                        {
                            id: 905, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec05.mp3", transcript: `Furniture and lighting
Bed and bath
Travel and luggage
Sky Restaurant
Children's clothes and shoes
Toys
Computers and phones
Home Entertainment
Sports
Women's clothes and shoes
Star Café
Beauty
Jewellery and watches
Menswear and shoes` },
                        {
                            id: 906, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec06.mp3", transcript: `Conversation 1
L = Lisa	T = Tom
L:	Hi, Tom. It's Lisa.
T:	Oh hi, Lisa. How are you?
L:	Fine thanks. Listen, what do you want for your birthday?
T:	Oh, I don't know. Let me think ... um, I don't know.
L:	I'm in Bridge's Department Store, so it's a good time to tell me.
T:	Um ... well, maybe something from the World Cup.
L:	For example?
T:	Er ...
L:	Well, would you like a football shirt, or ...?
T:	Um ... no. Oh, I know! I'd like a DVD.
L:	A DVD of what?
T:	Well, can you get me a DVD of the World Cup?
L:	OK.
T:	Great. Thanks.
L:	No problem. Bye.
T:	Bye.

Conversation 2
L = Lisa	SA = male shop assistant
L:	Excuse me, Can you help me? Where's the Sports department?
SA:	It's over there. Behind the Toy department.
L:	Thanks.

Conversation 3
SA = female shop assistant	L = Lisa
SA:	Can I help you?
L:	Yes, I'd like a football DVD, but there aren't any DVDs here.
SA:	No, the sports DVDs are in Home Entertainment. In the DVD section.
L:	Where's that?
SA:	It's opposite Computers and Phones. Over there.
L:	Thanks.

Conversation 4
SA = female shop assistant	L = Lisa
SA:	Can I help you?
L:	Yeah, I want a DVD of the World Cup, but there are two different DVDs here. Which one is best, do you think?
SA:	Erm ... let me see ... this one has all the important matches.
L:	Can I see it? Oh yes. How much is it?
SA:	It's twenty euros.
L:	OK, can I have this one, please.
SA:	Yes, you pay over there.
L:	Oh, right. Thanks.
SA:	You're welcome.` },
                        {
                            id: 907, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec07.mp3", transcript: `1
L:	Well, would you like a football shirt, or ...?
T:	Um ... no. Oh, I know! I'd like a DVD.

2
T:	Well, can you get me a DVD of the World Cup?

3
L:	Excuse me, Can you help me? Where's the Sports department?
SA:	It's over there.

4
SA:	Can I help you?
L:	Yes, I'd like a football DVD, but there aren't any DVDs here.

5
SA:	...this one has all the important matches.
L:	Can I see it? Oh yes. How much is it?

6
L:	OK, can I have this one, please.` },
                        {
                            id: 908, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec08.mp3", transcript: `1
a
Can you help me?
b
Can you help me?

2
a
Can I have this one?
b
Can I have this one?

3
a
Would you like a coffee?
b
Would you like a coffee?

4
a
I'd like a tea, please.
b
I'd like a tea, please.` },
                        {
                            id: 909, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec09.mp3", transcript: `1
Can you help me?

2
Can I have this one?

3
Would you like a coffee?

4
I'd like a tea, please.` },
                        {
                            id: 910, title: "Recording 10", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec10.mp3", transcript: `1
What's your favourite fruit?

2
Where were you last Saturday afternoon?

3
Do you want a new car?

4
What did you study in the last lesson?` },
                        { id: 911, title: "Recording 11", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit09Rec11.mp3", transcript: `One of my favourite possessions is my camera. It's very small, and I keep it in my bag. I bought it last year in New York. I like it because it's easy to use and it takes very good photos. I take photos of my friends, and of places and of me. I have a lot of photos of me in different places. I put them on my website. I travel a lot, and I usually travel alone, but my camera is my travel partner.` },
                    ],
                },
                {
                    id: 10,
                    title: "Unit 10",
                    recordings: [
                        {
                            id: 1001, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec01.mp3", transcript: `Conversation 1
I = Interviewer	G = Greg
I:	So, Greg. Thanks for coming in.
G:	No problem.
I:	Right, I have some questions for you.
G:	OK.
I:	Er ... first of all, can you ride a motorbike?
G:	Yes, um ... yes, I can. Of course.
I:	That's good. And do you know the city well? Can you find a place fast?
G:	Yes, I can. No problem.
I:	And in this job you sometimes work alone ...
G:	That's not a problem.
I:	... but you meet a lot of people.
G:	I like people.
I:	OK, good. Oh, and we sometimes get very busy and we need help in the kitchen - cleaning or cooking. Is that OK?
G:	Yeah, no problem. I worked in a café last year and I made sandwiches ... and pizzas.
I:	Great! Can you start tomorrow?
G:	Sure. Wow, I got the job?
I:	Yes, congratulations! Come and look at the motorbike.
G:	Oh, it's big.
I:	Yeah, here you go. Try it.
G:	Oh, er, OK. It's a bit difficult to ride. But I'm sure I can learn.
I:	Be careful!
G:	Aaah!
I:	Oh, no! Greg, are you OK? Next interview, I think.

Conversation 2
I1 = Interviewer 1	M = Man 1	I2 = Interviewer 2
I1:	So, you think this is the job for you.
M:	Yeah, yeah I do.
I1:	OK, are you good with people?
M:	Yes, I am.
I2:	And can you work fast? The shop is very busy with lots of people waiting for their planes.
M:	I like that. Busy is good.
I2:	Mmm. And what about the hours? The job starts at five o'clock in the morning some days. Can you get up early?
M:	Yes, I can. No problem.
I1:	Mmm. But this interview was for nine o'clock and you were late. You arrived at half past nine.
M:	Erm, well. My train was late.
I1:	Well, okay, um, we'd like to try you ... for a month.
M:	That's great!

Conversation 3
I = Interviewer	W = Woman
I:	So, what languages can you speak?
W:	English, Japanese, Russian.
I:	Great. And can you drive?
W:	Yes.
I:	OK. And can you remember facts and information?
W:	Yes, I can. I have a very good memory.
I:	So, can you remember my name?
W:	Er ... Did you say your name? Erm ... Sorry, I can't remember.
I:	Oh, dear ... OK, let's try some other questions.` },
                        {
                            id: 1002, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec02.mp3", transcript: `1
I can cook.	/kən/

2
Can you cook?	/kən/

3
Yes, I can.	/kæn/

4
No, I can't.	/kɑːnt/` },
                        {
                            id: 1003, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec03.mp3", transcript: `1
Can you sing?

2
Yes, I can.

3
I can play guitar too.

4
Can you dance?

5
No, I can't.

6
I can't dance.` },
                        {
                            id: 1004, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec04.mp3", transcript: `Conversation 1
W = Woman	T = Tom
W:	Hi, do you have a minute?
T:	Yeah, sure.
W:	What's your name?
T:	Tom.
W:	OK, Tom. Can you look at this list? It's people's top ten goals in life.
T:	Oh, OK.
W:	So, do you have a goal for this year?
T:	A goal? Yes, I want to learn something new. My girlfriend can cook really well, but she doesn't like cooking. So I'm going to learn to cook.
W:	Mmm, that's interesting. Any special type of cooking?
T:	Yeah, Japanese food. I lived in Japan and I love Japanese food.
W:	I see, well ...

Conversation 2
W = Woman	F = Fiona
W:	So, Fiona, do you have a goal for this year?
F:	I'm going to change jobs.
W:	That's a big change!
F:	Yeah, well, I work in an office, and I don't like it. I'd like to work outside.
W:	Great.
F:	My friend Sheila is going to help me.
W:	Well, good luck with that.
F:	Thanks!

Conversation 3
W = Woman	L = Liam
W:	Liam, do you have a goal for this year?
L:	Yes, I do.
W:	So, what are you going to do?
L:	Well, I work with computers, sometimes twelve hours a day and I often take work home. It isn't good ...
W:	Right.
L:	... so this year I'm going to spend more time with my friends and I'm not going to take work home.
W:	Great.

Conversation 4
W = Woman	R = Rudi
W:	Rudi, what are your goals?
R:	Er ... I'm going to get fit. I never do sport. I can't play tennis or anything, but I'm going to start exercising. Something easy. Take a walk every day.
W:	Sounds good.

Conversation 5
W = Woman	A = Alex
W:	What's your goal this year, Alex?
A:	I have two goals really.
W:	Oh, and what are they?
A:	One is to save more money. The other is to see my friends more.
W:	That's great. And what are your plans, with your friends?
A:	Well ... hmm ... maybe go shopping together.
W:	Go shopping? Then you aren't going to save money!
A:	Yeah, but I'm not going to stop shopping!` },
                        {
                            id: 1005, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec05.mp3", transcript: `I'm going to change jobs.
You're going to work less.
She's going to get fit.
He isn't going to be there.
We aren't going to come.
What are you going to do?
Where is she going to work?` },
                        {
                            id: 1006, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec06.mp3", transcript: `Conversation 1
W = Woman	D = Duncan
W:	Hi, Duncan.
D:	Hi, how are you?
W:	Good thanks. Hey, this is a great place.
D:	Yes, it's really good. I often come here.
***
W:	... well, that was delicious. Let's have coffee.
D:	OK ... wait, is that the time? I'm sorry, I have a lesson at two. Er ... Here's some money for lunch.
W:	No, that's all right. Keep in touch!
D:	See you in two weeks, after the holidays, yeah?
W:	Oh yes, that's right. See you then ...

Conversation 2
M = Man	W = Woman
M:	Excuse me, do you have the time?
W:	Yes, it's half past four.
M:	Thanks. So ... erm ... where are you going?
W:	Me? I'm going to ...
***
W:	... so you're from Madrid. That's interesting.
M:	Yes, well, I come from Córdoba. I moved to Madrid when I was ten.
W:	I see ... oh, look, this is my station.
M:	Look, here's my card.
W:	And here's mine.
M:	Very nice to meet you.
W:	Nice to meet you, too.
M:	I hope we meet again.
W:	I hope so, too.
M:	Goodbye.
W:	Bye!

Conversation 3
D = Doug	J = Jo
D:	What do you think of the music?
J:	It's not bad.
D:	Hi, I'm Doug.
J:	Oh, hello. I'm Jo.
D:	So, are you from around here?
J:	No, I'm not actually. I'm from ...
***
D:	... yes and I was in China the next year. I speak Chinese, you know.
J:	Oh, really?
D:	And I speak four other languages. French, German, Spanish ...
J:	I'm sorry, I can see an old friend over there. Nice to talk to you.
D:	Oh ... and you.
J:	See you later.
D:	See you soon.` },
                        {
                            id: 1007, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec07.mp3", transcript: `1
What do you think of the music?

2
Are you from around here?

3
Is that the time?

4
Nice to talk to you.` },
                        {
                            id: 1008, title: "Recording 8", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec08.mp3", transcript: `1
M:	This is a great place.
W:	Yes, it's really good.

2
W:	Nice to talk to you
M:	You too.

3
W:	I hope we meet again.
M:	I hope so, too.

4
W:	Here's my card.
M:	Here's mine.` },
                        {
                            id: 1009, title: "Recording 9", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Unit10Rec09.mp3", transcript: `Three years ago I bought a guitar. I wanted to learn to play guitar because I can sing and I like music. I tried to learn it alone. I had a book and I practised every day. I learnt some songs, and I played guitar and sang the songs. I was happy, but then my boyfriend said I wasn't very good at it. He said I needed a teacher. So I found a teacher, and studied guitar with him. The teacher was great but it was very different because he gave me homework every week.
After four months I played guitar really well. I still play every day.` },
                    ],
                },
                {
                    id: 11,
                    title: "Consolidation",
                    recordings: [
                        { id: 1101, title: "Consolidation 3 Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con3Rec3.mp3", transcript: `Consolidation 3 Recording 3` },
                        { id: 1102, title: "Consolidation 3 Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con3Rec4.mp3", transcript: `Consolidation 3 Recording 4` },
                        { id: 1103, title: "Consolidation 4 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con4Rec1.mp3", transcript: `Consolidation 4 Recording 1` },
                        { id: 1104, title: "Consolidation 4 Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con4Rec2.mp3", transcript: `Consolidation 4 Recording 2` },
                        { id: 1105, title: "Consolidation 4 Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con4Rec3.mp3", transcript: `Consolidation 4 Recording 3` },
                        { id: 1106, title: "Consolidation 5 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con5Rec1.mp3", transcript: `Consolidation 5 Recording 1` },
                        { id: 1107, title: "Consolidation 5 Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con5Rec2.mp3", transcript: `Consolidation 5 Recording 2` },
                        { id: 1108, title: "Consolidation 5 Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/st/Con5Rec3.mp3", transcript: `Consolidation 5 Recording 3` },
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
                        { id: 20101, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec1.mp3", transcript: "Unit 1 Recording 1" },
                        { id: 20102, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec2.mp3", transcript: "Unit 1 Recording 2" },
                        { id: 20103, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec3.mp3", transcript: "Unit 1 Recording 3" },
                        { id: 20104, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec4.mp3", transcript: "Unit 1 Recording 4" },
                        { id: 20105, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec5.mp3", transcript: "Unit 1 Recording 5" },
                        { id: 20106, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec6.mp3", transcript: "Unit 1 Recording 6" },
                        { id: 20107, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit01Rec7.mp3", transcript: "Unit 1 Recording 7" },
                    ],
                },
                {
                    id: 2,
                    title: "Unit 2",
                    recordings: [
                        { id: 20201, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit02Rec1.mp3", transcript: "Unit 2 Recording 1" },
                        { id: 20202, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit02Rec2.mp3", transcript: "Unit 2 Recording 2" },
                        { id: 20203, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit02Rec3.mp3", transcript: "Unit 2 Recording 3" },
                        { id: 20204, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit02Rec4.mp3", transcript: "Unit 2 Recording 4" },
                        { id: 20205, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit02Rec5.mp3", transcript: "Unit 2 Recording 5" },
                    ],
                },
                {
                    id: 3,
                    title: "Unit 3",
                    recordings: [
                        { id: 20301, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit03Rec1.mp3", transcript: "Unit 3 Recording 1" },
                        { id: 20302, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit03Rec2.mp3", transcript: "Unit 3 Recording 2" },
                        { id: 20303, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit03Rec3.mp3", transcript: "Unit 3 Recording 3" },
                    ],
                },
                {
                    id: 4,
                    title: "Unit 4",
                    recordings: [
                        { id: 20401, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec1.mp3", transcript: "Unit 4 Recording 1" },
                        { id: 20402, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec2.mp3", transcript: "Unit 4 Recording 2" },
                        { id: 20403, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec3.mp3", transcript: "Unit 4 Recording 3" },
                        { id: 20404, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec4.mp3", transcript: "Unit 4 Recording 4" },
                        { id: 20405, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec5.mp3", transcript: "Unit 4 Recording 5" },
                        { id: 20406, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec6.mp3", transcript: "Unit 4 Recording 6" },
                        { id: 20407, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit04Rec7.mp3", transcript: "Unit 4 Recording 7" },
                    ],
                },
                {
                    id: 5,
                    title: "Unit 5",
                    recordings: [
                        { id: 20501, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit05Rec1.mp3", transcript: "Unit 5 Recording 1" },
                        { id: 20502, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit05Rec2.mp3", transcript: "Unit 5 Recording 2" },
                        { id: 20503, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit05Rec3.mp3", transcript: "Unit 5 Recording 3" },
                        { id: 20504, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit05Rec4.mp3", transcript: "Unit 5 Recording 4" },
                        { id: 20505, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit05Rec5.mp3", transcript: "Unit 5 Recording 5" },
                    ],
                },
                {
                    id: 6,
                    title: "Unit 6",
                    recordings: [
                        { id: 20601, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit06Rec1.mp3", transcript: "Unit 6 Recording 1" },
                        { id: 20602, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit06Rec2.mp3", transcript: "Unit 6 Recording 2" },
                        { id: 20603, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit06Rec3.mp3", transcript: "Unit 6 Recording 3" },
                        { id: 20604, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit06Rec4.mp3", transcript: "Unit 6 Recording 4" },
                        { id: 20605, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit06Rec5.mp3", transcript: "Unit 6 Recording 5" },
                    ],
                },
                {
                    id: 7,
                    title: "Unit 7",
                    recordings: [
                        { id: 20701, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec1.mp3", transcript: "Unit 7 Recording 1" },
                        { id: 20702, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec2.mp3", transcript: "Unit 7 Recording 2" },
                        { id: 20703, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec3.mp3", transcript: "Unit 7 Recording 3" },
                        { id: 20704, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec4.mp3", transcript: "Unit 7 Recording 4" },
                        { id: 20705, title: "Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec5.mp3", transcript: "Unit 7 Recording 5" },
                        { id: 20706, title: "Recording 6", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec6.mp3", transcript: "Unit 7 Recording 6" },
                        { id: 20707, title: "Recording 7", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit07Rec7.mp3", transcript: "Unit 7 Recording 7" },
                    ],
                },
                {
                    id: 8,
                    title: "Unit 8",
                    recordings: [
                        { id: 20801, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit08Rec1.mp3", transcript: "Unit 8 Recording 1" },
                        { id: 20802, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit08Rec2.mp3", transcript: "Unit 8 Recording 2" },
                        { id: 20803, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit08Rec3.mp3", transcript: "Unit 8 Recording 3" },
                    ],
                },
                {
                    id: 9,
                    title: "Unit 9",
                    recordings: [
                        { id: 20901, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit09Rec1.mp3", transcript: "Unit 9 Recording 1" },
                        { id: 20902, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit09Rec2.mp3", transcript: "Unit 9 Recording 2" },
                        { id: 20903, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit09Rec3.mp3", transcript: "Unit 9 Recording 3" },
                        { id: 20904, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit09Rec4.mp3", transcript: "Unit 9 Recording 4" },
                    ],
                },
                {
                    id: 10,
                    title: "Unit 10",
                    recordings: [
                        { id: 21001, title: "Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit10Rec1.mp3", transcript: "Unit 10 Recording 1" },
                        { id: 21002, title: "Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit10Rec2.mp3", transcript: "Unit 10 Recording 2" },
                        { id: 21003, title: "Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit10Rec3.mp3", transcript: "Unit 10 Recording 3" },
                        { id: 21004, title: "Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Unit10Rec4.mp3", transcript: "Unit 10 Recording 4" },
                    ],
                },
                {
                    id: 11,
                    title: "Revision",
                    recordings: [
                        { id: 21101, title: "Revision 1 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev1Rec1.mp3", transcript: "Revision 1 Recording 1" },
                        { id: 21102, title: "Revision 1 Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev1Rec2.mp3", transcript: "Revision 1 Recording 2" },
                        { id: 21103, title: "Revision 1 Recording 3", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev1Rec3.mp3", transcript: "Revision 1 Recording 3" },
                        { id: 21104, title: "Revision 1 Recording 4", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev1Rec4.mp3", transcript: "Revision 1 Recording 4" },
                        { id: 21105, title: "Revision 1 Recording 5", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev1Rec5.mp3", transcript: "Revision 1 Recording 5" },
                        { id: 21106, title: "Revision 2 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev2Rec1.mp3", transcript: "Revision 2 Recording 1" },
                        { id: 21107, title: "Revision 3 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev3Rec1.mp3", transcript: "Revision 3 Recording 1" },
                        { id: 21108, title: "Revision 3 Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev3Rec2.mp3", transcript: "Revision 3 Recording 2" },
                        { id: 21109, title: "Revision 4 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev4Rec1.mp3", transcript: "Revision 4 Recording 1" },
                        { id: 21110, title: "Revision 4 Recording 2", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev4Rec2.mp3", transcript: "Revision 4 Recording 2" },
                        { id: 21111, title: "Revision 5 Recording 1", audioSrc: "https://ebrjpgpstllvomuekyga.supabase.co/storage/v1/object/public/material/st/wk/Rev5Rec1.mp3", transcript: "Revision 5 Recording 1" },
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
                    id: 1, title: "Unit 1", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit1.mp4", downloadUrl: "#", size: "Unknown", transcript: `P = Pablo	E = Eric	M = Mizna	K = Kustaa	A = Aisha
P:	Hello, or, er, Hola from Chile. My name is Pablo, and I'm from Santiago.
Santiago is a mix of old buildings and new buildings. My job? I'm a bus driver in Santiago. In my job I speak Spanish and English.
The mountains in Chile are very beautiful. It's very cold, but I love it.
E:   Hello, my name's Eric and I'm from British Columbia in Canada. I'm a waiter in a restaurant, a restaurant on a train. It's a good job. People are very nice, very friendly. I speak English and French in my job. Canada is beautiful: the rivers, the mountains - really beautiful. I love it here.
M:	Assalamu alaikum, that's hello in my country Oman. My name is Mizna, and I'm a student at university in Muscat. I speak English and Arabic at university. Muscat is a beautiful city with many big buildings, for example, the Grand Mosque. But I am not from Muscat. I am from a small village in the countryside. It's very hot in my village, but I love it.
K:	Hello, or Hei from Finland. My name's Kustaa and I'm from Helsinki, the capital city of Finland. I'm a businessman in Helsinki. I speak English and Finnish in my work. And yes, it's very, very cold here.
The countryside around Helsinki is beautiful, and it's very good for sports - winter sports. I really love it here.
A:	Hi from Malaysia. I'm Aisha and I'm from Kuala Lumpur. KL is a big city with a lot of new buildings. I'm a shop assistant in a tourist shop. I speak English and Malay in my job.
The countryside in Malaysia is beautiful: the beaches and the sea, and the rivers. It's very hot here. I love it.` },
                {
                    id: 2, title: "Unit 2", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit2.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator
N:	It's London 2011. Today is the wedding of Prince William and Kate Middleton. Two billion people around the world watch it on TV. Thousands of people are in the streets of London. Victoria and David Beckham, friends of Prince William, are here.
Prime Minister David Cameron, and his wife Samantha, arrive at Westminster Abbey. The rich and famous are here including the singer Elton John, a great friend of Princess Diana.
Kate and her father go to Westminster Abbey. Her sister, Pippa Middleton, arrives with children of friends and family. The Royal Family arrive: first Prince William and his brother Harry.
Then their grandmother the Queen, and grandfather Prince Philip. And their father Prince Charles and his wife Camilla.
Kate arrives at the Abbey. Her sister Pippa meets her. The big moment, and a problem with the ring.
Kate and William are now husband and wife.
Thousands of people in the streets celebrate the Royal Wedding. The end of a big day for Kate and William.` },
                {
                    id: 3, title: "Unit 3", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit3.mp4", downloadUrl: "#", size: "Unknown", transcript: `F = Francesco da Mosto	H = Harkan Nayveen	M1 = Man 1 M2 = Man 2	M3 = Man 3		S = Seller	W = Woman
F:	My second day in Istanbul, and it's seven o'clock in the morning.
Opening time at the Grand Bazaar.
There are four thousand shops here, selling jewellery, pottery, spices, carpets, leather, and of course ... Turkish Delight.
Lost!
I'm meeting carpet seller, Harkan Nayveen.
F:	Ciao!
H:	Ciao, how are you?

F:	Very well.

H:	Good to see you.

F:	So I'm here to learn.

H:	Yes.

F:	I have to tell you that really I don't know anything about carpets.

H:	Yeah, no?

F:	I'm totally in your hands.

H:	Yeah, no problem, no problem. This is new. This looks old but it is not old. This is pure silk carpet.

F:	Wow.

H:	This is a real art. Like Turkish Picasso.

F:	Hello, hello, would you like to, to have a look at some carpets sir?

M1:	No, no.

F:	Carpets with silk, Turkish silk ...

M1:	No.

F:	No. Er, would you like to buy a carpet?

M2:	What?


F:	Carpet, er, tappeto. It's nice, really, come. Just to have a look, you don't have to buy it.
M3:	Don't like carpets.
F:	You don't like carpets. You have carpets at home?
M3:	No.
F:	No carpets?
M3:	No carpets.
S:	It's not that easy, not that easy.
F:	Yeah, it's a nightmare, a nightmare.
This is Turkish silk. It's very good, it's big.
W:	Three hundred dollars.
F:	Er, eight hundred.
W:	No. Six ...
F:	So, six.
W:	No, five, five hundred. No, no.
F:	Five eight fifty, five eight fifty.
H:	Francesco, you are doing very good, and are you from America?
W:	Yes.
H:	Americans are good.
W:	Yes, they are.
H:	They are friendly. As you see you can stop and talk to Americans.
F:	OK five hundred, five hundred, OK, five hundred.
W:	Alright.
F:	OK, so ...
H:	Let me, let me help. It is his first sale. He is doing very good, so we will give you a special discount, five hundred dollars ...


F:	And it's good.` },
                {
                    id: 4, title: "Unit 4", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit4.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	L = Lynn	D = Dave	S = Steve	B = Ben M = Miriam

N:	The Amish people live in Lancaster, Pennsylvania, USA. They have a traditional lifestyle, very different from other people in America. In this programme we visit an Amish family and learn about their day to day life.
Our visit takes us to the home of David and Miriam, a young husband and wife, and their five children.

L:	Good morning.

D:	Good morning.

L:	How are we?

D:	I'm good. I'm David Lapp.

L:	So nice to see you. This is Steve.

D:	Hello Steve.

S:	Good morning David. Good morning.

L:	It's a lovely day, isn't it?

D:	It is. How are you this morning?

S:	Very well.

D:	This is my young son Bennon.

L:	Hello. Good morning.

D:	Say hi Ben.
B:	Hi.
D:	We got visitors.
M:	OK! Good morning.
S:	Good morning.
L:	How are you?
M:	Fine, how about you?
L:	Good, good. It's a lovely day out there, isn't it?


M:	Yes it is.

L:	Yes.

M:	Hi Steve.

D:	This is Katie. This is our oldest daughter.

M:	Katie Lynn.

L:	Actually, it's a little, little bit dark in here. Could, could we ... ?

N:	It's dark in the house because the Amish don't use electricity. The Amish don't use modern machines: no television, radio or internet.

Family is important, and the children help their parents around the house. They cut wood together.
They collect eggs.
They travel everywhere by horse and carriage.

M:	It takes at least five minutes to get my horse out, and, er, the children.
But I like it. I always like to get out with my horse.

N:	But they also go into town and go to normal shops.
They go to the supermarket.
They eat at a fast-food restaurant.
Miriam goes to the bank and gets money.

Amish people use telephones, but not in the house, so David's phone is two minutes away, in a small building, called a shanty.

D:	This is the phone shanty. Er, the traditional Amish in Lancaster County don't have phones in their houses, so they have a phone in a shan, shanty outside somewhere.

N:	David has a building business. He works together with non-Amish workers.
He loves his work but at the end of the day, he's happiest when he's at home and his family is all together, enjoying their traditional Amish lifestyle.` },
                {
                    id: 5, title: "Unit 5", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit5.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator		K = Kids	G = Giles	G1 = Girl 1	W = Woman B1 = Boy 1	G2 = Girl 2		B2 = Boy 2	B3 = Boy 3

N:   What do you think about children and food? Do kids like healthy food?
Do they snack too much?

Most parents say 'yes.' It's a big problem.

So, how can we change kids' snacking habits?

In this experiment, you need: one school, twenty children, and two snacks, mangoes and raisins. The children like raisins and mangoes the same.

And then we say, 'No raisins!' Let's watch the experiment.

Now we go to the classroom. We put mangoes and raisins on the table for snack time.

This is the experiment: At the first whistle, it's mango time. The children can eat the mangoes but NO raisins. After that, at the second whistle, the children can eat the raisins.

Remember, the kids like mangoes and raisins the same. The first whistle: It's mango time! But no raisins!
Now the second whistle: the raisin whistle.

K:   Raisins!

K:   I've got a thousand.

K:  I've got a thousand and one hundred. K:  I've got a thousand and two hundred. K:  I've got five hundred and one.
N:   It's day one and the children want the raisins.
It's day two. And it's mango time. Watch Giles.
G:	No you can't!
Don't take the raisins.

N:	After that, it's raisin time.

Poor Giles.
Day three, day four, day five... Now raisins are the favourite. On day ten, the kids are raisin crazy. They're animals!
After ten days, we ask the kids: Which snack do you like more?

G1:	I like mango about that much.

W:	And raisins?

G1:	Um, raisins that much.

B1:	The raisins.

G2:	Raisins.

B2:	Raisins.

B3:	Raisins.

W:	How much do you like raisins?

N:	Then we ask all the children together. Which is your favourite snack?

K:	Raisins!

N:	So, to change children's snacking habits, don't say no. Say no and children want the snacks more.` },
                {
                    id: 6, title: "Unit 6", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit6.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	B = Boy	M = Man	W = Woman
N:  India, it's a country of millions of different people, colours and sounds. Every morning in India, millions of people travel to work or to school.

B:  I get up every morning at five o'clock and go to school by train. I like it because I can see a lot of places and people from the train. There are a lot of people on the train. It's very crowded.

N:	The Indian train system is over a hundred years old. It goes to hundreds of places in India, and it's a very popular way to travel. On the roads people and animals walk everywhere.
Hundreds of people use bikes and rickshaws.

M:	I live in Delhi, and I go to work by bike every day. There are a lot of bikes on the road. It's sometimes very slow.

N:	A motorbike is a good way to travel around. You often see three or four people from a family on one motorbike.
M:	Motorbikes are great. They're fast, but they're often dangerous. There are sometimes bad accidents with lorries and motorbikes.

N:	And then there are tuk-tuks. Tuks-tuks are very popular, but they are also very noisy. Finally, taxis go everywhere in the cities.

W:	I travel to Mumbai on business a lot. In Mumbai I usually travel by taxi. It's fast and it's safe, but taxis are expensive.

N:	For a visitor, the different types of transport and the millions of people can be too much, but it's all part of the many faces of India.` },
                {
                    id: 7, title: "Unit 7", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit7.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator
N:	2010, near Copiapó, Chile. The San José Mine. Thirty-three men.
Sixty-nine days. This is their story.
August the fifth, 2010. It was two o'clock in the afternoon. Thirty-three miners were underground, seven hundred metres underground. There was a bad accident in the mine. Were the men dead or alive?
Workers started to drill down. They listened to microphones, but nothing.
August the twenty-second, 2010, day seventeen.
Finally, there was a note. It was from the miners: 'We are well in the shelter, the thirty-three.' The men were safe. The rescue wasn't easy, the drills worked day and night.
The miners worked to keep healthy and positive. The miners' families watched and waited. The world watched with them.
October the twelfth, 2010, day sixty-eight.
The tunnel was finished. The rescue started. It was eighteen minutes from the mine to the surface.
At twenty past eleven at night, the first man arrived to meet his family and friends.
Then, one by one, the miners travelled to the surface. October the thirteenth, 2010, day sixty-nine.
Twenty-four hours later, the last man arrived. He was the boss, Luis Urzúa. After sixty-nine days, the miners were free.` },
                {
                    id: 8, title: "Unit 8", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit8.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	CB = Carol Beer	H = Husband	W = Wife
N:	Spain is very popular for tourists from Britain. Here in Majorca, Carol Beer is the friendly tour guide for Sunsearchers Holidays.
H:	Sunsearchers. Ah, this must be us, dear.
W:	Morning.
H:	Morning.
CB:	Hello my name is Carol. I am your rep. Welcome to Spain. If you look to your left, you'll see Spain. If you look to your right, you'll see Spain. Now I'm here to make sure your holiday is fun, fun, fun. Fun. Any questions or problems, come to me.

H:	Excuse me!
W:	Ow.
H:	Excuse me!
CB:	Yes, old man?
H:	Sorry, sorry, er, my wife's feeling rather nauseous. Do you think it would be possible just to stop the coach for a moment so she can get out and get some air?

CB:	Gonzalez, ¿puedes parar el bus?
H:	Thank you.
Thank you, excuse me. OK, alright.
CB:	Gonzalez, vamos.
H:	OK, yeah? It must be something you had on the plane or ...
W:	My stomach!
H:	Hey, hey, hey! Hey, hey! It's alright.` },
                {
                    id: 9, title: "Unit 9", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit9.mp4", downloadUrl: "#", size: "Unknown", transcript: `N = Narrator	M = Maike	W1 = Woman 1	W2 = Woman 2

M:	I've got a car coffee machine, baby carrier, ice skates, plates and cups, power tools. Stuff like this.

N:	This shop in Berlin is different from other shops. Here you don't buy things. You borrow them. And it doesn't cost you any money. You only need to be a member.

How do you become a member? That's free too. You bring one item to the shop, something that other members can borrow. Then you are a member.

M:	So each member has to bring an item of their own to the shop, and that's their membership fee.

W1:	Today I would like to have a helmet for my child because I'm getting a children's seat for the, for the bike.

N:	When you're a member, you come in and borrow something. They write it down in a notebook, and you say how long you want to borrow it. You can borrow for one day, or one week or more.

W1:	It's a great idea because I have so many things at home that I don't need, and I would love to bring them and get something that I need in return.

W2:  I probably make a cake once a year. It's coming and just getting a mixer for the day. It's genius. I would love to see this in places like Chicago.

N:	The people in the shop want to see borrowing shops in other cities around the world. So next time you need a power tool, or a cart or a bike, you can borrow one - for free.` },
                {
                    id: 10, title: "Unit 10", videoUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/dvd/sta/unit10.mp4", downloadUrl: "#", size: "Unknown", transcript: `Miranda tries a French class
M= Miranda	S= Stevie	MC = Mr Clayton
M:	I don't like school. It's freaking me out. Don't run in the corridor, pull your skirt down.
What is this?

S:	Oh wow! He's lovely! Cute smile.

M:	Oh, it's him! Stevie, that's Mr Clayton, my old French teacher.

S:	No way.

M:	Right, I'm going to go before he can see me.
I'm stuck in the chair.
Stevie ... I'm stuck in the chair!

S:	It's about to start.

MC:	Bonjour la classe.
Miranda?

M:	Good evening. Bonsoir.

Miranda tries a new job M= Miranda
M:	OK, I can do this ... deep breath.
Oh ... oh.
 Hi, morning ... just got a very hot leg! Yo!

Miranda tries a diet club
M= Miranda	W = Woman	G = Group
W:	Gather. Gather please. That's it. Gather please. So, which section, to the left or the right, looks the most	delicious?
G:	To the left.
W:	No, try again.
G:	To the left.
M:	I think we're always going to say to the left, to the left tell you for why it's got pies on it.
W:	Look, I am just trying to help you help yourself

M:	Say what?
W:	Help yourself
M:	Thank you very much. It looks lovely.
W:	No, not to the buffet! Sit down!


Miranda tries a new Japanese restaurant M= Miranda	W = Woman
M:	No, I'm stuck. My trinity necklace.
W:	Cindy's on the floor.
M:	My trinity necklace.
M:	I'm stuck. Actually sorry, sorry. OK ...
W:	Just un, just undo it at the back.
M:	I can't. There's too much down the hole. So sorry, sorry. sorry. Hello, afternoon. I've unhooked, I've unhooked, sorry about this, sorry, sorry. Sorry about this. Can I? I mean whilst I'm here, OK. Hello again.
Right, where were we?
W:	Leaving.
M:	Quick!` },
            ],
        },
        {
            id: "books",
            name: "Books",
            type: "books",
            icon: "📚",
            books: [
                { id: 1, title: "Student's Book", downloadUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/pdf/sta/Speakout%20Starter%20Students_Book%202nd.pdf", format: "PDF" },
                { id: 2, title: "Workbook", downloadUrl: "https://pub-7ab0a901ed9f4c42b823e381568ed0fa.r2.dev/pdf/sta/Workbook_with_key.pdf", format: "PDF" },
            ],
        },
    ],
};
