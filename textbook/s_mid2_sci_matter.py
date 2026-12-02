import sys, re; sys.path.insert(0, "/home/claude/tbook")
from collections import Counter
from engine import build, pdf

# 중2 과학 · 물질의 구성 — 모든 문항·설명은 찰칵출판사가 새로 쓴 것(교과서·기출·EBS 문장 아님)
NUM = "①②③④⑤"

# ---- 화학 데이터 (검산용) ----
NAME = {"H": "수소", "He": "헬륨", "C": "탄소", "N": "질소", "O": "산소", "Na": "나트륨", "Mg": "마그네슘", "Al": "알루미늄",
        "S": "황", "Cl": "염소", "K": "칼륨", "Ca": "칼슘", "Fe": "철", "Cu": "구리", "Ag": "은", "Au": "금", "Li": "리튬", "Sr": "스트론튬"}
Z = {"H": 1, "He": 2, "Li": 3, "C": 6, "N": 7, "O": 8, "Na": 11, "Mg": 12, "Al": 13, "S": 16, "Cl": 17, "K": 19, "Ca": 20, "Cu": 29, "Sr": 38}
FLAME = {"Li": "빨간색", "Na": "노란색", "K": "보라색", "Ca": "주황색", "Sr": "빨간색", "Cu": "청록색"}
# 중학교에서 다루는 앙금(물에 잘 녹지 않는 고체)
PPT = {("Ag", "Cl"): "AgCl 흰색", ("Ca", "CO3"): "CaCO3 흰색", ("Ba", "SO4"): "BaSO4 흰색", ("Pb", "I"): "PbI2 노란색"}
# 물질 → 이온 (양이온, 개수), (음이온, 개수)
SALT = {"NaCl": (("Na", 1), ("Cl", 1)), "KNO3": (("K", 1), ("NO3", 1)), "AgNO3": (("Ag", 1), ("NO3", 1)), "KCl": (("K", 1), ("Cl", 1)),
        "NaNO3": (("Na", 1), ("NO3", 1)), "Na2CO3": (("Na", 2), ("CO3", 1)), "NH4Cl": (("NH4", 1), ("Cl", 1)), "Na2SO4": (("Na", 2), ("SO4", 1)),
        "CaCl2": (("Ca", 1), ("Cl", 2)), "Ca(NO3)2": (("Ca", 1), ("NO3", 2))}
CHG = {"Na": 1, "K": 1, "Ag": 1, "NH4": 1, "Ca": 2, "Mg": 2, "Ba": 2, "Pb": 2, "Cu": 2, "Cl": -1, "NO3": -1, "I": -1, "OH": -1, "CO3": -2, "SO4": -2, "MnO4": -1}
for s, ((c, a), (an, b)) in SALT.items(): assert CHG[c]*a + CHG[an]*b == 0, s   # 화합물은 전기적으로 중성

def atoms(f):
    """분자식 → 원소별 원자 수 (괄호 1단계 지원)"""
    f = re.sub(r"\(([^)]+)\)(\d+)", lambda m: m.group(1) * int(m.group(2)), f)
    c = Counter()
    for el, n in re.findall(r"([A-Z][a-z]?)(\d*)", f): c[el] += int(n or 1)
    return c
def ppt_of(*salts):
    ions = {x for s in salts for x, _ in SALT[s]}
    return [v for (c, a), v in PPT.items() if c in ions and a in ions]

def chem(f): return re.sub(r"(\d+)", r"<sub>\1</sub>", f)
def ion(f, q):  # q: +1, -2 ...
    s = ("" if abs(q) == 1 else str(abs(q))) + ("+" if q > 0 else "−")
    return f"{chem(f)}<sup>{s}</sup>"
IONS = {k: ion(k, v) for k, v in CHG.items()}

def pick(opts, want=True):
    hit = [i for i, (_, ok) in enumerate(opts) if ok == want]
    assert len(hit) == 1, (opts, hit)
    assert len(opts) == 5 and len({o for o, _ in opts}) == 5
    return [o for o, _ in opts], NUM[hit[0]]
BOGI_CH = ["ㄱ", "ㄷ", "ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㄷ"]
def bogi_pick(truth):  # truth: {"ㄱ":bool,...} → 옳은 것 조합 선택지
    right = ", ".join(k for k, v in truth.items() if v)
    return pick([(o, o == right) for o in BOGI_CH])

