import sys; sys.path.insert(0, "/home/claude/tbook")
from fractions import Fraction as F
from engine import build, pdf

# 중2 과학 · 전기와 자기 — 모든 문항·설명은 찰칵출판사가 새로 쓴 것(교과서·기출·EBS 문장 아님)
NUM = "①②③④⑤"

def pick(opts, want=True):
    hit = [i for i, (_, ok) in enumerate(opts) if ok == want]
    assert len(hit) == 1, (opts, hit)
    assert len(opts) == 5 and len({o for o, _ in opts}) == 5
    return [o for o, _ in opts], NUM[hit[0]]
BOGI_CH = ["ㄱ", "ㄷ", "ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㄷ"]
def bogi_pick(truth):
    right = ", ".join(k for k, v in truth.items() if v)
    return pick([(o, o == right) for o in BOGI_CH])
def amp(x): x = F(x); return f"{float(x):g} A"
def volt(x): x = F(x); return f"{float(x):g} V"

# ---- 회로·벡터 계산 (검산용) ----
def series(*r): return sum(map(F, r))
def parallel(*r): return 1 / sum(1 / F(x) for x in r)
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def neg(a): return tuple(-x for x in a)

# 유형 01 대표 예제: 대전열 (왼쪽일수록 (+)) — 물체 A~E는 가상의 물질
SERIES = ["A", "B", "C", "D", "E"]
def rub(x, y):   # x, y를 문지르면 x의 전하
    return "+" if SERIES.index(x) < SERIES.index(y) else "−"
assert rub("B", "D") == "+" and rub("D", "B") == "−"
EX1_ST = [("B는 전자를 얻는다.", False), ("D는 (+)전하로 대전된다.", rub("D", "B") == "+"), ("전자는 B에서 D로 이동한다.", rub("B", "D") == "+"),
          ("B와 D는 서로 밀어낸다.", rub("B", "D") == rub("D", "B")), ("두 물체 모두 전하를 띠지 않는다.", False)]
EX1, A_EX1 = pick(EX1_ST)
# 유형 01 연습: (−)대전체를 검전기 금속판에 가까이 → 금속판 (+), 금속박 (−), 벌어짐 (정전기 유도)
rod = -1; plate = -rod; foil = rod   # 같은 종류 전하는 밀어냄 → 전자는 멀리(금속박)로
Q1_ST = [("금속판은 (−)전하를 띤다.", plate < 0), ("금속박은 (+)전하를 띤다.", foil > 0), ("금속박은 오므라든다.", False),
         ("전자는 금속판에서 금속박 쪽으로 이동한다.", foil < 0), ("검전기 전체의 전하량이 늘어난다.", False)]
Q1, A_Q1 = pick(Q1_ST)

# 유형 02 대표 예제: V=6V, I=0.3A → R=20Ω
R_ex = F(6) / F(3, 10); assert R_ex == 20
EX2, A_EX2 = pick([(f"{k} Ω", k == R_ex) for k in (2, 5, 18, 20, 180)])
# 유형 02 연습: 4Ω + 8Ω 직렬, 전원 6V → 0.5A
I_q2 = F(6) / series(4, 8); assert I_q2 == F(1, 2)
Q2, A_Q2 = pick([(amp(k), F(k) == I_q2) for k in ("0.25", "0.5", "1", "1.5", "2")])

# 유형 03 대표 예제: 남→북으로 전류가 흐르는 도선 바로 아래 나침반 (x 동, y 북, z 위)
DIR = {(1, 0, 0): "동쪽", (-1, 0, 0): "서쪽", (0, 1, 0): "북쪽", (0, -1, 0): "남쪽"}
B_below = cross((0, 1, 0), (0, 0, -1)); assert DIR[B_below] == "서쪽"
EX3, A_EX3 = pick([(d, d == DIR[B_below]) for d in ("동쪽", "서쪽", "남쪽", "북쪽", "움직이지 않는다")])
# 유형 03 연습: 자석 N극 위·S극 아래 → B = 아래(−z). 전류 왼→오(+x). 보는 사람 기준 x 오른쪽, y 뒤쪽, z 위쪽
VIEW = {(0, 0, 1): "위쪽", (0, 0, -1): "아래쪽", (-1, 0, 0): "왼쪽", (0, -1, 0): "앞쪽(보는 사람 쪽)", (0, 1, 0): "뒤쪽(보는 사람에서 멀어지는 쪽)"}
F_q3 = cross((1, 0, 0), (0, 0, -1)); assert VIEW[F_q3].startswith("뒤쪽")
Q3, A_Q3 = pick([(v, k == F_q3) for k, v in VIEW.items()])
# 전류 방향을 반대로 하면 힘도 반대 (해설 검산)
assert cross((-1, 0, 0), (0, 0, -1)) == neg(F_q3)

