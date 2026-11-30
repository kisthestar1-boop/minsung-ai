import sys, math; sys.path.insert(0, "/home/claude/tbook")
from fractions import Fraction as F
from engine import build, pdf, M

# ---- 정답 검산 (모든 문항을 계산으로 확인) ----
def near(a, b): return abs(a - b) < 1e-9
r3, r2, r5 = math.sqrt(3), math.sqrt(2), math.sqrt(5)
sin = lambda d: math.sin(math.radians(d)); cos = lambda d: math.cos(math.radians(d)); tan = lambda d: math.tan(math.radians(d))
def tri(a, b):  # 두 변 → 빗변
    return math.hypot(a, b)
# 유형 01
assert tri(6, 8) == 10 and F(6, 10) + F(8, 10) == F(7, 5)
assert tri(5, 12) == 13                                    # cosA = AB/AC = 5/13
assert math.sqrt(17**2 - 8**2) == 15 and F(15, 17) * F(8, 15) == F(8, 17)
# 유형 02
assert near(math.sqrt(1 - (2/3)**2), r5/3) and near((2/3)/(r5/3), 2*r5/5)
assert near((2/r5)*(1/r5), 2/5)                            # tanA=2
assert near(math.sqrt(1 - (2/3)**2)/(2/3), r5/2)           # cosA=2/3 → tanA
# 유형 03 (∠BAD＝∠C)
A = (3.6, 4.8); B = (0, 0); C = (10, 0); D = (3.6, 0)
assert near(math.dist(A, B), 6) and near(math.dist(A, C), 8)
ang = lambda P, Q, R: math.degrees(math.acos(((P[0]-Q[0])*(R[0]-Q[0]) + (P[1]-Q[1])*(R[1]-Q[1])) / (math.dist(P, Q)*math.dist(R, Q))))
x = ang(B, A, D); assert near(sin(x), 3/5) and near(cos(x), 4/5)
a = math.degrees(math.atan(3/4)); assert near(sin(a), 3/5)  # y=3/4x+3 의 기울기
# 유형 04
assert near(sin(30) + cos(60) - tan(45), 0)
assert near(sin(45)*cos(45) + tan(60)*tan(30), 3/2)
assert near(8*sin(60), 4*r3)
# 유형 05
assert near(6/tan(45), 6) and near(6/tan(30), 6*r3) and near(6/tan(30) - 6/tan(45), 6*r3 - 6)
assert near(sin(90) + cos(0) - tan(0), 2)
assert near(2*sin(60 - 15), r2)
# 유형 06
assert near(20*tan(60) + 1.5, 20*r3 + 1.5)
assert near(0.5*8*6*sin(60), 12*r3)
assert round(10*0.6428, 3) == 6.428
# Level 2
assert F(12, 13) + F(5, 12) == F(209, 156)
assert near(6*10*sin(60), 30*r3)
assert near(40*sin(30) + 1, 21)
assert near(4/tan(30), 4*r3) and near(0.5*(4*r3 - 4)*4, 8*r3 - 8)
assert near(sin(30)*cos(30)*tan(60), 3/4)                 # L2-5 대체: 계산 문항
EG, AG = 6*r2, 6*r3; assert near(EG/AG, math.sqrt(6)/3)    # BOSS (정육면체)
# 서술형
assert 12**2 + 16**2 == 20**2 and F(12, 16) == F(3, 4) and 12*16//2 == 96
h = 100/(r3 - 1); assert near(h/tan(30) - h/tan(45), 100) and near(h, 50*(r3 + 1))

S = 'font-family="Noto Sans CJK KR" font-size="12"'
def svg(w, h, body, width=None): return f'<svg viewBox="0 0 {w} {h}" width="{width or w}" {S}>{body}</svg>'
def lab(x, y, t, a="middle", c="#1b1f24", fw="700"): return f'<text x="{x}" y="{y}" text-anchor="{a}" fill="{c}" font-weight="{fw}">{t}</text>'
def arc(cx, cy, r, a1, a2, col="#E5475F"):
    p = lambda a: (cx + r*math.cos(math.radians(a)), cy - r*math.sin(math.radians(a)))
    (x1, y1), (x2, y2) = p(a1), p(a2); large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{x1:.1f} {y1:.1f} A{r} {r} 0 {large} 0 {x2:.1f} {y2:.1f}" fill="none" stroke="{col}" stroke-width="1.6"/>'