# ---- 정답 검산 ----
# 유형 01 대표 예제: 원소 기호 – 이름
CAND1 = [("Na", "질소"), ("K", "칼슘"), ("Cu", "구리"), ("C", "염소"), ("Ag", "금")]
EX1, A_EX1 = pick([(f"{s} – {n}", NAME[s] == n) for s, n in CAND1])
# 유형 01 연습: 불꽃 반응 노란색
CAND_F = [("염화 나트륨", "Na"), ("염화 칼륨", "K"), ("염화 구리(Ⅱ)", "Cu"), ("염화 리튬", "Li"), ("염화 칼슘", "Ca")]
Q1, A_Q1 = pick([(n, FLAME[m] == "노란색") for n, m in CAND_F])
# 유형 02 대표 예제: 원자핵 (+8) → 전자 8개, 산소
EX2, A_EX2 = pick([(f"{k}개", k == Z["O"]) for k in (6, 7, 8, 9, 16)])
# 유형 02 연습: 암모니아 NH3
nh3 = atoms("NH3"); assert nh3 == {"N": 1, "H": 3}
ST2 = [("분자 1개는 원자 4개로 이루어져 있다.", sum(nh3.values()) == 4), ("분자 1개에 질소 원자가 3개 있다.", nh3["N"] == 3),
       ("3가지 원소로 이루어져 있다.", len(nh3) == 3), ("분자 1개에 수소 원자가 1개 있다.", nh3["H"] == 1), ("한 가지 원소로만 이루어진 물질이다.", len(nh3) == 1)]
Q2, A_Q2 = pick(ST2)
# 유형 03 대표 예제: Mg 전자 2개 잃음 → Mg2+
CAND3 = [("Mg", -2), ("Mg", 1), ("Mg", 2), ("Mg", -1), ("Mg", 3)]
EX3, A_EX3 = pick([(ion(f, q), q == +2) for f, q in CAND3])   # 전자를 잃으면 (+)
# 유형 03 연습: 앙금이 생기는 조합
MIX = [("NaCl", "KNO3"), ("AgNO3", "NaCl"), ("KCl", "NaNO3"), ("Na2CO3", "KNO3"), ("NH4Cl", "NaNO3")]
Q3, A_Q3 = pick([(f"{chem(a)} + {chem(b)}", bool(ppt_of(a, b))) for a, b in MIX])

# Level 2
glu = atoms("C6H12O6"); n_glu = sum(glu.values()); assert n_glu == 24
L2_1, A_L2_1 = pick([(f"{k}개", k == n_glu) for k in (3, 6, 12, 18, 24)])
# 입자 X: 원자핵 +17, 전자 18
zx, ex = 17, 18; qx = zx - ex; assert qx == -1
T2 = {"ㄱ": qx < 0,             # 음이온이다
      "ㄴ": ex < zx,            # 전자 1개를 잃어서 생겼다 (거짓: 얻었다)
      "ㄷ": qx < 0}             # 전류를 흘리면 (+)극 쪽으로 이동한다 (음이온 → +극)
L2_2, A_L2_2 = bogi_pick(T2)
# 한 가지 원소로만 된 물질 수
SUBS = [("산소", "O2"), ("물", "H2O"), ("오존", "O3"), ("구리", "Cu"), ("이산화 탄소", "CO2"), ("다이아몬드", "C")]
n_one = sum(len(atoms(f)) == 1 for _, f in SUBS); assert n_one == 4
L2_3, A_L2_3 = pick([(f"{k}개", k == n_one) for k in range(1, 6)])
# 미지 수용액: Ag+ 넣으면 흰 앙금, CO3^2- 넣으면 흰 앙금
UNK = ["NaCl", "CaCl2", "KNO3", "Ca(NO3)2", "KCl"]
L2_4, A_L2_4 = pick([(chem(s), bool(ppt_of(s, "AgNO3")) and bool(ppt_of(s, "Na2CO3"))) for s in UNK])
# 선 스펙트럼: 원소 A~D의 선 위치(nm) → 시료는 A와 C를 포함
LINES = {"A": [460, 610], "B": [500, 545], "C": [420, 590, 650], "D": [480, 670]}
SAMPLE = sorted(LINES["A"] + LINES["C"])
def has(e): return set(LINES[e]) <= set(SAMPLE)
found = tuple(e for e in "ABCD" if has(e)); assert found == ("A", "C")
PAIRS = [("A", "B"), ("A", "C"), ("B", "C"), ("B", "D"), ("C", "D")]
L2_5, A_L2_5 = pick([(f"{x}, {y}", (x, y) == found) for x, y in PAIRS])
# BOSS: CaCl2(Ca2+ 10개) + AgNO3(Ag+ 15개)
ca, cl = 10, 20; ag, no3 = 15, 15
agcl = min(ag, cl); cl_l, ag_l = cl - agcl, ag - agcl
left = ca + cl_l + ag_l + no3; assert (agcl, left) == (15, 30)
assert 2*ca - cl_l + ag_l - no3 == 0   # 남은 용액도 전기적으로 중성
BOSS, A_BOSS = pick([(f"{k}개", k == left) for k in (25, 30, 35, 40, 45)])
# 서술형: 이온의 이동 (Cu2+ 파란색 → (−)극, MnO4− 보라색 → (+)극)
go = lambda q: "(−)극" if q > 0 else "(+)극"
assert go(CHG["Cu"]) == "(−)극" and go(CHG["MnO4"]) == "(+)극" and go(CHG["K"]) == "(−)극" and go(CHG["NO3"]) == "(+)극"

