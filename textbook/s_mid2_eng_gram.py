import sys; sys.path.insert(0, "/home/claude/tbook")
from engine import build, pdf

# 중2 영어 문법 · 시제와 조동사 — 모든 예문은 찰칵출판사가 새로 쓴 문장(교과서·기출·EBS 문장 아님)
NUM = "①②③④⑤"
def u(t): return f"<u>{t}</u>"
def ex_op(ch): return '<div class="op en">' + "".join(f"<i>{n} {c}</i>" for n, c in zip(NUM, ch)) + "</div>"

# ---- 정답 검산: 선택지마다 (문장, 맞음/틀림 또는 해당 여부)를 적고, 정답 번호가 유일하게 맞는지 assert ----
def pick(opts, want=True):
    hit = [i for i, (_, ok) in enumerate(opts) if ok == want]
    assert len(hit) == 1, (opts, hit)
    assert len(opts) == 5 and len({o for o, _ in opts}) == 5
    return [o for o, _ in opts], NUM[hit[0]]

# 유형 01 대표 예제: since 2022 → 계속 → 현재완료
EX1, A_EX1 = pick([("lives", False), ("lived", False), ("has lived", True), ("is living", False), ("will live", False)])
# 유형 01 연습: 명백한 과거 표현(yesterday)과 현재완료는 함께 못 씀
Q1, A_Q1 = pick([("I have visited Jeju Island twice.", True), ("Tom has lost his key, so he can’t open the door.", True),
                 ("We have finished the science project yesterday.", False), ("How long have you known Jisu?", True),
                 ("They have never seen snow before.", True)], want=False)
# 유형 02 대표 예제: '필요 없다' = don't have to
EX2, A_EX2 = pick([("must not", False), ("don’t have to", True), ("should", False), ("had better", False), ("have to", False)])
# 유형 02 연습: '~하면 안 된다'(금지) = must not
Q2, A_Q2 = pick([("You don’t have to use your phone during class.", False), ("You must not use your phone during class.", True),
                 ("You have to use your phone during class.", False), ("You had better use your phone during class.", False),
                 ("You don’t must use your phone during class.", False)])
# 유형 03 대표 예제: can(능력) = be able to, 현재 시제 → is able to
EX3, A_EX3 = pick([("is able to", True), ("was able to", False), ("is going to", False), ("used to", False), ("may", False)])
# 유형 03 연습: may 의미 — 추측(True) / 허가(False)
Q3, A_Q3 = pick([(f"It {u('may')} rain this afternoon.", True), (f"You {u('may')} use my pencil.", False),
                 (f"He {u('may')} be at the library now.", True), (f"The story {u('may')} not be true.", True),
                 (f"She {u('may')} know the answer.", True)], want=False)

# Level 2
L2_1, A_L2_1 = pick([("have eaten", False), ("ate", True), ("have ate", False), ("eat", False), ("was eaten", False)])
USE = {"I have been to Canada once.": "경험", "We have known each other for five years.": "계속", "The train has just arrived.": "완료",
       "Have you ever ridden a horse?": "경험", "He has gone to London.": "결과"}
L2_2, A_L2_2 = pick([(s, k == "완료") for s, k in USE.items()])
ABC = [("She has to wear glasses.", True), ("We will can see the stars tonight.", False), ("You had better not stay up late.", True),
       ("He musts finish his homework.", False), ("There used to be a bookstore here.", True), ("I have seen him two days ago.", False)]
n_ok = sum(ok for _, ok in ABC); assert n_ok == 3
L2_3, A_L2_3 = pick([(f"{k}개", k == n_ok) for k in range(1, 6)])
L2_4, A_L2_4 = pick([("Sora learned the piano for three years.", False), ("Sora has learned the piano for three years.", True),
                     ("Sora has learned the piano three years ago.", False), ("Sora is learning the piano since three years.", False),
                     ("Sora has learn the piano for three years.", False)])
