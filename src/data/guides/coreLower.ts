import { TopicStudyGuide } from '../../types';

export const CORE_LOWER_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 203 · Discrete Mathematics =====================
  'um-203-1': {
    summary:
      'EECS 203의 첫 관문인 명제·술어 논리는 이후 모든 수학적 증명과 EECS 376 이론 과목의 기본 문법입니다. 특히 함의(p → q)의 진리표, 대우 동치, 중첩 한정기호(∀x ∃y vs ∃y ∀x)의 의미 차이는 시험 단골입니다.',
    keyPoints: [
      {
        title: '함의(p → q)와 대우(¬q → ¬p)',
        detail:
          'p → q ≡ ¬p ∨ q 입니다. 가정 p가 거짓이면 결론 q와 무관하게 참(Vacuous Truth)이며, 원명제와 "대우"는 항상 논리적으로 동치입니다.',
      },
      {
        title: '드모르간 법칙과 추론 규칙',
        detail:
          '¬(p ∧ q) ≡ ¬p ∨ ¬q, ¬(p ∨ q) ≡ ¬p ∧ ¬q. Modus Ponens (p, p→q ⊢ q)와 Modus Tollens (¬q, p→q ⊢ ¬p)로 연역 추론을 전개합니다.',
      },
      {
        title: '한정기호(∀, ∃) 부정과 순서 주의',
        detail:
          '¬(∀x P(x)) ≡ ∃x ¬P(x), ¬(∃x P(x)) ≡ ∀x ¬P(x). ∀x ∃y P(x,y)는 x마다 다른 y를 고를 수 있지만, ∃y ∀x P(x,y)는 모든 x에 공통인 단 하나의 y가 있어야 합니다.',
      },
    ],
    codeOrExample: {
      title: 'EECS 203 빈출 논리 동치 & 부정 공식',
      content: `p → q       ≡  ¬p ∨ q  ≡  ¬q → ¬p (대우)
¬(p → q)    ≡  p ∧ ¬q  (함의의 반례: 가정은 참인데 결론이 거짓!)

¬(∀x ∃y P(x, y))  ≡  ∃x ∀y ¬P(x, y)

예) "모든 실수 x에 대해 x + y = 0인 y가 존재한다"
    ∀x ∃y (x + y = 0)  → 참 (y = -x)
    ∃y ∀x (x + y = 0)  → 거짓 (모든 x에 공통인 y는 없음)`,
    },
    pitfalls: [
      '원명제(p → q)가 참이라고 해서 역(q → p)이나 이(¬p → ¬q)가 참이 되는 것은 아닙니다.',
      '존재 한정기호(∃)는 보통 ∧(AND)와 결합하고, 전칭 한정기호(∀)는 →(함의)와 결합해 도메인을 제한합니다: ∀x (Student(x) → Studies(x)).',
    ],
    practiceTask:
      '"모든 EECS 학생은 최소 하나의 C++ 프로젝트를 완성했다"를 술어 논리식으로 표현하고, 그 부정식을 영어/한국어 문장과 논리식 둘 다로 적어 보세요.',
    quizzes: [
      {
        question: '명제 ¬(∀x (P(x) → Q(x)))와 논리적으로 동치인 식은?',
        options: [
          '∃x (P(x) ∧ ¬Q(x))',
          '∀x (¬P(x) → ¬Q(x))',
          '∃x (¬P(x) ∨ Q(x))',
          '∀x (P(x) ∧ ¬Q(x))',
        ],
        answerIndex: 0,
        explanation:
          '¬∀x는 ∃x¬로 바뀌고, ¬(P(x) → Q(x)) ≡ P(x) ∧ ¬Q(x)이므로 ∃x (P(x) ∧ ¬Q(x))입니다.',
      },
      {
        question: '정수 도메인에서 ∀x ∃y (y > x)와 ∃y ∀x (y > x)의 진릿값 조합으로 올바른 것은?',
        options: ['둘 다 참', '앞은 참, 뒤는 거짓', '앞은 거짓, 뒤는 참', '둘 다 거짓'],
        answerIndex: 1,
        explanation:
          '어떤 x를 고르든 y=x+1이 존재하므로 앞은 참이지만, 모든 정수 x보다 큰 단 하나의 최대 정수 y는 없으므로 뒤는 거짓입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J Mathematics for CS (무료 교재/강의)',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
    ],
  },

  'um-203-2': {
    summary:
      'EECS 203 시험 배점의 핵심은 "논리적 허점 없이 증명을 서술하는 능력"입니다. 직접·대우·귀류법과 약한/강한/구조적 귀납법은 EECS 280 재귀 함수와 EECS 376 알고리즘 증명으로 직결됩니다.',
    keyPoints: [
      {
        title: '직접 증명 · 대우 증명 · 귀류법(Contradiction)',
        detail:
          '대우 증명은 결론의 부정(¬q)에서 가정의 부정(¬p)을 이끌어 냅니다. 귀류법은 p ∧ ¬q를 가정해 1=0 같은 모순을 도출합니다(예: √2의 무리수성, 소수의 무한성).',
      },
      {
        title: '약한 귀납법 vs 강한 귀납법 (Strong Induction)',
        detail:
          '약한 귀납법은 P(k)만 가정하지만, 강한 귀납법은 P(b), P(b+1), ..., P(k) 전체를 가정해 P(k+1)을 보입니다. 우표 문제(3원+5원)나 분할 정복 증명에 필수입니다.',
      },
      {
        title: '구조적 귀납법 (Structural Induction)',
        detail:
          '재귀적으로 정의된 집합(이진 트리, 문자열, 수식 트리)의 성질을 기저 원소와 재귀 생성 규칙에 따라 증명합니다.',
      },
    ],
    codeOrExample: {
      title: '강한 귀납법 템플릿 (우표 문제: n ≥ 8이면 3a + 5b 표현 가능)',
      content: `Base Cases (기저 3개 필요!):
  n = 8: 3 + 5
  n = 9: 3 + 3 + 3
  n = 10: 5 + 5

Inductive Hypothesis (강한 귀납 가정):
  어떤 k ≥ 10에 대해, 8 ≤ j ≤ k인 모든 j가 3a + 5b로 표현된다고 가정.

Inductive Step (n = k + 1 ≥ 11):
  (k + 1) - 3 = k - 2 ≥ 8 이므로 IH에 의해 k - 2는 표현 가능!
  거기에 3원 우표 1장을 더하면 k + 1도 표현 가능. Q.E.D.`,
    },
    pitfalls: [
      '강한 귀납법에서 P(k-2)를 참조한다면 기저 단계를 n=1 하나만 적으면 안 되고, k-2가 범위를 벗어나지 않게 연속 3개 기저(8, 9, 10)를 모두 확인해야 합니다.',
      '존재 증명(∃x)은 구체적 예시 1개면 충분하지만, 전칭 증명(∀x)은 임의의 일반 원소 x로 보여야 하며 반례 1개로 반증됩니다.',
    ],
    practiceTask:
      '강한 귀납법을 사용해 "2 이상의 모든 정수는 소수이거나 소수들의 곱으로 나타낼 수 있다"를 Base Case, IH, Inductive Step 형식으로 작성해 보세요.',
    quizzes: [
      {
        question: '귀납 단계에서 P(k+1)을 증명하기 위해 P(k-1)과 P(k) 둘 다를 사용했다면, 기저 단계(Base Case)는 최소 몇 개를 검증해야 할까요?',
        options: ['0개', '1개', '2개', 'k개'],
        answerIndex: 2,
        explanation:
          '2단계 이전 값(k-1)을 참조하므로 도미노가 끊기지 않으려면 처음 연속된 2개의 기저 케이스(예: n=0, n=1)를 검증해야 합니다.',
      },
      {
        question: '"n²이 짝수이면 n도 짝수이다"를 가장 간결하게 증명하는 기법은?',
        options: ['대우 증명 (n이 홀수이면 n²도 홀수이다)', '비둘기집 원리', '포함-배제 원리', '진리표'],
        answerIndex: 0,
        explanation:
          'n = 2k+1이라 두면 n² = 4k²+4k+1 = 2(2k²+2k)+1로 홀수임이 즉시 증명됩니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 203 공식 코스 웹사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J — Proofs & Induction 강의 자료',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
    ],
  },

  'um-203-3': {
    summary:
      '집합·함수·관계와 모듈러 정수론은 해시 함수, RSA 공개키 암호학(EECS 376), 그리고 DB 관계형 모델(EECS 484)의 수학적 토대입니다.',
    keyPoints: [
      {
        title: '동치 관계 vs 부분 순서 & 함수의 기수(Cardinality)',
        detail:
          '동치 관계(반사·대칭·추이)는 집합을 분할하고, 부분 순서(반사·반대칭·추이)는 위상 정렬 순서를 정의합니다. 가산 무한(N, Z, Q) vs 비가산 무한(R, 칸토어 대각선 논법)을 구분합니다.',
      },
      {
        title: '유클리드 호제법과 확장 유클리드(Bézout’s Identity)',
        detail:
          'gcd(a, b) = gcd(b, a mod b). 베주 항등식에 따라 gcd(a, b) = sa + tb를 만족하는 정수 s, t가 항상 존재하며, 확장 유클리드로 구합니다.',
      },
      {
        title: '모듈러 역원과 페르마의 소정리',
        detail:
          'ax ≡ 1 (mod m)인 역원이 존재할 필요충분조건은 gcd(a, m) = 1(서로소)입니다. 소수 p에 대해 gcd(a,p)=1이면 a^(p-1) ≡ 1 (mod p) — RSA의 핵심!',
      },
    ],
    codeOrExample: {
      title: '유클리드 호제법 & 모듈러 역원 구하기',
      content: `gcd(252, 198):
  252 = 1 × 198 + 54
  198 = 3 × 54  + 36
   54 = 1 × 36  + 18
   36 = 2 × 18  + 0   → gcd = 18

모듈러 역원 예: 3x ≡ 1 (mod 7)
  3 × 5 = 15 ≡ 1 (mod 7)  → 3의 mod 7 역원은 5!`,
    },
    pitfalls: [
      '합동식 ac ≡ bc (mod m)에서 c를 함부로 약분하면 안 됩니다! gcd(c, m) = 1일 때만 a ≡ b (mod m)으로 약분할 수 있습니다.',
      '유리수 Q는 무한하지만 자연수 N과 일대일 대응(전단사)이 존재하므로 "가산(Countable)" 집합입니다. 반면 실수 R은 비가산입니다.',
    ],
    practiceTask:
      '확장 유클리드 알고리즘으로 7x ≡ 1 (mod 26)을 만족하는 역원 x를 손으로 구하고, 7×x mod 26 == 1인지 검산해 보세요(정답: 15).',
    quizzes: [
      {
        question: '정수 a가 법(modulo) m에 대해 곱셈 역원(ax ≡ 1 mod m)을 가지기 위한 필요충분조건은?',
        options: ['a가 소수이다', 'm이 소수이다', 'gcd(a, m) = 1 (a와 m이 서로소)', 'a < m'],
        answerIndex: 2,
        explanation:
          '베주 항등식 sa + tm = 1 이 정수 해를 가질 필요충분조건이 바로 gcd(a, m) = 1입니다.',
      },
      {
        question: '다음 집합 중 자연수 집합 N과 같은 크기(가산 무한, Countably Infinite)가 "아닌" 것은?',
        options: ['정수 집합 Z', '유리수 집합 Q', '유한 길이 이진 문자열의 집합 {0,1}*', '실수 구간 (0, 1)'],
        answerIndex: 3,
        explanation:
          '칸토어의 대각선 논법(Diagonalization)에 의해 실수 구간 (0, 1)은 비가산 무한(Uncountable)입니다.',
      },
    ],
    resources: [
      {
        label: 'CP-Algorithms — 유클리드 알고리즘과 모듈러 역원',
        url: 'https://cp-algorithms.com/algebra/euclid-algorithm.html',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J — Number Theory & Countability',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
    ],
  },

  'um-203-4': {
    summary:
      'EECS 203 후반부는 조합론(Counting)과 이산 확률입니다. Stars & Bars(중복조합), 포함-배제, 비둘기집 원리, 기댓값의 선형성을 익히면 확률적 알고리즘 분석이 쉬워집니다.',
    keyPoints: [
      {
        title: '중복조합 (Stars and Bars)',
        detail:
          'x1 + x2 + ... + xk = n (xi ≥ 0 정수해)의 개수는 C(n + k - 1, k - 1)입니다. 별 n개와 칸막이 k-1개를 일렬로 배열하는 경우의 수와 같습니다.',
      },
      {
        title: '일반화된 비둘기집 원리',
        detail:
          'N개의 물건을 k개의 상자에 넣으면 최소 한 상자에는 ⌈N / k⌉개 이상의 물건이 들어갑니다.',
      },
      {
        title: '포함-배제 원리와 이산 확률 기초',
        detail:
          '|A ∪ B ∪ C| = Σ|A| - Σ|A∩B| + |A∩B∩C|. 균등 표본공간에서 사건 확률은 |E|/|S|이며, 조건부 확률과 베이즈 정리가 함께 출제됩니다.',
      },
    ],
    codeOrExample: {
      title: 'Stars & Bars 공식 적용 예시',
      content: `문제: 사과, 배, 귤 3종류 과일 중 중복 허용해 총 10개 고르는 방법?
  x₁ + x₂ + x₃ = 10  (xᵢ ≥ 0)
  → C(10 + 3 - 1, 3 - 1) = C(12, 2) = 66가지

조건이 xᵢ ≥ 1 (최소 1개씩)이라면?
  먼저 1개씩 3개를 빼고 남은 7개를 분배 → C(7 + 3 - 1, 2) = C(9, 2) = 36가지`,
    },
    pitfalls: [
      '순서가 구별되는지(순열) 구별되지 않는지(조합), 같은 원소 중복을 허용하는지(Stars & Bars) 2×2 표로 먼저 분류하고 식을 세우세요.',
      '일반화 비둘기집 원리에서 "최소 몇 명이어야 같은 요일 생일이 4명 이상?"은 (4-1)×7 + 1 = 22명입니다.',
    ],
    practiceTask:
      'x1 + x2 + x3 + x4 = 15 (단, x1 ≥ 2, x2 ≥ 1, x3 ≥ 0, x4 ≥ 0)를 만족하는 음이 아닌 정수해의 개수를 치환과 Stars & Bars로 계산해 보세요.',
    quizzes: [
      {
        question: '방정식 x₁ + x₂ + x₃ = 7 의 음이 아닌 정수해(xᵢ ≥ 0)의 개수는?',
        options: ['C(7, 3) = 35', 'C(9, 2) = 36', 'C(10, 3) = 120', '3⁷ = 2187'],
        answerIndex: 1,
        explanation:
          'Stars and Bars 공식에 따라 n=7, k=3일 때 C(7 + 3 - 1, 3 - 1) = C(9, 2) = 36개입니다.',
      },
      {
        question: '서로 다른 5종류의 쿠키가 충분히 있을 때, 같은 종류의 쿠키가 최소 3개 이상 확보되려면 최소 몇 개의 쿠키를 집어야 할까요?',
        options: ['6개', '10개', '11개', '15개'],
        answerIndex: 2,
        explanation:
          '최악의 경우 5종류를 2개씩(10개) 집고, 11번째 쿠키를 집는 순간 반드시 한 종류가 3개가 됩니다: (3-1)×5 + 1 = 11.',
      },
    ],
    resources: [
      {
        label: 'Khan Academy — 순열·조합 및 확률',
        url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:prob-comb',
        type: 'video',
      },
      {
        label: 'CP-Algorithms — Inclusion-Exclusion Principle',
        url: 'https://cp-algorithms.com/combinatorics/inclusion-exclusion.html',
        type: 'doc',
      },
    ],
  },

  'um-203-5': {
    summary:
      '이산수학의 그래프와 트리 이론은 EECS 281 그래프 알고리즘과 EECS 376 NP-완전성 문제(CLIQUE, 3-COLORING)의 토대가 됩니다.',
    keyPoints: [
      {
        title: '악수 정리 (Handshaking Theorem)',
        detail:
          '무방향 그래프에서 Σ deg(v) = 2|E|. 따라서 차수가 홀수인 정점의 개수는 항상 짝수입니다.',
      },
      {
        title: '이분 그래프(Bipartite)와 그래프 동형(Isomorphism)',
        detail:
          '이분 그래프 ⇔ 홀수 길이 사이클이 없음(2색 칠하기 가능). 두 그래프가 동형인지 반증할 때는 정점 수, 간선 수, 차수열, 부분 사이클(삼각형 개수 등) 불변량을 비교합니다.',
      },
      {
        title: '오일러/해밀턴 & 트리의 성질',
        detail:
          '오일러 회로는 모든 정점 차수가 짝수(연결 그래프)일 때 존재. 트리는 연결된 비순환 그래프로 |E| = |V| - 1 이며 임의의 두 정점 사이 경로가 유일합니다.',
      },
    ],
    codeOrExample: {
      title: '그래프 핵심 불변량 & 공식 요약',
      content: `• 악수 정리:    Σ deg(v) = 2|E|
• 트리(Tree):   연결 + 사이클 없음 ⇔ |E| = |V| - 1
• 포레스트:     연결 요소가 c개인 비순환 그래프 → |E| = |V| - c
• 평면 그래프:  V - E + F = 2  (K₅와 K₃,₃는 비평면!)`,
    },
    pitfalls: [
      '두 그래프의 정점 수, 간선 수, 차수열이 모두 같다고 해서 무조건 동형(Isomorphic)인 것은 아닙니다! 인접 구조(예: 길이 3 사이클 존재 여부)까지 확인해야 합니다.',
      '오일러(모든 간선 1회)와 해밀턴(모든 정점 1회)을 혼동하지 마세요.',
    ],
    practiceTask:
      '정점이 6개인 완전 이분 그래프 K₃,₃가 평면 그래프가 될 수 없음을 오일러 공식(삼각형 없는 평면 그래프는 E ≤ 2V - 4)으로 증명해 보세요.',
    quizzes: [
      {
        question: '정점이 12개이고 연결 요소(Connected Component)가 3개인 포레스트(사이클 없는 그래프)의 간선 수는?',
        options: ['9개', '10개', '11개', '12개'],
        answerIndex: 0,
        explanation:
          '각 트리는 |E_i| = |V_i| - 1이므로 3개의 트리를 합치면 |E| = |V| - c = 12 - 3 = 9개입니다.',
      },
      {
        question: '무방향 그래프가 이분 그래프(Bipartite Graph)일 필요충분조건은?',
        options: [
          '모든 정점의 차수가 짝수이다',
          '홀수 길이의 사이클이 존재하지 않는다',
          '완전 그래프이다',
          '간선의 개수가 |V|-1이다',
        ],
        answerIndex: 1,
        explanation:
          '홀수 사이클이 있으면 2가지 색으로 인접 정점을 다르게 칠할 수 없으며, 반대로 홀수 사이클이 없으면 BFS 2색 칠하기가 항상 성공합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 203 공식 사이트',
        url: 'https://eecs203.github.io/eecs203.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.042J — Graph Theory 강의노트',
        url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
        type: 'book',
      },
    ],
  },

  // ===================== EECS 280 · Programming & Intro DS (C++) =====================
  'um-280-1': {
    summary:
      'EECS 280의 모든 프로젝트(P1~P5)는 모던 C++로 진행됩니다. 포인터(*)와 참조(&), const 정확성, Stack/Heap 메모리 모델을 100% 체화해야 EECS 281에서도 흔들리지 않습니다.',
    keyPoints: [
      {
        title: '포인터(*) vs 참조(&)',
        detail:
          '포인터는 주소를 저장하고 nullptr이 될 수 있으며 재바인딩 가능합니다. 참조(int &r = x)는 별명(Alias)으로 반드시 초기화해야 하고 NULL이 될 수 없어 함수 매개변수(const T &x)에 안전하게 쓰입니다.',
      },
      {
        title: 'const 정확성 (const-correctness)',
        detail:
          'const int *p (가리키는 값 변경 불가) vs int *const p (포인터 주소 변경 불가). 큰 객체(vector, string)를 읽기 전용 전달할 때는 복사 비용을 없애기 위해 항상 const T &를 씁니다.',
      },
      {
        title: '배열 Decay와 포인터 산술',
        detail:
          '배열을 함수로 넘기면 첫 원소 포인터로 변환(Decay)되어 길이 정보가 사라지므로 size를 함께 넘기거나 [begin, end) 반열린 구간 포인터 쌍을 넘깁니다(EECS 280 표준 패턴!).',
      },
    ],
    codeOrExample: {
      title: 'EECS 280 스타일: const 참조 & 포인터 순회 패턴',
      content: `#include <iostream>
using namespace std;

// [begin, end) 반열린 구간 포인터 순회 (EECS 280 단골 패턴)
int sum_range(const int *begin, const int *end) {
    int total = 0;
    for (const int *p = begin; p != end; ++p) {
        total += *p;
    }
    return total;
}

int main() {
    int arr[4] = {2, 4, 6, 8};
    cout << sum_range(arr, arr + 4) << "\\n";  // 20
}`,
    },
    pitfalls: [
      '지역 변수의 포인터나 참조를 함수에서 반환하면 스택 프레임 해제 후 Dangling Reference/Pointer가 되어 정의되지 않은 동작(UB)이 발생합니다.',
      'C-string(char*) 끝의 널 종단 문자 \'\\0\' 공간을 빼먹고 배열 크기를 잡으면 버퍼 오버플로우가 납니다.',
    ],
    practiceTask:
      '포인터 2개(const char *p, const char *q)만 사용해 문자열이 회문(Palindrome)인지 판별하는 bool is_palindrome(const char *s) 함수를 작성해 보세요.',
    quizzes: [
      {
        question: 'C++에서 const int *p; 선언의 정확한 의미는?',
        options: [
          '포인터 p 자체를 다른 주소로 바꿀 수 없다',
          'p가 가리키는 대상의 값(*p)을 p를 통해 수정할 수 없다',
          'p는 반드시 nullptr이어야 한다',
          '정수 배열만 가리킬 수 있다',
        ],
        answerIndex: 1,
        explanation:
          'const가 * 왼쪽에 있으면 "pointer to const int", 즉 *p 수정이 금지되고 p 자체는 다른 주소를 가리키게 변경할 수 있습니다.',
      },
      {
        question: '함수에 크기가 큰 std::vector<int>를 읽기 전용으로 전달할 때 가장 효율적이고 안전한 매개변수 타입은?',
        options: ['std::vector<int> v', 'std::vector<int> &v', 'const std::vector<int> &v', 'std::vector<int> *v'],
        answerIndex: 2,
        explanation:
          'const 참조로 받으면 전체 벡터 복사(O(N))를 피하면서도 함수 내부에서 실수로 원본을 수정하는 것을 컴파일 타임에 막아줍니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 공식 웹사이트 & 강의 노트',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — Pointers, References & Const',
        url: 'https://www.learncpp.com/',
        type: 'doc',
      },
      {
        label: 'Python Tutor — C++ 메모리/포인터 시각화',
        url: 'https://pythontutor.com/cpp.html',
        type: 'interactive',
      },
    ],
  },

  'um-280-2': {
    summary:
      'EECS 280 P3(Euchre 카드 게임)의 핵심인 객체지향 설계입니다. C++의 생성자 초기화 리스트, 상속, virtual 함수를 통한 런타임 다형성(동적 바인딩)을 정확히 이해해야 합니다.',
    keyPoints: [
      {
        title: '생성자 멤버 초기화 리스트 (Member Initializer List)',
        detail:
          'Foo(int x) : val(x) {} 처럼 본문 진입 전에 멤버를 직접 초기화합니다. const 멤버, 참조 멤버, 기본 생성자가 없는 객체 멤버는 반드시 초기화 리스트를 써야 합니다.',
      },
      {
        title: '상속과 virtual 함수 (동적 바인딩)',
        detail:
          'C++은 Java/Python과 달리 기본이 정적 바인딩(컴파일 타임 타입 기준)입니다! 기반 클래스 포인터/참조로 파생 클래스의 재정의 메서드를 호출하려면 반드시 virtual 키워드(+ override)를 붙여야 합니다.',
      },
      {
        title: '순수 가상 함수와 추상 인터페이스 & 가상 소멸자',
        detail:
          'virtual void play() = 0; 으로 추상 클래스를 만듭니다. 다형적 기반 클래스는 반드시 virtual ~Base() = default; 가상 소멸자를 선언해야 delete base_ptr 시 메모리 누수를 막습니다.',
      },
    ],
    codeOrExample: {
      title: 'C++ 다형성 인터페이스 (EECS 280 Player 설계 패턴)',
      content: `class Player {
public:
    virtual ~Player() = default;             // 다형성 기반 클래스 필수!
    virtual int make_move() const = 0;       // 순수 가상 함수
};

class SimplePlayer : public Player {
    int id;
public:
    explicit SimplePlayer(int id_in) : id(id_in) {}
    int make_move() const override { return id; }
};`,
    },
    pitfalls: [
      '기반 클래스 객체에 파생 객체를 값으로 대입(Base b = derived;)하면 파생 클래스 고유 멤버가 잘려나가는 Object Slicing이 발생합니다. 다형성은 항상 포인터나 참조(Base*, Base&)로 다루세요.',
      '기반 클래스 소멸자에 virtual을 빼먹고 delete basePtr를 호출하면 파생 클래스 소멸자가 실행되지 않아 정의되지 않은 동작(메모리 누수)이 납니다.',
    ],
    practiceTask:
      'EECS 280 Euchre 스타일로 Shape 추상 클래스(virtual double area() const = 0;)와 Circle, Rect 파생 클래스를 만들고 vector<unique_ptr<Shape>>로 다형적 호출을 테스트해 보세요.',
    quizzes: [
      {
        question: 'C++에서 Base *ptr = new Derived(); ptr->speak(); 를 호출했을 때 Derived::speak()가 실행되려면 반드시 필요한 것은?',
        options: [
          'Derived::speak()가 private이어야 한다',
          'Base::speak()에 virtual 키워드가 선언되어 있어야 한다',
          'Base 클래스에 전역 변수가 있어야 한다',
          'static 키워드를 붙여야 한다',
        ],
        answerIndex: 1,
        explanation:
          'C++은 기본적으로 정적 바인딩을 사용하므로, 기반 클래스 메서드에 virtual을 선언해야 vtable을 통한 동적 바인딩(다형성)이 동작합니다.',
      },
      {
        question: '파생 클래스 객체를 기반 클래스 값(Base b = derivedObj;)으로 복사할 때 파생 부분이 잘려 나가는 현상은?',
        options: ['Dangling Pointer', 'Object Slicing', 'Memory Leak', 'Name Mangling'],
        answerIndex: 1,
        explanation:
          '값 복사 시 Base 크기만큼만 복사되어 Derived 고유 멤버와 vptr이 소실되는 현상을 Object Slicing이라 합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 — Polymorphism & OOP 튜토리얼',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'LearnCpp.com — Virtual Functions & Inheritance',
        url: 'https://www.learncpp.com/cpp-tutorial/virtual-functions/',
        type: 'doc',
      },
    ],
  },

  'um-280-3': {
    summary:
      'EECS 280 시험과 프로젝트 채점(AddressSanitizer / Valgrind)에서 가장 많이 감점되는 영역이 동적 메모리 관리입니다. Heap 자원을 직접 소유하는 클래스는 반드시 Big Three(복사 생성자·복사 대입 연산자·소멸자)를 구현해야 합니다.',
    keyPoints: [
      {
        title: 'RAII (Resource Acquisition Is Initialization)',
        detail:
          '생성자에서 자원(new)을 획득하고 소멸자(~Class)에서 반드시 해제(delete/delete[])하여, 예외가 나거나 스코프를 벗어나도 누수가 없게 보장합니다.',
      },
      {
        title: 'The Big Three (Rule of Three)',
        detail:
          '포인터 멤버로 Heap 메모리를 소유하면 기본 컴파일러 생성 복사(얕은 복사)는 Double Free를 일으킵니다. ① 복사 생성자 ② 복사 대입 연산자 ③ 소멸자 3가지를 모두 직접 구현해야 합니다.',
      },
      {
        title: '복사 대입 연산자 4단계 공식',
        detail:
          '① 자기 대입 검사(if (this == &rhs) return *this;) ② 기존 Heap 자원 해제 ③ rhs 내용 깊은 복사 ④ return *this;. (또는 Copy-and-Swap 관용구 사용)',
      },
    ],
    codeOrExample: {
      title: 'Big Three 정석 구현 (동적 정수 배열 클래스)',
      content: `class IntArray {
    int *data;
    int size;
public:
    IntArray(int n) : data(new int[n]{}), size(n) {}
    ~IntArray() { delete[] data; }                         // 1. 소멸자

    IntArray(const IntArray &other)                        // 2. 복사 생성자
        : data(new int[other.size]), size(other.size) {
        for (int i = 0; i < size; ++i) data[i] = other.data[i];
    }

    IntArray &operator=(const IntArray &rhs) {             // 3. 복사 대입
        if (this == &rhs) return *this;   // 자기 대입 방어!
        delete[] data;
        size = rhs.size;
        data = new int[size];
        for (int i = 0; i < size; ++i) data[i] = rhs.data[i];
        return *this;
    }
};`,
    },
    pitfalls: [
      'new[]로 할당한 배열을 delete(대괄호 없음)로 해제하면 정의되지 않은 동작입니다. 반드시 delete[]로 짝을 맞추세요.',
      '복사 대입 연산자에서 자기 대입 검사(a = a;)를 빼먹고 delete[] data를 먼저 하면, 복사할 원본 데이터까지 날아가 버립니다.',
    ],
    practiceTask:
      '위 IntArray 클래스에 Copy-and-Swap 관용구(swap 함수 + 값 전달 operator=(IntArray rhs))를 적용하면 자기 대입 검사와 예외 안전성이 어떻게 자동으로 해결되는지 직접 써 보세요.',
    quizzes: [
      {
        question: 'Heap 메모리를 가리키는 원시 포인터 멤버를 가진 클래스에 복사 생성자를 직접 정의하지 않고 객체를 복사(B = A)했을 때 발생하는 대표 버그는?',
        options: [
          '컴파일 에러가 반드시 발생한다',
          '얕은 복사로 두 객체가 같은 Heap 주소를 가리켜 소멸 시 Double Free 크래시가 발생한다',
          '자동으로 깊은 복사가 수행된다',
          'Stack 메모리가 2배로 늘어난다',
        ],
        answerIndex: 1,
        explanation:
          '기본 복사 생성자는 포인터 주소값만 복사(Shallow Copy)하므로 두 객체의 소멸자가 같은 주소를 두 번 delete하는 Double Free가 발생합니다.',
      },
      {
        question: 'C++ 복사 대입 연산자 operator=(const T &rhs)에서 맨 처음에 if (this == &rhs) return *this; 를 작성하는 이유는?',
        options: [
          '실행 속도를 10배 높이기 위해',
          '자기 자신에게 대입(a = a)할 때 기존 메모리를 먼저 delete해 버려 데이터가 손실되는 것을 막기 위해',
          'rhs가 nullptr인지 확인하기 위해',
          '가상 함수를 호출하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '자기 대입 시 기존 자원을 먼저 해제해 버리면 이후 rhs에서 데이터를 복사하려 할 때 이미 해제된 메모리를 읽게 됩니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 — Dynamic Memory & Big Three',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'cppreference — The Rule of Three/Five/Zero',
        url: 'https://en.cppreference.com/w/cpp/language/rule_of_three',
        type: 'doc',
      },
    ],
  },

  'um-280-4': {
    summary:
      'EECS 280 P4(Web / Doubly Linked List)의 핵심은 C++ 템플릿으로 범용 이중 연결 리스트를 만들고, STL처럼 동작하는 커스텀 Iterator(*, ++, ==, !=)와 펑터(Functor)를 직접 구현하는 것입니다.',
    keyPoints: [
      {
        title: 'C++ 클래스 템플릿 (template <typename T>)',
        detail:
          'int, string 등 어떤 타입이든 담는 컨테이너를 컴파일 타임에 생성합니다. 템플릿 정의는 컴파일러가 인스턴스화할 수 있도록 헤더 파일(.hpp/.h) 안에 작성합니다.',
      },
      {
        title: '이중 연결 리스트와 커스텀 Iterator',
        detail:
          '노드(prev, next, datum)의 내부 구현을 캡슐화하고, 외부에서는 Iterator의 *it(역참조), ++it(전진), it == end()(비교) 연산자로만 안전하게 순회하게 만듭니다.',
      },
      {
        title: '함수 객체(Functor)와 Comparator',
        detail:
          'operator()를 오버로딩한 구조체/클래스(예: std::less<T>)나 람다([](int a, int b){ return a > b; })로 정렬·우선순위 큐·BST의 비교 기준을 주입합니다.',
      },
    ],
    codeOrExample: {
      title: '커스텀 Iterator 핵심 연산자 & Comparator 펑터',
      content: `template <typename T>
class List {
    struct Node { T datum; Node *prev; Node *next; };
public:
    class Iterator {
        Node *node_ptr;
    public:
        T &operator*() const { return node_ptr->datum; }
        Iterator &operator++() { node_ptr = node_ptr->next; return *this; }
        bool operator==(Iterator rhs) const { return node_ptr == rhs.node_ptr; }
        bool operator!=(Iterator rhs) const { return node_ptr != rhs.node_ptr; }
    };
};

// Comparator 펑터 (EECS 280/281 단골)
struct GreaterInt {
    bool operator()(int a, int b) const { return a > b; }
};`,
    },
    pitfalls: [
      '이중 연결 리스트의 pop_front/pop_back에서 "원소가 1개뿐일 때(first == last)"와 "2개 이상일 때" 분기를 빼먹으면 dangling pointer가 생깁니다.',
      '전위 증가(++it)는 참조(Iterator&)를 반환하고, 후위 증가(it++)는 더미 int 인자를 받아 복사본(Iterator)을 반환합니다. 반복문에서는 불필요한 복사가 없는 ++it이 정석입니다.',
    ],
    practiceTask:
      'template <typename T> 이중 연결 리스트에서 push_back, pop_front, 그리고 복사 생성자(push_all 헬퍼 활용)를 엣지 케이스(빈 리스트, 원소 1개)까지 고려해 직접 구현해 보세요.',
    quizzes: [
      {
        question: 'C++에서 클래스 템플릿의 멤버 함수 구현을 .cpp가 아니라 헤더 파일(.hpp)에 작성해야 하는 주된 이유는?',
        options: [
          '링크 속도를 늦추기 위해',
          '템플릿은 실제 타입 T로 사용(인스턴스화)되는 시점에 컴파일러가 전체 정의를 볼 수 있어야 하기 때문',
          '.cpp 파일에서는 template 키워드가 문법 에러여서',
          '헤더 파일이 더 빠르게 실행되어서',
        ],
        answerIndex: 1,
        explanation:
          '템플릿 자체는 기계어 코드가 아니라 청사진이므로, 호출하는 번역 단위에서 구체 타입(예: List<int>) 코드를 생성하려면 컴파일러가 정의를 볼 수 있어야 합니다.',
      },
      {
        question: 'C++에서 펑터(Functor / Function Object)로 동작하기 위해 클래스나 구조체가 반드시 오버로딩해야 하는 연산자는?',
        options: ['operator[]', 'operator()', 'operator->', 'operator=='],
        answerIndex: 1,
        explanation:
          '함수 호출 연산자 operator()를 오버로딩하면 객체를 함수처럼 obj(a, b) 형태로 호출할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 — Linked Lists, Templates & Iterators',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'cppreference — C++ Iterator 개념',
        url: 'https://en.cppreference.com/w/cpp/iterator',
        type: 'doc',
      },
    ],
  },

  'um-280-5': {
    summary:
      'EECS 280 P5(Machine Learning / Binary Search Tree & Map)의 핵심입니다. 재귀적 사고로 BST의 탐색·삽입·복사·삭제를 간결하게 구현하고, 엣지 케이스 중심의 단위 테스트(Unit Test)를 짜는 습관을 완성합니다.',
    keyPoints: [
      {
        title: '재귀 설계 2원칙: Base Case + 더 작은 부분 문제',
        detail:
          '트리 함수는 거의 항상 "if (!node) return ...;" 기저 조건과 왼쪽/오른쪽 서브트리에 대한 재귀 호출로 5줄 이내에 완성됩니다.',
      },
      {
        title: 'BST 불변식 (Sorting Invariant)과 템플릿 Comparator',
        detail:
          '왼쪽 서브트리 모든 값 < 현재 값 < 오른쪽 서브트리 모든 값. EECS 280 P5에서는 < 연산자 직접 사용 대신 Comparator less(a, b)를 써서 범용 BST와 std::map을 구현합니다.',
      },
      {
        title: '방어적 단위 테스트 (Unit Testing)',
        detail:
          'UMich 오토그레이더는 학생이 짠 테스트 코드의 버그 탐지율(Mutation Testing)도 채점합니다! 빈 트리, 노드 1개, 편향 트리, 중복/경계값 테스트를 반드시 포함하세요.',
      },
    ],
    codeOrExample: {
      title: '재귀 BST 높이·깊은 복사·해제 (EECS 280 P5 핵심)',
      content: `template <typename T>
Node<T> *copy_nodes(const Node<T> *node) {
    if (!node) return nullptr;                     // Base Case
    return new Node<T>{
        node->datum,
        copy_nodes(node->left),                    // 왼쪽 깊은 복사
        copy_nodes(node->right)                    // 오른쪽 깊은 복사
    };
}

template <typename T>
void destroy_nodes(Node<T> *node) {
    if (!node) return;
    destroy_nodes(node->left);                     // 후위 순회로 자식 먼저 해제!
    destroy_nodes(node->right);
    delete node;
}`,
    },
    pitfalls: [
      '트리 노드를 해제(destroy_nodes)할 때 전위 순회로 delete node를 먼저 해버리면 node->left 접근이 Use-After-Free가 됩니다. 반드시 "후위 순회"로 자식부터 해제하세요.',
      'check_sorting_invariant에서 바로 아래 자식만 비교하면 손자 노드가 루트보다 크거나 작은 반례를 놓칩니다. 서브트리 최솟값/최댓값 범위로 검증해야 합니다.',
    ],
    practiceTask:
      'BST에서 주어진 값보다 큰 값 중 가장 작은 노드(min_greater_than)를 찾는 재귀 함수를 작성하고, 빈 트리·최댓값보다 큰 입력 등 5가지 단위 테스트 케이스를 설계해 보세요.',
    quizzes: [
      {
        question: '이진 트리의 모든 동적 할당 노드를 메모리 누수와 Use-After-Free 없이 안전하게 해제(delete)할 때 사용해야 하는 순회 순서는?',
        options: ['전위 순회 (Preorder)', '중위 순회 (Inorder)', '후위 순회 (Postorder)', '무작위 순회'],
        answerIndex: 2,
        explanation:
          '왼쪽·오른쪽 자식 노드를 먼저 모두 해제한 뒤 마지막에 현재 노드를 delete해야 안전하므로 후위 순회(Postorder)가 필수입니다.',
      },
      {
        question: 'BST에Comparator 객체 less(a, b)만 주어졌을 때, 두 값 a와 b가 동등(equivalent)한지 판별하는 올바른 식은?',
        options: [
          'a == b',
          '!less(a, b) && !less(b, a)',
          'less(a, b) || less(b, a)',
          'less(a, b) && less(b, a)',
        ],
        answerIndex: 1,
        explanation:
          'Strict Weak Ordering에서는 a < b도 거짓이고 b < a도 거짓이면 두 값이 동등하다고 판단합니다. (타입 T가 ==를 정의하지 않아도 동작!)',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 280 — Recursion & Binary Search Trees',
        url: 'https://eecs280.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — BST 삽입/삭제/순회 시각화',
        url: 'https://visualgo.net/en/bst',
        type: 'interactive',
      },
    ],
  },

  // ===================== EECS 281 · Data Structures & Algorithms =====================
  'um-281-1': {
    summary:
      'EECS 281은 거의 모든 ULCS(482, 484, 485 등)의 절대 선수과목이자 코딩 면접의 핵심입니다. 코드의 시간·공간 복잡도를 정확히 계산하고, 점화식(마스터 정리)과 분할 상환 분석(Amortized Analysis)으로 성능을 증명하는 능력을 기릅니다.',
    keyPoints: [
      {
        title: 'Big-O / Ω / Θ & 다중 변수 복잡도',
        detail:
          '단일 N뿐 아니라 그래프 O(V + E), 문자열 매칭 O(N + M)처럼 입력 변수에 따라 정확히 표기합니다. 최악/평균/최선 케이스를 구분해야 합니다.',
      },
      {
        title: '마스터 정리 & 재귀 트리',
        detail:
          'T(n) = a·T(n/b) + Θ(n^d). d < log_b(a)면 리프 지배 Θ(n^(log_b a)), 같으면 Θ(n^d log n), d > log_b(a)면 루트 지배 Θ(n^d).',
      },
      {
        title: '분할 상환 분석 (Amortized Analysis)',
        detail:
          'std::vector::push_back은 용량이 찰 때 O(N) 복사가 일어나지만, 2배 확장 전략 덕분에 N번 삽입의 총비용이 O(N) → 1회 평균 Amortized O(1)입니다.',
      },
    ],
    codeOrExample: {
      title: '자주 등장하는 점화식 치트시트 (EECS 281 시험 빈출)',
      content: `T(n) = T(n-1) + O(1)        → Θ(n)       (선형 탐색)
T(n) = T(n-1) + O(n)        → Θ(n²)      (삽입/선택 정렬)
T(n) = T(n/2) + O(1)        → Θ(log n)   (이진 탐색)
T(n) = 2T(n/2) + O(1)       → Θ(n)       (트리 전체 순회)
T(n) = 2T(n/2) + O(n)       → Θ(n log n) (병합 정렬)
T(n) = 2T(n-1) + O(1)       → Θ(2^n)     (하노이 탑 / 부분집합)`,
    },
    pitfalls: [
      'std::vector의 용량을 2배가 아니라 +100씩 고정 크기(선형)로 늘리면 N번 push_back의 총비용이 O(N²), Amortized O(N)으로 퇴화합니다!',
      'C++ std::vector::reserve(n)을 미리 호출하면 재할당과 복사를 아예 없앨 수 있습니다(EECS 281 오토그레이더 시간/메모리 최적화 필수 팁!).',
    ],
    practiceTask:
      '점화식 T(n) = 3T(n/2) + n과 T(n) = 2T(n/2) + n²의 점근 복잡도를 마스터 정리와 재귀 트리 두 가지 방법으로 모두 구해 보세요.',
    quizzes: [
      {
        question: '동적 배열이 가득 찼을 때 크기를 매번 "상수 C(=100)만큼"만 늘리는 전략을 쓰면, N번 push_back 했을 때의 총 시간복잡도는?',
        options: ['Θ(N)', 'Θ(N log N)', 'Θ(N²)', 'Θ(2^N)'],
        answerIndex: 2,
        explanation:
          '복사가 N/C번 일어나고 복사 크기가 C + 2C + ... + N = Θ(N²/C) = Θ(N²)이 되므로 반드시 기하급수적(2배) 확장을 써야 합니다.',
      },
      {
        question: '재귀식 T(n) = 2T(n/2) + O(1)의 정확한 점근 시간복잡도는?',
        options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'],
        answerIndex: 1,
        explanation:
          'a=2, b=2, d=0이므로 log₂2 = 1 > d=0 → 마스터 정리 Case 1에 의해 Θ(n¹) = Θ(n)입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 웹사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.006 Introduction to Algorithms (OCW)',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        type: 'video',
      },
    ],
  },

  'um-281-2': {
    summary:
      'EECS 281 P2(Priority Queue 구현)와 정렬 단원의 핵심입니다. 이진 힙의 fixUp/fixDown·O(N) Heapify와, 비교 기반 정렬(Merge/Quick/Heap) 및 선형 시간 정렬(Counting/Radix)의 트레이드오프를 완벽히 비교합니다.',
    keyPoints: [
      {
        title: '이진 힙 (Binary Heap) & O(N) Heapify',
        detail:
          'push(fixUp)와 pop(fixDown)은 O(log N), top은 O(1). 기존 배열을 Bottom-Up으로 fixDown하면 리프에 가까울수록 노드가 많고 이동 거리가 짧아 O(N)에 힙을 구성합니다.',
      },
      {
        title: '고급 정렬 트레이드오프',
        detail:
          'Merge Sort(항상 O(N log N), 안정, O(N) 공간), Quick Sort(평균 O(N log N), 제자리, 불안정, 캐시 최강), Heap Sort(항상 O(N log N), O(1) 공간, 불안정).',
      },
      {
        title: '선형 시간 정렬과 QuickSelect',
        detail:
          '비교 기반 정렬 하한은 Ω(N log N)이지만, 값 범위가 제한된 정수는 Counting/Radix Sort로 O(N+K) 정렬 가능. K번째 원소 찾기는 QuickSelect로 평균 O(N)!',
      },
    ],
    codeOrExample: {
      title: 'C++ 커스텀 Comparator로 최소 힙(priority_queue) 선언하기',
      content: `#include <queue>
#include <vector>
using namespace std;

// 주의: std::priority_queue는 기본이 최대 힙(less)이므로
// 최소 힙을 만들려면 greater 또는 반대 비교 펑터를 넘긴다!
struct Node { int id; int dist; };
struct CompareDist {
    bool operator()(const Node &a, const Node &b) const {
        return a.dist > b.dist;   // dist가 작은 쪽이 top에 오도록!
    }
};

priority_queue<Node, vector<Node>, CompareDist> min_pq;`,
    },
    pitfalls: [
      'C++ std::priority_queue Comparator에서 a < b를 반환하면 최대 힙, a > b를 반환하면 최소 힙입니다(std::sort와 정반대 방향이라 시험/프로젝트 실수 1순위!).',
      'Counting/Radix Sort가 안정(Stable)하게 동작하려면 누적합 배열을 뒤에서 앞으로(역순) 채워 넣어야 합니다.',
    ],
    practiceTask:
      '0-based vector<T>로 fixUp, fixDown, 그리고 Bottom-Up buildHeap을 직접 구현하고, pairing heap / binary heap / sorted array 우선순위 큐의 연산별 복잡도를 표로 정리해 보세요.',
    quizzes: [
      {
        question: 'C++ std::priority_queue에서 dist 값이 "가장 작은" 노드가 top()에 오도록 하려면 Comparator(a, b)는 언제 true를 반환해야 할까요?',
        options: ['a.dist < b.dist', 'a.dist > b.dist', 'a.dist == b.dist', 'a.dist <= b.dist'],
        answerIndex: 1,
        explanation:
          'priority_queue는 comp(a, b)가 true일 때 a가 b보다 우선순위가 "낮다"고 판단하므로, dist가 큰 a의 우선순위를 낮추려면 a.dist > b.dist를 반환해야 합니다.',
      },
      {
        question: '정렬되지 않은 배열에서 K번째로 작은 원소를 평균 O(N) 시간에 찾는 알고리즘은?',
        options: ['Merge Sort', 'Heap Sort', 'QuickSelect', 'Binary Search'],
        answerIndex: 2,
        explanation:
          'QuickSelect는 Quick Sort의 파티션 후 K가 속한 한쪽 절반만 재귀 탐색하므로 N + N/2 + N/4 + ... = 평균 O(N)입니다.',
      },
    ],
    resources: [
      {
        label: 'VisuAlgo — 정렬 & Binary Heap 시각화',
        url: 'https://visualgo.net/en/sorting',
        type: 'interactive',
      },
      {
        label: 'UMich EECS 281 공식 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
    ],
  },

  'um-281-3': {
    summary:
      'EECS 281 P3(SillyQL 인메모리 DB)에서 std::unordered_map(해시 테이블)과 std::map(균형 트리) 중 무엇을 언제 써야 하는지 결정하는 핵심 단원입니다.',
    keyPoints: [
      {
        title: '해시 테이블 (unordered_map): 평균 O(1) vs 최악 O(N)',
        detail:
          'Separate Chaining과 Open Addressing(선형 탐사, 이차 탐사, 이중 해싱)의 차이를 비교합니다. 적재율 α가 임계치를 넘으면 리해싱(Rehashing)을 수행합니다.',
      },
      {
        title: '자가 균형 BST (AVL & Red-Black Tree — std::map)',
        detail:
          '최악에도 O(log N) 보장 + 키가 정렬되어 있어 범위 검색(lower_bound/upper_bound)이 가능합니다. AVL은 균형 인수 |hL - hR| ≤ 1을 회전(LL/RR/LR/RL)으로 유지합니다.',
      },
      {
        title: 'P3 실전 선택 기준: Hash vs BST',
        detail:
          '= 동등 조건 조회만 필요하면 unordered_map(O(1)), < / > 범위 쿼리나 정렬 출력이 필요하면 map(O(log N))을 선택합니다.',
      },
    ],
    codeOrExample: {
      title: 'AVL 트리 4가지 회전 케이스 & C++ 범위 검색',
      content: `AVL 불균형 4케이스 (노드 z에서 |BF| = 2):
  LL → Right Rotate(z)
  RR → Left Rotate(z)
  LR → Left Rotate(z->left) 후 Right Rotate(z)
  RL → Right Rotate(z->right) 후 Left Rotate(z)

// std::map 범위 조회 [low, high] — O(log N + K)
auto it1 = my_map.lower_bound(low);
auto it2 = my_map.upper_bound(high);
for (auto it = it1; it != it2; ++it) { /* 처리 */ }`,
    },
    pitfalls: [
      'Open Addressing에서 원소를 삭제할 때 빈 슬롯(Empty)으로 바꾸면 뒤쪽 원소 탐색이 끊어집니다. 반드시 Deleted(Tombstone) 상태로 표시해야 합니다.',
      'std::unordered_map에 커스텀 구조체를 키로 쓰려면 operator==와 std::hash 특수화(또는 해시 펑터)가 필요합니다.',
    ],
    practiceTask:
      'AVL 트리에 10, 20, 30, 15, 25를 순서대로 삽입하면서 어떤 노드에서 어떤 회전(RR, RL 등)이 발생하는지 VisuAlgo에서 확인해 보세요.',
    quizzes: [
      {
        question: '데이터베이스 테이블에서 WHERE score >= 80 AND score <= 95 같은 범위 검색을 빠르게 수행하기 위해 선택해야 하는 C++ STL 컨테이너는?',
        options: ['std::unordered_map', 'std::map (Red-Black Tree)', 'std::stack', 'std::queue'],
        answerIndex: 1,
        explanation:
          'std::map은 키가 정렬된 균형 이진 탐색 트리이므로 lower_bound/upper_bound로 O(log N + K) 범위 검색이 가능합니다.',
      },
      {
        question: '개방 주소법(Open Addressing) 해시 테이블에서 원소를 삭제할 때 슬롯을 단순 빈칸(Empty) 대신 Tombstone(Deleted)으로 표시하는 이유는?',
        options: [
          '메모리를 즉시 OS에 반환하기 위해',
          '충돌로 인해 뒤쪽 슬롯에 저장된 다른 키들의 탐색(Probing) 경로가 끊어지지 않게 하기 위해',
          '적재율을 0으로 만들기 위해',
          '해시 함수를 바꾸기 위해',
        ],
        answerIndex: 1,
        explanation:
          '탐색은 빈칸(Empty)을 만나면 키가 없다고 판단하고 종료하므로, 삭제된 자리에 Tombstone을 남겨야 뒤쪽 키를 계속 탐색할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'VisuAlgo — Hash Table 시각화',
        url: 'https://visualgo.net/en/hashtable',
        type: 'interactive',
      },
      {
        label: 'VisuAlgo — AVL 트리 회전 시각화',
        url: 'https://visualgo.net/en/bst',
        type: 'interactive',
      },
    ],
  },

  'um-281-4': {
    summary:
      'EECS 281 P1(격자 탐색 — Stack/Queue 모드 전환)부터 그래프 최단 경로까지! BFS/DFS 구조, DAG 위상 정렬, 그리고 다익스트라·벨만-포드·플로이드-워셜의 조건별 선택법을 익힙니다.',
    keyPoints: [
      {
        title: 'BFS vs DFS와 EECS 281 P1 패턴',
        detail:
          '같은 탐색 루프에서 deque의 pop_front()를 쓰면 BFS(최단 경로), pop_back()을 쓰면 DFS(경로 존재 탐색)가 됩니다. 반드시 "발견(큐/스택에 넣는) 시점"에 discovered 표시!',
      },
      {
        title: '위상 정렬 (Topological Sort, DAG)',
        detail:
          '진입 차수(In-degree) 0인 정점부터 큐에서 꺼내는 Kahn 알고리즘 또는 DFS 종료 역순으로 구합니다. 결과 정점 수가 V보다 적으면 사이클이 존재합니다.',
      },
      {
        title: '최단 경로 3대 알고리즘',
        detail:
          'Dijkstra(음수 간선 불가, 힙 O(E log V)), Bellman-Ford(음수 간선 OK + 음수 사이클 탐지, O(VE)), Floyd-Warshall(모든 쌍, O(V³)).',
      },
    ],
    codeOrExample: {
      title: 'C++ 다익스트라 최단 경로 (우선순위 큐)',
      content: `vector<int> dist(V, INT_MAX);
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
dist[start] = 0;
pq.push({0, start});

while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;          // 구버전 항목 스킵!
    for (auto [v, w] : adj[u]) {
        if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
    }
}`,
    },
    pitfalls: [
      '가중치가 없는 그래프 최단 경로에 굳이 다익스트라 O(E log V)를 쓰면 느립니다. 일반 BFS O(V + E)가 더 빠릅니다.',
      '벨만-포드는 V-1번 모든 간선을 완화한 뒤, V번째 루프에서도 갱신이 일어나면 음수 사이클이 있다고 판정합니다.',
    ],
    practiceTask:
      '2D 격자에서 시작점 S에서 도착점 E까지의 최단 경로를 BFS로 찾고, parent 배열을 역추적(Backtrace)해 경로를 출력하는 C++ 코드를 작성해 보세요.',
    quizzes: [
      {
        question: '음수 가중치 간선이 존재하는 방향 그래프에서 단일 출발점 최단 경로와 음수 사이클 여부를 함께 판별할 수 있는 알고리즘은?',
        options: ['BFS', 'Dijkstra', 'Bellman-Ford', 'Kruskal'],
        answerIndex: 2,
        explanation:
          'Bellman-Ford는 모든 간선을 V-1회 완화하고 V번째 완화 여부를 검사해 음수 간선과 음수 사이클을 모두 처리합니다.',
      },
      {
        question: '선수과목 그래프(DAG)에서 수강 순서를 결정하는 위상 정렬을 Kahn 알고리즘(큐 + 진입 차수)으로 실행했을 때, 최종 결과 리스트에 V개보다 적은 정점만 담겼다면 의미하는 바는?',
        options: [
          '그래프가 트리이다',
          '그래프에 방향 사이클(Cycle)이 존재해 위상 정렬이 불가능하다',
          '간선이 하나도 없다',
          '가중치가 음수이다',
        ],
        answerIndex: 1,
        explanation:
          '사이클에 포함된 정점들은 서로를 기다리느라 진입 차수가 0이 되지 못해 큐에 들어가지 못합니다.',
      },
    ],
    resources: [
      {
        label: 'VisuAlgo — 그래프 탐색 & 최단 경로 시각화',
        url: 'https://visualgo.net/en/sssp',
        type: 'interactive',
      },
      {
        label: 'CP-Algorithms — Dijkstra & Topological Sort',
        url: 'https://cp-algorithms.com/graph/dijkstra_sparse.html',
        type: 'doc',
      },
    ],
  },

  'um-281-5': {
    summary:
      'EECS 281의 최종 보스 프로젝트 P4(TSP — 외판원 순회)는 MST(Prim/Kruskal), 근사 해법(2-opt / Insertion), 그리고 백트래킹 + 가지치기(Branch & Bound)를 하나로 통합합니다!',
    keyPoints: [
      {
        title: 'MST: Prim vs Kruskal 선택 기준',
        detail:
          '밀집 그래프(완전 그래프 E ≈ V², 281 P4 좌표 간 유클리드 거리!)에서는 인접 행렬/배열 기반 Prim이 O(V²) + O(V) 메모리로 Kruskal O(E log E)보다 훨씬 빠르고 메모리도 적게 씁니다!',
      },
      {
        title: 'Union-Find (Disjoint Set Union)',
        detail:
          'Kruskal에서 사이클 판별용으로 사용합니다. 경로 압축(Path Compression) + 랭크 합치기로 연산당 사실상 O(1).',
      },
      {
        title: 'Branch & Bound (genPerms + promising 가지치기)',
        detail:
          '최적 TSP 해를 찾을 때, 현재까지 경로 비용 + 남은 미방문 정점들의 MST 비용 + 연결 간선 2개(Lower Bound) ≥ 현재까지 찾은 최적 해(Upper Bound)이면 그 가지를 즉시 잘라냅니다!',
      },
    ],
    codeOrExample: {
      title: 'EECS 281 P4 핵심: Branch & Bound 가지치기(promising) 구조',
      content: `void genPerms(size_t permLength, double curDist) {
    if (permLength == path.size()) {
        double total = curDist + dist(path.back(), path[0]);
        if (total < bestDist) { bestDist = total; bestPath = path; }
        return;
    }
    if (!promising(permLength, curDist)) return;  // 핵심 가지치기!

    for (size_t i = permLength; i < path.size(); ++i) {
        swap(path[permLength], path[i]);
        genPerms(permLength + 1, curDist + dist(path[permLength-1], path[permLength]));
        swap(path[permLength], path[i]);
    }
}
// promising(): curDist + MST(미방문) + minArm1 + minArm2 < bestDist`,
    },
    pitfalls: [
      '완전 그래프(V=5000)에서 Kruskal을 쓰려고 모든 간선 V²/2 ≈ 1,250만 개를 vector에 저장하면 즉시 메모리 초과(MLE)가 납니다. P4 MST는 반드시 배열 기반 Prim(O(V) 공간)을 쓰세요!',
      'Branch & Bound에서 초기 bestDist를 ∞로 두면 초반 가지치기가 약합니다. 먼저 빠른 휴리스틱(Nearest Insertion / 2-opt)으로 좋은 Upper Bound를 구해두면 탐색 속도가 수십 배 빨라집니다.',
    ],
    practiceTask:
      '평면 위 N개 점에 대해 간선 배열을 만들지 않고 O(V) 메모리(visited, minDist, parent 3개 배열)만으로 Prim MST 총 길이를 구하는 함수를 C++로 작성해 보세요.',
    quizzes: [
      {
        question: '정점 V=4,000개인 완전 유클리드 그래프(모든 쌍에 간선 존재, E ≈ 800만)에서 메모리 사용량을 최소화하며 MST를 구할 때 가장 적합한 알고리즘은?',
        options: [
          '모든 간선을 정렬하는 Kruskal',
          '선형 탐색 기반 Prim (O(V²) 시간, O(V) 메모리)',
          'Floyd-Warshall',
          'Bellman-Ford',
        ],
        answerIndex: 1,
        explanation:
          '밀집 그래프(E ≈ V²)에서는 선형 Prim이 O(V²) 시간으로 힙 Prim O(V² log V)이나 Kruskal O(V² log V)보다 빠르고, 간선을 저장하지 않아 메모리도 O(V)만 씁니다.',
      },
      {
        question: 'TSP Branch & Bound의 promising() 함수에서 미방문 정점들의 MST 길이를 하한(Lower Bound)으로 사용할 수 있는 이유는?',
        options: [
          'MST가 항상 해밀턴 경로보다 길기 때문에',
          '미방문 정점들을 잇는 어떤 단순 경로도 스패닝 트리의 일종이므로 최소 스패닝 트리(MST)보다 짧을 수 없기 때문에',
          'MST는 음수 가중치만 허용해서',
          'MST는 O(1)에 계산되어서',
        ],
        answerIndex: 1,
        explanation:
          '모든 미방문 정점을 방문하는 경로 자체가 하나의 스패닝 트리이므로 그 길이는 항상 MST 길이 이상(유효한 하한)입니다.',
      },
    ],
    resources: [
      {
        label: 'VisuAlgo — MST (Prim / Kruskal) 시각화',
        url: 'https://visualgo.net/en/mst',
        type: 'interactive',
      },
      {
        label: 'UMich EECS 281 공식 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
    ],
  },

  'um-281-6': {
    summary:
      '동적 계획법(DP)은 EECS 281 기말고사와 테크 인터뷰의 단골 주제입니다. 중복 부분 문제를 캐싱해 지수 시간을 다항 시간으로 줄이며, 상태 정의 → 점화식 → 기저 조건 → 공간 최적화 4단계를 숙달해야 합니다.',
    keyPoints: [
      {
        title: 'Top-Down (Memoization) vs Bottom-Up (Tabulation)',
        detail:
          'Top-Down은 재귀 + 캐시 배열로 도달 가능한 상태만 계산합니다. Bottom-Up은 반복문으로 작은 부분 문제부터 채워 스택 오버플로우 위험이 없고 공간 최적화(2행 → 1행)가 쉽습니다.',
      },
      {
        title: '필수 4대 유형: 0/1 Knapsack, LCS, LIS, Edit Distance',
        detail:
          '상태 정의를 문장으로 먼저 명확히 쓰세요. 예: dp[i][j] = A[0..i-1]을 B[0..j-1]로 바꾸는 최소 편집 횟수.',
      },
      {
        title: '경로 복원 (Backtracking DP Table)',
        detail:
          '최적 "값"만 구하는 게 아니라 어떤 선택을 했는지 복원하려면 최종 dp[n][m]에서 점화식이 온 방향을 거꾸로 따라갑니다.',
      },
    ],
    codeOrExample: {
      title: '0/1 배낭 문제 (C++ 1차원 공간 최적화)',
      content: `int knapsack01(const vector<int> &w, const vector<int> &v, int W) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < w.size(); ++i) {
        // 같은 물건 중복 선택 방지를 위해 반드시 W -> w[i] 역순!
        for (int cap = W; cap >= w[i]; --cap) {
            dp[cap] = max(dp[cap], dp[cap - w[i]] + v[i]);
        }
    }
    return dp[W];
}`,
    },
    pitfalls: [
      '0/1 Knapsack 1차원 배열에서 cap을 오름차순으로 돌면 한 물건을 무한 번 쓰는 Unbounded Knapsack이 됩니다.',
      '메모이제이션 초기값을 0으로 두면 실제 답이 0인 상태와 미계산 상태를 구분하지 못해 재계산이 반복됩니다. 미계산 표시는 -1이나 별도 bool 배열을 쓰세요.',
    ],
    practiceTask:
      '두 문자열 word1="kitten", word2="sitting"의 최소 편집 거리(Edit Distance: 삽입/삭제/교체)를 Bottom-Up DP로 구현하고 O(min(N,M)) 공간으로 줄여 보세요.',
    quizzes: [
      {
        question: 'DP를 적용할 수 있는 문제의 두 가지 핵심 조건은?',
        options: [
          '최적 부분 구조와 중복 부분 문제',
          '탐욕 선택 속성과 선형 독립성',
          '음수 간선 없음과 이분성',
          'O(1) 공간과 안정 정렬',
        ],
        answerIndex: 0,
        explanation:
          '부분 문제의 최적해로 전체 최적해를 구성할 수 있고(최적 부분 구조), 같은 부분 문제가 반복 호출될 때(중복 부분 문제) DP가 유효합니다.',
      },
      {
        question: '1차원 배열 dp[cap]로 0/1 Knapsack을 구현할 때 cap을 큰 값에서 작은 값(역순)으로 순회하는 이유는?',
        options: [
          '캐시 적중률을 높이기 위해',
          '현재 물건 i를 같은 반복 단계에서 중복 선택하는 것을 막기 위해',
          '배열 음수 인덱스를 허용하기 위해',
          '정렬 순서를 맞추기 위해',
        ],
        answerIndex: 1,
        explanation:
          '역순으로 갱신해야 dp[cap - w[i]]가 이전 물건(i-1)까지의 상태임을 보장합니다.',
      },
    ],
    resources: [
      {
        label: 'CP-Algorithms — Dynamic Programming 입문',
        url: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html',
        type: 'doc',
      },
      {
        label: '백준 12865번 — 평범한 배낭 (0/1 Knapsack 실습)',
        url: 'https://www.acmicpc.net/problem/12865',
        type: 'practice',
      },
    ],
  },
};