# ---- 그림 ----
S = 'font-family="Noto Sans CJK KR" font-size="12"'
def svg(w, h, body, width=None): return f'<svg viewBox="0 0 {w} {h}" width="{width or w}" {S}>{body}</svg>'
def atom_svg(zc, ne, width=120):
    body = f'<circle cx="60" cy="60" r="16" fill="#E0A800"/><text x="60" y="65" text-anchor="middle" font-weight="800" fill="#1b1f24">+{zc}</text>'
    import math
    k = 0; out = ""
    for r, cnt in ((30, min(ne, 2)), (50, max(ne - 2, 0))):
        out += f'<circle cx="60" cy="60" r="{r}" fill="none" stroke="#9AA4B2" stroke-dasharray="3 3"/>'
        for i in range(cnt):
            a = 2*math.pi*i/cnt + 0.4
            out += f'<circle cx="{60+r*math.cos(a):.1f}" cy="{60+r*math.sin(a):.1f}" r="5" fill="#0E7C86"/><text x="{60+r*math.cos(a):.1f}" y="{63.5+r*math.sin(a):.1f}" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">−</text>'
    return svg(120, 120, out + body, width)
def spectrum(label, lines, y):
    s = f'<text x="0" y="{y+14}" font-weight="800">{label}</text><rect x="44" y="{y}" width="300" height="20" fill="#1b1f24" rx="2"/>'
    return s + "".join(f'<rect x="{44 + (l-400)*300/300:.0f}" y="{y}" width="3" height="20" fill="#FFE680"/>' for l in lines)
SPEC = svg(350, 150, "".join(spectrum(k, v, 4 + i*28) for i, (k, v) in enumerate(list(LINES.items()) + [("시료", SAMPLE)])), 300)
ELEC = svg(330, 120,
    '<rect x="10" y="40" width="310" height="44" rx="4" fill="#EAF1FA" stroke="#9AA4B2"/>'
    '<text x="165" y="104" text-anchor="middle" font-size="10" fill="#4b5563">질산 칼륨 수용액을 적신 거름종이</text>'
    '<rect x="0" y="48" width="22" height="28" fill="#1b1f24"/><text x="11" y="67" text-anchor="middle" fill="#fff" font-weight="800">(−)</text>'
    '<rect x="308" y="48" width="22" height="28" fill="#1b1f24"/><text x="319" y="67" text-anchor="middle" fill="#fff" font-weight="800">(+)</text>'
    '<circle cx="130" cy="62" r="9" fill="#3B82F6"/><text x="130" y="30" text-anchor="middle" font-size="11">(가) 파란색</text>'
    '<circle cx="200" cy="62" r="9" fill="#8B3FB8"/><text x="200" y="30" text-anchor="middle" font-size="11">(나) 보라색</text>', 300)

def ps(t): return f'<div class=ps>{t}</div>'
def bogi(rows): return '<div class=bogi><div class=bt>보기</div>' + "<br>".join(f"{k}. {v}" for k, v in rows) + "</div>"
def item(q, ch, ans, sol, trap="", lv=2, tags=None, ty=None, gap=10):
    d = dict(q=q, ch=ch, ans=ans, sol=sol, trap=trap, lv=lv, gap=gap)
    if tags: d["tags"] = tags
    if ty: d["ty"] = ty
    return d