def sq(x, y, dx, dy): return f'<path d="M{x+dx} {y} v{dy} h{-dx}" fill="none" stroke="#1E5BA8" stroke-width="1.3"/>'
LN = '<g fill="none" stroke="#1b1f24" stroke-width="1.6">'

# 직각삼각형 (∠C=90°, C 오른쪽 아래)
RT = lambda la="", lb="", lc="": svg(190, 125, LN + '<path d="M15 110 H165 V20 Z"/></g>' + '<path d="M155 110 v-10 h10" fill="none" stroke="#1E5BA8" stroke-width="1.3"/>' +
     arc(15, 110, 22, 0, 31) + lab(8, 122, "A") + lab(173, 122, "C") + lab(173, 18, "B") + lab(90, 124, la, c="#1E5BA8") + lab(180, 70, lb, "start", c="#1E5BA8") + lab(80, 55, lc, c="#1E5BA8"), 170)
RTB = svg(190, 125, LN + '<path d="M15 110 H165 L15 20 Z"/></g>' + '<path d="M15 100 h10 v10" fill="none" stroke="#1E5BA8" stroke-width="1.3"/>' +
      lab(8, 18, "A") + lab(8, 122, "B") + lab(173, 122, "C") + lab(4, 68, "5", c="#1E5BA8") + lab(90, 124, "12", c="#1E5BA8"), 160)
ALT = svg(210, 125, LN + '<path d="M10 110 H200 L78 20 Z"/><path d="M78 20 V110" stroke="#1E5BA8" stroke-dasharray="4 3"/></g>' + sq(78, 100, 10, 10) +
      '<path d="M70 28 l8 -8 l8 6" fill="none" stroke="#1E5BA8" stroke-width="1.2"/>' + arc(78, 20, 16, 270, 323) +
      lab(78, 14, "A") + lab(5, 122, "B") + lab(205, 122, "C") + lab(78, 123, "D") + lab(95, 50, "x", c="#E5475F") + lab(36, 60, "6", c="#1E5BA8") + lab(148, 60, "8", c="#1E5BA8"), 190)
TWO = svg(230, 125, LN + '<path d="M15 110 H215 M15 110 V20 L115 110 M15 20 L215 110"/></g>' +
      '<path d="M15 100 h10 v10" fill="none" stroke="#1E5BA8" stroke-width="1.3"/>' + arc(115, 110, 16, 138, 180) + arc(215, 110, 22, 155, 180) +
      lab(8, 18, "A") + lab(8, 122, "B") + lab(115, 123, "D") + lab(222, 122, "C") + lab(90, 100, "45°", c="#E5475F") + lab(178, 104, "30°", c="#E5475F") + lab(4, 68, "6", c="#1E5BA8"), 210)
BLD = svg(220, 135, LN + '<path d="M5 120 H215"/><rect x="160" y="15" width="40" height="105"/><path d="M30 120 V92"/><circle cx="30" cy="86" r="6"/><path d="M36 92 L160 15" stroke="#E5475F" stroke-dasharray="4 3"/><path d="M36 92 H160" stroke-dasharray="2 3"/></g>' +
      arc(36, 92, 22, 0, 32) + lab(70, 87, "60°", c="#E5475F") + lab(100, 133, "20 m", c="#1E5BA8") + lab(42, 112, "1.5 m", "start", c="#1E5BA8"), 200)
