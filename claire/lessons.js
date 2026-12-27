// 직접 쓴 교재. 단계 5개 × 17과 × 5문장.
// t: 선생님 말, tk: 뜻, ko: 내가 할 말, en: 본보기 문장
(function (window) {
  const S = [];
  const add = (lv, title, scene, role, twist, goals, turns) => S.push({ id: lv + '-' + (S.filter(x => x.lv === lv).length + 1), lv, title, scene, role, twist, goals, turns: turns.map(([t, tk, ko, en]) => ({ t, tk, ko, en })) });

  // ───────── 1단계 첫걸음: 짧은 한 문장으로 답하기
  add(1, '처음 만나 인사하기', '이웃에 새로 이사 온 클레어를 처음 만났어요.', 'a friendly new neighbor meeting the learner for the first time', '이번에는 엘리베이터 안에서 다른 이웃을 만났어요.', ['이름 말하기', '사는 곳 말하기', '다시 보자고 인사하기'], [
    ['Hi there! I just moved in. I\'m Claire.', '안녕하세요! 막 이사 왔어요. 클레어예요.', '만나서 반가워요.', 'Nice to meet you.'],
    ['Nice to meet you too! What\'s your name?', '저도 반가워요! 이름이 뭐예요?', '제 이름은 ○○예요. (내 이름으로 말해요)', 'My name is Minsu.'],
    ['Do you live on this floor?', '이 층에 사세요?', '네, 저는 여기 살아요.', 'Yes, I live here.'],
    ['Oh, good. Is it quiet here?', '잘됐네요. 여기 조용해요?', '네, 아주 조용해요.', 'Yes, it\'s very quiet.'],
    ['Great. I have to unpack now.', '좋네요. 이제 짐을 풀어야 해요.', '또 봐요!', 'See you later!']]);
  add(1, '커피 주문하기', '동네 카페에서 커피를 주문해요.', 'a barista at a small cafe', '원하는 메뉴가 다 팔렸다고 해요.', ['음료 고르기', '차갑게 또는 뜨겁게 말하기', '가져갈지 말하기'], [
    ['Hello! What can I get for you?', '안녕하세요! 뭐 드릴까요?', '커피 한 잔 주세요.', 'Can I have a coffee, please?'],
    ['Sure. Hot or iced?', '네. 뜨거운 거요, 차가운 거요?', '차가운 걸로 주세요.', 'Iced, please.'],
    ['What size would you like?', '어떤 사이즈로 드릴까요?', '작은 걸로 주세요.', 'A small one, please.'],
    ['For here or to go?', '드시고 가세요, 가져가세요?', '가져갈게요.', 'To go, please.'],
    ['That\'s four dollars.', '4달러입니다.', '여기 있어요. 고마워요.', 'Here you go. Thank you.']]);
  add(1, '하루 일과 말하기', '클레어가 내 하루를 궁금해해요.', 'the learner\'s English teacher asking about daily life', '이번에는 주말 하루를 물어봐요.', ['일어나는 시간 말하기', '낮에 뭐 하는지 말하기', '쉬는 방법 말하기'], [
    ['What time do you get up?', '몇 시에 일어나요?', '저는 일곱 시에 일어나요.', 'I get up at seven.'],
    ['I see. Do you eat breakfast?', '그렇군요. 아침은 먹어요?', '아니요, 저는 아침을 안 먹어요.', 'No, I don\'t eat breakfast.'],
    ['How do you get to work?', '출근은 어떻게 해요?', '저는 운전해서 출근해요.', 'I drive to work.'],
    ['What do you do after work?', '일 끝나고 뭐 해요?', '저는 집에서 쉬어요.', 'I relax at home.'],
    ['Sounds nice. When do you go to bed?', '좋네요. 언제 자요?', '저는 열한 시에 자요.', 'I go to bed at eleven.']]);
  add(1, '취미 말하기', '취미를 서로 물어보며 친해져요.', 'a new friend talking about hobbies', '이번에는 음식 이야기를 해요.', ['좋아하는 것 말하기', '얼마나 자주 하는지 말하기', '같이 하자고 하기'], [
    ['What do you like to do on weekends?', '주말에 뭐 하는 걸 좋아해요?', '저는 배드민턴 치는 걸 좋아해요.', 'I like playing badminton.'],
    ['Fun! How often do you play?', '재밌겠네요! 얼마나 자주 쳐요?', '일주일에 두 번 쳐요.', 'I play twice a week.'],
    ['Are you good at it?', '잘해요?', '별로요. 아직 배우고 있어요.', 'Not really. I\'m still learning.'],
    ['I like music. Do you like music?', '저는 음악을 좋아해요. 음악 좋아해요?', '네, 매일 음악을 들어요.', 'Yes, I listen to music every day.'],
    ['We have a lot in common!', '우리 공통점이 많네요!', '언제 한번 같이 배드민턴 쳐요!', 'Let\'s play badminton together sometime!']]);
  add(1, '길 물어보기', '여행지에서 역을 찾고 있어요.', 'a kind local person on the street', '이번에는 화장실을 찾고 있어요.', ['말 걸기', '장소 묻기', '고맙다고 하기'], [
    ['Hi, are you okay? You look lost.', '안녕하세요, 괜찮으세요? 길을 잃으신 것 같아요.', '실례지만, 역이 어디예요?', 'Excuse me, where is the station?'],
    ['Go straight and turn left at the bank.', '쭉 가다가 은행에서 왼쪽으로 도세요.', '다시 한번 말해 주세요.', 'Can you say that again, please?'],
    ['Sure. Straight, then left at the bank.', '네. 쭉 가다가, 은행에서 왼쪽이요.', '여기서 멀어요?', 'Is it far from here?'],
    ['No, it\'s about five minutes away.', '아니요, 5분쯤 걸려요.', '걸어갈 수 있어요?', 'Can I walk there?'],
    ['Yes, easily. It\'s a nice walk.', '그럼요. 걷기 좋은 길이에요.', '도와주셔서 고마워요.', 'Thank you for your help.']]);
  add(1, '가게에서 물건 사기', '옷 가게에서 셔츠를 골라요.', 'a clothing shop assistant', '이번에는 신발을 사러 왔어요.', ['찾는 물건 말하기', '크기 묻기', '값 묻기'], [
    ['Hi! Can I help you?', '안녕하세요! 도와드릴까요?', '저는 셔츠를 찾고 있어요.', 'I\'m looking for a shirt.'],
    ['How about this blue one?', '이 파란 건 어떠세요?', '이거 마음에 들어요.', 'I like it.'],
    ['It looks good on you.', '잘 어울리세요.', '더 큰 사이즈 있어요?', 'Do you have a bigger size?'],
    ['Yes, here is a large.', '네, 여기 라지 있어요.', '얼마예요?', 'How much is it?'],
    ['It\'s twenty dollars today.', '오늘은 20달러예요.', '이걸로 할게요.', 'I\'ll take it.']]);
  add(1, '가족 소개하기', '클레어와 가족 이야기를 나눠요.', 'the learner\'s English teacher chatting about family', '이번에는 친한 친구를 소개해요.', ['가족 말하기', '어디 사는지 말하기', '자주 만나는지 말하기'], [
    ['Tell me about your family.', '가족 이야기를 해 주세요.', '저는 남동생이 한 명 있어요.', 'I have a younger brother.'],
    ['Do you live together?', '같이 살아요?', '아니요, 저는 혼자 살아요.', 'No, I live alone.'],
    ['Where do your parents live?', '부모님은 어디 사세요?', '부모님은 부산에 사세요.', 'My parents live in Busan.'],
    ['Do you see them often?', '자주 만나요?', '한 달에 한 번 만나요.', 'I see them once a month.'],
    ['That\'s sweet.', '다정하네요.', '저는 가족을 사랑해요.', 'I love my family.']]);
  add(1, '다시 말해 달라고 하기', '클레어가 조금 빠르게 말해요. 멈추고 되물어 봐요.', 'a teacher who first speaks a little too fast, then slows down when asked', '이번에는 가게 직원이 빠르게 말해요.', ['천천히 말해 달라고 하기', '뜻 묻기', '이해했다고 말하기'], [
    ['So, I was thinking we could grab a bite.', '있잖아요, 우리 뭐 좀 간단히 먹을까 하는데요.', '죄송해요, 못 알아들었어요.', 'Sorry, I didn\'t understand.'],
    ['Oh, sorry! Was I too fast?', '아, 미안해요! 너무 빨랐나요?', '더 천천히 말해 주세요.', 'Please speak more slowly.'],
    ['Of course. Let\'s grab a bite.', '그럼요. 뭐 좀 먹어요.', '그게 무슨 뜻이에요?', 'What does that mean?'],
    ['It means to eat something quickly.', '뭔가 간단히 먹는다는 뜻이에요.', '아, 이제 알겠어요.', 'Oh, I understand now.'],
    ['Great! Any other questions?', '좋아요! 다른 질문 있어요?', '이건 영어로 뭐라고 해요?', 'How do you say this in English?']]);

  // ───────── 2단계 기초: 이유와 시간을 붙여 말하기
  add(2, '식당 예약하고 주문하기', '전화로 자리를 잡고 식당에서 주문해요.', 'a restaurant host and then server', '알레르기가 있어서 재료를 물어봐야 해요.', ['인원과 시간 말하기', '메뉴 추천받기', '계산 부탁하기'], [
    ['Good evening, how can I help you?', '안녕하세요, 무엇을 도와드릴까요?', '오늘 저녁 두 명 예약하고 싶어요.', 'I\'d like to book a table for two tonight.'],
    ['Certainly. What time?', '네. 몇 시로요?', '일곱 시 괜찮아요?', 'Is seven o\'clock okay?'],
    ['Yes, see you at seven! ... Hello, welcome! Here\'s the menu. Are you ready to order?', '네, 일곱 시에 봬요! ... 어서 오세요! 메뉴 여기 있어요. 주문하시겠어요?', '추천 메뉴가 뭐예요?', 'What do you recommend?'],
    ['The grilled salmon is very popular.', '구운 연어가 인기가 많아요.', '그럼 그걸로 할게요.', 'Then I\'ll have that.'],
    ['How was your meal? Would you like anything else?', '식사는 어떠셨어요? 더 필요하신 건요?', '맛있었어요. 이제 계산서 주세요.', 'It was great. Can I have the check now, please?']]);
  add(2, '지난 주말 이야기', '월요일에 만난 클레어가 주말을 물어봐요.', 'a coworker making small talk on Monday', '비가 와서 계획이 바뀐 이야기를 해요.', ['무엇을 했는지 말하기', '어땠는지 말하기', '상대에게 되묻기'], [
    ['How was your weekend?', '주말 어땠어요?', '좋았어요. 친구를 만났어요.', 'It was good. I met up with a friend.'],
    ['Nice! What did you do together?', '좋네요! 같이 뭐 했어요?', '영화를 보고 저녁을 먹었어요.', 'We watched a movie and had dinner.'],
    ['How was the movie?', '영화는 어땠어요?', '재미있었지만 조금 길었어요.', 'It was fun, but it was a little long.'],
    ['And what about Sunday?', '일요일은요?', '피곤해서 집에 있었어요.', 'I stayed home because I was tired.'],
    ['I totally understand.', '그럴 만하네요.', '클레어는요? 주말에 뭐 했어요?', 'How about you? What did you do?']]);
  add(2, '약속 잡기', '친구 클레어와 만날 날을 정해요.', 'a friend trying to make plans', '급한 일이 생겨서 약속을 바꿔야 해요.', ['되는 날 말하기', '다른 시간 제안하기', '장소 정하기'], [
    ['Are you free this Friday?', '이번 금요일에 시간 돼요?', '금요일은 바빠요. 토요일은 어때요?', 'I\'m busy on Friday. How about Saturday?'],
    ['Saturday works. What time?', '토요일 좋아요. 몇 시요?', '오후 두 시쯤 어때요?', 'How about around two in the afternoon?'],
    ['Perfect. Where should we meet?', '딱 좋아요. 어디서 만날까요?', '역 앞에서 만나요.', 'Let\'s meet in front of the station.'],
    ['Okay. Should I bring anything?', '네. 뭐 가져갈까요?', '아니요, 몸만 오세요.', 'No, just bring yourself.'],
    ['Great, see you then!', '좋아요, 그때 봐요!', '늦으면 전화할게요.', 'I\'ll call you if I\'m late.']]);
  add(2, '병원에서 증상 말하기', '감기 기운이 있어 병원에 왔어요.', 'a calm doctor at a clinic', '이번에는 약국에서 약을 사요.', ['아픈 곳 말하기', '언제부터인지 말하기', '약 먹는 법 묻기'], [
    ['Hello. What seems to be the problem?', '안녕하세요. 어디가 불편하세요?', '머리가 아프고 열이 있어요.', 'I have a headache and a fever.'],
    ['I see. When did it start?', '그렇군요. 언제 시작됐어요?', '이틀 전에 시작됐어요.', 'It started two days ago.'],
    ['Do you have a cough?', '기침도 하세요?', '네, 밤에 기침이 심해요.', 'Yes, my cough is bad at night.'],
    ['I\'ll give you some medicine.', '약을 드릴게요.', '하루에 몇 번 먹어야 해요?', 'How many times a day should I take it?'],
    ['Three times a day, after meals.', '하루 세 번, 식후에요.', '알겠습니다. 감사합니다, 선생님.', 'Got it. Thank you, doctor.']]);
  add(2, '공항과 비행기', '공항에서 짐을 맡기고 비행기를 타요.', 'an airline agent at the check-in counter', '비행기가 두 시간 늦어졌다고 해요.', ['좌석 고르기', '짐 맡기기', '탑승구 묻기'], [
    ['Good morning. May I see your passport?', '안녕하세요. 여권 보여 주시겠어요?', '네, 여기 있습니다.', 'Sure, here it is.'],
    ['Window seat or aisle seat?', '창가 자리요, 복도 자리요?', '가능하면 창가 자리로 주세요.', 'A window seat, if possible.'],
    ['Are you checking any bags?', '부치실 짐 있으세요?', '네, 이 가방 하나 부칠게요.', 'Yes, I\'d like to check this bag.'],
    ['Here is your boarding pass.', '탑승권 여기 있습니다.', '탑승은 언제 시작해요?', 'When does boarding start?'],
    ['At ten fifteen, at gate twelve.', '10시 15분, 12번 탑승구입니다.', '12번 탑승구는 어떻게 가요?', 'How do I get to gate twelve?']]);
  add(2, '호텔에서 불편 말하기', '방에 문제가 있어 프런트에 말해요.', 'a polite hotel receptionist', '옆방이 너무 시끄러워요.', ['문제 말하기', '부탁하기', '체크아웃 묻기'], [
    ['Front desk, how may I help you?', '프런트입니다, 무엇을 도와드릴까요?', '방에 뜨거운 물이 안 나와요.', 'There\'s no hot water in my room.'],
    ['I\'m so sorry about that.', '정말 죄송합니다.', '사람을 보내 주실 수 있어요?', 'Could you send someone, please?'],
    ['Yes, right away. Anything else?', '네, 바로요. 다른 건요?', '수건도 더 필요해요.', 'I also need more towels.'],
    ['No problem. We\'ll bring them up.', '네. 올려다 드릴게요.', '와이파이 비밀번호가 뭐예요?', 'What\'s the Wi-Fi password?'],
    ['It\'s on the card in your room.', '방 안 카드에 있어요.', '체크아웃은 몇 시예요?', 'What time is check-out?']]);
  add(2, '날씨와 계절 이야기', '길에서 만난 이웃과 날씨 이야기를 해요.', 'a chatty neighbor', '이번에는 여름휴가 이야기를 해요.', ['날씨 말하기', '좋아하는 계절과 이유 말하기', '걱정해 주기'], [
    ['It\'s freezing today, isn\'t it?', '오늘 정말 춥죠?', '네, 어제보다 더 추워요.', 'Yes, it\'s colder than yesterday.'],
    ['They say it might snow tonight.', '오늘 밤 눈이 올지도 모른대요.', '저는 눈 오는 날을 좋아해요.', 'I like snowy days.'],
    ['Really? Which season do you like best?', '정말요? 어느 계절이 제일 좋아요?', '날씨가 좋아서 가을이 제일 좋아요.', 'I like fall the best because the weather is nice.'],
    ['Same here. The leaves are beautiful.', '저도요. 단풍이 예쁘죠.', '가을에는 산에 자주 가요.', 'I often go to the mountains in the fall.'],
    ['Well, I should go in. It\'s cold!', '자, 저는 들어가야겠어요. 춥네요!', '따뜻하게 지내시고 조심히 들어가세요.', 'Stay warm and take care.']]);
  add(2, '전화로 이야기하기', '회사에 전화해서 담당자 제인을 찾아요.', 'a receptionist at Jane\'s office', '전화가 자꾸 끊겨요.', ['누구인지 밝히기', '용건 말하기', '말 전해 달라고 하기'], [
    ['Good morning. How can I help you?', '안녕하세요. 무엇을 도와드릴까요?', '안녕하세요, 저 ○○인데요. 제인 씨 계세요?', 'Hello, this is Minsu. Is Jane available?'],
    ['She\'s out right now.', '지금 자리에 안 계세요.', '언제 돌아오세요?', 'When will she be back?'],
    ['Around six, I think.', '6시쯤일 거예요.', '메시지를 남겨도 될까요?', 'Can I leave a message?'],
    ['Sure, go ahead.', '네, 말씀하세요.', '저한테 전화해 달라고 전해 주세요.', 'Please tell her to call me back.'],
    ['Okay. Does she have your number?', '네. 제인 씨가 번호를 알고 계세요?', '네, 제 번호를 알아요.', 'Yes, she knows my number.']]);

  // ───────── 3단계 일상: 두세 문장으로 이어 말하기
  add(3, '내 일 소개하기', '모임에서 만난 사람이 무슨 일을 하는지 물어요.', 'a curious person at a social gathering', '이번에는 앞으로 하고 싶은 일을 물어요.', ['하는 일 말하기', '좋은 점 말하기', '힘든 때 이겨 내는 법 말하기'], [
    ['So, what do you do for a living?', '무슨 일 하세요?', '저는 작은 회사에서 일해요. 고객 응대를 맡고 있어요.', 'I work for a small company. I\'m in charge of customer service.'],
    ['How long have you been doing that?', '그 일을 얼마나 오래 하셨어요?', '이 일을 한 지 3년쯤 됐어요.', 'I\'ve been doing it for about three years.'],
    ['What do you like about it?', '어떤 점이 좋아요?', '사람들을 도와주는 게 좋아요.', 'I enjoy helping people.'],
    ['And what\'s the hard part?', '힘든 점은요?', '바쁠 때는 스트레스를 많이 받아요.', 'When it gets busy, I get really stressed.'],
    ['How do you deal with that?', '그럴 땐 어떻게 해요?', '저녁에 산책하면 기분이 나아져요.', 'Taking a walk in the evening makes me feel better.']]);
  add(3, '물건 환불하기', '산 물건에 문제가 있어 가게에 다시 왔어요.', 'a store clerk at the returns counter', '영수증을 잃어버렸어요.', ['문제 설명하기', '원하는 것 말하기', '조건 확인하기'], [
    ['Hi, how can I help you today?', '안녕하세요, 무엇을 도와드릴까요?', '이걸 어제 샀는데 작동이 안 돼요.', 'I bought this yesterday, but it doesn\'t work.'],
    ['I\'m sorry to hear that. What happens?', '죄송합니다. 어떻게 안 되나요?', '충전을 해도 켜지지 않아요.', 'It won\'t turn on even after I charge it.'],
    ['I see. Would you like to exchange it?', '그렇군요. 교환해 드릴까요?', '교환보다는 환불을 받고 싶어요.', 'I\'d rather get a refund.'],
    ['Do you have the receipt with you?', '영수증 가지고 계세요?', '네, 영수증이랑 상자 다 가져왔어요.', 'Yes, I brought the receipt and the box.'],
    ['Great. The refund will go back to your card.', '좋습니다. 카드로 환불될 거예요.', '카드로 언제쯤 들어올까요?', 'When will it show up on my card?']]);
  add(3, '여행 계획 세우기', '친구 클레어와 여행을 계획해요.', 'a friend planning a trip together', '예산이 생각보다 적어요.', ['가고 싶은 곳 말하기', '이유 말하기', '할 일 나누기'], [
    ['We finally have time off! Where should we go?', '드디어 쉬네요! 어디로 갈까요?', '저는 바다 근처로 가고 싶어요.', 'I\'d like to go somewhere near the ocean.'],
    ['Good idea. How many days?', '좋아요. 며칠이요?', '사흘이면 충분할 것 같아요.', 'I think three days will be enough.'],
    ['Should we drive or take a train?', '운전할까요, 기차 탈까요?', '기차가 더 편하고 빨라요.', 'The train is faster and more comfortable.'],
    ['True. What do you want to do there?', '맞아요. 거기서 뭐 하고 싶어요?', '해산물을 먹고 바닷가를 걷고 싶어요.', 'I want to eat seafood and walk along the beach.'],
    ['Sounds perfect. Who books what?', '완벽해요. 누가 뭘 예약할까요?', '제가 호텔을 예약할 테니 기차표를 알아봐 주시겠어요?', 'I\'ll book the hotel, so could you look into the train tickets?']]);
  add(3, '의견이 다를 때 부드럽게', '저녁 메뉴를 두고 의견이 갈려요.', 'a friend with strong food opinions', '이번에는 영화를 고르며 의견이 갈려요.', ['이해한다고 말하기', '다른 의견 말하기', '중간 방법 내기'], [
    ['I think we should get pizza again.', '또 피자 먹는 게 좋겠어요.', '좋긴 한데, 지난번에도 먹었잖아요.', 'That sounds good, but we had it last time.'],
    ['But everyone likes pizza!', '그래도 다들 피자를 좋아하잖아요!', '무슨 말인지 알아요. 그래도 좀 건강한 게 좋겠어요.', 'I see your point, but I\'d prefer something healthier.'],
    ['Like what?', '예를 들면요?', '비빔밥은 어때요? 채소가 많이 들어가요.', 'How about bibimbap? It has a lot of vegetables.'],
    ['Hmm, I\'m not sure that\'ll fill me up.', '음, 배가 안 찰 것 같은데요.', '그럼 둘 다 시켜서 나눠 먹어요.', 'Then let\'s order both and share.'],
    ['Okay, you win!', '좋아요, 제가 졌어요!', '이해해 줘서 고마워요.', 'Thanks for understanding.']]);
  add(3, '집에 문제가 생겼을 때', '집주인에게 고장 난 것을 알려요.', 'a landlord on the phone', '고치는 사람이 약속 시간에 안 왔어요.', ['상황 설명하기', '얼마나 급한지 말하기', '시간 맞추기'], [
    ['Oh, hi! Is everything okay with the apartment?', '아, 안녕하세요! 집에 별일 없으세요?', '그게, 부엌 싱크대에서 물이 새요.', 'Not really. The kitchen sink is leaking.'],
    ['Oh no. How bad is it?', '저런. 얼마나 심해요?', '너무 심해서 바닥이 온통 물이에요.', 'It\'s so bad that there\'s water all over the floor.'],
    ['Did you turn off the water?', '물은 잠그셨어요?', '네, 아까 잠갔어요.', 'Yes, I turned it off a while ago.'],
    ['Good. I can send someone tomorrow.', '잘하셨어요. 내일 사람을 보낼 수 있어요.', '가능하면 오늘 와 주시면 좋겠어요.', 'If possible, I\'d like someone to come today.'],
    ['Let me see. Is this evening okay?', '잠시만요. 오늘 저녁 괜찮으세요?', '네, 여섯 시 이후에는 집에 있을 거예요.', 'Yes, I\'ll be home after six.']]);
  add(3, '건강과 운동 습관', '클레어와 운동 습관을 이야기해요.', 'a friend who wants to start exercising', '무릎이 아파서 운동을 쉬고 있어요.', ['습관 말하기', '바뀐 점 말하기', '조언하기'], [
    ['I need to exercise more. What do you do?', '운동을 더 해야겠어요. 어떻게 하세요?', '저는 일주일에 세 번 운동하려고 해요.', 'I try to work out three times a week.'],
    ['Impressive! Was it hard at first?', '대단해요! 처음엔 힘들었어요?', '처음에는 힘들었지만 익숙해졌어요.', 'It was hard at first, but I got used to it.'],
    ['Have you noticed any changes?', '달라진 점이 있어요?', '잠을 더 잘 자고 덜 피곤해요.', 'I sleep better and feel less tired.'],
    ['I always give up after a week.', '저는 늘 일주일이면 포기해요.', '하루에 10분만 해 보는 게 어때요?', 'Why don\'t you try just ten minutes a day?'],
    ['Only ten minutes? I can do that.', '10분만요? 할 수 있겠어요.', '꾸준히 하는 게 제일 중요해요.', 'The most important thing is to keep going.']]);
  add(3, '어린 시절 이야기하기', '어릴 때 기억을 이야기해요.', 'a friend sharing childhood memories', '가장 기억에 남는 여행을 이야기해요.', ['예전 습관 말하기', '사건 말하기', '느낌 말하기'], [
    ['What were you like as a child?', '어릴 때 어땠어요?', '저는 꽤 조용한 아이였어요.', 'I was a pretty quiet kid.'],
    ['Really? What did you use to do for fun?', '정말요? 뭐 하고 놀았어요?', '밖에서 친구들과 축구를 하곤 했어요.', 'I used to play soccer outside with my friends.'],
    ['Do you remember a funny story?', '재미있는 일 기억나요?', '한번은 길을 잃어서 경찰이 집에 데려다줬어요.', 'One time I got lost, and a police officer took me home.'],
    ['Oh my! Were you scared?', '세상에! 무서웠어요?', '무서웠지만 지금 생각하면 웃겨요.', 'I was scared, but it\'s funny when I think about it now.'],
    ['Do you miss those days?', '그때가 그리워요?', '가끔요. 그때는 걱정이 없었거든요.', 'Sometimes. I had no worries back then.']]);
  add(3, '길에서 도움 주기', '외국인 여행자가 길을 물어요.', 'a tourist visiting Korea', '여행자가 지갑을 잃어버렸어요.', ['길 알려 주기', '교통편 설명하기', '추천하기'], [
    ['Excuse me, how do I get to the market?', '실례합니다, 시장에 어떻게 가요?', '버스를 타세요. 두 정거장이면 돼요.', "Just take the bus. It's only two stops."],
    ['Which bus should I take?', '어떤 버스를 타요?', '저기 정류장에서 8번 버스를 타세요.', 'Take the number eight bus from that stop over there.'],
    ['Can I pay in cash?', '현금으로 내도 돼요?', '현금은 안 될 수도 있어요. 교통카드가 더 편해요.', 'You may not be able to use cash. A transit card is easier.'],
    ['Good to know. What should I eat there?', '알려 줘서 고마워요. 거기서 뭘 먹으면 좋아요?', '떡볶이를 꼭 드셔 보세요. 조금 매워요.', 'You should try tteokbokki. It\'s a little spicy.'],
    ['I love spicy food! Thank you so much.', '매운 거 좋아해요! 정말 고마워요.', '별말씀을요. 즐거운 여행 하세요!', 'No problem. Enjoy your trip!']]);

  // ───────── 4단계 표현: 자세히 설명하고 설득하기
  add(4, '면접에서 나를 말하기', '새 일자리 면접을 봐요.', 'a warm but professional job interviewer', '예상하지 못한 질문을 받아요.', ['강점과 예 말하기', '어려움을 이겨 낸 일 말하기', '질문하기'], [
    ['Thanks for coming. Could you introduce yourself?', '와 주셔서 감사합니다. 자기소개 부탁드려요.', '저는 5년 동안 이 분야에서 일해 왔고, 팀으로 일하는 걸 좋아해요.', 'I\'ve worked in this field for five years, and I really like working on a team.'],
    ['What would you say is your biggest strength?', '가장 큰 강점이 뭐라고 생각하세요?', '일이 잘못돼도 침착한 편이에요.', 'I tend to stay calm when things go wrong.'],
    ['Can you give me an example?', '예를 들어 주시겠어요?', '작년에 일정이 늦어졌을 때 일을 다시 나눠서 제때 끝냈어요.', 'Last year, when we fell behind schedule, I split up the work differently, and we finished on time.'],
    ['Impressive. Why do you want to join us?', '인상적이네요. 왜 저희와 일하고 싶으세요?', '제가 배운 것을 더 큰 일에 써 보고 싶어서요.', 'I want to use what I\'ve learned on something bigger.'],
    ['Do you have any questions for me?', '저한테 질문 있으세요?', '이 자리에서 가장 중요한 일이 무엇인가요?', 'What\'s the most important part of this role?']]);
  add(4, '값 흥정하고 조건 맞추기', '중고 자전거를 사려고 해요.', 'a person selling a used bike', '집까지 가져다주는 조건을 이야기해요.', ['상태 묻기', '값 깎기', '합의하기'], [
    ['So this is the bike. What do you think?', '이게 그 자전거예요. 어떠세요?', '마음에 들어요. 사신 지 얼마나 됐어요?', 'I like it. How long have you had it?'],
    ['About two years. It rides great.', '2년쯤요. 아주 잘 나가요.', '여기 긁힌 자국이 있네요. 값을 좀 깎아 주실 수 있어요?', 'There\'s a scratch here. Could you lower the price a little?'],
    ['Hmm. I was hoping for two hundred.', '음. 200달러는 받고 싶었는데요.', '오늘 바로 가져가면 160은 어떠세요?', 'How about one sixty if I take it today?'],
    ['One eighty, and I\'ll throw in the lock.', '180에 자물쇠도 드릴게요.', '그 정도면 괜찮네요. 그렇게 해요.', 'That sounds fair. Let\'s do that.'],
    ['Deal! How would you like to pay?', '좋아요! 어떻게 내시겠어요?', '지금 바로 보낼게요. 들어오면 알려 주세요.', 'I\'ll send it right now. Let me know when it comes through.']]);
  add(4, '불만을 정중하게 말하기', '주문한 음식이 잘못 나왔어요.', 'a restaurant manager', '택배가 일주일째 안 와서 전화해요.', ['상황 말하기', '느낀 점 말하기', '해결책 요구하기'], [
    ['Is everything all right with your meal?', '식사는 괜찮으세요?', '사실은 이거 제가 주문한 게 아닌 것 같아요.', "Actually, I don't think this is what I ordered."],
    ['Oh, I\'m terribly sorry. What did you order?', '정말 죄송합니다. 뭘 주문하셨죠?', '고기가 안 들어간 파스타를 시켰는데 고기가 들어 있어요.', 'I ordered pasta without meat, but there\'s meat in it.'],
    ['I\'ll have it remade right away.', '바로 다시 만들어 드리겠습니다.', '감사하지만, 이미 30분을 기다렸어요.', 'I appreciate that, but we\'ve already waited thirty minutes.'],
    ['I completely understand. What can I do?', '충분히 이해합니다. 어떻게 해 드릴까요?', '대신 더 빨리 되는 메뉴로 가져다주시면 좋겠어요.', 'It would be great if you could bring us something quicker instead.'],
    ['Of course, and dessert is on us.', '물론이죠. 디저트는 저희가 드릴게요.', '잘 처리해 주셔서 감사합니다.', 'Thank you for handling this so well.']]);
  add(4, '책과 영화 소개하기', '재미있게 본 이야기를 추천해요.', 'a friend looking for something good to read or watch', '클레어가 싫어하는 장르를 추천해요.', ['줄거리 말하기', '좋았던 점 말하기', '추천하기'], [
    ['Have you read or seen anything good lately?', '요즘 재미있게 본 거 있어요?', '네, 최근에 읽은 책이 정말 인상 깊었어요.', 'Yes, I read a book recently that really stuck with me.'],
    ['Oh? What\'s it about?', '그래요? 무슨 내용이에요?', '모든 걸 잃고 다시 시작하는 남자 이야기예요.', 'It\'s about a guy who loses everything and starts over.'],
    ['Sounds a bit heavy.', '좀 무거울 것 같은데요.', '생각보다 가볍고, 웃긴 부분도 많아요.', 'It\'s lighter than you\'d expect, and it has a lot of funny parts.'],
    ['What stayed with you the most?', '뭐가 가장 기억에 남아요?', '늦었다고 생각할 때도 시작할 수 있다는 점이요.', 'The idea that you can start even when you think it\'s too late.'],
    ['Okay, I\'m convinced.', '좋아요, 설득됐어요.', '다 읽으면 어땠는지 말해 주세요.', 'Let me know what you think when you finish it.']]);
  add(4, '고민 들어 주기', '친구 클레어가 힘든 일을 털어놔요.', 'a friend who is having a hard week', '이번에는 내가 고민을 말하고 조언을 들어요.', ['공감하기', '물어보기', '조심스럽게 조언하기'], [
    ['I\'ve had a really rough week.', '정말 힘든 한 주였어요.', '무슨 일 있었어요? 말하고 싶으면 들을게요.', 'What happened? I\'m here if you want to talk.'],
    ['I worked so hard, but nobody noticed.', '정말 열심히 했는데 아무도 몰라줬어요.', '속상했겠어요. 저라도 그랬을 거예요.', 'That must have been upsetting. I would have felt the same way.'],
    ['I keep thinking I\'m not good enough.', '자꾸 내가 부족하다는 생각이 들어요.', '그렇지 않아요. 얼마나 애썼는지 저는 알아요.', 'That\'s not true. I know how hard you\'ve worked.'],
    ['Thank you. What would you do?', '고마워요. 제 입장이라면 어떻게 하겠어요?', '저라면 하루 쉬고 나서 솔직하게 이야기해 볼 것 같아요.', 'If I were you, I\'d take a day off and then talk about it honestly.'],
    ['Maybe you\'re right.', '그 말이 맞는 것 같아요.', '언제든지 전화해요. 혼자 견디지 않아도 돼요.', 'Call me anytime. You don\'t have to go through this alone.']]);
  add(4, '우리 동네 소개하기', '놀러 온 친구에게 동네를 안내해요.', 'a friend visiting the learner\'s hometown', '비가 와서 실내로 안내해야 해요.', ['동네 특징 말하기', '바뀐 점 말하기', '하루 코스 제안하기'], [
    ['I finally made it! What\'s this town like?', '드디어 왔어요! 이 동네는 어때요?', '큰 도시보다 조용하지만 필요한 건 다 있어요.', 'It\'s quieter than a big city, but it has everything you need.'],
    ['Has it always been like this?', '원래 이랬어요?', '10년 전에는 여기가 전부 논이었어요.', 'Ten years ago, this was all rice fields.'],
    ['Wow. What\'s the best thing about living here?', '와. 여기 사는 가장 좋은 점은요?', '어디에 살든 10분만 걸으면 강이 나온다는 점이요.', 'No matter where you live, the river is only a ten-minute walk away.'],
    ['So, what\'s the plan for today?', '오늘 계획은 뭐예요?', '먼저 시장에서 점심을 먹고, 해 질 무렵에 언덕에 올라가요.', 'First we\'ll have lunch at the market, and then go up the hill around sunset.'],
    ['I can\'t wait!', '기대돼요!', '많이 걸을 테니까 편한 신발을 신는 게 좋을 거예요.', 'You might want to wear comfortable shoes, since we\'ll be walking a lot.']]);
  add(4, '사과하고 바로잡기', '약속을 잊어버려 친구에게 사과해요.', 'a friend who was left waiting', '실수로 다른 사람에게 메시지를 보냈어요.', ['바로 사과하기', '핑계 대지 않고 설명하기', '만회할 방법 말하기'], [
    ['I waited for an hour, you know.', '한 시간이나 기다렸어요.', '정말 미안해요. 완전히 제 잘못이에요.', 'I\'m really sorry. It was completely my fault.'],
    ['What happened? You never forget.', '무슨 일이에요? 잊는 법이 없잖아요.', '날짜를 잘못 적어 놓고 확인하지 않았어요.', 'I wrote down the wrong date and didn\'t double-check.'],
    ['You could have at least called.', '전화라도 할 수 있었잖아요.', '맞아요. 알았을 때 바로 연락했어야 했어요.', 'You\'re right. I should have called as soon as I realized.'],
    ['Well, I\'m glad you\'re okay.', '그래도 무사해서 다행이에요.', '이번 주말에 제가 저녁을 살게요.', 'Let me buy you dinner this weekend.'],
    ['All right, but don\'t be late!', '좋아요, 늦지 마요!', '안 늦을게요! 이번엔 알람을 두 개 맞출 거예요.', 'I won\'t! I\'m setting two alarms this time.']]);
  add(4, '새로운 기술 설명하기', '클레어가 스마트폰 기능을 물어봐요.', 'someone who is not good with technology', '설명했는데도 클레어가 이해하지 못해요.', ['순서대로 설명하기', '쉬운 비유 들기', '이해했는지 확인하기'], [
    ['I can\'t figure out this app.', '이 앱을 모르겠어요.', '생각보다 쉬워요. 하나씩 알려 드릴게요.', 'It\'s easier than it looks. Let me show you step by step.'],
    ['Okay, where do I start?', '네, 어디서부터 시작해요?', '먼저 오른쪽 위에 있는 버튼을 누르세요.', 'First, press the button in the top right corner.'],
    ['Done. Now there is a list.', '했어요. 목록이 나왔어요.', '원하는 것을 고르고 저장을 누르면 돼요.', 'Choose the one you want and then tap save.'],
    ['What if I make a mistake?', '실수하면 어떡해요?', '걱정 마세요. 언제든지 되돌릴 수 있어요.', 'Don\'t worry. You can undo it anytime.'],
    ['Oh, it worked! You\'re a good teacher.', '오, 됐어요! 잘 가르치시네요.', '이제 혼자서 한번 해 보실래요?', 'Now, why don\'t you try it on your own?']]);

  // ───────── 5단계 토론: 의견을 펼치고 이어 가기
  add(5, '집에서 일하기, 좋을까?', '재택근무를 두고 의견을 나눠요.', 'a thoughtful debate partner who likes working in an office', '이번에는 주 4일 근무를 두고 이야기해요.', ['입장 밝히기', '반대 의견 인정하기', '조건 붙여 정리하기'], [
    ['Do you think people work better at home?', '집에서 일이 더 잘된다고 생각해요?', '일의 종류에 따라 다르다고 생각해요.', 'I think it depends on the kind of work.'],
    ['Fair enough. But isn\'t it lonely?', '그럴 수 있죠. 그런데 외롭지 않아요?', '그런 면도 있지만, 출퇴근 시간을 아낄 수 있다는 장점이 더 커요.', 'That\'s true to some extent, but I think the time you save on commuting matters more.'],
    ['Some people say it makes teams weaker.', '팀이 약해진다는 말도 있어요.', '일주일에 한두 번 모이면 그 문제는 해결할 수 있어요.', 'We can solve that by meeting once or twice a week.'],
    ['Would everyone be able to stay focused?', '모두가 집중할 수 있을까요?', '그래서 시간보다 결과로 평가해야 한다고 봐요.', 'That\'s why I believe we should judge people by results, not hours.'],
    ['So where do you land on this?', '그래서 어느 쪽이에요?', '솔직히 저라면 각자 고르게 할 거예요.', "Honestly, I'd just let people choose."]]);
  add(5, 'AI가 일자리를 바꿀까?', 'AI와 일의 미래를 이야기해요.', 'a curious journalist asking follow-up questions', '이번에는 AI가 그린 그림도 예술인지 이야기해요.', ['예측하기', '근거 들기', '내 준비 말하기'], [
    ['Are you worried about AI taking jobs?', 'AI가 일자리를 뺏을까 걱정돼요?', '걱정보다는 기대가 더 커요.', 'I\'m more excited than worried.'],
    ['That\'s refreshing. Why is that?', '신선하네요. 왜요?', '반복되는 일을 AI에게 맡기면 사람은 더 중요한 일에 집중할 수 있으니까요.', 'If we hand repetitive tasks over to AI, people can focus on more important things.'],
    ['But some people will lose their jobs.', '하지만 일자리를 잃는 사람도 있을 거예요.', '맞아요, 그래서 다시 배울 기회가 꼭 있어야 해요.', 'Right, and that\'s why people need a real chance to retrain.'],
    ['How are you preparing yourself?', '어떻게 준비하고 있어요?', '새로운 도구가 나오면 피하지 않고 직접 써 봐요.', 'When a new tool comes out, I try it myself instead of avoiding it.'],
    ['What do you think only people will be able to do in ten years?', '10년 뒤에도 사람만 할 수 있는 일은 뭘까요?', '무엇이 중요한지 정하는 일은 여전히 우리 몫일 것 같아요.', "I think it'll still be up to us to decide what matters."]]);
  add(5, '돈과 행복', '돈이 행복을 만드는지 이야기해요.', 'a philosophical friend at a cafe', '이번에는 시간과 돈 중 무엇이 중요한지 이야기해요.', ['정의하기', '예외 말하기', '내 기준 말하기'], [
    ['Do you believe money can buy happiness?', '돈으로 행복을 살 수 있다고 믿어요?', '어느 정도까지는 그렇다고 생각해요.', 'Up to a point, I think it can.'],
    ['Where do you draw the line?', '어디까지요?', '기본적인 걱정이 사라지면 그다음은 관계가 더 중요해요.', 'Once your basic worries are gone, relationships matter more.'],
    ['Then why do rich people keep working?', '그럼 부자들은 왜 계속 일할까요?', '돈 때문이 아니라 의미를 찾기 위해서일 수도 있어요.', 'Maybe it\'s not about the money but about finding meaning.'],
    ['What does a good life look like to you?', '좋은 삶이란 어떤 거라고 생각해요?', '아침에 일어났을 때 하루가 기대되는 삶이에요.', 'One where I wake up excited about the day.'],
    ['That\'s beautifully put.', '정말 멋진 말이네요.', '아직 거기까지는 못 갔지만, 가까워지고 있어요.', 'I\'m not there yet, but I\'m getting closer.']]);
  add(5, '교육은 어떻게 바뀌어야 할까', '학교와 배움에 대해 이야기해요.', 'an education researcher interviewing the learner', '이번에는 시험이 꼭 필요한지 이야기해요.', ['문제점 짚기', '대안 내기', '경험 연결하기'], [
    ['What did school fail to teach you?', '학교가 가르쳐 주지 못한 건 뭐예요?', '실패를 다루는 방법을 배우지 못했어요.', 'I never learned how to deal with failure.'],
    ['Interesting. How did that affect you?', '흥미롭네요. 어떤 영향이 있었어요?', '틀리는 게 무서워서 말하기를 피했어요.', 'I avoided speaking because I was afraid of making mistakes.'],
    ['How would you change the classroom?', '교실을 어떻게 바꾸고 싶어요?', '정답 외우는 시간은 줄이고 학생들이 질문하는 시간을 늘릴 거예요.', 'I\'d have students spend less time memorizing answers and more time asking questions.'],
    ['Would parents accept that?', '부모들이 받아들일까요?', '결과가 보이기 전까지는 설득하기 어려울 거예요.', "They'd be hard to convince until they saw results."],
    ['What keeps you learning now?', '지금은 무엇 때문에 계속 배워요?', '어제보다 조금 나아졌다는 거요. 그 덕분에 계속하게 돼요.', 'Knowing I\'m a little better than yesterday. That\'s what keeps me going.']]);
  add(5, '환경을 위해 할 수 있는 일', '일상에서 할 수 있는 일을 토론해요.', 'an environmental campaigner', '이번에는 일회용품을 금지할지 이야기해요.', ['현실적인 어려움 말하기', '책임 나누기', '제안하기'], [
    ['Do you think small actions matter?', '작은 행동이 의미 있다고 생각해요?', '하나하나는 별거 아닐지 몰라도, 모이면 정말 커져요.', 'On their own, maybe not much, but they really add up.'],
    ['Many people say it\'s up to companies.', '기업이 할 일이라는 사람도 많아요.', '기업의 책임이 더 크지만, 소비자가 기업에 변화를 요구할 수 있어요.', 'Companies have more responsibility, but consumers can push them to change.'],
    ['What have you changed in your own life?', '본인은 뭘 바꿨어요?', '꼭 필요하지 않을 것 같은 물건은 사기 전에 하루 기다려 봐요.', 'I wait a day before buying something I may not need.'],
    ['Isn\'t that inconvenient?', '불편하지 않아요?', '처음에는 불편했는데, 오히려 돈을 아끼게 됐어요.', 'It was inconvenient at first, but it actually ended up saving me money.'],
    ['What would you ask the government to do?', '정부에는 뭘 요구하고 싶어요?', '새로 사는 것보다 고쳐 쓰는 게 더 싸게 해 주면 좋겠어요.', "I'd want them to make it cheaper to fix things than to replace them."]]);
  add(5, '혼자 사는 삶', '늘어나는 1인 가구에 대해 이야기해요.', 'a radio host interviewing the learner', '이번에는 결혼이 꼭 필요한지 이야기해요.', ['장단점 견주기', '오해 바로잡기', '필요한 것 말하기'], [
    ['More and more people live alone. Why?', '혼자 사는 사람이 늘고 있어요. 왜일까요?', '자기가 원하는 대로 사는 걸 더 중요하게 여기는 것 같아요.', 'I think people care more about living the way they want.'],
    ['Is it freedom or loneliness?', '자유일까요, 외로움일까요?', '둘 다예요. 어떤 날은 자유롭고, 어떤 날은 너무 조용해요.', 'It\'s both. Some days I feel free, and some days it\'s too quiet.'],
    ['What do people get wrong about it?', '사람들이 뭘 오해할까요?', '혼자 산다고 해서 사람을 싫어하는 건 아니에요.', 'Living alone doesn\'t mean you dislike people.'],
    ['What helps on the quiet days?', '조용한 날엔 뭐가 도움이 돼요?', '매주 보는 사람들이 있으면 정말 힘이 돼요.', 'Having people I see every week really helps.'],
    ['What should cities do about it?', '도시는 무엇을 해야 할까요?', '이웃과 그냥 마주칠 수 있는 곳이 더 필요해요.', 'We need more places where you can just run into your neighbors.']]);
  add(5, '선택과 후회', '인생의 큰 결정을 돌아봐요.', 'an old friend having a deep conversation', '이번에는 앞으로 1년의 목표를 이야기해요.', ['가정해서 말하기', '배운 점 말하기', '생각 정리하기'], [
    ['Is there a choice you would make differently?', '다시 한다면 다르게 할 선택이 있어요?', '다시 돌아간다면 좋아하는 일을 더 일찍 시작할 거예요.', 'If I could go back, I would start doing what I love sooner.'],
    ['What held you back?', '뭐 때문에 망설였어요?', '다른 사람들이 어떻게 생각할지 너무 신경 썼어요.', 'I cared too much about what other people would think.'],
    ['Do you regret it?', '후회해요?', '후회한다기보다는 그 일로 많이 배웠어요.', 'I wouldn\'t say I regret it. I learned a lot from it.'],
    ['How do you make decisions now?', '지금은 어떻게 결정해요?', '10년 뒤에 어떤 기분일지 생각해 봐요.', "I ask myself how I'll feel about it in ten years."],
    ['That\'s wise.', '현명하네요.', '완벽한 선택은 없으니, 하나를 고르면 잘되게 만들려고 해요.', 'There\'s no perfect choice, so once I pick one, I try to make it work.']]);
  add(5, '발표하고 질문받기', '짧은 발표를 하고 질문에 답해요.', 'an audience member asking questions after a short talk', '답을 모르는 질문을 받았어요.', ['주제 소개하기', '요점 정리하기', '질문에 대처하기'], [
    ['The floor is yours whenever you\'re ready.', '준비되면 시작하세요.', '오늘은 작은 습관이 어떻게 큰 변화를 만드는지 말씀드리겠습니다.', 'Today I\'d like to talk about how small habits lead to big changes.'],
    ['What\'s your main point?', '핵심이 뭐예요?', '핵심은 의지가 아니라 환경을 바꾸는 것입니다.', 'The key is to change your environment, not your willpower.'],
    ['Could you give us a concrete example?', '구체적인 예를 들어 주시겠어요?', '예를 들어, 책을 베개 위에 두면 자기 전에 읽게 됩니다.', 'For example, if you put a book on your pillow, you\'ll read before bed.'],
    ['Is there any research behind that?', '근거가 되는 연구가 있나요?', '좋은 질문입니다. 정확한 자료는 확인하고 알려 드리겠습니다.', 'That\'s a good question. Let me check the exact source and get back to you.'],
    ['Thank you. Any final words?', '감사합니다. 마지막으로 하실 말씀은요?', '한 가지만 기억해 주세요. 오늘 작게 시작하세요.', 'Just remember one thing: start small today.']]);

  window.LESSONS = S;
  window.LEVELS = [null,
    { n: '첫걸음', d: '짧은 한 문장으로 답해요' }, { n: '기초', d: '이유와 시간을 붙여 말해요' }, { n: '일상', d: '두세 문장을 이어 말해요' }, { n: '표현', d: '자세히 설명하고 설득해요' }, { n: '토론', d: '의견을 펼치고 이어 가요' }];
  // 수준 확인: 아래로 갈수록 어려워요 (맞힌 곳까지가 내 단계)
  // ───────── 새 교재 40과
  add(1, "버스 타고 시내 가기", "버스에 타면서 기사님에게 물어봐요.", "a friendly city bus driver", "이번에는 반대 방향 버스를 탔어요.", ["버스가 어디로 가는지 묻기", "가는 곳 말하기", "내릴 때 알려 달라고 하기"], [
    ["Good morning! Hop on.", "안녕하세요! 타세요.", "이 버스 시내로 가요?", "Does this bus go downtown?"],
    ["Yes, it does.", "네, 가요.", "카드로 내도 돼요?", "Can I pay by card?"],
    ["Sure, tap here. Where are you going?", "그럼요, 여기에 대세요. 어디까지 가세요?", "박물관에 가요.", "I'm going to the museum."],
    ["Okay. That's the fifth stop.", "네. 다섯 번째 정류장이에요.", "얼마나 걸려요?", "How long does it take?"],
    ["About fifteen minutes.", "15분쯤요.", "내릴 때 알려 주세요.", "Please tell me when to get off."]]);
  add(1, "카페에서 자리 찾기", "사람 많은 카페에서 빈자리를 찾았어요.", "a friendly customer at the next table", "이번에는 기차에서 내 자리에 누가 앉아 있어요.", ["빈자리인지 묻기", "가볍게 말 걸기", "상대가 마시는 것 묻기"], [
    ["Hi. Are you looking for a seat?", "안녕하세요. 자리 찾으세요?", "네. 여기 자리 있어요?", "Yes. Is this seat taken?"],
    ["No, go ahead.", "아니요, 앉으세요.", "고마워요! 오늘 사람이 정말 많네요.", "Thanks! It's really busy today."],
    ["Yeah! Is my bag in your way?", "네, 그러네요! 제 가방 때문에 불편하세요?", "아니요, 괜찮아요.", "No, it's fine."],
    ["Good. Your cake looks great!", "다행이네요. 케이크 맛있어 보여요!", "맛있어요. 뭐 마시고 계세요?", "It's delicious. What are you drinking?"],
    ["Green tea. It's really good here.", "녹차요. 여기 녹차 정말 맛있어요.", "좋네요. 다음에 마셔 볼게요.", "Sounds good. I'll try it next time."]]);
  add(1, "이웃집에 놀러 가기", "이웃 클레어가 집에 초대했어요.", "a neighbor welcoming the learner into their home", "이번에는 배가 부른데 음식을 자꾸 더 권해요.", ["선물 건네며 말하기", "집 칭찬하기", "화장실 써도 되는지 묻기"], [
    ["Hi! Come on in!", "안녕하세요! 어서 들어오세요!", "신발 벗을까요?", "Should I take off my shoes?"],
    ["Yes, please. Here are some slippers.", "네. 슬리퍼 여기 있어요.", "고마워요. 이거 선물이에요.", "Thanks. This is for you."],
    ["Oh, you didn't have to! Thank you!", "아이고, 안 사 오셔도 되는데! 고마워요!", "집이 정말 예뻐요!", "Your house is so pretty!"],
    ["Thanks! Do you want some cake?", "고마워요! 케이크 드실래요?", "네, 조금만 주세요.", "Yes, just a little, please."],
    ["Here you go. Make yourself at home.", "여기요. 편하게 계세요.", "화장실 좀 써도 돼요?", "Can I use your bathroom?"]]);
  add(1, "여행지에서 사진 부탁하기", "경치 좋은 곳에서 사진을 부탁해요.", "a cheerful tourist at a scenic spot", "이번에는 사진이 흐리게 나왔어요.", ["사진 찍어 달라고 하기", "한 장 더 부탁하기", "나도 찍어 주겠다고 말하기"], [
    ["Wow, what a beautiful view!", "와, 경치 정말 멋지네요!", "그러게요! 사진 좀 찍어 주실래요?", "It is! Can you take my picture?"],
    ["Sure! Which button do I press?", "그럼요! 어느 버튼을 눌러요?", "이거요, 바로 여기요.", "This one, right here."],
    ["Okay. One, two, three! How's this?", "네. 하나, 둘, 셋! 어때요?", "좋아요! 한 장 더 찍어 주실래요?", "Great! Can you take one more?"],
    ["Of course. Smile! There you go.", "그럼요. 웃으세요! 됐어요.", "정말 마음에 들어요. 고마워요!", "I love it! Thank you!"],
    ["You're welcome. It's a great spot.", "별말씀을요. 여기 정말 좋네요.", "저도 한 장 찍어 드릴까요?", "Do you want a picture, too?"]]);
  add(1, "친구 생일 축하하기", "오늘은 친구 클레어의 생일이에요.", "a friend whose birthday is today", "이번에는 친구가 새 일자리를 구했대요.", ["축하 인사하기", "생일 계획 묻기", "내 생일 말하기"], [
    ["Guess what? It's my birthday today!", "있잖아요, 오늘 제 생일이에요!", "생일 축하해요! 계획 있어요?", "Happy birthday! Do you have any plans?"],
    ["Yes, dinner with my sister.", "네, 여동생이랑 저녁 먹기로 했어요.", "재미있겠네요! 어디로 가요?", "That sounds fun! Where are you going?"],
    ["A small Italian place. When's your birthday?", "작은 이탈리아 식당이요. 생일이 언제예요?", "제 생일은 5월이에요.", "My birthday is in May."],
    ["Oh, nice! Do you like birthday parties?", "오, 좋네요! 생일 파티 좋아해요?", "별로요. 조용히 저녁 먹는 게 좋아요.", "Not really. I like quiet dinners."],
    ["Me too! Well, I have to get ready.", "저도요! 이제 나갈 준비를 해야겠어요.", "오늘 저녁 즐겁게 보내요!", "Have fun tonight!"]]);
  add(1, "택시 타고 호텔 가기", "택시를 타고 기사님에게 호텔 주소를 보여 줘요.", "a polite taxi driver", "이번에는 길이 막혀서 늦을 것 같아요.", ["가는 곳 말하기", "소리 줄여 달라고 하기", "내릴 곳 말하기"], [
    ["Hello! Where to?", "안녕하세요! 어디로 모실까요?", "이 호텔로 가 주세요.", "To this hotel, please."],
    ["Sure. Do you have any bags?", "네. 짐 있으세요?", "네, 이거 하나요.", "Yes, just this one."],
    ["Okay. Is the music too loud?", "네. 음악 소리가 너무 큰가요?", "조금요. 소리 좀 줄여 주실래요?", "A little. Can you turn it down?"],
    ["No problem. Is that better?", "그럼요. 이제 괜찮으세요?", "네, 고마워요. 거의 다 왔어요?", "Yes, thanks. Are we almost there?"],
    ["Yes. It's just around the corner.", "네. 바로 저 모퉁이만 돌면 돼요.", "여기서 내려 주시면 돼요.", "You can drop me off here."]]);
  add(1, "공원에서 강아지 만나기", "공원에서 귀여운 강아지를 만났어요.", "a dog owner walking a friendly dog named Max", "이번에는 친구가 자기 고양이를 소개해요.", ["이름과 나이 묻기", "만져도 되는지 묻기", "칭찬하기"], [
    ["Oh, sorry! He's very friendly.", "앗, 죄송해요! 얘가 사람을 좋아해요.", "정말 귀여워요! 이름이 뭐예요?", "He's so cute! What's his name?"],
    ["His name is Max.", "맥스예요.", "몇 살이에요?", "How old is he?"],
    ["He's two. Do you like dogs?", "두 살이에요. 강아지 좋아하세요?", "네! 쓰다듬어도 돼요?", "Yes! Can I pet him?"],
    ["Sure. He loves that!", "그럼요. 정말 좋아해요!", "정말 부드러워요!", "He's so soft!"],
    ["I know! Well, we have to go.", "그렇죠! 이제 가 봐야겠어요.", "잘 가, 맥스! 산책 잘하세요!", "Bye, Max! Enjoy your walk!"]]);
  add(1, "마트에서 물건 찾기", "마트에서 살 물건이 안 보여요.", "a helpful grocery store worker", "이번에는 계산대에서 봉투가 필요해요.", ["어디 있는지 묻기", "세일하는지 묻기", "다시 오겠다고 말하기"], [
    ["Hi! Do you need any help?", "안녕하세요! 도와드릴까요?", "네, 달걀은 어디 있어요?", "Yes, where can I find eggs?"],
    ["They're over there, by the milk.", "저쪽 우유 옆에 있어요.", "고마워요. 세일해요?", "Thanks. Are they on sale?"],
    ["Yes! Buy one, get one free.", "네! 하나 사면 하나 더 드려요.", "와, 정말 좋은 가격이네요!", "Wow, that's a good deal!"],
    ["It ends today. Anything else?", "오늘까지예요. 더 찾으시는 거 있어요?", "현미도 있어요?", "Do you have brown rice, too?"],
    ["Sorry, we're out of brown rice.", "죄송해요, 현미는 다 떨어졌어요.", "괜찮아요. 내일 다시 올게요.", "That's okay. I'll come back tomorrow."]]);
  add(2, "우체국에서 소포 보내기", "캐나다에 사는 친구에게 소포를 보내요.", "a post office clerk", "이번에는 깨지기 쉬운 선물을 보내요.", ["보낼 곳 말하기", "가격 차이 묻기", "걸리는 시간 묻기"], [
    ["Hi there. What are you sending today?", "안녕하세요. 오늘 뭘 보내세요?", "이 소포를 캐나다로 보내고 싶어요.", "I'd like to send this package to Canada."],
    ["Okay. Is there anything breakable inside?", "네. 안에 깨지는 물건 있어요?", "아니요, 옷이랑 과자뿐이에요.", "No, it's just some clothes and snacks."],
    ["Would you like regular mail or express?", "일반으로 하시겠어요, 특급으로 하시겠어요?", "가격 차이가 얼마나 나요?", "What's the difference in price?"],
    ["Regular is twenty dollars, and express is forty-five.", "일반은 20달러, 특급은 45달러예요.", "일반으로 할게요. 도착하는 데 얼마나 걸려요?", "Regular is fine. How long will it take?"],
    ["About ten days. Here's your tracking number.", "열흘쯤요. 배송 조회 번호 여기 있어요.", "네. 인터넷으로 조회할 수 있어요?", "Okay. Can I track it online?"]]);
  add(2, "미용실에서 머리 자르기", "머리를 다듬으러 미용실에 왔어요.", "a friendly hairstylist", "이번에는 다 잘랐는데 아직도 길어요.", ["원하는 길이 말하기", "어울리는 스타일 묻기", "부드럽게 거절하기"], [
    ["Hi, have a seat. What are we doing today?", "안녕하세요, 앉으세요. 오늘은 어떻게 해 드릴까요?", "조금 다듬기만 해 주세요.", "I just want a trim, please."],
    ["Sure. How much should I take off?", "네. 얼마나 자를까요?", "이 정도요. 너무 짧지 않게 해 주세요.", "About this much. Not too short, please."],
    ["Got it. Do you want to try something new?", "알겠어요. 새로운 걸 해 보고 싶으세요?", "글쎄요. 저한테 뭐가 어울릴까요?", "Maybe. What would look good on me?"],
    ["I think a lighter color would suit you.", "더 밝은색이 어울리실 것 같아요.", "좋은 생각이네요. 그런데 오늘은 말고요.", "That's a nice idea, but not today."],
    ["No problem. All done! What do you think?", "괜찮아요. 다 됐어요! 어떠세요?", "정말 좋네요! 머리가 훨씬 가벼워졌어요.", "It looks great! It feels so much lighter."]]);
  add(2, "잃어버린 우산 찾기", "기차에 우산을 두고 내려 분실물 센터에 왔어요.", "a clerk at a train station lost and found", "이번에는 식당에 휴대폰을 두고 왔어요.", ["어디서 잃어버렸는지 말하기", "생김새 말하기", "연락 부탁하기"], [
    ["Lost and found. How can I help you?", "분실물 센터입니다. 무엇을 도와드릴까요?", "기차에 우산을 두고 내린 것 같아요.", "I think I left my umbrella on the train."],
    ["Okay. Which train were you on?", "네. 어느 기차를 타셨어요?", "9시쯤 여기 도착한 기차요.", "The one that got here around nine."],
    ["All right. What does it look like?", "알겠습니다. 어떻게 생겼어요?", "검은색이고 손잡이가 나무예요.", "It's black, and it has a wooden handle."],
    ["Let me check. Sorry, it's not here yet.", "확인해 볼게요. 죄송하지만 아직 안 들어왔어요.", "이런. 언제 다시 와 보면 될까요?", "Oh no. When should I check back?"],
    ["Try tomorrow morning. We get more items overnight.", "내일 아침에 와 보세요. 밤사이에 더 들어오거든요.", "네. 찾으면 전화해 주시겠어요?", "Okay. Could you call me if you find it?"]]);
  add(2, "이웃에게 도움 부탁하기", "무거운 탁자를 혼자 옮기기 힘들어요.", "a kind next-door neighbor", "이번에는 이웃에게 사다리를 빌려요.", ["도와 달라고 하기", "상황 말하기", "고마움 말하기"], [
    ["Hey! Is everything okay?", "어, 괜찮으세요?", "네, 그런데 좀 도와주시겠어요?", "Yes, but could you give me a hand?"],
    ["Of course. What do you need?", "그럼요. 뭐가 필요하세요?", "이 탁자를 위층으로 옮겨야 해요.", "I need to move this table upstairs."],
    ["Okay. Is it heavy?", "네. 무거워요?", "네, 해 봤는데 혼자서는 못 들겠더라고요.", "Yes. I tried, but I couldn't lift it alone."],
    ["Let's do it together. One, two, three!", "같이 해요. 하나, 둘, 셋!", "잠깐만요! 문 조심하세요!", "Wait! Watch out for the door!"],
    ["Oops, that was close! Okay, we did it.", "앗, 부딪힐 뻔했네요! 자, 다 됐어요.", "고마워요! 시원한 거 한 잔 드릴까요?", "Thank you! Can I get you a cold drink?"]]);
  add(2, "부탁을 부드럽게 거절하기", "동료가 주말에 대신 일해 달라고 해요.", "a coworker who needs someone to cover a shift", "이번에는 친구가 차를 빌려 달라고 해요.", ["미안하다고 말하기", "안 되는 이유 말하기", "다른 방법 말하기"], [
    ["Hey, do you have a minute?", "저기, 잠깐 시간 돼요?", "네, 무슨 일이에요?", "Sure. What's going on?"],
    ["Can you cover my shift this Saturday?", "이번 토요일에 저 대신 일해 줄 수 있어요?", "미안하지만 그날은 약속이 있어요.", "I'm sorry, but I have plans that day."],
    ["Oh, I see. How about Sunday?", "아, 그렇군요. 일요일은요?", "일요일도 안 될 것 같아요.", "Sunday doesn't work for me either."],
    ["That's okay. I'll ask someone else.", "괜찮아요. 다른 사람한테 물어볼게요.", "제인한테 물어봤어요? 시간 될지도 몰라요.", "Did you ask Jane? She might be free."],
    ["Good idea! I'll text her now.", "좋은 생각이에요! 지금 문자해 볼게요.", "못 도와줘서 미안해요. 잘 해결되면 좋겠네요!", "Sorry I can't help. I hope it works out!"]]);
  add(2, "친구와 저녁 만들기", "집에서 친구와 저녁을 만들어요.", "a hungry friend cooking dinner with the learner", "이번에는 달걀이 없어서 다른 걸 만들어야 해요.", ["메뉴 제안하기", "재료 말하기", "할 일 부탁하기"], [
    ["I'm so hungry! What should we make?", "너무 배고파요! 뭐 만들까요?", "볶음밥 어때요? 만들기 쉬워요.", "How about fried rice? It's easy to make."],
    ["Perfect. What do we need?", "좋아요. 뭐가 필요해요?", "밥이랑 달걀이랑 채소가 필요해요.", "We need rice, eggs, and some vegetables."],
    ["I have some carrots here.", "여기 당근 있어요.", "좋아요! 작게 썰어 줄래요?", "Great! Can you cut them into small pieces?"],
    ["Done! Should I put them in now?", "다 했어요! 지금 넣을까요?", "아직요. 1분만 더 기다려요.", "Not yet. Let's wait one more minute."],
    ["Okay, it's ready! How does it taste?", "자, 다 됐어요! 맛이 어때요?", "음, 맛있어요! 그런데 소금을 좀 더 넣어야겠어요.", "Mmm, it's good! But it needs more salt."]]);
  add(2, "영화관에서 표 사기", "영화관에서 친구와 볼 영화표를 사요.", "a ticket clerk at a movie theater", "이번에는 산 표의 시간을 바꾸고 싶어요.", ["시간과 장수 말하기", "다음 상영 시간 묻기", "다른 자리 묻기"], [
    ["Hi! Which show would you like?", "안녕하세요! 몇 시 영화로 드릴까요?", "7시 30분 영화로 두 장 주세요.", "Two tickets for the seven thirty show, please."],
    ["I'm sorry, that one is sold out.", "죄송합니다, 그건 매진이에요.", "아쉽네요. 다음 건 몇 시예요?", "That's too bad. When's the next one?"],
    ["There's one at nine fifteen.", "9시 15분에 있어요.", "괜찮아요. 나란히 앉을 수 있어요?", "That's fine. Can we sit together?"],
    ["Yes. How about the front row?", "네. 맨 앞줄은 어떠세요?", "좀 더 뒤쪽 자리는 없어요?", "Do you have anything farther back?"],
    ["Yes, there are two seats in row H.", "네, H열에 두 자리 있어요.", "그게 낫네요. 그걸로 할게요.", "That's better. We'll take those."]]);
  add(2, "수영 수업 등록하기", "동네 문화 센터에서 수업을 알아봐요.", "a staff member at a community center", "이번에는 듣고 싶은 반이 벌써 다 찼어요.", ["관심 있는 수업 말하기", "요일 묻기", "준비물 묻기"], [
    ["Welcome! Are you here to sign up for a class?", "어서 오세요! 수업 등록하러 오셨어요?", "네, 수영 수업에 관심이 있어요.", "Yes, I'm interested in the swimming class."],
    ["Great! Have you taken lessons before?", "좋아요! 전에 배워 보셨어요?", "아니요, 완전 초보예요. 괜찮아요?", "No, I'm a complete beginner. Is that okay?"],
    ["Of course! We have a class for beginners.", "그럼요! 초보자 반이 있어요.", "무슨 요일에 해요?", "What days is the class?"],
    ["Tuesdays and Thursdays at seven in the evening.", "화요일이랑 목요일 저녁 7시예요.", "딱 좋네요. 뭘 가져와야 해요?", "Perfect. What do I need to bring?"],
    ["Just a swimsuit, a cap, and a towel.", "수영복, 수영모, 수건만 있으면 돼요.", "알겠어요. 오늘 등록할 수 있어요?", "Got it. Can I sign up today?"]]);
  add(3, "오랜만에 친구 만나기", "길에서 몇 년 만에 옛 친구를 만났어요.", "an old friend the learner runs into on the street", "이번에는 상대가 누구인지 기억이 안 나요.", ["안부 묻기", "요즘 하는 일 말하기", "다시 연락하자고 말하기"], [
    ["Oh my gosh, is that you? It's been ages!", "와, 이게 누구예요? 정말 오랜만이에요!", "그러게요! 몇 년 만이네요. 어떻게 지냈어요?", "I know! I haven't seen you in years. How have you been?"],
    ["Pretty good! I just moved back here last month.", "잘 지냈어요! 지난달에 여기로 다시 이사 왔어요.", "정말요? 어떻게 돌아오게 됐어요?", "Really? What made you decide to come back?"],
    ["I missed this place. So, what's new with you?", "여기가 그리웠어요. 요즘 어떻게 지내요?", "별일은 없는데, 얼마 전에 요리 수업을 듣기 시작했어요.", "Not much, but I recently started taking a cooking class."],
    ["That's so cool! You look exactly the same, by the way.", "멋지네요! 그런데 예전 모습 그대로예요.", "클레어도요! 하나도 안 변했어요.", "So do you! You haven't changed a bit."],
    ["Ha, thanks! I have to run, but let's catch up soon.", "하하, 고마워요! 지금은 가 봐야 하는데, 조만간 또 봐요.", "좋아요. 전화번호는 그대로예요?", "I'd love that. Do you still have the same phone number?"]]);
  add(3, "인터넷이 안 될 때 전화하기", "인터넷이 끊겨서 고객 센터에 전화해요.", "a patient internet company support agent", "이번에는 고쳤다고 하는데 여전히 안 돼요.", ["언제부터인지 말하기", "해 본 것 말하기", "얼마나 걸릴지 묻기"], [
    ["Thanks for calling. What can I do for you today?", "전화 주셔서 감사합니다. 무엇을 도와드릴까요?", "오늘 아침부터 인터넷이 안 돼요.", "My internet has been down since this morning."],
    ["I'm sorry about that. Have you tried restarting the router?", "불편을 드려 죄송합니다. 공유기를 껐다 켜 보셨나요?", "네, 두 번이나 해 봤는데 그대로예요.", "Yes, I've tried that twice, but it still doesn't work."],
    ["Okay. What color is the light on the front?", "네. 앞쪽 불은 무슨 색이에요?", "빨간색인데 계속 깜빡여요. 안 좋은 거예요?", "It's red, and it keeps blinking. Is that bad?"],
    ["It means there's no signal. We'll fix it from our end.", "신호가 안 잡힌다는 뜻이에요. 저희 쪽에서 고쳐 드릴게요.", "얼마나 걸릴까요? 이따 온라인 회의가 있거든요.", "How long will that take? I have an online meeting later."],
    ["It should be working again within an hour.", "한 시간 안에는 다시 될 거예요.", "알겠습니다. 그때도 안 되면 어떻게 해야 해요?", "Okay. What should I do if it's still not working then?"]]);
  add(3, "친구 선물 함께 고르기", "친구 제인에게 줄 선물을 클레어와 골라요.", "a friend shopping with the learner for a gift for their friend Jane", "이번에는 제인에게 이미 똑같은 스카프가 있대요.", ["선물 제안하고 이유 말하기", "두 가지 비교하기", "돈을 나눠 내자고 말하기"], [
    ["Jane's party is on Saturday. What should we get her?", "제인 파티가 토요일이에요. 뭘 사 줄까요?", "스카프 생각하고 있었어요. 제인이 추위를 많이 타잖아요.", "I was thinking of a scarf, since she always gets cold."],
    ["Nice! What do you think of this red one?", "좋네요! 이 빨간색 어때요?", "예쁘지만, 제인한테는 초록색이 더 어울릴 것 같아요.", "It's pretty, but I think the green one would suit her better."],
    ["You're right. It's a little expensive, though.", "그러네요. 그런데 좀 비싸요.", "그렇긴 하네요. 반씩 나눠 내면 어때요?", "Yeah, it is. What if we split the cost?"],
    ["Good idea! That's only twenty dollars each.", "좋은 생각이에요! 그럼 20달러씩이면 되네요.", "괜찮네요! 포장해 줄 수 있는지도 물어봐요.", "That's not bad! Let's ask if they can gift-wrap it."],
    ["Sure. I really hope she likes it.", "그래요. 제인이 정말 좋아하면 좋겠어요.", "분명 좋아할 거예요. 카드도 같이 쓸까요?", "I'm sure she will. Should we write a card together?"]]);
  add(3, "약속에 늦는다고 전화하기", "저녁 약속에 늦어서 버스 안에서 전화해요.", "a friend already waiting at the restaurant", "이번에는 식당이 문을 닫아서 다른 곳을 정해야 해요.", ["얼마나 늦을지 말하기", "이유 말하기", "먼저 들어가라고 말하기"], [
    ["Hi, I just got here. Where are you?", "저 지금 막 도착했어요. 어디예요?", "정말 미안한데, 20분쯤 늦을 것 같아요.", "I'm so sorry, but I'm running about twenty minutes late."],
    ["Oh, okay. Is everything all right?", "아, 알겠어요. 별일 없는 거죠?", "네, 괜찮아요. 앞에 사고가 나서 버스가 꼼짝도 안 해요.", "Yes, I'm fine. There's an accident, so my bus isn't moving."],
    ["Oh no. Should I wait for you outside?", "저런. 밖에서 기다릴까요?", "아니요, 추워요. 먼저 들어가서 자리 잡는 게 어때요?", "No, it's cold. Why don't you go in and get a table?"],
    ["Okay. Do you want me to order for you?", "네. 먼저 주문해 둘까요?", "그럼 고맙죠. 저는 국수로 시켜 줄래요?", "That would be great. Could you get me the noodle soup?"],
    ["Got it. Don't worry, take your time.", "알겠어요. 걱정 말고 천천히 와요.", "기다려 줘서 고마워요. 거의 다 가면 문자할게요.", "Thanks for waiting. I'll text you when I'm almost there."]]);
  add(3, "황당했던 일 이야기하기", "어젯밤에 있었던 일을 친구에게 들려줘요.", "a friend who loves funny stories", "이번에는 클레어의 실수담을 듣고 맞장구쳐요.", ["이야기 꺼내기", "차례대로 말하기", "상대의 경험 묻기"], [
    ["You look tired. Did something happen last night?", "피곤해 보여요. 어젯밤에 무슨 일 있었어요?", "말해도 안 믿을 거예요. 버스에서 잠들었어요.", "You won't believe this. I fell asleep on the bus."],
    ["Oh no! Did you miss your stop?", "저런! 내릴 곳을 지나쳤어요?", "네, 눈을 떠 보니 종점이었어요.", "Yes, and when I woke up, I was at the last stop."],
    ["No way! So how did you get home?", "말도 안 돼요! 그래서 집에는 어떻게 갔어요?", "그게 막차라서 집까지 걸어가야 했어요.", "It was the last bus, so I had to walk home."],
    ["You walked the whole way! How long did that take?", "그 길을 다 걸어가다니! 얼마나 걸렸어요?", "한 시간 넘게요! 상상이 돼요? 아직도 다리가 아파요.", "Over an hour! Can you imagine? My legs still hurt."],
    ["Well, at least you got some exercise!", "그래도 운동은 됐겠네요!", "그건 그래요! 이런 일 겪어 본 적 있어요?", "That's true! Has anything like that ever happened to you?"]]);
  add(3, "집들이에서 대화 이어 가기", "친구 제인의 집들이에서 처음 보는 사람과 이야기해요.", "a friendly guest at Jane's housewarming party", "이번에는 할 말이 떨어져서 어색해졌어요.", ["어떻게 아는 사이인지 묻기", "음식 이야기하기", "기분 좋게 마무리하기"], [
    ["Hi, I don't think we've met. I'm Claire.", "안녕하세요, 처음 뵙는 것 같네요. 클레어예요.", "반가워요, 클레어. 제인하고는 어떻게 아는 사이예요?", "Good to meet you, Claire. How do you know Jane?"],
    ["We went to college together. How about you?", "대학교를 같이 다녔어요. 제인을 어떻게 아세요?", "전에 같이 일했는데, 지금도 가끔 같이 점심 먹어요.", "We used to work together, and we still have lunch sometimes."],
    ["That's nice. Have you tried the food? It's amazing!", "좋네요. 음식 드셔 보셨어요? 정말 맛있어요!", "아직요. 뭐가 제일 맛있었어요?", "Not yet. Which dish did you like the most?"],
    ["The dumplings! Jane made them herself.", "만두요! 제인이 직접 만들었어요.", "와, 제인이 그렇게 요리를 잘하는 줄 몰랐어요!", "Wow, I had no idea Jane was such a good cook!"],
    ["Me neither! Go get some before they're gone.", "저도요! 다 없어지기 전에 가서 드세요.", "그럴게요. 이야기 나눠서 정말 즐거웠어요.", "I will. It was really nice talking to you."]]);
  add(3, "여행지에서 렌터카 빌리기", "공항에서 예약한 차를 찾으러 왔어요.", "a rental car agent at the airport", "이번에는 예약한 차가 없다고 해요.", ["예약 확인하기", "추천을 정중히 거절하기", "보험과 반납 묻기"], [
    ["Hi, welcome. Do you have a reservation?", "어서 오세요. 예약하셨나요?", "네, ○○ 이름으로 소형차를 예약했어요.", "Yes, I booked a small car under the name Minsu."],
    ["Found it. Would you like a bigger car for ten dollars more?", "찾았습니다. 10달러 더 내시고 큰 차로 바꾸시겠어요?", "고맙지만, 주차하기 쉬운 차가 더 좋아요.", "Thanks, but I'd rather have something easy to park."],
    ["No problem. Would you like to add full insurance?", "알겠습니다. 종합 보험도 추가하시겠어요?", "차를 긁으면 그것도 보험으로 처리돼요?", "If I scratch the car, does that cover it?"],
    ["Yes, scratches are fully covered.", "네, 긁힌 건 전부 보장돼요.", "그럼 추가할게요. 기름은 가득 채워서 반납해야 해요?", "I'll add it, then. Do I have to return it with a full tank?"],
    ["Yes, please. Here are your keys.", "네, 부탁드려요. 열쇠 여기 있습니다.", "고마워요. 차를 다른 지점에 반납해도 돼요?", "Thanks. Can I drop the car off at a different location?"]]);
  add(3, "집 비울 때 화분 부탁하기", "여행 가는 동안 이웃에게 화분을 부탁해요.", "a helpful neighbor who asks for details", "이번에는 고양이를 돌봐 달라고 부탁해요.", ["조심스럽게 부탁하기", "방법 설명하기", "고마움 말하기"], [
    ["Wow, big suitcase! Are you going somewhere?", "와, 가방이 크네요! 어디 가세요?", "네, 일주일 동안 집을 비워요. 부탁 하나 드려도 돼요?", "Yes, I'll be away for a week. Can I ask you a favor?"],
    ["Of course. What is it?", "그럼요. 뭔데요?", "제가 없는 동안 화분에 물 좀 주시겠어요?", "Could you water my plants while I'm away?"],
    ["Sure. How often should I do it?", "네. 얼마나 자주 주면 돼요?", "사흘에 한 번이면 되는데, 작은 건 물을 더 자주 줘야 해요.", "Every three days is fine, but the small one needs water more often."],
    ["Got it. What if you get a package?", "알겠어요. 택배가 오면 어떡할까요?", "괜찮으시면 그냥 문 안쪽에 놔 주세요.", "You can just leave it inside the door, if you don't mind."],
    ["Not at all. Have a great trip!", "그럼요. 여행 잘 다녀오세요!", "정말 고마워요. 올 때 뭐 좀 사다 드릴까요?", "Thank you so much. Can I bring you something back?"]]);
  add(4, "깜짝 파티 함께 준비하기", "친구 제인을 위한 깜짝 파티를 클레어와 준비해요.", "a friend helping to plan a surprise party for their friend Jane", "제인이 파티를 눈치챈 것 같아요.", ["조건 붙여 제안하기", "맡을 일 말하기", "서로 조심할 점 묻기"], [
    ["So, where should we throw this surprise party for Jane?", "자, 제인 깜짝 파티를 어디서 열까요?", "다들 먹을 걸 하나씩 가져온다면 우리 집에서 해도 돼요.", "We could use my place, as long as everyone brings something to eat."],
    ["Great idea! But how do we get her there?", "좋은 생각이에요! 그런데 제인을 어떻게 데려오죠?", "클레어가 제인한테 우리 집에서 뭐 좀 같이 가져오자고 부탁하면 어때요?", "What if you ask her to help you pick something up from my place?"],
    ["Ha, she'd totally believe that. Who's getting the cake?", "하하, 감쪽같이 속겠네요. 케이크는 누가 준비할까요?", "초콜릿 케이크도 괜찮으면 제가 맡을게요.", "I can take care of it if you're okay with chocolate."],
    ["Chocolate is perfect. I just hope nobody spoils the surprise.", "초콜릿이면 딱이죠. 아무도 미리 말 안 하면 좋겠는데요.", "그러네요. 제인 앞에서 아무 말도 하지 말라고 모두에게 한 번 더 말해 둘까요?", "Good point. Should we remind everyone not to say anything in front of her?"],
    ["Yes, I'll text them all tonight.", "네, 제가 오늘 밤에 다 문자 보낼게요.", "좋아요. 제인 표정이 어떨지 너무 기대돼요!", "Great. I can't wait to see the look on her face!"]]);
  add(4, "헬스장 회원권 해지하기", "이사를 가게 되어 다니던 헬스장을 그만두려고 해요.", "a gym staff member who politely tries to keep members from leaving", "남은 기간만큼 환불해 줄 수 없다고 해요.", ["해지 이유 말하기", "권유를 정중히 거절하기", "조건 확인하기"], [
    ["Hi there! What can I do for you today?", "안녕하세요! 오늘은 무엇을 도와드릴까요?", "다음 달에 이사를 가서 회원권을 해지하고 싶어요.", "I'm moving next month, so I'd like to cancel my membership."],
    ["We'd hate to lose you! How about pausing it for three months instead?", "그만두신다니 아쉽네요! 대신 석 달 동안 멈춰 두시는 건 어떠세요?", "제안은 감사하지만, 이미 마음을 정했어요.", "Thanks for the offer, but I've already made up my mind."],
    ["I understand. We do need thirty days' notice, though.", "알겠습니다. 그런데 30일 전에는 알려 주셔야 해요.", "그럼 한 달 치를 더 내야 한다는 말씀이세요?", "Does that mean I'll have to pay for one more month?"],
    ["I'm afraid so, but you can use the gym until then.", "죄송하지만 그렇습니다. 대신 그때까지는 이용하실 수 있어요.", "알겠어요. 종료 날짜를 확인하는 이메일을 보내 주시겠어요?", "Okay, could you send me an email confirming the end date?"],
    ["Sure, I'll send it right now. Anything else?", "네, 지금 바로 보내 드릴게요. 더 필요하신 건요?", "아니요, 다 됐어요. 여기서 운동하는 거 정말 좋았어요.", "No, I'm all set. I've really enjoyed working out here."]]);
  add(4, "친구에게 등산 모임 권하기", "주말마다 심심하다는 클레어에게 등산 모임을 권해요.", "a friend who is bored on weekends but nervous about joining a new group", "모임 전날 클레어가 못 가겠다고 해요.", ["모임 권하기", "안심시키는 말하기", "부담 없이 제안하기"], [
    ["I never do anything fun on weekends anymore.", "요즘은 주말에 재미있는 일이 하나도 없어요.", "우리 등산 모임에 같이 가 볼래요? 분명 좋아할 거예요.", "Why don't you come hiking with my group? I think you'd love it."],
    ["Hiking? I'm so out of shape. I'd slow everyone down.", "등산이요? 체력이 너무 안 좋아서 다들 저 때문에 늦어질 거예요.", "그건 걱정 마요. 천천히 걷고 간식 먹으면서 자주 쉬어요.", "Don't worry about that. We take it slow and stop for snacks a lot."],
    ["That does sound fun, but I won't know anyone.", "재미있을 것 같긴 한데, 아는 사람이 없잖아요.", "저도 처음엔 그랬는데, 다들 반갑게 맞아 줬어요.", "I felt the same way at first, but everyone made me feel welcome."],
    ["Hmm. What if I don't like it?", "음. 마음에 안 들면 어떡해요?", "그럼 다시 안 와도 돼요. 딱 한 번만 해 보면 어때요?", "Then you don't have to come back. Why not try it just once?"],
    ["Okay, just once! What do I need to bring?", "좋아요, 딱 한 번이에요! 뭘 가져가야 해요?", "물이랑 편한 신발만요. 제가 데리러 갈까요?", "Just water and good shoes. Do you want me to pick you up?"]]);
  add(4, "마감 늦춰 달라고 하기", "일이 예상보다 오래 걸려서 팀장 클레어와 상의해요.", "a busy but reasonable team leader", "팀장이 날짜는 절대 바꿀 수 없다고 해요.", ["상황 솔직하게 말하기", "새 날짜 부탁하기", "다른 방법 제안하기"], [
    ["Hey, how's the report coming along?", "보고서는 잘되고 있어요?", "잘되고 있는데, 생각보다 오래 걸리네요.", "It's going well, but it's taking longer than I expected."],
    ["What's slowing you down?", "뭐 때문에 늦어지고 있어요?", "숫자가 몇 개 안 맞아서 전부 다시 확인해야 했어요.", "Some of the numbers didn't match, so I had to check everything again."],
    ["I see. Can you still finish by Wednesday?", "그렇군요. 그래도 수요일까지 끝낼 수 있어요?", "서두르면 되긴 하는데, 금요일까지 시간을 주실 수 있을까요?", "I could rush it, but would it be possible to have until Friday?"],
    ["That's tough. I need something to show the client on Thursday.", "어렵겠는데요. 목요일에 고객에게 보여 줄 게 있어야 해요.", "중요한 부분을 먼저 보내 드리고 나머지는 나중에 드리면 어떨까요?", "What if I send you the main part first and the rest later?"],
    ["That could work. Start with the summary, please.", "그러면 되겠네요. 요약부터 해 주세요.", "그렇게 할게요. 바뀌는 게 있으면 바로 알려 드릴게요.", "Will do. I'll let you know right away if anything changes."]]);
  add(4, "정비소에 차 맡기기", "차에서 이상한 소리가 나서 정비소에 왔어요.", "an honest car mechanic at a repair shop", "고치다 보니 다른 문제도 있다고 전화가 왔어요.", ["문제 자세히 설명하기", "꼭 필요한 수리인지 묻기", "수리비 묻기"], [
    ["Hi there. What's going on with your car?", "안녕하세요. 차가 어떻게 안 좋으세요?", "브레이크를 밟을 때마다 이상한 소리가 나요.", "It makes a strange noise whenever I step on the brakes."],
    ["Let me take a look. ... Okay, your brake pads are worn out.", "한번 볼게요. ... 네, 브레이크 패드가 다 닳았네요.", "이대로 운전해도 안전해요, 아니면 오늘 고쳐야 해요?", "Is it safe to drive like this, or should I get it fixed today?"],
    ["I'd fix it today. Your tires are getting old, too.", "저라면 오늘 고치겠어요. 타이어도 좀 오래됐고요.", "타이어는 나중에 해도 되면, 우선 브레이크만 고치고 싶어요.", "If the tires can wait, I'd like to start with just the brakes."],
    ["That's fine. They should last another few months.", "그러셔도 돼요. 타이어는 몇 달 더 탈 수 있어요.", "비용이 대략 얼마나 들지 알려 주시겠어요?", "Could you give me a rough idea of how much it'll cost?"],
    ["About two hundred dollars. It'll be ready by five.", "200달러쯤이요. 다섯 시까지 해 놓을게요.", "좋아요. 더 고칠 게 있으면 하기 전에 먼저 전화 주세요.", "Sounds good. Please call me before you do any extra work."]]);
  add(4, "여행 중 고생한 이야기", "모임에서 여행하다 고생한 이야기를 서로 들려줘요.", "a cheerful guest at a gathering who loves travel stories", "이번에는 클레어가 여행지에서 가방을 잃어버린 이야기를 해요.", ["맞장구치며 듣고 되묻기", "있었던 일을 순서대로 말하기", "이야기 재미있게 마무리하기"], [
    ["My flight got canceled last week, and I had to sleep at the airport!", "지난주에 비행기가 취소돼서 공항에서 자야 했어요!", "저런, 정말 힘들었겠어요! 그래도 돈은 돌려받았어요?", "Oh no, that sounds awful! Did you at least get your money back?"],
    ["Luckily, yes. Has anything like that ever happened to you?", "다행히 받았어요. 그런 일 겪어 본 적 있어요?", "한번은 휴대폰이 꺼졌는데, 호텔 이름이 기억나지 않았어요.", "My phone died once, and I couldn't remember the name of my hotel."],
    ["No way! What did you do?", "말도 안 돼요! 그래서 어떻게 했어요?", "울기 직전이었는데, 카페 직원이 와서 도와줬어요.", "I was about to cry when a cafe worker came over and helped me."],
    ["Thank goodness! So how did you find your hotel?", "정말 다행이네요! 그래서 호텔은 어떻게 찾았어요?", "알고 보니 바로 길 건너편에 있었어요.", "It turned out it was right across the street."],
    ["What a story! I would've panicked.", "대단한 이야기네요! 저라면 당황했을 거예요.", "지금은 웃을 수 있죠. 지금까지 제일 좋았던 여행은 뭐예요?", "I can laugh about it now. What's the best trip you've ever taken?"]]);
  add(4, "외국인에게 설날 설명하기", "한국에 온 지 얼마 안 된 클레어가 설날을 궁금해해요.", "a foreign coworker who recently moved to Korea", "클레어가 설날에 초대받았는데 뭘 가져갈지 물어봐요.", ["어떤 날인지 설명하기", "풍습과 뜻 말하기", "상대 나라의 명절 묻기"], [
    ["Everyone's leaving town this weekend. What's going on?", "이번 주말에 다들 어디론가 떠나네요. 무슨 일이에요?", "설날이에요. 많은 가족이 한자리에 모이는 날이에요.", "It's Lunar New Year, when a lot of families get together."],
    ["That sounds nice. What do people usually do?", "좋네요. 보통 뭐 해요?", "집집마다 다르지만, 대부분 떡국을 먹어요.", "It depends on the family, but most people eat rice cake soup."],
    ["Is there a special meaning behind the soup?", "떡국에 특별한 뜻이 있어요?", "한 그릇을 다 먹으면 한 살 더 먹는다고들 해요.", "People say you turn a year older once you finish your bowl."],
    ["Ha! Maybe I should skip it this year.", "하하! 올해는 안 먹는 게 좋겠네요.", "안 먹으면 아쉬울걸요! 고향에도 비슷한 명절이 있어요?", "You'd be missing out! Do you have a similar holiday back home?"],
    ["We have Thanksgiving. We all eat way too much.", "추수감사절이 있어요. 다들 너무 많이 먹죠.", "우리랑 똑같네요! 어떤 음식이 제일 기다려져요?", "That sounds just like us! What dish do you look forward to the most?"]]);
  add(4, "발표 연습 듣고 조언하기", "동료 클레어가 발표 연습을 보여 주고 의견을 물어요.", "a nervous coworker practicing a presentation", "클레어가 조언을 듣고 조금 서운해해요.", ["좋은 점 먼저 말하기", "고칠 점 부드럽게 말하기", "용기 북돋아 주기"], [
    ["Okay, that's the whole thing. Be honest. How was it?", "자, 여기까지예요. 솔직하게요. 어땠어요?", "시작 부분이 정말 좋았어요. 바로 집중하게 되던데요.", "I really liked your opening. It got my attention right away."],
    ["Oh, good! And what should I work on?", "아, 다행이다! 그럼 뭘 고치면 좋을까요?", "숫자를 설명할 때는 조금 천천히 하면 좋을 것 같아요.", "You might want to slow down a little when you explain the numbers."],
    ["Yeah, I rush when I'm nervous. Was anything confusing?", "맞아요, 긴장하면 빨라져요. 헷갈리는 부분은 없었어요?", "중간에 조금 헷갈렸어요. 거기서 핵심이 뭐예요?", "I got a bit lost in the middle. What's the main message there?"],
    ["That we can save time by sharing our files.", "파일을 공유하면 시간을 아낄 수 있다는 거예요.", "그럼 그걸 먼저 말하고 자세한 건 뒤에 말하면 어때요?", "Then why don't you say that first and save the details for later?"],
    ["That's so much clearer. I feel better already.", "훨씬 명확하네요. 벌써 마음이 놓여요.", "잘할 거예요. 처음부터 한 번 더 해 볼래요?", "You're going to do great. Do you want to run through it again?"]]);
  add(5, "아이 스마트폰, 언제부터?", "아이에게 스마트폰을 언제 사 줄지 고민하는 클레어와 이야기해요.", "a parent struggling to decide when to give their child a smartphone", "이번에는 수업 시간에 스마트폰을 못 쓰게 할지 이야기해요.", ["걱정하는 점 묻기", "무엇이 더 중요한지 말하기", "중간 방법 제안하기"], [
    ["My ten-year-old keeps begging for a smartphone. Am I being too strict?", "열 살 된 아이가 스마트폰을 사 달라고 계속 졸라요. 제가 너무 엄격한가요?", "꼭 그렇진 않아요. 휴대폰을 사 주면 뭐가 제일 걱정돼요?", "Not necessarily. What worries you the most about getting your kid a phone?"],
    ["Honestly, I'm afraid my kid will never play outside again.", "솔직히 아이가 밖에서 아예 안 놀까 봐 걱정이에요.", "그럴 만해요. 하지만 저는 나이보다 규칙이 더 중요하다고 생각해요.", "That's a fair concern, but I think the rules matter more than the age."],
    ["What kind of rules would actually work with a child?", "아이에게 실제로 통하는 규칙은 어떤 걸까요?", "저라면 아이와 같이 정하겠어요. 스스로 동의한 규칙은 더 잘 지키니까요.", "I'd set them together with your kid, because kids are more likely to follow rules they've agreed to."],
    ["But all the other kids already have one.", "그런데 다른 아이들은 벌써 다 있대요.", "혼자만 없으면 속상하겠지만, 그것만으로 서두를 이유는 안 돼요.", "Being left out is tough, but that alone isn't a good reason to rush."],
    ["You make it sound so simple.", "말로 들으니 참 간단하네요.", "전혀 간단하지 않죠. 통화랑 문자만 되는 휴대폰이면 충분할까요?", "It's not simple at all. Would a phone that only calls and texts be enough?"]]);
  add(5, "하얀 거짓말, 괜찮을까?", "상대를 배려하는 거짓말이 괜찮은지 이야기해요.", "a very direct friend who believes in total honesty", "이번에는 친구의 음식이 맛없을 때 솔직하게 말할지 이야기해요.", ["상대 생각에 되묻기", "예를 들어 설명하기", "솔직함의 기준 말하기"], [
    ["I believe we should always tell the truth, no matter what.", "저는 무슨 일이 있어도 항상 진실을 말해야 한다고 믿어요.", "정말요? 괜히 상처만 주는 말이라도요?", "Really? Even if the truth would hurt someone for no good reason?"],
    ["Yes, because lies always come out in the end.", "네, 거짓말은 결국 다 드러나니까요.", "무슨 말인지 알지만, 거짓말하는 것과 배려하는 건 다르잖아요.", "I see what you mean, but there's a difference between lying and being kind."],
    ["Hmm, how are they different, though?", "음, 그게 어떻게 다른데요?", "친구가 안 예쁜 스웨터를 선물하면, 저는 생각해 줘서 고맙다고 해요.", "If a friend gives me an ugly sweater, I thank them for thinking of me."],
    ["But what if they ask you directly whether you like it?", "그런데 마음에 드냐고 대놓고 물어보면요?", "그럼 솔직하게 말하겠지만, 말은 조심스럽게 고를 거예요.", "Then I'd be honest, but I'd choose my words very carefully."],
    ["Hmm, maybe honesty and kindness can go together.", "음, 솔직함과 배려가 같이 갈 수도 있겠네요.", "맞아요. 나중에 오히려 고마웠던 거짓말을 들은 적 있어요?", "Exactly. Has anyone ever told you a lie that you were grateful for later?"]]);
  add(5, "관광객이 너무 많은 동네", "관광객이 몰리는 동네에서 가게를 하는 클레어와 이야기해요.", "a small shop owner in a neighborhood that is popular with tourists", "이번에는 관광객에게 입장료를 받을지 이야기해요.", ["주민 입장 묻기", "양쪽 입장 비교하기", "해결책 제안하기"], [
    ["Tourists keep my shop open, so I say the more, the better.", "관광객 덕분에 가게가 돌아가니까, 많을수록 좋다고 생각해요.", "그 마음은 알겠어요. 그런데 여기 사는 분들은 어떻게 느껴요?", "I can see why, but how do the people who live here feel?"],
    ["Some complain, but the whole neighborhood benefits, doesn't it?", "불평하는 분도 있지만, 동네 전체에 도움이 되잖아요?", "그런 면도 있지만, 월세를 더 내고 밤에 잠도 못 자는 주민도 있어요.", "In some ways, but some residents pay higher rent and can't sleep at night."],
    ["So should we just keep visitors out?", "그럼 관광객을 아예 못 오게 해야 할까요?", "그렇게까지는 아니에요. 먼저 방문 시간을 제한해 보는 게 나을 것 같아요.", "I wouldn't go that far. Limiting visiting hours might be a better first step."],
    ["That could hurt places like mine that open late.", "저희처럼 늦게까지 여는 가게는 힘들어질 수 있어요.", "좋은 지적이에요. 큰길에 있는 가게만 늦게까지 열면 어떨까요?", "That's a good point. What if only shops on the main street stayed open late?"],
    ["I could live with that. So what makes someone a good visitor?", "그 정도면 괜찮겠네요. 그럼 어떤 사람이 좋은 관광객일까요?", "여기에 실제로 사람들이 산다는 걸 잊지 않는 사람이요.", "A good visitor is someone who remembers that people actually live here."]]);
  add(5, "세대 차이 좁히기", "젊은 동료들과 잘 안 통한다는 클레어와 이야기해요.", "a manager who feels out of touch with their younger coworkers", "이번에는 젊은 직원 클레어가 선배들이 답답하다고 해요.", ["이유를 물어봤는지 묻기", "다른 관점 말하기", "서로 맞추는 방법 말하기"], [
    ["My younger coworkers never answer the phone. It drives me crazy!", "젊은 동료들이 전화를 절대 안 받아요. 정말 답답해요!", "왜 통화보다 문자를 더 좋아하는지 물어본 적 있어요?", "Have you ever asked them why they'd rather text than talk?"],
    ["No, I just assumed they were being rude.", "아니요, 그냥 예의가 없다고 생각했어요.", "예의가 없어서는 아닐 거예요. 생각하고 답할 시간이 필요한 걸 수도 있어요.", "I doubt that's it. They may just want time to think before they answer."],
    ["When I started working, calling was a sign of respect.", "제가 처음 일할 때는 전화하는 게 예의였거든요.", "그렇죠. 하지만 무엇이 예의인지는 세대마다 다르잖아요.", "That makes sense, but what counts as good manners changes with every generation."],
    ["So do I have to do everything their way?", "그럼 뭐든지 그 사람들 방식대로 해야 해요?", "꼭 그런 건 아니에요. 서로 어떤 방식이 편한지 터놓고 말하면 좋겠어요.", "Not really. I think both sides should be open about what works for them."],
    ["All right, I'll bring it up over lunch.", "좋아요, 점심 먹으면서 이야기해 볼게요.", "좋은 생각이에요. 동료들이 꼭 알아줬으면 하는 게 하나 있다면 뭐예요?", "Good idea. What's one thing you wish they understood about you?"]]);
  add(5, "인터넷 소문 가려내기", "클레어가 인터넷에서 본 놀라운 소식을 들려줘요.", "a friend who easily believes surprising stories online", "가족 단체 채팅방에 잘못된 소식이 올라왔어요.", ["어디서 봤는지 묻기", "의심하는 이유 말하기", "확인하는 방법 말하기"], [
    ["Did you hear? There won't be any chocolate left in five years!", "들었어요? 5년 뒤면 초콜릿이 하나도 안 남는대요!", "믿기 어려운데요. 어디서 봤는지 물어봐도 돼요?", "That's hard to believe. Do you mind if I ask where you saw that?"],
    ["In a video. It has a million views, so it must be true.", "영상에서요. 조회수가 백만이니까 틀림없어요.", "많은 사람이 봤다고 해서 꼭 사실인 건 아니에요.", "Just because a lot of people watched it doesn't mean it's true."],
    ["Good point. So how do you check things like this?", "그러네요. 그럼 이런 건 어떻게 확인해요?", "처음 나온 곳을 찾아보고, 다른 데서도 같은 말을 하는지 봐요.", "I look for the original source and see if anyone else is saying the same thing."],
    ["But who has time to do that for everything?", "그런데 그걸 일일이 할 시간이 어디 있어요?", "아무도 없죠. 그래서 저는 남에게 전하려는 것만 확인해요.", "Nobody does, so I only check the things I'm about to share."],
    ["Uh-oh. I already sent it to all my friends.", "이런. 벌써 친구들한테 다 보냈어요.", "누구나 그럴 수 있어요! 아닐 수도 있다고 짧게 보내면 어때요?", "It happens to everyone! Why not send a quick message saying it might be wrong?"]]);
  add(5, "무인 주문기, 편하기만 할까?", "식당에 무인 주문기를 들인 클레어와 이야기해요.", "a restaurant owner who recently replaced the order counter with kiosks", "이번에는 현금을 안 받는 가게에 대해 이야기해요.", ["불편한 손님은 없는지 묻기", "상대 사정 이해하며 부탁하기", "내 생각 한마디로 정리하기"], [
    ["We switched to self-order kiosks last month, and the lines are much shorter.", "지난달에 무인 주문기로 바꿨더니 줄이 훨씬 짧아졌어요.", "그렇겠네요. 그런데 화면을 잘 못 다루는 손님은 어떻게 해요?", "I bet, but what happens when a customer can't figure out the screen?"],
    ["Honestly, a few people have just walked out.", "솔직히 그냥 나가신 분도 몇 분 있어요.", "안타깝네요. 누군가에게 편한 게 다른 사람에게는 벽이 될 수 있어요.", "That's a shame. What's convenient for some people can be a barrier for others."],
    ["I know, but I can't afford to hire a cashier.", "알지만, 계산 직원을 둘 형편이 안 돼요.", "그럴 수 있죠. 손님이 어려워할 때 직원이 나서서 도와줄 수는 없을까요?", "Fair enough. Could someone on your staff just step in when a customer needs help?"],
    ["We could try that. What else would you change?", "그건 해 볼 수 있겠네요. 또 뭘 바꾸면 좋을까요?", "저라면 글자를 키우고 주문 단계를 절반으로 줄이겠어요.", "I'd make the text bigger and cut the number of steps in half."],
    ["You've really thought about this. Are you against machines?", "생각을 정말 많이 하셨네요. 기계를 싫어하세요?", "아니요, 사람이 기술에 맞추는 게 아니라 기술이 사람에게 맞춰야 한다고 봐요.", "No, I just think technology should adapt to people, not the other way around."]]);
  add(5, "의견이 갈린 동료 중재하기", "행사 방식으로 다툰 두 동료 사이에서 의견을 모아요.", "a frustrated coworker who disagrees with another coworker named Daniel", "이번에는 다니엘을 만나 그쪽 이야기를 들어요.", ["들은 말 정리해서 확인하기", "공통점 찾아 말하기", "다음에 할 일 제안하기"], [
    ["Daniel wants to hold the event online, and he won't even listen to me.", "다니엘은 행사를 온라인으로 하자면서 제 말은 듣지도 않아요.", "많이 답답하겠어요. 이번 행사에서 제일 중요하게 생각하는 게 뭐예요?", "I can tell you're frustrated. What matters most to you about this event?"],
    ["I want people to actually meet and talk.", "사람들이 직접 만나서 이야기했으면 좋겠어요.", "그러니까 온라인으로 하면 거리감이 느껴질까 봐 걱정이라는 거죠?", "So you're worried that an online event would feel too distant, right?"],
    ["Exactly! But he only cares about saving money.", "바로 그거예요! 그런데 다니엘은 돈 아낄 생각만 해요.", "사실 다니엘은 멀리 사는 사람들도 함께하면 좋겠다고 했어요.", "Actually, he told me he wants people who live far away to join, too."],
    ["Oh. He never said that to me.", "아. 저한테는 그런 말 안 했는데요.", "들어 보니 두 사람이 원하는 건 같네요. 사람들을 모으는 거요.", "It sounds like you both want the same thing, which is bringing people together."],
    ["I guess we do. So what do we do now?", "그런 것 같네요. 그럼 이제 어떻게 하죠?", "내일 셋이 같이 앉아서 두 방법을 비교해 보면 어때요?", "Why don't the three of us sit down tomorrow and compare the two options?"]]);
  add(5, "도시와 시골, 어디서 살까?", "도시를 떠날까 고민하는 친구 클레어와 이야기해요.", "a friend who lives in a big city and dreams of moving to the countryside", "이번에는 외국에서 1년 살아 보는 것을 이야기해요.", ["현실적인 점 묻기", "도시와 시골 비교하기", "먼저 해 볼 방법 권하기"], [
    ["I'm seriously thinking about leaving the city for a quiet village.", "도시를 떠나 조용한 마을로 갈까 진지하게 생각 중이에요.", "와, 큰 결심이네요! 도시의 뭐가 제일 그리울 것 같아요?", "Wow, that's a big step! What would you miss the most about the city?"],
    ["Probably nothing. I'm sick of the crowds and the noise.", "아마 없을걸요. 사람 많고 시끄러운 게 지겨워요.", "이해해요. 그런데 조용한 것도 시간이 지나면 지루할 수 있어요.", "I get that, but peace and quiet can get boring after a while."],
    ["Boring sounds wonderful right now! Where would you rather live?", "지금은 지루한 게 최고 같아요! 어디서 살고 싶어요?", "자연을 정말 좋아하지만, 저는 필요한 게 다 가까이 있는 곳이 좋아요.", "As much as I love nature, I'd rather live close to everything I need."],
    ["So you think I'm making a mistake?", "그럼 제가 실수하는 것 같아요?", "실수라는 건 아니지만, 놀러 가는 것과 사는 건 다르잖아요.", "I wouldn't say that, but visiting a place isn't the same as living there."],
    ["That's true. I've only ever been there in the summer.", "맞아요. 거기엔 여름에만 가 봤어요.", "그럼 결정하기 전에 올겨울에 거기서 한 달만 살아 보는 건 어때요?", "Then how about renting a place there for a month this winter before you decide?"]]);

  // ───────── 꼭 필요한 순간: 단계마다 하나씩
  add(1, "입국 심사 받기", "외국 공항에 막 도착해서 입국 심사를 받아요.", "a polite immigration officer at an airport", "이번에는 심사관이 돌아가는 비행기를 물어봐요.", ["온 이유 말하기", "머무는 기간 말하기", "묵는 곳 말하기"], [
    ["Hello. Can I see your passport, please?", "안녕하세요. 여권 보여 주시겠어요?", "네, 여기 있어요.", "Yes, here you go."],
    ["Thank you. Why are you visiting?", "감사합니다. 왜 오셨어요?", "휴가로 왔어요.", "I'm here on vacation."],
    ["How long will you stay?", "얼마나 계실 거예요?", "5일 있을 거예요.", "I'll stay for five days."],
    ["And where are you staying?", "어디에서 지내세요?", "시내에 있는 호텔에서 지내요.", "I'm staying at a hotel downtown."],
    ["Okay. Enjoy your trip!", "됐습니다. 즐거운 여행 하세요!", "고맙습니다. 좋은 하루 보내세요!", "Thank you. Have a nice day!"]]);
  add(2, "카드 결제가 안 될 때", "가게에서 계산하는데 카드가 되지 않아요.", "a cashier at a gift shop", "이번에는 같은 물건이 두 번 계산됐어요.", ["문제 물어보기", "다른 방법 말하기", "영수증 확인하기"], [
    ["I'm sorry, your card didn't go through.", "죄송한데, 카드 결제가 안 됐어요.", "이상하네요. 한 번 더 해 주시겠어요?", "That's strange. Could you try it again?"],
    ["It still says no. Do you have another card?", "여전히 안 돼요. 다른 카드 있으세요?", "네, 이 카드로 해 볼게요.", "Yes, let me try this one."],
    ["That one worked. Would you like a receipt?", "이건 됐어요. 영수증 드릴까요?", "네, 주세요. 첫 번째 카드는 결제 안 된 거 맞죠?", "Yes, please. You didn't charge the first card, right?"],
    ["Right, it was only charged once.", "맞아요, 한 번만 결제됐어요.", "다행이네요. 포장도 해 주실 수 있어요?", "Good. Could you gift-wrap it, too?"],
    ["Of course. It'll take two minutes.", "그럼요. 2분이면 돼요.", "괜찮아요. 여기서 기다릴게요.", "That's fine. I'll wait here."]]);
  add(3, "다친 사람 도와 신고하기", "길에서 넘어진 사람을 보고 긴급 전화를 걸어요.", "a calm emergency call operator", "이번에는 다친 사람이 괜찮다며 일어나려고 해요.", ["무슨 일인지 말하기", "있는 곳 말하기", "다친 사람 상태 말하기"], [
    ["Emergency services. What happened?", "긴급 신고 센터입니다. 무슨 일인가요?", "어떤 남자분이 계단에서 넘어져서 못 일어나요.", "A man fell down the stairs, and he can't get up."],
    ["Okay. Where are you right now?", "네. 지금 어디 계세요?", "중앙역 2번 출구 앞이에요.", "We're in front of exit two at Central Station."],
    ["Is he awake and breathing?", "의식이 있고 숨을 쉬나요?", "네, 말은 할 수 있는데 다리가 아프대요.", "Yes, he can talk, but he says his leg hurts."],
    ["Help is on the way. Please don't move him.", "구급대가 가고 있어요. 그분을 움직이지 마세요.", "알겠어요. 얼마나 걸릴까요?", "All right. How soon will they get here?"],
    ["About five minutes. Can you stay with him?", "5분쯤이요. 옆에 있어 주실 수 있어요?", "네, 올 때까지 같이 있을게요.", "Sure, I'll stay with him until they get here."]]);
  add(4, "온라인 회의에서 말하기", "여러 나라 사람이 모인 온라인 회의에 들어왔어요.", "a project leader running an online meeting", "이번에는 회의 중에 클레어의 소리가 자꾸 끊겨요.", ["소리 문제 알리기", "진행 상황 말하기", "다음 할 일 정하기"], [
    ["Hi, everyone. Can you all hear me okay?", "안녕하세요, 여러분. 제 말 잘 들리세요?", "소리가 조금 끊겨요. 다시 한번 말씀해 주시겠어요?", "You're breaking up a little. Could you say that again?"],
    ["Is this better? Let's start with a quick update from you.", "이제 괜찮나요? 간단한 진행 상황부터 들어 볼게요.", "네, 잘 들려요. 저희 쪽은 절반쯤 끝났고 일정대로 가고 있어요.", "Yes, much better. We're about halfway done, and we're on schedule."],
    ["Great. Is there anything slowing you down?", "좋아요. 늦어지는 부분이 있나요?", "한 가지요. 아직 디자인 파일을 기다리고 있어요.", "Just one thing. We're still waiting for the design files."],
    ["Oh, I thought we'd sent those.", "아, 보낸 줄 알았어요.", "제가 놓쳤을 수도 있어요. 회의 끝나고 다시 보내 주시겠어요?", "I may have missed them. Could you send them again after the meeting?"],
    ["Sure. Anything else before we finish?", "그럼요. 끝내기 전에 더 하실 말씀 있나요?", "오늘 정한 내용을 제가 정리해서 모두에게 보낼게요.", "I'll write up what we decided today and send it to everyone."]]);
  add(5, "일자리 제안 조건 협상하기", "마음에 드는 회사에서 제안을 받고 조건을 이야기해요.", "a friendly hiring manager who has some limits", "이번에는 연봉은 못 올리지만 다른 것은 바꿀 수 있다고 해요.", ["고마움과 관심 표현하기", "원하는 조건과 이유 말하기", "서로 맞는 방법 찾기"], [
    ["We'd love to have you on the team. What do you think of the offer?", "저희 팀에 꼭 모시고 싶어요. 제안은 어떠세요?", "제안해 주셔서 정말 기뻐요. 결정하기 전에 몇 가지 여쭤보고 싶어요.", "I'm really excited about the offer. Before I decide, I'd like to ask about a few things."],
    ["Of course. What's on your mind?", "물론이죠. 어떤 점이 궁금하세요?", "제 경력을 생각하면 조금 더 높은 연봉을 바랐어요.", "Given my experience, I was hoping for something a little higher."],
    ["I understand, but our budget is pretty tight this year.", "이해해요. 하지만 올해는 예산이 꽤 빠듯해요.", "그렇다면 여섯 달 뒤에 연봉을 다시 이야기할 수 있을까요?", "In that case, could we review the salary again after six months?"],
    ["That's possible. Is there anything else that matters to you?", "그건 가능해요. 또 중요하게 생각하시는 게 있나요?", "일주일에 이틀은 집에서 일할 수 있으면 큰 도움이 될 것 같아요.", "Being able to work from home two days a week would make a big difference."],
    ["I think we can make that work.", "그건 맞춰 드릴 수 있을 것 같아요.", "좋습니다. 이 내용을 서면으로 보내 주시면 금요일까지 답을 드릴게요.", "That's great. If you could put it in writing, I'll give you an answer by Friday."]]);

  // 배운 문장을 내 이야기로 바꿔 말하기: [할 일, 문장 틀]
  const ME = {
    '1-1': ["내가 사는 동네를 말해 보세요", "I live in ___."],
    '1-2': ["내가 자주 마시는 걸 주문해 보세요", "Can I have ___, please?"],
    '1-3': ["내가 일어나는 시간을 말해 보세요", "I get up at ___."],
    '1-4': ["내가 좋아하는 것을 말해 보세요", "I like ___."],
    '1-5': ["가고 싶은 곳이 어디에 있는지 물어보세요", "Excuse me, where is ___?"],
    '1-6': ["요즘 사고 싶은 물건을 찾는다고 말해 보세요", "I'm looking for ___."],
    '1-7': ["우리 가족을 소개해 보세요", "I have ___."],
    '1-8': ["뜻이 궁금한 영어 단어를 물어보세요", "What does ___ mean?"],
    '2-1': ["내가 먹고 싶은 음식을 시켜 보세요", "I'd like to have ___."],
    '2-2': ["지난 주말에 내가 한 일을 말해 보세요", "Last weekend, I ___."],
    '2-3': ["이번 주에 내가 시간 되는 날을 말해 보세요", "I'm free on ___. How about ___?"],
    '2-4': ["약을 언제 먹는지 물어보세요", "Should I take it ___?"],
    '2-5': ["비행기에서 앉고 싶은 자리를 말해 보세요", "I'd like ___, if possible."],
    '2-6': ["호텔에서 내가 부탁하고 싶은 것을 말해 보세요", "Could I have ___, please?"],
    '2-7': ["내가 좋아하는 계절과 이유를 말해 보세요", "I like ___ the best because ___."],
    '2-8': ["회사에 전화해서 담당자를 바꿔 달라고 해 보세요", "Hello, this is ___. Is ___ available?"],
    '3-1': ["내가 하는 일을 말해 보세요. 회사 이름은 빼도 돼요", "I work for ___. I'm in charge of ___."],
    '3-2': ["산 물건에 문제가 있었던 일을 말해 보세요", "I bought ___, but ___."],
    '3-3': ["내가 가고 싶은 여행지와 이유를 말해 보세요", "I'd like to go to ___ because ___."],
    '3-4': ["내가 더 먹고 싶은 메뉴를 부드럽게 말해 보세요", "I see your point, but I'd prefer ___."],
    '3-5': ["우리 집에서 고치고 싶은 것을 말해 보세요", "The ___ in my house ___."],
    '3-6': ["내가 지키려는 습관을 말해 보세요", "I try to ___ every ___."],
    '3-7': ["어릴 때 자주 하던 일을 말해 보세요", "I used to ___ with ___."],
    '3-8': ["외국인 친구에게 권하고 싶은 음식을 말해 보세요", "You should try ___. It's ___."],
    '4-1': ["일할 때 내 장점을 말해 보세요", "When ___, I tend to ___."],
    '4-2': ["사고 싶은 물건의 값을 흥정해 보세요", "How about ___ if I ___?"],
    '4-3': ["가게에 정중하게 부탁할 일을 말해 보세요", "It would be great if you could ___."],
    '4-4': ["기억에 남는 책이나 영화를 소개해 보세요", "It's about ___ who ___."],
    '4-5': ["고민하는 친구에게 해 주고 싶은 말을 해 보세요", "If I were you, I'd ___."],
    '4-6': ["우리 동네의 좋은 점을 말해 보세요", "It's ___, but it has ___."],
    '4-7': ["사과하고 어떻게 바로잡을지 말해 보세요", "I'm sorry I ___. Let me ___."],
    '4-8': ["내가 자주 쓰는 앱 사용법을 알려 주세요", "First, ___. Then, ___."],
    '5-1': ["집에서 일하는 것에 대한 내 생각을 조건을 붙여 말해 보세요", "I'm all for ___, as long as ___."],
    '5-2': ["AI를 어떻게 쓰고 싶은지 말해 보세요", "If we use AI for ___, we can ___."],
    '5-3': ["나에게 행복한 하루는 어떤 날인지 말해 보세요", "For me, a good day is one when ___."],
    '5-4': ["학교에서 배웠으면 좋았을 것을 말해 보세요", "I wish I had learned ___."],
    '5-5': ["내가 실천하는 작은 일을 말해 보세요", "I try to ___ instead of ___."],
    '5-6': ["혼자 있는 시간에 대한 내 생각을 말해 보세요", "Being alone doesn't mean ___."],
    '5-7': ["시간을 되돌린다면 하고 싶은 일을 말해 보세요", "If I could go back, I would ___."],
    '5-8': ["내가 권하고 싶은 작은 습관을 말해 보세요", "If you ___, you'll ___."],
    '1-9': ["내가 가고 싶은 곳에 버스가 가는지 물어보세요", "Does this bus go to ___?"],
    '1-10': ["카페에서 다음에 먹어 보고 싶은 것을 말해 보세요", "I'll try ___ next time."],
    '1-11': ["친구 집에서 마음에 드는 것을 칭찬해 보세요", "Your ___ is so pretty!"],
    '1-12': ["여행지에서 부탁하고 싶은 것을 말해 보세요", "Can you ___, please?"],
    '1-13': ["내 생일이 몇 월인지 말해 보세요", "My birthday is in ___."],
    '1-14': ["택시 기사님에게 내가 갈 곳을 말해 보세요", "To ___, please."],
    '1-15': ["내가 좋아하는 동물을 말해 보세요", "I like ___. They're so ___."],
    '1-16': ["마트에서 자주 사는 것이 어디 있는지 물어보세요", "Where can I find ___?"],
    '2-9': ["누군가에게 보내고 싶은 것을 말해 보세요", "I'd like to send ___ to ___."],
    '2-10': ["미용실에서 원하는 머리를 말해 보세요", "I'd like it ___, but not too ___."],
    '2-11': ["내 물건 하나가 어떻게 생겼는지 말해 보세요", "It's ___, and it has ___."],
    '2-12': ["이웃에게 도와 달라고 부탁해 보세요", "Could you help me ___?"],
    '2-13': ["들어주기 어려운 부탁을 부드럽게 거절해 보세요", "I'm sorry, but I ___."],
    '2-14': ["내가 잘 만드는 음식의 재료를 말해 보세요", "To make ___, you need ___ and ___."],
    '2-15': ["영화관에서 앉고 싶은 자리가 있는지 물어보세요", "Do you have anything ___?"],
    '2-16': ["내가 배워 보고 싶은 것을 말해 보세요", "I'm interested in ___."],
    '3-9': ["요즘 새로 시작한 일을 말해 보세요", "I recently started ___."],
    '3-10': ["말썽인 전자제품이 언제부터 그랬는지 말해 보세요", "My ___ has been ___ since ___."],
    '3-11': ["친구에게 주고 싶은 선물과 이유를 말해 보세요", "I was thinking of ___, since ___."],
    '3-12': ["약속에 늦을 때 이유를 말해 보세요", "I'm running late because ___."],
    '3-13': ["최근에 있었던 황당한 일을 말해 보세요", "You won't believe this. I ___."],
    '3-14': ["친구와 예전에 하던 일, 지금도 하는 일을 말해 보세요", "We used to ___, and we still ___."],
    '3-15': ["권하는 것 대신 내가 원하는 것을 말해 보세요", "Thanks, but I'd rather have ___."],
    '3-16': ["내가 집을 비울 때 부탁할 일을 말해 보세요", "Could you ___ while I'm away?"],
    '4-9': ["모임을 준비할 때 내가 맡을 수 있는 일을 말해 보세요", "I can take care of ___ if you ___."],
    '4-10': ["해지하거나 취소하고 싶은 것과 이유를 말해 보세요", "I'm ___, so I'd like to cancel ___."],
    '4-11': ["친구에게 권하고 싶은 활동을 말해 보세요", "Why don't you ___ with me? I think you'd love it."],
    '4-12': ["시간이 더 필요한 일을 말하고 새 날짜를 부탁해 보세요", "___ is taking longer than I expected. Could I have until ___?"],
    '4-13': ["내 물건에 생긴 문제를 말해 보세요", "There's a problem with my ___. It ___ whenever I ___."],
    '4-14': ["여행이나 외출 중에 당황했던 일을 말해 보세요", "I was about to ___ when ___."],
    '4-15': ["사람들이 특별한 날에 하는 일을 설명해 보세요", "It depends on the family, but most people ___."],
    '4-16': ["누군가에게 해 주고 싶은 조언을 부드럽게 말해 보세요", "You might want to ___ when you ___."],
    '5-9': ["스마트폰을 쓸 때 무엇이 중요한지 말해 보세요", "I think ___ matters more than ___ because ___."],
    '5-10': ["솔직하게 말하기 어려운 상황에서 어떻게 할지 말해 보세요", "If ___, I'd be honest, but I'd ___."],
    '5-11': ["여행지에서 어떤 사람이 좋은 손님인지 말해 보세요", "A good visitor is someone who ___."],
    '5-12': ["내 또래와 다른 세대의 다른 점을 말해 보세요", "People my age tend to ___, but ___."],
    '5-13': ["인터넷에서 본 소식을 어떻게 확인하는지 말해 보세요", "Before I share something, I ___ because ___."],
    '5-14': ["불편했던 기계나 앱을 어떻게 바꾸고 싶은지 말해 보세요", "I'd change ___ because ___."],
    '5-15': ["친구나 가족의 의견이 갈렸던 일을 정리해 보세요", "One wants ___, and the other wants ___, but they both ___."],
    '1-17': ["여행을 얼마나 할지 말해 보세요", "I'll stay for ___."],
    '2-17': ["계산할 때 부탁하고 싶은 것을 말해 보세요", "Could you ___, please?"],
    '3-17': ["지금 내가 있는 곳을 설명해 보세요", "I'm in front of ___, near ___."],
    '4-17': ["요즘 내가 하고 있는 일의 진행 상황을 말해 보세요", "I'm about ___ done with ___."],
    '5-17': ["일할 때 나에게 중요한 조건과 이유를 말해 보세요", "Being able to ___ would make a big difference because ___."],
    '5-16': ["도시와 시골 중 내가 살고 싶은 곳을 말해 보세요", "As much as I love ___, I'd rather ___."],
  };
  S.forEach(l => { l.me = ME[l.id]; });
  window.CHECK = [
    { lv: 1, t: 'So, how are you today?', tk: '오늘 어때요?', ko: '저는 좋아요. 고마워요.', en: 'I\'m good, thank you.' },
    { lv: 1, t: 'What do you usually do in the evening?', tk: '저녁에 보통 뭐 해요?', ko: '저는 집에서 텔레비전을 봐요.', en: 'I watch TV at home.' },
    { lv: 2, t: 'What did you do yesterday?', tk: '어제 뭐 했어요?', ko: '어제 친구를 만나서 저녁을 먹었어요.', en: 'I met a friend for dinner yesterday.' },
    { lv: 3, t: 'How long have you lived in your town?', tk: '지금 동네에 얼마나 살았어요?', ko: '여기 산 지 5년 됐어요. 조용해서 좋아요.', en: 'I\'ve lived here for five years. I like it because it\'s quiet.' },
    { lv: 4, t: 'What would you do with a month off?', tk: '한 달 쉰다면 뭐 하겠어요?', ko: '한 달을 쉰다면 가족과 함께 여행을 갈 거예요.', en: 'If I had a month off, I would travel with my family.' },
    { lv: 5, t: 'Should everyone learn a foreign language?', tk: '모두가 외국어를 배워야 할까요?', ko: '꼭 필요한 건 아니지만, 세상을 보는 눈을 넓혀 준다고 생각해요.', en: 'It\'s not essential, but I think it gives you a wider view of the world.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