# ---- Level 2 ----
# L2_1: (+)대전체를 금속판에 가까이 했을 때
rod2 = +1
T1 = {"ㄱ": -rod2 < 0,              # 금속판은 (−)전하를 띤다  (참)
      "ㄴ": False,                  # 금속박의 전자가 대전체로 옮겨 간다 (접촉 안 함 → 거짓)
      "ㄷ": rod2 > 0}               # 금속박은 (+)전하를 띠어 벌어진다 (참)
L2_1, A_L2_1 = bogi_pick(T1)
# L2_2: 전압-전류 그래프 A(2V, 0.4A), B(2V, 0.2A) → 저항비 1:2
RA, RB = F(2) / F(2, 5), F(2) / F(1, 5); assert (RA, RB) == (5, 10)
RAT = [(1, 4), (1, 2), (1, 1), (2, 1), (4, 1)]
L2_2, A_L2_2 = pick([(f"{a} : {b}", F(a, b) == RA / RB) for a, b in RAT])
# L2_3: 6Ω ∥ 3Ω, 전원 6V → 전체 전류 3A
I_tot = F(6) / parallel(6, 3); assert I_tot == 3 and F(6, 6) + F(6, 3) == I_tot
L2_3, A_L2_3 = pick([(amp(k), k == I_tot) for k in (1, 2, 3, F(9, 2), 9)])
# L2_4: 3Ω + 6Ω 직렬, 9V → 6Ω 양 끝 전압 6V
I4 = F(9) / series(3, 6); V6 = I4 * 6; assert V6 == 6 and I4 * 3 + V6 == 9
L2_4, A_L2_4 = pick([(volt(k), k == V6) for k in (1, 3, F(9, 2), 6, 9)])
# L2_5: 전자석을 세게 하는 방법
T5 = {"ㄱ": True,   # 전류의 세기를 크게 한다
      "ㄴ": False,  # 코일 감은 수를 줄인다
      "ㄷ": True}   # 코일 속에 철심을 넣는다
L2_5, A_L2_5 = bogi_pick(T5)
# BOSS: R1=2Ω 직렬 + (R2=6Ω ∥ R3=3Ω), 전원 12V → R3 전류 2A
Rp = parallel(6, 3); Rt = series(2, Rp); It = F(12) / Rt; Vp = It * Rp; I3 = Vp / 3
assert (Rp, Rt, It, Vp, I3) == (2, 4, 3, 6, 2) and Vp / 6 + I3 == It
BOSS, A_BOSS = pick([(amp(k), k == I3) for k in (1, F(3, 2), 2, 3, 4)])
# 서술형: 가정 배선 — 220V에 전구 2개 병렬이면 각 220V, 직렬(같은 전구)이면 각 110V
V_par = 220; V_ser = F(220) / 2; assert V_ser == 110

# ---- 그림 ----
S = 'font-family="Noto Sans CJK KR" font-size="12"'
def svg(w, h, body, width=None): return f'<svg viewBox="0 0 {w} {h}" width="{width or w}" {S}>{body}</svg>'
def resistor(x, y, w=50, lab="", vert=False):
    if vert:
        return (f'<rect x="{x-8}" y="{y}" width="16" height="{w}" fill="#FFE680" stroke="#1b1f24" stroke-width="2"/>'
                f'<text x="{x+14}" y="{y+w/2+4}" font-weight="800">{lab}</text>')
    return (f'<rect x="{x}" y="{y-8}" width="{w}" height="16" fill="#FFE680" stroke="#1b1f24" stroke-width="2"/>'
            f'<text x="{x+w/2}" y="{y-14}" text-anchor="middle" font-weight="800">{lab}</text>')
def battery(x, y, lab):
    return (f'<line x1="{x}" y1="{y-14}" x2="{x}" y2="{y+14}" stroke="#1b1f24" stroke-width="3"/>'
            f'<line x1="{x+8}" y1="{y-7}" x2="{x+8}" y2="{y+7}" stroke="#1b1f24" stroke-width="5"/>'
            f'<text x="{x+4}" y="{y+32}" text-anchor="middle" font-weight="800">{lab}</text>')
W = 'stroke="#1b1f24" stroke-width="2" fill="none"'