MTN = svg(230, 125, LN + '<path d="M5 110 H225"/><path d="M190 110 V20" stroke="#1E5BA8"/><path d="M20 110 L190 20 M110 110 L190 20"/></g>' + sq(190, 100, -10, 10) +
      arc(20, 110, 24, 0, 28) + arc(110, 110, 18, 0, 48) + lab(20, 123, "A") + lab(110, 123, "B") + lab(190, 123, "H") + lab(196, 18, "P", "start") +
      lab(52, 104, "30°", c="#E5475F") + lab(138, 100, "45°", c="#E5475F") + lab(65, 123, "100 m", c="#1E5BA8") + lab(200, 70, "h", "start", c="#1E5BA8"), 210)
ART = ('<svg viewBox="0 0 360 300" width="100%" font-family="Noto Sans CJK KR" font-weight="900">'
       '<path d="M50 250 H300 V60 Z" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="4"/>'
       '<path d="M278 250 v-22 h22" fill="none" stroke="#FFE680" stroke-width="4"/>'
       '<path d="M100 250 A50 50 0 0 0 90 220" fill="none" stroke="#F2683A" stroke-width="5"/>'
       '<text x="175" y="140" fill="#FFE680" font-size="26" text-anchor="middle" transform="rotate(-37 175 140)">빗변</text>'
       '<text x="175" y="285" fill="#fff" font-size="22" text-anchor="middle">sin · cos · tan</text></svg>')

def ty(no, name, idea, q, steps, a, us):
    return [("type", dict(no=no, name=name, idea=M(idea), ex=dict(q=M(q), steps=[(f"STEP {i+1}", M(x)) for i, x in enumerate(steps)], a=a)))] + \
           [("q", dict(q=M(qq), ch=[M(c) for c in ch] if ch else None, ans=an, sol=M(so), lv=lv)) for qq, ch, an, so, lv in us]