TY = [
 ("type", dict(no="01", name="원소와 원소 기호 · 불꽃 반응",
  idea="<span class=mk>원소</span> = 더 이상 다른 물질로 나누어지지 않는 물질의 기본 성분. 원소 기호는 알파벳 <b>첫 글자는 대문자</b>, 둘째 글자는 소문자(Co ≠ CO). 금속 원소는 <b>불꽃 반응 색</b>으로, 색이 같으면 <b>선 스펙트럼</b>으로 구별!",
  ex=dict(q="원소 기호와 원소 이름이 바르게 짝 지어진 것은?" + '<div class="op v2">' + "".join(f"<i>{n} {c}</i>" for n, c in zip(NUM, EX1)) + "</div>",
   steps=[("STEP 1", "자주 나오는 원소 기호 떠올리기 → Na 나트륨 · K 칼륨 · Ca 칼슘"), ("STEP 2", "Cu는 라틴어 이름에서 온 <b>구리</b>, Ag는 <b>은</b>, Au가 <b>금</b>"),
          ("STEP 3", "C는 탄소, 염소는 <b>Cl</b> → 바른 짝은 Cu – 구리")], a=A_EX1))),
 ("q", item("다음 물질을 불꽃 반응 시켰을 때 불꽃 색이 <b>노란색</b>인 것은?", Q1, A_Q1,
            "불꽃 반응 색은 <b>금속 원소</b>가 정해요. 나트륨(Na) → 노란색. 칼륨 보라색 · 구리 청록색 · 리튬 빨간색 · 칼슘 주황색.",
            "모두 ‘염화 ○○’이라 염소 때문이라고 생각하기 쉬워요. 염소는 불꽃색을 내지 않아요 — 앞의 <b>금속 이름</b>을 보세요!", lv=1)),
 ("type", dict(no="02", name="원자와 분자 · 분자식 읽기",
  idea="<span class=mk>원자</span> = (+)전하를 띤 <b>원자핵</b> + (−)전하를 띤 <b>전자</b>. 원자핵의 (+)전하량 = 전자 수 → 원자는 <b>전기적으로 중성</b>. <span class=mk>분자</span>는 원자들이 결합해 물질의 성질을 나타내는 가장 작은 입자. 분자식 " + chem("H2O") + " = 수소 원자 2개 + 산소 원자 1개.",
  ex=dict(q="그림은 어떤 원자의 원자핵만 나타낸 것이다. 이 원자가 가진 전자의 수는?" + '<div class=fig>' + atom_svg(8, 0, 90) + "</div>"
          + '<div class="op">' + "".join(f"<i>{n} {c}</i>" for n, c in zip(NUM, EX2)) + "</div>",
   steps=[("STEP 1", "원자핵의 전하 → <b>+8</b>"), ("STEP 2", "원자는 중성 → 전자의 (−)전하도 8이어야 해요"),
          ("STEP 3", "전자 1개의 전하는 −1 → 전자 <b>8개</b> (이 원자는 산소)")], a=A_EX2))),
 ("q", item(f"암모니아의 분자식은 {chem('NH3')}이다. 이에 대한 설명으로 옳은 것은?", Q2, A_Q2,
            f"{chem('NH3')} → 질소(N) 원자 <b>1개</b> + 수소(H) 원자 <b>3개</b> = 원자 4개, 원소는 N, H <b>2가지</b>.",
            "숫자 3은 바로 <b>앞의 원소(H)</b>에만 붙어요. 원소의 ‘종류 수’와 원자의 ‘개수’를 헷갈리지 마세요.", lv=1)),
 ("type", dict(no="03", name="이온 · 이온의 이동 · 앙금 생성",
  idea="원자가 전자를 <b>잃으면 양이온(+)</b>, <b>얻으면 음이온(−)</b>. 전류를 흘리면 양이온은 <b>(−)극</b>, 음이온은 <b>(+)극</b>으로 이동해요. 특정 양이온과 음이온이 만나 물에 잘 녹지 않는 <span class=mk>앙금</span>을 만들어요: "
       + f"{IONS['Ag']}+{IONS['Cl']} 흰색 · {IONS['Ca']}+{IONS['CO3']} 흰색 · {IONS['Ba']}+{IONS['SO4']} 흰색 · {IONS['Pb']}+{IONS['I']} 노란색.",
  ex=dict(q="마그네슘(Mg) 원자가 전자 2개를 잃고 만들어진 이온을 바르게 나타낸 것은?" + '<div class="op">' + "".join(f"<i>{n} {c}</i>" for n, c in zip(NUM, EX3)) + "</div>",
   steps=[("STEP 1", "(−)전하를 띤 전자를 <b>잃었다</b> → (+)전하가 남아요"), ("STEP 2", "잃은 전자 2개 → 전하는 <b>2+</b>"),
          ("STEP 3", f"원소 기호 오른쪽 위에 전하 → {IONS['Mg']} (마그네슘 이온)")], a=A_EX3))),
 ("q", item("두 수용액을 섞었을 때 앙금이 생기는 것은?", Q3, A_Q3,
            f"② 질산 은 속 {IONS['Ag']}과 염화 나트륨 속 {IONS['Cl']}이 만나 <b>흰색 앙금 AgCl(염화 은)</b>이 생겨요.",
            f"{IONS['Na']}, {IONS['K']}, {IONS['NH4']}, {IONS['NO3']}은 어떤 이온과 만나도 앙금을 만들지 않아요. 이 네 가지가 보이면 지우고 시작!", lv=1)),
]

