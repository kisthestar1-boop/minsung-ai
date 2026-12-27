// 받아치기: 대화를 이어 가는 말. 번역이 아니라, 상대 말에 바로 반응하고 내 말을 한 문장 붙인다
(function (window) {
  const T = `
시간 벌기|3|good question/let me think|Good question. Let me think.|좋은 질문이에요. 생각 좀 해 볼게요.|What's the best meal you've had this month?|이번 달에 먹은 것 중 제일 맛있었던 게 뭐예요?|Good question. Let me think. Probably my mom's kimchi stew.
시간 벌기|3|how do I put this|How do I put this?|이걸 어떻게 말해야 할까요?|What's your best friend like?|제일 친한 친구는 어떤 사람이에요?|How do I put this? He's quiet, but he's really funny.
시간 벌기|4|off the top of my head|Off the top of my head, I'd say…|지금 바로 떠오르는 건요.|What are three things you can't live without?|없으면 못 사는 것 세 가지는 뭐예요?|Off the top of my head, I'd say coffee, my phone, and weekends.
시간 벌기|5|never really thought about|I've never really thought about it, but…|깊이 생각해 본 적은 없는데요.|Would you want to know the day you're going to retire?|은퇴하는 날을 미리 알고 싶어요?|I've never really thought about it, but I guess I'd want to know.
맞장구치고 되묻기|3|no way/what happened|No way! What happened next?|말도 안 돼요! 그래서 어떻게 됐어요?|I got on the wrong train yesterday and ended up at the beach.|어제 기차를 잘못 타서 바닷가까지 갔어요.|No way! What happened next? Did you go for a swim?
맞장구치고 되묻기|3|must have been/must've been/must be|That must have been ___.|정말 ___했겠어요.|My neighbor played the drums until two in the morning.|이웃이 새벽 두 시까지 드럼을 쳤어요.|That must have been awful. Did you say anything?
맞장구치고 되묻기|4|How did that go|Oh, right! How did that go?|아, 맞다! 그건 어떻게 됐어요?|I finally talked to my boss about working from home.|드디어 상사에게 재택근무 이야기를 꺼냈어요.|Oh, right! How did that go? Did your boss say yes?
맞장구치고 되묻기|5|What makes you say that|What makes you say that?|왜 그렇게 생각해요?|I think people are getting less patient these days.|요즘 사람들은 점점 참을성이 없어지는 것 같아요.|Interesting. What makes you say that? Is it because of our phones?
못 알아들은 곳 짚기|3|last part/didn't catch|Sorry, I didn't catch the last part.|죄송해요, 마지막 말을 못 들었어요.|The bus leaves from gate twelve, and you have to check in by quarter to six.|버스는 12번 문에서 떠나고, 5시 45분까지 체크인하셔야 해요.|Sorry, I didn't catch the last part. What time do I have to check in?
못 알아들은 곳 짚기|3|What do you mean by|What do you mean by ___?|___라는 게 무슨 뜻이에요?|Dinner is potluck, so don't show up empty-handed!|저녁은 포틀럭이니까 빈손으로 오지 마요!|What do you mean by potluck? Should I bring some food?
못 알아들은 곳 짚기|4|Did you say|Did you say ___ or ___?|___라고 했어요, ___라고 했어요?|Let's meet on the thirteenth, right after lunch.|13일 점심 먹고 바로 만나요.|Sorry, did you say the thirteenth or the thirtieth?
못 알아들은 곳 짚기|5|Are you saying|Are you saying ___?|그러니까 ___라는 말이에요?|I'm not against the plan. I just wouldn't start it this year.|계획에 반대하는 건 아니에요. 다만 저라면 올해는 시작하지 않겠어요.|So are you saying we should wait until next year?
오해 바로잡기|3|I meant|Sorry, I meant ___.|미안해요, ___라는 뜻이었어요.|Okay, so you want to meet at seven in the morning, right?|네, 그럼 아침 일곱 시에 만나자는 거죠?|Oh, no! Sorry, I meant seven in the evening.
오해 바로잡기|4|what I meant|That's not quite what I meant.|제 말은 그런 뜻이 아니었어요.|Oh. So you didn't like the food I made?|아, 그럼 제가 만든 음식이 별로였다는 거예요?|That's not quite what I meant. It was good, just a little spicy for me.
오해 바로잡기|4|Let me put it another way|Let me put it another way.|다르게 말해 볼게요.|I'm not sure I follow. Why don't you want to go?|잘 이해가 안 돼요. 왜 안 가고 싶은 거예요?|Let me put it another way. I want to go, but I'm just too tired today.
오해 바로잡기|5|I'm not saying|I'm not saying ___. I'm just saying ___.|___라는 게 아니라, ___라는 거예요.|So you think everyone should just quit their jobs?|그럼 모두 회사를 그만둬야 한다는 거예요?|I'm not saying people should quit. I'm just saying they need more rest.
부드럽게 다르게 말하기|3|not so sure/not sure about that|Hmm, I'm not so sure about that.|음, 저는 생각이 좀 달라요.|Dogs are so much better than cats, right?|강아지가 고양이보다 훨씬 좋죠, 그렇죠?|Hmm, I'm not so sure about that. Cats are easier to live with.
부드럽게 다르게 말하기|4|I see it a little differently|I see it a little differently.|저는 조금 다르게 봐요.|If you want to learn something, you need a teacher. Period.|뭘 배우려면 선생님이 있어야 해요. 그게 끝이에요.|I see it a little differently. You can learn a lot by making mistakes.
부드럽게 다르게 말하기|4|To be honest|To be honest, I'm not a big fan of ___.|솔직히 ___를 별로 안 좋아해요.|I got us tickets for a three-hour musical! Aren't you excited?|세 시간짜리 뮤지컬 표를 구했어요! 신나죠?|Wow, thank you! To be honest, I'm not a big fan of musicals, but I'll give it a try.
부드럽게 다르게 말하기|5|the other hand|True, but on the other hand, ___.|맞는 말이지만, 한편으로는 ___.|Phones have ruined family dinners. We should ban them at the table.|휴대폰이 가족 식사를 망쳤어요. 식탁에서는 못 쓰게 해야 해요.|True, but on the other hand, we share photos and laugh together.
끼어들고 말차례 지키기|3|can I ask|Sorry, can I ask you something?|미안한데, 뭐 좀 물어봐도 돼요?|So first you add the sauce, then the noodles, then the eggs, and then…|먼저 소스를 넣고, 면을 넣고, 달걀을 넣고, 그다음에…|Sorry, can I ask you something? How much sauce do I need?
끼어들고 말차례 지키기|4|jump in|Sorry, can I jump in for a second?|죄송한데, 잠깐 끼어들어도 될까요?|So we'll meet on Monday, print everything on Tuesday, and then on Wednesday…|월요일에 모이고, 화요일에 전부 인쇄하고, 수요일에는…|Sorry, can I jump in for a second? I'm off on Monday.
끼어들고 말차례 지키기|4|just finish/let me finish|Hold on, let me just finish.|잠깐만요, 이 말만 마저 할게요.|Wait, so you went to the airport and then what? Did you miss the flight?|잠깐, 공항에 갔는데 그다음은요? 비행기를 놓쳤어요?|Hold on, let me just finish. I got there on time, but I had the wrong passport.
끼어들고 말차례 지키기|5|get back to|Anyway, to get back to what I was saying, ___.|아무튼, 하던 이야기로 돌아가면요.|Oh, I love that restaurant! Sorry, you were telling me about your trip.|아, 저 그 식당 정말 좋아해요! 미안해요, 여행 이야기 하던 중이었죠.|Anyway, to get back to what I was saying, the best part was the food.
이야깃거리 바꾸기|3|By the way|By the way, ___?|그런데요, ___?|Yeah, the weather's been really nice lately.|네, 요즘 날씨가 정말 좋았죠.|By the way, do you have any plans for this weekend?
이야깃거리 바꾸기|4|Speaking of|Speaking of ___, ___.|___ 이야기가 나와서 말인데요.|I just started a new book. It's about food in Italy.|새 책을 읽기 시작했어요. 이탈리아 음식 이야기예요.|Speaking of food, have you tried the new place near the station?
이야깃거리 바꾸기|5|reminds me|That reminds me of ___.|그러고 보니 ___가 생각나요.|When I was little, we had no air conditioner, just one old fan.|어렸을 때는 에어컨이 없고 낡은 선풍기 하나뿐이었어요.|That reminds me of my grandmother's house. We all slept in one room.
이야기 맛있게 하기|3|you know what|You know what? ___|그거 알아요? ___|How was your day? Anything fun?|오늘 어땠어요? 재미있는 일 있었어요?|You know what? I finally cleaned my room, and I found twenty dollars!
이야기 맛있게 하기|4|The thing is|The thing is, ___.|그게 말이죠, ___|I thought you loved your apartment. Why are you moving?|지금 집을 정말 좋아하는 줄 알았는데, 왜 이사해요?|The thing is, I love the place, but it's too far from work.
이야기 맛있게 하기|5|long story short|Long story short, ___.|짧게 말하면요, ___|Wait, how did you end up with three cats?|잠깐, 어쩌다가 고양이를 세 마리나 키우게 됐어요?|Long story short, I fed one stray cat, and she brought her kittens.`;
  // 두 번째에는 같은 말로 다른 상황에 답한다. 틀|클레어 말|뜻|본보기
  const T2 = `
Good question. Let me think.|If you had a free day tomorrow, what would you do?|내일 하루가 비면 뭘 할 거예요?|Good question. Let me think. I'd probably sleep in and see a movie.
How do I put this?|What does your hometown feel like?|고향은 어떤 느낌이에요?|How do I put this? It's small, but it feels warm.
Off the top of my head, I'd say…|What are three foods a visitor to Korea should try?|한국에 온 손님이 꼭 먹어 봐야 할 음식 세 가지는요?|Off the top of my head, I'd say bibimbap, fried chicken, and tteokbokki.
I've never really thought about it, but…|If you could change one rule at school or work, what would it be?|학교나 직장의 규칙을 하나 바꾼다면 뭘 바꿀 거예요?|I've never really thought about it, but I guess I'd start the day later.
No way! What happened next?|I left my phone in a taxi last night, and the driver called my mom.|어젯밤 택시에 휴대폰을 두고 내렸는데, 기사님이 우리 엄마에게 전화했어요.|No way! What happened next? Did you get it back?
That must have been ___.|I waited in line for three hours, and then they closed.|세 시간이나 줄을 섰는데 문을 닫아 버렸어요.|That must have been frustrating. Did you go back the next day?
Oh, right! How did that go?|You know that cooking class I told you about? I finally went.|전에 말한 요리 수업 있죠? 드디어 갔어요.|Oh, right! How did that go? What did you make?
What makes you say that?|Honestly, I think small towns are friendlier than big cities.|솔직히 작은 동네가 큰 도시보다 더 정이 많은 것 같아요.|Hmm, what makes you say that? Did something happen to you?
Sorry, I didn't catch the last part.|Take the second left after the bank, and it's the blue door next to the flower shop.|은행을 지나 두 번째 길에서 왼쪽으로 가면 꽃집 옆 파란 문이에요.|Sorry, I didn't catch the last part. Which door is it?
What do you mean by ___?|Let's play it by ear on Saturday.|토요일에는 그때그때 봐서 정해요.|What do you mean by "play it by ear"? So there's no plan yet?
Did you say ___ or ___?|The rent is six fifty a month, and that includes water.|월세는 한 달에 650이고 물값이 포함돼요.|Sorry, did you say six fifty or six fifteen?
Are you saying ___?|The café is lovely. It just isn't a place where you can get much work done.|그 카페 정말 좋아요. 다만 일하기 좋은 곳은 아니에요.|So are you saying I should go somewhere quieter?
Sorry, I meant ___.|So you'd like two coffees with milk?|그럼 우유 넣은 커피 두 잔이죠?|Sorry, I meant one coffee and one tea with milk.
That's not quite what I meant.|So you're saying my plan is too expensive?|그러니까 제 계획이 너무 비싸다는 거예요?|That's not quite what I meant. I like the plan, but I need a little more time.
Let me put it another way.|I'm confused. Do you like your new job or not?|헷갈려요. 새 직장이 좋다는 거예요, 아니에요?|Let me put it another way. I like the work, but the days are too long.
I'm not saying ___. I'm just saying ___.|Oh, so you think I shouldn't buy a car at all?|아, 그럼 제가 차를 아예 사지 말아야 한다는 거예요?|I'm not saying you shouldn't buy one. I'm just saying you could wait a year.
Hmm, I'm not so sure about that.|I think everyone should get up at five in the morning.|저는 모두가 아침 다섯 시에 일어나야 한다고 생각해요.|Hmm, I'm not so sure about that. Some people work better at night.
I see it a little differently.|Kids today have it so easy.|요즘 아이들은 정말 편하게 살아요.|I see it a little differently. They have more to worry about than we did.
To be honest, I'm not a big fan of ___.|Let's get the extra spicy noodles for everyone!|모두 아주 매운 국수로 시켜요!|To be honest, I'm not a big fan of spicy food. Can I get something mild?
True, but on the other hand, ___.|Working from home is better for everyone.|집에서 일하는 게 모두에게 더 좋아요.|True, but on the other hand, some people feel lonely at home.
Sorry, can I ask you something?|So you take bus ten, change at City Hall, then walk past the park, and…|그러니까 10번 버스를 타고, 시청에서 갈아타고, 공원을 지나서…|Sorry, can I ask you something? How long does it take?
Sorry, can I jump in for a second?|So the food is done, the music is done, and now for the invitations, I was thinking…|그럼 음식도 됐고, 음악도 됐고, 이제 초대장은 말인데요…|Sorry, can I jump in for a second? I already sent the invitations.
Hold on, let me just finish.|Oh, so you liked the movie! I knew it. I told you it was good!|아, 영화가 좋았군요! 그럴 줄 알았어요. 좋다고 했잖아요!|Hold on, let me just finish. I liked the start, but the ending was strange.
Anyway, to get back to what I was saying, ___.|Wait, is that a new jacket? It looks great! Sorry, you were talking about work.|잠깐, 그거 새 재킷이에요? 멋져요! 미안해요, 일 이야기 하던 중이었죠.|Anyway, to get back to what I was saying, I might change teams next month.
By the way, ___?|That was a great lunch. I'm so full.|점심 정말 맛있었어요. 배불러요.|By the way, did you hear about the new café downstairs?
Speaking of ___, ___.|My cousin is getting married in June!|제 사촌이 6월에 결혼해요!|Speaking of June, are you free for a trip that month?
That reminds me of ___.|It's snowing so hard! The whole street is white.|눈이 정말 많이 와요! 거리가 온통 하얘요.|That reminds me of the winter we got stuck at the airport. We slept on the floor.
You know what? ___|You look happy today!|오늘 기분 좋아 보여요!|You know what? I finally passed my driving test this morning!
The thing is, ___.|You said you'd join the gym with me. What happened?|저랑 같이 헬스장 다닌다고 했잖아요. 어떻게 됐어요?|The thing is, I hurt my knee, so I have to rest for a while.
Long story short, ___.|Why were you two hours late this morning?|오늘 아침에 왜 두 시간이나 늦었어요?|Long story short, I got on the wrong bus and ended up in the next city.`;
  const B = {}; T2.trim().split('\n').forEach(l => { const [c, q2, qk2, ex2] = l.split('|'); B[c] = { q2, qk2, ex2 }; });
  // 갈래|단계|들려야 하는 말(/는 이 가운데 하나)|틀|틀의 뜻|클레어 말|뜻|본보기
  window.MOVES = T.trim().split('\n').map((l, id) => { const [g, lv, k, c, ck, q, qk, ex] = l.split('|'); return { id, g, lv: +lv, k: k.split('/'), c, ck, q, qk, ex, ...B[c] }; });
})(typeof window !== 'undefined' ? window : globalThis);