TY = (
 ty("01", "삼각비의 값 구하기", "∠C＝90°일 때 <b>$\\sin A$＝높이/빗변, $\\cos A$＝밑변/빗변, $\\tan A$＝높이/밑변</b>. 각 A를 기준으로 ‘마주 보는 변’이 높이!",
    "∠C＝90°인 직각삼각형 ABC에서 AC＝8, BC＝6일 때, $\\sin A+\\cos A$의 값을 구하시오.<div class=fig>" + RT("8", "6") + "</div>",
    ["피타고라스 정리로 AB＝√(8²＋6²)＝10", "$\\sin A=\\frac{6}{10}=\\frac{3}{5}$, $\\cos A=\\frac{8}{10}=\\frac{4}{5}$", "$\\sin A+\\cos A=\\frac{7}{5}$"], "$\\frac{7}{5}$",
    [("∠B＝90°인 직각삼각형 ABC에서 AB＝5, BC＝12일 때, $\\cos A$의 값을 구하시오.<div class=fig>" + RTB + "</div>", None, "$\\frac{5}{13}$",
      "AC＝√(5²＋12²)＝13 → $\\cos A$＝AB/AC＝$\\frac{5}{13}$", 1),
     ("∠C＝90°인 직각삼각형 ABC에서 AB＝17, BC＝8일 때, $\\sin B\\times\\tan A$의 값을 구하시오.", None, "$\\frac{8}{17}$",
      "AC＝√(17²－8²)＝15 → $\\sin B=\\frac{15}{17}$, $\\tan A=\\frac{8}{15}$ → 곱은 $\\frac{8}{17}$", 2)]) +
 ty("02", "삼각비 하나로 나머지 구하기", "삼각비 하나가 주어지면 <b>직각삼각형을 직접 그려</b> 두 변을 정하고, 피타고라스 정리로 나머지 한 변을 구해요.",
    "$0°<A<90°$이고 $\\sin A=\\frac{2}{3}$일 때, $\\cos A$와 $\\tan A$의 값을 각각 구하시오.",
    ["빗변 3, 높이 2인 직각삼각형을 그린다", "밑변＝√(3²－2²)＝√5", "$\\cos A=\\frac{\\sqrt5}{3}$, $\\tan A=\\frac{2}{\\sqrt5}=\\frac{2\\sqrt5}{5}$"], "$\\frac{\\sqrt5}{3}$, $\\frac{2\\sqrt5}{5}$",
    [("$0°<A<90°$이고 $\\tan A=2$일 때, $\\sin A\\times\\cos A$의 값을 구하시오.", None, "$\\frac{2}{5}$",
      "밑변 1, 높이 2 → 빗변 √5 → $\\frac{2}{\\sqrt5}\\times\\frac{1}{\\sqrt5}=\\frac{2}{5}$", 2),
     ("$0°<A<90°$이고 $3\\cos A-2=0$일 때, $\\tan A$의 값을 구하시오.", None, "$\\frac{\\sqrt5}{2}$",
      "$\\cos A=\\frac{2}{3}$ → 빗변 3, 밑변 2, 높이 √5 → $\\tan A=\\frac{\\sqrt5}{2}$", 2)]) +
 ty("03", "닮은 직각삼각형과 삼각비", "직각에서 빗변에 수선을 내리면 <b>크기가 같은 각</b>이 생겨요. 구하는 각과 같은 각을 찾아 <b>큰 삼각형</b>에서 계산!",
    "∠BAC＝90°인 △ABC에서 AB＝6, AC＝8이고 AD⊥BC이다. ∠BAD＝x일 때, $\\sin x$의 값을 구하시오.<div class=fig>" + ALT + "</div>",
    ["△ABD에서 x＝90°－∠B, △ABC에서 ∠C＝90°－∠B → x＝∠C", "BC＝√(6²＋8²)＝10", "$\\sin x=\\sin C=\\frac{AB}{BC}=\\frac{3}{5}$"], "$\\frac{3}{5}$",
    [("위 그림에서 $\\cos x$의 값을 구하시오.", None, "$\\frac{4}{5}$", "$\\cos x=\\cos C=\\frac{AC}{BC}=\\frac{8}{10}=\\frac{4}{5}$", 1),
     ("직선 $y=\\frac{3}{4}x+3$이 x축의 양의 방향과 이루는 예각의 크기를 a라 할 때, $\\sin a$의 값을 구하시오.", None, "$\\frac{3}{5}$",
      "x절편 －4, y절편 3 → 밑변 4, 높이 3, 빗변 5 → $\\tan a=\\frac{3}{4}$, $\\sin a=\\frac{3}{5}$", 2)]) +
 ty("04", "30°, 45°, 60°의 삼각비", "자 두 개(직각이등변삼각형, 30°·60° 삼각형)를 떠올리면 표가 저절로! <b>sin은 커지고, cos는 작아져요.</b>",
    "$\\sin 30°+\\cos 60°-\\tan 45°$의 값을 구하시오.",
    ["$\\sin 30°=\\frac{1}{2}$, $\\cos 60°=\\frac{1}{2}$", "$\\tan 45°=1$", "$\\frac{1}{2}+\\frac{1}{2}-1=0$"], "0",
    [("$\\sin 45°\\times\\cos 45°+\\tan 60°\\times\\tan 30°$의 값을 구하시오.", None, "$\\frac{3}{2}$",
      "$\\frac{\\sqrt2}{2}\\times\\frac{\\sqrt2}{2}=\\frac{1}{2}$, $\\sqrt3\\times\\frac{\\sqrt3}{3}=1$ → $\\frac{3}{2}$", 1),
     ("∠B＝90°, ∠A＝60°인 직각삼각형 ABC에서 AC＝8일 때, BC의 길이를 구하시오.", None, "$4\\sqrt3$",
      "BC＝AC×$\\sin 60°$＝8×$\\frac{\\sqrt3}{2}$＝$4\\sqrt3$", 2)]) +
 ty("05", "특수각 응용 · 0°와 90°", "두 직각삼각형이 붙어 있으면 <b>공통인 변</b>부터! 0°·90°는 사분원에서 $\\sin 0°=0$, $\\cos 0°=1$, $\\sin 90°=1$, $\\cos 90°=0$.",
    "오른쪽 그림에서 ∠B＝90°, AB＝6, ∠ADB＝45°, ∠ACB＝30°일 때, CD의 길이를 구하시오.<div class=fig>" + TWO + "</div>",
    ["△ABD에서 BD＝AB÷$\\tan 45°$＝6", "△ABC에서 BC＝AB÷$\\tan 30°$＝$6\\sqrt3$", "CD＝BC－BD＝$6\\sqrt3-6$"], "$6\\sqrt3-6$",
    [("$\\sin 90°+\\cos 0°-\\tan 0°$의 값을 구하시오.", None, "2", "1＋1－0＝2", 1),
     ("$15°<x<105°$이고 $2\\sin(x-15°)=\\sqrt2$일 때, x의 크기를 구하시오.", None, "60°",
      "$\\sin(x-15°)=\\frac{\\sqrt2}{2}$ → x－15°＝45° → x＝60°", 2)]) +
 ty("06", "삼각비의 활용 · 높이와 넓이", "높이＝거리×$\\tan$(올려본각). 두 변 a, b와 끼인각 C(예각)를 알면 <b>넓이＝$\\frac{1}{2}ab\\sin C$</b>.",
    "건물에서 20 m 떨어진 곳에서 건물 꼭대기를 올려본각이 60°였다. 눈높이가 1.5 m일 때, 건물의 높이를 구하시오.<div class=fig>" + BLD + "</div>",
    ["눈높이 위 부분＝20×$\\tan 60°$＝$20\\sqrt3$ m", "눈높이 1.5 m를 더한다", "높이＝$(20\\sqrt3+1.5)$ m"], "$(20\\sqrt3+1.5)$ m",
    [("△ABC에서 AB＝8, AC＝6, ∠A＝60°일 때, △ABC의 넓이를 구하시오.", None, "$12\\sqrt3$",
      "$\\frac{1}{2}\\times8\\times6\\times\\sin 60°=24\\times\\frac{\\sqrt3}{2}=12\\sqrt3$", 1),
     ("∠C＝90°, ∠A＝40°, AB＝10인 직각삼각형 ABC에서 BC의 길이를 구하시오. (단, $\\sin 40°=0.6428$, $\\cos 40°=0.7660$으로 계산)", None, "6.428",
      "BC＝AB×$\\sin 40°$＝10×0.6428＝6.428", 2)])
)

