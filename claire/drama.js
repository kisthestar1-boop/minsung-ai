// 이야기 시간: 선생님이 겪는 일을 영상통화로 이어 가는 짧은 연속극. 내가 영어로 말해야 다음이 나온다. 꾸며 낸 이야기다
// @ 화 제목|지금까지(한국말)|첫마디=뜻
// 묻는 말|뜻|내가 할 말(한국말 안내)|그림이나 글|틀|보기|보기 뜻|꼭 들려야 하는 낱말(하나면 됨, *는 아무 말이나)|열쇠말>받는 말=뜻 ;; … ;; 그 밖의 받는 말=뜻
// ! 끝마디=뜻|다음 이야기 한 줄
(function (window) {
  const A = `
@ 가방이 바뀌었어요|선생님은 뉴욕에 사는 친구예요. 공항에서 급하게 영상통화가 왔어요.|Hello? I'm at the airport!=여보세요? 나 지금 공항이에요!
I have the wrong bag! Can you help me?|가방이 바뀌었어요! 도와줄 수 있어요?|도와주겠다고 말해 주세요||Yes, I can ___.|Yes, I can help you.|네, 도와줄 수 있어요.|yes,yeah,sure,ok,okay,help,course,can,no|no,can't,cannot>Oh, please! I need a friend.=오, 제발요! 친구가 필요해요. ;; Thank you! You are the best.=고마워요! 최고예요.
I'm opening the bag now. Look! What is this?|지금 가방을 열고 있어요. 봐요! 이게 뭐죠?|그림을 보고 무엇인지 알려 주세요|🗝️|It's a ___.|It's a key.|열쇠예요.|key,keys|Yes, a key! It looks very old.=맞아요, 열쇠! 아주 오래돼 보여요.
There is one more thing. What is it?|하나가 더 있어요. 이건 뭐예요?|색깔까지 말하면 더 좋아요|📕|It's a ___.|It's a red book.|빨간 책이에요.|book,red|red>A red book! There is something in it.=빨간 책이군요! 안에 뭔가 있어요. ;; Yes, a book! There is something in it.=맞아요, 책! 안에 뭔가 있어요.
Should I open the book?|책을 펼쳐 볼까요?|펼칠지 말지 정해 주세요||Yes, ___. / No, ___.|Yes, open it.|네, 펼쳐 보세요.|yes,yeah,open,sure,ok,okay,no,don't,not,look|no,don't,not>Hmm, but I really want to look. Sorry!=음, 그래도 정말 보고 싶어요. 미안해요! ;; Okay, I'm opening it.=좋아요, 펼칠게요.
! Oh my! There is a name in the book. It's your name!=세상에! 책에 이름이 있어요. 바로 당신 이름이에요!|모르는 가방 속 책에 왜 내 이름이 있을까요?
@ 책 속의 내 이름|공항에서 바뀐 가방 속 빨간 책에 내 이름이 적혀 있었어요.|I can't believe it. Your name is in the red book!=믿을 수가 없어요. 빨간 책에 당신 이름이 있어요!
Is this your book?|이거 당신 책이에요?|내 책인지 아닌지 말해 주세요||No, it's not ___.|No, it's not my book.|아니요, 제 책이 아니에요.|no,not,yes,yeah,my,mine,isn't|no,not,isn't>No? Then who wrote your name?=아니라고요? 그럼 누가 당신 이름을 썼을까요? ;; Really? But this bag is not yours!=정말요? 하지만 이 가방은 당신 것이 아니잖아요!
There is a photo in the book. Who is in it?|책 안에 사진이 있어요. 누가 있어요?|사진 속 사람을 말해 주세요|👵|It's an ___.|It's an old woman.|할머니예요.|woman,women,grandma,grandmother,lady,old,granny|An old woman. She has a kind smile.=할머니군요. 웃는 얼굴이 다정해요.
What is she holding?|무엇을 안고 있어요?|무슨 동물인지 말해 주세요|🐈|She is holding a ___.|She is holding a cat.|고양이를 안고 있어요.|cat,cats,kitty|A cat! It's so cute.=고양이! 정말 귀여워요.
Do you know her?|아는 사람이에요?|아는지 모르는지 말해 주세요||No, I don't ___.|No, I don't know her.|아니요, 모르는 분이에요.|no,not,don't,yes,yeah,know,do|no,not,don't>Me neither. I want to find her.=나도 몰라요. 이분을 찾고 싶어요. ;; You do? Then we must find her!=안다고요? 그럼 꼭 찾아야겠네요!
! Wait. My phone is ringing. It's a number from Korea!=잠깐만요. 전화가 울려요. 한국에서 온 번호예요!|한국에서 누가 전화했을까요?
@ 한국에서 온 전화|책 속 할머니를 찾기로 했는데, 갑자기 한국 번호로 전화가 왔어요.|My phone is still ringing!=전화가 아직도 울리고 있어요!
I'm nervous. What should I say first?|떨려요. 처음에 뭐라고 말하죠?|전화 받을 때 하는 말을 알려 주세요||Say ___.|Say hello.|안녕하세요 하고 말해요.|hello,hi,hey|Okay. Hello? Oh! She is speaking Korean!=알겠어요. 여보세요? 어! 한국말을 하고 있어요!
I don't speak Korean. Do you speak Korean?|나는 한국말을 못 해요. 한국말 할 줄 알아요?|할 수 있다고 말해 주세요||Yes, I ___.|Yes, I speak Korean.|네, 한국말을 해요.|yes,yeah,speak,can,do,korean,no|no>I think you do! Please help me.=할 줄 아는 것 같은데요! 도와줘요. ;; Great! Please talk to her for me.=잘됐어요! 대신 이야기해 주세요.
What did she say?|뭐라고 했어요?|할머니: “세 시에 오세요.”|🕒|Come at ___.|Come at three.|세 시에 오세요.|three,3|Three o'clock! Okay.=세 시! 알겠어요.
Where should I go?|어디로 가야 해요?|그림이 있는 곳으로 가라고 말해 주세요|☕|Go to the ___.|Go to the cafe.|카페로 가세요.|cafe,coffee,café|The cafe! I know that place.=카페! 거기 알아요.
! I'm at the cafe now. But the old woman isn't here. A man is looking at me!=지금 카페예요. 그런데 할머니가 없어요. 어떤 남자가 나를 보고 있어요!|카페에서 기다리던 남자는 누구일까요?
@ 카페의 남자|세 시에 카페로 갔더니 할머니는 없고, 모르는 남자가 이쪽을 보고 있었어요.|Please don't hang up. Stay on the phone with me.=끊지 말아요. 나랑 계속 통화해 줘요.
The man is coming to me. What should I do?|남자가 나한테 와요. 어떻게 하죠?|앉아 있을지 나갈지 정해 주세요||___ down. / Go ___.|Sit down.|앉아 있어요.|sit,stay,wait,go,run,leave,out,talk,say,hello,hi|go,run,leave,out>I can't run. He is too close!=도망갈 수 없어요. 너무 가까이 왔어요! ;; Okay. I'm staying here.=알겠어요. 여기 있을게요.
He gave me something. Can you see it?|나한테 뭔가 줬어요. 보여요?|무엇인지 말해 주세요|✉️|It's a ___.|It's a letter.|편지예요.|letter,envelope,mail,card|A letter! My hands are shaking.=편지! 손이 떨려요.
Can you read it for me?|대신 읽어 줄래요?|편지: “7번 버스를 타세요.”|🚌 7|Take bus number ___.|Take bus number seven.|7번 버스를 타세요.|seven,7,bus|Bus number seven. Got it!=7번 버스. 알았어요!
What time is the bus?|버스는 몇 시예요?|시계를 보고 말해 주세요|🕓|At ___ o'clock.|At four o'clock.|네 시예요.|four,4|Four o'clock? That's now! I have to run!=네 시요? 지금이잖아요! 뛰어야겠어요!
! I'm on the bus. And guess what? The man is on the bus, too!=버스에 탔어요. 그런데 있잖아요. 그 남자도 탔어요!|남자는 왜 따라왔을까요?
@ 7번 버스|편지에 적힌 7번 버스에 탔더니, 카페의 그 남자도 버스에 타고 있었어요.|He is sitting behind me. He has a blue bag.=내 뒤에 앉아 있어요. 파란 가방을 들고 있어요.
My bag is blue, too! What should I do?|내 가방도 파란색이에요! 어떻게 하죠?|물어보라고 말해 주세요||Ask ___.|Ask him.|그 사람한테 물어봐요.|ask,talk,say,tell,look,check|Okay. Excuse me, sir! Oh, he is smiling at me.=알겠어요. 저기요! 어, 나를 보고 웃어요.
He says, guess my job. What does he do?|직업을 맞혀 보래요. 무슨 일을 할까요?|그림을 보고 직업을 말해 주세요|👨‍🍳|He is a ___.|He is a cook.|요리사예요.|cook,chef,baker|Yes! He is a cook. He has a small restaurant.=맞아요! 요리사래요. 작은 식당을 한대요.
He made something for me. What is it?|나한테 주려고 뭘 만들었대요. 이게 뭐예요?|무엇인지 말해 주세요|🍪|It's a ___.|It's a cookie.|쿠키예요.|cookie,cookies,biscuit|A cookie! It smells so good.=쿠키! 냄새가 정말 좋아요.
Should I eat it?|먹어도 될까요?|먹을지 말지 정해 주세요||Yes, ___. / No, ___.|Yes, try it.|네, 먹어 봐요.|yes,yeah,sure,try,eat,ok,okay,no,don't,not|no,don't,not>You're right. I don't know him.=맞아요. 모르는 사람이잖아요. ;; Mmm! It's delicious!=음! 맛있어요!
! He says the old woman is his mother. And she is waiting for you!=할머니가 자기 어머니래요. 그리고 당신을 기다리고 있대요!|할머니는 왜 나를 기다릴까요?
@ 할머니의 집|버스의 남자는 할머니의 아들이었어요. 할머니가 나를 기다린다고 해요.|We are at her house now. It's a pretty house!=지금 할머니 집에 왔어요. 예쁜 집이에요!
What color is the door?|문이 무슨 색이에요?|문 색깔을 말해 주세요|🚪|It's ___.|It's brown.|갈색이에요.|brown,wood,orange|Brown! I like this door. I'm going in.=갈색! 이 문 마음에 들어요. 들어갈게요.
Look at all the cats! How many are there?|고양이들 좀 봐요! 몇 마리예요?|세어서 말해 주세요|🐈🐈🐈|There are ___ cats.|There are three cats.|세 마리예요.|three,3|Three cats! One is sleeping on my bag.=세 마리! 한 마리는 내 가방 위에서 자요.
I'm so hungry. What is on the table?|배고파요. 탁자에 뭐가 있어요?|보이는 것을 말해 주세요|🍎 🍞|There is ___.|There is an apple and some bread.|사과와 빵이 있어요.|apple,bread,apples|Yum! She says I can eat it.=맛있겠다! 먹어도 된대요.
She wants to cook for you. What food do you like?|당신한테 요리를 해 주고 싶대요. 무슨 음식을 좋아해요?|좋아하는 음식을 말해 주세요||I like ___.|I like noodles.|저는 국수를 좋아해요.|*|She can make that! She is very happy.=그거 만들 수 있대요! 아주 좋아하세요.
! Good news! My blue bag is here. Bad news! It's empty!=좋은 소식! 내 파란 가방이 여기 있어요. 나쁜 소식! 텅 비었어요!|가방 속 물건은 누가 가져갔을까요?
@ 텅 빈 가방|할머니 집에서 내 파란 가방을 찾았는데, 안이 텅 비어 있었어요.|My bag is empty. Someone took my things!=가방이 비었어요. 누가 내 물건을 가져갔어요!
Look at this picture of my bag. What was in it?|예전 가방 사진을 봐요. 뭐가 들어 있었죠?|사진 속 물건을 말해 주세요|📷|A ___.|A camera.|카메라요.|camera|Yes, my camera! Where is it now?=맞아요, 내 카메라! 지금 어디 있죠?
I hear something! What do you see?|무슨 소리가 나요! 뭐가 보여요?|보이는 것을 말해 주세요|🐈|I see a ___.|I see a cat.|고양이가 보여요.|cat,cats|A cat! It has something in its mouth.=고양이! 입에 뭘 물고 있어요.
Where did the cat go?|고양이가 어디로 갔어요?|침대 밑으로 갔다고 알려 주세요|🛏️|Under the ___.|Under the bed.|침대 밑으로요.|bed,under|Under the bed! Let me look.=침대 밑! 한번 볼게요.
It's so dark here. What do I need?|너무 어두워요. 뭐가 필요하죠?|필요한 물건을 말해 주세요|🔦|You need a ___.|You need a light.|불빛이 필요해요.|light,flashlight,lamp,torch,phone|Good idea! Now I can see.=좋은 생각이에요! 이제 보여요.
! I found my camera! But there is a new photo on it. And the date is tomorrow!=카메라를 찾았어요! 그런데 새 사진이 있어요. 날짜가 내일이에요!|내일 찍은 사진이라니, 어떻게 된 일일까요?
@ 내일 찍은 사진|고양이가 물고 간 카메라에는 날짜가 내일인 사진이 들어 있었어요.|How can a photo be from tomorrow?=어떻게 내일 찍은 사진이 있죠?
It's Monday here in New York. What day is it in Korea?|여기 뉴욕은 월요일이에요. 한국은 무슨 요일이에요?|이야기 속 한국 달력을 보고 말해 주세요|📅 화요일|It's ___.|It's Tuesday.|화요일이에요.|tuesday,choose,two|Tuesday? Oh! Korea is one day ahead!=화요일요? 아! 한국이 하루 빠르군요!
So this camera was in Korea! Is that right?|그럼 이 카메라가 한국에 있었던 거네요! 맞죠?|그런 것 같다고 말해 주세요||Yes, I ___ so.|Yes, I think so.|네, 그런 것 같아요.|yes,yeah,think,right,maybe,sure,no|no>Hmm. But the clock is on Korean time!=음, 하지만 시계가 한국 시간인걸요! ;; I think so, too. Someone in Korea took this photo.=나도요. 한국에 있는 누군가가 찍었어요.
There is a boy in the photo. What is he wearing?|사진에 남자아이가 있어요. 뭘 쓰고 있어요?|아이가 쓴 것을 말해 주세요|👦 🧢|He is wearing a ___.|He is wearing a cap.|모자를 쓰고 있어요.|cap,hat|A cap. And he looks about ten years old.=모자요. 열 살쯤 돼 보여요.
What is he holding?|손에 뭘 들고 있어요?|어디서 본 물건이에요|📕|He is holding a ___.|He is holding a red book.|빨간 책을 들고 있어요.|book,red|The red book! So it's his book!=빨간 책! 그럼 그 아이 책이었군요!
! The old woman is crying. She says that boy is her grandson.=할머니가 울고 있어요. 그 아이가 손자래요.|할머니와 손자는 왜 떨어져 있을까요?
@ 할머니의 손자|사진 속 아이는 할머니의 손자였어요. 할머니가 울기 시작했어요.|She is still crying. I want to help her.=아직도 우세요. 도와드리고 싶어요.
What should I say to her?|뭐라고 말해야 할까요?|괜찮으시냐고 물어보게 해 주세요||Are you ___?|Are you okay?|괜찮으세요?|okay,ok,alright,sorry,worry,cry,fine,right|I said it. She says thank you.=그렇게 말했어요. 고맙다고 하세요.
Her grandson lives in Korea. Is Korea far from here?|손자는 한국에 살아요. 한국은 여기서 멀어요?|멀다고 말해 주세요||Yes, it's ___.|Yes, it's very far.|네, 아주 멀어요.|yes,yeah,far,long,no|no>By phone, it's not far. You're right!=전화로는 멀지 않죠. 맞아요! ;; I know. She can't see him often.=그렇죠. 자주 볼 수가 없대요.
There is a note in Korean. What does it say?|한국말 쪽지가 있어요. 뭐라고 적혀 있어요?|쪽지: “할머니, 보고 싶어요.”|💌|Grandma, I ___ you.|Grandma, I miss you.|할머니, 보고 싶어요.|miss,missed|I miss you. Oh, that's so sweet.=보고 싶어요. 아, 정말 따뜻해요.
She wants to write back. What should she say?|답장을 쓰고 싶대요. 뭐라고 쓰면 좋을까요?|사랑한다는 말을 알려 주세요||I ___ you.|I love you too.|나도 사랑해.|love,miss,happy,you|She is writing it now. She is smiling again!=지금 쓰고 있어요. 다시 웃으세요!
! Wait! Why was your name in his book? She knows the answer!=잠깐! 왜 책에 당신 이름이 있었죠? 할머니가 답을 안대요!|드디어 내 이름의 비밀이 밝혀져요.
@ 내 이름의 비밀|손자의 책에 왜 내 이름이 있었는지, 할머니가 알고 있다고 해요.|Are you ready? She is telling me the secret!=준비됐어요? 비밀을 말해 주고 있어요!
He made a list of good friends. Are you a good friend?|손자가 좋은 친구 목록을 만들었대요. 당신은 좋은 친구예요?|그렇다고 말해 주세요||Yes, I ___.|Yes, I am.|네, 그래요.|yes,yeah,am,sure,good,no,try|no>I don't think so. You are helping us now!=아닌 것 같은데요. 지금 우리를 돕고 있잖아요! ;; I know you are! You are helping us now.=그럴 줄 알았어요! 지금도 우리를 돕고 있잖아요.
He wants to call you. What time is good?|당신한테 전화하고 싶대요. 몇 시가 좋아요?|좋은 시간을 말해 주세요||___ is good.|Seven is good.|일곱 시가 좋아요.|*|Okay! I'll tell him.=알겠어요! 전해 줄게요.
He is very shy. What can you ask him first?|아이가 수줍음이 많아요. 처음에 뭘 물어볼 거예요?|이름을 물어보는 말을 해 보세요||What's ___?|What's your name?|이름이 뭐예요?|name,how,hi,hello,what,like,are,do,old|That's a good question. He will like it.=좋은 질문이에요. 좋아할 거예요.
He likes games. What do you like?|아이는 게임을 좋아해요. 당신은 뭘 좋아해요?|좋아하는 것을 말해 주세요||I like ___.|I like music.|저는 음악을 좋아해요.|*|He likes that, too! You two will be good friends.=그것도 좋아한대요! 둘이 좋은 친구가 되겠어요.
! Oh, we forgot one thing. The old key! What does it open?=아, 하나를 잊었어요. 오래된 열쇠! 이걸로 뭘 열죠?|오래된 열쇠는 무엇을 여는 걸까요?
@ 오래된 열쇠|내 이름의 비밀은 풀렸지만, 가방 속 오래된 열쇠가 남아 있어요.|I have the old key in my hand.=손에 오래된 열쇠를 들고 있어요.
Look around the room. What should I open?|방을 둘러봐요. 뭘 열어 볼까요?|하나를 골라 말해 주세요|🚪 📦|Open the ___.|Open the box.|상자를 열어요.|box,door,both|door>The door is already open. Oh, the box has a lock!=문은 벌써 열려 있어요. 아, 상자에 자물쇠가 있어요! ;; Yes! The box has a lock!=맞아요! 상자에 자물쇠가 있어요!
The key is stuck! What should I do?|열쇠가 안 돌아가요! 어떻게 하죠?|다시 해 보라고 말해 주세요||Try ___.|Try again.|다시 해 봐요.|again,try,push,turn,pull,more,slow,slowly|One more time. It's open!=한 번 더. 열렸어요!
What is in the box?|상자에 뭐가 있어요?|보이는 것을 말해 주세요|💍|It's a ___.|It's a ring.|반지예요.|ring|A ring! It's her wedding ring!=반지! 할머니의 결혼반지예요!
She lost it twenty years ago. How does she feel now?|20년 전에 잃어버린 거래요. 지금 기분이 어떠실까요?|기쁠 거라고 말해 주세요||She is ___.|She is very happy.|아주 기뻐요.|happy,good,great,glad,cry,sad,excited|Yes! She is dancing with the cats!=맞아요! 고양이들하고 춤추고 있어요!
! There is one more thing in the box. A plane ticket to Seoul!=상자에 하나가 더 있어요. 서울로 가는 비행기 표예요!|서울행 비행기 표는 누구 것일까요?
@ 서울로 가는 비행기|상자 안에는 잃어버린 반지와 서울로 가는 비행기 표가 있었어요.|Today is a big day. We are at the airport again!=오늘은 특별한 날이에요. 다시 공항에 왔어요!
Who is the ticket for? What do you think?|표는 누구 것일까요? 어떻게 생각해요?|할머니 것이라고 말해 주세요||It's for ___.|It's for the grandmother.|할머니 거예요.|grandmother,grandma,her,she,woman,lady,old,you,me|you>For me? No, no. It's for her!=내 거요? 아니에요. 할머니 거예요! ;; Yes! She is going to see her grandson!=맞아요! 손자를 만나러 가세요!
It's cold in Seoul. What should she wear?|서울은 추워요. 뭘 입어야 할까요?|그림에 있는 옷을 말해 주세요|🧥|She should wear a ___.|She should wear a coat.|코트를 입어야 해요.|coat,jacket,clothes,warm|A warm coat. Okay, she has one!=따뜻한 코트. 네, 있으시대요!
She is a little scared. Please say something nice.|조금 겁이 나신대요. 좋은 말 한마디 해 주세요.|여행 잘 다녀오시라고 말해 주세요||Have a good ___.|Have a good trip.|여행 잘 다녀오세요.|good,nice,trip,safe,worry,fun,enjoy,great,okay,fine|She heard you! She is not scared now.=들으셨어요! 이제 안 무섭대요.
Look! The boy is running to her. How do you feel?|봐요! 아이가 할머니한테 뛰어와요. 기분이 어때요?|내 기분을 말해 주세요||I'm ___.|I'm so happy.|정말 기뻐요.|*|Me too. This is the best day.=나도요. 최고의 날이에요.
! You helped them, and you did it in English! Thank you, my friend.=당신이 도왔어요. 그것도 영어로요! 고마워요, 친구.|끝. 다음부터는 새 이야기가 시작돼요.`;
  const B = `
@ 707호 손님|선생님은 호텔에서 밤에 일하는 친구예요. 새벽에 영상통화가 왔어요.|Hey, sorry to call so late. Something strange just happened at my hotel.=밤늦게 미안해요. 호텔에서 방금 이상한 일이 생겼어요.
The guest in room 707 is gone, but the door is locked from the inside. What do you think happened?|707호 손님이 사라졌는데 문은 안에서 잠겨 있어요. 무슨 일이 있었을까요?|무슨 일이 있었을지 짐작해 말해 주세요||Maybe he ___.|Maybe he left through the window.|창문으로 나갔을지도 몰라요.|*|window>The window? But it's on the seventh floor!=창문요? 하지만 7층인걸요! ;; hiding,hide,hid,inside,still>You mean he's still in there? Now I'm scared.=아직 안에 있다고요? 이제 무서워요. ;; Hmm, that's possible. I didn't think of that.=음, 그럴 수도 있겠네요. 그 생각은 못 했어요.
Should I call the police now, or wait until morning?|지금 경찰을 부를까요, 아침까지 기다릴까요?|하나를 고르고 권해 주세요||I think you should ___.|I think you should call the police.|경찰을 부르는 게 좋겠어요.|police,call,wait,morning,now,should|wait,morning>Okay, but I can't just sit here all night.=알겠어요. 그런데 밤새 앉아만 있을 수는 없어요. ;; You're right, but my boss told me not to.=맞아요. 그런데 사장님이 부르지 말랬어요.
I'm going into the room. What should I look for?|방에 들어갈게요. 뭘 찾아봐야 할까요?|무엇을 찾아볼지 말해 주세요||Look for his ___.|Look for his passport.|여권을 찾아봐요.|*|passport>His passport is still here. So he can't go far!=여권이 그대로 있어요. 그럼 멀리 못 갔겠네요! ;; phone>His phone is gone. But his passport is here!=전화기는 없어요. 그런데 여권은 있어요! ;; Good idea. Wait, his passport is still here!=좋은 생각이에요. 잠깐, 여권이 그대로 있어요!
There are two coffee cups on the table. What does that mean?|탁자에 커피잔이 두 개 있어요. 무슨 뜻일까요?|잔이 두 개인 까닭을 말해 주세요|☕☕|Someone was ___.|Someone was with him.|누군가 함께 있었어요.|someone,somebody,two,with,friend,person,visitor,guest,people,not alone,another|Right. He wasn't alone.=맞아요. 혼자가 아니었어요.
! One of the cups is still warm. Somebody was here five minutes ago!=잔 하나가 아직 따뜻해요. 5분 전까지 누가 있었어요!|5분 전까지 방에 있던 사람은 누구일까요?
@ 따뜻한 커피잔|사라진 707호 손님의 방에 커피잔이 둘. 하나는 아직 따뜻했어요.|I'm still in room 707. I don't want to stay here alone.=아직 707호예요. 혼자 있기 싫어요.
Somebody could still be in this hotel. Where would you hide?|누군가 아직 호텔에 있을지 몰라요. 당신이라면 어디 숨겠어요?|숨을 만한 곳을 말해 주세요||I would hide in ___.|I would hide in the laundry room.|저라면 세탁실에 숨겠어요.|*|Good thinking. I'll check there later.=좋은 생각이에요. 나중에 거기도 볼게요.
I hear footsteps in the hallway! Should I open the door or stay quiet?|복도에서 발소리가 나요! 문을 열까요, 조용히 있을까요?|하나를 골라 말해 주세요||You should ___.|You should stay quiet.|조용히 있는 게 좋겠어요.|open,quiet,stay,door,silent,wait|open>Okay, I'm opening it. One, two, three!=알겠어요, 열게요. 하나, 둘, 셋! ;; Shh. Oh no, she's opening the door!=쉿. 어떡해, 그 사람이 문을 열어요!
It's a woman. She says she's a cleaner. Would you believe her at two in the morning?|여자예요. 청소하는 사람이래요. 새벽 두 시인데 믿겠어요?|믿을지 말지, 까닭도 말하면 좋아요||No, because ___.|No, because it's too late to clean.|아니요, 청소하기에는 너무 늦었어요.|*|yes>You're nicer than me. I don't believe her.=나보다 착하네요. 나는 안 믿어요. ;; I don't believe her, either.=나도 안 믿어요.
What should I ask her?|뭐라고 물어볼까요?|물어볼 말을 영어로 해 보세요||Why are you ___?|Why are you here so late?|왜 이렇게 늦게 여기 있어요?|why,who,what,where,when,how,do,did,are,is,can|Good question. She looks nervous now.=좋은 질문이에요. 당황한 것 같아요.
! She didn't answer. She gave me a note and ran. It says, don't trust the manager!=대답을 안 했어요. 쪽지를 주고 뛰어갔어요. 지배인을 믿지 말래요!|지배인을 믿지 말라는 쪽지, 진짜일까요?
@ 지배인을 믿지 마세요|수상한 청소 직원이 쪽지를 남겼어요. “지배인을 믿지 마세요.”|I keep reading this note. The manager is my boss!=이 쪽지를 자꾸 읽게 돼요. 지배인은 내 상사거든요!
He's always been kind to me. Would you trust him?|나한테 늘 잘해 줬어요. 당신이라면 믿겠어요?|믿을지 말지 말해 주세요||I would ___.|I wouldn't trust him yet.|저라면 아직 믿지 않겠어요.|*|yes>I want to trust him, too. But I'm not sure.=나도 믿고 싶어요. 그런데 잘 모르겠어요. ;; You're right. I have to be careful.=맞아요. 조심해야겠어요.
He's calling me right now! Should I tell him about the note?|지금 전화가 와요! 쪽지 이야기를 할까요?|말할지 말지 정해 주세요||No, don't ___.|No, don't tell him anything.|아니요, 아무 말도 하지 마세요.|no,not,don't,yes,tell,should,shouldn't|no,not,don't,shouldn't>Okay. I'll keep it a secret.=알겠어요. 비밀로 할게요. ;; Hmm, I'm too scared to tell him.=음, 무서워서 말을 못 하겠어요.
He asked why I'm on the seventh floor. Quick, give me an excuse!|왜 7층에 있느냐고 물어요. 빨리, 핑계 하나만요!|그럴듯한 핑계를 말해 주세요||Say that ___.|Say that a guest asked for a towel.|손님이 수건을 달라고 했다고 해요.|*|He believed me! You're good at this.=믿었어요! 소질 있네요.
He sounded nervous, though. Why would he be nervous?|그런데 불안한 목소리였어요. 왜 그럴까요?|까닭을 짐작해 말해 주세요||Maybe he ___.|Maybe he is hiding something.|뭔가 숨기고 있을지도 몰라요.|*|That's exactly what I was thinking.=나도 딱 그 생각을 했어요.
! I just checked the computer. There is no guest in room 707. No name at all!=방금 컴퓨터를 봤어요. 707호에는 손님이 없대요. 이름조차 없어요!|기록에서 사라진 손님은 누구일까요?
@ 이름 없는 손님|호텔 기록에는 707호 손님이 아예 없었어요.|But I saw him with my own eyes!=하지만 내 눈으로 봤단 말이에요!
He was tall, with gray hair and a blue scarf. Can you say that back to me?|키가 크고 흰머리에 파란 목도리를 했어요. 다시 말해 볼래요?|들은 대로 그 사람을 설명해 주세요|🧣|He was tall, with ___.|He was tall, with gray hair and a blue scarf.|키가 크고 흰머리에 파란 목도리를 했어요.|tall,gray,grey,scarf,blue,hair|Exactly. Please remember that.=맞아요. 꼭 기억해 줘요.
Someone deleted his name. Why would they do that?|누가 이름을 지웠어요. 왜 그랬을까요?|까닭을 짐작해 말해 주세요||To ___.|To hide the truth.|진실을 숨기려고요.|*|That makes sense. I don't like this at all.=말이 되네요. 정말 찜찜해요.
There's a camera by the elevator. What time should I check?|승강기 옆에 카메라가 있어요. 몇 시쯤을 볼까요?|시간을 말해 주세요|🕛|Check around ___.|Check around midnight.|자정쯤을 확인해 봐요.|*|Okay, I'm checking. There he is!=알겠어요, 보고 있어요. 저기 있다!
He's carrying something big. Can you tell what it is?|커다란 걸 들고 있어요. 뭔지 알겠어요?|그림을 보고 말해 주세요|🖼️|It looks like a ___.|It looks like a painting.|그림 같아요.|painting,picture,frame,art,photo|A painting! But why at midnight?=그림이군요! 그런데 왜 자정에?
! And someone is helping him. It's the cleaner!=그런데 누가 돕고 있어요. 그 청소 직원이에요!|두 사람은 도둑일까요?
@ 그림을 든 두 사람|사라진 손님과 청소 직원이 자정에 그림을 함께 옮기고 있었어요.|I found the painting. It was in the laundry room!=그림을 찾았어요. 세탁실에 있었어요!
Are they thieves, or are they good people? What do you think?|도둑일까요, 좋은 사람들일까요?|내 생각을 말해 주세요||I think they are ___.|I think they are good people.|좋은 사람들 같아요.|*|thief,thieves,bad,steal>Maybe. But she tried to warn me.=그럴지도요. 하지만 나한테 조심하라고 했잖아요. ;; I hope so. She tried to warn me.=그랬으면 좋겠어요. 나한테 조심하라고 했거든요.
There's a sentence on the back. It says, this belongs to my family. What does that mean?|뒤에 글이 있어요. “이것은 우리 가족의 것이다.” 무슨 뜻일까요?|무슨 뜻일지 말해 주세요|🖼️ ✍️|It means ___.|It means the painting was stolen.|그림을 도둑맞았다는 뜻이에요.|*|So he was just taking it back!=그럼 되찾아 가던 거였군요!
This painting was in the manager's office. So who is the real thief?|이 그림은 지배인 방에 있었어요. 그럼 진짜 도둑은 누구죠?|누구인지 말해 주세요||The real thief is ___.|The real thief is the manager.|진짜 도둑은 지배인이에요.|manager,boss,he,him|My boss! I can't believe it.=내 상사라니! 믿을 수가 없어요.
How would you feel if someone stole something from your family?|누가 가족의 물건을 훔쳐 갔다면 기분이 어떻겠어요?|내 기분을 말해 주세요||I would feel ___.|I would feel really angry.|정말 화가 날 거예요.|*|Me too. I want to help them now.=나도요. 이제 두 사람을 돕고 싶어요.
! Oh no. The elevator is coming up. It's the manager!=어떡해요. 승강기가 올라와요. 지배인이에요!|지배인이 올라와요. 들키지 않을 수 있을까요?
@ 지배인이 온다|진짜 도둑은 지배인이었어요. 그런데 지금 승강기를 타고 올라오고 있어요.|I have ten seconds. Help me think!=10초 남았어요. 같이 생각해 줘요!
Should I hide or run?|숨을까요, 뛸까요?|하나를 골라 말해 주세요||You should ___!|You should hide behind the door!|문 뒤에 숨어요!|hide,run,behind,under,go,stay|run>There's no time! I'm hiding under the table.=시간이 없어요! 탁자 밑에 숨을게요. ;; Okay, I'm hiding. Don't make a sound.=알겠어요, 숨었어요. 소리 내지 마요.
He found me! He's asking where the painting is. Should I tell the truth or lie?|들켰어요! 그림이 어디 있느냐고 물어요. 사실대로 말할까요, 거짓말할까요?|하나를 골라 말해 주세요||Tell him ___.|Tell him you don't know.|모른다고 해요.|*|truth,true,honest>You're brave. But I'll wait a little.=용감하네요. 하지만 조금 더 기다릴게요. ;; I said I don't know. He's angry.=모른다고 했어요. 화가 났어요.
Now he's offering me money to forget everything. What would you say?|다 잊는 대신 돈을 주겠대요. 당신이라면 뭐라고 하겠어요?|거절하는 말을 해 보세요|💵|No, I can't ___.|No, I can't do that.|아니요, 그럴 수 없어요.|*|yes,okay,ok>What? No way! I'm not taking it.=네? 말도 안 돼요! 안 받을 거예요. ;; That's what I said. I'm proud of us.=나도 그렇게 말했어요. 우리 멋진데요.
He's holding his phone. Who is he calling, do you think?|전화기를 들고 있어요. 누구한테 거는 걸까요?|짐작해서 말해 주세요||Maybe he's calling ___.|Maybe he's calling his friend.|친구한테 거는 것 같아요.|*|I hope not. Wait, what was that sound?=아니면 좋겠어요. 잠깐, 무슨 소리죠?
! Somebody turned off all the lights!=누가 불을 모두 껐어요!|불이 꺼진 호텔에서 누가 다가올까요?
@ 불 꺼진 호텔|지배인과 마주 선 순간, 호텔의 불이 모두 꺼졌어요.|I can't see anything. Are you still there?=아무것도 안 보여요. 거기 있죠?
I'm so scared. Can you help me calm down?|너무 무서워요. 마음이 가라앉게 도와줄래요?|마음이 놓이는 말을 해 주세요||Take ___.|Take a deep breath. I'm here.|숨을 깊이 쉬어요. 내가 있잖아요.|*|Thank you. Your voice really helps.=고마워요. 목소리를 들으니 살 것 같아요.
Someone is whispering my name. It's the man with the blue scarf! What should I ask him?|누가 내 이름을 속삭여요. 파란 목도리 남자예요! 뭘 물어볼까요?|물어볼 말을 해 보세요|🧣|Who ___?|Who are you?|누구세요?|who,what,why,where,when,how,are,is,did,do,can|He says he's the painter's grandson.=그림을 그린 사람의 손자래요.
The manager took the painting thirty years ago. Why did he wait so long, I wonder?|지배인이 30년 전에 가져갔대요. 왜 이제야 찾으러 왔을까요?|까닭을 짐작해 말해 주세요||Maybe he didn't ___.|Maybe he didn't know where it was.|어디 있는지 몰랐을 거예요.|*|Yes. He saw it in a hotel photo last month.=맞아요. 지난달에 호텔 사진에서 봤대요.
He wants to run away tonight. I think he should talk to the police. How can I persuade him?|오늘 밤 달아나겠대요. 경찰에 말하는 게 나을 텐데, 어떻게 설득하죠?|설득하는 말을 해 보세요||If you ___, ___.|If you tell the truth, they will help you.|사실대로 말하면 도와줄 거예요.|*|I told him that. He's thinking about it.=그렇게 말했어요. 생각해 보겠대요.
! He agreed! But the front door is locked. We can't get out!=그러겠대요! 그런데 정문이 잠겼어요. 나갈 수가 없어요!|잠긴 호텔에서 어떻게 나갈까요?
@ 잠긴 문|그림을 들고 경찰서로 가려는데, 정문이 잠겨 버렸어요.|The front door won't open. We need another way.=정문이 안 열려요. 다른 길이 필요해요.
How else can we get out of a hotel?|호텔에서 나갈 다른 방법이 있을까요?|나갈 방법을 말해 주세요||You can use ___.|You can use the kitchen door.|주방 문을 쓰면 돼요.|*|The kitchen has a back door. Let's go!=주방에 뒷문이 있어요. 가요!
The back door needs a number. The hint is, the year this hotel opened. How can we find that?|뒷문에 번호가 필요해요. 힌트는 호텔이 문을 연 해예요. 어떻게 알아내죠?|알아낼 방법을 말해 주세요||You can ___.|You can look it up online.|인터넷에서 찾아보면 돼요.|*|Oh, there's an old sign on the wall. Can you see it?=아, 벽에 오래된 간판이 있어요. 보여요?
What year does the sign say?|간판에 몇 년이라고 적혀 있어요?|해를 영어로 읽어 주세요|🏨 1984|Nineteen ___.|Nineteen eighty-four.|1984년이에요.|1984,nineteen,eighty,84,four|Nineteen eighty-four. It's opening!=1984. 열리고 있어요!
We're outside! Should we walk or take a taxi?|밖에 나왔어요! 걸을까요, 택시를 탈까요?|하나를 고르고 까닭도 말해 보세요|🚶 🚕|Let's ___ because ___.|Let's take a taxi because it's faster.|더 빠르니까 택시를 타요.|*|walk>It's too far with this painting. Taxi!=그림을 들고 걷기엔 너무 멀어요. 택시요! ;; Good idea. Taxi!=좋은 생각이에요. 택시!
! Wait, the police are already here. And they're looking at us!=잠깐, 경찰이 벌써 와 있어요. 그런데 우리를 보고 있어요!|경찰은 왜 우리를 의심할까요?
@ 오해|호텔을 빠져나왔는데, 경찰이 우리를 도둑으로 봤어요.|They think we stole the painting!=우리가 그림을 훔친 줄 알아요!
What's the first thing I should say?|맨 처음 뭐라고 말해야 할까요?|잘못한 게 없다고 말해 주세요||We didn't ___.|We didn't do anything wrong.|우리는 잘못한 게 없어요.|*|I said it. They want to hear more.=그렇게 말했어요. 더 들어 보겠대요.
They want proof. What do we have?|증거를 보여 달래요. 우리한테 뭐가 있죠?|앞에서 찾은 것을 떠올려 말해 주세요|📹 🖼️|We have ___.|We have the video and the painting.|영상과 그림이 있어요.|video,camera,painting,note,sentence,back,picture,passport|Yes! They are looking at it now.=맞아요! 지금 보고 있어요.
The officer wants to ask you. What happened tonight?|경찰관이 당신한테 묻고 싶대요. 오늘 밤 무슨 일이 있었죠?|기억나는 대로 이야기해 주세요. 짧아도 괜찮아요|👮|The manager ___.|The manager stole the painting thirty years ago.|지배인이 30년 전에 그림을 훔쳤어요.|*|She says your story is very clear.=이야기가 아주 또렷하대요.
Is there anything you want to add?|덧붙이고 싶은 말이 있어요?|한마디만 더 해 보세요||He just wanted ___.|He just wanted his family's painting back.|가족의 그림을 되찾고 싶었을 뿐이에요.|*|Perfect. She's writing it all down.=완벽해요. 다 받아 적고 있어요.
! The manager told them everything! But he says there's one more painting, and it's in Korea!=지배인이 다 털어놨어요! 그런데 그림이 하나 더 있대요. 한국에요!|한국에 있는 마지막 그림을 찾아요.
@ 마지막 그림|지배인이 모두 털어놓았고, 마지막 그림이 한국에 있다는 것을 알게 됐어요.|Good news. They found the last painting in Seoul!=좋은 소식이에요. 서울에서 마지막 그림을 찾았어요!
The family wants to put it in a museum. Is that a good idea?|가족이 그림을 미술관에 걸고 싶대요. 좋은 생각일까요?|내 생각과 까닭을 말해 주세요|🏛️|Yes, because ___.|Yes, because everyone can enjoy it.|네, 모두가 볼 수 있으니까요.|*|no>That's true, too. It's a family treasure.=그 말도 맞아요. 가족의 보물이니까요. ;; I agree. Everyone should see it.=맞아요. 모두가 봐야죠.
They want to put your name next to it. How do you feel about that?|그 옆에 당신 이름도 적고 싶대요. 어때요?|내 기분을 말해 주세요||I feel ___.|I feel honored.|영광이에요.|*|You earned it. You really did.=그럴 만해요. 정말로요.
If you could ask him one question, what would it be?|그 사람한테 하나만 물어볼 수 있다면 뭘 묻겠어요?|궁금한 것을 영어로 물어보세요|🧣|Do you still ___?|Do you still paint?|아직도 그림을 그리세요?|*|I'll ask him. I want to know, too.=물어볼게요. 나도 궁금해요.
What part of this story do you remember the most?|이 이야기에서 어디가 가장 기억에 남아요?|기억나는 장면을 말해 주세요||I remember ___.|I remember the warm coffee cup.|따뜻한 커피잔이 기억나요.|*|Me too. I'll never forget that night.=나도요. 그 밤을 못 잊을 거예요.
! You solved this with me, all in English. I couldn't do it without you.=나랑 같이 풀었어요. 전부 영어로요. 당신이 없었으면 못 했어요.|끝. 다음부터는 새 이야기가 시작돼요.`;
  const two = s => { const i = s.indexOf('='); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
  const read = (T, id, name, sc) => { const E = []; for (const l of T.trim().split('\n')) { const p = l.replace(/^[@!] /, '').split('|');
    if (l[0] === '@') { const [en, ko] = two(p[2]); E.push({ s: id, n: E.length + 1, name, t: p[0], pre: p[1], op: { en, ko }, b: [], sc: sc[E.length] }); }
    else if (l[0] === '!') { const [en, ko] = two(p[0]); Object.assign(E[E.length - 1], { cl: { en, ko }, nx: p[1] }); }
    else { const r = p[8].split(' ;; ').map(x => { const m = x.match(/^([^=>]*)>(.*)$/), [en, ko] = two(m ? m[2] : x); return { k: m ? m[1].split(',') : null, en, ko }; }); E[E.length - 1].b.push({ q: p[0], qk: p[1], g: p[2], pic: p[3], frame: p[4], ex: p[5], exk: p[6], need: p[7] === '*' ? null : p[7].split(','), r }); } }
    return E; };
  const D = { a: read(A, 'a', '사라진 가방', ['airport', 'airport', 'airport', 'cafe', 'bus', 'home', 'home', 'home', 'home', 'home', 'home', 'airport']), b: read(B, 'b', '707호의 비밀', Array(10).fill('hotel')) };
  const low = x => ' ' + String(x).toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ', has = (x, k) => low(x).includes(' ' + k + ' ') || k.length > 3 && low(x).includes(' ' + k + 's ');
  window.DRAMA = { all: D,
    next: (st, lv) => { st = st || {}; const o = lv > 2 ? ['b', 'a'] : ['a', 'b'], s = st.s && (st.e || 0) < D[st.s].length ? st.s : o.find(k => !(st.fin || []).includes(k)); return s ? D[s][s === st.s ? st.e || 0 : 0] : null; },
    // 들은 말이 물음에 맞나: 꼭 들려야 하는 낱말이 하나라도 있으면 됨
    hit: (b, x) => b.need ? b.need.some(k => has(x, k)) : low(x).trim().split(' ').filter(Boolean).length > 0,
    // 무엇·누구·왜를 물었는데 네, 아니요, 그런 것 같아요로만 답했나
    thin: (b, x) => /^(what|where|who|why|how|which)\b/i.test(b.q.replace(/, (I wonder|do you think)\?$/, '?').split(/(?<=[.!?,]) /).pop()) && /^( oh| um| well)*( yes| yeah| yep| no| nope| ok| okay| sure| maybe| right)*( i (don't )?(think|guess|hope) so| i do| i don't| i am| it is| of course| i don't know| i'm not sure| not sure)? $/.test(low(x)),
    reply: (b, x) => b.r.find(r => r.k && r.k.some(k => has(x, k))) || b.r.find(r => !r.k) };
})(typeof window !== 'undefined' ? window : globalThis);