COMPASS = svg(300, 130,
    '<text x="10" y="40" font-weight="800">남</text><text x="270" y="40" font-weight="800">북</text>'
    '<line x1="30" y1="36" x2="262" y2="36" stroke="#B45309" stroke-width="5"/>'
    '<path d="M200 26 L222 36 L200 46" fill="#B45309"/><text x="150" y="22" text-anchor="middle" font-size="11">전류</text>'
    '<circle cx="146" cy="94" r="28" fill="#fff" stroke="#1b1f24" stroke-width="2"/>'
    '<path d="M146 94 L176 89 L176 99 Z" fill="#DC2626"/><path d="M146 94 L116 89 L116 99 Z" fill="#9AA4B2"/>'
    '<text x="146" y="126" text-anchor="middle" font-size="10" fill="#4b5563">도선 바로 아래의 나침반 (위에서 본 모습)</text>', 260)

GX0, GY0, SX, SY = 40, 150, 40, 110   # 1V = 40px, 1A = 110px
def gp(v, i): return GX0 + v*SX, GY0 - float(i)*SY
GRAPH = svg(300, 190,
    f'<line x1="{GX0}" y1="{GY0}" x2="280" y2="{GY0}" {W}/><line x1="{GX0}" y1="{GY0}" x2="{GX0}" y2="20" {W}/>'
    + "".join(f'<text x="{GX0+v*SX}" y="{GY0+16}" text-anchor="middle" font-size="10">{v}</text>' for v in range(0, 7, 2))
    + "".join(f'<text x="{GX0-6}" y="{GY0-i*SY/10+4}" text-anchor="end" font-size="10">{i/10:g}</text><line x1="{GX0}" y1="{GY0-i*SY/10}" x2="280" y2="{GY0-i*SY/10}" stroke="#E2DED4"/>' for i in (2, 4, 6, 8, 10))
    + f'<line x1="{GX0}" y1="{GY0}" x2="{gp(5, F(1))[0]}" y2="{gp(5, F(1))[1]}" stroke="#0E7C86" stroke-width="3"/>'
    + f'<line x1="{GX0}" y1="{GY0}" x2="{gp(6, F(6, 10))[0]}" y2="{gp(6, F(6, 10))[1]}" stroke="#B45309" stroke-width="3"/>'
    + f'<text x="{gp(5, F(1))[0]+6}" y="{gp(5, F(1))[1]+4}" font-weight="800" fill="#0E7C86">A</text>'
    + f'<text x="{gp(6, F(6, 10))[0]+6}" y="{gp(6, F(6, 10))[1]+4}" font-weight="800" fill="#B45309">B</text>'
    + f'<text x="280" y="{GY0+30}" text-anchor="end" font-size="11">전압(V)</text><text x="{GX0}" y="14" text-anchor="middle" font-size="11">전류(A)</text>', 260)
assert F(1) / 5 == 1 / RA and F(6, 10) / 6 == 1 / RB   # 그래프 기울기 = 1/R

BOSS_FIG = svg(320, 170,
    f'<path d="M30 30 H290 V150 H30 Z" {W}/>' '<rect x="22" y="76" width="16" height="28" fill="#fff"/>' + battery(26, 90, "12 V")
    + '<rect x="60" y="22" width="80" height="16" fill="#fff"/>' + resistor(70, 30, 60, "2 Ω")
    + f'<path d="M180 30 V60 M180 120 V150 M180 60 H150 V120 H210 V60 H180" {W}/>'
    + '<rect x="140" y="62" width="20" height="56" fill="#fff"/><rect x="200" y="62" width="20" height="56" fill="#fff"/>'
    + resistor(150, 66, 48, "6 Ω", True) + resistor(210, 66, 48, "3 Ω", True), 280)

HOUSE = svg(330, 120,
    '<text x="80" y="14" text-anchor="middle" font-weight="800">(가)</text><text x="250" y="14" text-anchor="middle" font-weight="800">(나)</text>'
    f'<path d="M20 30 H140 V100 H20 Z" {W}/>' '<rect x="12" y="52" width="16" height="28" fill="#fff"/>' + battery(16, 66, "220 V")
    + '<circle cx="60" cy="30" r="10" fill="#FFF4C2" stroke="#1b1f24" stroke-width="2"/><circle cx="105" cy="30" r="10" fill="#FFF4C2" stroke="#1b1f24" stroke-width="2"/>'
    + f'<path d="M190 30 H310 V100 H190 Z M250 30 V100 M310 30 V100" {W}/>' '<rect x="182" y="52" width="16" height="28" fill="#fff"/>' + battery(186, 66, "220 V")
    + '<circle cx="250" cy="65" r="10" fill="#FFF4C2" stroke="#1b1f24" stroke-width="2"/><circle cx="310" cy="65" r="10" fill="#FFF4C2" stroke="#1b1f24" stroke-width="2"/>', 300)

