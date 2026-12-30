import { TopicStudyGuide } from '../../types';

export const EECS281_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 281 · Data Structures & Algorithms =====================
  'um-281-1': {
    summary:
      '점근 복잡도(Asymptotic Complexity), 점화식(Recurrence Relations), 그리고 분할 상환 분석(Amortized Analysis)은 EECS 281 전체를 관통하는 알고리즘 성능 평가의 언어입니다. 단순히 코드가 정답을 내는 것을 넘어, 주어진 시간·메모리 예산 안에서 수백만 건의 입력을 처리할 수 있는지 구현 전에 수학적으로 판별하게 해 줍니다. 특히 UMich EECS 281의 모든 프로젝트(P1 Search, P2 Priority Queue, P3 SillyQL, P4 TSP)의 Autograder는 엄격한 런타임·메모리 제한을 두고 있어, 한 단계의 비효율적인 자료구조 선택(예: O(N) 삽입 반복으로 O(N²) 폭증)만으로도 곧바로 Time Limit Exceeded(TLE)를 맞게 됩니다.',
    sections: [
      {
        heading: '1. 점근 표기법의 엄밀한 정의 (O, Ω, Θ, o, ω)와 성장률 계층',
        body: [
          '알고리즘의 실행 시간은 CPU 클럭, 컴파일러 최적화 수준, 캐시 상태에 따라 달라지므로 하드웨어에 독립적인 성장률(Order of Growth)을 비교해야 합니다. 점근 분석은 입력 크기 n이 무한히 커질 때(n → ∞) 실행 시간 함수 T(n)의 지배항(dominant term)만을 남기고 최고차항의 상수 계수와 저차항을 제거합니다.',
          'Big-O(O)는 상한(upper bound, ≤에 해당), Big-Omega(Ω)는 하한(lower bound, ≥에 해당), Big-Theta(Θ)는 상한과 하한이 일치하는 점근적 동치(=에 해당)를 의미합니다. 많은 학생들이 Big-O를 "최악의 경우(Worst Case)"와 혼동하지만, Big-O는 함수의 상한을 나타내는 수학적 표기일 뿐이며 Best Case, Average Case, Worst Case 각각에 대해 O, Ω, Θ를 모두 서술할 수 있습니다.',
          '극한 판정법(Limit Test)을 사용하면 복잡한 두 함수 f(n)과 g(n)의 관계를 빠르게 판별할 수 있습니다. lim(n→∞) f(n)/g(n)의 값이 0이면 f ∈ o(g)(엄격히 느리게 성장), 0이 아닌 양의 상수 c이면 f ∈ Θ(g), ∞이면 f ∈ ω(g)입니다. 로피탈 정리(L’Hôpital’s Rule)나 로그 변환을 병행하면 다항식, 로그, 지수, 팩토리얼 간의 관계를 빈틈없이 증명할 수 있습니다.',
        ],
        bullets: [
          'Big-O: f(n) ∈ O(g(n)) ⇔ ∃ c > 0, n₀ ≥ 0 s.t. ∀ n ≥ n₀, 0 ≤ f(n) ≤ c · g(n)',
          'Big-Ω: f(n) ∈ Ω(g(n)) ⇔ ∃ c > 0, n₀ ≥ 0 s.t. ∀ n ≥ n₀, 0 ≤ c · g(n) ≤ f(n)',
          'Big-Θ: f(n) ∈ Θ(g(n)) ⇔ f(n) ∈ O(g(n)) ∧ f(n) ∈ Ω(g(n)) (타이트한 점근 경계)',
          '표준 성장률 계층: O(1) < O(log log n) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!) < O(nⁿ)',
          '로그 밑 변환 법칙: log_a(n) = log_b(n) / log_b(a)이므로 임의의 상수 밑(>1)에 대해 Θ(log_a n) = Θ(log_b n)이지만, 지수에서는 2ⁿ ∉ Θ(3ⁿ)임에 주의',
        ],
      },
      {
        heading: '2. 재귀 알고리즘과 점화식 풀이 (Substitution, Recursion Tree, Master Theorem)',
        body: [
          '분할 정복(Divide and Conquer)이나 재귀 탐색 알고리즘의 시간 복잡도는 자기 자신을 호출하는 점화식 T(n)으로 표현됩니다. 점화식을 닫힌 형태(closed form)로 푸는 세 가지 대표 도구는 치환법(Substitution Method), 재귀 트리(Recursion Tree), 그리고 마스터 정리(Master Theorem)입니다.',
          '재귀 트리는 각 재귀 깊이(level)마다 생성되는 부분 문제의 개수와 각 부분 문제가 수행하는 비재귀 작업량(combine/partition 비용)을 시각적으로 합산합니다. 루트 레벨의 비용이 지배적인지, 리프(기저 사례)의 총 개수가 지배적인지, 아니면 모든 레벨의 비용이 균등해 레벨 수(트리의 높이)만큼 곱해지는지를 직관적으로 파악할 수 있습니다.',
          '마스터 정리는 T(n) = aT(n/b) + f(n) (단, a ≥ 1, b > 1) 형태의 점화식을 한 번에 분류합니다. 핵심은 리프의 총 작업량에 해당하는 임계 함수 n^(log_b a)와 루트의 결합 작업량 f(n)을 다항식 비율(n^ε)로 비교하는 것입니다. 주의할 점은 두 함수의 차이가 다항식 배수(n^ε)가 아니라 로그 배수일 때(예: f(n) = n log n, n^(log_b a) = n)는 표준 3가지 케이스가 아닌 확장 마스터 정리(Case 2 with log^k n)를 적용해야 한다는 것입니다.',
        ],
        bullets: [
          'Master Theorem Case 1 (리프 지배): f(n) = O(n^(log_b a − ε)) for some ε > 0 ⇒ T(n) = Θ(n^(log_b a))',
          'Master Theorem Case 2 (전 레벨 균등, 확장형): f(n) = Θ(n^(log_b a) · log^k n) (k ≥ 0) ⇒ T(n) = Θ(n^(log_b a) · log^(k+1) n)',
          'Master Theorem Case 3 (루트 지배): f(n) = Ω(n^(log_b a + ε)) 및 정규성 조건 a·f(n/b) ≤ c·f(n) (c < 1) ⇒ T(n) = Θ(f(n))',
          '감소형 점화식(Subtract-and-Conquer): T(n) = T(n − 1) + c ⇒ Θ(n), T(n) = T(n − 1) + n ⇒ Θ(n²), T(n) = 2T(n − 1) + c ⇒ Θ(2ⁿ)',
          'T(n) = T(n/2) + O(1)은 a=1, b=2, n^(log₂1)=n⁰=1이므로 Case 2(k=0)에 의해 Θ(log n) (이진 탐색)',
        ],
      },
      {
        heading: '3. 분할 상환 분석 (Amortized Analysis): Aggregate, Accounting, Potential',
        body: [
          'std::vector::push_back()은 용량(capacity)이 가득 찼을 때 새 배열을 할당하고 기존 원소 N개를 모두 복사하므로 최악의 단일 호출 비용은 Θ(N)입니다. 하지만 N번 연속 호출할 때 매번 복사가 일어나는 것은 아니므로, 단순히 최악 비용을 N배 해 O(N²)이라고 평가하면 지나치게 비관적인 상한이 됩니다.',
          '분할 상환 분석은 임의의 m번 연산 시퀀스의 총 최악 비용을 m으로 나눈 "연산당 보장 평균 비용"을 구합니다. 확률적 입력 분포에 의존하는 Average-Case Analysis와 달리, Amortized Analysis는 어떤 악의적인 입력 시퀀스에 대해서도 결정론적으로 성립하는 엄밀한 상한입니다.',
          '대표적인 세 기법은 다음과 같습니다. (1) 집계 분석(Aggregate Method)은 n번 연산의 총비용 T(n)을 직접 합산해 T(n)/n을 구합니다. (2) 회계 방법(Accounting/Banker’s Method)은 값싼 연산에 여유 크레딧(amortized cost)을 미리 적립해 두었다가 비싼 연산이 발생할 때 적립금을 지출하며, 잔액이 절대 음수가 되지 않음을 보입니다. (3) 잠재 함수 방법(Potential Method)은 자료구조의 상태 D_i에 비음수 에너지 Φ(D_i) ≥ Φ(D₀)를 정의해 ĉ_i = c_i + Φ(D_i) − Φ(D_{i−1})로 상환 비용을 계산합니다.',
        ],
        bullets: [
          'Aggregate Method: m번 연산의 총 실제 비용 Σ c_i ≤ T(m)이면, 연산당 분할 상환 비용은 T(m) / m',
          'Accounting Method: 모든 시점 t에서 Σ(i=1..t) ĉ_i ≥ Σ(i=1..t) c_i (누적 크레딧 ≥ 0) 유지',
          'Potential Method: ĉ_i = c_i + Φ(D_i) − Φ(D_{i−1}), 단 모든 i에 대해 Φ(D_i) ≥ Φ(D₀)이면 Σ c_i ≤ Σ ĉ_i',
          '동적 배열 2배 확장(capacity 1→2→4→8…): push_back당 3 크레딧 부과(1은 본인 삽입, 1은 본인 향후 복사, 1은 앞 절반 파트너의 향후 복사) ⇒ O(1) amortized',
          '이진 카운터 증가(k비트): i번째 비트는 2^i번마다 한 번씩 뒤집히므로 n번 증가 시 총 플립 수 < 2n ⇒ O(1) amortized',
        ],
      },
      {
        heading: '4. EECS 281 실전 시간·메모리 예산과 최악 vs 평균 복잡도',
        body: [
          'C++ 기반의 EECS 281 Autograder 채점 환경(보통 -O3 최적화 기준)에서는 1초당 대략 10⁸회 내외의 단순 연산을 수행할 수 있다고 어림잡는 것이 실무적 기준입니다. 입력 크기 N이 10⁵일 때 O(N log N)은 약 1.7×10⁶ 연산으로 0.1초 이내에 끝나지만, O(N²)은 10¹⁰ 연산으로 수십 초가 걸려 즉시 시간 초과가 발생합니다.',
          '또한 시간 복잡도만큼 중요한 것이 공간 복잡도(Auxiliary Space vs Total Space)와 상수 인자(Constant Factor)입니다. P1(Search)에서 거대한 3D 맵을 `std::vector`에 저장할 때 불필요한 `int` 대신 `uint8_t`나 `char`를 쓰거나, `std::vector`의 `reserve()`를 사전에 호출해 재할당 시 2배 피크 메모리를 막는 것은 Autograder 메모리 제한(예: 64MB~256MB) 통과를 가르는 결정적 습관입니다.',
        ],
        bullets: [
          'Auxiliary Space(보조 공간): 입력 데이터 자체를 제외하고 알고리즘이 추가로 쓰는 힙·스택 메모리 (재귀 호출 스택 깊이 포함!)',
          '공간 재사용: 깊이 d인 재귀 함수가 각 프레임당 O(1) 변수를 쓰면 스택 공간은 Θ(d) (예: 균형 트리 DFS는 Θ(log N), 편향 트리는 Θ(N))',
          'Hidden Cost 주의: 함수 인자로 `std::vector<int> v`를 값으로 전달(pass-by-value)하면 매 호출마다 Θ(N) 복사가 숨어 들어 전체가 O(N²)으로 악화됨 → `const std::vector<int>&` 필수',
          '컴파일러 최적화(-O3)가 루프 불변식을 정리해 주더라도 점근적 차수(예: O(N²) vs O(N log N))는 절대 바꿔주지 못함',
        ],
      },
    ],
    comparisonTable: {
      title: '대표 시간 복잡도 계층 및 EECS 281 실전 허용 입력 크기(1초 기준)',
      headers: ['복잡도', '명칭', '대표 알고리즘 / 연산', 'N = 1000 연산 수', '1초 내 대략적 최대 N'],
      rows: [
        ['O(1)', '상수 (Constant)', '배열 인덱스 접근, 해시 평균 조회, push_back (amortized)', '1', '무제한 (메모리 한계)'],
        ['O(log N)', '로그 (Logarithmic)', '이진 탐색(Binary Search), AVL/RB 트리 탐색', '~10', '10¹⁸ 이상'],
        ['O(N)', '선형 (Linear)', '단일 스캔, Floyd BuildHeap, BFS/DFS (V+E)', '10³', '~10⁷ – 10⁸'],
        ['O(N log N)', '선형 로그 (Linearithmic)', 'Mergesort, Heapsort, std::sort, Kruskal MST', '~10⁴', '~10⁶'],
        ['O(N²)', '이차 (Quadratic)', '이중 루프, Insertion Sort 최악, Dense Prim (V²)', '10⁶', '~10⁴'],
        ['O(2ᴺ) / O(N!)', '지수 / 팩토리얼', '부분집합 전수 탐색, 가지치기 없는 순열 TSP (P4)', '우주 나이 초과', 'N ≤ 20–25 (2ᴺ) / N ≤ 11 (N!)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 재귀 트리와 확장 마스터 정리로 T(n) = 2T(n/2) + n log n 풀기',
        problem:
          '점화식 T(n) = 2T(n/2) + n log₂ n (기저 조건 T(1) = 1, n은 2의 거듭제곱)의 정확한 점근 복잡도 Θ(·)를 구하고, 표준 마스터 정리 Case 3을 잘못 적용했을 때 왜 오류가 나는지 설명하시오.',
        steps: [
          '1단계 (파라미터 식별): a = 2, b = 2, f(n) = n log₂ n입니다. 따라서 임계 함수는 n^(log_b a) = n^(log₂ 2) = n¹ = n입니다.',
          '2단계 (표준 Case 3 함정 점검): f(n) = n log₂ n은 n보다 점근적으로 크지만, 비율 f(n)/n = log₂ n은 어떤 양의 상수 ε > 0에 대해서도 n^ε보다 작습니다(log n = o(n^ε)). 따라서 다항식 차이 조건(f(n) = Ω(n^(1+ε)))을 만족하지 못해 표준 Case 3은 적용 불가합니다.',
          '3단계 (확장 마스터 정리 Case 2 적용): f(n) = Θ(n^(log_b a) · log^k n) 형태에서 k = 1 ≥ 0이 정확히 성립합니다. 확장 Case 2 공식에 따라 T(n) = Θ(n^(log_b a) · log^(k+1) n) = Θ(n log² n)을 얻습니다.',
          '4단계 (재귀 트리로 교차 검증): 깊이 i (0 ≤ i ≤ log₂ n − 1)에는 2^i개의 노드가 있고, 각 노드의 입력 크기는 n / 2^i입니다. 따라서 깊이 i의 총 비재귀 작업량은 2^i · (n / 2^i) · log₂(n / 2^i) = n · (log₂ n − i)입니다.',
          '5단계 (전체 합산): i = 0부터 log₂ n − 1까지 합산하면 Σ n(log₂ n − i) = n · (1 + 2 + … + log₂ n) = n · [log₂ n (log₂ n + 1) / 2] = Θ(n log² n)이며, 리프 작업량 n · T(1) = n을 더해도 지배항은 Θ(n log² n)으로 완벽히 일치합니다.',
        ],
        answer: 'T(n) = Θ(n log² n). f(n)과 n^(log_b a)의 차이가 다항식(n^ε)이 아닌 로그 배수이므로 확장 Case 2를 써야 합니다.',
      },
      {
        title: '예제 2: 동적 배열 2배 확장 vs 상수(+k) 증가 전략의 분할 상환 비용 비교',
        problem:
          '초기 용량 1인 빈 동적 배열에 N번 push_back을 수행할 때, (A) 용량이 가득 차면 2배로 늘리는 전략과 (B) 용량이 가득 차면 상수 k = 100만큼 늘리는 전략의 분할 상환 비용을 잠재 함수(Potential Method) 및 집계 분석(Aggregate Method)으로 비교하시오.',
        steps: [
          '1단계 (전략 A - 잠재 함수 정의): 현재 원소 수를 n, 용량을 c라 하고 잠재 함수를 Φ(n, c) = 2n − c로 정의합니다. 항상 c/2 ≤ n ≤ c이므로(초기 삽입 이후) Φ ≥ 0이 유지됩니다(초기 빈 상태 n=0, c=0은 Φ=0).',
          '2단계 (전략 A - 재할당 없는 삽입): n < c일 때 실제 비용 c_i = 1입니다. 삽입 후 원소 수는 n+1, 용량은 c 그대로이므로 ΔΦ = (2(n+1) − c) − (2n − c) = +2. 따라서 상환 비용 ĉ_i = c_i + ΔΦ = 1 + 2 = 3입니다.',
          '3단계 (전략 A - 2배 재할당 삽입): n = c일 때 새 배열 크기 2c를 할당하고 기존 n개를 복사한 뒤 새 원소를 넣으므로 실제 비용 c_i = n + 1입니다. 삽입 후 상태는 (n+1, 2n)이므로 ΔΦ = (2(n+1) − 2n) − (2n − n) = 2 − n. 따라서 ĉ_i = (n + 1) + (2 − n) = 3 = O(1)입니다.',
          '4단계 (전략 B - +100 증가 집계 분석): 용량이 100, 200, 300, …, 100m(=N)에 도달할 때마다 기존 원소 전체를 복사합니다. 총 복사 비용은 100 + 200 + … + 100(m−1) = 100 · m(m−1)/2 = Θ(m²) = Θ((N/100)²) = Θ(N²)입니다.',
          '5단계 (전략 B - 연산당 비용): N번 삽입의 총비용이 Θ(N²)이므로 연산당 분할 상환 비용은 Θ(N²)/N = Θ(N)이 되어 상수 증가 전략은 기하급수적 증가(×2, ×1.5 등)와 점근적으로 완전히 다른 성능을 보입니다.',
        ],
        answer: '2배 확장 전략은 ĉ_i = 3 = O(1) amortized인 반면, +100 상수 증가 전략은 총비용 Θ(N²), 연산당 Θ(N) amortized입니다.',
      },
    ],
    codeExample: {
      title: 'C++ 동적 배열 2배 확장(Amortized O(1)) 구현 및 비용 추적기',
      language: 'cpp',
      code: `#include <iostream>
#include <utility>

template <typename T>
class DoublingVector {
    T* data_ = nullptr;
    std::size_t size_ = 0;
    std::size_t cap_ = 0;
    std::size_t totalOps_ = 0; // 실제 쓰기/복사 연산 누적 카운트

    void grow(std::size_t newCap) {
        T* next = new T[newCap];
        for (std::size_t i = 0; i < size_; ++i) {
            next[i] = std::move(data_[i]); // 기존 원소 이동/복사: O(size_)
            ++totalOps_;
        }
        delete[] data_;
        data_ = next;
        cap_ = newCap;
    }

public:
    ~DoublingVector() { delete[] data_; }

    void push_back(const T& val) {
        if (size_ == cap_) {
            grow(cap_ == 0 ? 1 : cap_ * 2); // 기하급수적(2배) 확장
        }
        data_[size_++] = val;
        ++totalOps_; // 새 원소 쓰기: 1 연산
    }

    double amortizedCost() const {
        return size_ == 0 ? 0.0 : static_cast<double>(totalOps_) / size_;
    }
};

int main() {
    DoublingVector<int> vec;
    for (int i = 0; i < 1025; ++i) vec.push_back(i);
    // 1025번째에서 1024개 복사 발생: 총 연산 = 1025 + (1+2+4+...+1024) = 3072 -> ~2.997 (< 3!)
    std::cout << "Amortized ops/push: " << vec.amortizedCost() << '\\n';
}`,
      walkthrough: [
        '`grow(newCap)`는 새 힙 배열을 할당하고 기존 `size_`개 원소를 옮긴 뒤 이전 버퍼를 해제합니다. 단일 호출의 최악 비용은 Θ(size_)입니다.',
        '`push_back`에서 `cap_ == 0 ? 1 : cap_ * 2`로 용량을 2배씩 키우면, 크기 N에 도달하기까지 발생한 총 복사 횟수는 1 + 2 + 4 + … + 2^k < 2N으로 엄격히 제한됩니다.',
        '1025번째 원소를 넣는 순간(최악의 재할당 직후)에도 `totalOps_`는 1025 + 2047 = 3072로, 연산당 평균은 2.997이며 이론적 상환 상한인 3을 결코 넘지 않습니다.',
        '실제 EECS 281 프로젝트에서는 최종 크기 N을 미리 알거나 추정할 수 있다면 `vec.reserve(N)`을 호출해 재할당 복사 비용과 2배 피크 메모리를 아예 0으로 제거해야 합니다.',
      ],
    },
    pitfalls: [
      'Big-O와 Worst Case 혼동: "QuickSort의 최선 경우는 Ω(N log N)이고 최악은 O(N²)"처럼 케이스(입력 조건)와 점근 기호(함수의 상·하한)는 별개의 축입니다. "QuickSort는 O(N³)이다"도 수학적으로는 참(느슨한 상한)입니다.',
      'Amortized O(1)을 Worst-case O(1)로 오해: 실시간 시스템이나 단일 연산 지연 시간이 중요한 상황에서는 `std::vector::push_back`이 간헐적으로 Θ(N) 스파이크를 일으킵니다.',
      '중첩 루프 함정: 바깥 루프가 `for (int i = 1; i < n; i *= 2)`이고 안쪽 루프가 `for (int j = 0; j < i; ++j)`일 때, 많은 학생이 O(n log n)으로 오답을 적지만 실제 합은 1 + 2 + 4 + … + n = Θ(n)입니다.',
      'C++ 값 전달(Pass-by-value)과 문자열 연결: 재귀 함수 인자에 `&`를 빠뜨리거나 루프 안에서 `s = s + ch`(매번 새 문자열 복사, 총 O(N²)) 대신 `s += ch`(분할 상환 O(1))를 쓰지 않아 EECS 281 Autograder에서 TLE를 자주 겪습니다.',
    ],
    practiceTask:
      '동적 배열이 2배 확장(size == cap일 때 cap ← 2·cap)뿐 아니라 축소(pop_back으로 size == cap/4가 되면 cap ← cap/2)까지 지원한다고 하자. 왜 size == cap/2일 때 곧바로 절반으로 줄이면 분할 상환 O(1)이 깨지는지 반례 시퀀스를 제시하고, size == cap/4 규칙이 왜 O(1) amortized를 보장하는지 잠재 함수로 증명하시오.',
    practiceHint:
      'size == cap/2에서 바로 축소하면 확장 직후 경계선에서 push_back과 pop_back을 번갈아 호출하는 "진동(thrashing)" 공격이 가능합니다. 잠재 함수는 용량의 절반(cap/2)을 기준으로 크기가 커질 때와 작아질 때 모두 양수가 되도록 구간별로 정의해 보세요.',
    practiceSolution:
      '1) 반례(1/2 축소 실패): cap = N, size = N 상태에서 push_back 1회 → cap = 2N, size = N+1 (비용 N). 곧바로 pop_back 1회 → size = N = cap/2이므로 즉시 축소되어 cap = N (비용 N). 이후 push/pop을 k번 반복하면 매 연산마다 Θ(N) 복사가 발생해 분할 상환 비용이 Θ(N)으로 폭증합니다.\n2) 1/4 축소 증명: Φ(n, c) = (n ≥ c/2 이면 2n − c, n < c/2 이면 c/2 − n)으로 정의합니다. 항상 Φ ≥ 0이며 확장·축소 직후(n = c/2)에는 Φ = 0입니다.\n- 확장(n = c → c_new = 2c): 실제 비용 n+1, ΔΦ = (2(n+1) − 2n) − (2n − n) = 2 − n ⇒ ĉ = 3.\n- 축소(n = c/4에서 pop → c_new = c/2, n_new = c/4 − 1): 실제 비용 c/4, 축소 전 Φ = c/2 − c/4 = c/4, 축소 후 Φ = c/4 − (c/4 − 1) = 1 ⇒ ΔΦ = 1 − c/4 ⇒ ĉ = c/4 + (1 − c/4) = 1 (pop 자체 비용 포함 시 ≤ 2).\n- 일반 push/pop은 실제 비용 1에 |ΔΦ| ≤ 2이므로 모든 연산이 O(1) amortized를 보장합니다.',
    quizzes: [
      {
        question: '점화식 T(n) = 4T(n/2) + n² log n 의 타이트한 점근 복잡도는?',
        options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n² log² n)', 'Θ(n³)'],
        answerIndex: 2,
        explanation:
          'a = 4, b = 2이므로 n^(log_b a) = n^(log₂ 4) = n²입니다. f(n) = n² log n = Θ(n² · log¹ n)이므로 확장 마스터 정리 Case 2(k = 1)에 의해 T(n) = Θ(n² log^(1+1) n) = Θ(n² log² n)입니다.',
      },
      {
        question: '다음 코드의 정확한 시간 복잡도는?\nfor (int i = 1; i < n; i *= 2)\n  for (int j = 0; j < i; ++j) sum++;',
        options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'],
        answerIndex: 1,
        explanation:
          '안쪽 루프 실행 횟수는 1 + 2 + 4 + … + 2^(⌊log₂(n-1)⌋)입니다. 등비수열의 합은 마지막 항의 2배 미만(< 2n)이므로 전체 시간 복잡도는 Θ(n)입니다.',
      },
      {
        question: '분할 상환 분석(Amortized Analysis)에 대한 설명 중 옳은 것은?',
        options: [
          '입력 데이터가 무작위(균등 분포)라는 확률적 가정이 반드시 필요하다.',
          '개별 연산의 최악 시간 복잡도가 O(1)임을 보장한다.',
          '임의의 m번 연산 시퀀스 전체의 최악 총비용을 m으로 나눈 결정론적 상한을 보장한다.',
          '잠재 함수 Φ(D_i)는 연산이 진행될수록 반드시 단조 증가해야 한다.',
        ],
        answerIndex: 2,
        explanation:
          '분할 상환 분석은 확률 분포에 의존하지 않으며 임의의 최악 시퀀스에 대해 총비용 상한을 보장합니다. 개별 연산은 비쌀 수 있고, 잠재 함수는 비싼 연산 시 에너지를 방출하며 감소할 수 있습니다(Φ(D_i) ≥ Φ(D₀)만 만족하면 됨).',
      },
      {
        question: '다음 함수들을 점근 성장률이 느린 것부터 빠른 순으로 올바르게 나열한 것은?\nA = n^(1.5), B = n log² n, C = 2^(log₂ n), D = (1.5)ⁿ',
        options: [
          'C < B < A < D',
          'B < C < A < D',
          'C < A < B < D',
          'B < A < C < D',
        ],
        answerIndex: 0,
        explanation:
          'C = 2^(log₂ n) = n입니다. 따라서 n < n log² n < n^(1.5) < (1.5)ⁿ 순서, 즉 C < B < A < D가 됩니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.006 Introduction to Algorithms (점근 분석·점화식 강의)',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        type: 'video',
      },
      {
        label: 'Godbolt Compiler Explorer (C++ -O3 최적화 어셈블리 확인)',
        url: 'https://godbolt.org/',
        type: 'interactive',
      },
    ],
  },

  'um-281-2': {
    summary:
      'C++ STL 시퀀스 컨테이너의 메모리 레이아웃 이해, 이진 힙(Binary Heap) 기반 우선순위 큐 구현, 그리고 비교·비비교 고급 정렬 알고리즘은 EECS 281의 핵심 축입니다. 특히 EECS 281 Project 2(Priority Queues: Unordered, Sorted, Binary, Pairing Heap 구현 및 주식 거래/광산 시뮬레이션)에서는 직접 힙 불변식을 유지하고 Floyd의 O(N) 상향식 힙화를 구현해야 합니다. 각 컨테이너의 반복자 무효화(Iterator Invalidation) 규칙과 정렬의 안정성(Stability)·제자리성(In-place)을 정확히 이해해야 버그 없는 고성능 코드를 작성할 수 있습니다.',
    sections: [
      {
        heading: '1. STL 시퀀스 컨테이너와 어댑터 (`vector`, `deque`, `list`) 및 반복자 무효화',
        body: [
          'C++ STL은 연속 메모리 기반의 `std::vector`, 청크(고정 크기 블록 배열) 포인터 맵 기반의 `std::deque`, 이중 연결 리스트인 `std::list`를 제공합니다. 점근 복잡도만 보면 `list`의 중간 삽입·삭제가 O(1)로 유리해 보이지만, 현대 CPU의 캐시 지역성(Cache Locality) 때문에 실제로는 포인터 추적(pointer chasing) 비용이 커서 대부분의 경우 연속 메모리인 `vector`나 `deque`가 압도적으로 빠릅니다.',
          '컨테이너 어댑터인 `std::stack`과 `std::queue`는 기본적으로 `std::deque`를 내부 컨테이너로 감쌉니다. 특히 EECS 281 Project 1(Search Container)에서는 단 하나의 `std::deque`로 Stack(DFS: `push_back`/`pop_back`)과 Queue(BFS: `push_back`/`pop_front`)를 모두 O(1)에 구현할 수 있어 코드 중복을 극적으로 줄입니다.',
          '컨테이너 수정 시 기존 포인터·참조·반복자가 유효한지(Iterator Invalidation)는 C++ 시험과 프로젝트 버그의 단골 주제입니다. `vector`는 재할당이 일어나면 모든 반복자가 무효화되며, `deque`는 양 끝 삽입 시 반복자는 무효화되지만 원소에 대한 포인터/참조는 유지된다는 미묘한 차이가 있습니다.',
        ],
        bullets: [
          '`std::vector`: 임의 접근 O(1), 뒤 삽입 O(1) amortized, 앞/중간 삽입 O(N). 재할당 발생 시 모든 반복자·포인터·참조 무효화',
          '`std::deque`: 임의 접근 O(1), 앞·뒤 삽입/삭제 모두 O(1). 양 끝 삽입 시 반복자는 무효화되나 기존 원소 포인터/참조는 유효',
          '`std::list`: 양방향 순회만 가능(임의 접근 O(N)), 반복자 위치 삽입/삭제 O(1), 노드당 앞/뒤 포인터 16바이트 오버헤드, 삭제된 노드 외 반복자 불변',
          '`std::stack` / `std::queue` / `std::priority_queue`: 반복자를 제공하지 않는 어댑터(Adapter)로, 특정 인터페이스만 노출해 오용 방지',
        ],
      },
      {
        heading: '2. 이진 힙(Binary Heap)의 불변식, `fixUp`/`fixDown`, 그리고 O(N) Floyd BuildHeap',
        body: [
          '이진 힙은 두 가지 불변식을 만족하는 완전 이진 트리(Complete Binary Tree)입니다: (1) 구조적 불변식(Structure Property) — 마지막 레벨을 제외한 모든 레벨이 완전히 채워져 있고 마지막 레벨은 왼쪽부터 채워집니다. (2) 힙 순서 불변식(Heap-Order Property) — Max-Heap에서는 모든 부모가 자식보다 크거나 같습니다(Min-Heap은 반대).',
          '완전 이진 트리이므로 포인터 없이 단일 `std::vector`에 빈틈없이 저장할 수 있습니다. 0-indexed 배열 기준 노드 i의 부모는 `(i - 1) / 2`, 왼쪽 자식은 `2*i + 1`, 오른쪽 자식은 `2*i + 2`이며(1-indexed에서는 `i/2`, `2*i`, `2*i + 1`), 이 덕분에 캐시 효율이 매우 높습니다.',
          '원소 삽입(`push`)은 배열 맨 끝에 추가한 뒤 부모와 비교하며 위로 올리는 `fixUp`(percolate up, O(log N))을 수행합니다. 최댓값 제거(`pop`)는 루트를 맨 끝 원소로 덮어쓰고 크기를 줄인 뒤 두 자식 중 더 우선순위가 높은 쪽과 바꾸며 내려가는 `fixDown`(percolate down, O(log N))을 수행합니다. 이미 N개 원소가 배열에 들어있을 때 힙을 구축할 때는 `push`를 N번 호출하면 O(N log N)이지만, 마지막 비단말 노드(`N/2 - 1`)부터 루트까지 역순으로 `fixDown`을 적용하는 Floyd의 상향식 힙화(`updatePriorities`/`make_heap`)는 놀랍게도 Θ(N)에 끝납니다.',
        ],
        bullets: [
          '0-indexed 인덱스 공식: `parent(i) = (i - 1) / 2`, `left(i) = 2*i + 1`, `right(i) = 2*i + 2`',
          '1-indexed 인덱스 공식(EECS 281 강의 슬라이드 방식): `parent(i) = i / 2`, `left(i) = 2*i`, `right(i) = 2*i + 1` (0번 슬롯은 더미 또는 `getElement(k)` 헬퍼로 추상화)',
          'Floyd BuildHeap Θ(N) 증명: 높이 h에 있는 노드 수는 최대 ⌈N / 2^(h+1)⌉개이고 각 `fixDown`은 최대 h번 스왑 ⇒ Σ(h=0..⌊log N⌋) (N / 2^(h+1)) · h ≤ (N/2) · Σ(h / 2^h) = (N/2) · 2 = N = Θ(N)',
          '힙에서는 최댓값(`top()`) 조회만 O(1)이며, 임의 값 검색이나 최솟값(Max-Heap에서) 탐색은 Θ(N) — 최솟값은 반드시 리프 노드(후반부 N/2개) 중 하나에 존재',
        ],
      },
      {
        heading: '3. 비교 기반 정렬의 Ω(N log N) 하한과 Quicksort vs Mergesort vs Heapsort',
        body: [
          '원소 간의 대소 비교(`<`)만으로 동작하는 모든 정렬 알고리즘은 결정 트리(Decision Tree)로 모델링할 수 있습니다. N개 원소의 가능한 순열은 N!개이므로 리프가 최소 N!개 있어야 하며, 이진 트리의 높이 h는 2^h ≥ N!을 만족해야 합니다. 스털링 근사(Stirling’s Approximation)에 의해 log₂(N!) = Θ(N log N)이므로, 어떤 비교 기반 정렬도 최악(및 평균) 비교 횟수 Ω(N log N)을 깰 수 없습니다.',
          'Quicksort는 피벗을 기준으로 배열을 두 파티션으로 나눈 뒤 재귀 정렬합니다. 평균 Θ(N log N)이고 제자리(In-place, 보조 스택 O(log N))이며 캐시 지역성이 뛰어나 실전에서 가장 빠르지만, 이미 정렬된 배열에서 첫 원소를 피벗으로 고르는 등 최악의 분할이 반복되면 Θ(N²)으로 퇴화합니다. 이를 막기 위해 Median-of-Three 피벗 선택이나 Introsort(재귀 깊이가 2 log N을 넘으면 Heapsort로 전환하는 `std::sort`의 실제 구현)를 사용합니다.',
          'Mergesort는 항상 정확히 절반으로 분할하므로 최악의 경우에도 Θ(N log N)을 보장하고 안정 정렬(Stable Sort)이지만, 병합 시 Θ(N) 보조 배열이 필요합니다. Heapsort는 O(1) 추가 공간으로 최악 Θ(N log N)을 보장하지만 불안정(Unstable)하고 배열을 멀리 건너뛰며 접근해 캐시 미스가 잦습니다.',
        ],
        bullets: [
          '비교 정렬 하한: 결정 트리 리프 수 ≥ N! ⇒ 높이 h ≥ log₂(N!) = Ω(N log N)',
          '안정성(Stability): 키 값이 같은 두 원소 A, B가 입력에서 A가 앞섰다면 정렬 후에도 A가 앞에 유지되는 성질 (Mergesort, Insertion Sort, Counting/Radix Sort는 안정)',
          '적응성(Adaptivity): 거의 정렬된 입력에서 더 빨라지는 성질 — Insertion Sort는 역위(inversion) 수가 I개일 때 Θ(N + I)이므로 거의 정렬된 데이터에서는 Θ(N)!',
          'C++ `std::sort`는 Introsort(Quicksort + Heapsort + 작은 구간 Insertion Sort), `std::stable_sort`는 보통 Mergesort 기반(O(N) 버퍼 사용)',
        ],
      },
      {
        heading: '4. 비비교 정렬(Counting/Radix Sort)과 선형 선택(`std::nth_element`)',
        body: [
          '키가 작은 범위의 정수이거나 고정 자릿수 문자열처럼 구조적 정보를 활용할 수 있다면 비교 모델의 Ω(N log N) 장벽을 넘어 O(N)에 정렬할 수 있습니다. Counting Sort는 키 범위가 [0, k)일 때 각 값의 빈도를 세어 누적합(prefix sum)으로 최종 위치를 직접 계산하며, 입력을 뒤에서 앞으로 순회해 배치하면 안정 정렬이 됩니다(시간·공간 Θ(N + k)).',
          'Radix Sort(LSD 방식)는 가장 낮은 자릿수(Least Significant Digit)부터 가장 높은 자릿수까지 매 자릿수마다 안정 정렬(주로 Counting Sort)을 d번 적용합니다. 기수(base)를 b로 잡으면 시간 복잡도는 Θ(d(N + b))이며, 32비트 정수를 8비트씩(b=256, d=4) 끊어 정렬하면 사실상 선형 시간에 끝납니다.',
          '전체 정렬이 필요 없고 k번째로 작은 원소(예: 중앙값)만 필요하다면 Quickselect(`std::nth_element`)를 사용합니다. 파티션 후 k가 속한 한쪽 절반만 재귀 탐색하므로 T(n) = T(n/2) + O(n) = Θ(N) 평균 시간에 끝납니다.',
        ],
        bullets: [
          'Counting Sort: Θ(N + k) 시간, Θ(N + k) 공간. k가 N보다 훨씬 크면(예: 64비트 정수 전체) 비현실적',
          'LSD Radix Sort: 안정 정렬(Stable Sort)을 서브루틴으로 써야만 하위 자릿수 순서가 상위 자릿수 정렬 후에도 보존됨',
          'Quickselect (`std::nth_element`): 평균 Θ(N), 최악 Θ(N²). 호출 후 `a[k]`는 제자리에 오고 왼쪽은 ≤ `a[k]`, 오른쪽은 ≥ `a[k]`로 분할됨',
          'EECS 281 P2 팁: 중앙값만 한 번 구할 때는 `std::sort`(O(N log N)) 대신 `std::nth_element`(O(N))를 쓰면 훨씬 빠름',
        ],
      },
    ],
    comparisonTable: {
      title: '주요 정렬 알고리즘 성능 및 특성 비교 (EECS 281 시험 핵심표)',
      headers: ['알고리즘', 'Best', 'Average', 'Worst', '보조 공간', '안정성(Stable)'],
      rows: [
        ['Insertion Sort', 'Θ(N)', 'Θ(N²)', 'Θ(N²)', 'O(1)', '예 (Stable)'],
        ['Selection Sort', 'Θ(N²)', 'Θ(N²)', 'Θ(N²)', 'O(1)', '아니오 (일반 구현)'],
        ['Mergesort', 'Θ(N log N)', 'Θ(N log N)', 'Θ(N log N)', 'Θ(N)', '예 (Stable)'],
        ['Quicksort', 'Θ(N log N)', 'Θ(N log N)', 'Θ(N²)', 'O(log N) ~ O(N) 스택', '아니오'],
        ['Heapsort', 'Θ(N log N)', 'Θ(N log N)', 'Θ(N log N)', 'O(1)', '아니오'],
        ['Counting / LSD Radix', 'Θ(N+k) / Θ(d(N+b))', 'Θ(N+k) / Θ(d(N+b))', 'Θ(N+k) / Θ(d(N+b))', 'Θ(N+k) / Θ(N+b)', '예 (Stable)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Floyd의 상향식 힙화(Bottom-Up BuildHeap) 단계별 트레이스',
        problem:
          '0-indexed 배열 A = [4, 1, 7, 3, 8, 5, 2] (N = 7)를 Floyd의 알고리즘으로 Max-Heap으로 변환하는 전 과정을 추적하고, 스왑 횟수를 계산하시오.',
        steps: [
          '1단계 (시작 노드 결정): 리프 노드(인덱스 3, 4, 5, 6)는 자식이 없으므로 이미 크기 1인 유효한 Max-Heap입니다. 따라서 마지막 비단말 노드인 i = ⌊N/2⌋ − 1 = 2부터 0까지 역순으로 fixDown을 호출합니다.',
          '2단계 (i = 2, 값 7): 왼쪽 자식 A[5] = 5, 오른쪽 자식 A[6] = 2. 더 큰 자식은 5이며 부모 7 ≥ 5이므로 힙 불변식이 이미 만족됩니다. 스왑 0회. 배열: [4, 1, 7, 3, 8, 5, 2].',
          '3단계 (i = 1, 값 1): 왼쪽 자식 A[3] = 3, 오른쪽 자식 A[4] = 8. 더 큰 자식은 A[4] = 8이며 1 < 8이므로 A[1]과 A[4]를 스왑합니다(스왑 1회). 이동한 위치(인덱스 4)는 리프이므로 종료. 배열: [4, 8, 7, 3, 1, 5, 2].',
          '4단계 (i = 0, 값 4): 왼쪽 자식 A[1] = 8, 오른쪽 자식 A[2] = 7. 더 큰 자식 A[1] = 8과 스왑합니다(스왑 2회). 배열: [8, 4, 7, 3, 1, 5, 2].',
          '5단계 (i = 1에서 계속 하강, 값 4): 새 위치 인덱스 1의 자식은 A[3] = 3, A[4] = 1. 부모 4 ≥ max(3, 1)이므로 종료합니다. 모든 부모가 자식보다 크거나 같으므로 완성!',
        ],
        answer: '최종 Max-Heap 배열: [8, 4, 7, 3, 1, 5, 2] (총 스왑 횟수: 2회, 시간 복잡도 Θ(N)).',
      },
      {
        title: '예제 2: Quickselect(nth_element)로 3번째로 작은 원소(0-indexed k=2) 찾기',
        problem:
          '배열 A = [9, 2, 7, 5, 1, 8, 4]에서 전체 정렬 없이 Lomuto 파티션(구간 끝 원소를 피벗으로 사용)을 이용해 인덱스 k = 2에 올 원소를 찾으시오.',
        steps: [
          '1단계 (1차 파티션, 구간 [0..6], 피벗 = A[6] = 4): 4보다 작은 원소를 왼쪽으로 모으면 [2, 1]이 되고 피벗 4가 인덱스 p = 2에 배치됩니다. 파티션 후 배열: [2, 1, 4, 5, 9, 8, 7].',
          '2단계 (피벗 위치 비교): 찾고자 하는 목표 인덱스 k = 2와 피벗의 최종 위치 p = 2가 정확히 일치합니다! 왼쪽([2, 1])은 모두 ≤ 4, 오른쪽([5, 9, 8, 7])은 모두 ≥ 4입니다.',
          '3단계 (만약 k = 4였다면?): p = 2 < k = 4이므로 왼쪽 절반 [0..2]는 완전히 버리고 오른쪽 구간 [3..6] = [5, 9, 8, 7]에 대해서만 재귀합니다.',
          '4단계 (구간 [3..6] 2차 파티션, 피벗 = A[6] = 7): 7보다 작은 원소는 5 하나뿐이므로 5가 인덱스 3, 피벗 7이 인덱스 p = 4에 배치됩니다. 배열: [2, 1, 4, 5, 7, 8, 9].',
          '5단계 (종료): p = 4 == k이므로 5번째로 작은 원소(k=4)는 7입니다. 한쪽만 재귀했으므로 총 비교 횟수는 N + N/2 + N/4 + … = O(N)입니다.',
        ],
        answer: 'k = 2일 때 정답은 4 (1회 파티션으로 완료), k = 4일 때 정답은 7입니다.',
      },
    ],
    codeExample: {
      title: 'EECS 281 P2 스타일 Binary Heap (`fixUp`, `fixDown`, `updatePriorities`)',
      language: 'cpp',
      code: `#include <functional>
#include <utility>
#include <vector>

template <typename T, typename Comp = std::less<T>>
class BinaryPQ {
    std::vector<T> data_; // 0-indexed 완전 이진 트리
    Comp compare_;        // compare_(a, b) == true 이면 a가 b보다 낮은 우선순위 (Max-Heap)

    void fixUp(std::size_t idx) {
        while (idx > 0) {
            std::size_t parent = (idx - 1) / 2;
            if (!compare_(data_[parent], data_[idx])) break;
            std::swap(data_[parent], data_[idx]);
            idx = parent;
        }
    }

    void fixDown(std::size_t idx) {
        const std::size_t n = data_.size();
        while (2 * idx + 1 < n) {
            std::size_t child = 2 * idx + 1; // 왼쪽 자식
            if (child + 1 < n && compare_(data_[child], data_[child + 1])) {
                ++child; // 오른쪽 자식이 더 높은 우선순위면 선택
            }
            if (!compare_(data_[idx], data_[child])) break;
            std::swap(data_[idx], data_[child]);
            idx = child;
        }
    }

public:
    void push(const T& val) {
        data_.push_back(val);
        fixUp(data_.size() - 1);
    }

    void pop() {
        data_[0] = std::move(data_.back());
        data_.pop_back();
        if (!data_.empty()) fixDown(0);
    }

    const T& top() const { return data_[0]; }

    // Floyd's Bottom-Up Heapify: 외부에서 우선순위가 바뀐 뒤 O(N)에 복구!
    void updatePriorities() {
        if (data_.size() < 2) return;
        for (std::size_t i = data_.size() / 2; i-- > 0; ) {
            fixDown(i);
        }
    }
};`,
      walkthrough: [
        'EECS 281 P2 인터페이스와 동일하게 `compare_(a, b)`가 true일 때 `a`가 `b`보다 우선순위가 낮도록 설계했습니다(`std::less<T>`가 기본 Max-Heap이 됨).',
        '`fixUp`은 새 원소가 루트(인덱스 0)에 도달하거나 부모가 더 높은 우선순위를 가질 때까지 올라가며 최대 O(log N) 스왑을 수행합니다.',
        '`fixDown`은 두 자식 중 더 큰(우선순위 높은) 자식을 먼저 고른 뒤 부모와 비교해 내려갑니다. `child + 1 < n` 경계 검사가 빠지면 오른쪽 자식이 없을 때 Out-of-Bounds 오류가 발생합니다.',
        '`updatePriorities()`에서 unsigned `std::size_t` 역순 루프를 `for (std::size_t i = data_.size() / 2; i-- > 0; )`로 작성해 0 아래로 언더플로(underflow)가 일어나 무한 루프에 빠지는 C++ 대표 버그를 방지했습니다.',
      ],
    },
    pitfalls: [
      '`std::priority_queue` 비교자 방향 착각: `std::sort`에서 `a < b`는 오름차순(작은 게 앞)이지만, `std::priority_queue`에서 `a < b`는 Max-Heap(큰 게 `top()`)입니다. Min-Heap을 만들려면 `a > b` (`std::greater<T>`)를 써야 합니다.',
      'Strict Weak Ordering 위반: 커스텀 comparator에서 `a.val <= b.val`처럼 `<=`를 반환하면 비반사성(irreflexivity, `comp(x, x) == false`)이 깨져 `std::sort`가 배열 범위를 벗어나 Segmentation Fault를 일으킵니다.',
      'unsigned `size_t` 역순 루프 언더플로: Floyd BuildHeap을 `for (size_t i = n/2 - 1; i >= 0; --i)`로 쓰면 `i == 0` 다음 `--i`가 `SIZE_MAX`가 되어 무한 루프 및 크래시가 발생합니다.',
      '힙 구축 시 반복 `push` 남용: 초기 원소 N개로 힙을 만들 때 빈 힙에 `push`를 N번 호출하면 O(N log N)이지만, 벡터에 한꺼번에 복사한 뒤 `updatePriorities()`(Floyd)를 호출하면 Θ(N)으로 최적화됩니다.',
    ],
    practiceTask:
      'EECS 281 P2(Stock Market Median)의 핵심 문제: 정수가 실시간으로 하나씩 들어올 때, 매 삽입마다 현재까지의 중앙값(짝수 개면 가운데 두 수의 평균)을 O(log N) 삽입 / O(1) 조회로 계산하는 Two-Heap 자료구조의 불변식과 리밸런싱 규칙을 설계하시오.',
    practiceHint:
      '전체 원소의 작은 절반을 저장하는 Max-Heap(`lower`)과 큰 절반을 저장하는 Min-Heap(`upper`) 두 개를 유지하고, 두 힙의 크기 차이가 최대 1이 넘지 않도록 관리하세요.',
    practiceSolution:
      '1) 불변식:\n- `lower`(Max-Heap)의 모든 원소 ≤ `upper`(Min-Heap)의 모든 원소.\n- 크기 균형: `0 ≤ lower.size() - upper.size() ≤ 1` (또는 차이 ≤ 1).\n2) 삽입 `add(x)` (O(log N)):\n- `lower.empty() || x <= lower.top()`이면 `lower.push(x)`, 아니면 `upper.push(x)`.\n- 리밸런싱: `lower.size() > upper.size() + 1`이면 `upper.push(lower.top()); lower.pop();`. 반대로 `upper.size() > lower.size()`이면 `lower.push(upper.top()); upper.pop();`.\n3) 중앙값 조회 `getMedian()` (O(1)):\n- 총 개수가 홀수이면 `lower.top()`, 짝수이면 `(lower.top() + upper.top()) / 2`.',
    quizzes: [
      {
        question: 'N개 원소로 구성된 Max-Heap 배열에서 최솟값(minimum element)을 찾는 최악 시간 복잡도와 그 위치는?',
        options: [
          'O(1) — 항상 배열의 마지막 원소 A[N-1]에 있다.',
          'O(log N) — 루트에서 더 작은 자식을 따라 내려가면 된다.',
          'Θ(N) — 후반부 약 ⌈N/2⌉개의 리프 노드 중 어디에나 있을 수 있다.',
          'Θ(N log N) — 힙을 완전히 정렬해야만 알 수 있다.',
        ],
        answerIndex: 2,
        explanation:
          'Max-Heap은 부모-자식 간의 순서만 보장할 뿐 형제 노드나 서로 다른 서브트리 간의 순서를 보장하지 않습니다. 최솟값은 자식이 없는 리프 노드 중 하나여야 하며, 리프 노드가 ⌈N/2⌉개이므로 모두 확인해야 해 Θ(N)입니다.',
      },
      {
        question: '이미 거의 정렬된(역위 수가 O(N)개인) 배열을 정렬할 때, 가장 빠르게 Θ(N) 시간에 동작하고 안정성(Stable)까지 보장하는 알고리즘은?',
        options: ['Selection Sort', 'Heapsort', 'Insertion Sort', '기본 피벗(첫 원소) Quicksort'],
        answerIndex: 2,
        explanation:
          'Insertion Sort는 정확히 역위(inversion) 수만큼 이동하므로 역위가 O(N)개면 Θ(N)에 끝나며 안정 정렬입니다. 반면 첫 원소 피벗 Quicksort는 이미 정렬된 입력에서 최악 Θ(N²)이 됩니다.',
      },
      {
        question: 'LSD Radix Sort가 각 자릿수 정렬 서브루틴으로 반드시 "안정 정렬(Stable Sort)"을 사용해야 하는 이유는?',
        options: [
          '안정 정렬이 아니면 시간 복잡도가 O(N²)이 되기 때문이다.',
          '상위 자릿수가 같은 원소들 사이에서 이전 단계에 정렬해 둔 하위 자릿수 순서가 보존되어야 하기 때문이다.',
          '불안정 정렬은 정수 키를 처리할 수 없기 때문이다.',
          '메모리를 O(1)로 줄이기 위해서이다.',
        ],
        answerIndex: 1,
        explanation:
          '예컨대 1의 자리 정렬 후 [21, 12, 25]가 되었을 때, 10의 자리 정렬에서 같은 10의 자리(2)를 가진 21과 25의 상대 순서(21이 앞)가 유지되어야 최종 결과가 [12, 21, 25]로 올바르게 정렬됩니다.',
      },
      {
        question: 'C++ `std::vector<int> v`에서 `int* ptr = &v[0];`을 저장한 뒤 `v.push_back(42);`를 호출했을 때 `ptr`에 대해 옳은 설명은?',
        options: [
          '항상 유효하다.',
          '재할당이 일어나면(기존 size == capacity) 댕글링 포인터가 되어 역참조 시 Undefined Behavior가 발생한다.',
          '맨 뒤에만 추가했으므로 맨 앞 원소 포인터는 절대 무효화되지 않는다.',
          '컴파일 에러가 발생한다.',
        ],
        answerIndex: 1,
        explanation:
          '`std::vector`가 용량을 초과해 새 버퍼로 재할당하면 기존 메모리 블록 전체가 해제되므로, 인덱스 0을 가리키던 포인터와 반복자까지 모두 무효화됩니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — Binary Heap & Sorting 시각화',
        url: 'https://visualgo.net/en/heap',
        type: 'interactive',
      },
      {
        label: 'VisuAlgo — Sorting 알고리즘 비교 애니메이션',
        url: 'https://visualgo.net/en/sorting',
        type: 'interactive',
      },
    ],
  },

  'um-281-3': {
    summary:
      '해시 테이블(Hash Table)과 자가 균형 이진 탐색 트리(AVL Tree, Red-Black Tree)는 키-값 매핑과 고속 검색을 책임지는 양대 연관 자료구조입니다. 평균 O(1) 조회를 제공하는 해시 테이블은 충돌 해결 전략(Chaining vs Open Addressing)과 적재율(Load Factor) 관리가 성능의 전부이며, 최악 O(log N)과 정렬 순회를 보장하는 AVL/RB 트리는 회전(Rotation)으로 트리의 높이를 엄격히 제한합니다. EECS 281 Project 3(SillyQL: 인메모리 관계형 데이터베이스)에서 `std::unordered_map`(해시 인덱스)과 `std::map`(RB 트리 인덱스)의 선택 기준을 몸으로 익히는 핵심 단원입니다.',
    sections: [
      {
        heading: '1. 해시 함수, 적재율(α)과 충돌 해결: Separate Chaining vs Open Addressing',
        body: [
          '해시 테이블은 거대한 키 우주(Key Universe)의 원소 k를 크기 M인 버킷 배열의 인덱스 `h(k) ∈ [0, M-1]`로 사상합니다. 좋은 해시 함수는 (1) 결정론적(같은 키는 항상 같은 해시값), (2) O(1) 계산 속도, (3) 균등 분포(Uniform Hashing: 키들이 버킷에 고르게 퍼짐)를 만족해야 합니다. 또한 `k1 == k2`이면 반드시 `h(k1) == h(k2)`여야 합니다.',
          '서로 다른 두 키가 같은 버킷에 매핑되는 충돌(Collision)을 해결하는 방법은 크게 두 가지입니다. Separate Chaining은 각 버킷에 연결 리스트(또는 짧은 벡터)를 달아 충돌한 원소를 매달고, Open Addressing(개방 주소법)은 별도 동적 노드 없이 테이블 배열 내부의 다른 빈 슬롯을 탐사 순서(Probing Sequence) `h(k, i)`에 따라 찾아 저장합니다.',
          '테이블의 혼잡도는 적재율(Load Factor) α = N / M (저장된 원소 수 / 버킷 수)으로 측정합니다. Separate Chaining에서는 α > 1도 가능하며 평균 탐색 길이는 1 + α(실패) 또는 1 + α/2(성공)이지만, Open Addressing에서는 모든 원소가 테이블 안에 들어가야 하므로 항상 α ≤ 1이어야 하며 α가 0.5~0.75를 넘기 시작하면 탐사 길이가 급격히 치솟습니다.',
        ],
        bullets: [
          'Linear Probing: `h(k, i) = (h(k) + i) mod M` — 캐시 지역성이 매우 좋지만 1차 클러스터링(Primary Clustering)에 취약',
          'Quadratic Probing: `h(k, i) = (h(k) + c₁i + c₂i²) mod M` — 1차 클러스터링 완화, 단 M이 소수이고 α ≤ 0.5일 때만 빈 슬롯 발견 보장(2차 클러스터링은 남음)',
          'Double Hashing: `h(k, i) = (h₁(k) + i · h₂(k)) mod M` — 두 번째 해시값 `h₂(k)`는 0이 아니고 M과 서로소(예: M이 소수일 때 `h₂(k) = R − (k mod R)`, `R < M` 소수)여야 테이블 전체 순회 보장',
          'C++ `std::unordered_map`은 표준 명세(포인터/참조 안정성 요구) 때문에 Separate Chaining으로 구현되며, 평균 O(1) / 최악 O(N)',
        ],
      },
      {
        heading: '2. 클러스터링, Tombstone(Lazy Deletion)과 동적 리해싱(Rehashing)',
        body: [
          'Linear Probing에서 충돌이 발생해 인접 슬롯들이 연속으로 채워지면 거대한 블록(클러스터)이 형성됩니다. 클러스터가 커질수록 새 키가 그 구간에 떨어질 확률이 높아져 클러스터가 더 빨리 커지는 눈덩이 효과가 발생하는데, 이를 1차 클러스터링(Primary Clustering)이라 합니다.',
          'Open Addressing에서 삭제(erase)는 매우 까다롭습니다. 키 x를 삭제하고 해당 슬롯을 단순히 `EMPTY`로 비워버리면, x와 충돌해서 뒤쪽 슬롯에 밀려 저장된 키 y를 탐색할 때 `EMPTY`를 만나 "y가 없다"고 잘못 종료해 버립니다. 따라서 각 슬롯은 `EMPTY`, `OCCUPIED`, `DELETED`(Tombstone, 묘비석) 3가지 상태를 가져야 합니다.',
          '탐색(`find`)은 `DELETED`를 만나면 건너뛰고 `EMPTY`를 만날 때만 중단하며, 삽입(`insert`)은 먼저 키 중복 여부를 끝까지 확인한 뒤 경로상 처음 만난 `DELETED`(또는 `EMPTY`) 슬롯에 새 키를 기록합니다. Tombstone이 쌓이면 유효 원소가 적어도 탐색이 느려지므로, `(occupied + deleted) / M`이 임계치를 넘을 때 테이블 크기를 약 2배(주로 다음 소수)로 키워 유효 원소만 다시 해싱하는 Rehashing(분할 상환 O(1))을 수행합니다.',
        ],
        bullets: [
          '슬롯 3상태: `EMPTY`(탐색 즉시 종료), `OCCUPIED`(키 비교), `DELETED`(탐색 계속, 삽입 시 재사용 가능)',
          '삽입 시 중복 방지 주의: 첫 번째 `DELETED` 슬롯을 만나자마자 바로 넣으면 뒤쪽에 이미 같은 키가 있을 때 중복 삽입됨 → 끝(`EMPTY`)까지 중복 검사 후 기록!',
          '리해싱(Rehashing) 비용: 단일 리해싱은 Θ(M + N)이지만 용량을 2배로 늘리므로 분할 상환 삽입 비용은 여전히 O(1)',
          '최악의 공격(Hash DoS): 모든 키가 같은 버킷으로 몰리면 O(N)으로 퇴화 → 실무에서는 무작위 시드(SipHash 등)나 좋은 해시 조합(`hash_combine`) 사용',
        ],
      },
      {
        heading: '3. 이진 탐색 트리(BST)의 편향과 AVL 트리의 균형 인수 및 4가지 회전',
        body: [
          '일반 BST는 왼쪽 서브트리 < 노드 < 오른쪽 서브트리 불변식을 유지해 중위 순회(In-order Traversal) 시 O(N)에 정렬된 출력을 얻고, 범위 질의(Range Query)를 효율적으로 처리합니다. 그러나 정렬된 순서(1, 2, 3, …, N)로 데이터를 삽입하면 트리가 한쪽으로 치우친 연결 리스트(높이 N-1)가 되어 모든 연산이 Θ(N)으로 무너집니다.',
          'AVL 트리(Adelson-Velsky & Landis)는 모든 노드 v에 대해 균형 인수 `BF(v) = height(left) − height(right)` (또는 `height(right) − height(left)`)가 `{-1, 0, +1}` 범위를 유지하도록 강제하는 자가 균형 BST입니다. 이 조건을 만족하는 높이 h의 최소 노드 수 N(h) = 1 + N(h−1) + N(h−2)는 피보나치 수열처럼 지수적으로 증가하므로, 트리의 높이는 항상 `h < 1.44 log₂(N + 2)` = Θ(log N)으로 엄격히 보장됩니다.',
          '삽입·삭제 후 조상 노드의 |BF|가 2가 되면, 불균형 노드 z에서 가장 높은 자식 y, 그 가장 높은 자식 x의 방향에 따라 4가지 케이스(LL, RR, LR, RL)로 분류해 O(1) 포인터 회전으로 즉시 균형을 복구합니다. LL/RR은 단일 회전(Single Rotation) 1회, LR/RL은 이중 회전(Double Rotation = 자식 회전 후 자신 회전) 2회로 해결됩니다.',
        ],
        bullets: [
          'AVL 높이 불변식: ∀ v, `|height(v->left) − height(v->right)| ≤ 1` (빈 서브트리의 높이는 -1 또는 0으로 일관되게 정의)',
          'LL 불균형 (BF = +2, 왼쪽 자식 BF ≥ 0) → `rotateRight(z)` 1회',
          'RR 불균형 (BF = -2, 오른쪽 자식 BF ≤ 0) → `rotateLeft(z)` 1회',
          'LR 불균형 (BF = +2, 왼쪽 자식 BF < 0) → `rotateLeft(z->left)` 후 `rotateRight(z)`',
          'RL 불균형 (BF = -2, 오른쪽 자식 BF > 0) → `rotateRight(z->right)` 후 `rotateLeft(z)`',
          '삽입 시 최대 1번의 회전(단일 또는 이중)으로 트리의 높이가 원상 복구되어 상위 조상을 더 고칠 필요가 없지만, 삭제 시에는 루트까지 올라가며 O(log N)번 회전이 발생할 수 있음',
        ],
      },
      {
        heading: '4. 레드-블랙 트리(Red-Black Tree)와 SillyQL(`unordered_map` vs `map`) 설계',
        body: [
          '레드-블랙 트리는 각 노드에 RED 또는 BLACK 색상을 부여하고 다음 4가지 규칙을 지킵니다: (1) 루트는 BLACK, (2) 모든 NULL 리프(NIL)는 BLACK, (3) RED 노드의 자식은 반드시 BLACK(연속 RED 금지), (4) 임의의 노드에서 자손 NIL까지의 모든 경로는 동일한 수의 BLACK 노드(Black-Height)를 포함합니다.',
          '가장 짧은 경로(모두 BLACK)와 가장 긴 경로(BLACK-RED 교대)의 길이 비가 최대 2배이므로, 높이 h ≤ 2 log₂(N + 1) = Θ(log N)을 보장합니다. AVL보다 균형 기준이 약간 느슨한 대신, 삽입·삭제 시 회전 횟수가 상수 번(삽입 최대 2회, 삭제 최대 3회)으로 제한되어 쓰기 작업이 잦은 C++ `std::map`/`std::set`의 표준 구현체로 채택되었습니다.',
          'EECS 281 Project 3(SillyQL)에서는 테이블 컬럼에 `GENERATE INDEX` 명령으로 `hash` 인덱스(`std::unordered_map`) 또는 `bst` 인덱스(`std::map`)를 생성합니다. 등호 조건(`WHERE col = val`)과 조인(`JOIN`)에서는 해시 인덱스가 평균 O(1)로 가장 빠르지만, 부등호 범위 검색(`WHERE col < val` 또는 `col > val`)에서는 해시 테이블이 전체 스캔 O(N)을 해야 하는 반면 BST 인덱스는 `lower_bound`/`upper_bound`로 O(log N + 출력 행 수)에 처리할 수 있습니다.',
        ],
        bullets: [
          'AVL Tree: 높이 ≤ 1.44 log₂ N (탐색이 극도로 빈번한 읽기 위주 워크로드에 유리)',
          'Red-Black Tree: 높이 ≤ 2 log₂ N, 삽입/삭제 시 회전 O(1)회 보장 (삽입·삭제가 잦은 `std::map`/`std::set`에 최적)',
          'Hash Index (`std::unordered_map`): 등호 조회/삽입/삭제 평균 O(1), 정렬 순서 및 범위 검색 불가',
          'BST Index (`std::map`): 모든 연산 최악 O(log N), `lower_bound(k)`/`upper_bound(k)`로 범위 질의·최소/최대·정렬 순회 지원',
        ],
      },
    ],
    comparisonTable: {
      title: '연관 자료구조(Hash vs BST vs AVL vs Red-Black) 종합 비교',
      headers: ['자료구조', '탐색 (평균/최악)', '삽입/삭제 (평균/최악)', '정렬 순회 / 범위 질의', '메모리 & 실전 특징'],
      rows: [
        ['Hash (Chaining)', 'O(1) / O(N)', 'O(1) / O(N)', '불가 (O(N log N) 필요)', '`std::unordered_map`, 노드 포인터 오버헤드'],
        ['Hash (Linear Probing)', 'O(1) / O(N)', 'O(1) / O(N)', '불가', '캐시 친화적, α ≤ 0.5–0.7 유지·Tombstone 필요'],
        ['일반 BST', 'O(log N) / O(N)', 'O(log N) / O(N)', '가능 (O(N) / O(log N+k))', '정렬 입력 시 연결 리스트로 퇴화'],
        ['AVL Tree', 'O(log N) / O(log N)', 'O(log N) / O(log N)', '가능', '높이 ≤ 1.44 log₂ N, 삭제 시 O(log N) 회전 가능'],
        ['Red-Black Tree', 'O(log N) / O(log N)', 'O(log N) / O(log N)', '가능', '`std::map`, 높이 ≤ 2 log₂ N, 삽입/삭제 회전 O(1)회'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 크기 M = 7 Open Addressing (Linear Probing & Tombstone) 트레이스',
        problem:
          '크기 M = 7인 빈 해시 테이블에 `h(k) = k mod 7`, Linear Probing을 사용해 키 [10, 17, 24, 3]을 순서대로 삽입한 뒤, 17을 삭제(Tombstone)하고 24를 탐색한 다음 31을 삽입하는 과정을 추적하시오.',
        steps: [
          '1단계 (10, 17, 24, 3 삽입): h(10)=3 → [3]=10. h(17)=3 충돌 → [4]=17. h(24)=3 충돌(3,4 점유) → [5]=24. h(3)=3 충돌(3,4,5 점유) → [6]=3. 테이블: [_, _, _, 10, 17, 24, 3].',
          '2단계 (17 삭제): h(17)=3 확인(10≠17) → [4]에서 17 발견! [4]를 `EMPTY`가 아닌 `DELETED`(Tombstone)로 표시합니다. 테이블: [_, _, _, 10, DEL, 24, 3].',
          '3단계 (24 탐색): h(24)=3 확인(10) → [4]는 `DELETED`이므로 멈추지 않고 계속 진행! → [5]에서 24 발견(탐색 성공). 만약 [4]를 `EMPTY`로 지웠다면 24를 못 찾고 실패했을 것입니다.',
          '4단계 (31 삽입 - 중복 검사 필수): h(31)=3 확인(10≠31) → [4]가 `DELETED`이므로 삽입 후보 위치 `firstDel = 4`만 기억하고 탐색을 계속합니다! → [5](24), [6](3), [0](EMPTY) 도달로 31이 테이블에 없음을 확정.',
          '5단계 (최종 기록): 기억해 둔 `firstDel = 4`에 31을 기록하고 상태를 `OCCUPIED`로 바꿉니다. 최종 테이블: [_, _, _, 10, 31, 24, 3].',
        ],
        answer: '최종 테이블(인덱스 0~6): [EMPTY, EMPTY, EMPTY, 10, 31, 24, 3].',
      },
      {
        title: '예제 2: AVL 트리 순차 삽입 [30, 10, 20, 40, 50, 45] — LR 및 RL 이중 회전',
        problem:
          '빈 AVL 트리에 키 30, 10, 20, 40, 50, 45를 순서대로 삽입하면서 각 불균형 지점과 회전 유형(LL/RR/LR/RL), 최종 루트 및 중위/전위 순회 결과를 구하시오. (BF = height(L) − height(R))',
        steps: [
          '1단계 (30, 10, 20 삽입): 30의 왼쪽에 10, 10의 오른쪽에 20이 붙습니다. 노드 30에서 height(L)=1, height(R)=-1 ⇒ BF(30)=+2, 왼쪽 자식 10의 BF(10)=-1 ⇒ **LR 불균형**!',
          '2단계 (LR 이중 회전): 먼저 `rotateLeft(10)`으로 30-20-10(왼쪽 일자)을 만들고, `rotateRight(30)`을 수행합니다. 루트가 20, 왼쪽 10, 오른쪽 30으로 완벽히 균형 잡힙니다.',
          '3단계 (40, 50 삽입): 30의 오른쪽에 40, 40의 오른쪽에 50이 붙습니다. 노드 30에서 BF(30) = -1 - 1 = -2, 오른쪽 자식 40의 BF(40) = -1 ⇒ **RR 불균형**! `rotateLeft(30)` 1회로 40이 20의 오른쪽 자식이 되며 40의 좌우에 30과 50이 배치됩니다.',
          '4단계 (45 삽입): 45는 20 → 40 → 50의 왼쪽 자식으로 들어갑니다. 높이를 갱신하면 h(50)=1(BF=+1), h(40)=2(BF=0-1=-1), h(20)=3(BF=0-2=-2)! 루트 20의 BF=-2, 오른쪽 자식 40의 BF=-1 ⇒ **RR 불균형**이 발생합니다.',
          '5단계 (최종 RR 회전): `rotateLeft(20)`을 수행하면 40이 새 루트가 되고, 40의 기존 왼쪽 자식 30은 20의 오른쪽 자식으로 이관됩니다. 최종 트리: 루트 40, 왼쪽 서브트리(20: L=10, R=30), 오른쪽 서브트리(50: L=45). 모든 노드의 |BF| ≤ 1입니다.',
        ],
        answer: '최종 루트는 40이며 전위 순회(Pre-order)는 [40, 20, 10, 30, 50, 45], 중위 순회(In-order)는 [10, 20, 30, 40, 45, 50]입니다.',
      },
    ],
    codeExample: {
      title: 'C++ AVL 트리 회전 및 자동 리밸런싱 삽입 구현',
      language: 'cpp',
      code: `#include <algorithm>

struct AVLNode {
    int key;
    int height = 0; // 단일 리프 노드의 높이 = 0, nullptr = -1
    AVLNode* left = nullptr;
    AVLNode* right = nullptr;
    explicit AVLNode(int k) : key(k) {}
};

int getHeight(AVLNode* n) { return n ? n->height : -1; }
int getBalance(AVLNode* n) { return n ? getHeight(n->left) - getHeight(n->right) : 0; }

void updateHeight(AVLNode* n) {
    n->height = 1 + std::max(getHeight(n->left), getHeight(n->right));
}

AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left;
    y->left = x->right;  // x의 오른쪽 서브트리를 y의 왼쪽으로 이관
    x->right = y;
    updateHeight(y);     // 반드시 아래로 내려간 y 먼저 갱신!
    updateHeight(x);
    return x;
}

AVLNode* rotateLeft(AVLNode* x) {
    AVLNode* y = x->right;
    x->right = y->left;
    y->left = x;
    updateHeight(x);     // 아래로 내려간 x 먼저 갱신!
    updateHeight(y);
    return y;
}

AVLNode* insert(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key)      node->left = insert(node->left, key);
    else if (key > node->key) node->right = insert(node->right, key);
    else return node; // 중복 키 무시

    updateHeight(node);
    int bf = getBalance(node);

    if (bf > 1 && getBalance(node->left) >= 0) return rotateRight(node); // LL
    if (bf < -1 && getBalance(node->right) <= 0) return rotateLeft(node); // RR
    if (bf > 1) { node->left = rotateLeft(node->left); return rotateRight(node); }  // LR
    if (bf < -1) { node->right = rotateRight(node->right); return rotateLeft(node); } // RL
    return node;
}`,
      walkthrough: [
        '`nullptr`의 높이를 -1, 리프 노드의 높이를 0으로 정의하면 `1 + max(left, right)` 공식이 리프에서도 일관되게 0을 반환합니다.',
        '`rotateRight(y)`에서 `x->right`를 `y->left`로 옮기는 이유는 BST 불변식(`x < x->right < y`)을 그대로 보존하기 위함입니다.',
        '회전 직후 반드시 새 자식이 된 노드(`y` 또는 `x`)의 높이를 먼저 갱신한 뒤 새 부모의 높이를 갱신해야 높이가 꼬이지 않습니다.',
        '`insert` 말미의 4개 조건문은 각각 LL, RR, LR, RL 불균형을 정확히 판별하며, 반환된 새 서브트리 루트를 부모 포인터에 대입해 트리를 자연스럽게 연결합니다.',
      ],
    },
    pitfalls: [
      '`std::unordered_map::operator[]`의 부작용: 조회 목적으로 `if (map[key] == 0)`을 쓰면 `key`가 없을 때 기본값(0)을 가진 새 엔트리를 강제로 삽입해 버립니다(SillyQL P3에서 없는 컬럼/테이블을 조회하다가 테이블이 오염되는 최빈 실수). 반드시 `auto it = map.find(key);`를 사용하세요.',
      '`std::unordered_map` 반복 중 `rehash` / `insert`: 버킷 수 초과로 리해싱이 발생하면 모든 반복자가 무효화되므로 순회 도중 삽입할 때는 주의해야 하며, 크기를 알면 `reserve(N)`을 미리 호출하세요.',
      'Open Addressing에서 삭제 후 `EMPTY` 처리: 탐색 체인이 끊어져 뒤에 있는 키를 영원히 찾지 못하는 버그가 발생합니다(반드시 Tombstone 사용).',
      'AVL 회전 후 높이 갱신 순서 실수: 새 루트 높이를 자식보다 먼저 계산하면 자식의 오래된 높이를 참조해 균형 인수가 연쇄적으로 틀어집니다.',
    ],
    practiceTask:
      'EECS 281 P3 SillyQL 상황을 가정하자. 100만 행을 가진 테이블 `Students(id, gpa, major)`에 대해 (A) `SELECT id WHERE major = "CS"`, (B) `SELECT id WHERE gpa >= 3.7`, (C) `JOIN Students ON Students.id = Grades.sid` 세 쿼리를 가장 빠르게 처리하려면 어떤 컬럼에 `hash` 인덱스와 `bst` 인덱스 중 무엇을 걸어야 하는지 시간 복잡도와 함께 설계하시오.',
    practiceHint:
      '등호(`=`) 매칭과 조인 탐색은 평균 O(1)인 해시 인덱스가 유리하고, 범위 부등호(`>=`, `<`)는 정렬 순서를 유지하는 BST 인덱스의 `lower_bound`가 핵심입니다.',
    practiceSolution:
      '- 쿼리 (A) `major = "CS"`: 등호 조건이므로 `major` 컬럼에 `hash` 인덱스(`unordered_map<string, vector<size_t>>`)를 생성하면 O(1 + 결과 행 수)에 처리 가능합니다.\n- 쿼리 (B) `gpa >= 3.7`: 범위 질의이므로 `gpa` 컬럼에 `bst` 인덱스(`map<double, vector<size_t>>`)를 생성해 `idx.lower_bound(3.7)`부터 `idx.end()`까지 순회하면 O(log U + 결과 행 수)에 처리됩니다(U는 고유 GPA 수). 해시 인덱스로는 전체 100만 행을 스캔해야 해 O(N)입니다.\n- 쿼리 (C) `JOIN`: 외부 테이블(`Students`)을 순회하며 내부 테이블(`Grades`)의 `sid`를 등호 조회하므로, `Grades.sid`에 `hash` 인덱스를 두면 총 O(|Students| + 출력 행 수)에 조인이 완료됩니다(BST 인덱스 시 O(|Students| log |Grades| + 출력)).',
    quizzes: [
      {
        question: 'Open Addressing 해시 테이블에서 Linear Probing 대신 Double Hashing을 사용할 때 해결되는 문제와 `h₂(k)`의 필수 조건은?',
        options: [
          '충돌을 완전히 0으로 없앤다; `h₂(k)`는 짝수여야 한다.',
          '1차 및 2차 클러스터링을 모두 크게 줄인다; `h₂(k)`는 절대 0이 아니며 테이블 크기 M과 서로소여야 한다.',
          'Tombstone 없이 삭제가 가능해진다; `h₂(k)`는 음수여야 한다.',
          '적재율 α > 1을 허용한다; `h₂(k)`는 `h₁(k)`와 같아야 한다.',
        ],
        answerIndex: 1,
        explanation:
          'Double Hashing은 초기 해시가 같아도 키마다 다른 보폭(`h₂(k)`)을 갖게 해 클러스터링을 완화합니다. `h₂(k) == 0`이면 같은 슬롯만 무한 반복하며, `gcd(h₂(k), M) == 1`이어야 테이블의 모든 M개 슬롯을 빠짐없이 방문할 수 있습니다.',
      },
      {
        question: '높이 h인 AVL 트리가 가질 수 있는 최소 노드 수 N(h)의 점화식(단, 빈 트리 N(-1)=0, 단일 노드 N(0)=1)은?',
        options: [
          'N(h) = 2 · N(h − 1)',
          'N(h) = 1 + 2 · N(h − 1)',
          'N(h) = 1 + N(h − 1) + N(h − 2)',
          'N(h) = h² + 1',
        ],
        answerIndex: 2,
        explanation:
          '루트 1개에 양쪽 서브트리의 높이 차가 최대 1이므로 최소 노드를 만들려면 한쪽은 높이 h-1, 다른 쪽은 높이 h-2인 최소 AVL 트리를 붙여야 합니다. 따라서 N(h) = 1 + N(h-1) + N(h-2)입니다.',
      },
      {
        question: 'C++ `std::map`과 `std::unordered_map`의 차이에 대한 설명 중 틀린 것은?',
        options: [
          '`std::map`은 키가 정렬된 상태로 순회할 수 있다.',
          '`std::unordered_map`은 최악의 경우(모든 키 해시 충돌) 탐색이 O(N)이 될 수 있다.',
          '`std::map`은 `operator<`만 필요하지만, `std::unordered_map`은 해시 함수와 `operator==`가 필요하다.',
          '`std::unordered_map`은 `lower_bound()`를 O(log N)에 지원한다.',
        ],
        answerIndex: 3,
        explanation:
          '`std::unordered_map`은 키를 정렬해 저장하지 않으므로 `lower_bound()` 멤버 함수 자체가 존재하지 않습니다. 범위 탐색은 정렬 연관 컨테이너인 `std::map`의 고유 강점입니다.',
      },
      {
        question: '유효한 레드-블랙 트리(Red-Black Tree)에서 루트에서 어떤 NIL 리프까지의 최단 단순 경로 길이가 5라면, 같은 트리에서 루트에서 다른 NIL 리프까지의 최장 단순 경로 길이는 최대 얼마인가?',
        options: ['5', '6', '10', '25'],
        answerIndex: 2,
        explanation:
          '모든 경로의 Black 노드 수(Black-Height)가 같고 RED 노드는 연속될 수 없으므로, 최단 경로가 모두 BLACK(길이 5)일 때 최장 경로는 BLACK과 RED가 번갈아 나오는 최대 2×5 = 10입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — Hash Table 충돌 해결 시각화',
        url: 'https://visualgo.net/en/hashtable',
        type: 'interactive',
      },
      {
        label: 'VisuAlgo — BST & AVL 트리 회전 시뮬레이터',
        url: 'https://visualgo.net/en/bst',
        type: 'interactive',
      },
    ],
  },

  'um-281-4': {
    summary:
      '그래프는 미로, 도로망, 선수과목 의존성, 네트워크 라우팅 등 세상의 모든 연결 구조를 모델링하는 핵심 추상화입니다. BFS와 DFS는 모든 그래프 알고리즘의 토대이며, 특히 EECS 281 Project 1(Letterman / 3D Space Station Search)에서는 하나의 탐색 컨테이너(`std::deque`)를 큐(BFS: 최단 경로 보장) 또는 스택(DFS: 빠른 목표 도달)으로 전환하며 역추적(Backtracking)으로 경로를 복원합니다. 나아가 DAG의 위상 정렬(Topological Sort)과 가중 그래프 최단 경로(Dijkstra, Bellman-Ford)는 시험과 코딩 면접의 절대 단골입니다.',
    sections: [
      {
        heading: '1. 그래프 표현(인접 행렬 vs 인접 리스트)과 BFS / DFS 탐색',
        body: [
          '그래프 G = (V, E)를 메모리에 저장하는 두 표준 표현은 인접 행렬(Adjacency Matrix)과 인접 리스트(Adjacency List)입니다. 인접 행렬은 `O(V²)` 공간을 쓰며 두 정점 (u, v) 사이의 간선 존재 여부를 O(1)에 확인해 밀집 그래프(Dense Graph, |E| ≈ V²)에 적합합니다. 반면 인접 리스트는 `O(V + E)` 공간만 사용하며 정점 u의 이웃을 `O(deg(u))`에 순회하므로 대부분의 희소 그래프(Sparse Graph, |E| ≪ V²)에서 표준으로 쓰입니다.',
          '너비 우선 탐색(BFS)은 큐(FIFO)를 이용해 시작 정점에서 간선 수(홉 수)가 1, 2, 3, …인 층(layer) 순서로 확장합니다. 따라서 가중치가 없는 그래프(또는 모든 간선 가중치가 동일한 그래프)에서 BFS가 목표 정점을 처음 발견하는 순간 그 경로가 반드시 최단 경로임을 수학적으로 보장합니다.',
          '깊이 우선 탐색(DFS)은 스택(LIFO) 또는 재귀 호출을 이용해 막다른 곳에 닿을 때까지 한 경로를 끝까지 파고든 뒤 되돌아옵니다. 최단 경로를 보장하지는 않지만, 사이클 탐지, 연결 요소(Connected Components), 위상 정렬, 강연결 요소(SCC) 등 구조적 성질을 파악하는 데 필수적입니다. 두 탐색 모두 인접 리스트 기준 모든 정점과 간선을 한 번씩만 확인하므로 시간 복잡도는 `Θ(V + E)`입니다.',
        ],
        bullets: [
          '인접 행렬: 공간 Θ(V²), 간선 확인 O(1), 이웃 순회 Θ(V), 전체 BFS/DFS Θ(V²)',
          '인접 리스트: 공간 Θ(V + E), 간선 확인 O(deg(u)), 이웃 순회 O(deg(u)), 전체 BFS/DFS Θ(V + E)',
          'BFS 최단 경로 불변식: 큐 안의 정점들은 시작점으로부터의 거리가 단조 비감소(k, k, …, k+1, k+1) 순서를 유지',
          'P1 핵심 규칙: BFS/DFS 모두 정점을 컨테이너에 **push하는 시점에 `discovered = true`와 `parent[v] = u`**를 기록해야 중복 삽입과 메모리 폭증을 막을 수 있음',
        ],
      },
      {
        heading: '2. DFS 간선 분류와 위상 정렬 (Kahn’s Algorithm vs DFS Post-order)',
        body: [
          '유향 그래프에서 DFS를 수행하며 각 정점의 방문 시작 시각(`disc[u]`)과 종료 시각(`fin[u]`)을 기록하면 모든 간선 (u, v)를 4가지로 분류할 수 있습니다. 특히 아직 탐색이 끝나지 않은 조상(현재 재귀 스택에 있는 회색 노드)으로 향하는 역방향 간선(Back Edge)이 하나라도 존재하면 그 그래프에는 반드시 유향 사이클이 존재합니다(필요충분조건).',
          '위상 정렬(Topological Sort)은 사이클이 없는 유향 그래프(DAG: Directed Acyclic Graph)의 모든 간선 (u, v)에 대해 u가 v보다 앞에 오도록 정점을 일렬로 나열하는 작업입니다(예: UMich EECS 선수과목 수강 순서: EECS 183 → 280 → 281 → 482).',
          '위상 정렬을 구현하는 두 가지 O(V + E) 방법이 있습니다. (1) Kahn 알고리즘은 각 정점의 진입 차수(in-degree)를 계산해 진입 차수가 0인 정점을 큐에 넣고, 꺼낼 때마다 이웃의 진입 차수를 1씩 줄여 0이 된 정점을 큐에 넣습니다. 최종 출력된 정점 수가 |V|보다 작으면 사이클이 존재합니다. (2) DFS 기반 방식은 모든 정점에 DFS를 수행해 종료 시각(`fin[u]`)의 역순(재귀 종료 시 스택에 push 후 pop)으로 나열합니다.',
        ],
        bullets: [
          'DFS 간선 분류: Tree Edge(미방문 노드), Back Edge(현재 스택의 조상 → 사이클!), Forward Edge(이미 완료된 자손), Cross Edge(조상-자손 관계 아닌 완료 노드)',
          '무향 그래프 DFS에서는 Tree Edge와 Back Edge만 존재(Forward/Cross Edge 불가)',
          'DAG 필요충분조건: 유향 그래프가 DAG이다 ⇔ DFS에 Back Edge가 없다 ⇔ 위상 정렬이 존재한다',
          'Kahn 알고리즘: 큐를 `priority_queue`(Min-Heap)로 바꾸면 사전순으로 가장 앞서는 위상 정렬을 O((V+E) log V)에 구할 수 있음',
        ],
      },
      {
        heading: '3. 가중 그래프 최단 경로: Dijkstra 알고리즘과 이진 힙 구현',
        body: [
          '간선에 음이 아닌 가중치(`w(u, v) ≥ 0`)가 있을 때 단일 시작점 최단 경로(SSSP: Single-Source Shortest Path)를 구하는 표준 알고리즘이 Dijkstra입니다. 각 정점 v에 대해 확정 여부(`known[v]`), 현재까지 발견한 최단 거리 추정치(`dist[v]`, 초기값 ∞), 직전 정점(`pred[v]`)을 유지합니다.',
          '매 단계마다 아직 확정되지 않은(`known == false`) 정점 중 `dist[u]`가 가장 작은 정점 u를 선택해 `known[u] = true`로 확정하고, u의 모든 나가는 간선 (u, v)에 대해 완화(Relaxation: `if (dist[u] + w < dist[v]) dist[v] = dist[u] + w`)를 수행합니다. 음수 간선이 없기 때문에 아직 미확정인 다른 경로를 우회해 u로 돌아오더라도 거리가 더 짧아질 수 없으므로(탐욕적 선택 불변식), 선택된 순간 `dist[u]`는 영구적인 진짜 최단 거리가 됩니다.',
          '최소 `dist[u]` 정점을 찾는 자료구조에 따라 복잡도가 달라집니다. 단순 선형 탐색 배열을 쓰면 `O(V²)`(밀집 그래프에 최적), C++ `std::priority_queue`(이진 힙)에 Lazy Deletion(더 짧은 거리가 나오면 새 `(dist, v)` 쌍을 push하고 pop 시 오래된 항목은 `if (d > dist[u]) continue;`로 무시)을 적용하면 `O((V + E) log V)`(연결 그래프에서 `O(E log V)`)에 동작합니다.',
        ],
        bullets: [
          'Relaxation(완화) 공식: `if (dist[u] + w(u, v) < dist[v]) { dist[v] = dist[u] + w(u, v); pred[v] = u; }`',
          'Dijkstra 필수 전제: 모든 간선 가중치 `w(u, v) ≥ 0` (음수 간선이 하나라도 있으면 탐욕 불변식이 깨져 오답 가능)',
          '구현별 시간 복잡도: 배열 선형 탐색 `O(V²)`, 이진 힙 `O((V + E) log V)`, 피보나치 힙 `O(E + V log V)`',
          '주의: C++ `std::priority_queue`는 `decrease_key`를 지원하지 않으므로 Lazy Deletion 패턴이 표준이며, 힙 크기는 최대 |E|이므로 `log |E| = O(log V)` 유지',
        ],
      },
      {
        heading: '4. 음수 간선(Bellman-Ford), 음수 사이클 탐지, 그리고 DAG 최단 경로',
        body: [
          '간선 가중치가 음수일 수 있다면(예: 금융 차익 거래, 에너지 회생 구간) Dijkstra는 이미 확정한 정점의 거리가 나중에 음수 간선으로 더 짧아질 수 있어 실패합니다. 이때 사용하는 Bellman-Ford 알고리즘은 단순 최단 경로가 최대 `|V| − 1`개의 간선으로 구성된다는 사실을 이용합니다.',
          'Bellman-Ford는 그래프의 **모든 간선**을 순회하며 완화(Relaxation)하는 라운드를 정확히 `|V| − 1`번 반복합니다. i번째 라운드가 끝나면 시작점에서 최대 i개 간선으로 도달 가능한 모든 최단 경로가 확정됩니다. 그 뒤 `|V|`번째 라운드를 한 번 더 돌렸을 때 단 하나의 간선이라도 여전히 완화된다면, 시작점에서 도달 가능한 음수 사이클(Negative-Weight Cycle)이 존재함을 의미합니다(최단 경로가 -∞로 발산).',
          '만약 그래프가 음수 간선을 포함하더라도 **DAG(사이클 없음)**라면 훨씬 빠르게 풀 수 있습니다. 먼저 O(V + E)에 위상 정렬을 구한 뒤, 위상 순서대로 각 정점의 나가는 간선을 단 한 번씩만 완화하면 음수 간선과 무관하게 `Θ(V + E)` 선형 시간에 최단 경로(심지어 부호를 뒤집으면 최장 경로까지!)를 구할 수 있습니다.',
        ],
        bullets: [
          'Bellman-Ford 시간 복잡도: `|V| − 1` 라운드 × `|E|` 간선 = `Θ(V · E)`',
          '음수 사이클 판별: `|V|`번째 라운드에서 `dist[u] + w(u, v) < dist[v]`가 참이면 음수 사이클 존재',
          'DAG 최단 경로: 위상 정렬 순서대로 1회 완화 ⇒ `Θ(V + E)` (음수 가중치 허용!)',
          'All-Pairs Shortest Path (APSP): 모든 정점 쌍 간 최단 거리는 Floyd-Warshall DP로 `Θ(V³)` (음수 간선 허용, 음수 사이클 불가)',
        ],
      },
    ],
    comparisonTable: {
      title: '그래프 탐색 및 최단 경로 알고리즘 비교',
      headers: ['알고리즘', '시간 복잡도 (인접 리스트)', '가중치 제약', '주요 용도 / 특징'],
      rows: [
        ['BFS', 'Θ(V + E)', '비가중 (동일 가중치)', '최단 홉 수 경로, 2-Coloring(이분 그래프 판별)'],
        ['DFS', 'Θ(V + E)', '무관 (가중치 무시)', '사이클 탐지, 연결 요소, 위상 정렬, SCC'],
        ['Topological Sort (Kahn/DFS)', 'Θ(V + E)', '무관 (DAG 필수)', '작업 스케줄링, 선수과목 순서, DAG DP 순서'],
        ['Dijkstra (Binary Heap)', 'O((V + E) log V)', '음이 아닌 가중치 (w ≥ 0)', '희소 가중 그래프 단일 시작점 최단 경로'],
        ['Dijkstra (Linear Array)', 'Θ(V²)', '음이 아닌 가중치 (w ≥ 0)', '밀집 그래프(|E| ≈ V²)에서 힙보다 빠르고 단순'],
        ['Bellman-Ford', 'Θ(V · E)', '음수 간선 허용', '음수 간선 최단 경로 및 음수 사이클 탐지'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Dijkstra 알고리즘 단계별 테이블 추적 (5정점 가중 그래프)',
        problem:
          '정점 {A, B, C, D, E}와 유향 간선 A→B(4), A→C(2), C→B(1), C→D(8), B→D(5), B→E(10), D→E(2)가 주어졌을 때, 시작점 A에서 모든 정점까지의 최단 거리와 직전 정점(pred)을 Dijkstra로 구하시오.',
        steps: [
          '1단계 (초기화): dist = {A:0, B:∞, C:∞, D:∞, E:∞}, pred = {모두 -}, known = {}.',
          '2단계 (최소 미확정 정점 A 선택, dist=0): A 확정. 이웃 완화: B ← min(∞, 0+4)=4 (pred=A), C ← min(∞, 0+2)=2 (pred=A). 현재 dist = {A:0*, B:4, C:2, D:∞, E:∞}.',
          '3단계 (최소 미확정 정점 C 선택, dist=2): C 확정. 이웃 완화: B ← min(4, 2+1)=3 (pred=C로 갱신!), D ← min(∞, 2+8)=10 (pred=C). 현재 dist = {A:0*, B:3, C:2*, D:10, E:∞}.',
          '4단계 (최소 미확정 정점 B 선택, dist=3): B 확정. 이웃 완화: D ← min(10, 3+5)=8 (pred=B로 갱신!), E ← min(∞, 3+10)=13 (pred=B). 현재 dist = {A:0*, B:3*, C:2*, D:8, E:13}.',
          '5단계 (D 선택 dist=8 → E 선택 dist=10): D 확정 후 E ← min(13, 8+2)=10 (pred=D로 갱신!). 마지막으로 E 확정. A→E 경로 역추적: E ← D ← B ← C ← A (총 비용 2+1+5+2 = 10).',
        ],
        answer: '최단 거리: A=0, C=2, B=3, D=8, E=10. A→E 최단 경로는 A → C → B → D → E (비용 10).',
      },
      {
        title: '예제 2: Kahn 알고리즘을 이용한 EECS 선수과목 위상 정렬',
        problem:
          '과목 노드와 선수 관계: 183→280, 203→281, 280→281, 280→370, 281→376, 281→482, 370→482. 진입 차수(in-degree) 테이블과 큐의 변화를 추적해 유효한 수강 순서를 구하시오(동점 시 과목 번호 오름차순).',
        steps: [
          '1단계 (진입 차수 계산): in[183]=0, in[203]=0, in[280]=1, in[281]=2, in[370]=1, in[376]=1, in[482]=2.',
          '2단계 (초기 큐 구성): 진입 차수가 0인 {183, 203} 삽입. 183 pop → 출력 [183], 280의 진입 차수 1→0이므로 280 push. 큐: [203, 280].',
          '3단계 (203, 280 처리): 203 pop → 출력 [183, 203], in[281]: 2→1. 다음 280 pop → 출력 [183, 203, 280], in[281]: 1→0(push), in[370]: 1→0(push). 큐: [281, 370].',
          '4단계 (281, 370 처리): 281 pop → 출력 [183, 203, 280, 281], in[376]: 1→0(push), in[482]: 2→1. 다음 370 pop → 출력 [..., 370], in[482]: 1→0(push). 큐: [376, 482].',
          '5단계 (완료 및 사이클 검증): 376, 482를 차례로 pop하면 총 7개 정점이 모두 출력(= |V|)되었으므로 사이클이 없는 유효한 위상 정렬입니다.',
        ],
        answer: '유효한 위상 정렬 결과: 183 → 203 → 280 → 281 → 370 → 376 → 482.',
      },
    ],
    codeExample: {
      title: 'C++ Dijkstra 최단 경로 (Lazy Deletion Priority Queue + 경로 복원)',
      language: 'cpp',
      code: `#include <algorithm>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

struct Edge { int to; long long weight; };

std::pair<std::vector<long long>, std::vector<int>>
dijkstra(int n, int src, const std::vector<std::vector<Edge>>& adj) {
    constexpr long long INF = std::numeric_limits<long long>::max();
    std::vector<long long> dist(n, INF);
    std::vector<int> pred(n, -1);

    // Min-Heap: (현재까지의 거리, 정점 번호)
    using State = std::pair<long long, int>;
    std::priority_queue<State, std::vector<State>, std::greater<State>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        // Lazy Deletion: 힙에서 꺼낸 오래된(stale) 항목은 즉시 폐기!
        if (d > dist[u]) continue;

        for (const auto& [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pred[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
    return {dist, pred};
}

std::vector<int> reconstructPath(int dst, const std::vector<int>& pred) {
    std::vector<int> path;
    for (int cur = dst; cur != -1; cur = pred[cur]) path.push_back(cur);
    std::reverse(path.begin(), path.end());
    return path;
}`,
      walkthrough: [
        '`std::greater<State>`를 지정해 `pair`의 첫 번째 원소(거리)가 가장 작은 상태가 `top()`에 오도록 Min-Heap을 구성했습니다.',
        '`if (d > dist[u]) continue;` 한 줄이 핵심입니다. 같은 정점이 더 짧은 거리로 여러 번 힙에 들어갈 수 있지만, 이미 더 좋은 경로로 처리된 낡은 항목을 건너뛰어 각 정점의 인접 리스트를 최대 한 번만 순회하게 보장합니다.',
        '거리 타입을 `int` 대신 `long long`으로 두고, `dist[u]`가 `INF`인 정점은 힙에 들어가지 않으므로 `dist[u] + w`에서 정수 오버플로가 안전하게 방지됩니다.',
        '`reconstructPath`는 `pred` 배열을 목표 정점 `dst`에서 시작점(`pred == -1`)까지 거슬러 올라간 뒤 `std::reverse`로 정방향 경로를 복원합니다.',
      ],
    },
    pitfalls: [
      'BFS에서 `pop()`할 때 `visited` 표시하기 (P1 최빈 TLE/MLE 원인!): 큐에 넣을 때(`push`)가 아니라 꺼낼 때 표시하면, 같은 정점이 여러 이웃을 통해 큐에 중복 삽입되어 격자 그래프에서 지수적 중복이 일어납니다.',
      '음수 간선이 있는 그래프에 Dijkstra 사용: 예를 들어 A→B(5), A→C(2), C→D(1), B→D(-10)에서 Dijkstra는 D를 거리 3으로 먼저 확정해 버려 진짜 최단 경로 A→B→D(-5)를 놓칩니다.',
      '비연결 그래프(Disconnected Graph) 미처리: DFS/위상 정렬 시 정점 0에서 한 번만 시작하면 도달 불가능한 다른 컴포넌트가 누락됩니다. 반드시 `for (int v = 0; v < V; ++v) if (!visited[v]) dfs(v);` 외곽 루프를 둘러야 합니다.',
      'Bellman-Ford에서 `dist[u] == INF` 검사 누락: 도달 불가능한 정점 `u`에 음수 간선이 붙어 있을 때 `INF + (-5) < INF`가 참이 되어 거짓 완화가 발생합니다. 반드시 `if (dist[u] != INF && dist[u] + w < dist[v])`로 막아야 합니다.',
    ],
    practiceTask:
      'EECS 281 P1 스타일 2D 격자(R×C, 벽 `#`, 이동 가능 `.`, 시작 `S`, 탈출구 `E`)가 주어졌을 때, 상하좌우 4방향 이동으로 `S`에서 `E`까지의 최단 경로를 찾고 지나온 칸을 지도 위에 `n/s/e/w` 방향 문자로 표시해 출력하는 BFS + Backtracking 설계를 작성하시오.',
    practiceHint:
      '별도의 `parent` 2D 좌표 배열 대신 각 칸에 "어느 방향에서 들어왔는지(`char fromDir`)" 1바이트만 저장하면 메모리를 8배 아끼면서도 `E`에서 `S`까지 정확히 역추적할 수 있습니다.',
    practiceSolution:
      '1) 상태 배열: `vector<vector<char>> prevDir(R, vector<char>(C, 0))` (0은 미방문, `\'S\'`는 시작점, `\'n\'/\'s\'/\'e\'/\'w\'`는 부모에서 현재 칸으로 이동한 방향).\n2) BFS 루프:\n- `deque<pair<int,int>> q; q.push_back(start); prevDir[sr][sc] = \'S\';`\n- pop한 `(r, c)`의 4이웃 `(nr, nc)`가 범위 내이고 `#`이 아니며 `prevDir[nr][nc] == 0`이면:\n  `prevDir[nr][nc] = moveDir;` (즉시 방문 표시!)\n  만약 `(nr, nc) == end`이면 즉시 `break;` (BFS이므로 최단 경로 확정!)\n  `q.push_back({nr, nc});`\n3) 역추적: `cur = end`에서 시작해 `prevDir[cur]`의 반대 방향으로 한 칸씩 이동하며 이전 칸에 `prevDir[cur]` 문자를 덮어쓰고 `cur == start`에 도달하면 종료. 시간·공간 모두 `Θ(R·C)`.',
    quizzes: [
      {
        question: '간선 가중치가 모두 양수인 방향 그래프에서 정점 s에서 t로 가는 최단 경로를 구했다. 이제 그래프의 **모든 간선 가중치에 똑같이 +10을 더했다**면, s에서 t로 가는 최단 경로는 항상 그대로 유지되는가?',
        options: [
          '항상 유지된다 — 모든 간선이 동일하게 증가하므로 상대 순서가 변하지 않는다.',
          '유지되지 않을 수 있다 — 간선 개수가 많은 경로는 +10을 더 여러 번 적용받기 때문이다.',
          '유지된다 — 단, 그래프가 DAG일 때만 성립한다.',
          '유지되지 않는다 — 단, 음수 가중치가 생기기 때문이다.',
        ],
        answerIndex: 1,
        explanation:
          '예: 경로1(간선 2개: 1+1=2)과 경로2(간선 1개: 5)가 있을 때 모든 간선에 +10을 더하면 경로1은 11+11=22, 경로2는 15가 되어 최단 경로가 바뀝니다. (반면 모든 가중치에 양의 상수를 **곱하면** 최단 경로는 보존됩니다.)',
      },
      {
        question: '유향 그래프 G = (V, E)에 DFS를 수행했을 때, 그래프에 사이클이 존재한다는 필요충분조건은?',
        options: [
          'Cross Edge가 최소 하나 존재한다.',
          'Forward Edge가 최소 하나 존재한다.',
          'Back Edge(현재 재귀 스택에 있는 조상으로 가는 간선)가 최소 하나 존재한다.',
          'Tree Edge의 개수가 |V| − 1보다 작다.',
        ],
        answerIndex: 2,
        explanation:
          '이미 탐색이 완료된 다른 분기로 가는 Cross Edge는 사이클을 만들지 않습니다(예: A→B, A→C, C→B). 오직 현재 탐색 경로(조상)로 되돌아가는 Back Edge만이 사이클의 필요충분조건입니다.',
      },
      {
        question: '정점 수 V = 1,000, 간선 수 E = 490,000인 밀집 그래프(음이 아닌 가중치)에서 Dijkstra를 구현할 때 점근적으로 가장 유리한 방식은?',
        options: [
          '이진 힙(Binary Heap) 기반 Dijkstra — O(E log V)',
          '단순 배열 선형 탐색 기반 Dijkstra — O(V²)',
          'Bellman-Ford 알고리즘 — O(V · E)',
          'BFS — O(V + E)',
        ],
        answerIndex: 1,
        explanation:
          'E ≈ V²/2인 밀집 그래프에서는 배열 선형 탐색이 O(V²) ≈ 10⁶ 연산인 반면, 이진 힙은 O(E log V) ≈ 5×10⁶ 연산에 힙 오버헤드까지 추가되므로 O(V²) 배열 방식이 더 빠릅니다.',
      },
      {
        question: '임의의 가중치(음수 포함)를 가진 DAG에서 단일 시작점 최단 경로를 구하는 가장 빠른 알고리즘과 복잡도는?',
        options: [
          'Dijkstra — O((V + E) log V)',
          'Bellman-Ford — O(V · E)',
          '위상 정렬 순서대로 1회 완화 — Θ(V + E)',
          'BFS — Θ(V + E)',
        ],
        answerIndex: 2,
        explanation:
          'DAG에서는 위상 정렬 순서대로 정점을 처리하면 어떤 정점 u에 도달했을 때 u로 들어오는 모든 경로가 이미 처리되어 있으므로, 음수 간선이 있어도 단 한 번의 완화만으로 Θ(V + E)에 최단 경로가 확정됩니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — Graph Traversal & SSSP(Dijkstra/Bellman-Ford)',
        url: 'https://visualgo.net/en/sssp',
        type: 'interactive',
      },
      {
        label: 'CP-Algorithms — Dijkstra & Topological Sort 가이드',
        url: 'https://cp-algorithms.com/graph/dijkstra_sparse.html',
        type: 'doc',
      },
    ],
  },

  'um-281-5': {
    summary:
      '최소 신장 트리(MST: Prim & Kruskal), 그리디(Greedy) 정당성 증명, 그리고 Branch & Bound 기반의 외판원 문제(TSP)는 EECS 281의 대미를 장식하는 Project 4(Drone/Pokémon/Among Us TSP)의 세 파트(Part A: MST, Part B: Fast TSP Heuristic, Part C: Optimal TSP Branch & Bound)와 1:1로 직결됩니다. 특히 유클리드 완전 그래프에서 O(V²) Prim을 메모리 O(V)로 돌리고, 이 Prim MST를 TSP의 허용 가능한 하한(Admissible Lower Bound)으로 결합해 `genPerms` 탐색 공간을 수백만 분의 일로 가지치기하는 기법은 EECS 281의 백미입니다.',
    sections: [
      {
        heading: '1. 최소 신장 트리(MST)의 컷 성질(Cut Property)과 사이클 성질',
        body: [
          '연결 무향 가중 그래프 G = (V, E)의 신장 트리(Spanning Tree)는 모든 V개의 정점을 사이클 없이 정확히 `|V| − 1`개의 간선으로 연결하는 부분 그래프입니다. 그중 간선 가중치 합이 최소인 트리가 최소 신장 트리(MST)입니다. 주의할 점은 MST는 전체 연결 비용을 최소화할 뿐, 특정 두 정점 사이의 최단 경로 트리(Dijkstra)와는 완전히 다른 목적 함수라는 것입니다.',
          '모든 탐욕적 MST 알고리즘(Prim, Kruskal)의 수학적 정당성은 **컷 성질(Cut Property)**에서 나옵니다. 정점 집합 V를 공집합이 아닌 두 부분 집합 S와 V\\S로 임의로 분할(Cut)했을 때, 이 경계를 가로지르는 간선 중 가중치가 가장 작은 간선 e는 (유일하다면 반드시, 동점이면 그중 하나를 포함하는) 어떤 MST에 포함됩니다.',
          '반대편의 **사이클 성질(Cycle Property)**은 그래프의 임의의 사이클 C에서 가중치가 엄격히 가장 큰 간선 e는 어떤 MST에도 절대 포함될 수 없음을 보장합니다. 이 두 성질 모두 Exchange Argument(현재 MST에 e가 없다고 가정하고 e를 추가해 생긴 사이클에서 더 무거운 간선을 교체하면 총비용이 줄어 모순)로 3줄 만에 증명됩니다.',
        ],
        bullets: [
          '트리 기본 성질: V개 정점 그래프에서 (1) 연결, (2) 비순환(acyclic), (3) 간선 수 = V − 1 중 두 가지만 성립하면 나머지 하나도 자동 성립',
          'Cut Property: 임의의 컷 (S, V\\S)을 가로지르는 최소 가중치 간선은 안전한(safe) MST 간선',
          'Cycle Property: 임의의 사이클에서 유일한 최대 가중치 간선은 절대 MST에 들어가지 않음',
          '유일성 정리: 모든 간선 가중치가 서로 다르면(distinct) MST는 유일하게 존재함',
        ],
      },
      {
        heading: '2. Prim 알고리즘 (`O(V²)` vs `O(E log V)`)과 Kruskal + Union-Find',
        body: [
          'Prim 알고리즘은 임의의 정점 0에서 시작해 트리 집합 S를 한 번에 정점 하나씩 키웁니다. 매 단계마다 S와 V\\S를 잇는 가장 짧은 간선(컷 성질!)을 선택해 정점을 추가합니다. 구현은 Dijkstra와 놀라울 만큼 닮았지만, 갱신 식이 누적 거리(`dist[u] + w`)가 아니라 **단일 간선 가중치(`w(u, v) < d[v]`)**라는 결정적 차이가 있습니다. 완전 그래프(EECS 281 P4처럼 모든 점 쌍이 연결된 경우)에서는 간선 배열을 만들지 않고 필요할 때마다 유클리드 거리를 즉석 계산하는 `O(V²)` 배열 Prim이 시간(O(V²))과 공간(O(V)) 모두 최적입니다.',
          'Kruskal 알고리즘은 모든 간선을 가중치 오름차순으로 정렬한 뒤, 가장 싼 간선부터 하나씩 보며 양 끝 정점이 아직 같은 컴포넌트에 속하지 않아 사이클을 만들지 않을 때만 채택합니다. 시간 복잡도는 간선 정렬이 지배하는 `O(E log E) = O(E log V)`이므로 희소 그래프(|E| ≪ V²)에서 매우 빠르고 구현이 간결합니다.',
          'Kruskal에서 두 정점이 같은 컴포넌트인지 O(1)에 가깝게 판별하고 합치는 자료구조가 서로소 집합(Union-Find / Disjoint Set Union)입니다. `find` 시 거친 모든 노드를 루트에 직결하는 **경로 압축(Path Compression)**과 작은 트리를 큰 트리 아래 붙이는 **랭크/크기 기반 합치기(Union by Rank/Size)**를 함께 쓰면 m번 연산이 `O(m · α(V))`(역아커만 함수 α(V) ≤ 4, 사실상 O(1))에 수행됩니다.',
        ],
        bullets: [
          'Dense Prim (배열): 시간 Θ(V²), 공간 Θ(V) — P4 완전 그래프(|E| = V(V-1)/2)에서 필수 선택!',
          'Sparse Prim (이진 힙): 시간 O((V + E) log V), 공간 Θ(V + E)',
          'Kruskal + DSU: 시간 O(E log E), 공간 Θ(V + E) — 간선 리스트를 이미 갖고 있는 희소 그래프에 최적',
          'Prim vs Dijkstra 유일한 코드 차이: Dijkstra는 `d[u] + w < d[v]`, Prim은 `w < d[v]`',
        ],
      },
      {
        heading: '3. 그리디 알고리즘 정당성 증명: Exchange Argument',
        body: [
          '그리디(Greedy) 알고리즘은 각 단계에서 미래를 깊이 고민하지 않고 현재 시점에 가장 좋아 보이는 국소 최적(Locally Optimal) 선택을 내리며, 한번 내린 선택을 절대 번복하지 않습니다. 그리디가 전역 최적(Globally Optimal)을 보장하려면 (1) 최적 부분 구조와 (2) 탐욕적 선택 속성(Greedy Choice Property)을 반드시 증명해야 합니다.',
          'EECS 281/376 시험에서 그리디의 정당성을 증명하는 표준 도구가 **교환 논증(Exchange Argument)**입니다. 임의의 최적해 O가 존재한다고 가정하고, 그리디 해 G와 처음으로 선택이 달라지는 지점에서 O의 선택을 G의 선택으로 바꿔치기(exchange)해도 해의 타당성(feasibility)이 유지되고 목적 함수 값이 나빠지지 않음을 보이면, G도 최적해임이 증명됩니다.',
          '대표적인 성공 사례는 활동 선택 문제(종료 시각이 가장 빠른 활동 우선 선택), 분할 가능 배낭 문제(무게당 가치가 가장 높은 물건 우선), 그리고 최적 접두사 부호(Prefix-Free Code)를 생성하는 Huffman 코딩(빈도가 가장 낮은 두 트리를 Min-Heap에서 꺼내 반복 병합, O(N log N))입니다.',
        ],
        bullets: [
          '활동 선택(Interval Scheduling): 시작 시간 빠른 순 ❌, 길이 짧은 순 ❌, **종료 시간(`finish`) 빠른 순 ✅** (남은 시간을 최대화)',
          'Huffman Coding: 빈도 최소 두 노드를 Min-Heap에서 pop → 합친 노드 push를 N-1번 반복 ⇒ 평균 부호 길이 Σ f_i · depth_i 최소화',
          '그리디 반례 찾기 요령: 0/1 배낭 문제나 비표준 동전({1, 3, 4}로 6원)처럼 그리디가 실패하는 문제는 아주 작은 3~4개짜리 반례 하나로 즉시 반증 가능',
        ],
      },
      {
        heading: '4. 외판원 문제(TSP) 휴리스틱과 Branch & Bound 가지치기 (EECS 281 P4)',
        body: [
          '외판원 문제(TSP: Traveling Salesperson Problem)는 모든 V개 도시를 정확히 한 번씩 방문하고 출발 도시 0으로 돌아오는 최소 비용 해밀턴 사이클을 찾는 대표적인 NP-Hard 문제입니다. 시작 도시 0을 고정해도 가능한 순열이 `(V − 1)!`개이므로, V = 30만 되어도 전수 탐색(Brute Force)은 영원히 끝나지 않습니다.',
          '실전에서 빠른 근사해(P4 Part B: FASTTSP)를 구할 때는 Nearest Neighbor나 Arbitrary/Random Insertion으로 초기 투어를 만든 뒤, 교차하는 두 간선 `(a, b)`와 `(c, d)`를 `(a, c)`와 `(b, d)`로 풀어내는 **2-Opt 지역 탐색**을 적용해 O(V²) 안에 최적해의 1~5% 이내의 우수한 상한(Upper Bound)을 순식간에 얻습니다.',
          '정확한 최적해(P4 Part C: OPTTSP)를 구할 때는 **Branch & Bound**를 사용합니다. `genPerms(permLength)`로 부분 경로 `path[0 .. permLength-1]`을 확장하기 전에 `promising(permLength)` 함수로 **현재까지의 경로 비용 + 남은 미방문 정점들을 완주하는 데 필요한 최소 하한(Lower Bound)**을 계산합니다. 이 하한이 이미 알고 있는 `bestCost`(초기값은 Part B 휴리스틱 해!)보다 크거나 같다면, 이 분기의 모든 자손 순열을 탐색하지 않고 즉시 가지치기(Prune)합니다.',
        ],
        bullets: [
          '허용 가능한 하한(Admissible Lower Bound): `LB = currCost + arm1 + arm2 + MST(unvisited)` ≤ 실제 완성 투어 비용 (절대 과대평가하면 최적해를 잘라버려 오답!)',
          '두 연결 암(Connecting Arms): `arm1` = `path[0]`에서 미방문 정점 중 최단 거리, `arm2` = `path[permLength-1]`에서 미방문 정점 중 최단 거리',
          '왜 `LB`가 유효한 하한인가? 남은 정점들을 잇는 최적 경로 + 양 끝 연결 간선 2개는 그 자체로 미방문 정점들의 신장 트리 + 양 끝 2개 간선이므로, `MST(unvisited) + arm1 + arm2`보다 절대 짧을 수 없음',
          '초기 상한 가속: `bestCost`를 ∞ 대신 FASTTSP 휴리스틱 결과로 초기화하면 탐색 첫 순간부터 강력한 가지치기가 발동됨 (단, 남은 정점이 4개 이하일 때는 MST 계산 비용보다 그냥 내려가는 게 빠름!)',
        ],
      },
    ],
    comparisonTable: {
      title: 'MST 및 TSP 알고리즘 비교 (EECS 281 Project 4 관점)',
      headers: ['알고리즘', '시간 복잡도', '공간 복잡도', '최적해 보장', 'EECS 281 P4 적용 지점'],
      rows: [
        ['Prim (배열 선형 스캔)', 'Θ(V²)', 'Θ(V)', '예 (MST)', 'Part A (MST) 및 Part C `promising()` 내부 하한'],
        ['Prim (이진 힙)', 'O((V+E) log V)', 'Θ(V + E)', '예 (MST)', '희소 그래프용 (P4 완전 그래프에서는 비권장)'],
        ['Kruskal + Union-Find', 'O(E log E)', 'Θ(V + E)', '예 (MST)', '간선 목록이 주어진 희소 그래프 MST'],
        ['Insertion + 2-Opt', 'O(V²)', 'Θ(V)', '아니오 (근사해)', 'Part B (FASTTSP) 및 Part C 초기 `bestCost`'],
        ['Branch & Bound (`genPerms`)', '최악 O((V-1)!), 실전 극적 단축', 'Θ(V)', '예 (정확한 TSP)', 'Part C (OPTTSP, 보통 V ≤ 35–40 통과)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 유클리드 평면 5개 점에서의 O(V²) Prim 알고리즘 추적',
        problem:
          '2D 좌표 5개: 0=(0,0), 1=(0,3), 2=(4,0), 3=(4,3), 4=(2,1)로 이루어진 완전 그래프에서 정점 0을 시작으로 O(V²) Prim의 (k_v, d_v, p_v) 상태 갱신과 총 MST 가중치를 구하시오.',
        steps: [
          '1단계 (초기화): 정점 0 선택(k[0]=T, d[0]=0). 나머지 정점까지 거리 계산: d[1]=3.0(p=0), d[2]=4.0(p=0), d[3]=5.0(p=0), d[4]=√5≈2.236(p=0).',
          '2단계 (최소 d_v = 4 선택, d[4]≈2.236): 정점 4 확정(간선 0–4 추가). 미확정 이웃 {1,2,3}과 4의 거리 갱신: dist(4,1)=√8≈2.828 < 3.0 ⇒ d[1]=√8(p=4); dist(4,2)=√5≈2.236 < 4.0 ⇒ d[2]=√5(p=4); dist(4,3)=√8≈2.828 < 5.0 ⇒ d[3]=√8(p=4).',
          '3단계 (최소 d_v = 2 선택, d[2]=√5≈2.236): 정점 2 확정(간선 4–2 추가). 미확정 {1,3} 갱신: dist(2,1)=5.0 (갱신 없음), dist(2,3)=3.0 > √8 (갱신 없음).',
          '4단계 (최소 d_v = 1 선택, d[1]=√8≈2.828): 정점 1 확정(간선 4–1 추가). 미확정 {3} 갱신: dist(1,3)=4.0 > √8 (갱신 없음).',
          '5단계 (마지막 정점 3 선택, d[3]=√8≈2.828): 정점 3 확정(간선 4–3 추가). 4개의 MST 간선: (0,4), (4,2), (4,1), (4,3). 총 가중치 = √5 + √5 + √8 + √8 = 2√5 + 4√2 ≈ 4.472 + 5.657 = 10.129.',
        ],
        answer: 'MST 간선: {(0,4), (4,2), (4,1), (4,3)}, 총 가중치 = 2√5 + 4√2 ≈ 10.13.',
      },
      {
        title: '예제 2: TSP Branch & Bound의 `promising()` 하한 계산 및 가지치기 판정',
        problem:
          '5개 도시(0~4) TSP에서 현재 알려진 최선 투어 비용 `bestCost = 22`이다. 부분 경로 `[0, 1]`(현재 누적 비용 `currCost = 6`)에서 미방문 도시 {2, 3, 4}가 남았을 때, 거리 표가 d(0,2)=5, d(0,3)=7, d(0,4)=9, d(1,2)=4, d(1,3)=6, d(1,4)=8이고 {2, 3, 4} 간의 거리가 d(2,3)=4, d(3,4)=3, d(2,4)=6이라면 이 분기를 가지치기할 수 있는지 판정하시오.',
        steps: [
          '1단계 (미방문 정점 MST 계산): {2, 3, 4}의 세 간선 중 가장 짧은 두 간선 (3,4)=3과 (2,3)=4를 고르면 `mstCost = 3 + 4 = 7`입니다.',
          '2단계 (시작점 연결 암 `arm1` 계산): 출발점 `path[0] = 0`에서 미방문 {2, 3, 4}까지의 최단 거리는 min(5, 7, 9) = 5입니다.',
          '3단계 (현재 끝점 연결 암 `arm2` 계산): 현재 끝점 `path[1] = 1`에서 미방문 {2, 3, 4}까지의 최단 거리는 min(4, 6, 8) = 4입니다.',
          '4단계 (총 하한 `lowerBound` 합산): `LB = currCost + arm1 + arm2 + mstCost = 6 + 5 + 4 + 7 = 22`입니다.',
          '5단계 (가지치기 판정): `LB (22) >= bestCost (22)`이므로, 이 분기에서 어떤 순서로 {2, 3, 4}를 방문하더라도 현재 최선(22)보다 엄격히 더 좋은 해를 절대 만들 수 없습니다! 따라서 즉시 `return false`로 가지치기합니다.',
        ],
        answer: '하한 LB = 22 ≥ bestCost(22)이므로 promising() == false → 즉시 가지치기(Prune)!',
      },
    ],
    codeExample: {
      title: 'EECS 281 P4 스타일 TSP Branch & Bound (`genPerms` + `promising` MST 하한)',
      language: 'cpp',
      code: `#include <algorithm>
#include <cmath>
#include <limits>
#include <utility>
#include <vector>

class TSPSolver {
    std::vector<std::vector<double>> dist_; // OPTTSP(V ≤ 40)는 V×V 거리 테이블 사전 계산이 초고속!
    std::vector<int> path_, bestPath_;
    double currCost_ = 0.0;
    double bestCost_ = std::numeric_limits<double>::infinity();

    double mstLowerBound(std::size_t permLen) const {
        const std::size_t k = path_.size() - permLen;
        if (k == 0) return 0.0;
        std::vector<double> minD(k, std::numeric_limits<double>::infinity());
        std::vector<bool> used(k, false);
        minD[0] = 0.0;
        double mst = 0.0;
        for (std::size_t step = 0; step < k; ++step) {
            std::size_t u = k;
            for (std::size_t i = 0; i < k; ++i)
                if (!used[i] && (u == k || minD[i] < minD[u])) u = i;
            used[u] = true;
            mst += minD[u];
            int uNode = path_[permLen + u];
            for (std::size_t v = 0; v < k; ++v)
                if (!used[v]) minD[v] = std::min(minD[v], dist_[uNode][path_[permLen + v]]);
        }
        return mst;
    }

    bool promising(std::size_t permLen) const {
        if (path_.size() - permLen < 5) return true; // 남은 노드가 적을 땐 MST 계산 오버헤드 생략
        double arm1 = std::numeric_limits<double>::infinity();
        double arm2 = std::numeric_limits<double>::infinity();
        for (std::size_t i = permLen; i < path_.size(); ++i) {
            arm1 = std::min(arm1, dist_[path_[0]][path_[i]]);
            arm2 = std::min(arm2, dist_[path_[permLen - 1]][path_[i]]);
        }
        return currCost_ + arm1 + arm2 + mstLowerBound(permLen) < bestCost_;
    }

public:
    void genPerms(std::size_t permLen) {
        if (permLen == path_.size()) {
            double total = currCost_ + dist_[path_.back()][path_[0]];
            if (total < bestCost_) { bestCost_ = total; bestPath_ = path_; }
            return;
        }
        if (!promising(permLen)) return;

        for (std::size_t i = permLen; i < path_.size(); ++i) {
            std::swap(path_[permLen], path_[i]);
            double added = dist_[path_[permLen - 1]][path_[permLen]];
            currCost_ += added;
            genPerms(permLen + 1);
            currCost_ -= added;
            std::swap(path_[permLen], path_[i]);
        }
    }
};`,
      walkthrough: [
        'OPTTSP는 보통 V ≤ 40이므로 V×V 거리 행렬 `dist_`를 미리 계산해 두면(12KB 미만, L1 캐시 상주) `std::sqrt` 반복 호출 없이 O(1) 조회가 가능합니다. (단, V가 수만인 Part A MST에서는 절대 V×V 행렬을 만들면 안 됩니다!)',
        '`genPerms`는 `genPerms(1)`로 시작해 출발 도시 `path_[0] = 0`을 고정합니다. `swap` → `currCost_ += added` → 재귀 → 복구 패턴으로 힙 할당 없이 순열을 탐색합니다.',
        '`promising()`은 남은 정점이 5개 미만일 때 바로 `true`를 반환해 작은 서브트리에서 O(k²) MST를 돌리는 오버헤드를 줄입니다.',
        '부등호가 `< bestCost_`임에 주목하세요. 하한이 `bestCost_`와 같거나 크면 더 나은 해가 나올 수 없으므로 즉시 가지치기합니다.',
      ],
    },
    pitfalls: [
      'P4 Part A(V = 20,000+)에서 V×V 인접 행렬이나 간선 리스트 생성: 20,000² × 8B = 3.2GB로 즉시 메모리 초과(MLE)! Part A에서는 반드시 좌표 배열만 들고 즉석에서 제곱 거리 `(dx*dx + dy*dy)`로 비교하는 O(V²) Prim을 써야 합니다.',
      'Prim 내부 루프마다 `std::sqrt()` 호출: 제곱근은 단조 증가 함수이므로 비교는 `double` 제곱 거리로 하고, 정점이 확정되어 총합에 더할 때 딱 V-1번만 `sqrt()`를 호출하면 3~5배 빨라집니다.',
      'P4 Part A 영역 제약(예: Wild/Normal/Border)에서 `dx*dx + dy*dy`의 `int` 오버플로: 좌표가 `±10⁵`이면 `dx*dx`가 `4×10¹⁰`으로 32비트 `int`를 넘깁니다. 반드시 `double` 또는 `int64_t`로 캐스팅 후 제곱하세요.',
      'TSP `genPerms(0)` 호출 및 대칭성 낭비: 시작 도시 0을 고정하지 않으면 같은 투어를 V번 중복 탐색해 실행 시간이 V배 느려집니다.',
    ],
    practiceTask:
      'Union-Find (Disjoint Set Union)에 경로 압축(Path Compression)과 랭크 기반 합치기(Union by Rank)를 구현하고, 이를 이용해 간선 리스트 `edges`로부터 Kruskal MST의 총 가중치를 구하는 핵심 로직을 작성하시오. 만약 그래프가 비연결(disconnected)이라면 어떻게 감지하는지도 명시하시오.',
    practiceHint:
      '`find(x)`는 `parent[x] == x ? x : parent[x] = find(parent[x])` 한 줄로 경로 압축이 가능하며, MST 간선 채택 횟수 `edgesUsed`가 `V - 1`에 도달하지 못하면 비연결 그래프입니다.',
    practiceSolution:
      '1) DSU 구조체:\n- `int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }`\n- `bool unite(int a, int b)`: 루트 `ra = find(a), rb = find(b)`가 같으면 `false`(사이클!). 다르면 `rank[ra] < rank[rb]`일 때 swap 후 `parent[rb] = ra`, 랭크가 같으면 `++rank[ra]` 후 `true` 반환.\n2) Kruskal:\n- 간선들을 가중치 오름차순으로 `std::sort` (O(E log E)).\n- 각 간선 `(u, v, w)`에 대해 `if (dsu.unite(u, v)) { total += w; if (++edgesUsed == V - 1) break; }`.\n3) 비연결 감지: 루프 종료 후 `edgesUsed < V - 1`이면 신장 트리가 존재하지 않는 비연결 그래프입니다.',
    quizzes: [
      {
        question: '20,000개의 2D 좌표로 구성된 완전 그래프(모든 쌍이 간선으로 연결됨)의 MST를 구할 때, 시간과 메모리 측면에서 가장 적합한 알고리즘은?',
        options: [
          'Kruskal 알고리즘 (모든 간선 생성 후 정렬)',
          '이진 힙 기반 Prim 알고리즘 (인접 리스트 구성)',
          '배열 선형 스캔 기반 Prim 알고리즘 (즉석 거리 계산)',
          'Floyd-Warshall 알고리즘',
        ],
        answerIndex: 2,
        explanation:
          '간선이 약 2억 개(V(V-1)/2)이므로 간선을 저장하는 Kruskal이나 힙 Prim은 수 GB의 메모리를 소모합니다. 배열 Prim은 O(V) 메모리만 쓰고 시간도 Θ(V²)으로 가장 빠릅니다.',
      },
      {
        question: 'TSP Branch & Bound의 `promising()` 함수에서 허용 가능한 하한(Admissible Lower Bound)을 잘못 설계해 실제 최적 남은 비용보다 **더 큰 값**을 반환하면 어떤 문제가 발생하는가?',
        options: [
          '속도만 느려질 뿐 정답은 항상 맞는다.',
          '진짜 최적해가 들어있는 분기까지 가지치기해 버려 오답(차선해)을 출력할 수 있다.',
          '무한 루프에 빠진다.',
          '메모리 사용량이 O(V!)로 증가한다.',
        ],
        answerIndex: 1,
        explanation:
          '하한이 실제 남은 비용을 과대평가(overestimate)하면 최적 경로의 `LB ≥ bestCost`가 되어 최적 분기를 잘라버립니다. 반대로 하한이 너무 작으면(과소평가) 정답은 맞지만 가지치기가 덜 되어 속도만 느려집니다.',
      },
      {
        question: '그래프의 모든 간선 가중치가 양수이고 서로 다를 때, MST에 대한 설명 중 옳은 것은?',
        options: [
          'MST는 여러 개 존재할 수 있다.',
          'MST는 루트 정점에서 다른 모든 정점까지의 최단 경로를 보장한다.',
          '그래프의 임의의 사이클에서 가장 무거운 간선은 MST에 절대 포함되지 않는다.',
          '모든 간선 가중치에 +10을 더하면 MST 구조가 바뀐다.',
        ],
        answerIndex: 2,
        explanation:
          'Cycle Property에 의해 사이클의 유일한 최대 간선은 절대 MST에 들어가지 않습니다. 또한 모든 간선이 서로 다르면 MST는 유일하며, 모든 간선에 +10을 더해도 신장 트리는 항상 정확히 V-1개 간선을 가지므로 모든 트리의 총비용이 똑같이 10(V-1)만큼 늘어 MST 구조는 불변입니다!',
      },
      {
        question: '경로 압축(Path Compression)과 랭크 기반 합치기(Union by Rank)를 모두 적용한 Union-Find에서 M번의 Find/Union 연산의 총 시간 복잡도는?',
        options: ['O(M · V)', 'O(M log V)', 'O(M · α(V)) (사실상 O(M))', 'O(V²)'],
        answerIndex: 2,
        explanation:
          '두 최적화를 결합하면 역아커만 함수 α(V)가 붙어 M번 연산이 O(M · α(V))에 수행되며, 우주 원자 수 규모의 V에서도 α(V) ≤ 4이므로 사실상 연산당 O(1)입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'VisuAlgo — Minimum Spanning Tree (Prim & Kruskal)',
        url: 'https://visualgo.net/en/mst',
        type: 'interactive',
      },
      {
        label: 'CP-Algorithms — Disjoint Set Union (Union-Find)',
        url: 'https://cp-algorithms.com/data_structures/disjoint_set_union.html',
        type: 'doc',
      },
    ],
  },

  'um-281-6': {
    summary:
      '동적 계획법(Dynamic Programming, DP)은 복잡한 최적화·경우의 수 문제를 더 작은 부분 문제로 쪼개고, 중복 계산을 메모리에 저장해 지수 시간 O(2ᴺ)을 다항 시간 O(N²)·O(NW)로 극적으로 낮추는 핵심 패러다임입니다. EECS 281 기말고사에서 가장 비중이 높고 변별력이 큰 단원이자, 소프트웨어 엔지니어링 코딩 인터뷰의 핵심 주제입니다. 상태(State) 정의, 점화식(Transition) 수립, 기저 조건(Base Case), 계산 순서 및 공간 최적화(Rolling Array)를 체계적으로 익히면 생소한 변형 문제도 흔들리지 않고 풀어낼 수 있습니다.',
    sections: [
      {
        heading: '1. DP의 두 가지 필수 조건: 최적 부분 구조와 중복 부분 문제',
        body: [
          '어떤 문제에 DP를 적용하려면 두 가지 구조적 성질이 반드시 성립해야 합니다. 첫째, **최적 부분 구조(Optimal Substructure)**는 큰 문제의 최적해가 그 부분 문제들의 최적해로부터 조합될 수 있다는 성질입니다(예: A→C 최단 경로가 B를 거친다면 A→B와 B→C도 각각 최단 경로). 반면 단순 최장 경로(Longest Simple Path, 정점 중복 금지) 문제는 부분 경로가 서로 정점을 공유하면 안 되는 의존성 때문에 최적 부분 구조가 깨집니다.',
          '둘째, **중복 부분 문제(Overlapping Subproblems)**는 재귀 호출 트리에서 완전히 동일한 부분 문제가 수없이 반복 호출되는 성질입니다. 예를 들어 순진한 재귀 피보나치 `fib(n) = fib(n-1) + fib(n-2)`는 고유한 부분 문제가 고작 n+1개뿐인데도 `Θ(φⁿ) ≈ Θ(1.618ⁿ)`번 중복 호출합니다. Mergesort처럼 부분 문제가 서로 겹치지 않는 경우는 분할 정복(Divide & Conquer)이지 DP가 아닙니다.',
          '따라서 DP의 본질은 "고유한 부분 문제의 개수 × 부분 문제당 전이 비용"으로 시간 복잡도를 단축하는 것입니다. 예를 들어 고유 상태가 `O(N·M)`개이고 각 상태를 계산하는 데 `O(1)`이 걸리면 전체 시간은 `Θ(N·M)`으로 즉시 떨어집니다.',
        ],
        bullets: [
          '최적 부분 구조(Optimal Substructure): 전체 최적해가 부분 문제 최적해의 함수로 표현 가능',
          '중복 부분 문제(Overlapping Subproblems): 재귀 트리에서 같은 상태 인자가 반복 등장',
          '부분 문제 그래프(DAG): 상태 간 의존 관계에 사이클이 없어야(DAG) 위상 순서대로 테이블을 채울 수 있음',
          '시간 복잡도 공식: `Total Time = (# of unique states) × (time per state transition)`',
        ],
      },
      {
        heading: '2. Top-Down(Memoization) vs Bottom-Up(Tabulation)과 설계 4단계',
        body: [
          'DP를 구현하는 두 방식은 **Top-Down(Memoization)**과 **Bottom-Up(Tabulation)**입니다. Top-Down은 원래의 자연스러운 재귀 식을 그대로 코드로 쓰되, 계산한 결과를 캐시 배열(`memo[]`)에 저장해 같은 인자로 다시 호출되면 O(1)에 반환합니다. 실제로 도달 가능한 부분 문제만 선택적으로 계산하므로 상태 공간이 희소(sparse)할 때 유리하지만, 재귀 호출 스택 오버헤드와 스택 오버플로 위험이 있습니다.',
          'Bottom-Up은 가장 작은 기저 사례부터 의존성 순서(위상 순서)대로 반복문으로 테이블 `dp[]`를 채워 올라갑니다. 재귀 호출 오버헤드가 없어 실전 실행 속도가 더 빠르며, 이전 행(row) 몇 개만 참조하는 경우 메모리를 `O(N·M)`에서 `O(M)`으로 줄이는 **공간 최적화(Rolling Array)**가 가능합니다.',
          '시험에서 낯선 DP 문제를 만났을 때는 다음 4단계 템플릿을 기계적으로 밟으면 실수가 사라집니다: (1) 상태 `dp[i][j]`의 정확한 한국어/수학적 의미 정의, (2) 점화식(마지막 선택을 기준으로 케이스 분할), (3) 기저 조건(0개 원소/빈 문자열 등), (4) 계산 순서 및 최종 정답 위치(항상 `dp[N]`이 아니라 `max_i dp[i]`일 수도 있음!).',
        ],
        bullets: [
          '1단계 상태 정의: "dp[i][w] = 앞 i개 물건만 고려하고 배낭 용량이 w일 때 얻을 수 있는 최대 가치"처럼 모호함 없이 문장으로 명시',
          '2단계 점화식: 현재 원소를 "선택한다 vs 선택하지 않는다" 또는 "마지막 분할 지점 k"로 경우를 완전 분할',
          '3단계 기저 조건: `dp[0][w] = 0`, `dp[i][0] = 0` 등 점화식이 참조하는 경계값 설정',
          '4단계 해 복원(Reconstruction): 최대값 자체뿐 아니라 실제 선택 목록이 필요하면, 별도 `choice` 테이블을 두거나 완성된 `dp` 테이블을 거꾸로 추적(Backtracking)',
        ],
      },
      {
        heading: '3. 고전 DP 패턴 I: 0/1 배낭 문제, 동전 교환과 1D 공간 최적화',
        body: [
          '0/1 배낭 문제(Knapsack)는 무게 `w_i`, 가치 `v_i`인 N개 물건을 각각 최대 1개씩만 골라 총 무게가 W를 넘지 않게 최대 가치를 만드는 문제입니다. `dp[i][w]`를 앞 i개 물건과 용량 w에서의 최대 가치라 하면, i번째 물건을 넣지 않는 경우 `dp[i-1][w]`와 넣는 경우 `v_i + dp[i-1][w - w_i]`(단, `w ≥ w_i`) 중 최댓값을 취합니다.',
          '여기서 시간 복잡도 `Θ(N·W)`는 입력 크기(W를 표현하는 비트 수 `log₂ W`)에 대해서는 지수적이므로 **의사 다항 시간(Pseudo-polynomial Time)**이라 부릅니다. 즉, W가 10⁹처럼 크면 배낭 DP는 쓸 수 없습니다.',
          '공간 최적화의 정수: `dp[i][w]`는 오직 바로 윗행 `dp[i-1][*]`의 왼쪽 칸들(`≤ w`)만 참조합니다. 따라서 1차원 배열 `dp[0..W]` 하나만 두고 안쪽 루프를 **큰 무게 W에서 `w_i`까지 역순(`--w`)**으로 갱신하면 `dp[w - w_i]`가 아직 이전 행(`i-1`) 값을 유지하고 있어 O(W) 공간으로 완벽히 동작합니다. 반대로 오름차순(`++w`)으로 돌리면 방금 갱신된 `i`행의 값을 다시 참조하게 되어 같은 물건을 무한정 쓸 수 있는 **Unbounded Knapsack / 동전 교환(Coin Change)** 점화식이 됩니다!',
        ],
        bullets: [
          '0/1 Knapsack 점화식: `dp[i][w] = max(dp[i-1][w], dp[i-1][w - w_i] + v_i)` (if `w ≥ w_i`)',
          '0/1 Knapsack 1D 공간 최적화: `for (int w = W; w >= w_i; --w) dp[w] = max(dp[w], dp[w - w_i] + v_i);` (역순 필수!)',
          'Unbounded Knapsack / Coin Change (최소 동전 수): `dp[a] = 1 + min_{c ≤ a} dp[a - c]`, 기저 `dp[0] = 0`, 나머지 `∞` (1D 오름차순!)',
          '주의: 1D 공간 최적화를 하면 이전 행 정보가 덮어써지므로, 최대 가치만 구할 수 있고 "어떤 물건을 골랐는지" 역추적하려면 2D 테이블을 유지해야 함',
        ],
      },
      {
        heading: '4. 고전 DP 패턴 II: LCS, 편집 거리(Edit Distance)와 LIS',
        body: [
          '두 문자열 X(길이 M)와 Y(길이 N)의 최장 공통 부분 수열(LCS: Longest Common Subsequence)은 연속일 필요는 없지만 순서는 유지되는 가장 긴 공통 수열을 찾습니다. `dp[i][j]`를 접두사 `X[0..i-1]`과 `Y[0..j-1]`의 LCS 길이라 두면, 끝 문자가 같을 때(`X[i-1] == Y[j-1]`)는 대각선에서 +1(`dp[i-1][j-1] + 1`), 다를 때는 한쪽 끝을 버린 두 경우의 최댓값(`max(dp[i-1][j], dp[i][j-1])`)입니다.',
          '편집 거리(Edit Distance / Levenshtein Distance)는 문자열 X를 Y로 변환하는 최소 삽입·삭제·치환 횟수를 구합니다. 끝 문자가 같으면 `dp[i-1][j-1]`(비용 0), 다르면 `1 + min(dp[i-1][j] (삭제), dp[i][j-1] (삽입), dp[i-1][j-1] (치환))`입니다. 기저 조건은 빈 문자열에서 길이 k 문자열을 만드는 비용이므로 `dp[i][0] = i`, `dp[0][j] = j`입니다.',
          '최장 증가 부분 수열(LIS: Longest Increasing Subsequence)은 `dp[i]`를 "반드시 `A[i]`로 끝나는 LIS 길이"로 정의하면 `dp[i] = 1 + max_{j < i, A[j] < A[i]} dp[j]`로 `Θ(N²)`에 풀립니다. 한 단계 더 나아가 길이 k인 증가 수열들의 "가능한 가장 작은 끝값"을 정렬 배열 `tails[]`로 유지하고 `std::lower_bound`로 갱신하면 `O(N log N)`까지 가속할 수 있습니다.',
        ],
        bullets: [
          'LCS: `X[i-1] == Y[j-1]` ⇒ `dp[i-1][j-1] + 1`, else `max(dp[i-1][j], dp[i][j-1])` (시간 Θ(MN))',
          'Edit Distance: 기저 `dp[i][0] = i, dp[0][j] = j` (LCS의 0과 다름에 주의!)',
          'LIS O(N²) DP: `dp[i] = 1 + max(dp[j])` for `j < i, A[j] < A[i]`, 최종 답은 `dp[N-1]`이 아니라 `max_{0≤i<N} dp[i]`!',
          'LIS O(N log N): `tails` 배열의 길이가 LIS 길이 (단, `tails` 배열 내용 자체가 실제 LIS 수열은 아닐 수 있음)',
        ],
      },
    ],
    comparisonTable: {
      title: '핵심 동적 계획법(DP) 문제별 상태·복잡도·공간 최적화 요약',
      headers: ['문제', '상태 정의', '시간 복잡도', '기본 공간', '최적화 공간 (값만)'],
      rows: [
        ['Fibonacci / 계단 오르기', '`dp[i]` = i번째 값', 'Θ(N)', 'Θ(N)', 'Θ(1) (직전 2개 변수)'],
        ['0/1 Knapsack', '`dp[i][w]` = 앞 i개, 용량 w 최대 가치', 'Θ(N · W)', 'Θ(N · W)', 'Θ(W) (역순 1D 루프)'],
        ['Coin Change (최소 개수)', '`dp[a]` = 금액 a 만드는 최소 동전 수', 'Θ(N · A)', 'Θ(A)', 'Θ(A)'],
        ['LCS / Edit Distance', '`dp[i][j]` = X[0..i), Y[0..j) 결과', 'Θ(M · N)', 'Θ(M · N)', 'Θ(min(M, N)) (2행 롤링)'],
        ['LIS (표준 DP)', '`dp[i]` = A[i]로 끝나는 LIS 길이', 'Θ(N²)', 'Θ(N)', 'Θ(N) (Patience Sort 시 O(N log N) 시간)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 0/1 Knapsack 2D 테이블 채우기 및 선택 물건 역추적',
        problem:
          '배낭 용량 W = 7이고 4개 물건이 (무게, 가치) = Item1:(1,1), Item2:(3,4), Item3:(4,5), Item4:(5,7)일 때, 2D DP 테이블을 채우고 최대 가치와 선택된 물건 조합을 역추적하시오.',
        steps: [
          '1단계 (기저 행 i = 0): 물건이 0개이면 모든 용량 w ∈ [0..7]에서 `dp[0][w] = 0`입니다.',
          '2단계 (Item 1: w=1, v=1): w=0은 0, w=1..7은 모두 1. 행1: [0, 1, 1, 1, 1, 1, 1, 1].',
          '3단계 (Item 2: w=3, v=4): w<3은 윗행 복사. w=3: max(1, 0+4)=4, w=4..7: max(1, 1+4)=5. 행2: [0, 1, 1, 4, 5, 5, 5, 5].',
          '4단계 (Item 3: w=4, v=5): w=4: max(5, dp[2][0]+5)=5, w=5: max(5, dp[2][1]+5)=6, w=6: max(5, dp[2][2]+5)=6, w=7: max(5, dp[2][3]+5)=9! 행3: [0, 1, 1, 4, 5, 6, 6, 9].',
          '5단계 (Item 4: w=5, v=7 & 역추적): w=5: max(6, 0+7)=7, w=6: max(6, 1+7)=8, w=7: max(9, 1+7)=9. 최종 행4: [0, 1, 1, 4, 5, 7, 8, 9]. 역추적: dp[4][7]=9 == dp[3][7]이므로 Item4 미선택 → dp[3][7]=9 ≠ dp[2][7]=5이므로 Item3 선택(남은 용량 7-4=3) → dp[2][3]=4 ≠ dp[1][3]=1이므로 Item2 선택(남은 용량 3-3=0) → 종료!',
        ],
        answer: '최대 가치 = 9, 선택된 물건 = {Item 2 (무게 3, 가치 4), Item 3 (무게 4, 가치 5)}.',
      },
      {
        title: '예제 2: LCS (`X = "ABCBD"`, `Y = "BDCB"`) 테이블 구축 및 수열 복원',
        problem:
          '두 문자열 X = "ABCBD" (길이 5)와 Y = "BDCB" (길이 4)의 최장 공통 부분 수열(LCS) 길이와 실제 부분 수열 하나를 DP 테이블로 구하시오.',
        steps: [
          '1단계 (기저 조건): `dp[i][0] = 0` (0≤i≤5), `dp[0][j] = 0` (0≤j≤4).',
          '2단계 (i=1 "A", i=2 "B"): "A"는 Y에 없으므로 행1=[0,0,0,0,0]. "B"는 j=1,4에서 일치 ⇒ 행2=[0,1,1,1,1].',
          '3단계 (i=3 "C", i=4 "B"): "C"는 j=3에서 일치(`dp[2][2]+1=2`) ⇒ 행3=[0,1,1,2,2]. "B"는 j=1(`1`), j=4(`dp[3][3]+1=3`) ⇒ 행4=[0,1,1,2,3].',
          '4단계 (i=5 "D"): j=2에서 일치(`dp[4][1]+1=2`), j=3,4는 max(위, 왼쪽) 유지 ⇒ 행5=[0,1,2,2,3]. 따라서 LCS 길이는 `dp[5][4] = 3`.',
          '5단계 (대각선 역추적): (5,4)에서 `X[4]=\'D\' ≠ Y[3]=\'B\'`, 위쪽 `dp[4][4]=3`으로 이동 → (4,4)에서 `X[3]==Y[3]==\'B\'` 일치! (`\'B\'` 기록, (3,3) 이동) → (3,3)에서 `X[2]==Y[2]==\'C\'` 일치! (`\'C\'` 기록, (2,2) 이동) → (2,2)에서 왼쪽 (2,1) 이동 → (2,1)에서 `X[1]==Y[0]==\'B\'` 일치! (`\'B\'` 기록, (1,0) 종료). 역순 뒤집기: "BCB".',
        ],
        answer: 'LCS 길이 = 3, 복원된 최장 공통 부분 수열 = "BCB" (또는 "BDB").',
      },
    ],
    codeExample: {
      title: 'C++ 0/1 Knapsack: 2D 복원 버전 vs 1D 역순 공간 최적화 버전',
      language: 'cpp',
      code: `#include <algorithm>
#include <iostream>
#include <vector>

struct Item { int weight; int value; };

// 1) 2D Tabulation: 최대 가치 + 선택된 아이템 인덱스 복원 (시간/공간 O(N*W))
std::pair<int, std::vector<int>> knapsack2D(const std::vector<Item>& items, int W) {
    const int n = static_cast<int>(items.size());
    std::vector<std::vector<int>> dp(n + 1, std::vector<int>(W + 1, 0));

    for (int i = 1; i <= n; ++i) {
        int wt = items[i - 1].weight, val = items[i - 1].value;
        for (int w = 0; w <= W; ++w) {
            dp[i][w] = dp[i - 1][w]; // i번째 물건을 넣지 않음
            if (w >= wt) {
                dp[i][w] = std::max(dp[i][w], dp[i - 1][w - wt] + val);
            }
        }
    }

    // Backtracking으로 선택된 아이템 복원
    std::vector<int> chosen;
    for (int i = n, w = W; i > 0; --i) {
        if (dp[i][w] != dp[i - 1][w]) {
            chosen.push_back(i - 1);
            w -= items[i - 1].weight;
        }
    }
    std::reverse(chosen.begin(), chosen.end());
    return {dp[n][W], chosen};
}

// 2) 1D 공간 최적화: 최대 가치만 필요할 때 (시간 O(N*W), 공간 O(W))
int knapsack1D(const std::vector<Item>& items, int W) {
    std::vector<int> dp(W + 1, 0);
    for (const auto& [wt, val] : items) {
        // 반드시 W에서 wt까지 역순 순회! (오름차순이면 같은 물건 중복 사용!)
        for (int w = W; w >= wt; --w) {
            dp[w] = std::max(dp[w], dp[w - wt] + val);
        }
    }
    return dp[W];
}`,
      walkthrough: [
        '`dp` 배열 크기를 `(n + 1) × (W + 1)`로 잡아 인덱스 0 행·열을 자연스러운 기저 조건("물건 0개" / "용량 0")으로 사용해 경계 분기문을 없앴습니다.',
        '역추적 루프에서 `dp[i][w] != dp[i - 1][w]`는 i번째 물건을 넣어야만 그 최댓값이 달성되었음을 의미하므로 즉시 `chosen`에 넣고 용량 `w`에서 `weight`를 뺍니다.',
        '`knapsack1D`에서 `for (int w = W; w >= wt; --w)` 역순 순회는 `dp[w - wt]`가 아직 이번 물건을 반영하기 전(i-1행)의 값임을 보장하는 핵심 트릭입니다.',
        '만약 `knapsack1D`에서 루프 방향만 `for (int w = wt; w <= W; ++w)`로 뒤집으면 즉시 Unbounded Knapsack(물건 무한 사용 가능) 풀이가 됩니다.',
      ],
    },
    pitfalls: [
      '0/1 Knapsack 1D 루프 방향 실수: 오름차순으로 돌리면 같은 물건을 한 배낭에 여러 번 중복 투입하는 치명적인 오답이 나옵니다.',
      'Memoization 센티넬(Sentinel) 값 충돌: 유효한 DP 결과가 `0`이 될 수 있는 문제에서 미계산 표시를 `0`으로 두면 0인 상태를 매번 재계산해 지수 시간 TLE가 발생합니다(반드시 `-1` 또는 `INF` 사용).',
      'LIS 최종 정답 위치 착각: `dp[i]`를 "`A[i]`로 끝나는 LIS 길이"로 정의했으면 최종 답은 `dp[N-1]`이 아니라 `max_{0 ≤ i < N} dp[i]`입니다.',
      'DP 문제에 그리디 오적용: 동전 단위가 `{1, 3, 4}`이고 목표 금액이 `6`일 때, 큰 동전부터 고르는 그리디는 `4+1+1`(3개)을 내놓지만 DP 최적해는 `3+3`(2개)입니다.',
    ],
    practiceTask:
      '두 문자열 A(길이 M)와 B(길이 N)에 대해 삽입(비용 1), 삭제(비용 1), 치환(비용 1) 연산을 사용해 A를 B로 바꾸는 편집 거리(Edit Distance)의 DP 상태, 기저 조건, 점화식을 쓰고, `"KITTEN"` → `"SITTING"`의 편집 거리를 단계적으로 도출하시오.',
    practiceHint:
      '`dp[i][j]`를 `A[0..i-1]`을 `B[0..j-1]`로 바꾸는 최소 편집 횟수로 두세요. 빈 문자열에서 길이 j 문자열을 만들려면 j번 삽입, 길이 i 문자열을 빈 문자열로 만들려면 i번 삭제가 필요합니다.',
    practiceSolution:
      '1) 상태: `dp[i][j]` = 접두사 `A[0..i)`를 `B[0..j)`로 변환하는 최소 연산 횟수.\n2) 기저 조건: `dp[i][0] = i` (i번 삭제), `dp[0][j] = j` (j번 삽입).\n3) 점화식 (i ≥ 1, j ≥ 1):\n- `A[i-1] == B[j-1]`이면: `dp[i][j] = dp[i-1][j-1]` (추가 비용 0)\n- 다르면: `dp[i][j] = 1 + min({ dp[i-1][j] /*삭제*/, dp[i][j-1] /*삽입*/, dp[i-1][j-1] /*치환*/ })`.\n4) `"KITTEN"` → `"SITTING"` 변환: K→S(치환 1) → `"SITTEN"`, E→I(치환 2) → `"SITTIN"`, 끝에 G 추가(삽입 3) → `"SITTING"`. 총 편집 거리 = 3. 시간 Θ(MN), 값만 구할 때 공간 Θ(min(M, N)).',
    quizzes: [
      {
        question: '0/1 Knapsack의 1D 공간 최적화 코드에서 무게 루프를 역순(`W` down to `wt`) 대신 오름차순(`wt` up to `W`)으로 작성하면 어떤 문제가 풀리게 되는가?',
        options: [
          '최소 무게 배낭 문제가 풀린다.',
          '같은 물건을 여러 번 중복해서 넣을 수 있는 Unbounded Knapsack이 풀린다.',
          '항상 0을 반환한다.',
          '배열 인덱스 범위 초과(Out-of-Bounds)가 발생한다.',
        ],
        answerIndex: 1,
        explanation:
          '오름차순으로 돌면 `dp[w]`를 계산할 때 참조하는 `dp[w - wt]`가 이미 현재 물건을 1개 이상 포함해 갱신된 값일 수 있으므로, 결과적으로 같은 물건을 무한히 사용할 수 있는 Unbounded Knapsack을 풀게 됩니다.',
      },
      {
        question: '0/1 Knapsack의 DP 시간 복잡도 `Θ(N · W)`를 "의사 다항 시간(Pseudo-polynomial Time)"이라고 부르는 정확한 이유는?',
        options: [
          '실행 시간이 N에 대해 지수적이기 때문이다.',
          '실행 시간이 용량 W의 "값"에는 선형이지만, W를 표현하는 입력 비트 길이(`b = log₂ W`)에 대해서는 지수적(`O(N · 2^b)`)이기 때문이다.',
          'Top-Down에서는 지수 시간이고 Bottom-Up에서만 다항 시간이기 때문이다.',
          '평균 시간은 다항식이지만 최악 시간이 O(2ᴺ)이기 때문이다.',
        ],
        answerIndex: 1,
        explanation:
          '입력 크기 관점에서 정수 W는 `b = ⌈log₂(W+1)⌉` 비트로 표현되므로 `W ≈ 2^b`입니다. 따라서 W의 값에 비례하는 `Θ(N · W)`는 입력 비트 길이에 대해 지수적인 의사 다항 시간입니다.',
      },
      {
        question: '동적 계획법(DP)에서 Top-Down(Memoization) 대비 Bottom-Up(Tabulation)의 장점으로 가장 올바른 것은?',
        options: [
          '항상 Top-Down보다 점근적 시간 복잡도가 낮다.',
          '도달 불가능한 부분 문제를 자동으로 건너뛴다.',
          '재귀 호출 스택 오버헤드와 스택 오버플로 위험이 없으며, Rolling Array로 공간 최적화가 쉽다.',
          '부분 문제 의존 그래프에 사이클이 있어도 풀 수 있다.',
        ],
        answerIndex: 2,
        explanation:
          'Bottom-Up은 반복문 기반이라 호출 스택 한계에 걸리지 않고 이전 행만 유지하는 공간 최적화가 용이합니다. 반대로 도달 불가능한 상태를 건너뛰는 것은 Top-Down의 장점입니다.',
      },
      {
        question: '정점 중복을 허용하지 않는 일반 유향 그래프의 "최장 단순 경로(Longest Simple Path)" 문제에 표준 DP를 그대로 적용할 수 없는 근본 이유는?',
        options: [
          '중복 부분 문제가 존재하지 않기 때문이다.',
          '부분 경로들이 서로 다른 정점을 써야 하는 전역 제약 때문에 독립적인 최적 부분 구조(Optimal Substructure)가 깨지기 때문이다.',
          '간선 가중치가 양수이기 때문이다.',
          '시간 복잡도가 O(V²)이기 때문이다.',
        ],
        answerIndex: 1,
        explanation:
          'A→B의 최장 단순 경로와 B→C의 최장 단순 경로를 각각 구해도 두 경로가 중간 정점을 공유해 버리면 합쳤을 때 단순 경로가 아니게 됩니다. 이 때문에 최적 부분 구조가 성립하지 않습니다(단, DAG에서는 사이클이 없어 정점 중복이 불가능하므로 DP로 O(V+E) 해결 가능!).',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 281 공식 코스 사이트',
        url: 'https://eecs281staff.github.io/eecs281.org/',
        type: 'doc',
      },
      {
        label: 'MIT 6.006 Introduction to Algorithms (Dynamic Programming 강의)',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        type: 'video',
      },
      {
        label: 'CP-Algorithms — Dynamic Programming 기초 및 심화',
        url: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html',
        type: 'doc',
      },
    ],
  },
};
