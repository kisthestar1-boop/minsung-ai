import sys; sys.path.insert(0, "/home/claude/tbook")
from engine import build, pdf

# 고1 영어 Unit 02 빈칸 추론 — 모든 지문은 찰칵출판사가 새로 쓴 글(기출·EBS 지문 아님)
def ps(t): return f'<div class=ps>{t}</div>'
B = "<span class=blank style='min-width:26mm'></span>"
Q_BL = "다음 빈칸에 들어갈 말로 가장 적절한 것은?"
Q_SUM = "다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?"

P = {}
P["self"] = ("We often admire people who never seem to eat junk food or waste hours online, and we assume they have unusual willpower. Researchers who followed such people through their daily lives found something different. Those who reported the fewest struggles with temptation were not resisting more often than others; they were simply facing fewer temptations to begin with. They kept snacks out of the house, left their phones in another room while working, and chose routes home that did not pass fast-food restaurants. In other words, much of what looks like strength of character is actually a matter of " + B + ". Instead of trying harder to say no, it may be wiser to change your surroundings so that the question rarely comes up.")
P["fail"] = ("In a laboratory, a failed experiment is rarely a complete loss. When results do not match a prediction, scientists are forced to ask what they misunderstood. Penicillin, for example, was discovered when a researcher noticed that mold had ruined one of his dishes of bacteria. Instead of throwing the dish away, he wondered why the bacteria near the mold had died. Many important discoveries began in a similar way, with something going wrong. For this reason, experienced researchers keep careful records of experiments that did not work. They know that an unexpected result is often not a dead end but a(n) " + B + " pointing toward a question no one has asked yet.")
P["listen"] = ("When a friend tells us about a problem, our first reaction is often to fix it. We suggest what they should say to their boss or which class they should drop, believing that useful advice is the best gift we can give. Yet when people are asked what helped them most during a hard time, they rarely mention advice. Instead, they remember someone who put down the phone, asked questions, and let them talk without interrupting. Being listened to in this way helps people organize their own thoughts, and they often find their own answer before the conversation ends. Quick solutions, however well meant, can send the message that the problem is simple or that the speaker should stop talking. Sometimes the most helpful thing we can offer is " + B + ".")
P["price"] = ("Many restaurants place one extremely expensive dish at the top of the menu, even though they sell very few of them. It may seem like a strange business decision, but the dish has a different job. After seeing a ninety-dollar steak, customers find a thirty-five-dollar pasta surprisingly reasonable, even though they might have called it expensive on another menu. The first number we see becomes a reference point, and everything that follows is judged against it. Stores use the same trick when they display a ‘regular price’ crossed out next to a sale price. In both cases, the value we give to something depends less on the item itself than on " + B + ".")
P["notes"] = ("Students who take notes on laptops can type almost everything a teacher says. That sounds like an advantage, but studies suggest otherwise. In several experiments, students who wrote notes by hand recorded fewer words, yet they did better on questions that asked them to explain ideas rather than repeat facts. Because writing by hand is slow, these students could not copy every sentence. They had to decide what was important and put it in their own words, and this extra mental work helped them understand the material. Laptop users, on the other hand, tended to record lectures word for word, a process that required little thought.")
P["noise"] = ("Many people believe they need complete silence to think creatively, but research paints a more complex picture. In one series of studies, participants worked on idea-generating tasks while listening to background sound at different volumes. Those exposed to a moderate level of noise, similar to a busy café, produced more original ideas than those working in quiet rooms. Very loud noise, however, made performance worse. The researchers suggested that a little distraction makes it slightly harder to focus narrowly, which pushes the mind to think in broader, more abstract ways. Too much distraction, on the other hand, simply overwhelms our ability to process information.")
P["rest"] = ("Athletes who want to get stronger often believe that more training is always better. But muscles do not grow while you are lifting weights. Exercise actually creates tiny tears in muscle fibers, and it is during the hours and days afterward, when the body repairs this damage, that the muscle becomes thicker and stronger. If an athlete trains hard every day without enough sleep, the body never gets the chance to finish its repairs, and performance begins to drop. Coaches therefore plan easy days and rest days as carefully as they plan hard workouts. For a serious athlete, " + B + " is not a break from training; it is part of training itself.")
P["museum"] = ("In the past, museums were places where visitors were expected to look quietly and keep their hands to themselves. Many science museums today follow a very different idea. Children are invited to build bridges from blocks, launch paper rockets, and test which materials float. When a bridge falls down, no one tells them the correct answer; they simply try again with a new design. Educators have found that visitors who experiment in this way remember the basic principles far longer than those who only read the signs. The reason is that knowledge gained by " + B + " becomes connected to the learner’s own actions and surprises, giving it more places to be stored in memory.")
P["trans"] = ("Translators often say that a perfect word-for-word translation is usually a bad one. Every language divides the world in its own way. The Korean word <i>jeong</i>, for example, refers to a warm attachment that grows slowly between people who share time together, and no single English word covers all of its meaning. A translator who simply picks the closest dictionary entry, such as ‘affection,’ may produce a sentence that is technically correct but emotionally empty. Skilled translators therefore ask a different question: not ‘What does this word mean?’ but ‘What would a reader of the original feel here?’ Then they search for a way to create that same feeling in the new language. In this sense, a good translation stays faithful to the text by " + B + ".")
P["start"] = ("Big goals often fail not because they are too difficult but because they are too hard to begin. A person who decides to ‘get fit’ may never find the right moment to start a full workout. Psychologists suggest shrinking the first step until it feels almost silly: put on your running shoes, or write one sentence of the report. Once that tiny action is done, continuing usually feels much easier than starting did, and many people end up doing far more than they planned. Even on days when they stop after the first step, they are still strengthening their image of themselves as someone who shows up. Over time, these small beginnings add up to real change.")
P["photo"] = ("Today, many museum visitors spend more time looking at their phone screens than at the artworks themselves. They photograph every painting, planning to look at the pictures later. Ironically, this habit may weaken their memories. In one study, people who took photos of objects in a museum later remembered fewer details about them than people who simply observed them. The researchers explained that when we know a camera is saving something for us, we pay less attention to it ourselves. We trust the device to remember, so our brain does not bother. In other words, " + B + ".")