L2 = [
 item(f"포도당의 분자식은 {chem('C6H12O6')}이다. 포도당 분자 1개를 이루는 원자의 총 개수는?", L2_1, A_L2_1,
      "탄소 6 + 수소 12 + 산소 6 = <b>24개</b>. 원소의 종류는 C, H, O 3가지예요.",
      "① 3개는 원소의 <b>종류</b> 수예요. 묻는 것이 ‘원자 개수’인지 ‘원소 종류’인지 먼저 확인!", ty="02", tags=["빈출"]),
 item("어떤 입자 X는 원자핵의 전하가 +17이고 전자가 18개이다. 이에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은?"
      + bogi([("ㄱ", "X는 음이온이다."), ("ㄴ", "X는 원자가 전자 1개를 잃어서 만들어졌다."), ("ㄷ", "X가 들어 있는 수용액에 전류를 흘리면 X는 (+)극 쪽으로 이동한다.")]),
      L2_2, A_L2_2,
      f"(+17) + (−18) = <b>−1</b> → 음이온(염화 이온 {IONS['Cl']}). 중성 원자(전자 17개)가 전자 1개를 <b>얻은</b> 것이므로 ㄴ은 틀려요. 음이온은 (+)극으로 이동 → ㄷ 옳음.",
      "전자가 원자핵 전하보다 <b>많으면</b> 음이온! ‘잃었다/얻었다’를 거꾸로 생각하지 마세요.", ty="03", tags=["빈출"]),
 item("다음 물질 중 <b>한 가지 원소로만</b> 이루어진 물질의 개수는?"
      + '<div class=bogi>' + " · ".join(f"{n}({chem(f)})" for n, f in SUBS) + "</div>", L2_3, A_L2_3,
      f"산소 {chem('O2')} · 오존 {chem('O3')} · 구리 Cu · 다이아몬드 C → <b>4개</b>. 물({chem('H2O')})과 이산화 탄소({chem('CO2')})는 두 가지 원소로 이루어져 있어요.",
      "산소와 오존은 둘 다 산소 원소로만 되어 있지만 분자를 이루는 원자 수가 달라 성질이 다른 물질이에요.", ty="01"),
 item("어떤 수용액에 질산 은 수용액을 넣었더니 흰색 앙금이 생겼고, 탄산 나트륨 수용액을 넣었을 때도 흰색 앙금이 생겼다. 이 수용액에 녹아 있는 물질로 알맞은 것은?",
      L2_4, A_L2_4,
      f"질산 은({IONS['Ag']})과 흰 앙금 → {IONS['Cl']}이 있어요. 탄산 나트륨({IONS['CO3']})과 흰 앙금 → {IONS['Ca']}이 있어요. 둘 다 가진 것은 염화 칼슘 {chem('CaCl2')}.",
      f"① {chem('NaCl')}, ⑤ {chem('KCl')}은 첫 번째 실험만, ④ {chem('Ca(NO3)2')}는 두 번째 실험만 맞아요. 두 조건을 <b>모두</b> 확인!", ty="03"),
 item("그림은 원소 A~D와 어떤 시료의 선 스펙트럼이다. 시료에 들어 있는 원소만을 모두 고른 것은?" + '<div class=fig>' + SPEC + "</div>", L2_5, A_L2_5,
      "어떤 원소의 선이 시료에 <b>모두</b> 나타나야 그 원소가 들어 있어요. A(2개)와 C(3개)의 선은 시료에 모두 있고, B·D는 선이 하나도 없어요.",
      "선 하나만 겹쳐서는 안 돼요. 원소의 선이 <b>전부</b> 같은 위치에 있는지 자를 대고 확인하세요.", ty="01", tags=["빈출"]),
 item(f"칼슘 이온({IONS['Ca']}) 10개가 들어 있는 염화 칼슘 수용액에 은 이온({IONS['Ag']}) 15개가 들어 있는 질산 은 수용액을 모두 넣었다. "
      "반응이 끝난 뒤 혼합 용액에 녹아 있는 <b>이온의 총 개수</b>는? (단, 앙금은 이온 수에 세지 않는다.)", BOSS, A_BOSS,
      f"{chem('CaCl2')} → {IONS['Ca']} 10개, {IONS['Cl']} 20개. {chem('AgNO3')} → {IONS['Ag']} 15개, {IONS['NO3']} 15개. "
      f"{IONS['Ag']} 15개와 {IONS['Cl']} 15개가 앙금 AgCl이 되어 빠져요. 남은 이온: {IONS['Ca']} 10 + {IONS['Cl']} 5 + {IONS['NO3']} 15 = <b>30개</b>.",
      f"{chem('CaCl2')} 한 단위에는 {IONS['Cl']}이 <b>2개</b>예요. 10개로 세면 계산이 틀어져요. 남은 용액의 (+), (−) 전하 합이 0인지로 검산!", lv=3, tags=["BOSS"], ty="03", gap=24),
]