def bogi(rows): return '<div class=bogi><div class=bt>보기</div>' + "<br>".join(f"{k}. {v}" for k, v in rows) + "</div>"
def item(q, ch, ans, sol, trap="", lv=2, tags=None, ty=None, gap=10):
    d = dict(q=q, ch=ch, ans=ans, sol=sol, trap=trap, lv=lv, gap=gap)
    if tags: d["tags"] = tags
    if ty: d["ty"] = ty
    return d
def ops(c, cls="op"): return f'<div class="{cls}">' + "".join(f"<i>{n} {x}</i>" for n, x in zip(NUM, c)) + "</div>"

TY = [
 ("type", dict(no="01", name="정전기 · 대전열 · 정전기 유도",
  idea="두 물체를 문지르면 <b>전자</b>가 한 물체에서 다른 물체로 옮겨 가요. 전자를 <b>잃은 쪽은 (+)</b>, <b>얻은 쪽은 (−)</b>. <span class=mk>대전열</span>에서 왼쪽(+쪽)에 있을수록 전자를 잃기 쉬워요. 대전체를 금속에 <b>가까이만</b> 가져가도 전자가 끌려오거나 밀려나요 = <span class=mk>정전기 유도</span>.",
  ex=dict(q="물체 A~E의 대전열이 (+) A – B – C – D – E (−)일 때, B와 D를 서로 문질렀다. 이에 대한 설명으로 옳은 것은?" + ops(EX1, "op v2"),
   steps=[("STEP 1", "대전열에서 B가 D보다 <b>(+)쪽</b>에 있어요"), ("STEP 2", "(+)쪽 물체가 전자를 잃어요 → 전자는 <b>B → D</b>로 이동"),
          ("STEP 3", "B는 (+), D는 (−) → 다른 전하라 서로 <b>끌어당겨요</b>")], a=A_EX1))),
 ("q", item("(−)전하로 대전된 플라스틱 막대를 대전되지 않은 검전기의 금속판에 닿지 않게 가까이 가져갔다. 이때 일어나는 현상으로 옳은 것은?", Q1, A_Q1,
            "막대의 (−)전하가 금속판의 전자를 <b>밀어내요</b>. 전자는 먼 곳인 금속박 쪽으로 이동 → 금속판은 (+), 금속박은 (−)가 되고, 두 금속박은 같은 전하라 <b>벌어져요</b>.",
            "막대가 닿지 않았으니 검전기 전체의 전하량은 그대로예요. 전자가 <b>안에서 자리만 옮긴 것</b>!", lv=1)),
 ("type", dict(no="02", name="전류 · 전압 · 저항 · 옴의 법칙",
  idea="<span class=mk>전류</span>(A)는 전하의 흐름, <span class=mk>전압</span>(V)은 전류를 흐르게 하는 능력, <span class=mk>저항</span>(Ω)은 전류의 흐름을 방해하는 정도. <b>옴의 법칙</b> V = I × R. 직렬 연결은 저항을 <b>더하고</b>, 각 저항에 같은 전류가 흘러요.",
  ex=dict(q="어떤 니크롬선의 양 끝에 6 V의 전압을 걸었더니 0.3 A의 전류가 흘렀다. 이 니크롬선의 저항은?" + ops(EX2),
   steps=[("STEP 1", "구하는 것 = 저항 R → R = V ÷ I"), ("STEP 2", "6 ÷ 0.3 = 60 ÷ 3"), ("STEP 3", "R = <b>20 Ω</b>")], a=A_EX2))),
 ("q", item("4 Ω과 8 Ω인 저항을 직렬로 연결하고 6 V 전원 장치에 연결하였다. 회로에 흐르는 전류의 세기는?", Q2, A_Q2,
            "직렬 연결 전체 저항 = 4 + 8 = <b>12 Ω</b>. I = V ÷ R = 6 ÷ 12 = <b>0.5 A</b>. 두 저항에 같은 세기의 전류가 흘러요.",
            "6 ÷ 4 = 1.5나 6 ÷ 8로 계산하면 안 돼요. 직렬이면 저항을 <b>먼저 더한 뒤</b> 나누기!", lv=1)),
 ("type", dict(no="03", name="전류의 자기 작용 · 자기장 속 도선이 받는 힘",
  idea="전류가 흐르는 도선 주위에는 <span class=mk>자기장</span>이 생겨요. <b>오른손 엄지</b>를 전류 방향으로 하면 나머지 네 손가락이 감아쥐는 방향이 자기장 방향. 자기장 속 도선은 <b>힘</b>을 받아요: 네 손가락 = 자기장(N→S), 엄지 = 전류, 손바닥이 미는 쪽 = 힘. 이 힘으로 <b>전동기</b>가 돌아가요.",
  ex=dict(q="그림과 같이 남북 방향으로 놓인 도선에 남쪽에서 북쪽으로 센 전류가 흐른다. 도선 바로 아래에 놓인 나침반 자침의 N극이 돌아가는 쪽은? (단, 지구 자기장의 영향은 무시한다.)"
          + '<div class=fig>' + COMPASS + "</div>" + ops(EX3),
   steps=[("STEP 1", "오른손 엄지를 전류 방향(<b>북쪽</b>)으로"), ("STEP 2", "네 손가락이 도선을 감아쥐면 도선 <b>아래</b>에서는 손가락이 <b>서쪽</b>을 향해요"),
          ("STEP 3", "자침의 N극은 자기장 방향을 가리켜요 → <b>서쪽</b>")], a=A_EX3))),
 ("q", item("말굽자석의 N극을 위, S극을 아래에 두고 그 사이에 도선을 놓았다. 도선에 왼쪽에서 오른쪽으로 전류가 흐를 때, 자석 앞에서 바라본 도선이 받는 힘의 방향은?", Q3, A_Q3,
            "자기장은 N극 → S극이니 <b>아래쪽</b>. 오른손 네 손가락을 아래로, 엄지를 오른쪽(전류)으로 펴면 손바닥이 <b>뒤쪽</b>(보는 사람에서 멀어지는 쪽)을 밀어요.",
            "자기장 방향을 S → N으로 거꾸로 잡으면 답이 정반대(앞쪽)가 돼요. 자석 밖 자기장은 항상 <b>N극에서 나와 S극으로</b>!", lv=1)),
]