# 공통 빈칸: (1) 강한 추측 '~임에 틀림없다' (2) 의무 — 둘 다 되는 조동사
FIT = {"must": (True, True), "should": (False, True), "may": (True, False), "can": (False, False), "will": (False, False)}
L2_5, A_L2_5 = pick([(w, all(v)) for w, v in FIT.items()])
# BOSS: 일기 (a)~(e) 어법 판단 → 틀린 것 두 개
DIARY = [("used to be", True), ("couldn’t touch", True), ("have visited", True), ("am going to took", False), ("have to not forget", False)]
wrong = tuple("abcde"[i] for i, (_, ok) in enumerate(DIARY) if not ok); assert wrong == ("d", "e")
COMBO = [("a", "c"), ("b", "d"), ("c", "e"), ("d", "e"), ("a", "e")]
BOSS, A_BOSS = pick([(f"({x}), ({y})", (x, y) == wrong) for x, y in COMBO])
D = {k: f"({k}) {u(t)}" for k, (t, _) in zip("abcde", DIARY)}
DIARY_TXT = (f"When I was little, I {D['a']} afraid of dogs. Last summer, my aunt got a puppy named Kongi. At first, I {D['b']} him. "
             f"But I {D['c']} my aunt’s house every weekend since then. Now Kongi and I are best friends. Tomorrow I {D['d']} him to the park. "
             f"I {D['e']} his water bowl!")

def ps(t): return f'<div class=ps>{t}</div>'
def item(q, ch, ans, sol, trap="", lv=2, tags=None, ty=None, gap=8):
    d = dict(q=q, ch=ch, ans=ans, sol=sol, trap=trap, lv=lv, gap=gap)
    if tags: d["tags"] = tags
    if ty: d["ty"] = ty
    return d

TY = [
 ("type", dict(no="01", name="현재완료 · 형태와 네 가지 쓰임",
  idea="<span class=mk>have/has + 과거분사</span> = 과거에 시작한 일이 <b>지금까지 이어지거나 영향을 줄 때</b>. <b>since · for · ever · already</b>가 단서! <b>yesterday · ago · last ~ · When ~?</b>과는 함께 쓸 수 없어요.",
  ex=dict(q="빈칸에 들어갈 말로 알맞은 것은?" + ps("Mina <span class=blank></span> in Busan since 2022.") + ex_op(EX1),
   steps=[("STEP 1", "시간 단서 찾기 → <i>since 2022</i> (2022년부터 지금까지)"), ("STEP 2", "과거에 시작해 지금도 계속 → <b>현재완료(계속)</b>"),
          ("STEP 3", "주어 Mina는 3인칭 단수 → <i>has</i> + lived")], a=A_EX1))),
 ("q", item("어법상 <b>어색한</b> 문장은?", Q1, A_Q1,
            "<i>yesterday</i>는 ‘딱 그 과거’를 가리키는 말이라 현재완료와 함께 쓸 수 없어요. → <i>We <b>finished</b> the science project yesterday.</i>",
            "④ <i>How long ~?</i>은 기간을 묻는 말이라 현재완료와 잘 어울려요. <i>When</i>과 헷갈리지 마세요.", lv=1)),
 ("type", dict(no="02", name="의무 · 충고의 조동사 <small style='font-weight:500;color:#6b7280'>(must · have to · should · had better)</small>",
  idea="<span class=mk>must = have to</span> ‘~해야 한다’. 하지만 부정은 뜻이 달라요! <b>must not</b> ‘~하면 안 된다(금지)’ · <b>don’t have to</b> ‘~할 필요 없다’. 과거는 <b>had to</b>, 3인칭은 <b>has to</b>.",
  ex=dict(q="대화의 빈칸에 들어갈 말로 알맞은 것은?" + ps("A: Do I need to bring my lunch tomorrow?<br>B: No, you <span class=blank></span>. The school will give us lunch.") + ex_op(EX2),
   steps=[("STEP 1", "질문 → <i>need to</i> (~할 필요가 있니?)"), ("STEP 2", "답 <i>No</i> + 학교가 점심을 준다 → ‘가져올 <b>필요 없다</b>’"),
          ("STEP 3", "① must not은 ‘가져오면 <b>안 된다</b>’(금지) → 뜻이 달라요")], a=A_EX2))),
 ("q", item("우리말과 뜻이 같은 문장은?" + ps("너는 수업 중에 휴대폰을 사용하면 안 된다."), Q2, A_Q2,
            "‘~하면 안 된다’는 <b>금지</b> → <i>must not</i> + 동사원형.",
            "① <i>don’t have to</i>는 ‘사용할 필요가 없다’예요. ⑤ <i>must</i>는 do의 도움을 받지 않아요(don’t must ✕).", lv=1)),
 ("type", dict(no="03", name="능력 · 허가 · 추측 · 과거 습관 <small style='font-weight:500;color:#6b7280'>(can · may · will · used to)</small>",
  idea="<span class=mk>can = be able to</span>(능력) · <b>may</b> 허가 ‘~해도 된다’ / 추측 ‘~일지도 모른다’ · <b>will = be going to</b>(미래) · <b>used to + 동사원형</b> ‘(예전에) ~하곤 했다, ~였다’. 조동사 두 개는 나란히 못 써요(will can ✕ → will be able to).",
  ex=dict(q="두 문장의 뜻이 같도록 빈칸에 알맞은 것은?" + ps("Junho can swim very fast.<br>= Junho <span class=blank></span> swim very fast.") + ex_op(EX3),
   steps=[("STEP 1", "can의 뜻 → <b>능력</b> ‘~할 수 있다’"), ("STEP 2", "능력 can = <b>be able to</b>"),
          ("STEP 3", "현재 시제 + 주어 Junho → <i>is</i> able to. ② was는 과거라서 ✕")], a=A_EX3))),
 ("q", item("밑줄 친 <i>may</i>의 의미가 나머지 넷과 <b>다른</b> 것은?", Q3, A_Q3,
            "②만 <b>허가</b> ‘내 연필을 써도 돼’. 나머지는 모두 <b>추측</b> ‘~일지도 모른다’.",
            "④ <i>may not</i>도 추측의 부정(‘사실이 아닐지도 몰라’)이에요. not이 있다고 허가로 보지 마세요.", lv=1)),
]