for k, v in P.items():  # 지문 길이 점검 (고1 학평 수준)
    n = len(v.replace(B, "____").replace("<i>", "").replace("</i>", "").split())
    assert 90 <= n <= 175, (k, n)
    assert (B in v) == (k not in ("notes", "noise", "start")), k

def gl(words): return '<div class=gl>* ' + " &nbsp;* ".join(f"<i>{w}</i> {m}" for w, m in words) + "</div>"
def summ(s): return f'<div class=bogi style="font-family:Lora,serif"><div class=bt>요약문</div>{s}</div>'
SA, SB = "&nbsp;(A)&nbsp;<span class=blank></span>", "&nbsp;(B)&nbsp;<span class=blank></span>"
SUM = {"notes": summ(f"Taking notes by hand, which is{SA}, forces students to{SB} information, leading to deeper understanding."),
       "noise": summ(f"A(n){SA} amount of background noise can encourage creativity by making people think more{SB}, while too much noise has the opposite effect."),
       "start": summ(f"Making the first step of a goal very{SA} helps people get started, and the habit of starting gradually builds{SB} progress.")}
def pair(a, b): return f"(A) {a} &nbsp;—&nbsp; (B) {b}"

TR = {
 "fail": "실험실에서 실패한 실험이 완전한 손실인 경우는 드물다. 결과가 예측과 맞지 않으면 과학자는 자신이 무엇을 잘못 이해했는지 묻게 된다. 예를 들어 페니실린은 한 연구자가 곰팡이 때문에 세균 접시 하나를 망친 것을 알아챘을 때 발견되었다. 그는 접시를 버리는 대신 곰팡이 근처의 세균이 왜 죽었는지 궁금해했다. 많은 중요한 발견이 이처럼 무언가 잘못되면서 시작되었다. 그래서 경험 많은 연구자는 실패한 실험도 꼼꼼히 기록한다. 예상 밖의 결과는 막다른 길이 아니라, 아직 아무도 묻지 않은 질문을 가리키는 이정표인 경우가 많다는 것을 알기 때문이다.",
 "price": "많은 식당이 거의 팔리지 않는데도 메뉴 맨 위에 아주 비싼 요리를 하나 둔다. 이상한 결정 같지만 그 요리는 다른 역할을 한다. 90달러짜리 스테이크를 본 손님은 다른 메뉴판에서라면 비싸다고 했을 35달러짜리 파스타를 놀랄 만큼 적당하다고 느낀다. 처음 본 숫자가 기준점이 되고, 이후의 모든 것은 그것과 비교해 판단된다. 가게가 할인가 옆에 줄 그은 ‘정가’를 보여 주는 것도 같은 수법이다. 두 경우 모두 우리가 매기는 가치는 물건 자체보다 그 전에 무엇을 보았느냐에 달려 있다.",
 "noise": "많은 사람이 창의적으로 생각하려면 완전한 고요가 필요하다고 믿지만, 연구는 더 복잡한 그림을 보여 준다. 한 연구에서 참가자들은 여러 크기의 배경 소리를 들으며 아이디어 내기 과제를 했다. 붐비는 카페 정도의 중간 크기 소음을 들은 사람들이 조용한 방의 사람들보다 더 독창적인 아이디어를 냈다. 하지만 아주 큰 소음은 성과를 떨어뜨렸다. 연구자들은 약간의 방해가 좁게 집중하기를 조금 어렵게 만들어 마음이 더 넓고 추상적으로 생각하게 한다고 설명했다. 반면 방해가 너무 크면 정보를 처리하는 능력이 그냥 압도된다.",
 "rest": "더 강해지고 싶은 운동선수는 흔히 훈련은 많을수록 좋다고 믿는다. 하지만 근육은 무게를 드는 동안 자라지 않는다. 운동은 근섬유에 아주 작은 손상을 만들고, 그 뒤 몇 시간에서 며칠 동안 몸이 손상을 고칠 때 근육이 더 두껍고 강해진다. 충분히 자지 않고 매일 힘들게 훈련하면 몸은 회복을 끝낼 기회를 얻지 못하고 경기력이 떨어지기 시작한다. 그래서 코치는 힘든 훈련만큼이나 가벼운 날과 쉬는 날을 신중하게 계획한다. 진지한 선수에게 회복은 훈련에서 벗어나는 휴식이 아니라 훈련 그 자체의 일부이다.",
 "museum": "예전에 박물관은 방문객이 조용히 보기만 하고 손은 대지 않아야 하는 곳이었다. 오늘날 많은 과학관은 아주 다른 생각을 따른다. 아이들은 블록으로 다리를 짓고, 종이 로켓을 쏘고, 어떤 재료가 뜨는지 시험해 본다. 다리가 무너져도 아무도 정답을 알려 주지 않고, 아이들은 새 설계로 다시 해 본다. 교육자들은 이렇게 실험해 본 방문객이 설명판만 읽은 사람보다 기본 원리를 훨씬 오래 기억한다는 것을 알게 되었다. 자기 손으로 생각을 시험해 보며 얻은 지식은 자신의 행동과 놀라움에 연결되어, 기억 속에 저장될 자리가 더 많아지기 때문이다.",
 "trans": "번역가들은 단어 하나하나를 그대로 옮긴 ‘완벽한’ 번역이 대개 나쁜 번역이라고 말한다. 모든 언어는 저마다의 방식으로 세상을 나눈다. 예를 들어 한국어 ‘정’은 시간을 함께 보낸 사람 사이에 천천히 자라는 따뜻한 애착을 뜻하는데, 그 뜻을 모두 담는 영어 단어는 하나도 없다. 사전에서 가장 가까운 ‘affection’을 고르기만 하는 번역가는 문법은 맞지만 감정은 빈 문장을 만들 수 있다. 그래서 숙련된 번역가는 ‘이 단어의 뜻은?’이 아니라 ‘원문 독자는 여기서 무엇을 느낄까?’를 묻고, 새 언어에서 같은 느낌을 만들 방법을 찾는다. 이런 의미에서 좋은 번역은 원문의 정확한 단어를 기꺼이 떠나보냄으로써 원문에 충실하다.",
 "start": "큰 목표는 너무 어려워서가 아니라 시작하기가 너무 힘들어서 실패하는 경우가 많다. ‘몸을 만들겠다’고 마음먹은 사람은 제대로 운동을 시작할 알맞은 때를 끝내 못 찾을 수 있다. 심리학자들은 첫 단계를 거의 우스울 만큼 줄여 보라고 권한다. 운동화를 신기만 하거나, 보고서 한 문장만 쓰는 것이다. 그 작은 행동을 하고 나면 이어 가는 것이 시작보다 훨씬 쉽게 느껴지고, 많은 사람이 계획보다 훨씬 더 많이 하게 된다. 첫 단계에서 멈춘 날에도 ‘나는 꾸준히 하는 사람’이라는 자기 이미지를 강화하고 있다. 시간이 지나면 이 작은 시작들이 모여 진짜 변화가 된다.",
 "photo": "오늘날 많은 박물관 방문객은 작품보다 휴대폰 화면을 더 오래 본다. 나중에 보려고 모든 그림을 사진으로 찍는다. 역설적이게도 이 습관이 기억을 약하게 할 수 있다. 한 연구에서 박물관 물건을 사진으로 찍은 사람들은 그냥 관찰한 사람들보다 나중에 세부 내용을 덜 기억했다. 연구자들은 카메라가 무언가를 대신 저장해 준다는 걸 알면 우리 스스로는 덜 주의를 기울인다고 설명했다. 기기가 기억해 줄 거라 믿으니 뇌가 애쓰지 않는 것이다. 다시 말해, 카메라에 기대는 것이 우리가 보는 것을 잊게 만든다.",
}