L2 = [
 item("(+)전하로 대전된 유리 막대를 대전되지 않은 검전기의 금속판에 닿지 않게 가까이 가져갔다. 이에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?"
      + bogi([("ㄱ", "금속판은 (−)전하를 띤다."), ("ㄴ", "금속박의 전자 일부가 유리 막대로 옮겨 간다."), ("ㄷ", "금속박은 (+)전하를 띠어 벌어진다.")]),
      L2_1, A_L2_1,
      "(+)막대가 검전기 속 전자를 <b>끌어당겨</b> 전자가 금속판 쪽으로 모여요 → 금속판 (−), 금속박은 전자가 빠져 (+) → 같은 전하끼리 밀어 벌어져요. 막대와 닿지 않았으니 전자가 막대로 옮겨 가지는 않아요(ㄴ 틀림).",
      "‘(+)가 움직인다’고 생각하면 헷갈려요. 금속 안에서 움직이는 것은 언제나 <b>전자</b>예요.", ty="01", tags=["빈출"]),
 item("그림은 니크롬선 A, B에 걸리는 전압과 흐르는 전류의 관계를 나타낸 것이다. A와 B의 저항의 비(A : B)는?" + '<div class=fig>' + GRAPH + "</div>", L2_2, A_L2_2,
      "같은 2 V에서 A는 0.4 A, B는 0.2 A → R<sub>A</sub> = 2 ÷ 0.4 = <b>5 Ω</b>, R<sub>B</sub> = 2 ÷ 0.2 = <b>10 Ω</b>. 저항의 비 = 5 : 10 = <b>1 : 2</b>.",
      "그래프가 가파른 A가 저항이 크다고 착각하기 쉬워요. 전압-전류 그래프의 기울기는 <b>1 ÷ 저항</b> → 가파를수록 저항이 <b>작아요</b>.", ty="02", tags=["빈출"]),
 item("6 Ω과 3 Ω인 저항을 병렬로 연결하고 6 V 전원 장치에 연결하였다. 전원 장치에서 흘러나오는 전체 전류의 세기는?", L2_3, A_L2_3,
      "병렬이면 두 저항에 모두 <b>6 V</b>가 걸려요. 6 Ω → 6 ÷ 6 = 1 A, 3 Ω → 6 ÷ 3 = 2 A. 전체 전류 = 1 + 2 = <b>3 A</b>.",
      "6 + 3 = 9 Ω으로 더하는 것은 직렬일 때예요. 병렬은 각 갈래 전류를 따로 구해 <b>더하기</b>!", ty="02"),
 item("3 Ω과 6 Ω인 저항을 직렬로 연결하고 9 V 전원 장치에 연결하였다. 6 Ω 저항의 양 끝에 걸리는 전압은?", L2_4, A_L2_4,
      "전체 저항 9 Ω → 전류 9 ÷ 9 = <b>1 A</b>. 6 Ω에 걸리는 전압 = 1 × 6 = <b>6 V</b> (3 Ω에는 3 V, 합 9 V).",
      "직렬에서는 전압이 저항 크기에 <b>비례해서</b> 나뉘어요. 반반(4.5 V)으로 나누지 마세요.", ty="02"),
 item("코일 속에 철심을 넣어 만든 전자석의 세기를 더 세게 하는 방법으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?"
      + bogi([("ㄱ", "코일에 흐르는 전류의 세기를 크게 한다."), ("ㄴ", "같은 길이 안에서 코일을 감은 수를 줄인다."), ("ㄷ", "철심을 빼지 않고 그대로 넣어 둔다.")]),
      L2_5, A_L2_5,
      "전자석은 <b>전류가 셀수록</b>, 코일을 <b>많이 감을수록</b> 세져요. 철심은 자기장을 모아 더 세게 해 줘요 → ㄱ, ㄷ.",
      "감은 수를 ‘줄이면’ 오히려 약해져요. 보기의 <b>늘린다/줄인다</b>를 끝까지 읽기!", ty="03"),
 item("그림과 같이 2 Ω, 6 Ω, 3 Ω인 저항을 12 V 전원에 연결하였다. 3 Ω인 저항에 흐르는 전류의 세기는?" + '<div class=fig>' + BOSS_FIG + "</div>", BOSS, A_BOSS,
      "① 병렬 부분(6 Ω, 3 Ω): 6 Ω에는 3 Ω의 절반만큼 흐르므로 둘을 합쳐 <b>2 Ω</b>짜리 하나처럼 생각해요(6 V를 걸면 1 A + 2 A = 3 A → 6 ÷ 3 = 2 Ω). "
      "② 전체 저항 2 + 2 = 4 Ω → 전체 전류 12 ÷ 4 = <b>3 A</b>. ③ 병렬 부분 전압 3 × 2 = 6 V → 3 Ω에 흐르는 전류 6 ÷ 3 = <b>2 A</b> (6 Ω에는 1 A, 합 3 A).",
      "전체 전류 3 A를 답으로 고르면 함정! 묻는 것은 <b>3 Ω 갈래</b> 하나의 전류예요. 갈래 전류의 합이 전체 전류와 같은지로 검산.", lv=3, tags=["BOSS"], ty="02", gap=24),
]