L2 = [
 dict(q="∠C＝90°인 직각삼각형 ABC에서 $\\sin A=\\frac{5}{13}$일 때, $\\cos A+\\tan A$의 값은?",
      ch=["$\\frac{17}{13}$", "$\\frac{209}{156}$", "$\\frac{17}{12}$", "$\\frac{197}{156}$", "$\\frac{3}{2}$"], ans="②",
      sol="빗변 13, 높이 5 → 밑변 12 → $\\frac{12}{13}+\\frac{5}{12}=\\frac{144+65}{156}=\\frac{209}{156}$", trap="tan은 높이/밑변! 빗변을 쓰지 않아요.", ty="02", tags=["빈출"]),
 dict(q="평행사변형 ABCD에서 AB＝6, BC＝10, ∠B＝60°일 때, 평행사변형의 넓이는?",
      ch=["$15\\sqrt3$", "$20\\sqrt3$", "$24\\sqrt3$", "$30\\sqrt3$", "$60$"], ans="④",
      sol="대각선으로 나눈 삼각형 2개 → $2\\times\\frac{1}{2}\\times6\\times10\\times\\sin 60°=30\\sqrt3$", trap="삼각형 넓이의 2배예요.", ty="06"),
 dict(q="다음 중 옳지 <b>않은</b> 것은?", ch=["$\\sin 30°=\\cos 60°$", "$\\tan 45°=1$", "$\\sin 0°=\\cos 90°$",
      "$0°\\le x\\le 90°$에서 x가 커지면 $\\cos x$도 커진다.", "$\\tan 60°=\\sqrt3$"], ans="④", opcls="v",
      sol="x가 커지면 $\\cos x$는 1에서 0으로 작아진다.", ty="05"),
 dict(q="길이 40 m인 연줄이 지면과 30°를 이루며 팽팽하게 당겨져 있다. 연줄을 잡은 손의 높이가 1 m일 때, 지면에서 연까지의 높이는? (단위: m)",
      ch=["19", "20", "21", "$20\\sqrt3$", "$20\\sqrt3+1$"], ans="③", sol="40×$\\sin 30°$＝20 → 20＋1＝21 m", trap="손 높이 1 m를 꼭 더해요.", ty="06", tags=["빈출"]),
 dict(q="$\\sin 30°\\times\\cos 30°\\times\\tan 60°$의 값은?", ch=["$\\frac{1}{2}$", "$\\frac{\\sqrt3}{4}$", "$\\frac{3}{4}$", "$\\frac{\\sqrt3}{2}$", "$1$"], ans="③",
      sol="$\\frac{1}{2}\\times\\frac{\\sqrt3}{2}\\times\\sqrt3=\\frac{3}{4}$", ty="04"),
 dict(q="한 모서리의 길이가 6인 정육면체 ABCD－EFGH에서 대각선 AG와 밑면의 대각선 EG가 이루는 각의 크기를 x라 할 때, $\\cos x$의 값은?",
      ch=["$\\frac{\\sqrt2}{2}$", "$\\frac{\\sqrt3}{3}$", "$\\frac{\\sqrt6}{3}$", "$\\frac{\\sqrt3}{2}$", "$\\frac{2}{3}$"], ans="③",
      sol="EG＝$6\\sqrt2$, AG＝$6\\sqrt3$, ∠AEG＝90° → $\\cos x=\\frac{6\\sqrt2}{6\\sqrt3}=\\frac{\\sqrt6}{3}$",
      trap="입체 속에서 직각삼각형 AEG를 꺼내 그려 보세요.", ty="03", tags=["BOSS"]),
]
for p in L2:
    p["q"] = M(p["q"]); p["sol"] = M(p["sol"])

