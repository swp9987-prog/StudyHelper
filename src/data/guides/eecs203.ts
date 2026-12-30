import { TopicStudyGuide } from '../../types';

export const EECS203_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== um-203-1: Logic & Quantifiers =====================
  'um-203-1': {
    summary:
      '명제·술어 논리는 EECS 203 전체는 물론 이후 EECS 281 알고리즘 정당성 증명과 EECS 376 계산이론의 공식 문법입니다. 일상 언어의 애매함을 수학적 기호로 번역하고, 진리표·논리 동치 법칙·연역 추론 규칙으로 명제의 참과 거짓을 기계적으로 검증하는 사고 체계를 익힙니다. UMich EECS 203 Exam 1에서는 함의(p → q)의 공허한 참(Vacuous Truth), 중첩 한정기호(∀x ∃y vs ∃y ∀x)의 순서와 부정, 그리고 추론 규칙을 이용한 형식 증명 도출이 핵심 배점을 차지합니다.',
    sections: [
      {
        heading: '1. 명제 논리와 함의(Implication)의 직관',
        body: [
          '명제(Proposition)는 참(True) 또는 거짓(False) 중 정확히 하나의 진릿값을 갖는 선언적 문장입니다. 복합 명제는 부정(¬), 논리곱(∧), 논리합(∨), 배타적 논리합(⊕), 함의(→), 쌍조건(↔)으로 구성되며, 특히 함의 p → q("p이면 q이다")는 계약서(Contract) 모델로 이해하면 가장 명확합니다.',
          '예를 들어 "시험에서 90점 이상을 받으면(p) A를 주겠다(q)"는 약속을 생각해 보세요. 이 약속이 깨지는 유일한 경우는 90점 이상을 받았는데도(p = T) A를 주지 않았을 때(q = F)뿐입니다. 90점을 못 받았다면(p = F) 교수님이 A를 주든 안 주든 약속 위반이 아니므로 p → q는 참이 됩니다. 이를 공허한 참(Vacuous Truth)이라 하며, EECS 203에서 "거짓으로부터는 무엇이든 참으로 도출된다"는 원칙의 출발점입니다.',
          '원명제 p → q와 관련하여 역(Converse, q → p), 이(Inverse, ¬p → ¬q), 대우(Contrapositive, ¬q → ¬p)를 명확히 구분해야 합니다. 원명제와 항상 같은 진릿값을 갖는 것은 대우뿐이며, 역과 이는 서로 대우 관계이므로 둘끼리만 동치입니다.',
        ],
        bullets: [
          '함의의 핵심 정의: p → q ≡ ¬p ∨ q (오직 p = T, q = F일 때만 거짓)',
          '함의의 부정(반례 구조): ¬(p → q) ≡ p ∧ ¬q (가정은 만족하면서 결론을 깨는 반례)',
          '대우 동치: (p → q) ≡ (¬q → ¬p), 반면 역(q → p)과 이(¬p → ¬q)는 원명제와 동치가 아님',
          '쌍조건(Biconditional): p ↔ q ≡ (p → q) ∧ (q → p) ≡ (p ∧ q) ∨ (¬p ∧ ¬q)',
        ],
      },
      {
        heading: '2. 진리표 없는 논리적 동치(Logical Equivalence) 증명',
        body: [
          '변수가 n개이면 진리표는 2ⁿ개의 행을 필요로 하므로, 변수가 4개 이상만 되어도 진리표 작성은 비효율적입니다. 따라서 EECS 203에서는 항진명제(Tautology, T)와 모순(Contradiction, F)의 기본 대수 법칙을 연쇄 적용하여 두 논리식이 동치(≡)임을 대수적으로 증명하는 능력을 중점적으로 평가합니다.',
          '동치 변형에서 가장 먼저 할 일은 모든 → 와 ↔ 를 ¬, ∧, ∨로 환원하는 것입니다. 그다음 드모르간 법칙으로 괄호 밖의 ¬를 안쪽으로 밀어 넣고, 분배 법칙(Distributive Law)과 흡수 법칙(Absorption Law)으로 항을 정리하면 목표 식에 체계적으로 도달할 수 있습니다.',
        ],
        bullets: [
          '드모르간 법칙(De Morgan): ¬(p ∧ q) ≡ ¬p ∨ ¬q,  ¬(p ∨ q) ≡ ¬p ∧ ¬q',
          '분배 법칙(Distributive): p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r),  p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)',
          '흡수 법칙(Absorption): p ∨ (p ∧ q) ≡ p,  p ∧ (p ∨ q) ≡ p',
          '항등·지배·부정 법칙: p ∧ T ≡ p, p ∨ F ≡ p, p ∧ F ≡ F, p ∨ T ≡ T, p ∨ ¬p ≡ T, p ∧ ¬p ≡ F',
        ],
      },
      {
        heading: '3. 술어 논리(Predicate Logic)와 중첩 한정기호(Nested Quantifiers)',
        body: [
          '명제 논리만으로는 "모든 정수는 짝수이거나 홀수이다"처럼 대상의 성질을 일반화할 수 없습니다. 술어(Predicate) P(x)는 도메인(Domain of Discourse)의 원소 x를 받아 진릿값을 반환하는 함수이며, 여기에 전칭 한정기호 ∀("모든 x에 대해")와 존재 한정기호 ∃("적어도 하나의 x가 존재하여")를 붙여 명제로 완성합니다.',
          '자연어를 술어 논리로 번역할 때 가장 중요한 공식은 도메인 제한 패턴입니다. "모든 학생은 공부한다"는 ∀x (Student(x) → Studies(x))처럼 ∀와 →를 결합해야 합니다. 만약 ∀x (Student(x) ∧ Studies(x))라고 쓰면 "세상의 모든 존재가 학생이고 공부한다"는 엉뚱한 뜻이 됩니다. 반대로 "어떤 학생은 잠을 잔다"는 ∃x (Student(x) ∧ Sleeps(x))처럼 ∃와 ∧를 결합해야 합니다. ∃x (Student(x) → Sleeps(x))는 학생이 아닌 대상(예: 의자) 하나만 존재해도 공허한 참이 되어 버립니다.',
          '중첩 한정기호에서는 순서가 의미를 완전히 바꿉니다. ∀x ∃y P(x, y)는 "먼저 상대방이 어떤 x를 고르든, 내가 그 x에 맞춰 y를 골라 P(x, y)를 참으로 만들 수 있다"는 뜻(게임 모델에서 y가 x에 의존)인 반면, ∃y ∀x P(x, y)는 "내가 먼저 단 하나의 만능 y를 고정해 놓고, 상대방이 어떤 x를 가져와도 P(x, y)가 참이어야 한다"는 훨씬 강한 조건입니다. 따라서 ∃y ∀x P(x, y) → ∀x ∃y P(x, y)는 항상 참이지만 역은 거짓입니다.',
        ],
        bullets: [
          '한정기호 부정 법칙: ¬(∀x P(x)) ≡ ∃x ¬P(x),  ¬(∃x P(x)) ≡ ∀x ¬P(x)',
          '중첩 부정 연쇄: ¬(∀x ∃y (P(x, y) → Q(x, y))) ≡ ∃x ∀y (P(x, y) ∧ ¬Q(x, y))',
          '도메인 제한 관용구: ∀x (D(x) → P(x))  vs  ∃x (D(x) ∧ P(x))',
          '유일 존재(∃!x P(x)): ∃x (P(x) ∧ ∀y (P(y) → y = x)) — "존재성 + 유일성"',
        ],
      },
      {
        heading: '4. 연역 추론 규칙(Rules of Inference)과 논리적 오류',
        body: [
          '형식 논증(Valid Argument)은 전제(Premises) p₁, p₂, …, pₙ이 모두 참일 때 결론 q가 반드시 참이 되는 구조, 즉 (p₁ ∧ p₂ ∧ … ∧ pₙ) → q가 항진명제인 경우를 말합니다. 타당성(Validity)은 전제가 현실에서 참인지와 무관하며 오직 추론 구조의 논리적 필연성만 따집니다.',
          '한정기호가 포함된 추론에서는 전칭 예시화(UI)로 ∀x P(x)에서 임의의 c에 대해 P(c)를 꺼내거나, 존재 예시화(EI)로 ∃x P(x)에서 성질을 만족하는 "새로운" 상수 c를 도입합니다. 이때 EI는 아직 등장하지 않은 신선한 변수 이름을 써야 하므로, 시험에서 ∀와 ∃가 함께 주어지면 반드시 EI를 UI보다 먼저 적용해 두 문장이 같은 대상 c를 가리킨다고 억지 가정하는 오류를 피해야 합니다.',
        ],
        bullets: [
          'Modus Ponens (긍정 논법): p, p → q ⊢ q  /  Modus Tollens (부정 논법): ¬q, p → q ⊢ ¬p',
          '가언 삼단논법(HS): p → q, q → r ⊢ p → r  /  선언 삼단논법(DS): p ∨ q, ¬p ⊢ q',
          '분해 규칙(Resolution): p ∨ q, ¬p ∨ r ⊢ q ∨ r (SAT Solver의 핵심 엔진)',
          '대표 오류(Fallacies): 후건 긍정의 오류(q, p → q ⊬ p), 전건 부정의 오류(¬p, p → q ⊬ ¬q)',
        ],
      },
    ],
    comparisonTable: {
      title: '함의(p → q) 파생 명제 5종 완벽 비교',
      headers: ['명칭', '논리식', '동치 변형', '거짓이 되는 유일한 경우 / 핵심 특징', '원명제와 동치 여부'],
      rows: [
        ['원명제 (Implication)', 'p → q', '¬p ∨ q', 'p = T, q = F 일 때만 거짓 (p = F면 공허한 참)', '기준 명제'],
        ['대우 (Contrapositive)', '¬q → ¬p', 'q ∨ ¬p', '원명제와 진리표가 100% 일치 (대우 증명의 근거)', '항상 동치 (O)'],
        ['역 (Converse)', 'q → p', '¬q ∨ p', 'q = T, p = F 일 때 거짓 (후건 긍정 오류의 원인)', '동치 아님 (X)'],
        ['이 (Inverse)', '¬p → ¬q', 'p ∨ ¬q', '역(q → p)의 대우이므로 역과 서로 동치', '동치 아님 (X)'],
        ['부정 (Negation)', '¬(p → q)', 'p ∧ ¬q', '가정은 참인데 결론이 거짓인 반례(Counterexample)', '정반대 진릿값'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 진리표 없이 논리 동치 법칙으로 (p → r) ∧ (q → r) ≡ (p ∨ q) → r 증명',
        problem:
          '진리표를 사용하지 말고, 논리 동치 법칙만 단계별로 명시하여 (p → r) ∧ (q → r) ≡ (p ∨ q) → r 임을 증명하시오.',
        steps: [
          '좌변에서 출발하여 함의의 정의(a → b ≡ ¬a ∨ b)를 두 항에 모두 적용한다: (p → r) ∧ (q → r) ≡ (¬p ∨ r) ∧ (¬q ∨ r).',
          '분배 법칙(Distributive Law)을 역방향으로 적용하여 공통 항 (∨ r)을 묶어낸다: ≡ (¬p ∧ ¬q) ∨ r.',
          '괄호 안의 (¬p ∧ ¬q)에 드모르간 법칙(De Morgan\'s Law)을 역적용한다: ≡ ¬(p ∨ q) ∨ r.',
          '다시 함의의 정의(¬A ∨ B ≡ A → B)를 A = (p ∨ q), B = r로 적용한다: ≡ (p ∨ q) → r.',
          '각 단계가 양방향 동치(≡)이므로 우변과 논리적으로 완전히 동치임이 증명되었다.',
        ],
        answer: '(p → r) ∧ (q → r) ≡ (p ∨ q) → r (증명 완료 — 경우 나누기 증명(Proof by Cases)의 논리적 근거)',
      },
      {
        title: '예제 2: 술어 논리 연역 추론 (EECS 203 Exam 1 기출 유형)',
        problem:
          '도메인이 모든 학생일 때, 전제 (1) ∀x (C(x) → (M(x) ∧ E(x))), (2) ∃x (C(x) ∧ ¬S(x)) 로부터 결론 ∃x (E(x) ∧ ¬S(x))를 추론 규칙을 명시해 도출하시오.',
        steps: [
          '전제 (2) ∃x (C(x) ∧ ¬S(x))에 존재 예시화(EI)를 먼저 적용해 신선한 상수 c를 도입한다: C(c) ∧ ¬S(c).',
          '단순화(Simplification) 규칙을 적용해 두 개의 개별 명제를 분리한다: (3) C(c), (4) ¬S(c).',
          '전제 (1) ∀x (C(x) → (M(x) ∧ E(x)))에 전칭 예시화(UI)를 같은 상수 c로 적용한다: (5) C(c) → (M(c) ∧ E(c)).',
          '(3) C(c)와 (5)에 Modus Ponens를 적용하여 M(c) ∧ E(c)를 얻고, 다시 단순화로 (6) E(c)를 얻는다.',
          '(6) E(c)와 (4) ¬S(c)에 논리곱 도입(Conjunction)을 적용하여 E(c) ∧ ¬S(c)를 만든 뒤, 존재 일반화(EG)를 적용한다: ∃x (E(x) ∧ ¬S(x)).',
        ],
        answer: 'EI → Simplification → UI → Modus Ponens → Simplification → Conjunction → EG 순으로 타당한 결론 ∃x (E(x) ∧ ¬S(x)) 도출 완료',
      },
    ],
    codeExample: {
      title: 'Python 진리표 동치 검증기 & 중첩 한정기호 순서 실험',
      language: 'python',
      code: `from itertools import product

def implies(p: bool, q: bool) -> bool:
    return (not p) or q

# 1. 진리표로 (p -> r) and (q -> r)  ===  (p or q) -> r 검증
all_match = True
for p, q, r in product([False, True], repeat=3):
    lhs = implies(p, r) and implies(q, r)
    rhs = implies(p or q, r)
    if lhs != rhs:
        all_match = False
print("Equivalence holds:", all_match)

# 2. 도메인 D = {-3, -2, -1, 0, 1, 2, 3}에서 중첩 한정기호 비교
D = list(range(-3, 4))

# ∀x ∃y (x + y == 0): 각 x마다 y = -x 선택 가능 -> True
forall_exists = all(any(x + y == 0 for y in D) for x in D)

# ∃y ∀x (x + y == 0): 모든 x에 대해 동시에 0을 만드는 단일 y -> False
exists_forall = any(all(x + y == 0 for x in D) for y in D)

# 3. 부정 동치 검증: not(∀x ∃y P(x,y)) == ∃x ∀y (not P(x,y))
P = lambda x, y: x * y > 0
lhs_neg = not all(any(P(x, y) for y in D) for x in D)
rhs_neg = any(all(not P(x, y) for y in D) for x in D)

print(f"∀x∃y (x+y=0): {forall_exists}")
print(f"∃y∀x (x+y=0): {exists_forall}")
print(f"Quantifier negation matches: {lhs_neg == rhs_neg} (value={lhs_neg})")`,
      walkthrough: [
        'implies(p, q)는 함의의 정의 ¬p ∨ q를 그대로 코드로 옮긴 것으로, p가 False일 때 항상 True(Vacuous Truth)를 반환합니다.',
        'itertools.product로 2³ = 8가지 진릿값 조합을 모두 순회해 좌변과 우변이 모든 행에서 일치하는지 기계적으로 검증합니다.',
        'Python의 all()은 ∀(전칭 한정기호), any()는 ∃(존재 한정기호)와 1:1 대응하므로 중첩 순서를 직관적으로 비교할 수 있습니다.',
        'all(any(...))는 바깥 x마다 안쪽 y를 새로 고를 수 있어 True이지만, any(all(...))는 하나의 y로 모든 x를 만족해야 하므로 False입니다.',
        '마지막 블록은 ¬(∀x ∃y P(x, y)) ≡ ∃x ∀y ¬P(x, y)가 x = 0 반례 때문에 둘 다 True로 일치함을 확인합니다.',
      ],
    },
    pitfalls: [
      '∀와 ∧를 결합하거나 ∃와 →를 결합하는 번역 실수: "어떤 EECS 학생은 로봇을 만든다"를 ∃x (EECS(x) → Robot(x))로 쓰면 비-EECS 학생 하나만 있어도 참이 되어 감점됩니다. 반드시 ∃x (EECS(x) ∧ Robot(x))로 써야 합니다.',
      '추론 증명에서 UI를 EI보다 먼저 써서 같은 상수 c를 공유하는 오류: ∀x P(x)와 ∃x Q(x)가 있을 때 EI를 먼저 써서 Q(c)를 얻은 뒤 UI로 P(c)를 꺼내야 합법입니다.',
      '함의 p → q의 부정을 p → ¬q로 잘못 적는 실수: ¬(p → q)는 함의가 아니라 논리곱 p ∧ ¬q입니다.',
      '도메인(Domain of Discourse)을 확인하지 않고 진릿값을 판정하는 함정: 예를 들어 ∀x (x² ≥ x)는 정수(ℤ)에서는 참이지만 실수(ℝ)에서는 x = 0.5 반례 때문에 거짓입니다.',
    ],
    practiceTask:
      '도메인이 모든 학생일 때, A(x, y)를 "학생 x가 과제 y에서 만점을 받았다"(과제 도메인 별도) 대신 단순화하여 P(x)를 "학생 x가 시험에서 만점을 받았다"라 하자. (1) "정확히 한 명의 학생이 만점을 받았다"를 기본 한정기호(∀, ∃)와 등호(=)만으로 표현하고, (2) 그 명제의 부정을 부정 기호(¬)가 술어 바로 앞에만 오도록 완전히 전개하시오.',
    practiceHint:
      '"정확히 한 명"은 "적어도 한 명 존재한다" AND "만점을 받은 임의의 두 학생은 동일인이다"의 논리곱으로 쓸 수 있습니다: ∃x (P(x) ∧ ∀y (P(y) → y = x)). 부정할 때는 드모르간과 한정기호 부정 법칙을 바깥에서 안쪽으로 차례대로 밀어 넣으세요.',
    practiceSolution: `(1) 술어 논리식:
    ∃x (P(x) ∧ ∀y (P(y) → y = x))
    (해석: 어떤 학생 x가 만점을 받았고, 만점을 받은 모든 학생 y는 x와 같은 사람이다.)

(2) 부정식의 단계별 전개:
    ¬(∃x (P(x) ∧ ∀y (P(y) → y = x)))
  ≡ ∀x ¬(P(x) ∧ ∀y (P(y) → y = x))            [한정기호 부정]
  ≡ ∀x (¬P(x) ∨ ¬∀y (P(y) → y = x))           [드모르간 법칙]
  ≡ ∀x (¬P(x) ∨ ∃y ¬(P(y) → y = x))           [한정기호 부정]
  ≡ ∀x (¬P(x) ∨ ∃y (P(y) ∧ y ≠ x))            [함의의 부정: ¬(a→b) ≡ a ∧ ¬b]
  ≡ ∀x (P(x) → ∃y (P(y) ∧ y ≠ x))             [함의 정의로 가독성 정리]

(의미 해석: "만점을 받은 학생이 있다면, 그와 다른 만점자가 또 존재한다" = 즉 만점자가 0명이거나 2명 이상이다!)`,
    quizzes: [
      {
        question: '명제 ¬(∀x ∃y (P(x, y) → Q(x, y)))와 논리적으로 동치인 식은?',
        options: [
          '∃x ∀y (P(x, y) ∧ ¬Q(x, y))',
          '∃x ∀y (¬P(x, y) → ¬Q(x, y))',
          '∀x ∃y (P(x, y) ∧ ¬Q(x, y))',
          '∃x ∃y (¬P(x, y) ∨ ¬Q(x, y))',
        ],
        answerIndex: 0,
        explanation:
          '¬가 ∀x를 지나며 ∃x로, ∃y를 지나며 ∀y로 뒤집히고, ¬(P → Q) ≡ P ∧ ¬Q가 되므로 ∃x ∀y (P(x, y) ∧ ¬Q(x, y))가 정확합니다.',
      },
      {
        question: '도메인이 실수 전체(ℝ)일 때, 다음 중 진릿값이 "거짓(False)"인 명제는?',
        options: [
          '∀x ∃y (x + y = 1)',
          '∃x ∀y (x · y = 0)',
          '∀x ∀y ((x < y) → ∃z (x < z ∧ z < y))',
          '∃y ∀x (x · y = 1)',
        ],
        answerIndex: 3,
        explanation:
          '보기 1은 y = 1-x로 참, 보기 2는 x = 0을 택하면 모든 y에 대해 0·y = 0이므로 참, 보기 3은 z = (x+y)/2로 참입니다. 보기 4는 모든 실수 x(특히 x=0)에 곱해 1이 되는 단일 실수 y가 없으므로 거짓입니다.',
      },
      {
        question: '전제 "비가 오면 땅이 젖는다(r → w)"와 "땅이 젖어 있다(w)"로부터 "비가 왔다(r)"고 결론 내리는 논증에 대한 올바른 설명은?',
        options: [
          'Modus Ponens를 적용한 타당한 논증이다.',
          'Modus Tollens를 적용한 타당한 논증이다.',
          '후건 긍정의 오류(Fallacy of Affirming the Consequent)로 타당하지 않다.',
          '전건 부정의 오류(Fallacy of Denying the Antecedent)로 타당하지 않다.',
        ],
        answerIndex: 2,
        explanation:
          'r → w와 w만으로는 r이 참임을 보장할 수 없습니다(스프링클러로 땅이 젖었을 수도 있음). 이는 원명제와 역(w → r)을 혼동하는 후건 긍정의 오류입니다.',
      },
      {
        question: '도메인이 모든 사람이고 S(x)="x는 학생", L(x)="x는 논리를 좋아한다"일 때, "논리를 좋아하는 학생이 적어도 한 명 있다"의 올바른 번역은?',
        options: [
          '∃x (S(x) → L(x))',
          '∃x (S(x) ∧ L(x))',
          '∀x (S(x) ∧ L(x))',
          '∀x (S(x) → L(x))',
        ],
        answerIndex: 1,
        explanation:
          '존재 한정기호(∃)는 ∧와 결합해 두 조건을 동시에 만족하는 원소의 존재를 표현합니다. ∃x (S(x) → L(x))는 학생이 아닌 사람이 한 명만 존재해도 공허한 참이 되어 틀립니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J Mathematics for Computer Science (무료 강의노트)',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
    ],
  },

  // ===================== um-203-2: Proofs & Induction =====================
  'um-203-2': {
    summary:
      'EECS 203 시험에서 가장 높은 배점과 부분점수 변별력이 걸린 영역은 "논리적 비약 없이 수학적 증명을 완결된 문장으로 서술하는 능력"입니다. 직접 증명·대우 증명·귀류법의 선택 기준을 익히고, 약한 귀납법·강한 귀납법·구조적 귀납법으로 무한히 많은 대상을 단번에 증명하는 구조를 체화합니다. 이 사고법은 EECS 280 재귀 함수와 이진 탐색 트리(BST)의 정당성 증명, 그리고 EECS 281/376의 알고리즘 불변식(Loop Invariant) 증명으로 곧바로 이어집니다.',
    sections: [
      {
        heading: '1. 직접 증명, 대우 증명, 귀류법의 구조와 전략',
        body: [
          '명제 ∀x (P(x) → Q(x))를 증명하는 가장 기본적인 방법은 직접 증명(Direct Proof)입니다. "임의의 x에 대해 P(x)가 참이라 가정하자(Assume P(x))"로 출발해 정의(예: 짝수 n = 2k, 유리수 r = a/b)를 대입하고 대수적 변형을 거쳐 Q(x)를 이끌어냅니다. 여기서 "임의의(arbitrary)" 원소를 잡았기 때문에 전칭 일반화(UG)가 정당화됩니다.',
          '하지만 "n²이 짝수이면 n이 짝수이다"처럼 가정 P(x)를 전개하기 어렵고 결론 Q(x) 쪽이 더 단순할 때는 대우 증명(Proof by Contraposition)이 훨씬 강력합니다. 원명제와 동치인 ¬Q(x) → ¬P(x)를 직접 증명하는 것으로, "n이 홀수(n = 2k+1)라 가정하면 n² = 4k²+4k+1 = 2(2k²+2k)+1이므로 n²도 홀수이다"처럼 몇 줄 만에 깔끔하게 끝납니다.',
          '귀류법(Proof by Contradiction)은 명제 p가 참임을 보이기 위해 ¬p를 가정하고 모순(r ∧ ¬r)을 끌어내는 기법입니다. 특히 "√2는 무리수이다", "소수는 무한히 많다"처럼 무언가가 존재하지 않음을 증명하거나 조건문 p → q에서 p ∧ ¬q를 가정해 모순을 이끌 때 결정적입니다.',
        ],
        bullets: [
          '직접 증명 템플릿: Let x be an arbitrary [domain]. Assume P(x). ... Therefore Q(x).',
          '대우 증명 템플릿: We prove the contrapositive (¬Q → ¬P). Assume ¬Q(x). ... Therefore ¬P(x).',
          '귀류법 템플릿: Suppose for the sake of contradiction that ¬P (또는 P ∧ ¬Q). ... Contradiction! Hence P holds.',
          '반례(Counterexample): ∀x P(x)가 거짓임을 보이려면 ¬P(c)를 만족하는 구체적 원소 c 하나만 제시하면 충분(일반화 불필요).',
        ],
      },
      {
        heading: '2. 경우 나누기(Proof by Cases)와 존재 증명',
        body: [
          '하나의 대수식으로 모든 상황을 한꺼번에 처리하기 어렵다면 도메인을 빠짐없이 분할(Exhaustive Cases)하여 각 경우마다 결론이 성립함을 보입니다. 이는 앞서 배운 논리 동치 ((p₁ ∨ p₂ ∨ … ∨ pₖ) → q) ≡ (p₁ → q) ∧ … ∧ (pₖ → q)에 근거합니다. 예를 들어 정수 n은 짝수/홀수 또는 mod 3 기준 3k, 3k+1, 3k+2로 분할할 수 있습니다.',
          '두 변수가 완전히 대칭적일 때는 "일반성을 잃지 않고(WLOG: Without Loss of Generality) a ≤ b라 하자"라고 선언해 중복 서술을 줄일 수 있습니다. 한편 존재 명제 ∃x P(x)는 구체적인 대상 c를 만들어 제시하는 구성적 증명(Constructive Proof)과, 정확한 값은 몰라도 존재할 수밖에 없음을 논리로 보이는 비구성적 증명(Non-constructive Proof, 예: √2^(√2)를 이용한 무리수의 무리수 제곱이 유리수가 될 수 있음 증명)으로 나뉩니다.',
        ],
        bullets: [
          'Exhaustive Cases 필수 조건: 나눈 경우들의 합집합이 전체 도메인을 빠짐없이 덮어야 함',
          'WLOG 사용 조건: 변수 이름을 맞바꾸어도 명제의 구조가 완전히 대칭일 때만 허용',
          '유일성 증명(Uniqueness): 존재성(∃x P(x)) 보인 뒤, P(x) ∧ P(y) 가정 → x = y 도출',
        ],
      },
      {
        heading: '3. 약한 귀납법(Weak Induction)과 강한 귀납법(Strong Induction)',
        body: [
          '수학적 귀납법은 모든 자연수 n ≥ b에 대해 P(n)이 참임을 증명하는 도미노 원리입니다. (1) 기저 사례(Base Case) P(b)가 쓰러지고, (2) 귀납 단계(Inductive Step)에서 임의의 k ≥ b에 대해 P(k)가 참이라고 가정(Inductive Hypothesis, IH)했을 때 P(k+1)이 참임을 보이면 모든 n ≥ b에 대해 도미노가 연쇄적으로 쓰러집니다.',
          '강한 귀납법(Strong Induction)은 귀납 가정에서 단순히 P(k) 하나만 가정하는 대신, 기저 b부터 k까지 모든 값 P(b) ∧ P(b+1) ∧ … ∧ P(k)가 참이라고 가정하고 P(k+1)을 보입니다. 점화식(예: 피보나치 수열), 소인수분해 존재성, 우표 조합 문제처럼 P(k+1)을 증명하기 위해 P(k-1)이나 P(k-3) 또는 P(k/2)처럼 더 이전 단계가 필요할 때 필수적입니다.',
          '강한 귀납법에서 가장 흔한 실수는 기저 사례 개수 부족입니다. 귀납 단계에서 P(k+1)을 보이기 위해 P(k-3)을 참조한다면, k-3 ≥ b가 되도록 k ≥ b+3이어야 하므로 최소 4개의 기저 사례 P(b), P(b+1), P(b+2), P(b+3)를 직접 검증해야 인덱스 범위 밖 참조(Out-of-Bounds)가 생기지 않습니다.',
        ],
        bullets: [
          '약한 귀납법: Base P(b) + Step ∀k ≥ b (P(k) → P(k+1))  ⇒  ∀n ≥ b P(n)',
          '강한 귀납법: Base P(b)…P(b+m-1) + Step ∀k ≥ b+m-1 ((∀j ∈ [b, k], P(j)) → P(k+1))  ⇒  ∀n ≥ b P(n)',
          '정렬 원리(Well-Ordering Property): 공집합이 아닌 음이 아닌 정수의 부분집합은 반드시 최소 원소를 가짐 (귀납법과 논리적으로 동치)',
          '귀납 가설(IH)을 적용하는 순간을 증명문 안에서 "(by IH)"로 명확히 표기하는 것이 EECS 203 채점 기준',
        ],
      },
      {
        heading: '4. 재귀적 정의와 구조적 귀납법(Structural Induction)',
        body: [
          '컴퓨터 과학에서는 정수 n뿐만 아니라 문자열(Strings), 수식 트리(Expression Trees), 완전 이진 트리(Full Binary Trees)처럼 재귀적으로 정의된 집합 S의 모든 원소 x에 대해 성질 P(x)를 증명해야 합니다. 이때 사용하는 기법이 구조적 귀납법(Structural Induction)입니다.',
          '재귀적 정의는 (1) 기저 단계(Basis Step: 가장 작은 원소들을 S에 포함)와 (2) 재귀 단계(Recursive Step: S의 기존 원소들로 새 원소를 만드는 규칙)로 이루어집니다. 구조적 귀납법은 기저 원소들에 대해 P가 성립함을 보이고, 임의의 기존 원소들에 대해 P가 성립한다(IH)고 가정할 때 재귀 규칙으로 만든 새 원소에서도 P가 보존됨을 보이면 끝납니다.',
        ],
        bullets: [
          '완전 이진 트리(Full Binary Tree) 정의: (기저) 단일 정점 1개는 FBT; (재귀) T₁, T₂가 FBT이면 새 루트의 좌·우 자식으로 붙인 T₁ · T₂도 FBT',
          'FBT 핵심 정리: 모든 FBT T에서 총 정점 수 n(T)와 리프 수 l(T)는 n(T) = 2·l(T) - 1을 만족',
          '문자열 길이 정리: 빈 문자열 λ에 대해 len(λ)=0, len(wx)=len(w)+1일 때 구조적 귀납법으로 len(xy)=len(x)+len(y) 증명 가능',
        ],
      },
    ],
    comparisonTable: {
      title: 'EECS 203 핵심 6대 증명 기법 선택 가이드',
      headers: ['증명 기법', '출발 가정', '도달 목표', '언제 선택할까?', 'EECS 203 대표 문제'],
      rows: [
        ['직접 증명', '임의의 x에 대해 P(x) 참', 'Q(x) 참', 'P(x)의 정의를 대입해 바로 전개 가능할 때', '홀수+홀수=짝수, 합동식 성질'],
        ['대우 증명', '임의의 x에 대해 ¬Q(x) 참', '¬P(x) 참', 'P가 복잡하고 ¬Q가 단순할 때 (n²→n 유형)', 'n²이 짝수이면 n도 짝수'],
        ['귀류법', '¬P (또는 P ∧ ¬Q) 참', '모순(r ∧ ¬r)', '"존재하지 않는다", 무리수/소수 무한성 등', '√2는 무리수, 소수는 무한'],
        ['약한 귀납법', 'P(b) 참 & P(k) 참(IH)', 'P(k+1) 참', '다음 항이 바로 직전 항 k에만 의존할 때', '합 공식, 배수성, 부등식'],
        ['강한 귀납법', 'P(b)…P(b+m-1) & ∀j≤k P(j)', 'P(k+1) 참', 'k+1이 k-1, k-3 또는 약수 등에 의존할 때', '우표 조합, 소인수분해, 피보나치'],
        ['구조적 귀납법', '기저 원소 & 하위 구조 IH', '재귀 결합 구조 P', '트리·문자열·재귀 집합의 불변식을 보일 때', 'FBT 정점=2·리프-1, 문자열 결합'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 대우 증명과 귀류법의 결합 — √2가 무리수임을 증명',
        problem:
          '(보조정리) 정수 n에 대해 n²이 짝수이면 n도 짝수임을 대우로 증명하고, 이를 활용하여 √2가 무리수임을 귀류법으로 증명하시오.',
        steps: [
          '[보조정리 대우 증명] 대우 명제는 "n이 홀수이면 n²도 홀수이다"이다. n = 2k + 1 (k ∈ ℤ)라 하면 n² = (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1이므로 n²은 홀수이다. 따라서 원명제(n² 짝수 ⇒ n 짝수)가 참이다.',
          '[귀류법 가정] √2가 유리수라고 가정하자. 그러면 √2 = a/b를 만족하는 정수 a, b(b ≠ 0)가 존재하며, 기약분수로 약분하여 gcd(a, b) = 1(공통 소인수 없음)이라 둘 수 있다.',
          '양변을 제곱하여 정리하면 2 = a²/b² ⇒ a² = 2b² 이다. 즉 a²이 짝수이므로 보조정리에 의해 a도 짝수이다.',
          'a = 2c (c ∈ ℤ)라 대입하면 (2c)² = 2b² ⇒ 4c² = 2b² ⇒ b² = 2c² 이 되어 b²이 짝수이고, 다시 보조정리에 의해 b도 짝수이다.',
          'a와 b가 모두 짝수이므로 2가 공약수가 되어 gcd(a, b) = 1이라는 가정에 모순이다. 따라서 √2는 무리수이다.',
        ],
        answer: '보조정리(대우)와 기약분수 가정의 모순(귀류법)으로 √2 ∉ ℚ 증명 완료',
      },
      {
        title: '예제 2: 강한 귀납법 — 4센트와 5센트 우표 조합 문제 (EECS 203 클래식)',
        problem:
          '모든 정수 n ≥ 12에 대해, n센트는 4센트 우표와 5센트 우표만으로 정확히 만들 수 있음을 강한 귀납법으로 증명하시오.',
        steps: [
          '명제 P(n): "n = 4a + 5b를 만족하는 음이 아닌 정수 a, b가 존재한다."',
          '[기저 사례 (4개 필수!)] 귀납 단계에서 n - 4를 참조할 예정이므로 연속된 4개 값을 검증한다: 12 = 4(3)+5(0), 13 = 4(2)+5(1), 14 = 4(1)+5(2), 15 = 4(0)+5(3). 따라서 P(12), P(13), P(14), P(15)가 모두 참이다.',
          '[강한 귀납 가정(IH)] 임의의 정수 k ≥ 15에 대해, 12 ≤ j ≤ k인 모든 정수 j에 대해 P(j)가 참이라고 가정하자.',
          '[귀납 단계] P(k + 1)이 참임을 보이자. k ≥ 15이므로 (k + 1) - 4 = k - 3 ≥ 12이고 동시에 k - 3 ≤ k이다. 즉 12 ≤ k - 3 ≤ k 범위에 정확히 들어간다!',
          '따라서 강한 귀납 가정(IH)에 의해 P(k - 3)이 참이므로 k - 3 = 4a + 5b (a, b ∈ ℤ≥0)로 쓸 수 있다. 양변에 4를 더하면 k + 1 = 4(a + 1) + 5b 이며 a + 1 ≥ 0이므로 P(k + 1)이 참이다.',
          '강한 수학적 귀납법에 의해 모든 정수 n ≥ 12에 대해 P(n)이 성립한다.',
        ],
        answer: '4개의 기저 사례(12~15) + P(k-3)을 참조하는 강한 귀납법으로 모든 n ≥ 12에 대해 증명 완료',
      },
    ],
    codeExample: {
      title: '구조적 귀납법 검증: 완전 이진 트리(FBT)에서 n(T) = 2·l(T) - 1',
      language: 'python',
      code: `from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class FBT:
    """재귀적 정의:
    - 기저(Basis): left=None, right=None 인 단일 리프 노드
    - 재귀(Recursive): 두 FBT를 좌/우 자식으로 결합한 내부 노드
    """
    left: Optional["FBT"] = None
    right: Optional["FBT"] = None

    def is_leaf(self) -> bool:
        return self.left is None and self.right is None

def nodes(t: FBT) -> int:
    if t.is_leaf():
        return 1
    return 1 + nodes(t.left) + nodes(t.right)

def leaves(t: FBT) -> int:
    if t.is_leaf():
        return 1
    return leaves(t.left) + leaves(t.right)

# 구조적 귀납법 증명 핵심 (코드와 1:1 대응):
# Base: 리프 1개 -> n(T)=1, l(T)=1 -> 2(1)-1 = 1 (성립)
# Step: T = FBT(T1, T2)이고 IH로 n(T1)=2*l(T1)-1, n(T2)=2*l(T2)-1 가정
#       n(T) = 1 + n(T1) + n(T2)
#            = 1 + (2*l(T1) - 1) + (2*l(T2) - 1)
#            = 2*(l(T1) + l(T2)) - 1 = 2*l(T) - 1 (성립!)

# 깊이가 1..4인 모든 FBT를 재귀 생성해 불변식 검증
trees = [FBT()]  # 기저 집합
for _ in range(3):
    new_trees = [FBT(t1, t2) for t1 in trees for t2 in trees]
    trees.extend(new_trees[:20])  # 조합 폭발 방지용 샘플 확장

for idx, t in enumerate(trees):
    assert nodes(t) == 2 * leaves(t) - 1, f"Failed at tree {idx}"
print(f"Verified n(T) = 2*l(T) - 1 across {len(trees)} Full Binary Trees!")`,
      walkthrough: [
        'FBT 데이터 클래스는 수학의 재귀적 정의(기저: 단일 리프, 재귀: 두 FBT 결합)를 그대로 Python 타입으로 옮긴 것입니다.',
        'nodes(t)와 leaves(t) 함수의 분기 구조가 구조적 귀납법의 Base Case와 Inductive Step과 정확히 1:1로 대응합니다.',
        '주석의 대수식 1 + (2·l(T₁)-1) + (2·l(T₂)-1) = 2·(l(T₁)+l(T₂)) - 1은 EECS 203 시험에서 구조적 귀납법 만점 답안의 전형적인 전개입니다.',
        '생성된 모든 완전 이진 트리에 대해 assert로 불변식이 깨지지 않음을 실험적으로 확인합니다.',
      ],
    },
    pitfalls: [
      '순환 논법(Working Backwards): 증명해야 할 P(k+1) 등식을 먼저 써 놓고 양변을 변형해 0 = 0을 이끌어내는 것은 치명적 감점 요인입니다. 반드시 좌변에서 출발해 IH를 거쳐 우변으로 단방향 전개하세요.',
      '강한 귀납법 기저 사례 누락: P(k+1) 증명 중 P(k-1)과 P(k-2)를 쓰면서 기저 사례를 n=1 하나만 적으면 k=1일 때 P(-1)을 참조하는 치명적 구멍이 생깁니다.',
      '유명한 "모든 말의 색깔이 같다" 귀납 오류 함정: k=1 → k=2 단계에서 두 부분집합 {말1}과 {말2}의 교집합이 공집합이라 논리가 깨집니다. 항상 귀납 단계가 기저 k=b에서도 실제로 작동하는지 경계값을 점검하세요.',
      '존재 명제 반증과 전칭 명제 증명의 혼동: ∀x P(x)를 증명할 때 숫자 몇 개(n=1, 2, 3)를 대입해 보고 "성립한다"고 끝내면 0점입니다. 반례는 ∃x ¬P(x)를 보일 때만 씁니다.',
    ],
    practiceTask:
      '점화식 a₀ = 1, a₁ = 3, 그리고 모든 n ≥ 2에 대해 aₙ = 2aₙ₋₁ - aₙ₋₂ 로 정의된 수열이 있을 때, 모든 정수 n ≥ 0에 대해 일반항이 aₙ = 2n + 1 임을 강한 귀납법으로 완전하게 증명하시오.',
    practiceHint:
      '점화식 a_{k+1} = 2a_k - a_{k-1}이 k과 k-1 두 이전 항을 모두 참조하므로, 기저 사례를 n = 0과 n = 1 두 개 모두 검증한 뒤 k ≥ 1로 가정해야 k - 1 ≥ 0이 보장됩니다.',
    practiceSolution: `명제 P(n): aₙ = 2n + 1 (n ≥ 0).

1. 기저 사례 (Base Cases):
   - n = 0: a₀ = 1 = 2(0) + 1 이므로 P(0) 참.
   - n = 1: a₁ = 3 = 2(1) + 1 이므로 P(1) 참.

2. 강한 귀납 가정 (Strong Inductive Hypothesis):
   임의의 정수 k ≥ 1에 대해, 0 ≤ j ≤ k인 모든 정수 j에 대해 aⱼ = 2j + 1이 성립한다고 가정하자.

3. 귀납 단계 (Inductive Step):
   P(k + 1), 즉 a_{k+1} = 2(k + 1) + 1 = 2k + 3 임을 보이자.
   k ≥ 1이므로 k + 1 ≥ 2가 되어 점화식을 적용할 수 있고, 또한 0 ≤ k - 1 < k ≤ k 이므로 k와 k - 1 모두 IH 범위에 포함된다.
   a_{k+1} = 2a_k - a_{k-1}                    [점화식 정의]
           = 2(2k + 1) - (2(k - 1) + 1)        [강한 귀납 가정(IH) 적용]
           = (4k + 2) - (2k - 1)
           = 2k + 3 = 2(k + 1) + 1.
   따라서 P(k + 1)이 참이다.

4. 결론:
   강한 수학적 귀납법에 의해 모든 정수 n ≥ 0에 대해 aₙ = 2n + 1이다. (Q.E.D.)`,
    quizzes: [
      {
        question: '정수 n에 대해 "n³ + 5가 홀수이면 n은 짝수이다"를 대우 증명(Contraposition)으로 증명할 때, 올바른 출발 가정과 목표는?',
        options: [
          '가정: n³ + 5가 짝수 / 목표: n은 홀수',
          '가정: n이 홀수 / 목표: n³ + 5는 짝수',
          '가정: n³ + 5가 홀수이고 n이 홀수 / 목표: 모순 도출',
          '가정: n이 짝수 / 목표: n³ + 5는 홀수',
        ],
        answerIndex: 1,
        explanation:
          '원명제 P → Q의 대우는 ¬Q → ¬P입니다. Q="n은 짝수"의 부정은 "n은 홀수", P="n³+5는 홀수"의 부정은 "n³+5는 짝수"이므로 보기 2가 정확합니다. (보기 3은 귀류법, 보기 1은 이, 보기 4는 역입니다.)',
      },
      {
        question: '강한 귀납법에서 P(k+1)을 보이기 위해 P(k-2)를 참조해야 한다. 모든 n ≥ 5에 대해 P(n)을 증명하려면 최소 몇 개의 기저 사례가 필요한가?',
        options: ['1개 (n = 5)', '2개 (n = 5, 6)', '3개 (n = 5, 6, 7)', '4개 (n = 5, 6, 7, 8)'],
        answerIndex: 2,
        explanation:
          'k + 1에서 k - 2로 3칸 뒤로 점프하므로 k - 2 ≥ 5 ⇔ k ≥ 7이어야 합니다. 따라서 k + 1 ≥ 8부터 귀납 단계가 작동하며, 그 이전인 n = 5, 6, 7 총 3개의 기저 사례를 직접 증명해야 합니다.',
      },
      {
        question: '유명한 "모든 말의 색깔은 같다" 귀납 증명에서 논리적 결함이 발생하는 정확한 지점은?',
        options: [
          '기저 사례 n = 1이 거짓이다.',
          '귀납 가정이 너무 약해서 강한 귀납법을 써야 한다.',
          'k = 1에서 k = 2로 넘어가는 귀납 단계에서 두 부분집합의 교집합이 공집합이다.',
          '말의 집합이 무한 집합이므로 수학적 귀납법을 적용할 수 없다.',
        ],
        answerIndex: 2,
        explanation:
          '크기 k+1인 집합을 크기 k인 두 부분집합 {h₁,…,hₖ}와 {h₂,…,hₖ₊₁}로 나눌 때 겹치는 원소가 있으려면 k ≥ 2여야 합니다. k = 1일 때는 {h₁} ∩ {h₂} = ∅이므로 두 말의 색을 연결할 매개체가 없어 증명이 붕괴합니다.',
      },
      {
        question: '재귀 집합 S가 기저 "3 ∈ S"와 재귀 규칙 "x, y ∈ S이면 x + y ∈ S"로 정의될 때, 구조적 귀납법으로 증명할 수 있는 S의 정확한 표현은?',
        options: [
          '모든 3의 배수(0과 음수 포함)',
          '3 이상의 모든 양의 정수',
          '모든 양의 3의 배수 {3, 6, 9, 12, ...}',
          '3의 거듭제곱 {3, 9, 27, ...}',
        ],
        answerIndex: 2,
        explanation:
          '기저 3은 양의 3의 배수이고, 양의 3의 배수 두 개를 더하면 여전히 양의 3의 배수입니다(3a + 3b = 3(a+b)). 반대로 모든 양의 3의 배수 3k는 3을 k번 더해 만들 수 있으므로 S = {3k | k ∈ ℤ⁺}입니다.',
      },
    ],
    resources: [
      {
        label: 'MIT 6.042J Mathematics for CS — Proofs & Induction 강의노트',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
    ],
  },

  // ===================== um-203-3: Sets, Functions, Relations & Number Theory =====================
  'um-203-3': {
    summary:
      '집합·함수·관계는 데이터베이스 스키마, 해시 테이블, 상태 머신(EECS 376)의 수학적 뼈대이며, 모듈러 정수론과 유클리드 호제법은 현대 공개키 암호(RSA)와 해싱 알고리즘의 핵심 원리입니다. UMich EECS 203 Exam 2에서는 멱집합과 공집합 함정, 전단사 함수와 칸토어 대각선 논법(가산성), 동치 관계 vs 부분 순서(Poset) 판별, 그리고 확장 유클리드 호제법으로 모듈러 역원과 선형 합동식을 푸는 계산 문제가 반드시 출제됩니다.',
    sections: [
      {
        heading: '1. 집합 연산, 멱집합(Power Set)과 원소 추적 증명',
        body: [
          '집합 A와 B가 같다는 것(A = B)을 증명하는 표준 방법은 이중 포함(Double Inclusion), 즉 A ⊆ B와 B ⊆ A를 각각 원소 추적(Element-Chasing: "임의의 x ∈ A라 하자 ... 따라서 x ∈ B")으로 보이는 것입니다. 멱집합 P(A)는 A의 모든 부분집합을 원소로 갖는 집합이며, 유한 집합 |A| = n에 대해 |P(A)| = 2ⁿ입니다.',
          '시험에서 가장 자주 틀리는 부분은 원소 기호(∈)와 부분집합 기호(⊆)의 구분입니다. 공집합 ∅는 모든 집합의 부분집합(∅ ⊆ S)이지만, 모든 집합의 원소(∅ ∈ S)는 아닙니다. 예를 들어 A = {∅}이면 |A| = 1이고 ∅ ∈ A와 ∅ ⊆ A가 둘 다 참이지만, A = ∅이면 |A| = 0이고 ∅ ⊆ A는 참이나 ∅ ∈ A는 거짓입니다.',
        ],
        bullets: [
          '집합 차집합과 대칭차: A - B = A ∩ B̄,  A ⊕ B = (A - B) ∪ (B - A)',
          '카테시안 곱 크기: |A × B| = |A| · |B| (순서쌍 (a, b)이므로 A × B ≠ B × A)',
          '멱집합 크기: |P(A)| = 2^|A|, 특히 P(∅) = {∅} (크기 1), P({∅}) = {∅, {∅}} (크기 2)',
          '집합 드모르간 법칙: (A ∪ B)̄ = Ā ∩ B̄,  (A ∩ B)̄ = Ā ∪ B̄',
        ],
      },
      {
        heading: '2. 함수의 단사·전사·전단사와 가산성(Countability)',
        body: [
          '함수 f: A → B는 정의역(Domain) A의 모든 원소를 공역(Codomain) B의 정확히 하나의 원소에 대응시킵니다. 단사(Injective, 일대일)는 서로 다른 입력이 항상 서로 다른 출력을 낼 때(f(a) = f(b) ⇒ a = b), 전사(Surjective, 위로)는 공역의 모든 원소가 적어도 한 번은 화살을 맞을 때(∀y ∈ B ∃x ∈ A, f(x) = y) 성립합니다. 둘 다 만족하면 전단사(Bijective)이며 역함수 f⁻¹이 존재합니다.',
          '무한 집합의 크기(Cardinality)도 전단사 함수로 비교합니다. 자연수 ℕ과 전단사가 존재하면 가산 무한(Countably Infinite)이라 하며, 정수 ℤ와 유리수 ℚ는 모두 가산 무한(|ℕ| = |ℤ| = |ℚ| = ℵ₀)입니다. 반면 실수 구간 (0, 1)과 ℝ, 그리고 P(ℕ)은 칸토어의 대각선 논법(Cantor\'s Diagonalization)으로 인해 어떤 리스트로도 빠짐없이 나열할 수 없는 비가산(Uncountable) 집합입니다. 이 대각선 논법은 EECS 376에서 정지 문제(Halting Problem)의 결정 불가능성 증명에도 그대로 쓰입니다.',
        ],
        bullets: [
          '단사 증명 패턴: 임의의 x, y ∈ A에 대해 f(x) = f(y)라 가정 → x = y 도출',
          '전사 증명 패턴: 임의의 y ∈ B를 잡고 f(x) = y가 되는 x ∈ A를 직접 구성(단, x가 정의역 A 안에 있는지 확인 필수!)',
          '유한 집합 비둘기집 연결: |A| = |B|인 유한 집합에서 f: A → B는 단사 ⇔ 전사 ⇔ 전단사',
          '비가산성 대표 정리: |ℕ| = |ℤ| = |ℚ| < |ℝ| = |P(ℕ)| (칸토어 정리: 모든 집합 S에 대해 |S| < |P(S)|)',
        ],
      },
      {
        heading: '3. 이항 관계(Relations), 동치 관계와 부분 순서(Poset)',
        body: [
          '집합 A 위의 이항 관계 R은 A × A의 부분집합입니다. EECS 203에서는 네 가지 핵심 성질인 반사성(Reflexive: ∀a, (a,a)∈R), 대칭성(Symmetric: (a,b)∈R ⇒ (b,a)∈R), 반대칭성(Antisymmetric: (a,b)∈R ∧ (b,a)∈R ⇒ a=b), 추이성(Transitive: (a,b)∈R ∧ (b,c)∈R ⇒ (a,c)∈R)을 완벽히 판별해야 합니다.',
          '반사·대칭·추이를 모두 만족하는 관계는 동치 관계(Equivalence Relation)라 부르며, 이는 집합 A를 서로소인 동치류(Equivalence Classes)들로 깔끔하게 분할(Partition)합니다(예: mod m 합동). 반면 반사·반대칭·추이를 모두 만족하는 관계는 부분 순서(Partial Order, Poset)라 부르며, 의존성 그래프(예: 수강 선수과목 체계, ⊆, | 나눗셈 관계)를 하세 다이어그램(Hasse Diagram)으로 시각화할 수 있습니다.',
        ],
        bullets: [
          '동치 관계(Equivalence Relation) = 반사(R) + 대칭(S) + 추이(T)  ↔  집합의 분할(Partition)',
          '부분 순서(Poset) = 반사(R) + 반대칭(A) + 추이(T)  (예: (ℤ⁺, |), (P(S), ⊆))',
          '주의: 대칭과 반대칭은 서로 반대말이 아니다! 항등 관계 R = {(a, a)}는 대칭이면서 동시에 반대칭이다.',
          '합성 관계와 폐포(Closure): 추이 폐포 R*는 그래프에서 도달 가능성(Reachability)과 동치',
        ],
      },
      {
        heading: '4. 모듈러 정수론, 유클리드 호제법 & 모듈러 역원',
        body: [
          '나눗셈 정리(Division Algorithm)에 의해 임의의 정수 a와 양의 정수 d에 대해 a = dq + r (0 ≤ r < d)을 만족하는 몫 q와 나머지 r이 유일하게 존재합니다. 특히 EECS 203에서 음수의 나머지(-17 mod 5)는 반드시 0 이상 4 이하의 값인 3이어야 합니다(-17 = 5(-4) + 3). 두 정수가 m으로 나눈 나머지가 같을 때 합동(a ≡ b (mod m), 즉 m | (a - b))이라 합니다.',
          '합동식에서는 덧셈·뺄셈·곱셈이 자유롭게 보존되지만, 나눗셈은 함부로 할 수 없습니다. ax ≡ 1 (mod m)을 만족하는 모듈러 역원(Modular Inverse) x는 오직 gcd(a, m) = 1(서로소)일 때만 존재합니다. 이 역원은 확장 유클리드 호제법(Extended Euclidean Algorithm)으로 베주 항등식(Bézout\'s Identity: sa + tm = gcd(a, m) = 1)의 계수 s를 구하면 즉시 s mod m으로 계산됩니다.',
        ],
        bullets: [
          '나눗셈과 합동: a ≡ b (mod m) ⇔ m | (a - b) ⇔ a mod m = b mod m',
          '유클리드 호제법 핵심: gcd(a, b) = gcd(b, a mod b), 기저 gcd(a, 0) = a (시간복잡도 O(log b))',
          '베주 항등식(Bézout): 임의의 양의 정수 a, b에 대해 sa + tb = gcd(a, b)인 정수 s, t 존재',
          '페르마의 소정리(Fermat\'s Little Theorem): 소수 p가 a를 나누지 않으면 a^(p-1) ≡ 1 (mod p), 역원은 a^(p-2) mod p',
        ],
      },
    ],
    comparisonTable: {
      title: '이항 관계 성질 및 대표 구조(동치 관계 vs Poset) 비교',
      headers: ['성질 / 구조', '논리식 정의 (∀a, b, c ∈ A)', '방향 그래프 해석', '대표 예시 (성립)', '대표 반례 (불성립)'],
      rows: [
        ['반사성 (Reflexive)', '∀a ((a, a) ∈ R)', '모든 정점에 자기 루프 존재', '≤, =, | (ℤ⁺ 위)', '<, ≠'],
        ['대칭성 (Symmetric)', '∀a,b ((a,b)∈R → (b,a)∈R)', '모든 간선이 양방향', '=, ≡ (mod m)', '≤, <, |'],
        ['반대칭성 (Antisymmetric)', '∀a,b (((a,b)∈R ∧ (b,a)∈R) → a=b)', '서로 다른 두 정점 간 양방향 간선 없음', '≤, <, =, | (ℤ⁺ 위)', '≠, ≡ (mod 3)'],
        ['추이성 (Transitive)', '∀a,b,c (((a,b)∈R ∧ (b,c)∈R) → (a,c)∈R)', '길이 2 경로 있으면 지름길 간선 존재', '=, ≤, |, ≡', '≠, "친구 관계"'],
        ['동치 관계 (R+S+T)', '반사 + 대칭 + 추이', '서로소인 완전 그래프(클리크)들로 분할', 'a ≡ b (mod m)', '≤ (대칭 아님)'],
        ['부분 순서 Poset (R+A+T)', '반사 + 반대칭 + 추이', '사이클 없는 DAG (+ 자기 루프)', '(P(S), ⊆), (ℤ⁺, |)', '(ℤ, |) (2|-2 ∧ -2|2)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 확장 유클리드 호제법으로 모듈러 역원 17⁻¹ mod 43 구하기',
        problem:
          '확장 유클리드 호제법을 사용하여 gcd(43, 17)을 구하고, 선형 합동식 17x ≡ 1 (mod 43)의 해 x ∈ {0, 1, …, 42}를 찾으시오.',
        steps: [
          '[전진 나눗셈 단계] 43을 17로 나누며 나머지가 0이 될 때까지 반복한다: (1) 43 = 2·17 + 9, (2) 17 = 1·9 + 8, (3) 9 = 1·8 + 1, (4) 8 = 8·1 + 0.',
          '마지막 0이 아닌 나머지가 1이므로 gcd(43, 17) = 1이다. 따라서 17의 mod 43 역원이 존재한다.',
          '[역대입(Back-Substitution)] (3)식부터 나머지를 대입해 1을 43과 17의 선형 결합으로 표현한다: 1 = 9 - 1·8.',
          '(2)식에서 8 = 17 - 1·9를 대입한다: 1 = 9 - 1·(17 - 1·9) = 2·9 - 1·17.',
          '(1)식에서 9 = 43 - 2·17을 대입한다: 1 = 2·(43 - 2·17) - 1·17 = 2·43 - 5·17.',
          '양변에 mod 43을 취하면 -5·17 ≡ 1 (mod 43)이므로 x ≡ -5 ≡ 43 - 5 = 38 (mod 43)이다. 검산: 17 × 38 = 646 = 15·43 + 1 ≡ 1 (mod 43).',
        ],
        answer: 'gcd(43, 17) = 1, 베주 항등식 2(43) + (-5)(17) = 1, 모듈러 역원 x = 38',
      },
      {
        title: '예제 2: 관계 R의 동치 관계 증명 및 함수의 단사/전사 판별',
        problem:
          '(1) 정수 ℤ 위의 관계 a R b ⇔ 4 | (a - b)가 동치 관계임을 보이고 동치류를 나열하시오. (2) 함수 f: ℤ → ℤ, f(x) = 2x + 1이 단사인지, 전사인지 증명 또는 반례로 판별하시오.',
        steps: [
          '[반사성] 임의의 a ∈ ℤ에 대해 a - a = 0 = 4·0이므로 4 | (a - a), 즉 a R a 성립.',
          '[대칭성] a R b라 하면 a - b = 4k (k ∈ ℤ)이다. 양변에 -1을 곱하면 b - a = 4(-k)이고 -k ∈ ℤ이므로 4 | (b - a), 즉 b R a 성립.',
          '[추이성] a R b ∧ b R c라 하면 a - b = 4k, b - c = 4m (k, m ∈ ℤ). 두 식을 더하면 a - c = 4(k + m)이므로 4 | (a - c), 즉 a R c 성립. 동치류는 [0], [1], [2], [3] 총 4개로 ℤ를 분할한다.',
          '[f(x)=2x+1 단사 판별] 임의의 x, y ∈ ℤ에 대해 f(x) = f(y)라 가정하면 2x + 1 = 2y + 1 ⇒ 2x = 2y ⇒ x = y. 따라서 단사(Injective)이다.',
          '[f(x)=2x+1 전사 판별] 공역 ℤ의 원소 y = 2를 택하자. 2x + 1 = 2 ⇒ x = 0.5 ∉ ℤ이므로 f(x) = 2가 되는 정수 x가 없다. 따라서 전사(Surjective)가 아니다(만약 f: ℝ → ℝ이었다면 전단사!).',
        ],
        answer: '(1) R은 동치 관계이며 동치류는 {[0], [1], [2], [3]}  (2) f는 단사(O), 전사(X)',
      },
    ],
    codeExample: {
      title: '확장 유클리드 호제법, 모듈러 역원 & 선형 합동식 해법 (Python)',
      language: 'python',
      code: `from typing import Tuple, List

def extended_gcd(a: int, b: int) -> Tuple[int, int, int]:
    """(g, s, t) 반환: g = gcd(a, b) 이고 s*a + t*b = g"""
    if b == 0:
        return (a, 1, 0)
    g, s1, t1 = extended_gcd(b, a % b)
    # g = s1*b + t1*(a - (a//b)*b) = t1*a + (s1 - (a//b)*t1)*b
    s = t1
    t = s1 - (a // b) * t1
    return (g, s, t)

def mod_inverse(a: int, m: int) -> int:
    """a * x ≡ 1 (mod m)의 유일해 x ∈ [0, m-1] 반환"""
    g, s, _ = extended_gcd(a, m)
    if g != 1:
        raise ValueError(f"Inverse does not exist: gcd({a}, {m}) = {g}")
    return s % m  # Python의 %는 음수도 자동으로 [0, m-1] 정규화

def solve_linear_congruence(a: int, b: int, m: int) -> List[int]:
    """a * x ≡ b (mod m)의 모든 해 x ∈ [0, m-1] 반환"""
    g, s, _ = extended_gcd(a, m)
    if b % g != 0:
        return []  # gcd(a, m)이 b를 나누지 못하면 해 없음
    a_red, b_red, m_red = a // g, b // g, m // g
    inv = mod_inverse(a_red, m_red)
    x0 = (inv * b_red) % m_red
    # mod m 기준으로는 총 g개의 해: x0 + k * (m / g)
    return sorted((x0 + k * m_red) % m for k in range(g))

# 실행 검증
g, s, t = extended_gcd(43, 17)
print(f"gcd(43, 17) = {g}, Bezout: {s}*43 + {t}*17 = {s*43 + t*17}")
print("17^-1 mod 43 =", mod_inverse(17, 43))
print("14x ≡ 6 (mod 22) solutions:", solve_linear_congruence(14, 6, 22))`,
      walkthrough: [
        'extended_gcd는 재귀 호출 반환값 (g, s₁, t₁)에 a mod b = a - ⌊a/b⌋·b를 대입해 베주 계수 (s, t)를 O(log b) 시간에 역산합니다.',
        'mod_inverse는 gcd(a, m) == 1일 때만 역원이 존재함을 검사하고, s % m으로 항상 [0, m-1] 범위의 표준 나머지를 반환합니다.',
        'solve_linear_congruence는 일반 합동식 ax ≡ b (mod m)에서 g = gcd(a, m)이 b를 나눌 때만 해가 존재하며, 정확히 g개의 해가 mod m 상에 존재함을 구현합니다.',
        '예시 14x ≡ 6 (mod 22)는 gcd(14, 22) = 2가 6을 나누므로 7x ≡ 3 (mod 11)로 축약된 뒤 mod 22에서 [2, 13] 두 해를 산출합니다.',
      ],
    },
    pitfalls: [
      '합동식에서 공약수를 함부로 약분하는 실수: ac ≡ bc (mod m)일 때 a ≡ b (mod m)이 성립하려면 반드시 gcd(c, m) = 1이어야 합니다. 일반 공식은 a ≡ b (mod m / gcd(c, m))입니다!',
      '음수 나머지(mod) 계산 오류: C++의 -17 % 5는 -2를 주지만, EECS 203 수학의 (-17) mod 5는 나눗셈 정리에 따라 항상 0 ≤ r < m이므로 3입니다.',
      '함수의 전사/단사를 따질 때 정의역과 공역을 무시하는 실수: 같은 식 f(x) = x²이라도 f: ℝ → ℝ(둘 다 X), f: ℤ≥0 → ℤ≥0(단사 O, 전사 X), f: ℝ≥0 → ℝ≥0(전단사 O)로 결과가 완전히 달라집니다.',
      '∅와 {∅} 혼동: ∅ ∈ {∅}와 ∅ ⊆ {∅}는 모두 참이지만, {∅} ∈ {∅}는 거짓이고 {∅} ⊆ {∅}는 참입니다.',
    ],
    practiceTask:
      '선형 합동식 14x ≡ 6 (mod 22)의 모든 해 x ∈ {0, 1, …, 21}을 손으로 단계별 계산하고, 검산까지 완료하시오.',
    practiceHint:
      '먼저 g = gcd(14, 22)를 구해 g가 6을 나누는지 확인하세요. 그다음 식 전체(계수, 우변, 법 m 모두!)를 g로 나누어 서로소인 합동식으로 만든 뒤 모듈러 역원을 곱하고, 마지막에 원래 법 22로 해를 확장합니다.',
    practiceSolution: `1. 최대공약수 확인: gcd(14, 22) = 2.
   2 | 6 이므로 해가 존재하며, mod 22 기준 정확히 2개의 해가 존재한다.

2. 합동식 축약 (양변과 법 22를 모두 2로 나눔):
   7x ≡ 3 (mod 11)

3. 7의 mod 11 역원 구하기 (확장 유클리드 호제법):
   11 = 1·7 + 4
    7 = 1·4 + 3
    4 = 1·3 + 1
   역대입: 1 = 4 - 3 = 4 - (7 - 4) = 2·4 - 7 = 2·(11 - 7) - 7 = 2·11 - 3·7.
   따라서 7⁻¹ ≡ -3 ≡ 8 (mod 11). (검산: 7 × 8 = 56 = 5·11 + 1)

4. 축약된 합동식 풀이:
   양변에 8을 곱하면 x ≡ 8 · 3 = 24 ≡ 2 (mod 11).

5. 원래 법 mod 22로 확장 (x = 2 + 11k):
   k = 0 ⇒ x = 2
   k = 1 ⇒ x = 13

6. 최종 검산:
   - x = 2:  14(2) = 28 = 1·22 + 6 ≡ 6 (mod 22) (O)
   - x = 13: 14(13) = 182 = 8·22 + 6 ≡ 6 (mod 22) (O)
   정답: x ≡ 2 또는 x ≡ 13 (mod 22)`,
    quizzes: [
      {
        question: '집합 A = {∅, {∅}}일 때, 다음 중 거짓(False)인 명제는?',
        options: ['|P(A)| = 4', '∅ ∈ A', '{∅} ⊆ A', '{{∅}} ∈ A'],
        answerIndex: 3,
        explanation:
          'A의 원소는 ∅와 {∅} 두 개이므로 |A| = 2이고 |P(A)| = 2² = 4입니다. ∅ ∈ A이므로 {∅} ⊆ A도 참입니다. 그러나 {{∅}}는 A의 부분집합({{∅}} ⊆ A)일 뿐 원소({{∅}} ∈ A)는 아닙니다.',
      },
      {
        question: '집합 A = {1, 2, 3} 위의 관계 R = {(1, 1), (2, 2), (3, 3)}에 대한 올바른 설명은?',
        options: [
          '대칭적이지만 반대칭적은 아니다.',
          '반대칭적이지만 대칭적은 아니다.',
          '동치 관계이면서 동시에 부분 순서(Poset)이다.',
          '추이성이 성립하지 않는다.',
        ],
        answerIndex: 2,
        explanation:
          '항등 관계는 반사·대칭·반대칭·추이를 모두 만족합니다(서로 다른 a ≠ b 쌍이 없으므로 대칭·반대칭·추이가 모두 자명하게 성립). 따라서 동치 관계이자 동시에 부분 순서입니다.',
      },
      {
        question: '합동식 6x ≡ 12 (mod 18)에 대한 해의 개수와 해집합(mod 18 기준)으로 옳은 것은?',
        options: [
          '해가 없다 (gcd(6, 18) ≠ 1이므로)',
          '유일해 x = 2',
          '해 3개: x ∈ {2, 8, 14}',
          '해 6개: x ∈ {2, 5, 8, 11, 14, 17}',
        ],
        answerIndex: 3,
        explanation:
          'g = gcd(6, 18) = 6이고 6 | 12이므로 해가 정확히 6개 존재합니다. 전체를 6으로 나누면 x ≡ 2 (mod 3)이 되어 mod 18 범위에서 2, 5, 8, 11, 14, 17 총 6개입니다.',
      },
      {
        question: '다음 무한 집합 중 비가산(Uncountable) 집합은?',
        options: [
          '정수 집합 ℤ',
          '유리수 집합 ℚ',
          '유한 길이 이진 문자열 전체 집합 {0, 1}*',
          '자연수의 멱집합 P(ℕ)',
        ],
        answerIndex: 3,
        explanation:
          'ℤ, ℚ, 그리고 유한 길이 이진 문자열 {0, 1}*은 모두 길이순·대각선순으로 나열 가능하므로 가산 무한입니다. 반면 P(ℕ)은 무한 길이 이진 수열 전체와 일대일 대응하며 칸토어 정리에 의해 비가산입니다.',
      },
    ],
    resources: [
      {
        label: 'CP-Algorithms — 유클리드 & 확장 유클리드 알고리즘',
        url: 'https://cp-algorithms.com/algebra/extended-euclid-algorithm.html',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J Mathematics for CS — Number Theory & Relations',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
    ],
  },

  // ===================== um-203-4: Counting, PHP & Discrete Probability =====================
  'um-203-4': {
    summary:
      '경우의 수(Combinatorics)와 이산 확률은 EECS 203 후반부(Exam 3 / Final)의 핵심이자, 알고리즘 평균 시간복잡도 분석(EECS 281)과 머신러닝 확률 모델(EECS 445, STATS 250)의 기초 체력입니다. 단순 공식 암기가 아니라 "중복 없이, 빠짐없이 세는 구조(Bijective Counting)"와 중복조합(Stars & Bars), 포함-배제 원리(PIE), 비둘기집 원리(PHP), 그리고 베이즈 정리와 기댓값의 선형성(Linearity of Expectation)을 자유자재로 조합해 복잡한 문제를 푸는 능력을 기릅니다.',
    sections: [
      {
        heading: '1. 순열·조합과 조합론적 증명(Combinatorial Proofs)',
        body: [
          '조합론의 출발점은 곱의 법칙(독립된 단계를 연달아 수행)과 합의 법칙(서로 배타적인 경우를 합산)입니다. 서로 다른 n개에서 r개를 뽑을 때, 순서를 구분하면 순열 P(n, r) = n! / (n-r)!이고, 순서를 무시하면 r!만큼 중복을 나누어 조합 C(n, r) = n! / (r!(n-r)!)이 됩니다.',
          'EECS 203에서 사랑받는 조합론적 증명(Double Counting / Story Proof)은 복잡한 대수식 대신 "같은 대상을 두 가지 다른 이야기로 세면 두 식이 같을 수밖에 없다"는 논리로 항등식을 증명합니다. 예를 들어 파스칼의 항등식 C(n, r) = C(n-1, r-1) + C(n-1, r)은 n명 중 r명 팀을 뽑을 때 특정 인물 Alice가 포함되는 경우와 포함되지 않는 경우로 나누어 세면 한 줄로 증명됩니다.',
        ],
        bullets: [
          '이항 정리(Binomial Theorem): (x + y)ⁿ = Σ_{k=0}^{n} C(n, k) x^{n-k} y^k',
          '파스칼 항등식: C(n, r) = C(n - 1, r - 1) + C(n - 1, r)',
          '방데르몽드 항등식(Vandermonde): C(m + n, r) = Σ_{k=0}^{r} C(m, k) C(n, r - k)',
          '같은 것이 있는 순열(다항 계수): n개 중 종류별 개수가 n₁, …, nₖ이면 n! / (n₁! n₂! … nₖ!)',
        ],
      },
      {
        heading: '2. 중복조합(Stars & Bars)과 포함-배제 원리(PIE)',
        body: [
          '서로 다른 n종류의 물건에서 중복을 허용해 순서 없이 r개를 고르는 문제는, 방정식 x₁ + x₂ + … + xₙ = r의 음이 아닌 정수해 개수와 완전히 같습니다. 이를 구슬(Stars) r개와 칸막이(Bars) n-1개를 일렬로 배열하는 모델(Stars & Bars)로 치환하면 공식이 즉시 C(r + n - 1, n - 1) = C(r + n - 1, r)로 도출됩니다.',
          '만약 xᵢ ≥ cᵢ 같은 하한(Lower Bound) 제약이 있으면 미리 구슬을 cᵢ개씩 나눠주고 남은 구슬로 Stars & Bars를 쓰면 됩니다. 반면 xᵢ ≤ uᵢ 같은 상한(Upper Bound) 제약이 걸리면 "전체 경우 - (적어도 하나가 상한을 초과하는 경우)"로 전환하여 포함-배제 원리(PIE)를 결합해야 합니다. 이 Stars & Bars + PIE 조합은 EECS 203 Exam 2/3 최빈출 문제입니다.',
        ],
        bullets: [
          'Stars & Bars 기본 공식: x₁ + … + xₙ = r (xᵢ ≥ 0) 해의 개수 = C(n + r - 1, r)',
          '양의 정수해 변형(xᵢ ≥ 1): 미리 1씩 배정해 합을 r - n으로 줄이면 C(r - 1, n - 1)',
          '포함-배제 원리(PIE): |A₁ ∪ … ∪ Aₙ| = Σ|Aᵢ| - Σ|Aᵢ∩Aⱼ| + Σ|Aᵢ∩Aⱼ∩Aₖ| - … + (-1)^{n-1}|A₁∩…∩Aₙ|',
          '교란 순열(Derangements Dₙ): n명 중 아무도 자기 모자를 못 쓰는 경우 = n! · Σ_{k=0}^{n} (-1)^k / k!',
        ],
      },
      {
        heading: '3. 비둘기집 원리(Pigeonhole Principle)와 일반화',
        body: [
          '비둘기집 원리(PHP)는 "N마리의 비둘기를 k개의 집에 넣을 때, N > k이면 최소 2마리가 들어간 집이 존재한다"는 단순하지만 엄청나게 강력한 존재성 증명 도구입니다. 일반화 비둘기집 원리(Generalized PHP)는 어떤 집에는 반드시 최소 ⌈N / k⌉마리의 비둘기가 들어가야 한다고 말해줍니다.',
          'PHP 증명에서 채점자가 보는 핵심은 "무엇이 비둘기(Pigeons)이고, 무엇이 집(Holes)이며, 어떤 규칙으로 비둘기를 집에 배정하는가"를 명시적으로 정의하는 것입니다. 특히 정수론과 결합해 "mod m 나머지 클래스"를 집으로 잡거나, 기하 문제에서 도형을 작은 영역들로 분할해 집으로 잡는 패턴을 꼭 익혀야 합니다.',
        ],
        bullets: [
          '일반화 PHP: N개 객체를 k개 상자에 배정하면 최소 ⌈N / k⌉개를 담은 상자가 반드시 존재',
          '최소 보장 개수 역산: 적어도 m개가 같은 상자에 들어가도록 보장하는 최소 N = k(m - 1) + 1',
          '비둘기집 증명 3요소: (1) Pigeons 수 N 명시, (2) Holes 수 k와 배정 규칙 명시, (3) ⌈N/k⌉ 계산으로 결론 도출',
        ],
      },
      {
        heading: '4. 이산 확률, 베이즈 정리와 기댓값의 선형성',
        body: [
          '조건부 확률 P(A | B) = P(A ∩ B) / P(B)는 사건 B가 이미 일어났다는 정보를 알았을 때 표본공간을 B로 축소해 A의 확률을 다시 재는 것입니다. 두 사건이 독립(Independent)이라는 것은 P(A ∩ B) = P(A)P(B)를 뜻하며, 이는 서로소(Mutually Exclusive, P(A ∩ B) = 0)와 완전히 다른 개념입니다. 오히려 확률이 0보다 큰 두 배반 사건은 하나가 일어나면 다른 하나가 절대 못 일어나므로 강하게 종속적입니다.',
          '베이즈 정리(Bayes\' Theorem)는 검사 결과 같은 관측 데이터(+)로부터 원인(질병 D)의 사후 확률 P(D | +)를 역추적합니다. 한편 확률변수 X의 기댓값 E[X]에서 가장 강력한 무기는 기댓값의 선형성(Linearity of Expectation)입니다: E[X₁ + X₂ + … + Xₙ] = E[X₁] + … + E[Xₙ]. 놀랍게도 이 법칙은 Xᵢ들이 서로 독립이 아니어도 항상 성립하므로, 지시 확률변수(Indicator Random Variable, 0 또는 1)로 쪼개면 엄청나게 복잡한 기댓값도 단 몇 줄로 풀립니다.',
        ],
        bullets: [
          '베이즈 정리: P(A | B) = P(B | A)P(A) / [P(B | A)P(A) + P(B | Ā)P(Ā)]',
          '기댓값의 선형성: E[aX + bY + c] = aE[X] + bE[Y] + c (X, Y의 독립성 불필요!)',
          '지시 변수 트릭: Iᵢ ∈ {0, 1}이면 E[Iᵢ] = P(사건 i 발생), 총 발생 횟수 X = ΣIᵢ ⇒ E[X] = ΣP(사건 i)',
          '분산 공식: Var(X) = E[X²] - (E[X])²; 독립일 때만 Var(X + Y) = Var(X) + Var(Y) 및 E[XY] = E[X]E[Y]',
        ],
      },
    ],
    comparisonTable: {
      title: '경우의 수 4대 선택 모델 + 제약 해법 한눈에 보기',
      headers: ['모델', '순서 구분', '중복 허용', '공식', '직관적 예시'],
      rows: [
        ['중복 순열', 'O (구분)', 'O (허용)', 'nʳ', '길이 r인 알파벳 비밀번호 생성 (26ʳ)'],
        ['순열 (Permutation)', 'O (구분)', 'X (불가)', 'P(n, r) = n! / (n - r)!', 'n명 중 금·은·동메달 수상자 배치'],
        ['조합 (Combination)', 'X (무시)', 'X (불가)', 'C(n, r) = n! / (r!(n - r)!)', '52장 카드 중 5장 포커 패 선택'],
        ['중복 조합 (Stars & Bars)', 'X (무시)', 'O (허용)', 'C(n + r - 1, r)', 'n종류 도넛 중 총 r개 고르기 (x₁+…+xₙ=r)'],
        ['상한 제약 조합 (S&B + PIE)', 'X (무시)', '상한 ≤ uᵢ', '전체 - Σ(1개 초과) + Σ(2개 초과) - …', 'x₁+x₂+x₃=15 (각 xᵢ ≤ 7)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Stars & Bars + PIE — 상한 제약 방정식 해의 개수',
        problem:
          '방정식 x₁ + x₂ + x₃ = 15의 음이 아닌 정수해(xᵢ ≥ 0) 중 모든 i ∈ {1, 2, 3}에 대해 xᵢ ≤ 7을 만족하는 해의 개수를 구하시오.',
        steps: [
          '[전체 해 개수] 상한 제약이 없을 때 Stars & Bars 공식으로 C(15 + 3 - 1, 3 - 1) = C(17, 2) = (17 × 16) / 2 = 136개이다.',
          '[위반 사건 정의] 사건 Aᵢ를 "xᵢ ≥ 8인 해의 집합"이라 두자. 구하려는 답은 |Total| - |A₁ ∪ A₂ ∪ A₃|이다.',
          '[1개 위반 |Aᵢ|] x₁ ≥ 8이라 하면 y₁ = x₁ - 8 ≥ 0으로 치환해 y₁ + x₂ + x₃ = 7의 음이 아닌 정수해를 센다. Stars & Bars로 C(7 + 3 - 1, 2) = C(9, 2) = 36개. 대칭성에 의해 |A₁| = |A₂| = |A₃| = 36이므로 합은 3 × 36 = 108.',
          '[2개 이상 위반 |Aᵢ ∩ Aⱼ|] 두 변수가 모두 8 이상이면 합이 최소 16이 되어 총합 15를 초과한다! 따라서 |Aᵢ ∩ Aⱼ| = 0이고 |A₁ ∩ A₂ ∩ A₃| = 0이다.',
          '[PIE 적용] 136 - 108 + 0 - 0 = 28개이다.',
        ],
        answer: '총 28개의 해 (136 - 3 × 36 = 28)',
      },
      {
        title: '예제 2: 베이즈 정리 — 희귀 질병 진단 검사의 역설',
        problem:
          '전체 인구의 1%가 감염된 질병 D에 대해, 감염자를 양성으로 판정할 확률(민감도)은 95%, 비감염자를 잘못 양성으로 판정할 확률(위양성률)은 5%이다. 임의의 한 사람이 양성(+) 판정을 받았을 때 실제로 질병에 걸렸을 확률 P(D | +)를 구하시오.',
        steps: [
          '주어진 확률 정리: P(D) = 0.01, P(D̄) = 0.99, P(+ | D) = 0.95, P(+ | D̄) = 0.05.',
          '전체 확률의 법칙(Law of Total Probability)으로 전체 양성 확률 P(+)를 계산한다: P(+) = P(+ | D)P(D) + P(+ | D̄)P(D̄).',
          '수치 대입: P(+) = (0.95 × 0.01) + (0.05 × 0.99) = 0.0095 + 0.0495 = 0.0590.',
          '베이즈 정리 적용: P(D | +) = P(+ | D)P(D) / P(+) = 0.0095 / 0.0590 = 95 / 590 = 19 / 118 ≈ 0.1610 (16.1%).',
          '직관 해석: 검사 정확도가 95%라도 질병 자체가 희귀(1%)하므로 비감염자 99% 중 5%에서 쏟아지는 위양성이 진양성보다 5배 이상 많아 사후 확률은 16.1%에 불과하다.',
        ],
        answer: 'P(D | +) = 19 / 118 ≈ 16.10%',
      },
    ],
    codeExample: {
      title: 'Stars & Bars + PIE 완전탐색 검증 & 모자 섞기(기댓값 선형성) 시뮬레이션',
      language: 'python',
      code: `import math
import random

# 1. x1 + x2 + x3 = 15 (0 <= xi <= 7) 완전탐색 vs PIE 공식 검증
brute = [
    (x1, x2, 15 - x1 - x2)
    for x1 in range(8)
    for x2 in range(8)
    if 0 <= 15 - x1 - x2 <= 7
]
pie_formula = math.comb(17, 2) - 3 * math.comb(9, 2)
assert len(brute) == pie_formula == 28
print(f"Bounded Stars & Bars verified: {len(brute)} solutions")

# 2. 기댓값의 선형성: n명의 모자를 무작위로 나눠줄 때 자기 모자를 받는 사람 수의 기댓값
#    I_i = (i번째 사람이 자기 모자를 받으면 1, 아니면 0)
#    각 사람마다 P(I_i = 1) = 1/n  =>  E[X] = sum(1/n) = 1 (n과 무관하게 항상 1!)
def simulate_hat_check(n: int, trials: int = 50_000) -> float:
    hats = list(range(n))
    total_matches = 0
    for _ in range(trials):
        random.shuffle(hats)
        total_matches += sum(1 for i, h in enumerate(hats) if i == h)
    return total_matches / trials

for n in [5, 20, 100]:
    est = simulate_hat_check(n, trials=20_000)
    print(f"n = {n:3d} -> simulated E[matches] = {est:.3f} (exact = 1.000)")`,
      walkthrough: [
        '첫 번째 블록은 예제 1의 방정식을 0..7 범위에서 전수 탐색한 결과와 math.comb로 계산한 PIE 공식이 정확히 28로 일치함을 검증합니다.',
        '모자 섞기 문제(Hat-Check Problem)에서 각 사람이 자기 모자를 받을 사건들은 서로 강하게 종속적(한 명이 뺏어가면 다른 사람 확률 변화)입니다.',
        '그럼에도 지시 확률변수 Iᵢ와 기댓값의 선형성을 쓰면 E[∑Iᵢ] = ∑E[Iᵢ] = n · (1/n) = 1로 n이 5든 100만이든 기댓값이 항상 1임을 시뮬레이션으로 확인합니다.',
        'EECS 203 확률 문제에서 종속 사건들의 합의 기댓값을 묻는다면 99% 확률로 지시 변수 + 선형성 트릭을 쓰는 문제입니다.',
      ],
    },
    pitfalls: [
      '포커 패 등에서 단계적 곱셈으로 중복 카운팅하는 실수: "투 페어(Two Pair)"를 셀 때 C(13,1)C(4,2) × C(12,1)C(4,2)로 곱하면 (에이스 페어, 킹 페어)와 (킹 페어, 에이스 페어)를 두 번 세게 됩니다. 반드시 C(13,2)로 두 숫자를 한 번에 고르거나 2!로 나누어야 합니다.',
      '배반 사건(Mutually Exclusive)과 독립 사건(Independent)의 혼동: P(A)>0, P(B)>0인 두 사건이 배반(A∩B=∅)이면 절대 독립일 수 없습니다.',
      '기댓값의 선형성에 독립 조건이 필요하다고 착각하는 실수: E[X+Y] = E[X] + E[Y]는 독립 여부와 무관하게 무조건 성립합니다. 독립이 필요한 것은 곱의 기댓값 E[XY] = E[X]E[Y]와 분산의 합 Var(X+Y) = Var(X) + Var(Y)입니다.',
      '비둘기집 원리에서 최악의 경우(Worst Case) 대신 운 좋은 경우를 계산하는 실수: "최소 몇 개를 뽑아야 보장되는가?"는 항상 최악의 상황(모든 집을 m-1개씩 채운 직후 +1)으로 계산해야 합니다.',
    ],
    practiceTask:
      '비둘기집 원리(PHP)를 사용하여 다음 정리를 증명하시오: "집합 {1, 2, …, 2n}에서 임의로 n + 1개의 서로 다른 정수를 고르면, 그중에는 반드시 한 수가 다른 수를 나누는(a | b) 쌍이 존재한다."',
    practiceHint:
      '모든 양의 정수는 유일하게 2^k · m (k ≥ 0, m은 홀수) 형태로 쓸 수 있습니다. {1, 2, …, 2n} 안에 가능한 홀수 부분 m이 정확히 몇 개인지를 세어 그것을 "비둘기집(Holes)"으로 정의하세요!',
    practiceSolution: `증명 (비둘기집 원리):
1. 모든 양의 정수 x ∈ {1, 2, …, 2n}은 2로 나눌 수 있을 만큼 모두 나누어 x = 2^k · m (k ≥ 0, m은 홀수) 형태로 유일하게 표현할 수 있다.
2. 이때 홀수 부분 m은 반드시 집합 {1, 3, 5, …, 2n - 1}에 속한다.
3. [집(Holes) 정의] 가능한 홀수 m의 개수는 정확히 n개이므로, 각 홀수 m에 대응하는 n개의 비둘기집을 만든다.
4. [비둘기(Pigeons) 정의] 우리가 선택한 n + 1개의 정수를 각각 자신의 홀수 부분 m에 해당하는 집에 배정한다.
5. 비둘기가 n + 1마리, 집이 n개이므로 비둘기집 원리에 의해 같은 홀수 m을 공유하는 서로 다른 두 수 a, b가 반드시 존재한다.
   즉 a = 2^i · m, b = 2^j · m (i ≠ j)이다.
6. 일반성을 잃지 않고 i < j라 하면 b = 2^(j-i) · a 이고 j - i ≥ 1이므로 a | b가 성립한다. (Q.E.D.)`,
    quizzes: [
      {
        question: '방정식 x₁ + x₂ + x₃ + x₄ = 12의 양의 정수해(모든 xᵢ ≥ 1)의 개수는?',
        options: ['C(15, 3) = 455', 'C(11, 3) = 165', 'C(12, 4) = 495', 'C(11, 4) = 330'],
        answerIndex: 1,
        explanation:
          '각 변수에 미리 1씩 배정해 yᵢ = xᵢ - 1 ≥ 0으로 치환하면 y₁ + y₂ + y₃ + y₄ = 8이 됩니다. Stars & Bars 공식으로 C(8 + 4 - 1, 4 - 1) = C(11, 3) = (11×10×9)/6 = 165입니다.',
      },
      {
        question: '빨강, 파랑, 초록, 노랑 4가지 색 양말이 섞여 있는 상자에서 보지 않고 양말을 꺼낼 때, 같은 색 양말이 최소 5짝이 되도록 보장하려면 최소 몇 짝을 꺼내야 하는가?',
        options: ['16짝', '17짝', '20짝', '21짝'],
        answerIndex: 1,
        explanation:
          '일반화 PHP 역산 공식 k(m - 1) + 1에서 집(색상) k = 4, 목표 개수 m = 5이므로 최악의 경우 4색을 각각 4짝씩(16짝) 뽑고 1짝을 더 뽑은 4 × 4 + 1 = 17짝이 최소 보장 개수입니다.',
      },
      {
        question: '공정한 동전을 10번 던질 때, 연속된 두 번이 모두 앞면(HH)으로 나오는 횟수의 기댓값은? (예: HHH는 HH가 2번 나온 것으로 센다)',
        options: ['2.00', '2.25', '2.50', '5.00'],
        answerIndex: 1,
        explanation:
          '연속된 쌍의 위치는 (1,2), (2,3), …, (9,10) 총 9개입니다. 각 위치 i에 지시 변수 Iᵢ를 두면 E[Iᵢ] = P(HH) = 1/4입니다. 서로 겹쳐 종속적이지만 기댓값의 선형성에 의해 E[X] = 9 × (1/4) = 2.25입니다.',
      },
      {
        question: '확률이 모두 0보다 큰 두 사건 A, B에 대한 다음 설명 중 항상 옳은 것은?',
        options: [
          'A와 B가 서로소(Mutually Exclusive)이면 반드시 독립이다.',
          'A와 B가 독립이면 반드시 서로소이다.',
          'A와 B가 독립이면 E[I_A · I_B] = P(A)P(B)가 성립한다.',
          'A와 B가 종속이면 E[I_A + I_B] ≠ P(A) + P(B)이다.',
        ],
        answerIndex: 2,
        explanation:
          '지시 변수의 곱 I_A·I_B는 A∩B가 일어날 때만 1이므로 기댓값이 P(A∩B)이고, 독립일 때 P(A)P(B)와 같습니다. 보기 1·2는 반대로 틀렸고, 보기 4는 기댓값의 선형성이 종속 여부와 무관하게 성립하므로 거짓입니다.',
      },
    ],
    resources: [
      {
        label: 'Khan Academy — 순열·조합 및 확률',
        url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:prob-comb',
        type: 'practice',
      },
      {
        label: 'MIT 6.042J Mathematics for CS — Counting & Probability',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
    ],
  },

  // ===================== um-203-5: Graphs & Trees =====================
  'um-203-5': {
    summary:
      '그래프 이론과 트리는 네트워크 라우팅, 소셜 그래프, 컴파일러 의존성 해석, 그리고 EECS 281의 핵심인 BFS/DFS·최단경로·최소 신장 트리(MST) 알고리즘의 수학적 언어입니다. UMich EECS 203 기말고사에서는 악수 정리(Handshaking Lemma), 이분 그래프와 홀수 사이클 동치성, 그래프 동형(Isomorphism) 판별, 오일러/해밀턴 경로 조건, 평면 그래프 오일러 공식(v - e + f = 2), 그리고 트리의 동치 정의와 정점-간선 관계(|E| = |V| - 1)가 집중 출제됩니다.',
    sections: [
      {
        heading: '1. 그래프 기초, 악수 정리(Handshaking Lemma)와 특수 그래프',
        body: [
          '단순 무방향 그래프(Simple Undirected Graph) G = (V, E)는 정점 집합 V와 서로 다른 두 정점을 잇는 간선 집합 E로 구성됩니다(자기 루프와 다중 간선 없음). 정점 v의 차수 deg(v)는 v에 연결된 간선 수입니다. 모든 간선은 정확히 두 정점의 차수에 1씩 기여하므로, 전체 차수의 합은 간선 수의 2배(∑deg(v) = 2|E|)가 됩니다. 이것이 악수 정리(Handshaking Lemma)입니다.',
          '악수 정리에서 즉시 따라 나오는 강력한 따름정리는 "어떤 무방향 그래프에서도 차수가 홀수인 정점의 개수는 반드시 짝수이다"라는 사실입니다. 따라서 "차수가 모두 3인 정점 9개로 이루어진 단순 그래프가 존재하는가?"라는 시험 질문은 3 × 9 = 27이 홀수이므로 2초 만에 불가능하다고 반증할 수 있습니다.',
        ],
        bullets: [
          '악수 정리: Σ_{v ∈ V} deg(v) = 2|E|  (방향 그래프에서는 Σdeg⁺(v) = Σdeg⁻(v) = |E|)',
          '완전 그래프 Kₙ: 모든 정점 쌍이 연결, |E| = n(n - 1) / 2, 모든 차수 = n - 1',
          '사이클 그래프 Cₙ (n≥3): |V| = |E| = n, 모든 차수 = 2  /  n-차원 하이퍼큐브 Qₙ: |V| = 2ⁿ, 모든 차수 = n, |E| = n·2ⁿ⁻¹',
          '완전 이분 그래프 K_{m,n}: |V| = m + n, |E| = m · n',
        ],
      },
      {
        heading: '2. 이분 그래프(Bipartite), 채색(Coloring)과 동형(Isomorphism)',
        body: [
          '정점 집합 V를 두 개의 서로소 집합 V₁, V₂로 분할하여 모든 간선이 V₁과 V₂ 사이만 연결하도록 할 수 있으면 이분 그래프(Bipartite Graph)라 합니다. 이는 정점을 2가지 색으로 인접 정점이 다른 색이 되게 칠할 수 있는 것(2-Colorable, 채색수 χ(G) ≤ 2)과 완전히 동치이며, 가장 유명한 필요충분조건은 "그래프에 홀수 길이의 사이클(Odd Cycle)이 존재하지 않는다"입니다.',
          '두 그래프 G₁과 G₂가 동형(Isomorphic, G₁ ≅ G₂)이라는 것은 정점 이름을 바꾸어 똑같은 인접 구조를 만들 수 있는 전단사 f: V₁ → V₂가 존재함(u~v ⇔ f(u)~f(v))을 뜻합니다. 시험에서 동형임을 증명하려면 반드시 구체적인 전단사 f를 명시해야 하며, 비동형(Not Isomorphic)임을 보이려면 정점 수, 간선 수, 차수 수열(Degree Sequence), 특정 길이 사이클 개수(예: 삼각형 개수), 연결 컴포넌트 수 같은 "그래프 불변량(Invariants)" 중 하나가 다름을 지적하면 됩니다.',
        ],
        bullets: [
          '이분 그래프 3중 동치: 이분 그래프 ⇔ 2-채색 가능(χ(G) ≤ 2) ⇔ 홀수 길이 사이클(C₃, C₅, …) 없음',
          '하이퍼큐브 Qₙ은 항상 이분 그래프 (비트 1의 개수가 짝수인 정점과 홀수인 정점으로 분할)',
          '동형 불변량 주의: 불변량이 같아도 동형이 아닐 수 있음! (반례: C₆ vs K₃ ∪ K₃는 둘 다 정점 6, 간선 6, 모든 차수 2이지만 비동형)',
        ],
      },
      {
        heading: '3. 오일러(Euler) vs 해밀턴(Hamilton) 경로와 회로',
        body: [
          '오일러 회로(Euler Circuit)는 그래프의 모든 "간선(Edge)"을 정확히 한 번씩 지나 출발점으로 돌아오는 닫힌 경로이며, 오일러 경로(Euler Path)는 출발점과 도착점이 달라도 되는 열린 경로입니다. 연결 그래프(고립 정점 제외)에서 오일러 회로는 "모든 정점의 차수가 짝수"일 때, 오일러 경로는 "홀수 차수 정점이 정확히 0개 또는 2개"일 때 존재한다는 완벽한 필요충분조건이 알려져 있어 다항 시간 O(|V|+|E|)에 판별할 수 있습니다.',
          '반면 해밀턴 회로(Hamilton Circuit)는 모든 "정점(Vertex)"을 정확히 한 번씩 방문하고 출발점으로 돌아오는 사이클입니다. 겉보기엔 비슷하지만 해밀턴 회로는 간단한 필요충분조건이 존재하지 않으며(NP-Complete 문제 — EECS 376 핵심 주제!), 대신 디랙 정리(Dirac\'s Theorem: n ≥ 3이고 모든 정점 deg(v) ≥ n/2이면 존재)나 오어 정리(Ore\'s Theorem) 같은 충분조건만 활용하거나, 차수 2 정점의 필수 간선과 절단 정점 분석으로 비존재를 증명합니다.',
        ],
        bullets: [
          '오일러 회로 필요충분조건(연결 그래프): 모든 정점의 차수가 짝수 (홀수 차수 정점 0개)',
          '오일러 경로 필요충분조건(연결 그래프): 홀수 차수 정점이 0개 또는 2개 (2개면 그 둘이 시작/끝점)',
          '디랙 정리(해밀턴 회로 충분조건): |V| = n ≥ 3이고 ∀v, deg(v) ≥ n / 2 이면 해밀턴 회로 존재 (역은 성립 안 함! 예: C₆)',
        ],
      },
      {
        heading: '4. 트리(Trees)의 동치 성질과 평면 그래프(Planar Graphs)',
        body: [
          '트리(Tree)는 "연결되어 있고 사이클이 없는 무방향 그래프(Connected Acyclic Graph)"입니다. 정점이 n개인 그래프 T에 대해 다음 네 가지 성질 중 아무거나 두 가지를 만족하면 나머지 모두를 만족하는 트리가 됩니다: (1) 연결 그래프이다, (2) 사이클이 없다, (3) 간선 수가 |E| = n - 1이다, (4) 임의의 두 정점 사이에 유일한 단순 경로가 존재한다. 트리 여러 개가 모인 비연결 비순환 그래프를 포레스트(Forest)라 하며, c개의 연결 컴포넌트를 가진 n정점 포레스트는 정확히 n - c개의 간선을 갖습니다.',
          '평면 그래프(Planar Graph)는 간선들이 서로 교차하지 않도록 평면에 그릴 수 있는 그래프입니다. 연결 평면 그래프에서는 오일러 공식 v - e + f = 2 (v: 정점, e: 간선, f: 무한 바깥 영역을 포함한 면의 수)가 성립합니다. 이를 이용하면 단순 평면 그래프(v ≥ 3)는 항상 e ≤ 3v - 6을 만족하고, 삼각형이 없는(이분) 평면 그래프는 e ≤ 2v - 4를 만족하므로 K₅와 K₃,₃가 평면에 그려질 수 없음을 깔끔하게 증명할 수 있습니다.',
        ],
        bullets: [
          '트리의 핵심 불변식: |E| = |V| - 1 (포레스트는 |E| = |V| - c, c는 컴포넌트 수)',
          '모든 n ≥ 2 정점 트리는 최소 2개의 리프(차수 1 정점)를 가지며, 트리는 항상 이분 그래프(사이클 없음)',
          '평면 그래프 오일러 공식: v - e + f = 2  ⇒  단순 평면 그래프 e ≤ 3v - 6 (삼각형 없으면 e ≤ 2v - 4)',
          '쿠라토프스키 정리(Kuratowski): 그래프가 비평면 ⇔ K₅ 또는 K₃,₃의 세분(Subdivision)을 부분그래프로 포함',
        ],
      },
    ],
    comparisonTable: {
      title: '핵심 그래프 구조 5종 판별 조건 및 알고리즘 난이도 비교',
      headers: ['그래프 개념', '핵심 정의', '필요충분조건 (또는 성질)', '판별 난이도', '대표 성립 / 불성립 예시'],
      rows: [
        ['오일러 회로', '모든 간선을 정확히 1회 순회', '연결 + 모든 정점 차수 짝수', '쉬움 — O(V + E)', 'K₅, C₆ (O) / K₄, Q₃ (X)'],
        ['오일러 경로', '모든 간선을 정확히 1회 통과', '연결 + 홀수 차수 정점 0 또는 2개', '쉬움 — O(V + E)', 'K₂, 경로 Pₙ (O) / K₄ (X)'],
        ['해밀턴 회로', '모든 정점을 정확히 1회 순회', '알려진 단순 필요충분조건 없음', '어려움 — NP-Complete', 'Kₙ(n≥3), Qₙ(n≥2) (O) / K₂,₃ (X)'],
        ['이분 그래프', '간선이 V₁-V₂ 사이만 연결', '홀수 길이 사이클 없음 (2-채색)', '쉬움 — BFS O(V + E)', '트리, C₂ₖ, Qₙ (O) / K₃, C₅ (X)'],
        ['트리 (Tree)', '연결 + 비순환 무방향 그래프', '연결 & |E|=|V|-1 (유일 경로)', '쉬움 — DFS/BFS O(V + E)', 'BST, 신장 트리 (O) / Cₙ (X)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 오일러 공식으로 K₃,₃가 비평면 그래프임을 귀류법으로 증명',
        problem:
          '완전 이분 그래프 K₃,₃가 평면 그래프가 아님을 오일러 공식(v - e + f = 2)과 면의 차수 부등식을 이용해 증명하시오.',
        steps: [
          '[귀류법 가정] K₃,₃가 평면 그래프라고 가정하자. K₃,₃는 연결 그래프이며 정점 수 v = 3 + 3 = 6, 간선 수 e = 3 × 3 = 9이다.',
          '오일러 공식 v - e + f = 2에 v = 6, e = 9를 대입하면 면의 수는 f = 2 - v + e = 2 - 6 + 9 = 5개여야 한다.',
          'K₃,₃는 이분 그래프이므로 홀수 사이클(특히 길이 3인 삼각형)이 존재하지 않는다. 따라서 평면에 그렸을 때 모든 면(무한 영역 포함)의 경계는 최소 4개 이상의 간선으로 둘러싸여야 한다(deg(face) ≥ 4).',
          '각 간선은 최대 2개의 면 경계에 속하므로(면-간선 악수 정리) 4f ≤ Σ deg(face) = 2e 가 성립한다.',
          '여기에 f = 5, e = 9를 대입하면 4(5) ≤ 2(9) ⇒ 20 ≤ 18 이 되어 명백한 모순이다! 따라서 K₃,₃는 비평면 그래프이다.',
        ],
        answer: '4f ≤ 2e에서 20 ≤ 18 모순 도출 → K₃,₃는 비평면(Non-planar) 그래프 (증명 완료)',
      },
      {
        title: '예제 2: 악수 정리 + 트리 간선 공식으로 정점 수 역산하기',
        problem:
          '어떤 트리 T의 모든 내부 정점(리프가 아닌 정점)은 정확히 차수가 3이고, 리프(차수 1 정점)는 정확히 10개이다. 이 트리 T의 전체 정점 수 |V|와 간선 수 |E|를 구하시오.',
        steps: [
          '차수가 3인 내부 정점의 개수를 k라 하자. 리프가 10개이므로 전체 정점 수는 |V| = k + 10이다.',
          'T는 트리이므로 간선 수는 |E| = |V| - 1 = (k + 10) - 1 = k + 9이다.',
          '모든 정점의 차수 합을 두 가지 방식으로 계산한다(악수 정리): Σ deg(v) = 3k + 1 · 10 = 3k + 10.',
          '악수 정리에 의해 Σ deg(v) = 2|E| 이므로 3k + 10 = 2(k + 9) = 2k + 18 방정식을 얻는다.',
          '방정식을 풀면 k = 8이다. 따라서 |V| = 8 + 10 = 18, |E| = 18 - 1 = 17이다. 검산: 3(8) + 1(10) = 34 = 2 × 17 (정확!).',
        ],
        answer: '내부 정점 8개, 총 정점 수 |V| = 18, 간선 수 |E| = 17',
      },
    ],
    codeExample: {
      title: 'BFS 2-채색 이분 그래프 판별기 & 악수 정리 검증 (Python)',
      language: 'python',
      code: `from collections import deque
from typing import Dict, List, Tuple

def verify_handshaking(adj: Dict[int, List[int]]) -> Tuple[int, int]:
    """무방향 인접 리스트에서 Σdeg(v) = 2|E| 검증"""
    deg_sum = sum(len(neighbors) for neighbors in adj.values())
    assert deg_sum % 2 == 0, "Degree sum must be even!"
    return deg_sum, deg_sum // 2

def is_bipartite(adj: Dict[int, List[int]]) -> bool:
    """BFS 2-채색으로 이분 그래프 여부 판별 (홀수 사이클 탐지)"""
    color: Dict[int, int] = {}  # 0 또는 1 배정
    for start in adj:           # 비연결 그래프의 모든 컴포넌트 순회
        if start in color:
            continue
        color[start] = 0
        q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in color:
                    color[v] = 1 - color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False  # 같은 색 인접 -> 홀수 사이클 발견!
    return True

# C4 (짝수 사이클 -> 이분 그래프 O) vs C5 (홀수 사이클 -> 이분 그래프 X)
c4 = {0: [1, 3], 1: [0, 2], 2: [1, 3], 3: [2, 0]}
c5 = {0: [1, 4], 1: [0, 2], 2: [1, 3], 3: [2, 4], 4: [3, 0]}

print("C4 handshaking (deg_sum, |E|):", verify_handshaking(c4), "bipartite:", is_bipartite(c4))
print("C5 handshaking (deg_sum, |E|):", verify_handshaking(c5), "bipartite:", is_bipartite(c5))`,
      walkthrough: [
        'verify_handshaking은 모든 정점의 인접 리스트 길이 합(차수 합)이 항상 짝수이며 간선 수의 2배임을 검증합니다.',
        'is_bipartite는 바깥 for 루프로 모든 미방문 정점을 시작점으로 삼아 비연결 그래프(여러 컴포넌트)에서도 빠짐없이 동작합니다.',
        'BFS로 탐색하며 현재 정점 u와 반대 색(1 - color[u])을 이웃 v에 칠하다가, 이미 같은 색이 칠해진 이웃을 만나면 홀수 사이클이 존재하므로 즉시 False를 반환합니다.',
        '시간복잡도는 모든 정점과 간선을 최대 한 번씩 방문하므로 O(|V| + |E|)이며, EECS 281 그래프 알고리즘의 직결 기초가 됩니다.',
      ],
    },
    pitfalls: [
      '불변량이 일치한다고 해서 동형(Isomorphic)이라고 결론짓는 오류: 정점 수·간선 수·차수 수열이 모두 같아도 비동형일 수 있습니다. 동형 증명은 반드시 구체적 전단사 매핑 f를 써야 합니다.',
      '오일러와 해밀턴을 거꾸로 외우는 실수: "Euler = Edge(둘 다 E로 시작)", "Hamilton = Vertex"로 연결해 절대 헷갈리지 마세요.',
      '평면 그래프 부등식 e ≤ 3v - 6을 K₃,₃에 적용하는 실수: K₃,₃는 v=6, e=9로 9 ≤ 3(6)-6 = 12를 통과해 버립니다! 이분 그래프(삼각형 없음)는 반드시 더 강한 부등식 e ≤ 2v - 4를 써야 모순이 나옵니다.',
      '오일러 회로 판별 시 "연결성" 조건 누락: K₃ 두 개가 떨어져 있는 그래프(K₃ ∪ K₃)는 모든 정점의 차수가 2(짝수)지만 비연결이므로 하나의 오일러 회로가 존재하지 않습니다.',
    ],
    practiceTask:
      '악수 정리와 트리의 간선 공식을 사용하여, "정점이 n ≥ 2개인 모든 트리 T는 차수가 1인 정점(리프)을 최소 2개 이상 가진다"를 귀류법으로 증명하시오.',
    practiceHint:
      '트리는 연결 그래프이고 n ≥ 2이므로 차수가 0인 고립 정점은 존재할 수 없습니다(모든 정점 deg(v) ≥ 1). 리프가 0개이거나 1개뿐이라고 가정한 뒤 전체 차수 합 Σdeg(v)의 하한을 구해 2|E| = 2n - 2와 비교해 보세요!',
    practiceSolution: `증명 (귀류법 + 악수 정리):
1. T는 n ≥ 2개의 정점을 가진 연결 그래프이므로, 차수가 0인 정점은 존재하지 않는다. 즉 모든 정점 v에 대해 deg(v) ≥ 1이다.
2. 귀류법으로 T에 차수가 1인 정점(리프)이 최대 1개뿐이라고 가정하자.
   - 리프가 0개라면: 모든 n개 정점이 deg(v) ≥ 2이므로 Σdeg(v) ≥ 2n.
   - 리프가 1개라면: 1개 정점은 차수 1, 나머지 n - 1개 정점은 deg(v) ≥ 2이므로
     Σdeg(v) ≥ 1 + 2(n - 1) = 2n - 1.
   어느 경우든 Σdeg(v) ≥ 2n - 1 이 성립한다.
3. 그러나 T는 트리이므로 |E| = n - 1이고, 악수 정리에 의해
   Σdeg(v) = 2|E| = 2(n - 1) = 2n - 2 이다.
4. 따라서 2n - 2 = Σdeg(v) ≥ 2n - 1 ⇒ -2 ≥ -1 이라는 모순에 도달한다!
5. 그러므로 n ≥ 2인 모든 트리는 최소 2개의 리프를 가진다. (Q.E.D.)`,
    quizzes: [
      {
        question: '정점이 20개이고 연결 컴포넌트가 4개인 포레스트(사이클이 없는 무방향 그래프)의 간선 수는?',
        options: ['15개', '16개', '19개', '20개'],
        answerIndex: 1,
        explanation:
          '각 연결 컴포넌트가 트리이므로 컴포넌트 i의 간선 수는 nᵢ - 1입니다. 4개 컴포넌트를 모두 합치면 Σ(nᵢ - 1) = |V| - c = 20 - 4 = 16개입니다.',
      },
      {
        question: '다음 그래프 중 이분 그래프(Bipartite Graph)가 아닌 것은?',
        options: ['모든 트리 T', '4차원 하이퍼큐브 Q₄', '사이클 그래프 C₆', '완전 그래프 K₄'],
        answerIndex: 3,
        explanation:
          '트리(사이클 없음), 하이퍼큐브 Q₄(홀수 사이클 없음), 짝수 사이클 C₆는 모두 이분 그래프입니다. K₄는 길이 3의 삼각형(홀수 사이클)을 포함하므로 이분 그래프가 아닙니다.',
      },
      {
        question: '완전 그래프 Kₙ에 오일러 회로(Euler Circuit)가 존재하기 위한 n ≥ 2의 필요충분조건은?',
        options: ['n이 짝수일 때', 'n이 홀수일 때 (n ≥ 3)', 'n ≥ 4인 모든 정수', 'n이 3의 배수일 때'],
        answerIndex: 1,
        explanation:
          'Kₙ은 연결 그래프이고 모든 정점의 차수가 n - 1입니다. 오일러 회로가 존재하려면 모든 정점의 차수 n - 1이 짝수여야 하므로 n은 홀수(n ≥ 3)여야 합니다.',
      },
      {
        question: '단순 무방향 그래프에서 차수 수열(Degree Sequence)이 실제로 존재할 수 없는 것은?',
        options: ['(3, 3, 2, 2, 2)', '(4, 4, 4, 4, 4)', '(3, 3, 3, 1, 1)', '(2, 2, 2, 2)'],
        answerIndex: 2,
        explanation:
          '(3, 3, 3, 1, 1)은 차수 합이 3+3+3+1+1 = 11로 홀수(홀수 차수 정점이 5개)입니다. 악수 정리에 의해 차수 합은 항상 2|E|(짝수)여야 하므로 절대 존재할 수 없습니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J Mathematics for CS — Graph Theory & Trees',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
      {
        label: 'CP-Algorithms — Graph Traversal (BFS/DFS) & Bipartiteness',
        url: 'https://cp-algorithms.com/graph/bipartite-check.html',
        type: 'doc',
      },
    ],
  },
};