ESSAY = dict(ty="02", h=30,
  q="그림 (가)와 (나)는 똑같은 전구 2개를 220 V 전원에 연결하는 두 가지 방법이다. 우리 집 전기 기구들은 어느 방법으로 연결되어 있는지 고르고, 그렇게 연결하는 까닭을 <b>전압</b>과 <b>스위치를 하나 껐을 때</b>를 넣어 서술하시오."
    + '<div class=fig>' + HOUSE + "</div>",
  ans="(나) 병렬연결이다. 병렬로 연결하면 모든 전기 기구에 똑같이 220 V의 전압이 걸려 제 성능을 내고, 기구 하나를 끄거나 고장 나도 다른 기구에는 계속 전류가 흐르기 때문이다.",
  rb=[("(나) 병렬연결을 고름", "30 %"), ("각 기구에 220 V가 똑같이 걸린다", "35 %"), ("하나를 꺼도 나머지는 계속 작동한다", "35 %")],
  sol="(가) 직렬이면 전구 하나에 110 V씩만 걸려 어둡고, 하나가 꺼지면 회로가 끊겨 모두 꺼져요. 병렬로 기구를 많이 켜면 전체 전류가 커지므로 <b>멀티탭에 너무 많이 꽂으면 위험</b>해요.")

spec = dict(
    brand=dict(academy="새봄과학학원", mark="봄", slogan="장유 · 보이는 과학, 풀리는 원리", teacher="원장 선생님"),
    meta=dict(theme="sci", subject="sci", grade="중학교 2학년", unit="전기와 자기", font="'Noto Serif CJK KR',serif", fs="10.2pt",
              title="중2 과학<br>전기는 어떻게 흐르고, 자석이 될까", sub="정전기 · 옴의 법칙 · 전류의 자기 작용", curri="2022 개정 교육과정 · 중학교 과학 / 내신 대비",
              art=('<svg viewBox="0 0 360 300" width="100%" font-family="Noto Sans CJK KR">'
                   '<path d="M60 150 H130 M230 150 H300" stroke="#1b1f24" stroke-width="5"/>'
                   '<path d="M140 120 h80 v60 h-80 z" fill="#FFE680" stroke="#1b1f24" stroke-width="4"/>'
                   '<text x="180" y="162" text-anchor="middle" font-size="30" font-weight="900">Ω</text>'
                   '<path d="M190 40 L160 100 H190 L170 150" fill="none" stroke="#E0A800" stroke-width="7" stroke-linejoin="round" transform="translate(-10 -30)"/>'
                   '<g transform="translate(180 235)"><path d="M-70 0 a70 70 0 0 1 140 0" fill="none" stroke="#0E7C86" stroke-width="4" stroke-dasharray="8 6"/>'
                   '<rect x="-90" y="0" width="60" height="34" fill="#DC2626" stroke="#1b1f24" stroke-width="3"/><text x="-60" y="25" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">N</text>'
                   '<rect x="30" y="0" width="60" height="34" fill="#2563EB" stroke="#1b1f24" stroke-width="3"/><text x="60" y="25" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">S</text></g></svg>'),
              inside=[("개념 4", "한 쪽 정리"), ("유형 3", "정전기·회로·자기"), ("문항 13", "모두 새로 쓴 문제"), ("해설", "오답 함정까지")]),
    plan=dict(goals=["마찰 전기와 <span class=mk>정전기 유도</span>를 전자의 이동으로 설명할 수 있다.",
                     "옴의 법칙(V = IR)으로 직렬·병렬 회로의 전류·전압·저항을 구할 수 있다.",
                     "오른손으로 전류 주위 자기장과 자기장 속 도선이 받는 힘의 방향을 찾을 수 있다."],
              link=("이어지는 공부", "중2 물질의 구성(전자·이온) → <b>중2 전기와 자기</b> → 고등 과학 · 발전기와 전기 에너지"),
              map=[[("정전기", "마찰 전기 · 대전열", 0), ("유도", "검전기 · 정전기 유도", 0)], [("전기 회로", "전류 · 전압 · 저항", 1)],
                   [("옴의 법칙", "V = I × R", 0), ("직렬", "저항 더하기 · 전류 같음", 0), ("병렬", "전압 같음 · 전류 더하기", 0)], [("자기", "전류의 자기장 · 전동기", 1)]],
              rows=[("개념 정리 + 개념 확인", "개념"), ("Level 1 대표 유형 01~03", "대표 유형"), ("Level 2 내신 실전 · Level 3 서술형", "실전"), ("스스로 점검 · 오답 노트", "자기 평가"), ("정답과 해설로 채점하기", "정답과 해설")],
              msg="계산 문제는 <b>V = I × R</b> 하나로 끝나요! 직렬은 저항을 더하고, 병렬은 전압이 같아요. 방향 문제는 <b>오른손</b>을 꼭 펴 보기. 문제 옆 □□□에 회독 체크!"),
    next=[("Level 1 틀림", "개념 1~4를 다시 읽고, 대전열·옴의 법칙 예제를 빈 종이에 다시 풀기"), ("Level 2 2개↓", "틀린 회로 문제마다 각 저항의 V·I·R 표를 만들어 채우기"),
          ("Level 3 감점", "‘병렬 → 전압 같음, 하나 꺼져도 작동’을 까닭까지 한 문장으로 3번 쓰기"), ("모두 맞힘", "전동기 만들기 활동 · 다음 단원으로 GO!")],
    teacher=dict(
        sessions=[("1회차", "훅 질문 → 개념 1(정전기) → 풍선·빨대 대전 시연 → 유형 01 대표 예제", "유형 01 따라 풀기 + 대전열 원리 설명하기"),
                  ("2회차", "개념 2·3(전류·전압·저항, 직렬·병렬) → 유형 02 대표 예제 → V·I·R 표 채우기 활동", "유형 02 따라 풀기"),
                  ("3회차", "개념 4(자기) · 오른손 법칙 손동작 → 유형 03 → Level 2 실전 · BOSS 함께 도전", "서술형 · 오답 노트 · 자기 평가")],
        levels=[("기초반", "V = I × R 세모 카드 먼저 · Level 1 중심 · 회로는 물 흐름 모형으로"), ("기본반", "Level 1 숙제 → Level 2 시간 재고 풀기 · 서술형"),
                ("심화반", "Level 2~3 + BOSS · 저항을 하나 더 병렬로 붙이면 전체 전류가 어떻게 바뀌는지 토론")],
        tips=["모든 문항·설명은 찰칵출판사가 직접 새로 쓴 것입니다(교과서·기출·EBS 문장 아님). 저작권 유사도 검사를 거쳤습니다.",
              "전류·전압·저항 계산과 자기장·힘의 방향(벡터 곱) 정답은 모두 계산 프로그램으로 다시 확인했습니다.",
              "대전열 순서는 교과서마다 조금씩 달라서, 문제에서는 가상의 물체 A~E로 출제했습니다. 쓰시는 교과서의 대전열로 바꿔 드릴 수 있어요.",
              "문제 번호 아래 □□□는 학생 3회독 체크, 쪽 아래 ‘확인’ 칸은 선생님 도장 자리입니다."]),
    pages=[
        dict(sec="개념", head=[("band", "CONCEPT", "전기와 자기 · 정전기 → 전기 회로 → 자기")], blocks=[
            ("hook", "겨울에 스웨터를 벗을 때 ‘타닥’ 소리가 나고, 문손잡이를 잡으면 따끔해요. 이 전기는 어디서 왔을까요?",
             "옷끼리 문질러질 때 <b>전자</b>가 옮겨 가서 몸이 전하를 띠었기 때문이에요. 이렇게 흐르지 않고 머물러 있는 전기가 <b>정전기</b>, 전자가 도선을 따라 계속 흐르면 <b>전류</b>랍니다."),
            ("grid", [("concept", dict(no="1", t="정전기와 정전기 유도", body="문지르면 <b>전자</b>가 이동<br>전자를 잃음 → (+) · 얻음 → (−)<br>같은 전하 <b>척력</b> · 다른 전하 <b>인력</b><br>대전체를 가까이 → 금속 속 전자 이동 = <b>정전기 유도</b>", eg="검전기: 금속박이 벌어지면 전하를 띤 것")),
                      ("concept", dict(no="2", t="전류 · 전압 · 저항", body="<b>전류</b> I (A) 전하의 흐름<br>전류의 방향 (+)극 → (−)극 · 전자는 반대<br><b>전압</b> V (V) · <b>저항</b> R (Ω)<br>옴의 법칙 <b>V = I × R</b>", eg="전압-전류 그래프 기울기 = 1 ÷ R")),
                      ("concept", dict(no="3", t="직렬연결과 병렬연결", body="<b>직렬</b> 전체 저항 = 저항의 합<br>　각 저항에 흐르는 전류가 같음<br><b>병렬</b> 각 저항에 걸리는 전압이 같음<br>　전체 전류 = 갈래 전류의 합", eg="집 안 전기 기구는 병렬연결")),
                      ("concept", dict(no="4", t="전류의 자기 작용", body="자석 밖 자기장: <b>N극 → S극</b><br>직선 도선: 엄지 = 전류, 감아쥔 손가락 = 자기장<br>코일: 감아쥔 손가락 = 전류, 엄지 = N극<br>자기장 속 도선은 <b>힘</b>을 받음 → 전동기", eg="전류·자기장이 셀수록 힘도 커져요"))]),
            ("voc", [("대전", "물체가 전하를 띠는 것"), ("대전열", "전자를 잃기 쉬운 순서"), ("검전기", "대전 여부를 알아보는 기구"), ("전류", "전하의 흐름 (A)"),
                     ("전압", "전류를 흐르게 하는 능력 (V)"), ("저항", "전류를 방해하는 정도 (Ω)"), ("자기장", "자기력이 작용하는 공간"), ("전동기", "전류로 회전하는 장치")]),
            ("check", [("두 물체를 문지를 때 이동하는 입자는 <span class=blank></span>이다.", "전자"),
                       ("저항이 일정할 때 전류의 세기는 전압에 <span class=blank></span>한다.", "비례"),
                       ("병렬로 연결된 저항에는 같은 크기의 <span class=blank></span>이 걸린다.", "전압"),
                       ("자석 밖에서 자기장의 방향은 <span class=blank></span>극에서 나와 S극으로 들어간다.", "N")])]),
        dict(sec="대표 유형", cols=True, one=True, head=[("lv", 1, "대표 유형 익히기 · STEP 보고 따라 풀기", "모두 맞히기")], blocks=TY),
        dict(sec="실전", head=[("lv", 2, "내신 실전 · 문항당 1분 30초", "6문제 중 4개 이상")], cols=True, one=True,
             blocks=[("endtype",)] + [("q", p) for p in L2] + [("group", [("lv", 3, "까닭을 쓰는 서술형", "채점 기준 80%↑"), ("essay", ESSAY)])]),
        dict(kind="selfcheck"), dict(kind="answers"), dict(kind="teacher"),
    ])

if __name__ == "__main__":
    import os
    os.makedirs("/home/claude/tbook/out", exist_ok=True)
    qa = pdf(build(spec), "/home/claude/tbook/out/중2과학_전기와자기.pdf", shots=50)
    for r in qa: print(r)
    print("넘침:", sum(r[1] for r in qa))