def item(stem, key, ch, ans, sol, trap="", glo=None, lv=2, tags=None, ty=None, gap=8):
    q = f'{stem}{ps(P[key])}' + (SUM[key] if key in SUM else "") + (gl(glo) if glo else "")
    d = dict(q=q, ch=ch, ans=ans, sol=sol, trap=trap, lv=lv, gap=gap, tr=TR.get(key, ""))
    if tags: d["tags"] = tags
    if ty: d["ty"] = ty
    return d

def ex_op(ch): return '<div class="op en">' + "".join(f"<i>{n} {c}</i>" for n, c in zip("①②③④⑤", ch)) + "</div>"

TY = [
 ("type", dict(no="01", name="짧은 빈칸 · 단어 하나 <small style='font-weight:500;color:#6b7280'>(학평 31번 유형)</small>",
  idea="빈칸 문장은 <b>글의 요지를 다시 말한 문장</b>인 경우가 많아요. 빈칸 앞뒤의 <span class=mk>In other words · Instead</span>를 잡고, 본문에서 <b>같은 뜻의 다른 표현</b>을 찾으세요.",
  ex=dict(q=Q_BL + ps(P["self"]) + gl([("temptation", "유혹"), ("willpower", "의지력")]) + ex_op(["courage", "environment", "genetics", "competition", "memory"]),
   steps=[("STEP 1", "빈칸 문장 해석 → ‘성격의 힘처럼 보이는 것은 사실 ____의 문제다’"), ("STEP 2", "근거 찾기 → <i>kept snacks out of the house · left their phones in another room · change your surroundings</i>"),
          ("STEP 3", "근거를 한 단어로 → 주변 <b>환경</b>! ① 용기, ③ 유전은 본문 근거 없음")], a="②"))),
 ("q", item(Q_BL, "fail", ["accident", "signpost", "excuse", "burden", "secret"], "②",
            "실패한 실험도 ‘왜?’를 묻게 해 새 발견으로 이끈다는 글. 빈칸은 <i>not a dead end but ____ pointing toward a question</i> → 막다른 길의 반대, 방향을 <b>가리키는 이정표</b>.",
            "① accident(우연한 사고)는 페니실린 예시에서 떠올린 말이지만, <i>pointing toward</i>(~을 가리키는)와 어울리지 않아요.", glo=[("mold", "곰팡이"), ("dead end", "막다른 길")], lv=1)),
 ("type", dict(no="02", name="긴 빈칸 · 구와 절 <small style='font-weight:500;color:#6b7280'>(학평 32~34번 유형)</small>",
  idea="선택지가 길수록 <b>빈칸 문장의 구조</b>부터 보세요. <span class=mk>not A but B · less A than B</span> 구조면 A의 반대가 정답이에요. 정답은 본문 표현을 <b>바꿔 말한(paraphrase)</b> 것!",
  ex=dict(q=Q_BL + ps(P["listen"]) + ex_op(["a clear plan for the next step", "our full attention rather than our answers", "a story about our own similar problem", "the advice of an expert", "a chance to change the subject"]),
   steps=[("STEP 1", "통념 → ‘조언이 최고의 선물’ / 반전 <i>Yet ... they rarely mention advice</i>"), ("STEP 2", "근거 → <i>put down the phone, asked questions, let them talk</i> = 온전히 들어 주기"),
          ("STEP 3", "① ④는 ‘해결책·조언’ → 글쓴이가 부정한 쪽. ②가 근거의 바꿔 말하기")], a="②"))),
 ("q", item(Q_BL, "price", ["how hungry we are at the moment", "what we have just been shown before it", "the quality of its ingredients", "the opinions of other customers", "how much money we have saved"], "②",
            "처음 본 숫자가 <b>기준점</b>이 되어 뒤의 가격을 판단한다는 글. <i>depends less on the item itself than on ____</i> → 물건 자체가 아니라 <b>그 전에 본 것</b>.",
            "③ 재료의 품질은 ‘물건 자체(the item itself)’에 해당하는 말이라 빈칸과 정반대예요.", glo=[("reference point", "기준점")], lv=2)),
 ("type", dict(no="03", name="요약문 완성 <small style='font-weight:500;color:#6b7280'>(학평 40번 유형)</small>",
  idea="요약문을 <b>먼저</b> 읽고 무엇을 찾을지 정하세요. (A)(B)는 본문 단어를 <b>그대로 쓰지 않고 바꿔 말한</b> 경우가 많아요. 한 칸만 맞는 함정을 조심!",
  ex=dict(q=Q_SUM + ps(P["notes"]) + SUM["notes"] + '<div class="op en">' + "".join(f"<i>{n} {pair(a, b)}</i>" for n, (a, b) in zip("①②③④⑤", [("slower", "process"), ("faster", "ignore"), ("slower", "copy"), ("easier", "memorize"), ("faster", "share")])) + "</div>",
   steps=[("STEP 1", "요약문 먼저 → 손 필기는 (A)하다, 학생이 정보를 (B)하게 만든다"), ("STEP 2", "(A) 근거 <i>writing by hand is slow</i> → slower / (B) 근거 <i>decide what was important, put it in their own words</i>"),
          ("STEP 3", "③ copy는 노트북 사용자의 행동(word for word) → 함정. 정답 ①")], a="①"))),
 ("q", item(Q_SUM, "noise", [pair(*x) for x in [("moderate", "broadly"), ("small", "carefully"), ("moderate", "quickly"), ("large", "broadly"), ("large", "narrowly")]], "①",
            "중간 크기(moderate) 소음이 좁은 집중을 살짝 방해해 <b>더 넓게(broader)</b> 생각하게 만든다는 글. 아주 큰 소음은 오히려 방해.",
            "④ large는 (B)만 맞는 함정! <i>Very loud noise ... made performance worse</i>.", lv=2)),
]

