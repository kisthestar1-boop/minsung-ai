// 진짜 속도로 듣기: 줄여 말하고 이어 말하는 소리를 귀로 알아듣는 연습. 쉬운 것부터 차례대로.
// 소리 규칙|들리는 말|또박또박 쓴 말|뜻|헷갈리는 뜻|헷갈리는 뜻   ({ } 안이 달라지는 소리)
(function (window) {
  const T = `
going to는 ‘거너’처럼 들려요|I'm {gonna} call you later.|I'm {going to} call you later.|나중에 전화할게요.|아까 전화했어요.|지금 전화하고 있어요.
going to는 ‘거너’처럼 들려요|It's {gonna} rain tonight.|It's {going to} rain tonight.|오늘 밤에 비가 올 거예요.|지금 비가 오고 있어요.|어젯밤에 비가 왔어요.
want to는 ‘워너’처럼 들려요|Do you {wanna} sit here?|Do you {want to} sit here?|여기 앉을래요?|여기 앉으셨어요?|여기 누가 앉아 있어요?
want to는 ‘워너’처럼 들려요|I don't {wanna} go home yet.|I don't {want to} go home yet.|아직 집에 가고 싶지 않아요.|아직 집에 못 갔어요.|이제 집에 가야 해요.
got to는 ‘가러’처럼 들리고, 꼭 해야 한다는 뜻이에요|Sorry, I {gotta} go.|Sorry, I've {got to} go.|미안해요, 가 봐야 해요.|미안해요, 못 가요.|미안해요, 벌써 다녀왔어요.
got to는 ‘가러’처럼 들리고, 꼭 해야 한다는 뜻이에요|You {gotta} try this cake.|You've {got to} try this cake.|이 케이크 꼭 먹어 봐야 해요.|이 케이크 먹어 봤어요?|이 케이크를 사 왔어요.
give me는 ‘기미’처럼 들려요|{Gimme} a second.|{Give me} a second.|잠깐만요.|두 번째 걸로 주세요.|한 번만 더 해 볼게요.
give me는 ‘기미’처럼 들려요|{Gimme} a call when you get home.|{Give me} a call when you get home.|집에 도착하면 전화해 주세요.|집에 도착해서 전화했어요.|집 전화번호를 알려 주세요.
let me는 ‘레미’처럼 들려요|{Lemme} help you with that.|{Let me} help you with that.|그거 제가 도와드릴게요.|그것 좀 도와주세요.|그거 제가 도와드렸어요.
let me는 ‘레미’처럼 들려요|{Lemme} check for you.|{Let me} check for you.|제가 확인해 볼게요.|직접 확인해 보세요.|이미 확인했어요.
t가 부드러워져 ㄹ처럼 들려요. water는 ‘워러’|Can I get some {water}?|Can I get some {water}?|물 좀 주시겠어요?|수건 좀 주시겠어요?|버터 좀 주시겠어요?
t가 부드러워져 ㄹ처럼 들려요. better는 ‘베러’|I feel a little {better} now.|I feel a little {better} now.|이제 좀 나아졌어요.|이제 좀 씁쓸해요.|아직도 많이 아파요.
t가 부드러워져 ㄹ처럼 들려요. get it은 ‘게릿’|Where did you {get it}?|Where did you {get it}?|그거 어디서 샀어요?|그거 어디에 뒀어요?|그거 언제 샀어요?
nt에서 t가 사라져요. twenty는 ‘트웨니’|It's {twenty} dollars.|It's {twenty} dollars.|20달러예요.|12달러예요.|70달러예요.
nt에서 t가 사라져요. center는 ‘세너’|It's near the shopping {center}.|It's near the shopping {center}.|쇼핑센터 근처에 있어요.|쇼핑센터 안에 있어요.|쇼핑센터에서 멀어요.
kind of는 ‘카인더’처럼 들리고, ‘조금’이라는 뜻이에요|I'm {kinda} tired today.|I'm {kind of} tired today.|오늘 좀 피곤해요.|어제 좀 피곤했어요.|오늘은 안 피곤해요.
kind of는 ‘카인더’처럼 들리고, ‘조금’이라는 뜻이에요|It's {kinda} far from here.|It's {kind of} far from here.|여기서 좀 멀어요.|여기서 아주 가까워요.|여기서 얼마나 멀어요?
don't know는 ‘더노’처럼 들려요|I {dunno} where she is.|I {don't know} where she is.|그 사람이 어디 있는지 몰라요.|그 사람이 어디 있는지 알아요.|그 사람이 누구인지 몰라요.
don't know는 ‘더노’처럼 들려요|I {dunno} what to order.|I {don't know} what to order.|뭘 시켜야 할지 모르겠어요.|뭘 시켰는지 잊어버렸어요.|주문은 벌써 했어요.
앞말의 끝소리가 뒷말로 이어져요. pick it up은 ‘피키럽’|Can you {pick it up} for me?|Can you {pick it up} for me?|그것 좀 집어 줄래요?|그걸 골라 줄래요?|그걸 내려놓을래요?
앞말의 끝소리가 뒷말로 이어져요. turn it off는 ‘터니러프’|Did you {turn it off}?|Did you {turn it off}?|그거 껐어요?|그거 켰어요?|그거 돌려줬어요?
앞말의 끝소리가 뒷말로 이어져요. an hour and a half는 ‘어나워 어너 해프’|It takes {an hour and a half}.|It takes {an hour and a half}.|한 시간 반 걸려요.|두 시간 반 걸려요.|30분 걸려요.
did you는 ‘디쥬’처럼 들려요|{Did you} eat lunch?|{Did you} eat lunch?|점심 먹었어요?|점심 먹을래요?|점심 뭐 먹어요?
did you는 ‘디쥬’처럼 들려요|How {did you} get here?|How {did you} get here?|여기 어떻게 왔어요?|여기 언제 왔어요?|여기 누구랑 왔어요?
문장 앞이 통째로 빠지기도 해요. (Are) you ready?|{You ready}?|{Are you ready}?|준비됐어요?|벌써 준비했어요.|언제 준비돼요?
문장 앞이 통째로 빠지기도 해요. (Do you) want some coffee?|{Want some} coffee?|{Do you want some} coffee?|커피 드실래요?|커피 드셨어요?|커피가 필요해요.
문장 앞이 통째로 빠지기도 해요. (I'll) see you tomorrow|{See you} tomorrow, then.|{I'll see you} tomorrow, then.|그럼 내일 봐요.|그럼 내일 볼 수 있어요?|어제 봤잖아요.
would you와 could you는 ‘우쥬’, ‘쿠쥬’처럼 들려요|{Would you} like some more?|{Would you} like some more?|조금 더 드실래요?|조금 더 드셨어요?|더 좋아하는 게 있어요?
would you와 could you는 ‘우쥬’, ‘쿠쥬’처럼 들려요|{Could you} say that again?|{Could you} say that again?|다시 한번 말해 주시겠어요?|다시 한번 말해 드릴까요?|그런 말은 다시 하지 마세요.
don't you와 want you는 ‘돈츄’, ‘원츄’처럼 들려요|Why {don't you} join us?|Why {don't you} join us?|우리랑 같이 하는 게 어때요?|왜 우리랑 같이 안 했어요?|우리가 같이 가도 돼요?
don't you와 want you는 ‘돈츄’, ‘원츄’처럼 들려요|I {want you} to meet my friend.|I {want you} to meet my friend.|제 친구를 소개해 주고 싶어요.|친구분을 만나 보고 싶어요.|친구를 만나러 가요.
what are you는 ‘와차’처럼 들려요|{Whatcha} doing tonight?|{What are you} doing tonight?|오늘 밤에 뭐 해요?|어젯밤에 뭐 했어요?|오늘 밤에 어디 가요?
what are you는 ‘와차’처럼 들려요|{Whatcha} looking for?|{What are you} looking for?|뭐 찾으세요?|뭐 보고 있어요?|누구 찾으세요?
out of는 ‘아우러’처럼 들려요|We're {outta} milk.|We're {out of} milk.|우유가 다 떨어졌어요.|우유를 사 왔어요.|우유를 밖에 뒀어요.
out of는 ‘아우러’처럼 들려요|I'll be {outta} town this weekend.|I'll be {out of} town this weekend.|이번 주말에는 다른 데 가 있을 거예요.|이번 주말에는 시내에 갈 거예요.|이번 주말에는 집에 있을 거예요.
a lot of는 ‘얼라러’처럼 들려요|There's {a lotta} traffic today.|There's {a lot of} traffic today.|오늘 차가 많이 막혀요.|오늘은 길이 안 막혀요.|어제 차가 많이 막혔어요.
a lot of는 ‘얼라러’처럼 들려요|I have {a lotta} work to do.|I have {a lot of} work to do.|할 일이 많아요.|일을 많이 했어요.|할 일이 없어요.
have to는 ‘해프터’, has to는 ‘해스터’처럼 들려요|Do I {have to} pay now?|Do I {have to} pay now?|지금 내야 해요?|지금 내도 돼요?|벌써 냈어요?
have to는 ‘해프터’, has to는 ‘해스터’처럼 들려요|She {has to} work late.|She {has to} work late.|그 사람은 늦게까지 일해야 해요.|그 사람은 일에 늦었어요.|그 사람은 늦게 일어났어요.
because는 ‘커즈’만 들릴 때가 많아요|I stayed home {'cause} I was sick.|I stayed home {because} I was sick.|아파서 집에 있었어요.|집에 있어서 아팠어요.|아팠지만 나갔어요.
because는 ‘커즈’만 들릴 때가 많아요|I'm late {'cause} I missed the bus.|I'm late {because} I missed the bus.|버스를 놓쳐서 늦었어요.|버스가 늦게 왔어요.|늦을까 봐 버스를 탔어요.
him, her, them은 첫소리가 사라져요. tell him은 ‘텔림’|Can you {tell him} I called?|Can you {tell him} I called?|제가 전화했다고 그 사람한테 전해 줄래요?|그 사람한테 전화해 줄래요?|그 사람이 전화했다고 했어요?
him, her, them은 첫소리가 사라져요. ask her는 ‘애스커’|I'll {ask her} tomorrow.|I'll {ask her} tomorrow.|내일 그 사람한테 물어볼게요.|내일 그 사람이 물어볼 거예요.|어제 그 사람한테 물어봤어요.
him, her, them은 첫소리가 사라져요. told them은 ‘톨덤’|I {told 'em} to wait outside.|I {told them} to wait outside.|그 사람들한테 밖에서 기다리라고 했어요.|그 사람들이 밖에서 기다리라고 했어요.|그 사람들을 밖에서 기다렸어요.
teen은 길게 끝까지, ty는 짧게 들려요|The bus comes in {fifteen} minutes.|The bus comes in {fifteen} minutes.|버스는 15분 뒤에 와요.|버스는 50분 뒤에 와요.|버스는 5분 뒤에 와요.
teen은 길게 끝까지, ty는 짧게 들려요. thirty는 ‘써리’|My room number is {thirty}.|My room number is {thirty}.|제 방은 30호예요.|제 방은 13호예요.|제 방은 3호예요.
can은 ‘큰’처럼 약하게, can't는 ‘캔트’처럼 힘주어 들려요|I {can} meet you at three.|I {can} meet you at three.|세 시에 만날 수 있어요.|세 시에는 못 만나요.|세 시에 만났어요.
can은 ‘큰’처럼 약하게, can't는 ‘캔트’처럼 힘주어 들려요|I {can't} hear you very well.|I {can't} hear you very well.|말씀이 잘 안 들려요.|말씀이 아주 잘 들려요.|말씀을 잘하시네요.
should have는 ‘슈러’처럼 들리고, 안 해서 아쉽다는 뜻이에요|I {shoulda} brought a jacket.|I {should have} brought a jacket.|겉옷을 가져올 걸 그랬어요.|겉옷을 가져와야 해요.|겉옷을 가져왔어요.
should have는 ‘슈러’처럼 들리고, 안 해서 아쉽다는 뜻이에요|You {shoulda} told me.|You {should have} told me.|저한테 말해 주지 그랬어요.|저한테 말해 줘야 해요.|저한테 말해 줬잖아요.
could have는 ‘쿠러’처럼 들리고, 그럴 수도 있었다는 뜻이에요|We {coulda} missed the flight.|We {could have} missed the flight.|비행기를 놓칠 뻔했어요.|비행기를 놓쳤어요.|비행기를 놓치면 안 돼요.
would have는 ‘우러’처럼 들리고, 그러려고 했는데 못 했다는 뜻이에요|I {woulda} called, but my phone died.|I {would have} called, but my phone died.|전화하려고 했는데 휴대폰이 꺼졌어요.|전화했는데 휴대폰을 안 받았어요.|휴대폰이 꺼지기 전에 전화했어요.
used to는 ‘유스터’처럼 들리고, 예전에 그랬다는 뜻이에요|I {used to} live in Busan.|I {used to} live in Busan.|예전에 부산에 살았어요.|지금 부산에 살아요.|부산에 사는 데 익숙해요.
used to는 ‘유스터’처럼 들리고, 예전에 그랬다는 뜻이에요|She {used to} hate coffee.|She {used to} hate coffee.|그 사람은 예전엔 커피를 싫어했어요.|그 사람은 커피를 싫어해요.|그 사람은 커피를 자주 마셨어요.
supposed to는 ‘스포스터’처럼 들리고, 그러기로 돼 있다는 뜻이에요|We're {supposed to} meet at six.|We're {supposed to} meet at six.|여섯 시에 만나기로 했어요.|여섯 시에 만났어요.|여섯 시에 만날 수 없어요.
supposed to는 ‘스포스터’처럼 들리고, not이 붙으면 그러면 안 된다는 뜻이에요|You're not {supposed to} park here.|You're not {supposed to} park here.|여기에 주차하면 안 돼요.|여기에 주차해도 돼요.|여기에는 주차할 데가 없어요.
have you는 앞이 약해져서 ‘어뷰’처럼 들려요|{Have you} been here long?|{Have you} been here long?|여기 오래 계셨어요?|여기 오래 계실 거예요?|여기 와 본 적 있어요?
has it은 앞이 약해져서 ‘어짓’처럼 들려요|How long {has it} been?|How long {has it} been?|얼마나 됐어요?|얼마나 길어요?|언제 끝나요?
what do you는 ‘와르유’처럼 들려요|{What do you} think?|{What do you} think?|어떻게 생각해요?|무슨 생각 하고 있었어요?|어떻게 알았어요?
what do you는 ‘와르유’처럼 들려요|{What do you} usually do on weekends?|{What do you} usually do on weekends?|주말에 보통 뭐 해요?|지난 주말에 뭐 했어요?|이번 주말에 뭐 할 거예요?
and는 ‘은’만 남아요. bread and butter는 ‘브레든버러’|I'd like {bread and butter}.|I'd like {bread and butter}.|빵이랑 버터 주세요.|빵이나 버터 주세요.|버터 없는 빵 주세요.
or는 ‘어’처럼 약해요. two or three는 ‘투어쓰리’|It'll take {two or three} days.|It'll take {two or three} days.|이삼일 걸려요.|이틀하고 세 시간 걸려요.|23일 걸려요.
of는 ‘어’만 남아요. a cup of는 ‘어커퍼’|How about {a cup of} tea?|How about {a cup of} tea?|차 한잔 어때요?|찻잔 하나 어때요?|차는 어땠어요?
to는 ‘터’로 약해져요. need to는 ‘니터’|You {need to} change trains at City Hall.|You {need to} change trains at City Hall.|시청에서 갈아타야 해요.|시청에서 내렸어요.|시청에서는 못 갈아타요.
`;
  const cut = s => { const m = s.match(/^(.*)\{(.+)\}(.*)$/); return { a: m[1], k: m[2], b: m[3], t: m[1] + m[2] + m[3] }; };
  window.EAR = T.trim().split('\n').map((l, id) => { const [why, f, e, ko, x, y] = l.split('|'); return { id, why, f: cut(f), e: cut(e), ko, no: [x, y] }; });
})(typeof window !== 'undefined' ? window : globalThis);