ESSAY = dict(ty="03", h=30,
  q="그림과 같이 질산 칼륨 수용액을 적신 거름종이 가운데에 (가) 황산 구리(Ⅱ) 수용액과 (나) 과망가니즈산 칼륨 수용액을 한 방울씩 떨어뜨리고 전류를 흘렸다. "
    "(가)의 파란색과 (나)의 보라색이 각각 어느 극 쪽으로 이동하는지 쓰고, 그 까닭을 <b>이온의 이름과 전하</b>를 넣어 서술하시오." + '<div class=fig>' + ELEC + "</div>",
  ans=f"파란색은 (−)극 쪽, 보라색은 (+)극 쪽으로 이동한다. 파란색을 띠는 구리 이온({IONS['Cu']})은 양이온이라 (−)극으로, 보라색을 띠는 과망가니즈산 이온({IONS['MnO4']})은 음이온이라 (+)극으로 끌려가기 때문이다.",
  rb=[("파란색 → (−)극, 보라색 → (+)극", "30 %"), (f"구리 이온 {IONS['Cu']}은 양이온이라 (−)극으로 이동", "35 %"), (f"과망가니즈산 이온 {IONS['MnO4']}은 음이온이라 (+)극으로 이동", "35 %")],
  sol=f"서로 다른 전하끼리 끌어당겨요. 질산 칼륨의 {IONS['K']}, {IONS['NO3']}도 이동하지만 색이 없어 보이지 않아요. 거름종이에 질산 칼륨을 적시는 것은 <b>전류가 잘 흐르게</b> 하려는 것이에요.")