SVQ = [dict(ty="02", q=M("∠C＝90°인 직각삼각형 ABC에서 $\\tan A=\\frac{3}{4}$이고 AB＝20일 때, BC, AC의 길이와 △ABC의 넓이를 구하는 과정을 서술하시오."),
            ans="BC＝12, AC＝16, 넓이 96", rb=[(M("BC＝3k, AC＝4k로 놓고 AB＝5k 쓰기"), "40 %"), (M("5k＝20 → k＝4, BC＝12, AC＝16"), "40 %"), (M("넓이＝12×16÷2＝96"), "20 %")],
            sol=M("$\\tan A=\\frac{BC}{AC}=\\frac{3}{4}$ → 3k, 4k, 5k → k＝4 → 넓이 96"), h=50),
       dict(ty="05", q=M("산 아래 평지의 두 지점 A, B에서 산꼭대기 P를 올려본각이 각각 30°, 45°이고 AB＝100 m이다. 산의 높이 h를 구하는 과정을 서술하시오. (단, A, B, H는 한 직선 위)<div class=fig>" + MTN + "</div>"),
            ans="$50(\\sqrt3+1)$ m", rb=[(M("BH＝h, AH＝$\\sqrt3h$ 쓰기"), "40 %"), (M("$\\sqrt3h-h=100$ 식 세우기"), "30 %"), (M("h＝$\\frac{100}{\\sqrt3-1}$＝$50(\\sqrt3+1)$ m"), "30 %")],
            sol=M("$\\tan 45°=1$ → BH＝h, $\\tan 30°=\\frac{1}{\\sqrt3}$ → AH＝$\\sqrt3h$ → $(\\sqrt3-1)h=100$ → h＝$50(\\sqrt3+1)$ m (약 136.6 m)"), h=55)]