L2 = [
 item("대화의 빈칸에 들어갈 말로 알맞은 것은?" + ps("A: Have you ever eaten Thai food?<br>B: Yes, I <span class=blank></span> it last month. It was spicy but delicious."), L2_1, A_L2_1,
      "질문은 현재완료(경험)지만, 대답에 <i>last month</i>(지난달)가 있으므로 <b>과거 시제</b> <i>ate</i>.",
      "① 질문을 따라 현재완료를 고르기 쉬워요. 시간 표현 <i>last month</i>를 꼭 확인!", ty="01", tags=["빈출"]),
 item("밑줄 친 부분의 쓰임이 &lt;보기&gt;와 같은 것은?" + '<div class=bogi><div class=bt>보기</div><i style="font-family:Lora,serif">I ' + u("have already cleaned") + ' my room.</i></div>',
      [s.replace(v, u(v)) for s, v in zip(L2_2, ["have been", "have known", "has just arrived", "Have you ever ridden", "has gone"])], A_L2_2,
      "&lt;보기&gt;는 <i>already</i>(이미)가 있는 <b>완료</b>. ③ <i>has just arrived</i>(막 도착했다)도 <b>완료</b>. ①④ 경험 · ② 계속 · ⑤ 결과(가 버려서 지금 없다).",
      "⑤ <i>has gone to</i>는 ‘가 버려서 지금 여기 없다’는 <b>결과</b>예요. <i>has been to</i>(가 본 적 있다, 경험)와 구별!", ty="01"),
 item("다음 중 어법상 <b>옳은</b> 문장의 개수는?" + '<div class=bogi style="font-family:Lora,serif">' + "<br>".join(f"{c}. {s}" for c, (s, _) in zip("abcdef", ABC)) + "</div>",
      L2_3, A_L2_3,
      "옳은 것: a, c, e (3개). b → <i>will <b>be able to</b> see</i> · d → <i>He <b>must</b> finish</i> (조동사에는 -s ✕) · f → <i>I <b>saw</b> him two days ago.</i>",
      "c <i>had better not</i>의 부정 위치(had better <b>not</b> + 동사원형)는 맞는 표현이에요.", ty="03", tags=["빈출"]),
 item("두 문장을 한 문장으로 바르게 나타낸 것은?" + ps("Sora started to learn the piano three years ago. She still learns it."), L2_4, A_L2_4,
      "3년 전에 시작해 <b>지금도</b> 배운다 → 현재완료(계속) + <b>for</b> three years.",
      "③ <i>ago</i>는 현재완료와 못 써요. ④ <i>since</i> 뒤에는 시작 시점(since 2023)이 와요.", ty="01"),
 item("빈칸에 공통으로 들어갈 말로 알맞은 것은?" + ps("• You <span class=blank></span> be tired. You worked all day.<br>• Students <span class=blank></span> wear a uniform at our school."),
      L2_5, A_L2_5,
      "첫 문장은 ‘피곤한 게 <b>틀림없다</b>’(강한 추측), 둘째는 ‘교복을 입<b>어야 한다</b>’(의무) → 둘 다 되는 것은 <i>must</i>.",
      "② should는 의무(둘째)만, ③ may는 추측(첫째)만 자연스러워요. 두 문장에 모두 넣어 보세요!", ty="02"),
 item("다음 글의 밑줄 친 (a)~(e) 중 어법상 <b>틀린</b> 것끼리 짝지은 것은?" + ps(DIARY_TXT), BOSS, A_BOSS,
      "(d) be going to 뒤에는 동사원형 → <i>am going to <b>take</b></i>. (e) ‘잊으면 안 된다’ → <i><b>must not</b> forget</i> (have to의 부정은 don’t have to이고, 뜻도 ‘필요 없다’).",
      "(c) <i>since then</i>(그때부터)이 있으니 현재완료가 맞아요. (a) <i>used to be</i> ‘예전에 ~였다’도 맞는 표현!", lv=3, tags=["BOSS"], ty="03", gap=6),
]