spec = dict(
    brand=dict(academy="새봄과학학원", mark="봄", slogan="장유 · 보이는 과학, 풀리는 원리", teacher="원장 선생님"),
    meta=dict(theme="sci", subject="sci", grade="중학교 2학년", unit="물질의 구성", font="'Noto Serif CJK KR',serif", fs="10.2pt",
              title="중2 과학<br>물질은 무엇으로 되어 있을까", sub="원소 · 원자와 분자 · 이온과 앙금", curri="2022 개정 교육과정 · 중학교 과학 / 내신 대비",
              art=('<svg viewBox="0 0 360 300" width="100%" font-family="Noto Sans CJK KR">'
                   '<ellipse cx="160" cy="150" rx="130" ry="48" fill="none" stroke="#1b1f24" stroke-width="3"/>'
                   '<ellipse cx="160" cy="150" rx="130" ry="48" fill="none" stroke="#0E7C86" stroke-width="3" transform="rotate(60 160 150)"/>'
                   '<ellipse cx="160" cy="150" rx="130" ry="48" fill="none" stroke="#E0A800" stroke-width="3" transform="rotate(-60 160 150)"/>'
                   '<circle cx="160" cy="150" r="24" fill="#E0A800" stroke="#1b1f24" stroke-width="3"/><text x="160" y="158" text-anchor="middle" font-size="22" font-weight="900">+</text>'
                   '<circle cx="290" cy="150" r="10" fill="#0E7C86"/><circle cx="95" cy="38" r="10" fill="#0E7C86"/><circle cx="95" cy="262" r="10" fill="#0E7C86"/>'
                   '<g transform="translate(300 60)"><rect x="-44" y="-24" width="88" height="48" rx="12" fill="#FFE680" stroke="#1b1f24" stroke-width="2.5" transform="rotate(7)"/>'
                   '<text y="9" text-anchor="middle" font-size="24" font-weight="800" transform="rotate(7)">H<tspan font-size="15" dy="6">2</tspan><tspan dy="-6">O</tspan></text></g></svg>'),
              inside=[("개념 4", "한 쪽 정리"), ("유형 3", "원소·원자·이온"), ("문항 13", "모두 새로 쓴 문제"), ("해설", "오답 함정까지")]),
    plan=dict(goals=["주요 원소를 <span class=mk>원소 기호</span>로 쓰고, 불꽃 반응·선 스펙트럼으로 원소를 구별할 수 있다.",
                     "원자의 구조를 설명하고, 분자식에서 원자의 종류와 개수를 읽을 수 있다.",
                     "이온을 이온식으로 나타내고, 이온의 이동·앙금으로 이온을 확인할 수 있다."],
              link=("이어지는 공부", "중1 물질의 상태 변화·입자 운동 → <b>중2 물질의 구성</b> → 중2 전기와 자기 · 중3 화학 반응의 규칙"),
              map=[[("원소", "기본 성분 · 원소 기호", 0), ("구별", "불꽃 반응 · 선 스펙트럼", 0)], [("입자", "원자 → 분자", 1)],
                   [("원자", "원자핵(+) · 전자(−)", 0), ("분자", "분자식 읽기", 0), ("이온", "양이온 · 음이온 · 앙금", 0)], [("다음 단원", "전기와 자기", 1)]],
              rows=[("개념 정리 + 개념 확인", "개념"), ("Level 1 대표 유형 01~03", "대표 유형"), ("Level 2 내신 실전 · Level 3 서술형", "실전"), ("스스로 점검 · 오답 노트", "자기 평가"), ("정답과 해설로 채점하기", "정답과 해설")],
              msg="과학은 <b>그림으로</b> 기억해요! 이온은 전자를 <b>잃으면 +, 얻으면 −</b>. 앙금 짝 4개는 꼭 외우기. 문제 옆 □□□에 회독 체크!"),
    next=[("Level 1 틀림", "개념 1~4를 다시 읽고, 원소 기호 18개를 빈 종이에 써 보기"), ("Level 2 2개↓", "틀린 문제의 이온을 모두 이온식으로 바꿔 써 보기"),
          ("Level 3 감점", "‘양이온 → (−)극, 음이온 → (+)극’을 까닭까지 한 문장으로 3번 쓰기"), ("모두 맞힘", "다음 단원 ‘전기와 자기’로 GO!")],
    teacher=dict(
        sessions=[("1회차", "훅 질문 → 개념 1·2(원소·불꽃 반응) → 원소 기호 빙고 → 유형 01 대표 예제", "유형 01 따라 풀기 + 원소 기호 18개 암기"),
                  ("2회차", "원소 기호 쪽지 시험 → 개념 3·4 → 유형 02·03 대표 예제 (원자 모형 그리기 활동)", "유형 02·03 따라 풀기"),
                  ("3회차", "Level 2 실전 (문항당 1분 30초) · BOSS 함께 도전", "서술형 · 오답 노트 · 자기 평가")],
        levels=[("기초반", "원소 기호·이온식 카드 먼저 · Level 1 중심 · 전하 계산은 (+)(−) 바둑돌로"), ("기본반", "Level 1 숙제 → Level 2 시간 재고 풀기 · 서술형"),
                ("심화반", "Level 2~3 + BOSS · 앙금 반응 전후 이온 수 변화를 그래프로 그려 보기")],
        tips=["모든 문항·설명은 찰칵출판사가 직접 새로 쓴 것입니다(교과서·기출·EBS 문장 아님). 저작권 유사도 검사를 거쳤습니다.",
              "원자 수·전하·이온 개수가 나오는 정답은 모두 계산 프로그램으로 다시 확인했습니다.",
              "학교마다 교과서 단원 구성이 달라요(예: 불꽃 반응·스펙트럼 위치). 쓰시는 교과서에 맞춰 순서를 바꿔 드립니다.",
              "문제 번호 아래 □□□는 학생 3회독 체크, 쪽 아래 ‘확인’ 칸은 선생님 도장 자리입니다."]),
    pages=[
        dict(sec="개념", head=[("band", "CONCEPT", "물질의 구성 · 원소 → 원자 → 분자 · 이온")], blocks=[
            ("hook", "물(H<sub>2</sub>O)을 전기로 분해하면 수소와 산소가 나와요. 그런데 수소와 산소는 아무리 해도 더 나뉘지 않아요. 무엇이 다를까요?",
             "물은 <b>두 가지 원소</b>가 결합한 물질이고, 수소와 산소는 그 자체가 <b>원소</b>예요. 세상의 수많은 물질은 겨우 100여 가지 원소의 조합이랍니다."),
            ("grid", [("concept", dict(no="1", t="원소와 원소 기호", body="<b>원소</b> 더 이상 분해되지 않는 기본 성분<br>원소 기호: 첫 글자 <b>대문자</b> + 둘째 글자 소문자<br>H 수소 · C 탄소 · N 질소 · O 산소 · Na 나트륨<br>Cl 염소 · K 칼륨 · Ca 칼슘 · Cu 구리 · Ag 은", eg="Co(코발트, 원소) ≠ CO(일산화 탄소, 화합물)")),
                      ("concept", dict(no="2", t="불꽃 반응 · 선 스펙트럼", body="<b>금속 원소</b>마다 고유한 불꽃 색<br>Na 노란색 · K 보라색 · Ca 주황색<br>Cu 청록색 · Li, Sr 빨간색<br>불꽃색이 같으면 → <b>선 스펙트럼</b>의 선 위치로 구별", eg="선 스펙트럼은 원소의 ‘바코드’")),
                      ("concept", dict(no="3", t="원자와 분자", body="<b>원자</b> = 원자핵(+) + 전자(−)<br>원자핵의 (+)전하량 = 전자 수 → <b>중성</b><br><b>분자</b> 물질의 성질을 가진 가장 작은 입자<br>분자식: 원소 기호 + 오른쪽 아래 원자 수", eg="CO<sub>2</sub> = 탄소 원자 1개 + 산소 원자 2개")),
                      ("concept", dict(no="4", t="이온과 앙금", body=f"전자를 잃음 → <b>양이온</b> {IONS['Na']} {IONS['Mg']}<br>전자를 얻음 → <b>음이온</b> {IONS['Cl']} {ion('O', -2)}<br>전류 → 양이온 (−)극, 음이온 (+)극<br><b>앙금</b> AgCl · CaCO<sub>3</sub> · BaSO<sub>4</sub> (흰색) · PbI<sub>2</sub> (노란색)", eg=f"{IONS['Na']} · {IONS['K']} · {IONS['NH4']} · {IONS['NO3']}은 앙금을 만들지 않아요"))]),
            ("voc", [("원소", "물질의 기본 성분"), ("원자", "물질을 이루는 기본 입자"), ("분자", "성질을 가진 가장 작은 입자"), ("이온", "전하를 띤 입자"),
                     ("원자핵", "원자 가운데 (+)"), ("전자", "원자핵 둘레 (−)"), ("앙금", "물에 잘 녹지 않는 고체"), ("스펙트럼", "빛을 나눈 띠")]),
            ("check", [("더 이상 다른 물질로 분해되지 않는 물질의 기본 성분을 <span class=blank></span>(이)라고 한다.", "원소"),
                       ("원자에서 원자핵의 (+)전하량과 <span class=blank></span>의 총 (−)전하량은 같다.", "전자"),
                       ("원자가 전자를 얻으면 <span class=blank></span>이온이 된다.", "음"),
                       ("불꽃 반응 색이 같은 원소는 <span class=blank></span>(으)로 구별한다.", "선 스펙트럼")])]),
        dict(sec="대표 유형", cols=True, one=True, head=[("lv", 1, "대표 유형 익히기 · STEP 보고 따라 풀기", "모두 맞히기")], blocks=TY),
        dict(sec="실전", head=[("lv", 2, "내신 실전 · 문항당 1분 30초", "6문제 중 4개 이상")], cols=True, one=True,
             blocks=[("endtype",)] + [("q", p) for p in L2] + [("group", [("lv", 3, "까닭을 쓰는 서술형", "채점 기준 80%↑"), ("essay", ESSAY)])]),
        dict(kind="selfcheck"), dict(kind="answers"), dict(kind="teacher"),
    ])

if __name__ == "__main__":
    import os
    os.makedirs("/home/claude/tbook/out", exist_ok=True)
    qa = pdf(build(spec), "/home/claude/tbook/out/중2과학_물질의구성.pdf", shots=50)
    for r in qa: print(r)
    print("넘침:", sum(r[1] for r in qa))