CC = [("삼각비의 뜻", "∠C＝90°인 직각삼각형 ABC에서 각 A에 대하여 <span class=mk>$\\sin A=\\frac{a}{c}$, $\\cos A=\\frac{b}{c}$, $\\tan A=\\frac{a}{b}$</span> (a: 각 A의 대변, b: 밑변, c: 빗변)", "sin·cos·tan을 통틀어 삼각비"),
      ("삼각비는 크기와 무관", "각의 크기가 같으면 삼각형의 크기가 달라도 <b>삼각비는 같다</b> (닮음). 그래서 각 하나만 정하면 값이 정해져요.", "닮은 직각삼각형 → 같은 삼각비"),
      ("삼각비 하나로 나머지", "주어진 삼각비대로 직각삼각형을 그리고 <span class=mk>피타고라스 정리</span>로 나머지 변을 구한다.", "$\\sin A=\\frac{2}{3}$ → 2, 3, √5"),
      ("30°, 45°, 60°의 삼각비", "$\\sin$: $\\frac{1}{2}$, $\\frac{\\sqrt2}{2}$, $\\frac{\\sqrt3}{2}$ / $\\cos$: $\\frac{\\sqrt3}{2}$, $\\frac{\\sqrt2}{2}$, $\\frac{1}{2}$ / $\\tan$: $\\frac{\\sqrt3}{3}$, 1, $\\sqrt3$", "자 두 개로 기억!"),
      ("0°와 90°의 삼각비", "반지름 1인 사분원에서 $\\sin x$＝높이, $\\cos x$＝밑변. <span class=mk>$\\sin 0°=0$, $\\cos 0°=1$, $\\tan 0°=0$, $\\sin 90°=1$, $\\cos 90°=0$</span> ($\\tan 90°$는 정할 수 없음)", "x↑ → sin↑, cos↓, tan↑"),
      ("삼각비의 활용", "높이＝거리×$\\tan$(올려본각), 변＝빗변×$\\sin$·$\\cos$. 두 변 a, b와 끼인각 C(예각) → <b>넓이＝$\\frac{1}{2}ab\\sin C$</b>", "삼각비 표의 값은 반올림한 값")]