L2 = [
 item(Q_BL, "rest", ["competition", "recovery", "nutrition", "motivation", "technique"], "②",
      "근육은 운동 중이 아니라 <b>몸이 손상을 고치는 동안</b> 강해지므로, 쉬는 것(회복)도 훈련의 일부라는 글.",
      "③ nutrition(영양)은 그럴듯하지만 본문에 근거가 없어요. 근거는 <i>sleep · rest days · repairs</i>.", glo=[("fiber", "섬유")], ty="01", tags=["빈출"]),
 item(Q_BL, "museum", ["reading carefully written explanations", "listening to experts’ lectures", "testing ideas with one’s own hands", "watching others succeed", "memorizing scientific terms"], "③",
      "직접 만들고 실험해 본 방문객이 원리를 더 오래 기억한다는 글. 빈칸은 <i>build · launch · test · try again</i>을 바꿔 말한 <b>자기 손으로 시험해 보기</b>.",
      "①은 <i>those who only read the signs</i>(설명판만 읽은 사람) → 비교 대상이에요.", ty="02"),
 item(Q_SUM, "start", [pair(*x) for x in [("small", "lasting"), ("challenging", "lasting"), ("small", "temporary"), ("public", "rapid"), ("challenging", "temporary")]], "①",
      "첫 단계를 <b>작게</b> 줄이면 시작하기 쉽고, 작은 시작이 쌓여 <b>진짜(지속적인) 변화</b>가 된다는 글.",
      "③ temporary(일시적인)는 <i>add up to real change</i>와 반대예요. (A)만 보고 고르지 마세요!", ty="03"),
 item(Q_BL, "trans", ["following the dictionary as closely as possible", "being willing to leave its exact words behind", "keeping every sentence the same length", "explaining each foreign word in a footnote", "ignoring the reader’s emotional response"], "②",
      "단어를 그대로 옮기면 감정이 빠지므로, 좋은 번역가는 <b>같은 느낌</b>을 만들려고 단어를 바꾼다. → 단어를 떠나야 원문에 충실해지는 <b>역설</b>.",
      "①은 글쓴이가 비판한 ‘사전대로 옮기기’, ⑤는 <i>What would a reader ... feel</i>과 정반대예요.", glo=[("faithful", "충실한"), ("attachment", "애착")], lv=3, tags=["BOSS"], ty="02", gap=6),
]