ESSAY = dict(ty="02", h=24,
  q="다음 우리말과 뜻이 같도록 &lt;조건&gt;에 맞게 영작하시오." + ps("나는 이 노트북을 2년 동안 써 왔지만, 아직 새것을 살 필요는 없다.") +
    '<div class=bogi><div class=bt>조건</div>· 다음 말을 모두 사용할 것: <i style="font-family:Lora,serif">use, this laptop, two years, buy, a new one, yet</i><br>· 현재완료와 have to를 쓸 것 · 필요하면 어형을 바꿀 것</div>',
  ans="I have used this laptop for two years, but I don’t have to buy a new one yet.",
  rb=[("현재완료 <i>have used</i> (계속)", "30 %"), ("기간 <i>for two years</i>", "30 %"), ("‘필요 없다’ <i>don’t have to buy</i> (must not ✕)", "40 %")],
  sol="2년 전부터 지금까지 쓰고 있다 → 현재완료(계속) + for. ‘살 필요가 없다’는 <b>don’t have to</b> + 동사원형. <i>must not buy</i>는 ‘사면 안 된다’라서 뜻이 달라요.")

spec = dict(
    brand=dict(academy="새봄영어학원", mark="E", slogan="장유 · 읽히는 영어, 풀리는 문법", teacher="원장 선생님"),
    meta=dict(theme="eng", subject="eng", grade="중학교 2학년", unit="문법 · 시제와 조동사", font="'Noto Serif CJK KR',serif", fs="10.2pt",
              title="중2 영문법<br>시간을 말하는 동사", sub="현재완료 · 의무와 충고 · 능력·허가·추측·과거 습관", curri="2022 개정 교육과정 · 중학교 영어 2학년 / 내신 문법 대비",
              art=('<svg viewBox="0 0 360 300" width="100%" font-family="Lora,serif">'
                   '<circle cx="140" cy="150" r="105" fill="#fff" stroke="#1b1f24" stroke-width="3"/>'
                   + "".join(f'<rect x="137" y="52" width="6" height="16" rx="3" fill="#C9C4F0" transform="rotate({i*30} 140 150)"/>' for i in range(12))
                   + '<line x1="140" y1="150" x2="140" y2="82" stroke="#1b1f24" stroke-width="6" stroke-linecap="round"/>'
                   '<line x1="140" y1="150" x2="196" y2="170" stroke="#E0457B" stroke-width="5" stroke-linecap="round"/><circle cx="140" cy="150" r="8" fill="#1b1f24"/>'
                   '<g transform="translate(278 92)"><rect x="-62" y="-30" width="124" height="60" rx="12" fill="#FFE680" stroke="#1b1f24" stroke-width="2.5" transform="rotate(7)"/>'
                   '<text y="9" text-anchor="middle" fill="#1b1f24" font-size="24" font-weight="700" transform="rotate(7)">have p.p.</text></g>'
                   '<g transform="translate(280 220)"><rect x="-52" y="-26" width="104" height="52" rx="12" fill="#C9C4F0" stroke="#1b1f24" stroke-width="2.5" transform="rotate(-6)"/>'
                   '<text y="9" text-anchor="middle" fill="#1b1f24" font-size="24" font-weight="700" transform="rotate(-6)">must</text></g></svg>'),
              inside=[("개념 4", "한 쪽 정리"), ("유형 3", "현재완료·조동사"), ("문항 13", "모두 새로 쓴 문장"), ("해설", "오답 함정까지")]),
    plan=dict(goals=["<span class=mk>have/has + 과거분사</span>로 현재완료를 만들고 경험·계속·완료·결과를 구별할 수 있다.",
                     "<i>must not</i>(금지)과 <i>don’t have to</i>(불필요)의 차이를 알고 알맞게 쓸 수 있다.", "can·may·will·used to의 뜻을 구별하고, 조동사 뒤에 동사원형을 쓸 수 있다."],
              link=("이어지는 공부", "중1 과거 시제·조동사 can/will → <b>중2 시제와 조동사</b> → 중3 과거완료·조동사 + have p.p."),
              map=[[("시제", "과거 vs 현재완료", 0), ("현재완료", "경험·계속·완료·결과", 0)], [("단서 찾기", "since·for·ago", 1)],
                   [("의무", "must · have to", 0), ("충고", "should · had better", 0), ("가능·추측", "can · may · used to", 0)], [("다음 단원", "to부정사", 1)]],
              rows=[("개념 정리 + 개념 확인", "개념"), ("Level 1 대표 유형 01~03", "대표 유형"), ("Level 2 내신 실전 · Level 3 서술형", "실전"), ("스스로 점검 · 오답 노트", "자기 평가"), ("정답과 해설로 채점하기", "정답과 해설")],
              msg="문법 문제는 <b>시간 단서</b>부터! <i>since · for · already</i>가 보이면 현재완료, <i>ago · yesterday · last</i>가 보이면 과거. 조동사 뒤에는 언제나 <b>동사원형</b>. 문제 옆 □□□에 회독 체크!"),
    next=[("Level 1 틀림", "개념 1~4를 다시 읽고, 대표 예제의 STEP을 소리 내어 따라 하기"), ("Level 2 2개↓", "틀린 문장을 바르게 고쳐 노트에 3번 쓰기"),
          ("Level 3 감점", "must not과 don’t have to로 내 생활 문장 2개씩 만들어 보기"), ("모두 맞힘", "다음 단원 ‘to부정사’로 GO!")],
    teacher=dict(
        sessions=[("1회차", "훅 질문 → 개념 1·2(현재완료) → 개념 확인 → 유형 01 대표 예제 함께 풀이", "유형 01 따라 풀기 + 불규칙 과거분사 20개 암기"),
                  ("2회차", "과거분사 테스트 → 개념 3·4 → 유형 02·03 대표 예제 (must not vs don’t have to 짝 활동)", "유형 02·03 따라 풀기"),
                  ("3회차", "Level 2 실전 (문항당 1분) · BOSS 함께 도전", "서술형 영작 · 오답 노트 · 자기 평가")],
        levels=[("기초반", "과거분사 표 먼저 암기 · Level 1 중심 · 문장마다 시간 단서에 동그라미"), ("기본반", "Level 1 숙제 → Level 2 시간 재고 풀기 · 서술형"),
                ("심화반", "Level 2~3 + BOSS · 틀린 선택지를 모두 바르게 고쳐 쓰기")],
        tips=["모든 예문은 찰칵출판사가 직접 새로 쓴 문장입니다(교과서·기출·EBS 문장 아님). 저작권 유사도 검사를 거쳤습니다.",
              "학교마다 교과서 단원 순서가 달라요. 쓰시는 교과서 단원명·예문 주제에 맞춰 바꿔 드립니다.",
              "문제 번호 아래 □□□는 학생 3회독 체크, 쪽 아래 ‘확인’ 칸은 선생님 도장 자리입니다.",
              "자기 평가 쪽의 ‘학부모 확인’ 칸으로 상담·학부모 연락에 바로 쓰실 수 있습니다."]),
    pages=[
        dict(sec="개념", head=[("band", "GRAMMAR", "시제와 조동사 · 시간 단서와 동사원형")], blocks=[
            ("hook", "“I lost my key.”와 “I have lost my key.” 둘 다 ‘열쇠를 잃어버렸다’인데, 무엇이 다를까요?", "첫째는 <b>과거에 잃어버린 사실</b>만, 둘째는 <b>그래서 지금도 열쇠가 없다</b>는 뜻까지! 현재완료는 과거와 <b>지금</b>을 이어 줘요."),
            ("grid", [("concept", dict(no="1", t="현재완료의 형태", body="<b>have/has + 과거분사</b><br>부정: have <b>not</b> + p.p. · 의문: <b>Have</b> you + p.p. ~?<br><b>yesterday · ago · last ~ · When</b>과는 함께 못 써요.", eg="<i>She has finished her homework.</i> (그래서 지금 끝난 상태)")),
                      ("concept", dict(no="2", t="현재완료의 네 가지 쓰임", body="<b>경험</b> ever · never · before · once<br><b>계속</b> since · for · How long<br><b>완료</b> already · just · yet<br><b>결과</b> 잃어버렸다 → 지금 없다", eg="<i>has gone to</i> (가 버렸다·결과) ≠ <i>has been to</i> (가 본 적 있다·경험)")),
                      ("concept", dict(no="3", t="의무와 충고", body="<b>must = have to</b> ~해야 한다<br><b>must not</b> ~하면 안 된다 (금지)<br><b>don’t have to</b> ~할 필요 없다<br><b>should</b> ~하는 게 좋다 · <b>had better</b> ~하는 편이 낫다", eg="과거 <i>had to</i> · 미래 <i>will have to</i>")),
                      ("concept", dict(no="4", t="능력 · 허가 · 추측 · 과거 습관", body="<b>can = be able to</b> 능력<br><b>may</b> 허가(~해도 된다) / 추측(~일지도 모른다)<br><b>will = be going to</b> 미래<br><b>used to + 동사원형</b> 예전에 ~하곤 했다", eg="조동사 두 개 ✕ → <i>will <b>be able to</b> go</i>"))]),
            ("voc", [("since", "~부터, ~이래로"), ("for", "~ 동안"), ("already", "이미, 벌써"), ("yet", "아직, 벌써(의문)"),
                     ("ever", "언젠가, 한 번이라도"), ("never", "한 번도 ~ 않다"), ("just", "막, 방금"), ("ago", "~ 전에")]),
            ("check", [("현재완료는 have/has + <span class=blank></span>(으)로 만든다.", "과거분사(p.p.)"),
                       ("<i>two days ago</i>처럼 명백한 과거 표현은 <span class=blank></span> 시제와 쓴다.", "과거"),
                       ("‘~할 필요 없다’는 <span class=blank></span>, ‘~하면 안 된다’는 must not이다.", "don’t have to"),
                       ("조동사 뒤에는 언제나 <span class=blank></span>이(가) 온다.", "동사원형")])]),
        dict(sec="대표 유형", cols=True, one=True, head=[("lv", 1, "대표 유형 익히기 · STEP 보고 따라 풀기", "모두 맞히기")], blocks=TY),
        dict(sec="실전", head=[("lv", 2, "내신 실전 · 문항당 1분", "6문제 중 4개 이상")], cols=True, one=True,
             blocks=[("endtype",)] + [("q", p) for p in L2] + [("group", [("lv", 3, "조건 영작 서술형", "채점 기준 80%↑"), ("essay", ESSAY)])]),
        dict(kind="selfcheck"), dict(kind="answers"), dict(kind="teacher"),
    ])

if __name__ == "__main__":
    import os
    os.makedirs("/home/claude/tbook/out", exist_ok=True)
    qa = pdf(build(spec), "/home/claude/tbook/out/중2영어_시제와조동사.pdf", shots=50)
    for r in qa: print(r)
    print("넘침:", sum(r[1] for r in qa))