spec = dict(
    brand=dict(academy="새봄수학학원", mark="봄", slogan="장유 · 한 명 한 명 끝까지", teacher="원장 선생님"),
    meta=dict(theme="math", subject="math", grade="중학교 3학년", unit="2학기 삼각비",
              title="삼각비<br>그림으로 끝내기", sub="sin·cos·tan의 뜻부터 특수각, 높이·넓이 활용까지 — 중3 2학기 첫 단원", curri="2022 개정 교육과정 · 중학교 수학 3", art=ART,
              inside=[("개념 6", "그림으로 정리"), ("유형 6", "예제 보고 따라 풀기"), ("실전 6", "학평형 + BOSS"), ("해설", "오답 함정까지")]),
    plan=dict(goals=["직각삼각형에서 <span class=mk>삼각비의 뜻</span>을 알고 그 값을 구할 수 있다.", "30°, 45°, 60°와 0°, 90°의 삼각비 값을 구할 수 있다.",
                     "삼각비를 활용해 <b>높이·거리·넓이</b>를 구할 수 있다."],
              link=("이어지는 공부", "중2 피타고라스 정리·닮음 → <b>삼각비</b> → 원의 성질 → 고등 삼각함수"),
              map=[[("삼각비의 뜻", "sin · cos · tan", 0)], [("값 구하기", "피타고라스 정리", 0), ("닮음 활용", "같은 각 찾기", 0)],
                   [("특수각", "30° · 45° · 60° · 0° · 90°", 1)], [("높이·거리", "올려본각", 0), ("넓이", "½ab sinC", 0)], [("다음 단원", "원의 성질", 1)]],
              rows=[("개념 정리 + 개념 확인", "개념"), ("Level 1 대표 유형 01~06", "대표 유형"), ("Level 2 실전 · Level 3 서술형", "실전"), ("스스로 점검 · 오답 노트", "자기 평가"), ("정답과 해설로 채점하기", "정답과 해설")],
              msg="삼각비는 <b>그림부터!</b> 각 A에 표시하고 ‘마주 보는 변·밑변·빗변’ 세 이름을 먼저 적으면 실수가 확 줄어요. 문제 번호 아래 □□□에 회독 체크!"),
    next=[("Level 1 틀림", "개념 그림에 높이·밑변·빗변 이름을 직접 써 보고 예제 다시 풀기"), ("Level 2 3개↓", "‘오답 함정’을 읽고 같은 유형 1개 더 풀기"),
          ("Level 3 감점", "채점 기준표에서 빠진 식(비례식, 공통 변 등)을 오답 노트에 쓰기"), ("모두 맞힘", "다음 단원 ‘원의 성질’로 GO!")],
    teacher=dict(
        sessions=[("1회차", "삼각비의 뜻 · 삼각비 하나로 나머지 → 유형 01~02", "유형 01~02 따라 풀기"),
                  ("2회차", "닮음과 삼각비 · 특수각 · 0°와 90° → 유형 03~05", "유형 03~05 따라 풀기"),
                  ("3회차", "높이·넓이 활용 → 유형 06 · Level 2 · BOSS", "서술형 2문항 · 오답 노트 · 자기 평가")],
        levels=[("기초반", "변 이름 붙이기 연습 + Level 1 중심 · Level 2는 1·3·5번만"), ("기본반", "Level 1 숙제 → Level 2 전체 · 서술형 1문항"),
                ("심화반", "Level 1은 숙제로 · 수업은 Level 2~3 + BOSS 풀이 발표 · 특수각 값을 자에서 직접 유도")],
        tips=["모든 문제는 찰칵출판사가 새로 만든 문항이며, 정답은 계산(좌표 검산 포함)으로 전부 확인했습니다.",
              "학원 이름·로고·선생님 말씀은 원하시는 대로 바꿔 드립니다. 학교 시험 범위에 맞춘 챕터도 만들어 드립니다.",
              "문제 번호 아래 □□□는 학생 3회독 체크, 쪽 아래 ‘확인’ 칸은 선생님 도장 자리입니다.",
              "자기 평가 쪽의 ‘학부모 확인’ 칸으로 상담·학부모 연락에 바로 쓰실 수 있습니다."]),
    pages=[
        dict(sec="개념", head=[("band", "CONCEPT", "개념 정리 · 삼각비")], blocks=[
            ("hook", "나무에 올라가지 않고 나무의 높이를 잴 수 있을까?", "떨어진 거리와 <b>올려본 각</b>만 알면 돼요 — 이 단원이 끝나면 계산 한 줄로 높이를 구할 수 있어요!"),
            ("grid", [("concept", dict(no=str(i), t=t, body=M(b), eg=M(e))) for i, (t, b, e) in enumerate(CC, 1)]),
            ("check", [("∠C＝90°인 △ABC에서 $\\sin A$＝(각 A의 대변)÷<span class=blank></span>이다.", "빗변"), (M("$\\tan 45°$＝<span class=blank></span>"), "1"),
                       (M("$\\cos 60°$＝<span class=blank></span>"), "1/2"), ("0°≤x≤90°에서 x가 커지면 $\\cos x$는 <span class=blank></span>진다.", "작아")])]),
        dict(sec="대표 유형", cols=True, head=[("lv", 1, "대표 유형 익히기 · 예제 보고 따라 풀기", "모두 맞히기")], blocks=list(TY)),
        dict(sec="실전", head=[("lv", 2, "학력평가 수준 실전 문제", "6문제 중 5개 이상")], cols=True,
             blocks=[("endtype",)] + [("q", p) for p in L2] + [("group", [("lv", 3, "풀이 과정을 쓰는 서술형", "채점 기준 80%↑"), ("essay", SVQ[0])]), ("essay", SVQ[1])]),
        dict(kind="selfcheck"), dict(kind="answers"), dict(kind="teacher"),
    ])

if __name__ == "__main__":
    qa = pdf(build(spec), "/home/claude/tbook/out/중3수학_삼각비.pdf")
    for r in qa: print(r)