ESSAY = dict(ty="02", h=26, tr=TR["photo"],
  q="다음 글의 빈칸에 들어갈 말을 &lt;조건&gt;에 맞게 완성하시오." + ps(P["photo"]) +
    '<div class=bogi><div class=bt>조건</div>· 다음 말을 모두 한 번씩 사용할 것: <i style="font-family:Lora,serif">rely, on, the camera, make, us, forget, what we see</i><br>· 필요하면 어형을 바꿀 것</div>',
  ans="relying on the camera makes us forget what we see",
  rb=[("주어를 동명사 <i>relying on the camera</i>로 씀", "30 %"), ("동명사 주어에 맞게 단수 동사 <i>makes</i>", "30 %"), ("<i>make + 목적어 + 동사원형(forget)</i> 구조", "40 %")],
  sol="사진을 찍으면 기기가 대신 기억해 준다고 믿어 스스로 덜 주의를 기울인다 → 카메라에 의존하는 것이 우리가 본 것을 잊게 만든다. 사역동사 make 뒤에는 동사원형!")

def strip(h):
    import re
    return re.sub("<[^>]+>", " ", h)

spec = dict(
    brand=dict(academy="새봄영어학원", mark="E", slogan="장유 · 읽히는 영어, 풀리는 독해", teacher="원장 선생님"),
    meta=dict(theme="eng", subject="eng", grade="고등학교 1학년", unit="Unit 02. 빈칸 추론", font="'Noto Serif CJK KR',serif", fs="10.2pt",
              title="수능형 독해<br>빈칸을 채우는 눈", sub="단어 · 구와 절 · 요약문 — 근거를 찾아 바꿔 말하는 연습", curri="2022 개정 교육과정 · 공통영어 / 수능·학평 독해 대비",
              art=('<svg viewBox="0 0 360 300" width="100%" font-family="Lora,serif">'
                   '<rect x="40" y="30" width="210" height="250" rx="10" fill="#fff" stroke="#1b1f24" stroke-width="2.5" transform="rotate(-5 140 155)"/>'
                   + "".join(f'<rect x="62" y="{60+i*20}" width="{150 if i%3 else 120}" height="6" rx="3" fill="#C9C4F0" transform="rotate(-5 140 155)"/>' for i in range(10) if i != 5)
                   + '<rect x="62" y="156" width="56" height="6" rx="3" fill="#C9C4F0" transform="rotate(-5 140 155)"/><rect x="126" y="148" width="82" height="20" rx="4" fill="none" stroke="#E0457B" stroke-width="3" stroke-dasharray="7 5" transform="rotate(-5 140 155)"/>'
                   '<g transform="translate(262 186)"><rect x="-58" y="-34" width="116" height="68" rx="12" fill="#FFE680" stroke="#1b1f24" stroke-width="2.5" transform="rotate(8)"/>'
                   '<text y="10" text-anchor="middle" fill="#1b1f24" font-size="30" font-weight="700" transform="rotate(8)">____?</text></g></svg>'),
              inside=[("전략 4", "근거 찾는 법"), ("유형 3", "단어·구절·요약문"), ("지문 11", "모두 새로 쓴 글"), ("해설", "오답 함정까지")]),
    plan=dict(goals=["빈칸 문장을 먼저 해석하고, 본문에서 <span class=mk>빈칸의 근거 문장</span>을 찾을 수 있다.",
                     "<i>not A but B · less A than B</i> 같은 구조로 빈칸의 방향(A의 반대)을 정할 수 있다.", "본문 표현을 바꿔 말한(paraphrase) 선택지를 고르고, 한 칸만 맞는 요약문 함정을 지울 수 있다."],
              link=("이어지는 공부", "Unit 01 요지·주제·제목 → <b>Unit 02 빈칸 추론</b> → Unit 03 순서·삽입"),
              map=[[("빈칸 문장", "먼저 해석", 0), ("구조 신호", "not A but B", 0)], [("근거 찾기", "반복·예시·반전 뒤", 1)],
                   [("단어 빈칸", "한 단어로 압축", 0), ("구·절 빈칸", "바꿔 말하기", 0), ("요약문", "(A)(B) 모두 확인", 0)], [("다음 Unit", "순서 · 삽입", 1)]],
              rows=[("빈칸 전략 + 개념 확인", "개념"), ("Level 1 대표 유형 01~03", "대표 유형"), ("Level 2 실전 · Level 3 서술형", "실전"), ("스스로 점검 · 오답 노트", "자기 평가"), ("정답과 해설로 채점하기", "정답과 해설")],
              msg="선택지부터 보지 마세요! <b>빈칸 문장 먼저</b>, 그다음 <b>본문 근거</b>, 마지막에 선택지. 정답은 본문 말을 <b>바꿔 말한 것</b>이에요. 한 지문 <b>1분 40초</b> 목표, 문제 옆 □□□에 회독 체크!"),
    next=[("Level 1 틀림", "‘빈칸 전략’ 4개를 다시 읽고 대표 예제의 STEP을 소리 내어 따라 하기"), ("Level 2 2개↓", "틀린 문제의 근거 문장에 밑줄 긋고, 정답이 그 문장을 어떻게 바꿔 말했는지 써 보기"),
          ("Level 3 감점", "동명사 주어 + 단수 동사, 사역동사 make + 동사원형 다시 확인하기"), ("모두 맞힘", "다음 Unit ‘순서 · 삽입’으로 GO! 시간 재고 풀기")],
    teacher=dict(
        sessions=[("1회차", "훅 질문 → 빈칸 전략 4개 → 개념 확인 → 유형 01 대표 예제 함께 STEP 풀이", "유형 01 따라 풀기 + 어휘 미리 보기 암기"),
                  ("2회차", "어휘 테스트 → 유형 02·03 대표 예제 (근거 문장 밑줄 → 바꿔 말하기 연결)", "유형 02·03 따라 풀기"),
                  ("3회차", "Level 2 실전 (지문당 1분 40초 타이머) · BOSS 함께 도전", "서술형 조건 영작 · 오답 노트 · 자기 평가")],
        levels=[("기초반", "빈칸 문장만 먼저 우리말로 쓰기 · Level 1 중심 · 해설의 우리말 해석 먼저 읽기"), ("기본반", "Level 1 숙제 → Level 2 시간 재고 풀기 · 서술형"),
                ("심화반", "Level 2~3 + BOSS · 빈칸에 들어갈 말을 선택지 없이 먼저 영어로 써 보고 비교하기")],
        tips=["모든 지문은 찰칵출판사가 직접 새로 쓴 글입니다(기출·EBS 지문 아님). 저작권 유사도 검사를 통과했습니다.",
              "학원 이름·로고·선생님 말씀은 원하시는 대로 바꿔 드립니다. 학교 교과서 범위에 맞춘 지문도 만들어 드립니다.",
              "문제 번호 아래 □□□는 학생 3회독 체크, 쪽 아래 ‘확인’ 칸은 선생님 도장 자리입니다.",
              "자기 평가 쪽의 ‘학부모 확인’ 칸으로 상담·학부모 연락에 바로 쓰실 수 있습니다."]),
    pages=[
        dict(sec="개념", head=[("band", "STRATEGY", "빈칸 전략 · 근거를 찾아 바꿔 말하기")], blocks=[
            ("hook", "빈칸 문제, 선택지 다섯 개가 다 그럴듯해 보인 적 있죠? 선택지부터 읽으면 흔들려요.", "비밀은 <b>빈칸 문장 먼저</b>, 그리고 <b>본문 속 근거</b>. 정답은 언제나 본문 안에 있어요!"),
            ("grid", [("concept", dict(no="1", t="빈칸 문장 먼저 읽기", body="빈칸이 있는 문장을 <b>먼저</b> 해석해 무엇을 찾을지 정해요. 빈칸 문장은 대개 <b>요지를 다시 말한 문장</b>이에요.", eg="<i>... is a matter of ____.</i> → ‘무엇의 문제인가?’를 찾기")),
                      ("concept", dict(no="2", t="구조로 방향 잡기", body="<b>not A but B</b> · <b>less A than B</b> · <b>instead of A</b> → 빈칸은 A의 <b>반대</b><br><b>In other words · That is</b> → 앞 내용의 <b>요약</b>", eg="<i>not a dead end but ____</i> → 막다른 길의 반대(이정표)")),
                      ("concept", dict(no="3", t="근거는 반복 · 예시에", body="본문에서 <b>여러 번 반복된 생각</b>과 <b>예시들의 공통점</b>이 빈칸의 근거예요. 근거 문장에 밑줄!", eg="<i>snacks out · phones in another room · routes</i> → 공통점: 환경")),
                      ("concept", dict(no="4", t="정답은 ‘바꿔 말하기’", body="정답은 본문 단어를 그대로 쓰지 않고 <b>다른 말로 바꾼(paraphrase)</b> 선택지예요. 본문 단어를 그대로 쓴 선택지는 함정일 때가 많아요.", eg="<i>put down the phone, let them talk</i> → <i>our full attention</i>"))]),
            ("voc", [("temptation", "유혹"), ("signpost", "이정표"), ("reference point", "기준점"), ("moderate", "중간의, 적당한"),
                     ("overwhelm", "압도하다"), ("recovery", "회복"), ("faithful", "충실한"), ("attachment", "애착")]),
            ("check", [("빈칸 문제는 선택지보다 <span class=blank></span>을(를) 먼저 읽는다.", "빈칸 문장"),
                       ("<i>not A but B</i>의 B 자리 빈칸에는 A의 <span class=blank></span> 내용이 들어간다.", "반대"),
                       ("정답 선택지는 본문 표현을 <span class=blank></span> 것인 경우가 많다.", "바꿔 말한(paraphrase)"),
                       ("요약문 문제에서는 (A)와 (B)를 <span class=blank></span> 확인해야 한다.", "모두(둘 다)")])]),
        dict(sec="대표 유형", cols=True, one=True, head=[("lv", 1, "대표 유형 익히기 · STEP 보고 따라 풀기", "모두 맞히기")], blocks=TY),
        dict(sec="실전", head=[("lv", 2, "학력평가 수준 실전 · 지문당 1분 40초", "4문제 중 3개 이상")], cols=True, one=True,
             blocks=[("endtype",)] + [("q", p) for p in L2] + [("group", [("lv", 3, "조건 영작 서술형", "채점 기준 80%↑"), ("essay", ESSAY)])]),
        dict(kind="selfcheck"), dict(kind="answers"), dict(kind="teacher"),
    ])

if __name__ == "__main__":
    import json, os
    os.makedirs("/home/claude/tbook/out", exist_ok=True)
    json.dump({k: strip(v) for k, v in P.items()}, open("/home/claude/tbook/out/eng2_passages.json", "w"), ensure_ascii=False)
    qa = pdf(build(spec), "/home/claude/tbook/out/고1영어_빈칸추론.pdf")
    for r in qa: print(r)
