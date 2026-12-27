// 어린이 교재. 직접 썼고, 모두 정해진 말이라 AI에 아무것도 보내지 않는다.
// w: [낱말, 뜻, 그림, 문장에 넣는 꼴] / q: 클레어 질문 / f: 내가 할 말({x}에 고른 것) / r: 클레어 대답 / a: 내가 물어보기 [내 말, 뜻, 클레어 대답, 뜻] / m: 몸으로 하기
(function (window) {
  const K = [], add = (st, t, w, q, qk, f, fk, r, rk, a, m, calm) => K.push({ id: 'k' + st + '-' + (K.filter(x => x.st === st).length + 1), st, t, w: w.map(x => ({ en: x[0], ko: x[1], pic: x[2], x: x[3] || x[0], kx: x[4] || x[1], re: x[5] })), q, qk, f, fk, r, rk, a, m, calm });
  // 새싹: 낱말과 아주 짧은 말
  add(1, '과일', [['apple', '사과', '🍎', 'apples'], ['banana', '바나나', '🍌', 'bananas'], ['grapes', '포도', '🍇'], ['orange', '오렌지', '🍊', 'oranges'], ['strawberry', '딸기', '🍓', 'strawberries'], ['watermelon', '수박', '🍉']],
    'What do you like?', '뭐 좋아해요?', 'I like {x}.', '저는 {x}{을} 좋아해요.', 'You like {x}! Yummy!', '{x}{을} 좋아하는군요! 맛있겠다!', ['How about you?', '선생님은요?', 'I like peaches! They\'re so pretty!', '저는 복숭아가 좋아요! 정말 예뻐요!'], ['Rub your tummy!', '배를 문질러요!', '😋']);
  add(1, '색깔', [['red', '빨간색', '🔴'], ['blue', '파란색', '🔵'], ['yellow', '노란색', '🟡'], ['green', '초록색', '🟢'], ['purple', '보라색', '🟣'], ['black', '검은색', '⚫']],
    'What color do you like?', '무슨 색 좋아해요?', 'I like {x}.', '저는 {x}{을} 좋아해요.', 'Wow, {x} is so pretty!', '와, {x}{은} 정말 예뻐요!', ['What color do you like?', '무슨 색 좋아해요?', 'I like pink!', '저는 분홍색을 좋아해요!'], ['Touch something blue!', '파란 것을 만져요!', '🔵']);
  add(1, '동물', [['dog', '강아지', '🐶', 'a dog'], ['cat', '고양이', '🐱', 'a cat'], ['rabbit', '토끼', '🐰', 'a rabbit'], ['bear', '곰', '🐻', 'a bear'], ['lion', '사자', '🦁', 'a lion'], ['monkey', '원숭이', '🐵', 'a monkey']],
    'What animal are you?', '무슨 동물이 될래요?', 'I\'m {x}!', '저는 {x}{이에요}!', 'Hello! You\'re {x}!', '안녕하세요! {x}{이군요}!', ['What animal are you?', '선생님은 무슨 동물이에요?', 'I\'m a duck. Quack, quack!', '저는 오리예요. 꽥꽥!'], ['Jump like a rabbit!', '토끼처럼 뛰어요!', '🐰']);
  add(1, '우리 가족', [['mom', '엄마', '👩', 'my mom'], ['dad', '아빠', '👨', 'my dad'], ['grandma', '할머니', '👵', 'my grandma'], ['grandpa', '할아버지', '👴', 'my grandpa'], ['baby', '아기', '👶', 'the baby'], ['family', '가족', '👨‍👩‍👧', 'my family']],
    'Who do you love?', '누구를 사랑해요?', 'I love {x}!', '저는 {x}{을} 사랑해요!', 'Aww, that\'s so sweet!', '와, 정말 다정해요!', ['This is my family!', '우리 가족이에요!', 'What a lovely family!', '정말 멋진 가족이에요!'], ['Give a big hug!', '꼭 안아 줘요!', '🤗']);
  add(1, '얼굴과 몸', [['eyes', '눈', '👀', 'two eyes', '눈이 두 개'], ['nose', '코', '👃', 'a nose', '코가 하나'], ['mouth', '입', '👄', 'a mouth', '입이 하나'], ['ears', '귀', '👂', 'two ears', '귀가 두 개'], ['hands', '손', '👐', 'two hands', '손이 두 개'], ['feet', '발', '🦶', 'two feet', '발이 두 개']],
    'What do you have?', '우리 몸에는 뭐가 있어요?', 'I have {x}.', '{x} 있어요.', 'Yes! You have {x}!', '맞아요! {x} 있어요!', ['Blink your eyes!', '눈을 깜빡여요!', 'Okay! Blink, blink!', '네! 깜빡깜빡!'], ['Clap your hands!', '손뼉을 쳐요!', '👏']);
  add(1, '기분', [['happy', '기뻐요', '😀', '', '', ['Yay! I\'m happy, too!', '와! 저도 기뻐요!']], ['sad', '슬퍼요', '😢', '', '', ['Oh, I see. Let\'s tell a grown-up.', '그랬군요. 어른에게 말해요.']], ['angry', '화났어요', '😠', '', '', ['Oh, I see. Take a deep breath with me.', '그랬군요. 같이 크게 숨을 쉬어요.']], ['sleepy', '졸려요', '😴', '', '', ['Let\'s rest soon.', '조금 있다가 쉬어요.']], ['hungry', '배고파요', '🤤', '', '', ['Let\'s ask for a snack!', '간식 달라고 말해요!']], ['scared', '무서워요', '😨', '', '', ['It\'s okay. Let\'s tell a grown-up.', '괜찮아요. 어른에게 말해요.']]],
    'How are you today?', '오늘 기분 어때요?', 'I\'m {x}.', '{x}.', 'Thank you for telling me!', '말해 줘서 고마워요!', ['How are you?', '선생님은 기분이 어때요?', 'I\'m happy to see you!', '만나서 기뻐요!'], ['Show me a big smile!', '활짝 웃어요!', '😀'], true);
  add(1, '장난감', [['ball', '공', '⚽', 'a ball'], ['puzzle', '퍼즐', '🧩', 'a puzzle'], ['robot', '로봇', '🤖', 'a robot'], ['drum', '북', '🥁', 'a drum'], ['teddy bear', '곰 인형', '🧸', 'a teddy bear'], ['crayon', '크레용', '🖍️', 'a crayon']],
    'What do you want?', '뭐 갖고 싶어요?', 'I want {x}, please.', '{x} 주세요.', 'Here you are! Have fun!', '여기 있어요! 재미있게 놀아요!', ['Thank you!', '고맙습니다!', 'You\'re welcome!', '천만에요!'], ['Kick the ball!', '공을 차는 흉내를 내요!', '⚽']);
  add(1, '맛있는 음식', [['bread', '빵', '🍞', 'some bread'], ['milk', '우유', '🥛', 'some milk'], ['egg', '달걀', '🥚', 'an egg'], ['rice', '밥', '🍚', 'some rice'], ['pizza', '피자', '🍕', 'some pizza'], ['ice cream', '아이스크림', '🍦', 'some ice cream']],
    'Are you hungry? What do you want?', '배고파요? 뭐 먹고 싶어요?', 'Can I have {x}?', '{x} 먹어도 돼요?', 'Sure! Here you go!', '그럼요! 여기 있어요!', ['It\'s yummy!', '맛있어요!', 'I\'m so glad!', '맛있다니 기뻐요!'], ['Drink your milk!', '우유 마시는 흉내를 내요!', '🥛']);
  add(1, '날씨', [['sunny', '맑아요', '☀️'], ['rainy', '비가 와요', '🌧️'], ['cloudy', '흐려요', '☁️'], ['snowy', '눈이 와요', '❄️'], ['windy', '바람이 불어요', '🌬️'], ['hot', '더워요', '🥵']],
    'How\'s the weather?', '날씨가 어때요?', 'It\'s {x}.', '{x}.', 'Oh, it\'s {x}! Let\'s play!', '아, {x}! 같이 놀아요!', ['How\'s the weather?', '거기는 날씨가 어때요?', 'It\'s always sunny in this app!', '이 앱 안은 언제나 맑아요!'], ['Open your umbrella!', '우산 펴는 흉내를 내요!', '☂️']);
  add(1, '숫자', [['one', '하나', '1️⃣'], ['two', '둘', '2️⃣'], ['three', '셋', '3️⃣'], ['four', '넷', '4️⃣'], ['five', '다섯', '5️⃣'], ['six', '여섯', '6️⃣']],
    'Pick a number!', '숫자를 골라요!', 'Number {x}!', '{x}!', 'Number {x}! Good pick!', '{x}! 잘 골랐어요!', ['Let\'s count!', '같이 세어요!', 'One, two, three, four, five, six!', '하나, 둘, 셋, 넷, 다섯, 여섯!'], ['Jump three times!', '세 번 뛰어요!', '3️⃣']);
  add(1, '옷 입기', [['hat', '모자', '🧢', 'my hat'], ['shoes', '신발', '👟', 'my shoes'], ['socks', '양말', '🧦', 'my socks'], ['coat', '코트', '🧥', 'my coat'], ['gloves', '장갑', '🧤', 'my gloves'], ['scarf', '목도리', '🧣', 'my scarf']],
    'It\'s cold! What do you need?', '추워요! 뭐가 필요해요?', 'I need {x}.', '{x}{이} 필요해요.', 'Good! Now you can go out!', '좋아요! 이제 나갈 수 있어요!', ['I\'m ready!', '준비됐어요!', 'Great! Let\'s go outside!', '좋아요! 밖으로 나가요!'], ['Put on your hat!', '모자 쓰는 흉내를 내요!', '🧢']);
  add(1, '탈것', [['car', '자동차', '🚗', 'car'], ['bus', '버스', '🚌', 'bus'], ['train', '기차', '🚆', 'train'], ['plane', '비행기', '✈️', 'plane'], ['bike', '자전거', '🚲', 'bike'], ['boat', '배', '⛵', 'boat']],
    'How do you want to go?', '뭐 타고 갈래요?', 'Let\'s go by {x}!', '{x} 타고 가요!', 'Yay! Here we go!', '야호! 출발!', ['Are we there yet?', '다 왔어요?', 'Yes! We\'re here!', '네! 다 왔어요!'], ['Put your arms out like a plane!', '비행기처럼 두 팔을 벌려요!', '✈️']);
  // 꿈나무: 문장으로 묻고 답하기
  add(2, '나의 하루', [['wake up', '일어나다', '⏰', 'I wake up at seven', '일곱 시에 일어나요'], ['brush my teeth', '이를 닦다', '🦷', 'I brush my teeth', '이를 닦아요'], ['go to school', '학교에 가다', '🏫', 'I go to school', '학교에 가요'], ['do my homework', '숙제를 하다', '📝', 'I do my homework', '숙제를 해요'], ['read books', '책을 읽다', '📖', 'I read books', '책을 읽어요'], ['go to bed', '자러 가다', '🛏️', 'I go to bed at nine', '아홉 시에 자러 가요']],
    'What do you do every day?', '매일 뭐 해요?', '{x}.', '{x}.', 'You\'re doing a great job every day!', '매일 정말 잘하고 있네요!', ['What time do you wake up?', '선생님은 몇 시에 일어나요?', 'I\'m an AI, so I never sleep!', '저는 AI라서 잠을 안 자요!'], ['Show me how you brush your teeth!', '이 닦는 흉내를 내요!', '🦷']);
  add(2, '학교에서', [['math', '수학', '➕'], ['music', '음악', '🎵'], ['art', '미술', '🎨'], ['science', '과학', '🔬'], ['gym', '체육', '🏃'], ['English', '영어', '🔤']],
    'What\'s your favorite subject?', '제일 좋아하는 과목이 뭐예요?', 'My favorite subject is {x}.', '제가 제일 좋아하는 과목은 {x}{이에요}.', 'Oh, {x} is really fun!', '오, {x}{은} 정말 재미있죠!', ['Is math hard for you?', '선생님은 수학이 어려워요?', 'I\'m an AI, but I make mistakes, too!', '저는 AI지만 틀릴 때도 있어요!'], ['Raise your hand!', '손을 들어요!', '✋']);
  add(2, '좋아하는 놀이', [['soccer', '축구', '⚽', 'playing soccer', '축구하는 걸'], ['swimming', '수영', '🏊', 'swimming', '수영하는 걸'], ['drawing', '그림 그리기', '🎨', 'drawing pictures', '그림 그리는 걸'], ['singing', '노래 부르기', '🎤', 'singing songs', '노래 부르는 걸'], ['dancing', '춤추기', '💃', 'dancing', '춤추는 걸'], ['cooking', '요리하기', '🍳', 'cooking', '요리하는 걸']],
    'What do you like doing after school?', '학교 끝나고 뭐 하는 걸 좋아해요?', 'I like {x}.', '저는 {x} 좋아해요.', 'That sounds fun! I like that!', '재미있겠네요! 멋져요!', ['Do you like music?', '음악 좋아해요?', 'Yes! Music is fun!', '네! 음악은 재미있어요!'], ['Show me your best dance!', '가장 멋진 춤을 보여 줘요!', '💃']);
  add(2, '동물원 구경', [['elephant', '코끼리', '🐘', 'An elephant is big', '코끼리는 커요'], ['giraffe', '기린', '🦒', 'A giraffe is tall', '기린은 키가 커요'], ['penguin', '펭귄', '🐧', 'A penguin can swim', '펭귄은 수영할 수 있어요'], ['parrot', '앵무새', '🦜', 'A parrot can fly', '앵무새는 날 수 있어요'], ['turtle', '거북이', '🐢', 'A turtle is slow', '거북이는 느려요'], ['tiger', '호랑이', '🐯', 'A tiger is strong', '호랑이는 힘이 세요']],
    'Tell me about an animal!', '동물 이야기를 들려줘요!', '{x}.', '{x}.', 'You\'re right! You know a lot about animals!', '맞아요! 동물을 정말 잘 아네요!', ['Can penguins fly?', '펭귄은 날 수 있어요?', 'No, they can\'t. But they swim very fast!', '아니요, 못 날아요. 하지만 헤엄은 아주 빨리 쳐요!'], ['Walk like a penguin!', '펭귄처럼 걸어요!', '🐧']);
  add(2, '숨은 고양이 찾기', [['under the bed', '침대 밑에', '🛏️'], ['on the table', '식탁 위에', '🍽️'], ['in the box', '상자 안에', '📦'], ['behind the door', '문 뒤에', '🚪'], ['next to the lamp', '스탠드 옆에', '💡'], ['in the bathroom', '화장실에', '🛁']],
    'My toy cat is hiding! Where is it?', '장난감 고양이가 숨었어요! 어디 있어요?', 'It\'s {x}!', '{x} 있어요!', 'You found it! Thank you so much!', '찾았네요! 정말 고마워요!', ['Where is my bag?', '제 가방 어디 있어요?', 'Let\'s look under the table!', '식탁 밑을 찾아봐요!'], ['Cover your eyes!', '두 손으로 눈을 가려요!', '🙈']);
  add(2, '생일 파티', [['cake', '케이크', '🎂', 'a birthday cake', '생일 케이크'], ['present', '선물', '🎁', 'a present', '선물'], ['balloon', '풍선', '🎈', 'some balloons', '풍선'], ['card', '카드', '💌', 'a card', '카드'], ['candle', '초', '🕯️', 'some candles', '초'], ['flowers', '꽃', '💐', 'some flowers', '꽃']],
    'Let\'s play birthday party! What did you bring?', '생일 파티 놀이해요! 뭐 가져왔어요?', 'I brought {x} for you!', '선생님 드리려고 {x}{을} 가져왔어요!', 'Wow, thank you! I love it!', '와, 고마워요! 정말 마음에 들어요!', ['Happy birthday!', '생일 축하해요!', 'Thank you! Let\'s have fun!', '고마워요! 재미있게 놀아요!'], ['Blow out the candles!', '촛불 끄는 흉내를 내요!', '🎂']);
  add(2, '가게 놀이', [['pencil', '연필', '✏️', 'a pencil', '연필'], ['notebook', '공책', '📓', 'a notebook', '공책'], ['juice', '주스', '🥤', 'some juice', '주스'], ['cookie', '쿠키', '🍪', 'a cookie', '쿠키'], ['umbrella', '우산', '☂️', 'an umbrella', '우산'], ['candy', '사탕', '🍬', 'some candy', '사탕']],
    'Welcome to my shop! What are you looking for?', '어서 오세요! 뭐 찾으세요?', 'I\'m looking for {x}.', '{x}{을} 찾고 있어요.', 'Here it is!', '여기 있어요!', ['How much is it?', '얼마예요?', 'It\'s two dollars.', '2달러예요.'], ['Count to ten!', '열까지 세어요!', '🔟']);
  add(2, '아플 때 말하기', [['headache', '두통', '🤕', 'I have a headache', '머리가 아파요'], ['stomachache', '복통', '🤢', 'I have a stomachache', '배가 아파요'], ['fever', '열', '🌡️', 'I have a fever', '열이 나요'], ['cough', '기침', '😷', 'I have a cough', '기침이 나요'], ['tired', '피곤하다', '😪', 'I\'m very tired', '너무 피곤해요'], ['runny nose', '콧물', '🤧', 'I have a runny nose', '콧물이 나요']],
    'Oh no, what\'s wrong?', '저런, 어디가 아파요?', '{x}.', '{x}.', 'I\'m sorry! Tell a grown-up and get some rest.', '저런! 어른에게 말하고 푹 쉬어요.', ['Can you help me?', '도와줄 수 있어요?', 'Yes! Tell a grown-up right now.', '네! 지금 바로 어른에게 말해요.'], ['Wash your hands!', '손 씻는 흉내를 내요!', '🧼'], true);
  add(2, '여행 가방 싸기', [['beach', '바닷가', '🏖️', 'the beach', '바닷가'], ['mountain', '산', '⛰️', 'the mountains', '산'], ['island', '섬', '🏝️', 'an island', '섬'], ['museum', '박물관', '🏛️', 'a museum', '박물관'], ['farm', '농장', '🚜', 'a farm', '농장'], ['space', '우주', '🚀', 'space', '우주']],
    'Where do you want to go?', '어디 가고 싶어요?', 'I want to go to {x}.', '{x}에 가고 싶어요.', 'Great idea! Let\'s pack our bags!', '좋은 생각이에요! 가방을 싸요!', ['What should I bring?', '뭘 가져가야 해요?', 'Bring a hat and some water!', '모자랑 물을 챙겨요!'], ['Swim like a fish!', '물고기처럼 헤엄쳐요!', '🐟']);
  add(2, '사계절', [['spring', '봄', '🌸', 'spring because I can see flowers', '꽃을 볼 수 있어서 봄이'], ['summer', '여름', '🏖️', 'summer because I can swim', '수영할 수 있어서 여름이'], ['fall', '가을', '🍁', 'fall because it\'s cool', '시원해서 가을이'], ['winter', '겨울', '⛄', 'winter because I can make a snowman', '눈사람을 만들 수 있어서 겨울이']],
    'Which season do you like?', '어느 계절을 좋아해요?', 'I like {x}.', '{x} 좋아요.', 'That\'s a good reason!', '좋은 이유네요!', ['Do you like snow?', '눈 좋아해요?', 'Yes! It\'s so pretty.', '네! 정말 예뻐요.'], ['Make a snowman!', '눈사람 만드는 흉내를 내요!', '⛄']);
  add(2, '나의 꿈', [['doctor', '의사', '👩‍⚕️', 'a doctor'], ['teacher', '선생님', '👨‍🏫', 'a teacher'], ['cook', '요리사', '👩‍🍳', 'a cook'], ['singer', '가수', '🎤', 'a singer'], ['pilot', '비행기 조종사', '👩‍✈️', 'a pilot'], ['scientist', '과학자', '👨‍🔬', 'a scientist']],
    'What do you want to be?', '커서 뭐가 되고 싶어요?', 'I want to be {x}.', '저는 {x}{이} 되고 싶어요.', 'Wow! I think you can do it!', '와! 꼭 할 수 있을 거예요!', ['Do you like being a teacher?', '선생님인 게 좋아요?', 'Yes! I love talking with you.', '네! 같이 이야기하는 게 정말 좋아요.'], ['Take a big bow!', '멋지게 인사해요!', '🙇']);
  add(2, '어제 한 일', [['played outside', '밖에서 놀았다', '🌳', 'I played outside', '밖에서 놀았어요'], ['watched a movie', '영화를 봤다', '🎬', 'I watched a movie', '영화를 봤어요'], ['ate noodles', '국수를 먹었다', '🍜', 'I ate noodles', '국수를 먹었어요'], ['played with a friend', '친구와 놀았다', '👭', 'I played with my friend', '친구와 놀았어요'], ['rode a bike', '자전거를 탔다', '🚲', 'I rode my bike', '자전거를 탔어요'], ['stayed home', '집에 있었다', '🏠', 'I stayed home', '집에 있었어요']],
    'What did you do yesterday?', '어제 뭐 했어요?', '{x}.', '{x}.', 'That sounds nice! Thank you for telling me!', '좋았겠네요! 말해 줘서 고마워요!', ['What did you do yesterday?', '선생님은 어제 뭐 했어요?', 'I\'m an AI, so I was right here in the app!', '저는 AI라서 이 앱 안에 있었어요!'], ['Ride a bike!', '자전거 타는 흉내를 내요!', '🚲']);
  // {을} {은} {이} 자리에 앞말 받침에 맞는 말을 넣는다
  const last = s => { const c = s.trim().slice(-1).charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? c % 28 > 0 : false; };
  const J = { 을: ['을', '를'], 은: ['은', '는'], 이: ['이', '가'], 이에요: ['이에요', '예요'], 이군요: ['이군요', '군요'] };
  for (const [t, p] of [['학교에서', '🏫'], ['가게 놀이', '🛒'], ['숫자', '🔢'], ['색깔', '🌈'], ['우리 가족', '👨‍👩‍👧'], ['숨은 고양이 찾기', '🔎'], ['여행 가방 싸기', '🧳'], ['옷 입기', '👕'], ['나의 꿈', '⭐']]) K.find(u => u.t === t).ic = p;
  // 고양이가 숨은 자리를 그림으로 보여 준다
  K.find(u => u.t === '숨은 고양이 찾기').w.forEach((w, i) => { w.cat = ['under', 'on', 'in', 'behind', 'next', 'in'][i]; });
  // 귀 쫑긋: 비슷하게 들리는 두 낱말. 그림 / 단어 / 뜻
  window.KPAIRS = `🐑 sheep 양이에요, 🚢 ship 배예요
💡 light 불빛이에요, ➡️ right 오른쪽이에요
🐻 bear 곰이에요, 🍐 pear 배예요
🧢 cap 모자예요, 🥤 cup 컵이에요
🐍 snake 뱀이에요, 🍪 snack 간식이에요
🐐 goat 염소예요, 🧥 coat 외투예요
🐭 mouse 생쥐예요, 👄 mouth 입이에요
🐱 cat 고양이예요, ✂️ cut 자른다는 말이에요
🖊️ pen 펜이에요, 🍳 pan 프라이팬이에요
🐛 bug 벌레예요, 👜 bag 가방이에요
🎩 hat 모자예요, 🔥 hot 뜨겁다는 말이에요
🛏️ bed 침대예요, 👎 bad 나쁘다는 말이에요`.split('\n').map(l => l.split(', ').map(x => { const [pic, en, ...ko] = x.split(' '); return { pic, en, ko: ko.join(' ') }; }));
  window.KIDS = K;
  window.KFILL = { en: (t, w) => { const s = t.replace(/\{x\}/g, w.x); return s[0].toUpperCase() + s.slice(1); }, ko: (t, w) => t.replace(/\{x\}/g, w.kx).replace(/(.)\{([^}]+)\}/g, (m, c, j) => c + (J[j] ? J[j][last(c) ? 0 : 1] : '')) };
  window.KSTAGE = { 1: { n: '새싹', d: '낱말과 짧은 말' }, 2: { n: '꿈나무', d: '문장으로 묻고 답하기' } };
})(typeof window !== 'undefined' ? window : globalThis);
