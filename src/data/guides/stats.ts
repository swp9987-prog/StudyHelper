import { TopicStudyGuide } from '../../types';

export const STATS_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== STATS 250 / 412 · Probability & Statistics =====================
  'um-stat-1': {
    summary:
      '확률론의 출발점은 새로운 증거(사건 B)가 주어졌을 때 기존 불확실성(사건 A)에 대한 믿음을 어떻게 수학적으로 갱신할 것인가입니다. 조건부 확률, 전확률의 법칙(Law of Total Probability), 독립성과 조건부 독립성, 그리고 베이즈 정리(Bayes’ Theorem)는 UMich STATS 250/412의 1단원 핵심일 뿐만 아니라 EECS 445(머신러닝)의 Naive Bayes 분류기, 베이즈 추론(MAP 추정), 스팸 필터와 의료 진단 모델의 직관적·수학적 토대가 됩니다.',
    sections: [
      {
        heading: '1. 확률 공리, 조건부 확률과 곱셈 법칙(Chain Rule)',
        body: [
          '확률은 표본공간(Sample Space) Ω의 부분집합인 사건(Event)에 0과 1 사이의 숫자를 대응시키는 측도이며, 콜모고로프의 3공리(비음성 P(A) ≥ 0, 전체 확률 P(Ω) = 1, 서로 배반인 사건들의 가산 가법성)에서 출발합니다. 이 공리로부터 여사건 법칙 P(Aᶜ) = 1 - P(A)와 포함-배제 원리 P(A ∪ B) = P(A) + P(B) - P(A ∩ B)가 유도됩니다.',
          '조건부 확률(Conditional Probability) P(A | B)는 "사건 B가 이미 일어났음을 알았을 때 사건 A가 일어날 확률"로, P(B) > 0일 때 P(A | B) = P(A ∩ B) / P(B) 로 정의합니다. 직관적으로 보면 전체 표본공간 Ω를 사건 B라는 새로운 우주(축소된 표본공간)로 좁히고, 그 안에서 A와 겹치는 비율을 다시 정규화하는 연산입니다.',
          '이 정의의 양변에 P(B)를 곱하면 결합확률을 순차적으로 분해하는 곱셈 법칙(Multiplication Rule / Chain Rule)을 얻습니다: P(A ∩ B) = P(A | B)P(B) = P(B | A)P(A). 여러 사건으로 확장하면 P(A₁ ∩ A₂ ∩ ... ∩ Aₙ) = P(A₁)P(A₂|A₁)P(A₃|A₁∩A₂)... 형태로 쓰이며, 이는 언어 모델(LLM)이 문장의 확률을 토큰별 조건부 확률의 곱으로 계산하는 원리와 완전히 같습니다.',
        ],
        bullets: [
          '조건부 확률 정의: P(A | B) = P(A ∩ B) / P(B) (단, P(B) > 0)',
          '곱셈 법칙(Chain Rule): P(A ∩ B ∩ C) = P(A) · P(B | A) · P(C | A ∩ B)',
          '전확률의 법칙(Law of Total Probability): {B₁, ..., Bₖ}가 Ω의 분할(서로 배반이고 합집합이 Ω)일 때, P(A) = Σᵢ P(A | Bᵢ)P(Bᵢ)',
          '주의: P(A | B)와 P(B | A)는 전혀 다른 값! (Prosecutor’s Fallacy: P(증거 | 무죄)와 P(무죄 | 증거)를 혼동하는 오류)',
        ],
      },
      {
        heading: '2. 독립성(Independence) vs 상호 배반(Mutually Exclusive) & 조건부 독립',
        body: [
          '두 사건 A와 B가 독립(Independent)이라는 것은 한 사건의 발생 여부가 다른 사건의 확률에 아무런 정보를 주지 않는다는 뜻입니다. 즉 P(A | B) = P(A)이며, 이를 결합확률 형태로 쓴 P(A ∩ B) = P(A)P(B)가 수학적 정의입니다(P(B)=0인 경우까지 포괄).',
          '학생들이 STATS 250/412 시험에서 가장 많이 혼동하는 개념이 독립성(Independence)과 상호 배반(Mutually Exclusive / Disjoint, A ∩ B = ∅)입니다. 둘은 비슷한 느낌이 아니라 정반대에 가깝습니다! P(A) > 0이고 P(B) > 0인 두 사건이 상호 배반이면 A가 일어났을 때 B는 절대 일어날 수 없으므로(P(B | A) = 0 ≠ P(B)), 두 사건은 극단적으로 "종속(Dependent)"입니다.',
          '머신러닝과 그래프 모델에서는 한 단계 더 나아간 조건부 독립(Conditional Independence)이 핵심입니다: 사건 C가 주어졌을 때 P(A ∩ B | C) = P(A | C)P(B | C)가 성립하면 A와 B는 C에 조건부 독립(A ⊥ B | C)이라 합니다. 예를 들어 스팸 메일(C) 여부가 주어졌을 때 메일 속 단어 "무료"(A)와 "당첨"(B)의 등장이 서로 독립이라고 가정하는 것이 Naive Bayes 분류기의 핵심 가정입니다. 주의할 점은 무조건부 독립이라고 해서 조건부 독립이 성립하는 것도 아니고, 반대로 조건부 독립이라고 해서 무조건부 독립인 것도 아닙니다.',
        ],
        bullets: [
          '독립 정의: P(A ∩ B) = P(A)P(B) ⇔ P(A | B) = P(A) (P(B)>0일 때)',
          '상호 배반과의 관계: P(A)>0, P(B)>0일 때 A ∩ B = ∅이면 P(A ∩ B) = 0 ≠ P(A)P(B) 이므로 절대 독립일 수 없음',
          '쌍별 독립(Pairwise) ≠ 상호 독립(Mutual): 3사건 A, B, C가 상호 독립이려면 쌍별 곱 외에 P(A∩B∩C) = P(A)P(B)P(C)까지 성립해야 함',
          '조건부 독립(A ⊥ B | C): P(A, B | C) = P(A | C)P(B | C) — Naive Bayes, 은닉 마르코프 모델(HMM)의 핵심 단순화 가정',
        ],
      },
      {
        heading: '3. 베이즈 정리(Bayes’ Theorem)와 기저율 오류(Base Rate Fallacy)',
        body: [
          '베이즈 정리는 곱셈 법칙 P(A | B)P(B) = P(B | A)P(A)의 양변을 P(B)로 나눈 단순한 항등식에서 출발하지만, 통계학과 AI 전체에서 가장 강력한 추론 도구입니다: P(H | E) = P(E | H)P(H) / P(E). 여기서 H는 우리가 알고 싶은 가설(예: 질병 보유, 스팸 여부), E는 관측된 증거(예: 양성 판정, 특정 단어 등장)입니다.',
          '베이즈 정리의 각 항에는 명확한 의미가 붙습니다. P(H)는 증거를 보기 전의 믿음인 사전확률(Prior), P(E | H)는 가설 H가 참일 때 증거 E가 관측될 확률인 우도(Likelihood), P(E)는 전확률의 법칙으로 계산하는 증거의 주변확률(Evidence / 정규화 상수), 그리고 P(H | E)는 증거를 반영해 갱신된 최종 믿음인 사후확률(Posterior)입니다. 즉, 사후확률 ∝ 우도 × 사전확률 입니다.',
          '인간 직관이 베이즈 추론에서 가장 자주 실패하는 지점이 기저율 오류(Base Rate Fallacy)입니다. 유병률(사전확률 P(D))이 0.1%인 희귀병에 대해 민감도 99%, 특이도 98%인 훌륭한 검사 키트가 양성을 띄워도 실제 병에 걸렸을 확률은 5%도 되지 않습니다. 건강한 사람(99.9%)의 숫자가 환자(0.1%)보다 999배나 많기 때문에, 2%의 위양성(False Positive) 인원수가 진짜 양성 인원수보다 약 20배 더 많아지기 때문입니다.',
        ],
        bullets: [
          '베이즈 공식: P(H | E) = [P(E | H) · P(H)] / [P(E | H)P(H) + P(E | Hᶜ)P(Hᶜ)]',
          '용어 4종 세트: P(H)=사전확률(Prior), P(E|H)=우도(Likelihood), P(E)=증거(Evidence), P(H|E)=사후확률(Posterior)',
          '의학 진단 지표: 민감도(Sensitivity) = P(+ | D), 특이도(Specificity) = P(- | Dᶜ), 위양성률(FPR) = 1 - 특이도 = P(+ | Dᶜ)',
          '순차적 베이즈 갱신(Sequential Updating): 1차 검사 후 얻은 사후확률 P(D | +₁)을 2차 검사의 새로운 사전확률로 삼아 반복 갱신 가능',
        ],
      },
    ],
    comparisonTable: {
      title: '확률 핵심 관계 비교: 상호 배반 vs 독립 vs 조건부 독립',
      headers: ['개념', '수학적 조건', '직관적 의미', '대표 예시'],
      rows: [
        [
          '상호 배반 (Disjoint)',
          'A ∩ B = ∅ (즉 P(A ∩ B) = 0)',
          '둘 중 하나가 일어나면 다른 하나는 절대 불가 (강한 음의 종속)',
          '주사위 1회 던져 짝수가 나옴 vs 홀수가 나옴',
        ],
        [
          '독립 (Independent)',
          'P(A ∩ B) = P(A)P(B)',
          'B가 일어났다는 정보가 A의 확률을 전혀 바꾸지 않음',
          '서로 다른 동전 2개를 던졌을 때 각각의 앞면',
        ],
        [
          '조건부 독립 (A ⊥ B | C)',
          'P(A, B | C) = P(A | C)P(B | C)',
          '원인 C를 알고 나면 결과 A와 B는 서로 추가 정보를 주지 않음',
          '스팸 여부(C)가 주어졌을 때 단어 "무료"(A)와 "당첨"(B)',
        ],
        [
          '베이즈 역전 (Bayes)',
          'P(A | B) = P(B | A)P(A) / P(B)',
          '원인→결과의 우도로부터 결과→원인의 사후확률을 역추론',
          '양성 판정(+)으로부터 실제 질병 보유(D) 확률 추론',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 희귀병 진단 검사의 베이즈 정리와 순차적 2차 검사 갱신',
        problem:
          '어떤 희귀 질환의 유병률(사전확률)은 P(D) = 0.001(0.1%)이다. 진단 키트의 민감도는 P(+ | D) = 0.99이고 특이도는 P(- | Dᶜ) = 0.98이다. (1) 첫 검사에서 양성이 나왔을 때 실제 환자일 확률 P(D | +)를 구하라. (2) 독립적인 재검사에서 또 양성이 나왔을 때 P(D | +, +)를 구하라.',
        steps: [
          '1단계 (위양성률 및 여사건 정리): P(Dᶜ) = 1 - 0.001 = 0.999 이고, 위양성률(FPR)은 P(+ | Dᶜ) = 1 - P(- | Dᶜ) = 1 - 0.98 = 0.02 이다.',
          '2단계 (전확률의 법칙으로 P(+) 계산): P(+) = P(+|D)P(D) + P(+|Dᶜ)P(Dᶜ) = (0.99)(0.001) + (0.02)(0.999) = 0.00099 + 0.01998 = 0.02097.',
          '3단계 (1차 사후확률 계산): P(D | +) = 0.00099 / 0.02097 = 99 / 2097 = 11 / 233 ≈ 0.04721 (약 4.72%). 99% 민감도 검사인데도 위양성 인원이 훨씬 많아 실제 환자 확률은 5% 미만이다!',
          '4단계 (2차 검사 — 순차적 갱신): 1차 사후확률 P₁ = 0.04721을 새 사전확률로 삼는다. 두 검사가 질병 여부 하에 조건부 독립이므로 분자 = 0.99 × 0.04721 = 0.04674, 분모 = 0.04674 + 0.02 × (1 - 0.04721) = 0.04674 + 0.01906 = 0.06580.',
          '5단계 (2차 사후확률 계산): P(D | +, +) = 0.04674 / 0.06580 ≈ 0.7104 (약 71.04%). (직접 공식 검증: 0.99²×0.001 / (0.99²×0.001 + 0.02²×0.999) = 0.0009801 / 0.0013797 ≈ 0.7104 로 정확히 일치!)',
        ],
        answer:
          '(1) 1차 양성 시 실제 환자 확률은 약 4.72%(11/233), (2) 독립 재검사까지 연속 양성 시 약 71.04%로 급상승한다.',
      },
      {
        title: '예제 2: 조건부 독립을 이용한 Naive Bayes 스팸 필터 사후확률 계산',
        problem:
          '전체 이메일 중 스팸(S) 비율은 25%, 정상 메일(H) 비율은 75%이다. 스팸 메일에 "free"가 들어갈 확률은 0.6, "win"이 들어갈 확률은 0.4이며, 정상 메일에서는 각각 0.05와 0.02이다. 클래스가 주어졌을 때 두 단어의 등장이 조건부 독립이라면, "free"와 "win"이 모두 포함된 메일이 스팸일 확률 P(S | free, win)을 구하라.',
        steps: [
          '1단계 (베이즈 정리 적용): P(S | free, win) = P(free, win | S)P(S) / P(free, win).',
          '2단계 (조건부 독립 가정으로 스팸 분자 계산): P(free, win | S)P(S) = P(free | S) · P(win | S) · P(S) = 0.6 × 0.4 × 0.25 = 0.0600.',
          '3단계 (정상 메일 분자 계산): P(free, win | H)P(H) = P(free | H) · P(win | H) · P(H) = 0.05 × 0.02 × 0.75 = 0.00075.',
          '4단계 (전확률 분모 계산): P(free, win) = 0.0600 + 0.00075 = 0.06075.',
          '5단계 (사후확률 계산): P(S | free, win) = 0.0600 / 0.06075 = 6000 / 6075 = 80 / 81 ≈ 0.9877 (98.77%).',
        ],
        answer:
          'P(Spam | free, win) = 80/81 ≈ 98.77%이므로 분류기는 이 메일을 압도적 확신으로 스팸으로 판정한다.',
      },
    ],
    codeExample: {
      title: '베이즈 정리 순차 갱신 & 몬테카를로 시뮬레이션 검증 (Python)',
      language: 'python',
      code: `import random

def bayes_update(prior: float, sensitivity: float, specificity: float, positive: bool) -> float:
    """단일 검사 결과(양성/음성)를 반영해 사후확률 P(D | result)을 계산."""
    fpr = 1.0 - specificity
    if positive:
        num = sensitivity * prior
        den = num + fpr * (1.0 - prior)
    else:
        num = (1.0 - sensitivity) * prior
        den = num + specificity * (1.0 - prior)
    return num / den

def monte_carlo_medical_test(
    trials: int = 500_000, prior: float = 0.001, sens: float = 0.99, spec: float = 0.98
) -> float:
    """50만 명을 시뮬레이션해 베이즈 사후확률 P(D | +)을 경험적으로 검증."""
    true_positives = 0
    total_positives = 0
    for _ in range(trials):
        has_disease = random.random() < prior
        tested_positive = (random.random() < sens) if has_disease else (random.random() < (1.0 - spec))
        if tested_positive:
            total_positives += 1
            if has_disease:
                true_positives += 1
    return true_positives / total_positives

if __name__ == "__main__":
    p1 = bayes_update(prior=0.001, sensitivity=0.99, specificity=0.98, positive=True)
    p2 = bayes_update(prior=p1, sensitivity=0.99, specificity=0.98, positive=True)
    mc = monte_carlo_medical_test()
    print(f"이론 1차 사후확률: {p1:.4f}, 2차 연속 양성: {p2:.4f}, 시뮬레이션 1차: {mc:.4f}")`,
      walkthrough: [
        'bayes_update()는 사전확률(prior), 민감도(sensitivity), 특이도(specificity)를 받아 전확률의 법칙으로 분모를 정규화해 정확한 사후확률을 반환합니다.',
        'p2 = bayes_update(prior=p1, ...)처럼 1차 사후확률을 2차 검사의 사전확률로 그대로 넘기는 패턴이 순차적 베이즈 추론(Bayesian Updating)의 본질입니다.',
        'monte_carlo_medical_test()는 수식 없이 실제 표본 50만 명을 생성한 뒤 "양성 판정자 중 진짜 환자 비율"을 직접 세어, 이론값 0.0472와 경험값이 수렴함을 확인합니다.',
        '실무 Naive Bayes에서는 수백 개 단어의 확률을 곱할 때 부동소수점 언더플로우(0으로 수렴)가 발생하므로, log P(S) + sum log P(w_i | S)처럼 로그 공간에서 덧셈으로 계산합니다.',
      ],
    },
    pitfalls: [
      '상호 배반(Disjoint)과 독립(Independent)을 같은 뜻으로 착각하는 실수: 양의 확률을 가진 두 사건이 서로 배반이면 한쪽이 발생했을 때 다른 쪽 확률이 0이 되므로 절대 독립이 될 수 없습니다.',
      'P(A | B)와 P(B | A)를 뒤바꾸는 조건부 역전 오류(Confusion of the Inverse): 예를 들어 P(양성 | 질병)=0.99 를 보고 양성일 때 질병 확률도 99%라고 착각하는 기저율 오류를 반드시 경계하세요.',
      'Naive Bayes에서 훈련 데이터에 한 번도 안 나온 단어의 우도가 0이 되어 전체 사후확률이 0으로 망가지는 Zero-Frequency 문제: 실무와 EECS 445에서는 분자·분모에 가상 카운트를 더하는 라플라스 스무딩(Laplace Smoothing)을 적용합니다.',
      '세 사건 A, B, C가 쌍별로 독립(Pairwise Independent)이면 자동으로 상호 독립(Mutually Independent)이라고 가정하는 실수: 공정한 동전 2번 던지기에서 A="1번째 앞", B="2번째 앞", C="두 결과 같음"은 쌍별 독립이지만 P(A∩B∩C)=1/4 ≠ 1/8 로 상호 독립이 아닙니다.',
    ],
    practiceTask:
      '한 반도체 공장의 칩은 라인 A에서 40%, 라인 B에서 60%가 생산된다. 라인 A의 불량률은 5%, 라인 B의 불량률은 2%이다. 무작위로 뽑은 칩 하나를 검사했더니 불량(F)이었다. (1) 전체 불량률 P(F)와 (2) 이 불량 칩이 라인 A에서 생산되었을 확률 P(A | F)를 계산하고, 왜 생산 비중이 적은 A에서 나왔을 확률이 절반을 넘는지 직관적으로 설명해 보세요.',
    practiceHint:
      '전확률의 법칙 P(F) = P(F|A)P(A) + P(F|B)P(B)로 분모를 먼저 구한 뒤 베이즈 공식에 대입하세요.',
    practiceSolution:
      '1) P(F) = (0.05)(0.40) + (0.02)(0.60) = 0.020 + 0.012 = 0.032 (전체 불량률 3.2%). 2) P(A | F) = 0.020 / 0.032 = 20 / 32 = 5 / 8 = 0.625 (62.5%). 직관: 라인 A의 생산량은 B의 2/3 수준이지만 불량률이 2.5배나 높으므로, 불량 칩 전체 집합 안에서는 A 출신(2.0%p)이 B 출신(1.2%p)보다 더 큰 비중을 차지한다.',
    quizzes: [
      {
        question: 'P(A) = 0.4, P(B) = 0.3 인 두 사건 A와 B가 서로 배반(Mutually Exclusive)일 때, 다음 중 옳은 것은?',
        options: [
          'A와 B는 서로 독립이며 P(A ∩ B) = 0.12 이다',
          'A와 B는 서로 종속이며 P(A | B) = 0 이다',
          'A와 B는 서로 독립이며 P(A ∪ B) = 0.58 이다',
          'P(A | B) = 0.4 이다',
        ],
        answerIndex: 1,
        explanation:
          '상호 배반이면 A ∩ B = ∅이므로 P(A ∩ B) = 0 입니다. 따라서 P(A | B) = 0 / 0.3 = 0 ≠ P(A) = 0.4 이므로 두 사건은 종속입니다.',
      },
      {
        question: '공장 A가 전체 부품의 40%(불량률 5%), 공장 B가 60%(불량률 2%)를 생산한다. 무작위로 뽑은 부품이 불량일 때 공장 A에서 생산되었을 확률은?',
        options: ['0.400', '0.500', '0.625', '0.714'],
        answerIndex: 2,
        explanation:
          '베이즈 정리에 의해 P(A|불량) = (0.40 × 0.05) / (0.40 × 0.05 + 0.60 × 0.02) = 0.020 / 0.032 = 5/8 = 0.625 입니다.',
      },
      {
        question: '동전 2개를 독립적으로 던질 때 A="첫 번째 앞면", B="두 번째 앞면", C="두 동전의 결과가 같음"이라 하자. 세 사건의 독립성에 대한 설명으로 옳은 것은?',
        options: [
          '쌍별 독립(Pairwise Independent)도 아니고 상호 독립(Mutually Independent)도 아니다',
          '쌍별 독립이지만 상호 독립은 아니다',
          '상호 독립이지만 쌍별 독립은 아니다',
          '쌍별 독립이자 상호 독립이다',
        ],
        answerIndex: 1,
        explanation:
          'P(A)=P(B)=P(C)=1/2 이고 P(A∩B)=P(A∩C)=P(B∩C)=1/4 이므로 쌍별 독립입니다. 그러나 A∩B∩C = {HH}이므로 P(A∩B∩C) = 1/4 ≠ (1/2)³ = 1/8 이어서 상호 독립은 성립하지 않습니다.',
      },
      {
        question: '베이즈 정리 P(H | E) = P(E | H)P(H) / P(E) 에서 증거 E의 발생 확률 P(E)를 분모에 두는 수학적 역할은?',
        options: [
          '가설 H가 참일 때의 우도를 최대화하기 위해',
          '모든 가능한 가설들에 대한 사후확률의 합이 1이 되도록 정규화(Normalization)하기 위해',
          '사전확률 P(H)의 영향을 완전히 제거하기 위해',
          '사건 H와 E를 강제로 독립으로 만들기 위해',
        ],
        answerIndex: 1,
        explanation:
          'P(E) = Σᵢ P(E | Hᵢ)P(Hᵢ) 는 가설 H에 의존하지 않는 상수로, 모든 후보 가설의 사후확률 합 Σᵢ P(Hᵢ | E) = 1 이 되도록 정규화하는 역할을 합니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory (Brown Univ.) — 조건부 확률 & 베이즈 정리 인터랙티브 시각화',
        url: 'https://seeing-theory.brown.edu/compound-probability/index.html',
        type: 'interactive',
      },
      {
        label: 'MIT OCW 18.05 — Introduction to Probability and Statistics',
        url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
        type: 'doc',
      },
      {
        label: 'Khan Academy — Statistics and Probability (Conditional & Bayes)',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        type: 'video',
      },
    ],
  },

  'um-stat-2': {
    summary:
      '확률변수(Random Variable)는 무작위 실험의 결과를 실수로 매핑하여 미적분과 대수학으로 다룰 수 있게 해 주는 함수입니다. 그중에서도 "기댓값의 선형성(Linearity of Expectation)"은 확률변수들이 서로 독립이 아니어도 항상 성립하는 마법 같은 성질이며, 분산(Variance)과 공분산(Covariance)·상관계수(Correlation)는 불확실성의 크기와 두 변수 간의 선형적 동행 정도를 정량화합니다. UMich STATS 412와 EECS 376(랜덤 알고리즘 분석), 금융 포트폴리오 이론 및 머신러닝의 Bias-Variance 분해까지 전 분야에서 매주 쓰이는 핵심 도구입니다.',
    sections: [
      {
        heading: '1. 확률변수(PMF/PDF/CDF)와 기댓값의 선형성(Linearity of Expectation)',
        body: [
          '확률변수 X는 표본공간 Ω의 각 결과를 실수로 매핑하는 함수 X: Ω → ℝ입니다. 값이 셀 수 있는 이산형(Discrete)은 확률질량함수(PMF) p(x) = P(X = x)로, 구간 위의 실수값을 갖는 연속형(Continuous)은 확률밀도함수(PDF) f(x)의 적분 P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx로 확률을 표현합니다. 두 유형을 하나로 통합하는 누적분포함수(CDF)는 F(x) = P(X ≤ x)로 정의되며 항상 0에서 1로 단조증가합니다.',
          '기댓값(Expected Value) E[X]는 확률분포의 무게중심(가중평균)으로, 이산형은 Σ x·p(x), 연속형은 ∫ x·f(x)dx로 계산합니다. 또한 함수 g(X)의 기댓값은 g(X)의 새 분포를 일일이 구할 필요 없이 원래 분포에 바로 대입해 구하는 LOTUS(Law of the Unconscious Statistician)가 성립합니다: E[g(X)] = Σ g(x)p(x) (또는 ∫ g(x)f(x)dx).',
          '확률론에서 가장 강력한 계산 무기는 기댓값의 선형성입니다: 임의의 확률변수 X, Y와 상수 a, b에 대해 E[aX + bY] = aE[X] + bE[Y]가 "X와 Y의 독립 여부와 전혀 상관없이 항상" 성립합니다! 이 성질과 지시 확률변수(Indicator RV: 사건 A가 일어나면 1, 아니면 0이므로 E[I_A] = P(A))를 결합하면, 복잡한 결합분포를 구하지 않고도 퀵소트 평균 비교 횟수, 해시 충돌 기댓값, 모자 돌려받기 문제 같은 난제를 단 3줄 만에 풀 수 있습니다.',
        ],
        bullets: [
          '기댓값의 선형성: E[Σ aᵢXᵢ + c] = Σ aᵢE[Xᵢ] + c (독립성 불필요 — 항상 성립!)',
          '지시 확률변수 트릭: 개수 X = Σ Iᵢ 로 분해하면 E[X] = Σ P(사건 i 발생)',
          '주의(곱의 기댓값): E[XY] = E[X]E[Y] 는 일반적으로 거짓! (X, Y가 무상관 또는 독립일 때만 성립)',
          '주의(비선형 함수): 일반적으로 E[g(X)] ≠ g(E[X]) (예: E[X²] ≥ (E[X])², 젠센 부등식)',
        ],
      },
      {
        heading: '2. 분산(Variance), 표준편차와 선형 변환 규칙',
        body: [
          '평균 E[X]만으로는 분포가 평균 주위에 촘촘히 모여 있는지, 아니면 극단적으로 퍼져 있는지 알 수 없습니다. 분산(Variance) Var(X) = E[(X - μ)²]는 평균 μ로부터 떨어진 거리의 제곱의 기댓값으로 변동성(위험도)을 측정합니다. 실제 계산에서는 LOTUS와 선형성으로 전개한 지름길 공식 Var(X) = E[X²] - (E[X])² 이 압도적으로 자주 쓰입니다.',
          '분산은 제곱 단위를 가지므로 원래 데이터와 단위를 맞추기 위해 제곱근을 취한 표준편차(Standard Deviation) σ = SD(X) = √Var(X)를 실무에서 주로 해석합니다. 선형 변환 aX + b를 적용할 때 상수 이동(+b)은 분포의 위치만 평행이동시킬 뿐 퍼짐 정도를 바꾸지 않으므로 분산에 아무 영향이 없으며, 스케일링(a배)은 제곱되어 밖으로 나옵니다: Var(aX + b) = a²Var(X), SD(aX + b) = |a|SD(X).',
          '기댓값과 달리 분산은 "일반적으로 선형이 아닙니다." 두 확률변수 합의 분산은 Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)이며, 차의 분산은 Var(X - Y) = Var(X) + Var(Y) - 2Cov(X, Y)입니다. 특히 X와 Y가 서로 독립이면 Cov(X, Y) = 0이므로 Var(X + Y) = Var(X) + Var(Y)이고, 놀랍게도 차의 분산 역시 Var(X - Y) = Var(X) + Var(Y)로 "더해집니다!" (독립인 두 불확실성을 빼더라도 불확실성 자체는 상쇄되지 않고 누적됨).',
        ],
        bullets: [
          '분산 지름길 공식: Var(X) = E[X²] - (E[X])² ≥ 0 (항상 비음수)',
          '스케일링 법칙: Var(aX + b) = a²Var(X) / SD(aX + b) = |a|SD(X)',
          '독립 합/차의 분산: X ⊥ Y이면 Var(X + Y) = Var(X - Y) = Var(X) + Var(Y) (부호가 마이너스여도 분산은 +로 합산!)',
          '주의: Var(2X) = 4Var(X) 인 반면, 독립이고 동일 분포인 X₁, X₂에 대해 Var(X₁ + X₂) = 2Var(X) 로 전혀 다름!',
        ],
      },
      {
        heading: '3. 공분산(Covariance)과 피어슨 상관계수(Correlation)',
        body: [
          '공분산 Cov(X, Y) = E[(X - μ_X)(Y - μ_Y)] = E[XY] - E[X]E[Y] 는 두 확률변수가 각자의 평균을 기준으로 같은 방향으로 움직이는지(양수), 반대 방향으로 움직이는지(음수)를 측정합니다. 공분산의 자기 자신과의 연산은 곧 분산(Cov(X, X) = Var(X))이며, 쌍선형성(Bilinearity)을 만족해 Cov(aX + bY, cZ) = ac·Cov(X, Z) + bc·Cov(Y, Z)처럼 다항식 곱셈하듯 전개할 수 있습니다.',
          '공분산의 약점은 X와 Y의 측정 단위(예: 달러 vs 원화, m vs cm)에 따라 값이 마음대로 커지거나 작아져 절대적 강도를 비교할 수 없다는 점입니다. 이를 각 변수의 표준편차로 나누어 단위 없는(Dimensionless) 척도로 표준화한 것이 피어슨 상관계수 ρ(X, Y) = Cov(X, Y) / (σ_X · σ_Y)입니다. 코시-슈바르츠 부등식에 의해 항상 -1 ≤ ρ ≤ 1 범위에 놓이며, |ρ| = 1인 것은 Y = aX + b 형태의 완벽한 선형 관계일 때뿐입니다.',
          '통계 시험에서 가장 자주 나오는 함정은 "독립 ⇔ 무상관(Cov=0)"이라고 착각하는 것입니다. X와 Y가 독립이면 반드시 Cov(X, Y) = 0이지만, 그 역은 거짓입니다! 공분산과 상관계수는 오직 "선형적(Linear)" 관계만 포착하기 때문에, X ~ Uniform(-1, 1)이고 Y = X²처럼 완벽한 2차 함수(결정적 종속) 관계여도 대칭성 때문에 Cov(X, Y) = E[X³] - E[X]E[X²] = 0이 나옵니다.',
        ],
        bullets: [
          '공분산 계산식: Cov(X, Y) = E[XY] - E[X]E[Y], 대칭성 Cov(X, Y) = Cov(Y, X)',
          '일반 선형 결합의 분산: Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab·Cov(X, Y)',
          '상관계수 성질: -1 ≤ ρ(X, Y) ≤ 1, 선형 변환 불변 ρ(aX+b, cY+d) = sign(ac)·ρ(X, Y)',
          '함정 정리: 독립(Independent) ⇒ 무상관(ρ = 0) 이지만, 무상관(ρ = 0) ⇏ 독립! (비선형 종속 가능)',
        ],
      },
    ],
    comparisonTable: {
      title: '확률변수 핵심 요약 통계량 비교: 기댓값 vs 분산 vs 공분산 vs 상관계수',
      headers: ['통계량', '정의 및 계산식', '단위 (Scale)', '독립성 필요 여부 / 선형 변환'],
      rows: [
        [
          '기댓값 E[X]',
          'Σ x·p(x) 또는 ∫ x·f(x)dx',
          'X와 동일',
          'E[aX+bY] = aE[X]+bE[Y] (독립 불필요)',
        ],
        [
          '분산 Var(X)',
          'E[(X-μ)²] = E[X²] - (E[X])²',
          '(X의 단위)²',
          'Var(aX+b) = a²Var(X); 합의 분리는 무상관 필요',
        ],
        [
          '공분산 Cov(X, Y)',
          'E[XY] - E[X]E[Y]',
          '(X 단위) × (Y 단위)',
          'Cov(aX+b, cY+d) = ac·Cov(X, Y)',
        ],
        [
          '상관계수 ρ(X, Y)',
          'Cov(X, Y) / (σ_X · σ_Y)',
          '무차원 (-1 ~ +1)',
          '양수 스케일·평행이동에 불변 (선형성만 측정)',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 지시 확률변수로 푸는 모자 돌려받기 문제 (E[X]와 Var(X))',
        problem:
          'n명(n ≥ 2)의 학생이 모자를 공중에 던진 뒤 무작위 순열(n!가지 균등)로 하나씩 주워 썼다. 자기 모자를 되찾은 학생 수를 X라 할 때, 기댓값 E[X]와 분산 Var(X)를 구하라.',
        steps: [
          '1단계 (지시 확률변수 분해): i번째 학생이 자기 모자를 받으면 Iᵢ = 1, 아니면 0으로 정의한다. 그러면 X = I₁ + I₂ + ... + Iₙ 이다. (주의: Iᵢ와 Iⱼ는 서로 독립이 아니다!)',
          '2단계 (선형성으로 E[X] 계산): 대칭성에 의해 각 학생이 자기 모자를 받을 확률은 P(Iᵢ = 1) = (n-1)!/n! = 1/n 이다. 독립이 아니어도 선형성이 성립하므로 E[X] = Σᵢ₌₁ⁿ E[Iᵢ] = n × (1/n) = 1. (학생이 10명이든 100만 명이든 평균 1명!)',
          '3단계 (E[X²] 전개): X² = (Σ Iᵢ)² = Σᵢ Iᵢ² + Σᵢ≠ⱼ IᵢIⱼ. 지시 변수는 0 또는 1이므로 Iᵢ² = Iᵢ 이고, 따라서 Σᵢ E[Iᵢ²] = Σᵢ (1/n) = 1 이다.',
          '4단계 (교차항 E[IᵢIⱼ] 계산): 서로 다른 두 학생 i ≠ j가 모두 자기 모자를 받을 확률은 E[IᵢIⱼ] = P(Iᵢ=1, Iⱼ=1) = (n-2)!/n! = 1 / [n(n-1)] 이다. 순서쌍 (i, j)(i ≠ j)는 총 n(n-1)개 존재하므로 Σᵢ≠ⱼ E[IᵢIⱼ] = n(n-1) × 1/[n(n-1)] = 1 이다.',
          '5단계 (분산 계산): E[X²] = 1 + 1 = 2 이므로, Var(X) = E[X²] - (E[X])² = 2 - 1² = 1 이다.',
        ],
        answer:
          'n ≥ 2인 모든 n에 대해 E[X] = 1, Var(X) = 1 이다. (실제로 n이 커지면 X의 분포는 Poisson(1)에 수렴한다!)',
      },
      {
        title: '예제 2: 음의 공분산을 활용한 포트폴리오 분산 축소 계산',
        problem:
          '주식 X의 기대수익률은 8%(표준편차 10%), 채권 Y의 기대수익률은 4%(표준편차 5%)이며 두 자산의 상관계수는 ρ(X, Y) = -0.4이다. 자산의 60%를 X에, 40%를 Y에 투자한 포트폴리오 P = 0.6X + 0.4Y 의 기대수익률 E[P]와 표준편차 SD(P)를 구하고, 무상관(ρ=0)일 때와 위험도를 비교하라.',
        steps: [
          '1단계 (기댓값 계산): 선형성에 의해 E[P] = 0.6E[X] + 0.4E[Y] = 0.6(8) + 0.4(4) = 4.8 + 1.6 = 6.4%.',
          '2단계 (공분산 계산): Cov(X, Y) = ρ(X, Y) · σ_X · σ_Y = (-0.4) × 10 × 5 = -20 (%²).',
          '3단계 (포트폴리오 분산 공식 대입): Var(P) = 0.6²Var(X) + 0.4²Var(Y) + 2(0.6)(0.4)Cov(X, Y) = 0.36(100) + 0.16(25) + 0.48(-20) = 36 + 4 - 9.6 = 30.4.',
          '4단계 (표준편차 계산): SD(P) = √30.4 ≈ 5.514%.',
          '5단계 (무상관 비교): 만약 ρ = 0이었다면 Var(P) = 36 + 4 = 40, SD(P) = √40 ≈ 6.325%였을 것이다. 음의 상관관계를 가진 자산을 섞으면 기대수익률(6.4%)은 그대로 유지하면서도 변동성을 6.33% → 5.51%로 낮추는 분산투자(Diversification) 효과가 수학적으로 증명된다.',
        ],
        answer:
          'E[P] = 6.4%, Var(P) = 30.4, SD(P) ≈ 5.514% (무상관 시 6.325% 대비 유의미한 위험 감소).',
      },
    ],
    codeExample: {
      title: '선형 결합 분산 공식 검증 & 비선형 무상관 반례 시뮬레이션 (Python)',
      language: 'python',
      code: `import math
import random

def mean(xs: list[float]) -> float:
    return sum(xs) / len(xs)

def covariance(xs: list[float], ys: list[float]) -> float:
    mx, my = mean(xs), mean(ys)
    return sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / (len(xs) - 1)

def variance(xs: list[float]) -> float:
    return covariance(xs, xs)

def verify_portfolio_and_nonlinear_counterexample(n: int = 100_000):
    # 1) 상관된 두 변수 (X, Y)에서 Var(aX + bY) = a^2Var(X) + b^2Var(Y) + 2abCov(X, Y) 검증
    a, b = 0.6, 0.4
    xs, ys, ps = [], [], []
    for _ in range(n):
        z1, z2 = random.gauss(0, 1), random.gauss(0, 1)
        x = 8.0 + 10.0 * z1
        # rho = -0.4 생성: y = 4 + 5 * (-0.4*z1 + sqrt(1 - 0.16)*z2)
        y = 4.0 + 5.0 * (-0.4 * z1 + math.sqrt(1 - 0.16) * z2)
        xs.append(x)
        ys.append(y)
        ps.append(a * x + b * y)

    direct_var = variance(ps)
    formula_var = (a ** 2) * variance(xs) + (b ** 2) * variance(ys) + 2 * a * b * covariance(xs, ys)
    print(f"포트폴리오 직접 분산: {direct_var:.3f} | 공식 분산: {formula_var:.3f} (이론 30.400)")

    # 2) 무상관(Cov ≈ 0)이지만 완전히 종속(Y = X^2)인 반례 검증
    ux = [random.uniform(-1.0, 1.0) for _ in range(n)]
    uy = [val ** 2 for val in ux]
    corr = covariance(ux, uy) / math.sqrt(variance(ux) * variance(uy))
    print(f"Y = X^2 의 상관계수: {corr:.4f} (0에 수렴하지만 완벽한 종속 관계!)")

if __name__ == "__main__":
    verify_portfolio_and_nonlinear_counterexample()`,
      walkthrough: [
        '상관계수 ρ = -0.4인 두 정규 변수 (X, Y)를 만들기 위해 표준정규 독립 변수 (Z₁, Z₂)에 촐레스키 분해 공식 y = μ_Y + σ_Y(ρZ₁ + √(1-ρ²)Z₂)를 적용합니다.',
        '포트폴리오 배열 ps의 표본분산 direct_var와 공식 a²Var(X) + b²Var(Y) + 2abCov(X, Y)가 부동소수점 오차 범위 내에서 완전히 일치하며 이론값 30.4에 수렴함을 확인합니다.',
        '두 번째 실험에서는 ux ~ Uniform(-1, 1)과 uy = ux² 를 생성합니다. uy는 ux에 의해 100% 결정되는 종속 변수임에도 좌우 대칭성 때문에 피어슨 상관계수가 0.0000에 수렴합니다.',
        '이 코드는 "상관계수 0 = 관계없음"이 아니라 "상관계수 0 = 선형 관계 없음"임을 명확히 보여줍니다.',
      ],
    },
    pitfalls: [
      'Var(X - Y) = Var(X) - Var(Y) 로 계산하는 최악의 실수: 독립일 때 Var(X - Y) = Var(X) + (-1)²Var(Y) = Var(X) + Var(Y) 입니다! 분산은 음수가 될 수 없으며 두 독립 오차를 빼면 오히려 분산이 커집니다.',
      'Var(2X)와 Var(X₁ + X₂) (X₁, X₂는 i.i.d.)를 동일시하는 실수: Var(2X) = 4Var(X)이지만(같은 표본을 2배 증폭), 독립 표본 2개를 더한 Var(X₁ + X₂) = 2Var(X)입니다. 이것이 표본을 많이 뽑을수록 평균의 분산 Var(X̄) = σ²/n 이 줄어드는 핵심 원리입니다.',
      'E[X²] = (E[X])² 또는 E[1/X] = 1/E[X] 처럼 비선형 함수를 기댓값 안팎으로 자유롭게 빼내는 실수: 선형성은 오직 일차 결합 aX + b 에만 성립합니다.',
      'Cov(X, Y) = 0 이므로 X와 Y가 독립이라고 결론 내리는 실수: Y = X² (대칭 분포) 같은 비선형 종속 반례를 항상 기억하세요.',
    ],
    practiceTask:
      '서로 독립이고 평균이 10, 표준편차가 3인 확률변수 X와 Y가 있다. (1) E[3X - 2Y + 5], (2) Var(3X - 2Y + 5), (3) Cov(X + Y, X - Y) 를 각각 구하고, (3)의 결과가 0이 되는 기하학적·통계적 의미를 한 문장으로 설명하세요.',
    practiceHint:
      'Var(X) = Var(Y) = 9 이고 독립이므로 Cov(X, Y) = 0 입니다. (3)번은 공분산의 쌍선형성 Cov(X+Y, X-Y) = Cov(X,X) - Cov(X,Y) + Cov(Y,X) - Cov(Y,Y)를 전개하세요.',
    practiceSolution:
      '1) E[3X - 2Y + 5] = 3(10) - 2(10) + 5 = 15. 2) 독립이므로 Var(3X - 2Y + 5) = 3²Var(X) + (-2)²Var(Y) + 0 = 9(9) + 4(9) = 117 (상수 +5는 분산에 영향 없음). 3) Cov(X+Y, X-Y) = Var(X) - Cov(X,Y) + Cov(Y,X) - Var(Y) = 9 - 0 + 0 - 9 = 0. 의미: 분산이 같은 두 변수 X, Y의 합과 차는 항상 무상관이다(특히 정규분포라면 합과 차가 서로 독립이 됨).',
    quizzes: [
      {
        question: '서로 독립인 두 확률변수 X, Y에 대해 Var(X) = 4, Var(Y) = 9 일 때, Var(2X - Y + 10)의 값은?',
        options: ['7', '17', '25', '35'],
        answerIndex: 2,
        explanation:
          '상수 +10은 분산에 영향을 주지 않으며, 독립이므로 Var(2X - Y + 10) = 2²Var(X) + (-1)²Var(Y) = 4(4) + 1(9) = 16 + 9 = 25 입니다.',
      },
      {
        question: '기댓값의 선형성 E[X + Y] = E[X] + E[Y] 가 성립하기 위해 반드시 필요한 조건은?',
        options: [
          'X와 Y가 서로 독립이어야 한다',
          'X와 Y의 공분산이 0이어야 한다',
          'X와 Y가 동일한 확률분포를 따라야 한다',
          '각 기댓값이 유한하게 존재하기만 하면 독립성과 무관하게 항상 성립한다',
        ],
        answerIndex: 3,
        explanation:
          '기댓값의 선형성은 확률변수들 사이의 독립성이나 무상관 조건 없이, 기댓값이 정의되기만 하면 언제나 성립합니다.',
      },
      {
        question: '확률변수 X가 {-1, 0, 1}의 값을 각각 1/3 확률로 갖고 Y = X² 일 때, X와 Y의 관계로 옳은 것은?',
        options: [
          'Cov(X, Y) = 0 이고 X와 Y는 독립이다',
          'Cov(X, Y) = 0 이지만 X와 Y는 종속이다',
          'Cov(X, Y) = 2/3 이고 X와 Y는 종속이다',
          'Cov(X, Y) = -1/3 이고 X와 Y는 독립이다',
        ],
        answerIndex: 1,
        explanation:
          'E[X] = 0, E[XY] = E[X³] = (-1+0+1)/3 = 0 이므로 Cov(X, Y) = 0 - 0 = 0 입니다. 그러나 P(Y=0 | X=0) = 1 ≠ P(Y=0) = 1/3 이므로 두 변수는 강하게 종속입니다.',
      },
      {
        question: '어떤 확률변수 X에 대해 E[X] = 5, Var(X) = 11 일 때, E[X²]의 값은?',
        options: ['16', '25', '36', '121'],
        answerIndex: 2,
        explanation:
          '분산 공식 Var(X) = E[X²] - (E[X])² 를 이항하면 E[X²] = Var(X) + (E[X])² = 11 + 5² = 36 입니다.',
      },
    ],
    resources: [
      {
        label: 'MIT OCW 18.05 — Expectation, Variance & Covariance 강의노트',
        url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
        type: 'doc',
      },
      {
        label: 'Seeing Theory (Brown Univ.) — 확률변수와 기댓값 시각화',
        url: 'https://seeing-theory.brown.edu/basic-probability/index.html',
        type: 'interactive',
      },
      {
        label: 'StatQuest — Covariance and Correlation 직관 해설',
        url: 'https://statquest.org/video-index/',
        type: 'video',
      },
    ],
  },

  'um-stat-3': {
    summary:
      '현실 세계의 무작위 현상들은 대부분 몇 가지 표준적인 확률분포 패밀리로 모델링됩니다. 이산 세계에서는 "고정된 n번의 독립 시행 중 성공 횟수"를 다루는 이항분포(Binomial)와 "단위 시간·공간 내 희귀 사건 발생 횟수"를 다루는 포아송분포(Poisson)가 양대 산맥이며, 연속 세계에서는 자연계 오차와 표본평균의 극한을 지배하는 정규분포(Normal)와 대기시간을 모델링하는 지수분포(Exponential)가 핵심입니다. UMich STATS 250/412에서는 각 분포의 생성 스토리(Story), 평균·분산 공식, 그리고 이항→포아송·정규 근사 조건을 정확히 판별하는 능력을 집중적으로 평가합니다.',
    sections: [
      {
        heading: '1. 이산 확률분포: 베르누이, 이항분포(Binomial) & 기하분포(Geometric)',
        body: [
          '모든 이산분포의 원자는 성공 확률 p인 단일 시행(동전 1회, 클릭 여부)을 나타내는 베르누이 분포 Bernoulli(p)입니다. E[X] = p, Var(X) = p(1 - p)입니다. 이러한 서로 독립이고 성공 확률이 일정한 베르누이 시행을 정확히 n번 반복했을 때 총 성공 횟수 X가 따르는 분포가 이항분포 Binomial(n, p)입니다. PMF는 P(X = k) = C(n, k) pᵏ (1 - p)ⁿ⁻ᵏ 이며, 기댓값의 선형성과 독립 분산 합산으로 즉시 E[X] = np, Var(X) = np(1 - p)가 유도됩니다.',
          '실제 문제에서 이항분포를 적용해도 되는지 판별하려면 BINS 4조건을 체크해야 합니다: ① Binary(결과가 성공/실패 둘뿐), ② Independent(각 시행이 서로 독립), ③ Number fixed(총 시행 횟수 n이 사전에 고정), ④ Same probability(성공 확률 p가 매 시행 동일). 예를 들어 카드 52장에서 비복원 추출을 하면 시행마다 p가 바뀌어 이항분포가 아니라 초기하분포(Hypergeometric)가 됩니다(단, 모집단이 표본의 10배 이상이면 근사적 독립으로 이항분포 허용).',
          '한편 시행 횟수 n을 고정하는 대신 "첫 번째 성공이 나올 때까지의 시행 횟수(또는 실패 횟수)"를 세면 기하분포 Geometric(p)이 됩니다. 첫 성공까지 총 시행 횟수 X의 PMF는 P(X = k) = (1 - p)ᵏ⁻¹p (k = 1, 2, ...), 평균은 1/p, 분산은 (1 - p)/p² 이며, 이산분포 중 유일하게 무기억성(Memorylessness: P(X > s + t | X > s) = P(X > t))을 갖습니다.',
        ],
        bullets: [
          'Binomial(n, p): PMF = C(n, k)pᵏ(1-p)ⁿ⁻ᵏ, E[X] = np, Var(X) = np(1 - p) — BINS 조건 필수 점검',
          '합산 성질: X ~ Bin(n₁, p), Y ~ Bin(n₂, p) 독립이면 X + Y ~ Bin(n₁ + n₂, p) (단, p가 같아야 함)',
          'Geometric(p): 첫 성공까지의 시행 횟수(k ≥ 1), E[X] = 1/p, Var(X) = (1-p)/p², 무기억성 보유',
        ],
      },
      {
        heading: '2. 포아송분포(Poisson)와 지수분포(Exponential): 포아송 과정의 양면',
        body: [
          '1시간 동안 웹사이트에 들어오는 접속자 수, 1분 동안 발생하는 서버 에러 수, 도로 1km당 포트홀 개수처럼 "고정된 시간이나 공간 구간에서 사건이 평균 λ번, 서로 독립적이고 일정한 비율로 무작위 발생할 때의 횟수"를 모델링하는 분포가 포아송분포 Poisson(λ)입니다. PMF는 P(X = k) = (e⁻λ λᵏ) / k! (k = 0, 1, 2, ...)이며, 가장 유명한 성질은 평균과 분산이 모두 λ로 같다는 점입니다: E[X] = Var(X) = λ.',
          '포아송분포는 이항분포 Binomial(n, p)에서 시행 횟수 n은 매우 크고(n → ∞) 성공 확률 p는 매우 작되(p → 0), 평균 np = λ가 일정하게 유지될 때의 극한 분포입니다(Law of Rare Events). 실무에서는 n ≥ 20, p ≤ 0.05 (또는 n ≥ 100, np ≤ 10)일 때 복잡한 조합 C(n, k) 대신 Poisson(λ = np)으로 근사하면 오차가 극히 작습니다. 또한 독립인 X ~ Poisson(λ₁)과 Y ~ Poisson(λ₂)의 합은 X + Y ~ Poisson(λ₁ + λ₂)를 따릅니다.',
          '포아송 과정(단위 시간당 평균 λ번 사건 발생)에서 "다음 사건이 발생할 때까지 기다리는 연속 대기시간 T"를 재면 이것이 정확히 지수분포 Exponential(λ)입니다! 0부터 t까지 사건이 0번 일어날 확률이 P(N(t) = 0) = e⁻λᵗ 이므로 생존함수 P(T > t) = e⁻λᵗ, PDF는 f(t) = λe⁻λᵗ (t ≥ 0), 평균 E[T] = 1/λ, 분산 Var(T) = 1/λ² 입니다. 지수분포는 연속분포 중 유일하게 무기억성(이미 s분 기다렸어도 앞으로 t분 더 기다릴 확률은 처음과 동일)을 만족합니다.',
        ],
        bullets: [
          'Poisson(λ): PMF = e⁻λ λᵏ / k!, E[X] = λ, Var(X) = λ, 독립 포아송의 합 = Poisson(λ₁ + λ₂)',
          '이항 → 포아송 근사: n 크고 p 작은 희귀 사건(n ≥ 100, np ≤ 10)에서 Bin(n, p) ≈ Poisson(λ = np)',
          'Exponential(λ): PDF = λe⁻λᵗ (t ≥ 0), CDF = 1 - e⁻λᵗ, E[T] = 1/λ, Var(T) = 1/λ²',
          '포아송-지수 쌍대성: 시간 t 동안 발생 횟수 N(t) ~ Poisson(λt) ⇔ 사건 간 대기시간 T ~ Exponential(λ)',
        ],
      },
      {
        heading: '3. 연속 확률분포의 제왕: 정규분포(Normal)와 표준화(Z-score)',
        body: [
          '정규분포(가우스 분포) N(μ, σ²)는 평균 μ를 중심으로 좌우 대칭인 종 모양(Bell Curve)을 그리며, PDF는 f(x) = [1 / (σ√(2π))] · exp(-(x - μ)² / (2σ²)) 입니다. 연속 확률변수에서 반드시 기억해야 할 원칙은 특정 한 점의 확률은 항상 0(P(X = c) = 0)이며, 확률은 오직 PDF 아래의 면적(적분)으로만 정의된다는 것입니다. 따라서 P(X ≤ c) = P(X < c) 이며, 밀도 f(x)의 높이 자체는 1을 넘을 수도 있습니다(예: Uniform(0, 0.2)는 f(x) = 5).',
          '정규분포의 PDF는 초등함수로 부정적분이 불가능하지만, 모든 정규분포 N(μ, σ²)는 표준화 변환 Z = (X - μ) / σ 를 거치면 단 하나의 표준정규분포 N(0, 1)으로 완벽히 환원됩니다. 따라서 Z-table(또는 scipy.stats.norm.cdf) 하나만 있으면 어떤 평균과 분산을 가진 정규분포의 구간 확률과 백분위수도 즉시 계산할 수 있습니다.',
          '정규분포는 선형 결합에 닫혀 있습니다: 서로 독립인 X ~ N(μ₁, σ₁²)과 Y ~ N(μ₂, σ₂²)에 대해 aX + bY ~ N(aμ₁ + bμ₂, a²σ₁² + b²σ₂²)를 따릅니다. 또한 이항분포 Binomial(n, p)는 np ≥ 10 이고 n(1-p) ≥ 10 으로 충분히 대칭에 가까워지면 N(np, np(1-p))로 근사할 수 있으며, 이산 정수를 연속 구간으로 근사할 때는 ±0.5를 보정하는 연속성 수정(Continuity Correction: P(X ≤ k) ≈ P(Y ≤ k + 0.5))을 적용하면 정확도가 크게 높아집니다.',
        ],
        bullets: [
          '경험적 법칙 (68-95-99.7 Rule): μ ± 1σ 안에 약 68.27%, μ ± 2σ 안에 약 95.45%, μ ± 3σ 안에 약 99.73% 포함',
          '표준화 공식: Z = (X - μ) / σ ~ N(0, 1) — 단위 없는 "평균에서 표준편차 몇 배 떨어졌는가" 척도',
          '주요 임계 Z값: 단측 95% z=1.645, 양측 95%(단측 97.5%) z=1.960, 양측 99%(단측 99.5%) z=2.576',
          '이항 → 정규 근사: np ≥ 10 & n(1-p) ≥ 10 일 때 Bin(n, p) ≈ N(np, np(1-p)) (+ 연속성 수정 ±0.5)',
        ],
      },
    ],
    comparisonTable: {
      title: 'UMich STATS 핵심 4대 확률분포 총정리',
      headers: ['분포 (유형)', '생성 스토리 (언제 쓰는가?)', 'PMF / PDF', '평균 E[X]', '분산 Var(X)'],
      rows: [
        [
          'Binomial(n, p)\n(이산)',
          '독립 베르누이 n회 시행 중 성공 횟수',
          'C(n,k) pᵏ (1-p)ⁿ⁻ᵏ',
          'np',
          'np(1 - p)',
        ],
        [
          'Poisson(λ)\n(이산)',
          '고정 시간/공간 내 희귀 무작위 사건 횟수',
          'e⁻λ λᵏ / k!',
          'λ',
          'λ',
        ],
        [
          'Exponential(λ)\n(연속)',
          '포아송 과정에서 다음 사건까지 대기시간',
          'λ e⁻λˣ (x ≥ 0)',
          '1 / λ',
          '1 / λ²',
        ],
        [
          'Normal(μ, σ²)\n(연속)',
          '자연 오차, 수많은 독립 요인의 합/평균',
          '(1/(σ√2π)) e^{-(x-μ)²/(2σ²)}',
          'μ',
          'σ²',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 서버 요청 에러의 이항분포 vs 포아송 근사 정밀 비교',
        problem:
          '웹 서버에 1분 동안 n = 1,000건의 독립적인 요청이 들어오며, 각 요청이 에러를 낼 확률은 p = 0.002이다. 1분 동안 에러가 2건 이상 발생할 확률 P(X ≥ 2)를 포아송 근사로 계산하고, 정확한 이항분포 값과 비교하라.',
        steps: [
          '1단계 (분포 모델링 및 근사 조건 확인): 정확한 모델은 X ~ Binomial(1000, 0.002) 이다. n = 1000으로 매우 크고 p = 0.002로 매우 작으므로 포아송 근사 조건을 완벽히 충족한다.',
          '2단계 (포아송 파라미터 λ 결정): 평균 에러 횟수 λ = np = 1000 × 0.002 = 2.0 이므로 X ≈ Poisson(2).',
          '3단계 (여사건 변환): P(X ≥ 2) = 1 - P(X = 0) - P(X = 1) 로 바꾸면 항 2개만 계산하면 된다.',
          '4단계 (포아송 PMF 계산): P(X = 0) ≈ e⁻² · 2⁰ / 0! = e⁻² ≈ 0.13534. P(X = 1) ≈ e⁻² · 2¹ / 1! = 2e⁻² ≈ 0.27067. 따라서 P(X ≥ 2) ≈ 1 - (0.13534 + 0.27067) = 1 - 0.40601 = 0.59399 (약 59.40%).',
          '5단계 (정확한 이항분포와 오차 비교): 정확한 값은 P(X=0) = (0.998)¹⁰⁰⁰ ≈ 0.13506, P(X=1) = 1000(0.002)(0.998)⁹⁹⁹ ≈ 0.27067 이므로 P(X ≥ 2) = 1 - 0.40573 = 0.59427. 포아송 근사 오차는 불과 0.00028(0.03%p)에 불과하다!',
        ],
        answer:
          '포아송 근사값은 약 0.5940(59.40%)이며, 정확한 이항분포 값 0.5943과 소수점 셋째 자리까지 일치한다.',
      },
      {
        title: '예제 2: 정규분포 표준화(Z-score)와 상위 10% 컷라인 역산',
        problem:
          'EECS 281 중간고사 점수 X가 평균 μ = 72점, 분산 σ² = 64(표준편차 σ = 8점)인 정규분포를 따른다고 하자. (1) 무작위 학생이 88점 초과를 받을 확률, (2) 64점~80점 사이에 들 확률, (3) 상위 10%(A학점 컷라인)에 들기 위한 최소 점수를 구하라. (표준정규분포 Φ(1) ≈ 0.8413, Φ(2) ≈ 0.9772, Φ(1.2816) ≈ 0.90)',
        steps: [
          '1단계 (표준편차 확인 — 자주 틀리는 함정!): 문제에서 분산 σ² = 64가 주어졌으므로 반드시 제곱근을 취해 σ = 8 을 사용한다.',
          '2단계 ((1) 88점 초과 확률): Z = (88 - 72) / 8 = 16 / 8 = 2.0. 따라서 P(X > 88) = P(Z > 2.0) = 1 - Φ(2.0) = 1 - 0.9772 = 0.0228 (약 2.28%).',
          '3단계 ((2) 64~80점 구간 확률): 64점은 Z = (64 - 72)/8 = -1.0, 80점은 Z = (80 - 72)/8 = +1.0. 따라서 P(-1 ≤ Z ≤ 1) = Φ(1) - (1 - Φ(1)) = 2(0.8413) - 1 = 0.6826 (68-95-99.7 법칙과 일치!).',
          '4단계 ((3) 상위 10% 백분위수 역산): 상위 10%는 하위 90% 지점이므로 P(Z ≤ z₀.₉₀) = 0.90 이 되는 z₀.₉₀ ≈ 1.2816 을 찾는다.',
          '5단계 (원래 점수 척도로 역변환): x = μ + z · σ = 72 + 1.2816 × 8 = 72 + 10.2528 ≈ 82.25점.',
        ],
        answer:
          '(1) 약 2.28%, (2) 약 68.26%, (3) 상위 10% 최소 컷라인은 약 82.25점이다.',
      },
    ],
    codeExample: {
      title: '이항분포 정확값 vs 포아송 근사 vs 정규(연속성 수정) 근사 비교 (Python)',
      language: 'python',
      code: `import math

def binom_pmf(n: int, p: float, k: int) -> float:
    return math.comb(n, k) * (p ** k) * ((1.0 - p) ** (n - k))

def poisson_pmf(lam: float, k: int) -> float:
    return math.exp(-lam) * (lam ** k) / math.factorial(k)

def normal_cdf(x: float, mu: float = 0.0, sigma: float = 1.0) -> float:
    """표준라이브러리 math.erf를 이용한 정확한 정규분포 CDF."""
    return 0.5 * (1.0 + math.erf((x - mu) / (sigma * math.sqrt(2.0))))

def compare_approximations():
    # 사례 A: 희귀 사건 (n=1000, p=0.002 -> np=2) => 포아송 근사가 압도적으로 정확
    n_rare, p_rare = 1000, 0.002
    exact_rare = 1.0 - sum(binom_pmf(n_rare, p_rare, k) for k in (0, 1))
    pois_rare = 1.0 - sum(poisson_pmf(n_rare * p_rare, k) for k in (0, 1))
    print(f"[희귀 사건 P(X>=2)] 정확 이항: {exact_rare:.6f} | 포아송 근사: {pois_rare:.6f}")

    # 사례 B: 대칭 대량 시행 (n=100, p=0.4 -> np=40 >= 10, nq=60 >= 10) => 정규 근사 + 연속성 수정
    n_sym, p_sym, k_cut = 100, 0.4, 45
    exact_sym = sum(binom_pmf(n_sym, p_sym, k) for k in range(k_cut + 1))
    mu = n_sym * p_sym
    sigma = math.sqrt(n_sym * p_sym * (1.0 - p_sym))
    norm_raw = normal_cdf(k_cut, mu, sigma)
    norm_cc = normal_cdf(k_cut + 0.5, mu, sigma)  # 연속성 수정 (+0.5)
    print(f"[P(X<=45)] 정확 이항: {exact_sym:.6f} | 정규(보정X): {norm_raw:.6f} | 정규(+0.5 보정): {norm_cc:.6f}")

if __name__ == "__main__":
    compare_approximations()`,
      walkthrough: [
        '외부 패키지(scipy) 없이도 파이썬 표준 라이브러리의 math.comb, math.factorial, 그리고 오차함수 math.erf만으로 이항·포아송·정규분포를 정확히 계산할 수 있습니다.',
        '사례 A(n=1000, p=0.002)는 np=2 < 10이므로 정규 근사를 쓰면 치우침(Skewness) 때문에 부정확하지만, 포아송 근사는 0.59427 vs 0.59399로 소수 넷째 자리까지 맞습니다.',
        '사례 B(n=100, p=0.4)는 np=40, n(1-p)=60으로 둘 다 10 이상이므로 정규 근사 조건을 만족합니다.',
        '사례 B에서 P(X ≤ 45)를 근사할 때 연속성 수정(k + 0.5 = 45.5)을 적용하면 이산 막대(45번 막대의 오른쪽 끝 45.5)를 온전히 포함하게 되어 보정 없는 근사보다 오차가 수십 배 줄어듭니다.',
      ],
    },
    pitfalls: [
      '정규분포 표기 N(μ, σ²)에서 두 번째 숫자를 표준편차 σ로 착각하는 실수: N(72, 64)의 표준편차는 64가 아니라 √64 = 8입니다! 문제에 분산이 주어졌는지 표준편차가 주어졌는지 매번 동그라미 치고 확인하세요.',
      '연속 확률변수의 PDF 값 f(x)를 확률 P(X = x)로 착각하는 실수: 연속 분포에서 단일 점의 확률은 항상 0이며, f(x)는 "확률 밀도(단위 길이당 확률)"이므로 1보다 클 수 있습니다.',
      'np < 10인 극단적 희귀 이항분포(예: n=1000, p=0.002)에 무작정 정규 근사를 쓰는 실수: np=2는 왼쪽이 0에서 잘린 강한 비대칭 분포이므로 정규가 아니라 포아송 근사를 써야 합니다.',
      '지수분포 Exponential(λ)의 평균을 λ로 쓰는 실수: 포아송분포는 "단위 시간당 발생 횟수"이므로 평균이 λ이지만, 지수분포는 "사건 1번당 걸리는 대기시간"이므로 역수인 1/λ가 평균입니다.',
    ],
    practiceTask:
      '어떤 콜센터에 평균 분당 3통의 전화가 포아송 과정을 따라 걸려온다. (1) 2분 동안 전화가 정확히 4통 걸려올 확률, (2) 방금 전화가 한 통 끝났을 때 다음 전화가 오기까지 30초(0.5분) 이상 걸릴 확률, (3) 이미 1분 동안 전화가 안 왔을 때 앞으로 추가로 30초 이상 더 안 올 확률을 각각 구하세요.',
    practiceHint:
      '2분 동안의 평균 발생 횟수는 λ_2min = 3 × 2 = 6 입니다. 대기시간 T ~ Exponential(λ = 3/분)의 생존함수는 P(T > t) = e⁻³ᵗ 이며 지수분포의 무기억성을 떠올리세요.',
    practiceSolution:
      '1) 2분간 전화 수 N(2) ~ Poisson(λ = 3×2 = 6). P(N(2) = 4) = e⁻⁶ · 6⁴ / 4! = e⁻⁶ · 1296 / 24 = 54 · e⁻⁶ ≈ 0.1339 (13.39%). 2) 대기시간 T ~ Exp(λ = 3). P(T > 0.5) = e⁻³×⁰·⁵ = e⁻¹·⁵ ≈ 0.2231 (22.31%). 3) 지수분포의 무기억성(Memorylessness)에 의해 P(T > 1.5 | T > 1.0) = P(T > 0.5) = e⁻¹·⁵ ≈ 0.2231 로 (2)번과 정확히 같다!',
    quizzes: [
      {
        question: '연속 확률변수 X가 구간 [0, 0.5]에서 균등분포 Uniform(0, 0.5)를 따를 때, 다음 중 옳은 설명은?',
        options: [
          '구간 내 모든 x에서 PDF 값 f(x) = 2 이며, P(X = 0.25) = 0 이다',
          'PDF 값은 절대 1을 넘을 수 없으므로 f(x) = 0.5 이다',
          'P(X = 0.25) = 0.5 이다',
          'P(X ≤ 0.25) 와 P(X < 0.25) 는 서로 다른 값이다',
        ],
        answerIndex: 0,
        explanation:
          '구간 길이가 0.5이고 전체 면적 ∫ f(x)dx = 1 이어야 하므로 높이(밀도)는 f(x) = 1 / 0.5 = 2 입니다. 밀도는 1을 넘을 수 있고, 연속 확률변수의 단일 점 확률 P(X = 0.25)는 항상 0입니다.',
      },
      {
        question: '독립적인 두 서버 A와 B에 1분간 들어오는 요청 수가 각각 X ~ Poisson(3), Y ~ Poisson(5)를 따른다. 두 서버에 합쳐서 들어오는 요청 수 S = X + Y의 평균과 분산은?',
        options: [
          'E[S] = 8, Var(S) = 8',
          'E[S] = 8, Var(S) = 64',
          'E[S] = 15, Var(S) = 15',
          'E[S] = 8, Var(S) = 34',
        ],
        answerIndex: 0,
        explanation:
          '독립인 두 포아송 분포의 합은 파라미터를 더한 Poisson(3 + 5) = Poisson(8)을 따르며, 포아송 분포의 평균과 분산은 모두 λ = 8 로 같습니다.',
      },
      {
        question: '어떤 기계 부품의 수명 T가 평균 10시간인 지수분포를 따른다. 이 부품이 이미 7시간 동안 고장 없이 작동했을 때, 앞으로 최소 5시간 이상 더 작동할 확률은?',
        options: [
          'e⁻¹·²',
          'e⁻⁰·⁵',
          '1 - e⁻⁰·⁵',
          'e⁻⁰·⁷',
        ],
        answerIndex: 1,
        explanation:
          '평균이 10이므로 λ = 1/10 = 0.1 입니다. 지수분포의 무기억성에 의해 P(T > 7 + 5 | T > 7) = P(T > 5) = e⁻⁰·¹×⁵ = e⁻⁰·⁵ 입니다.',
      },
      {
        question: 'X ~ Binomial(n=100, p=0.5)에 대해 P(X ≤ 55)를 정규분포로 근사할 때 연속성 수정(Continuity Correction)을 올바르게 적용한 식은? (단, Y ~ N(50, 25))',
        options: [
          'P(Y ≤ 54.5)',
          'P(Y ≤ 55.0)',
          'P(Y ≤ 55.5)',
          'P(Y ≤ 56.0)',
        ],
        answerIndex: 2,
        explanation:
          '이산값 X = 55를 포함하는 연속 구간은 [54.5, 55.5]이므로, X ≤ 55 를 완전히 포함하려면 오른쪽 경계인 55.5까지 적분하는 P(Y ≤ 55.5)가 정확합니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory (Brown Univ.) — 확률분포 인터랙티브 탐색기',
        url: 'https://seeing-theory.brown.edu/probability-distributions/index.html',
        type: 'interactive',
      },
      {
        label: 'Khan Academy — Random Variables & Probability Distributions',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        type: 'video',
      },
      {
        label: 'MIT OCW 18.05 — Discrete & Continuous Distributions',
        url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
        type: 'doc',
      },
    ],
  },

  'um-stat-4': {
    summary:
      '모집단 전체를 전수조사할 수 없는 현실에서, 고작 수백~수천 개의 표본만으로 전체 모집단의 평균이나 비율을 추론할 수 있게 해 주는 수학적 기적이 바로 큰 수의 법칙(LLN)과 중심극한정리(CLT)입니다. 특히 중심극한정리는 원래 모집단이 아무리 비대칭적이거나 특이한 모양이어도 표본 크기 n이 충분하면 "표본평균 X̄의 분포"가 정규분포로 수렴한다는 정리로, UMich STATS 250/412의 신뢰구간(Confidence Interval)과 가설검정, 그리고 데이터 사이언스 A/B 테스트의 표본 크기 산정 전체를 떠받치는 기둥입니다.',
    sections: [
      {
        heading: '1. 큰 수의 법칙(LLN) vs 중심극한정리(CLT): 무엇이 어디로 수렴하는가?',
        body: [
          '평균이 μ이고 유한한 분산 σ²를 가진 모집단에서 독립 항등 분포(i.i.d.) 표본 X₁, X₂, ..., Xₙ을 뽑아 표본평균 X̄ₙ = (1/n)Σ Xᵢ 를 계산합시다. 기댓값의 선형성과 독립 분산 법칙에 의해 E[X̄ₙ] = μ 이고 Var(X̄ₙ) = σ² / n (즉, 표본평균의 표준오차 SE = σ / √n)입니다. 표본 수 n이 커질수록 표본평균의 분산이 0으로 줄어듭니다.',
          '큰 수의 법칙(LLN, Law of Large Numbers)은 n → ∞ 일 때 표본평균 X̄ₙ이 참 모평균 μ라는 "단일 숫자(상수)"로 수렴함을 보장합니다(약한 법칙은 확률 수렴, 강한 법칙은 거의 확실한 수렴). 카지노가 단기적으로는 손님에게 돈을 잃어도 수백만 판을 돌리면 정확히 하우스 엣지(기댓값)만큼 수익을 내는 이유, 그리고 몬테카를로 시뮬레이션이 작동하는 이유가 바로 LLN입니다.',
          '하지만 LLN은 n이 유한할 때 X̄ₙ이 μ 주변에서 "어떤 모양과 오차 범위로 흔들리는지" 알려주지 못합니다. 이 빈자리를 채우는 것이 중심극한정리(CLT, Central Limit Theorem)입니다: 원래 모집단 분포의 모양이 지수분포처럼 심하게 치우쳐 있든, 균등분포든, 베르누이(0/1)이든 상관없이(단, 유한 분산 σ² < ∞), n이 충분히 크면 표준화된 표본평균 Zₙ = (X̄ₙ - μ) / (σ / √n) 의 분포가 표준정규분포 N(0, 1)에 수렴합니다! 즉, X̄ₙ ≈ N(μ, σ² / n) 입니다.',
        ],
        bullets: [
          'LLN의 결론: X̄ₙ → μ (표본평균이 모평균이라는 "점"으로 수렴 — 오차의 분포 모양은 말하지 않음)',
          'CLT의 결론: (X̄ₙ - μ) / (σ/√n) →ᵈ N(0, 1) (표본평균의 "표집분포 모양"이 정규분포에 수렴)',
          '핵심 오해 교정: CLT는 "표본 데이터 X₁, ..., Xₙ 자체가 정규분포가 된다"는 뜻이 절대 아님! n=10,000이어도 데이터 히스토그램은 여전히 원래 모집단(예: 치우친 지수분포) 모양이고, 오직 "표본평균 X̄의 분포"가 정규분포가 되는 것!',
          '√n 스케일링 법칙: 표준오차 SE = σ / √n 이므로 오차 범위를 절반(1/2)으로 줄이려면 표본 크기를 2배가 아니라 4배(2²)로 늘려야 함',
        ],
      },
      {
        heading: '2. 신뢰구간(Confidence Interval)의 유도: Z-구간, t-구간, 비율 구간',
        body: [
          '표본평균 X̄ 하나만 제시하는 점추정(Point Estimate)은 그 추정치가 얼마나 불확실한지 알려주지 못합니다. 신뢰구간(CI)은 점추정치에 오차 한계(Margin of Error, ME = 임계값 × 표준오차)를 양쪽으로 더해 모수가 존재할 법한 구간 [점추정치 - ME, 점추정치 + ME]을 제시합니다.',
          '만약 모표준편차 σ를 이미 알고 있다면 CLT에 의해 P(|X̄ - μ| / (σ/√n) ≤ z*) ≈ 1 - α 이므로, 100(1 - α)% Z-신뢰구간은 X̄ ± z* · (σ / √n) 입니다(95% 신뢰수준에서 z* = 1.96). 그러나 현실에서는 모평균 μ도 모르는데 모표준편차 σ를 알 리가 없습니다! σ 대신 표본표준편차 s = √[Σ(xᵢ - x̄)² / (n - 1)] 를 대입하면 추가적인 추정 불확실성이 생겨 분포의 꼬리가 정규분포보다 두꺼운 자유도 df = n - 1 인 스튜던트 t-분포를 따르게 됩니다. 따라서 실전 모평균 신뢰구간은 X̄ ± t*_{n-1} · (s / √n) 입니다.',
          '클릭률(CTR)이나 지지율 같은 모비율 p의 신뢰구간도 정확히 같은 CLT의 응용입니다. 각 사용자 클릭 Xᵢ ~ Bernoulli(p)의 표본평균이 곧 표본비율 p̂ = X / n 이고, 분산은 p(1-p)/n 입니다. 성공 횟수 np̂ ≥ 10 및 실패 횟수 n(1-p̂) ≥ 10 조건을 만족하면 95% 신뢰구간은 p̂ ± 1.96 · √[p̂(1 - p̂) / n] 으로 구합니다.',
        ],
        bullets: [
          '신뢰구간 일반 구조: Point Estimate ± (Critical Value) × (Standard Error)',
          '모평균 CI (σ 미지, 실전 표준): x̄ ± t*_{α/2, n-1} · (s / √n) — n이 커지면 t-분포는 N(0,1)에 수렴',
          '모비율 CI (A/B 테스트): p̂ ± z*_{α/2} · √[p̂(1 - p̂) / n] (조건: np̂ ≥ 10, n(1-p̂) ≥ 10)',
          '표본 크기 산정(보수적 상한): p(1-p)는 p=0.5에서 최댓값 0.25를 가지므로, 원하는 오차한계 ME 이하를 보장하려면 n ≥ (z* / ME)² × 0.25',
        ],
      },
      {
        heading: '3. 빈도주의 신뢰구간의 정확한 해석과 트레이드오프',
        body: [
          'UMich STATS 250/412 중간·기말고사에서 단 한 번도 빠지지 않고 나오는 문제가 95% 신뢰구간의 해석입니다. 표본을 뽑아 계산한 결과 95% CI가 [20.8%, 29.2%]로 나왔을 때, "참 모비율 p가 [20.8%, 29.2%] 안에 있을 확률이 95%다"라고 말하면 빈도주의(Frequentist) 통계학에서는 틀린 표현입니다!',
          '왜냐하면 빈도주의에서 참 모수 p는 확률변수가 아니라 이미 고정된 상수(Fixed Unknown Constant)이고, 이미 계산이 끝난 구간 [20.8%, 29.2%]도 고정된 숫자이기 때문입니다. p는 이 구간 안에 있거나(확률 1) 없거나(확률 0) 둘 중 하나입니다. 랜덤한 대상은 표본을 뽑기 전의 "구간 생성 절차(Random Interval)" 자체입니다. 따라서 정확한 해석은 "동일한 표본 추출 및 95% 신뢰구간 계산 절차를 매우 많이 반복하면, 그렇게 만들어진 수많은 구간들 중 약 95%가 참 모수 p를 포함하게 된다"입니다.',
          '신뢰구간의 폭(Width = 2 × ME)은 두 가지 상충하는 목표 사이의 트레이드오프를 보여줍니다. 신뢰수준(Confidence Level)을 95%에서 99%로 높이면 참값을 놓칠 위험은 줄어들지만 z*가 1.96 → 2.576으로 커져 구간이 넓어지고(정밀도 하락), 반대로 신뢰수준을 유지하면서 구간을 좁히고 싶다면 표본 크기 n을 늘려 표준오차(∝ 1/√n)를 줄이는 수밖에 없습니다.',
        ],
        bullets: [
          '올바른 해석: "이 절차를 반복해 수많은 95% CI를 만들면 그중 약 95%의 구간이 참 모수를 포함한다"',
          '틀린 해석 1: "모평균 μ가 [20.8, 29.2] 안에 들어있을 확률이 95%다" (μ는 상수, 이미 계산된 구간도 고정)',
          '틀린 해석 2: "전체 모집단 개별 데이터의 95%가 [20.8, 29.2] 사이에 분포한다" (CI는 개별 데이터가 아니라 "모평균/모비율"에 대한 구간!)',
          '구간 폭 조절 3요인: 신뢰수준 ↑ ⇒ 폭 넓어짐 / 모집단 분산 σ ↑ ⇒ 폭 넓어짐 / 표본 크기 n ↑ ⇒ 폭 좁아짐 (1/√n)',
        ],
      },
    ],
    comparisonTable: {
      title: '표본평균 추론 정리 및 신뢰구간 유형 비교',
      headers: ['구분', '적용 상황', '표준오차 (SE)', '임계값 분포', '핵심 주의사항'],
      rows: [
        [
          'LLN (큰 수의 법칙)',
          'n → ∞ 일 때 표본평균의 극한값',
          'σ / √n → 0',
          '상수 μ로 수렴',
          '표본평균이 모평균으로 수렴(분포 모양 X)',
        ],
        [
          'CLT (중심극한정리)',
          'n 충분할 때 표본평균의 분포 근사',
          'σ / √n',
          '표준정규 N(0, 1)',
          '원본 데이터가 아니라 X̄의 분포가 정규화',
        ],
        [
          '모평균 Z-구간',
          '모표준편차 σ가 알려진 이론적 상황',
          'σ / √n',
          'z* (95%: 1.96)',
          '현실에선 σ를 모르는 경우가 대부분',
        ],
        [
          '모평균 t-구간',
          '모표준편차 σ 미지 (표본 s 사용)',
          's / √n',
          't*_{n-1} (꼬리 두꺼움)',
          'n이 작을 때 극단 이상치(Outlier) 주의',
        ],
        [
          '모비율 Z-구간',
          '이진 성공/실패 비율 (A/B 테스트)',
          '√[p̂(1-p̂)/n]',
          'z* (95%: 1.96)',
          'np̂ ≥ 10 및 n(1-p̂) ≥ 10 조건 필요',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 심하게 치우친 서버 응답시간에 중심극한정리(CLT) 적용하기',
        problem:
          '어느 API 서버의 개별 요청 응답시간은 오른쪽으로 길게 치우친 비정규 분포를 따르며 모평균 μ = 120ms, 모표준편차 σ = 40ms이다. 서로 독립인 n = 64건의 요청을 측정했을 때 표본평균 응답시간 X̄가 130ms를 초과할 확률 P(X̄ > 130)을 구하고, 표준오차를 절반으로 줄이려면 표본을 몇 건 측정해야 하는지 계산하라.',
        steps: [
          '1단계 (CLT 적용 가능성 확인): 개별 요청 분포는 비정규이지만 표본 크기 n = 64 ≥ 30 이고 독립 표본이므로 중심극한정리에 의해 표본평균 X̄는 근사적으로 정규분포를 따른다.',
          '2단계 (표집분포의 평균과 표준오차): E[X̄] = μ = 120ms, SE(X̄) = σ / √n = 40 / √64 = 40 / 8 = 5ms. 즉 X̄ ≈ N(120, 5²).',
          '3단계 (Z-점수 표준화): Z = (130 - 120) / 5 = 10 / 5 = +2.0.',
          '4단계 (확률 계산): P(X̄ > 130) ≈ P(Z > 2.0) = 1 - Φ(2.0) = 1 - 0.9772 = 0.0228 (약 2.28%).',
          '5단계 (SE 절반 축소를 위한 표본 크기): SE를 5ms → 2.5ms로 절반 줄이려면 40 / √n = 2.5 ⇒ √n = 16 ⇒ n = 256건(기존 64건의 4배!)이 필요하다.',
        ],
        answer:
          'P(X̄ > 130) ≈ 2.28%이며, 표준오차를 절반으로 줄이려면 4배인 n = 256건의 표본이 필요하다.',
      },
      {
        title: '예제 2: 웹사이트 A/B 테스트 95% 모비율 신뢰구간과 필요 표본 수 설계',
        problem:
          '새로 디자인한 결제 버튼에 n = 400명의 사용자를 무작위 노출했더니 x = 100명이 클릭했다. (1) 참 클릭률 p에 대한 95% 신뢰구간을 구하라. (2) 다음 실험에서는 오차 한계(ME)를 ±2%p(0.02) 이하로 줄이고 싶을 때, 사전 클릭률을 모른다고 가정한 보수적 최소 표본 크기 n을 구하라.',
        steps: [
          '1단계 (점추정치 및 CLT 조건 점검): 표본 클릭률 p̂ = 100 / 400 = 0.25. 성공 수 np̂ = 100 ≥ 10, 실패 수 n(1-p̂) = 300 ≥ 10 이므로 정규 근사 조건 충족.',
          '2단계 (표준오차 계산): SE(p̂) = √[0.25 × 0.75 / 400] = √(0.1875) / 20 ≈ 0.43301 / 20 ≈ 0.02165.',
          '3단계 (95% 신뢰구간 계산): z* = 1.96 이므로 ME = 1.96 × 0.02165 ≈ 0.0424. 신뢰구간은 0.25 ± 0.0424 = [0.2076, 0.2924] (20.76% ~ 29.24%).',
          '4단계 (보수적 최소 표본 크기 공식): ME = 1.96 × √[p(1-p)/n] ≤ 0.02. p를 모를 때 분자 p(1-p)의 최댓값은 p = 0.5 일 때 0.25 이다.',
          '5단계 (n 풀기): n ≥ (1.96 / 0.02)² × 0.25 = 98² × 0.25 = 9604 × 0.25 = 2,401명.',
        ],
        answer:
          '(1) 95% 신뢰구간은 [20.76%, 29.24%]이며, (2) 오차 한계 ±2%p 이내를 보장하기 위한 보수적 최소 표본 크기는 2,401명이다.',
      },
    ],
    codeExample: {
      title: '치우친 지수분포에서의 CLT 수렴 & 95% 신뢰구간 포함률(Coverage) 시뮬레이션 (Python)',
      language: 'python',
      code: `import math
import random

def simulate_clt_and_ci_coverage(
    true_mu: float = 10.0, sample_n: int = 50, num_experiments: int = 5000
):
    """심하게 치우친 Exponential(mu=10) 모집단에서 CLT와 95% CI의 빈도주의 의미를 검증."""
    lam = 1.0 / true_mu
    z_star = 1.96  # 근사 Z 임계값 (df=49일 때 t* ≈ 2.010)
    t_star_49 = 2.0096
    sample_means = []
    covered_t = 0

    for _ in range(num_experiments):
        sample = [random.expovariate(lam) for _ in range(sample_n)]
        x_bar = sum(sample) / sample_n
        sample_means.append(x_bar)
        # 표본표준편차 s (분모 n - 1: 베셀 보정)
        s = math.sqrt(sum((x - x_bar) ** 2 for x in sample) / (sample_n - 1))
        se = s / math.sqrt(sample_n)
        low, high = x_bar - t_star_49 * se, x_bar + t_star_49 * se
        if low <= true_mu <= high:
            covered_t += 1

    emp_mean = sum(sample_means) / num_experiments
    emp_se = math.sqrt(sum((m - emp_mean) ** 2 for m in sample_means) / (num_experiments - 1))
    theo_se = true_mu / math.sqrt(sample_n)  # Exp의 sigma == mu
    print(f"표본평균들의 평균: {emp_mean:.3f} (이론 {true_mu:.3f})")
    print(f"표본평균들의 표준오차: {emp_se:.3f} (이론 sigma/sqrt(n) = {theo_se:.3f})")
    print(f"5000회 반복 중 95% t-CI가 참 mu를 포함한 비율: {covered_t / num_experiments:.4f} (목표 0.9500)")

if __name__ == "__main__":
    simulate_clt_and_ci_coverage()`,
      walkthrough: [
        '모집단은 0에 몰리고 오른쪽 꼬리가 매우 긴 지수분포(random.expovariate)지만, n=50개씩 뽑은 표본평균 sample_means의 분포는 이론 표준오차 σ/√50 ≈ 1.414를 갖는 종 모양으로 수렴합니다.',
        '표본표준편차 s 계산 시 분모를 n이 아니라 (n - 1)로 나누는 베셀 보정(Bessel’s Correction)을 적용해 모분산 σ²의 불편추정량(Unbiased Estimator)을 얻습니다.',
        '5,000번의 독립 실험마다 서로 다른 신뢰구간 [low, high]가 생성되며, 그중 고정된 참값 true_mu = 10.0을 품은 구간의 비율이 약 95%에 수렴함을 직접 확인할 수 있습니다.',
        '이 시뮬레이션은 "랜덤한 것은 모수 μ가 아니라 구간 [low, high]"라는 빈도주의 신뢰구간의 본질을 코드로 완벽히 보여줍니다.',
      ],
    },
    pitfalls: [
      '중심극한정리를 "표본 크기 n이 커지면 데이터 자체의 분포가 정규분포가 된다"고 오해하는 실수: 데이터가 지수분포나 이봉(Bimodal) 분포면 n이 백만이어도 데이터 히스토그램은 그대로입니다. 정규분포가 되는 것은 오직 "표본평균 X̄(또는 표본합)의 표집분포"입니다.',
      '95% 신뢰구간 [20.8%, 29.2%]를 보고 "참 비율 p가 이 구간에 있을 확률이 95%다" 또는 "전체 데이터의 95%가 이 구간에 있다"고 답하는 실수: STATS 250 객관식 1순위 오답 함정입니다.',
      '신뢰구간의 폭을 절반으로 줄이기 위해 표본 크기 n을 2배로 늘리면 된다고 착각하는 실수: 표준오차는 1/√n 에 비례하므로 폭을 1/k로 줄이려면 표본을 k²배(절반이면 4배) 늘려야 합니다.',
      '표본표준편차 s와 표준오차 SE = s/√n 을 혼동하는 실수: s는 개별 데이터들의 퍼짐 정도(n이 커져도 σ로 수렴)이고, SE는 표본평균 X̄의 불확실성(n이 커지면 0으로 수렴)입니다.',
    ],
    practiceTask:
      '어떤 대학 학생들의 하루 수면시간 모표준편차는 σ = 1.5시간으로 알려져 있다. 학생 36명을 무작위 추출해 조사했더니 표본평균이 6.8시간이었다. (1) 모평균 수면시간 μ에 대한 95% 신뢰구간을 계산하고, (2) 99% 신뢰구간(z*=2.576)과 폭을 비교하며, (3) "우리 대학 학생의 95%가 이 구간만큼 잔다"라는 해석이 왜 틀렸는지 설명하세요.',
    practiceHint:
      'SE = 1.5 / √36 = 0.25 시간입니다. 95%는 z*=1.96, 99%는 z*=2.576을 곱해 구간을 계산하세요.',
    practiceSolution:
      '1) SE = 1.5 / 6 = 0.25. 95% CI = 6.8 ± 1.96(0.25) = 6.8 ± 0.49 = [6.31시간, 7.29시간] (폭 = 0.98시간). 2) 99% CI = 6.8 ± 2.576(0.25) = 6.8 ± 0.644 = [6.156시간, 7.444시간] (폭 = 1.288시간)으로 신뢰수준이 높아질수록 구간이 넓어진다. 3) 틀린 이유: 신뢰구간은 "개별 학생"의 수면시간 범위(대략 μ ± 1.96σ ≈ 6.8 ± 2.94시간)가 아니라, 전체 학생의 "평균 수면시간 μ"를 추정하는 구간이다.',
    quizzes: [
      {
        question: '모집단이 오른쪽으로 매우 심하게 치우쳐 있을 때, 크기 n = 100인 무작위 표본을 추출했다. 중심극한정리(CLT)가 보장하는 것은?',
        options: [
          '추출된 100개 데이터 자체의 히스토그램이 대칭인 정규분포 모양을 띤다',
          '표본평균 X̄의 표집분포(Sampling Distribution)가 근사적으로 정규분포 N(μ, σ²/100)을 따른다',
          '표본표준편차 s가 0에 가까워진다',
          '모집단의 중앙값과 평균이 같아진다',
        ],
        answerIndex: 1,
        explanation:
          'CLT는 원본 데이터의 분포가 아니라, 표본을 반복 추출했을 때 계산되는 "표본평균 X̄의 분포"가 n이 커짐에 따라 N(μ, σ²/n)에 근사함을 보장합니다.',
      },
      {
        question: '모평균 μ에 대한 95% 신뢰구간이 [52.0, 58.0]으로 계산되었다. 이 결과에 대한 빈도주의 통계학의 가장 올바른 해석은?',
        options: [
          '모평균 μ가 52.0과 58.0 사이에 존재할 확률이 95%이다',
          '모집단 전체 개별 관측치의 95%가 52.0과 58.0 사이에 놓여 있다',
          '동일한 표본 추출과 구간 산출 절차를 수많은 번 반복하면, 생성된 신뢰구간들 중 약 95%가 참 모평균 μ를 포함하게 된다',
          '다음에 같은 크기의 표본을 하나 더 뽑으면 그 표본평균이 [52.0, 58.0]에 들어갈 확률이 95%이다',
        ],
        answerIndex: 2,
        explanation:
          '빈도주의에서 95%는 이미 계산된 특정 구간에 대한 확률이 아니라, 신뢰구간을 구성하는 "절차의 장기적 포함률(Coverage Rate)"을 의미합니다.',
      },
      {
        question: '다른 모든 조건(신뢰수준, 모표준편차)이 동일할 때, 모평균 신뢰구간의 폭(Margin of Error)을 현재의 1/3로 줄이려면 표본 크기 n을 몇 배로 늘려야 하는가?',
        options: ['3배', '6배', '9배', '27배'],
        answerIndex: 2,
        explanation:
          '오차 한계 ME = z* · (σ / √n) 는 1/√n 에 비례합니다. 폭을 1/3로 줄이려면 √n 이 3배가 되어야 하므로 n은 3² = 9배가 필요합니다.',
      },
      {
        question: '모표준편차 σ를 모르는 상태에서 소표본(n = 12)으로 모평균 신뢰구간을 구할 때 정규분포(Z) 대신 스튜던트 t-분포(df = 11)를 사용하는 이유는?',
        options: [
          '표본평균이 불편추정량이 아니기 때문',
          'σ 대신 표본표준편차 s를 추정해 대입하면서 생기는 추가 불확실성 때문에 표집분포의 꼬리가 정규분포보다 두꺼워지기 때문',
          't-분포를 쓰면 신뢰구간의 폭이 항상 더 좁아지기 때문',
          '모집단이 이산분포일 때만 t-분포를 쓰기 때문',
        ],
        answerIndex: 1,
        explanation:
          '미지의 σ를 랜덤 변수인 s로 대체하면 통계량 (X̄ - μ)/(s/√n)의 변동성이 커져 꼬리가 두꺼운 t-분포(df = n - 1)를 따르며, 그 결과 t* > z* 가 되어 추가 불확실성을 정직하게 반영합니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory (Brown Univ.) — 중심극한정리 & 신뢰구간 인터랙티브 시뮬레이터',
        url: 'https://seeing-theory.brown.edu/frequentist-inference/index.html',
        type: 'interactive',
      },
      {
        label: 'StatQuest — Central Limit Theorem & Confidence Intervals 영상',
        url: 'https://statquest.org/video-index/',
        type: 'video',
      },
      {
        label: 'Khan Academy — Sampling Distributions & Confidence Intervals',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        type: 'video',
      },
    ],
  },

  'um-stat-5': {
    summary:
      '관측된 데이터로부터 미지의 모델 파라미터 θ를 추정하는 가장 보편적인 원리가 최대우도추정(MLE, Maximum Likelihood Estimation)이며, 데이터가 특정 주장(귀무가설 H₀)을 기각할 만큼 통계적으로 유의미한지 판별하는 프레임워크가 가설검정(Hypothesis Testing)입니다. MLE는 UMich EECS 445(머신러닝)에서 로지스틱 회귀의 Cross-Entropy 손실과 선형 회귀의 MSE 손실이 탄생하는 수학적 기원이며, p-value·t-test·제1종/제2종 오류·통계적 검정력(Power)은 STATS 250/412와 실무 A/B 테스트 의사결정의 핵심 언어입니다.',
    sections: [
      {
        heading: '1. 최대우도추정(MLE): 데이터를 가장 그럴듯하게 만드는 파라미터 찾기',
        body: [
          '확률분포 f(x; θ)에서 파라미터 θ를 고정하고 데이터 x의 함수로 보면 확률(밀도)이지만, 반대로 이미 관측된 i.i.d. 데이터 x₁, ..., xₙ을 고정하고 미지의 파라미터 θ의 함수로 바라본 것을 우도함수(Likelihood Function)라 합니다: L(θ) = Πᵢ₌₁ⁿ f(xᵢ; θ). 최대우도추정(MLE)은 "내가 실제로 관측한 이 데이터들이 나올 확률(우도)을 최대로 만드는 θ̂"를 찾는 직관적이고 강력한 추정 원리입니다.',
          '곱셈으로 연결된 L(θ)를 직접 미분하는 것은 번거롭고 수치적으로 언더플로우가 발생하므로, 단조증가함수인 자연로그를 취한 로그-우도함수(Log-Likelihood) ℓ(θ) = ln L(θ) = Σᵢ₌₁ⁿ ln f(xᵢ; θ) 를 최대화합니다(단조증가 변환이므로 최댓값의 위치 θ̂_MLE는 100% 동일!). 대부분의 연속 파라미터 문제에서는 1계 도함수를 0으로 놓는 방정식 dℓ/dθ = 0 을 풀고, 2계 도함수 d²ℓ/dθ² < 0 (위로 볼록)을 확인해 전역 최댓값임을 검증합니다.',
          '머신러닝을 배우는 CS 학생에게 MLE가 결정적으로 중요한 이유는, 현대 딥러닝의 주요 손실함수(Loss Function)가 사실상 음의 로그-우도(Negative Log-Likelihood, NLL) 최소화이기 때문입니다! 가우스 오차를 가정한 선형 회귀의 MLE는 정확히 평균제곱오차(MSE) 최소화와 동치이고, 베르누이 분포를 가정한 이진 분류의 MLE는 정확히 이진 교차 엔트로피(Binary Cross-Entropy) 최소화와 동치입니다.',
        ],
        bullets: [
          'MLE 4단계 레시피: ① L(θ) = Π f(xᵢ; θ) 작성 → ② 로그 변환 ℓ(θ) = Σ ln f(xᵢ; θ) → ③ ∂ℓ/∂θ = 0 풀이 → ④ 2계 도함수 < 0 (또는 경계값) 확인',
          '대표 분포의 MLE 결과: Bernoulli(p) ⇒ p̂ = x̄ / Exponential(λ) ⇒ λ̂ = 1/x̄ / Normal(μ, σ²) ⇒ μ̂ = x̄, σ̂²_MLE = (1/n)Σ(xᵢ - x̄)²',
          '주의(편향성): 정규분포 모분산의 MLE인 σ̂²_MLE 는 분모가 n이므로 미세하게 과소추정(Biased)함! 불편추정량은 분모가 n-1인 s² (단, n→∞ 일 때 일치성 보유)',
          'MLE와 ML의 연결: θ̂_MLE = argmax ℓ(θ) = argmin [-ℓ(θ)] (Negative Log-Likelihood 최소화 = MSE / Cross-Entropy)',
        ],
      },
      {
        heading: '2. 가설검정 프레임워크, t-검정(t-test)과 p-value의 진짜 의미',
        body: [
          '가설검정은 형사 재판의 "무죄 추정의 원칙"과 완벽히 같은 논리 구조를 따릅니다. 귀무가설 H₀(Null Hypothesis)는 "효과가 없다 / 기존과 차이가 없다(예: μ = μ₀)"는 기본 입장이고, 대립가설 Hₐ(Alternative Hypothesis)는 우리가 데이터를 통해 입증하고 싶은 주장(예: 양측 μ ≠ μ₀, 단측 μ > μ₀ 또는 μ < μ₀)입니다.',
          '검정 절차는 ① 유의수준 α(보통 0.05) 설정 → ② H₀가 참이라고 가정했을 때의 검정통계량(Test Statistic) 계산(예: 모평균 1-표본 t-통계량 t = (x̄ - μ₀) / (s / √n), df = n - 1) → ③ p-value 산출 → ④ p-value ≤ α 이면 H₀ 기각(통계적으로 유의함), p-value > α 이면 H₀ 기각 실패(Fail to reject H₀) 순으로 진행됩니다.',
          'p-value는 통계학 전체에서 가장 많이 오해되는 개념입니다. 정확한 정의는 "귀무가설 H₀가 실제로 참이라고 가정했을 때, 이번에 관측한 검정통계량과 같거나 그보다 더 극단적인 결과가 순수한 우연으로 나올 확률" 즉 P(Data ≥ obs | H₀ is true) 입니다. 절대 P(H₀ is true | Data)가 아닙니다! 또한 p-value > α 일 때 "H₀가 참임이 증명되었다"고 말해서는 안 되며, 무죄 판결이 결백의 증명이 아니라 "유죄로 기각할 증거가 부족함(Fail to reject H₀)"을 뜻하듯 증거 불충분으로 해석해야 합니다.',
        ],
        bullets: [
          'p-value 정의: P(관측값 이상으로 극단적인 결과 | H₀가 참) — 조건부 방향이 H₀ → Data 임에 주의!',
          '양측 검정(Two-sided, Hₐ: μ ≠ μ₀) p-value: 2 · P(T_{n-1} ≥ |t_obs|) (단측보다 2배 보수적)',
          '신뢰구간과 가설검정의 쌍대성: 유의수준 α의 양측 검정에서 H₀: μ = μ₀를 기각 ⇔ 100(1-α)% 신뢰구간이 μ₀를 포함하지 않음!',
          '통계적 유의성 ≠ 실무적 유의성: 표본 n이 100만 명이면 클릭률 0.01%p 차이도 p < 0.001이 나오지만 비즈니스 가치는 0일 수 있음 → 반드시 효과 크기(Effect Size)와 신뢰구간 병행 확인',
        ],
      },
      {
        heading: '3. 제1종 오류(α), 제2종 오류(β), 검정력(Power)과 다중 검정 함정',
        body: [
          '가설검정의 결론은 불확실한 표본에 기반하므로 두 종류의 오판이 가능합니다. 제1종 오류(Type I Error, 위양성/False Positive)는 실제로 H₀가 참인데 잘못 기각하는 오류이며, 그 발생 확률의 상한이 바로 우리가 미리 정하는 유의수준 α = P(H₀ 기각 | H₀ 참)입니다. 제2종 오류(Type II Error, 위음성/False Negative)는 실제로 Hₐ가 참(효과가 있음)인데도 H₀를 기각하지 못하고 놓치는 오류이며, 확률을 β = P(H₀ 기각 실패 | Hₐ 참)로 표기합니다.',
          '검정력(Statistical Power)은 1 - β = P(H₀ 기각 | Hₐ 참), 즉 실제로 존재하는 효과를 검정이 제대로 탐지해 낼 확률입니다(실무 A/B 테스트에서는 보통 80% 이상 목표). α와 β 사이에는 시소 같은 트레이드오프가 존재합니다: α를 0.05에서 0.001로 지나치게 엄격하게 낮추면 위양성은 줄어들지만 기각 기준이 너무 높아져 진짜 효과까지 놓치는 β가 급증(검정력 하락)합니다. α를 유지하면서 검정력(1 - β)을 동시에 높이는 정석 해법은 표본 크기 n을 늘려 표준오차를 줄이는 것입니다.',
          '마지막으로 실무와 논문에서 반드시 경계해야 할 치명적 함정은 다중 검정 문제(Multiple Testing / p-hacking)입니다. 효과가 전혀 없는 20개의 독립 가설을 각각 α = 0.05로 검정하면, 그중 최소 하나 이상에서 우연히 p < 0.05가 떠서 거짓 발견을 할 확률(FWER)은 1 - (0.95)²⁰ ≈ 64.2%로 폭증합니다! 따라서 m개의 가설을 동시에 검정할 때는 개별 유의수준을 α / m 으로 엄격히 낮추는 본페로니 보정(Bonferroni Correction)이나 FDR 제어(Benjamini-Hochberg)를 적용해야 합니다.',
        ],
        bullets: [
          'Type I Error (α): 참인 H₀를 기각 (무죄인 사람에게 유죄 판결 — False Positive)',
          'Type II Error (β): 거짓인 H₀를 기각 못함 (진범을 증거 불충분으로 석방 — False Negative)',
          'Power (1 - β) 높이는 4요인: 표본 크기 n ↑ / 실제 효과 크기 |μ₁ - μ₀| ↑ / 모집단 분산 σ ↓ / 유의수준 α ↑',
          '다중 검정 보정: m개 가설 동시 검정 시 본페로니 기준 α_adj = α / m 적용해 전체 위양성률(FWER ≤ α) 방어',
        ],
      },
    ],
    comparisonTable: {
      title: '가설검정 4가지 의사결정 결과 비교: 제1종 오류(α) vs 제2종 오류(β) vs 검정력',
      headers: ['결과 유형', '실제 진실 & 검정 결정', '확률 표기', '형사 재판 / 의료 진단 비유', '제어 및 개선 전략'],
      rows: [
        [
          '제1종 오류 (Type I Error)\n위양성 (False Positive)',
          'H₀ 참인데 H₀ 기각',
          'α (유의수준)',
          '무죄인 피고인에게 유죄 판결 / 정상인을 환자로 오진',
          '유의수준 α를 낮춤 (예: 0.05 → 0.01) 또는 본페로니 보정',
        ],
        [
          '제2종 오류 (Type II Error)\n위음성 (False Negative)',
          'Hₐ 참인데 H₀ 기각 실패',
          'β',
          '진범을 증거 불충분으로 석방 / 실제 환자를 정상으로 놓침',
          '표본 크기 n 확대, 측정 오차(σ) 축소로 표준오차 감소',
        ],
        [
          '통계적 검정력 (Power)\n진양성 (True Positive)',
          'Hₐ 참이고 H₀ 기각 성공',
          '1 - β (보통 ≥ 0.80)',
          '진범을 정확히 유죄 판결 / 실제 신약 효과를 제대로 탐지',
          '사전 Power Analysis로 필요 최소 표본 크기 n 설계',
        ],
        [
          '올바른 유지\n진음성 (True Negative)',
          'H₀ 참이고 H₀ 기각 실패',
          '1 - α (신뢰수준)',
          '무죄인 피고인을 무죄 판결 / 효과 없는 가짜 신약 기각',
          '데이터 사전 확인·p-hacking 금지로 명목 신뢰수준 유지',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 지수분포 Exponential(λ)의 최대우도추정량(MLE) 전 과정 유도',
        problem:
          '서버에 도착하는 요청 간 대기시간이 i.i.d. Exponential(λ) (PDF: f(x; λ) = λe⁻λˣ, x ≥ 0)를 따른다. 4개의 관측값 x₁=2, x₂=5, x₃=3, x₄=6초가 얻어졌을 때, (1) 일반 표본 크기 n에 대한 λ의 MLE 공식 λ̂_MLE를 유도하고, (2) 2계 도함수로 최댓값임을 검증한 뒤, (3) 주어진 데이터의 추정값을 계산하라.',
        steps: [
          '1단계 (우도함수 작성): i.i.d.이므로 결합 밀도인 우도함수는 L(λ) = Πᵢ₌₁ⁿ (λ e⁻λˣⁱ) = λⁿ · exp(-λ Σᵢ₌₁ⁿ xᵢ) 이다.',
          '2단계 (로그-우도함수 변환): 양변에 자연로그를 취하면 ℓ(λ) = ln L(λ) = n ln(λ) - λ Σᵢ₌₁ⁿ xᵢ 가 되어 곱셈이 간단한 덧셈으로 바뀐다.',
          '3단계 (1계 도함수 = 0 풀이): dℓ/dλ = (n / λ) - Σᵢ₌₁ⁿ xᵢ = 0. 이를 λ에 대해 풀면 λ̂_MLE = n / (Σ xᵢ) = 1 / x̄ 이다.',
          '4단계 (2계 도함수 최댓값 검증): d²ℓ/dλ² = -n / λ² < 0 (모든 λ > 0에서 엄격히 음수, 즉 위로 볼록)이므로 λ̂_MLE = 1 / x̄ 가 유일한 전역 최댓값임이 증명된다.',
          '5단계 (관측 데이터 대입): 표본평균 x̄ = (2 + 5 + 3 + 6) / 4 = 16 / 4 = 4초이므로, λ̂_MLE = 1 / 4 = 0.25 (초당 평균 0.25건 도착).',
        ],
        answer:
          '지수분포의 MLE는 λ̂_MLE = 1 / x̄ 이며, 주어진 관측치에 대한 추정값은 λ̂ = 0.25 건/초이다.',
      },
      {
        title: '예제 2: 1-표본 양측 t-검정 완주 (Z-검정과 결론이 갈리는 결정적 경계 사례)',
        problem:
          '한 노트북 제조사는 자사 배터리의 평균 수명이 10시간이라고 주장한다. 연구팀이 n = 16대를 무작위 시험해 표본평균 x̄ = 9.2시간, 표본표준편차 s = 1.6시간을 얻었다. 유의수준 α = 0.05에서 H₀: μ = 10 vs Hₐ: μ ≠ 10 을 검정하고, 만약 잘못해서 Z-검정을 썼다면 어떤 오판이 생겼을지 비교하라. (참고: t_{0.025, 15} = 2.131, P(|T₁₅| ≥ 2.00) ≈ 0.064)',
        steps: [
          '1단계 (가설과 유의수준 설정): H₀: μ = 10 vs Hₐ: μ ≠ 10 (양측 검정), α = 0.05. 모표준편차 σ를 모르므로 1-표본 t-검정(자유도 df = n - 1 = 15)을 사용한다.',
          '2단계 (표준오차 및 t-검정통계량 계산): SE = s / √n = 1.6 / √16 = 1.6 / 4 = 0.4시간. 검정통계량 t = (x̄ - μ₀) / SE = (9.2 - 10.0) / 0.4 = -0.8 / 0.4 = -2.00.',
          '3단계 (임계값 및 p-value 비교): df = 15의 양측 5% 임계값은 t* = 2.131 이며, |t| = 2.00 < 2.131 이다. 정확한 양측 p-value는 2 · P(T₁₅ ≥ 2.00) ≈ 0.064 > 0.05 이다.',
          '4단계 (통계적 결론): p = 0.064 > α = 0.05 이므로 H₀를 기각하지 못한다(Fail to reject H₀). "배터리 평균 수명이 10시간과 다르다고 단정할 충분한 통계적 증거가 없다." (주의: 10시간이 참임을 증명한 것이 아님!)',
          '5단계 (Z-검정 오용 시의 함정): 만약 σ를 모름에도 무심코 Z-검정 임계값 z* = 1.96 (p ≈ 0.0455)을 썼다면 |-2.00| > 1.96 으로 잘못 H₀를 기각하는 제1종 오류 위험에 빠졌을 것이다! 소표본에서는 반드시 두꺼운 꼬리의 t-분포를 써야 한다.',
        ],
        answer:
          't = -2.00 (df = 15), p ≈ 0.064 > 0.05 이므로 유의수준 5%에서 귀무가설 H₀를 기각하지 못한다.',
      },
    ],
    codeExample: {
      title: '베르누이·지수 MLE 로그우도 계산 & 1-표본 양측 t-검정 구현 (Python)',
      language: 'python',
      code: `import math

def exponential_mle_and_loglik(data: list[float]) -> tuple[float, float]:
    """지수분포 관측 데이터로부터 닫힌 해 MLE(lambda_hat)와 최대 로그우도 계산."""
    n = len(data)
    mean_x = sum(data) / n
    lam_hat = 1.0 / mean_x
    log_lik = n * math.log(lam_hat) - lam_hat * sum(data)
    return lam_hat, log_lik

def t_pdf(t: float, df: int) -> float:
    """자유도 df인 스튜던트 t-분포의 확률밀도함수(PDF)."""
    coeff = math.gamma((df + 1) / 2.0) / (math.sqrt(df * math.pi) * math.gamma(df / 2.0))
    return coeff * ((1.0 + (t * t) / df) ** (-(df + 1) / 2.0))

def one_sample_t_test(sample: list[float], mu0: float) -> dict[str, float]:
    """1-표본 양측 t-검정: t 통계량, 자유도, 심슨 수치적분 기반 양측 p-value 계산."""
    n = len(sample)
    df = n - 1
    x_bar = sum(sample) / n
    s = math.sqrt(sum((x - x_bar) ** 2 for x in sample) / df)
    se = s / math.sqrt(n)
    t_stat = (x_bar - mu0) / se

    # 0부터 |t_stat|까지 t-PDF를 사다리꼴/중점 적분해 양측 p-value = 1 - 2*∫_0^|t| f(u)du 산출
    steps = 4000
    a, b = 0.0, abs(t_stat)
    h = (b - a) / steps
    center_prob = sum(t_pdf(a + (i + 0.5) * h, df) for i in range(steps)) * h
    p_value = max(0.0, 1.0 - 2.0 * center_prob)
    return {"x_bar": x_bar, "s": s, "t_stat": t_stat, "df": df, "p_value": p_value}

if __name__ == "__main__":
    lam, ll = exponential_mle_and_loglik([2.0, 5.0, 3.0, 6.0])
    print(f"Exp MLE: lambda_hat={lam:.4f}, max log-likelihood={ll:.4f}")
    # 평균 9.2, 표본표준편차 1.6에 가까운 16개 배터리 테스트
    res = one_sample_t_test([7.6, 8.0, 8.4, 8.8, 9.2, 9.6, 10.0, 10.4] * 2, mu0=10.0)
    print(f"t-test 결과: t={res['t_stat']:.3f} (df={res['df']}), two-sided p={res['p_value']:.4f}")`,
      walkthrough: [
        'exponential_mle_and_loglik()는 닫힌 해 λ̂ = 1/x̄ 를 계산하고, 로그-우도 ℓ(λ̂) = n·ln(λ̂) - λ̂·Σxᵢ 가 최댓값임을 수치적으로 확인할 수 있게 해 줍니다.',
        't_pdf()는 감마함수(math.gamma)를 이용해 스튜던트 t-분포의 정확한 확률밀도를 구현하며, df가 작을수록 꼬리 확률이 정규분포보다 완만하게 떨어짐을 반영합니다.',
        'one_sample_t_test()는 표본표준편차 s(분모 n-1)와 표준오차 SE = s/√n으로 t-통계량을 계산한 뒤, 대칭성을 이용해 양측 p-value = 1 - 2∫₀^|t| f(u)du 를 외부 라이브러리 없이 정밀하게 산출합니다.',
        '실무에서는 scipy.stats.ttest_1samp(sample, popmean=10.0) 한 줄로 동일한 t-통계량과 p-value를 얻을 수 있으며, 내부 동작 원리가 정확히 이 코드와 같습니다.',
      ],
    },
    pitfalls: [
      'p-value = 0.03 을 "귀무가설 H₀가 참일 확률이 3%다"라고 해석하는 STATS 최대 단골 오답: p-value는 P(H₀ | Data)가 아니라 P(Data 이상 극단값 | H₀ 참)입니다. P(H₀ | Data)를 구하려면 사전확률과 베이즈 정리가 필요합니다.',
      'p-value = 0.12 > 0.05 일 때 "귀무가설 H₀가 참임을 입증했다(Accept H₀)"고 결론 내리는 실수: 표본 크기가 너무 작아 검정력이 부족했을 수도 있으므로 반드시 "H₀를 기각할 증거가 부족하다(Fail to reject H₀)"고 표현해야 합니다.',
      '통계적 유의성(p < 0.05)을 실무적 중요성(큰 효과)으로 오인하는 실수: 표본이 수백만 개면 표준오차가 극소화되어 사실상 쓸모없는 미세한 차이도 p < 0.0001이 나옵니다. 항상 신뢰구간과 효과 크기를 함께 보세요.',
      '데이터를 먼저 본 뒤 결과를 보고 단측/양측 검정을 바꾸거나, 20개 지표 중 p < 0.05가 나온 1개만 골라 보고하는 p-hacking(다중 검정 미보정): 전체 위양성률이 α보다 훨씬 커져 재현 불가능한 거짓 결론을 낳습니다.',
    ],
    practiceTask:
      '동전을 n = 10번 던져 앞면이 7번(H), 뒷면이 3번(T) 나왔다. 각 시행은 i.i.d. Bernoulli(p)를 따른다. (1) 우도함수 L(p)와 로그-우도함수 ℓ(p)를 쓰고 미분하여 MLE p̂_MLE 를 직접 유도하라. (2) 이 동전이 공정한지 검정(H₀: p = 0.5 vs Hₐ: p ≠ 0.5)할 때, 양측 p-value를 정확한 이항분포 확률 합으로 표현하고 유의수준 α = 0.05에서 기각 여부를 판정하라.',
    practiceHint:
      '(1) ℓ(p) = 7 ln(p) + 3 ln(1 - p)를 p로 미분해 0으로 놓으세요. (2) H₀: p=0.5 하에서 기댓값 5로부터 2 이상 떨어진 극단값은 X ∈ {0, 1, 2, 3, 7, 8, 9, 10}입니다.',
    practiceSolution:
      '1) L(p) = p⁷(1-p)³ ⇒ ℓ(p) = 7 ln(p) + 3 ln(1-p). 미분: dℓ/dp = 7/p - 3/(1-p) = 0 ⇒ 7(1-p) = 3p ⇒ 10p = 7 ⇒ p̂_MLE = 0.7. (2계 도함수 -7/p² - 3/(1-p)² < 0 이므로 최댓값). 2) H₀: p=0.5 하에서 관측치 7 이상으로 극단적인 양측 사건은 {X ≤ 3} ∪ {X ≥ 7}. 대칭성에 의해 p-value = 2 · [C(10,7) + C(10,8) + C(10,9) + C(10,10)] / 2¹⁰ = 2 · (120 + 45 + 10 + 1) / 1024 = 352 / 1024 ≈ 0.3438. p = 0.3438 > 0.05 이므로 H₀를 기각하지 못한다(공정하지 않다고 볼 증거 부족).',
    quizzes: [
      {
        question: '가설검정에서 p-value = 0.02 를 얻었을 때, p-value의 수학적 정의로 가장 정확한 문장은?',
        options: [
          '귀무가설 H₀가 실제로 참일 확률이 2%이다',
          '대립가설 Hₐ가 실제로 참일 확률이 98%이다',
          '귀무가설 H₀가 참이라고 가정했을 때, 이번에 관측한 결과와 같거나 더 극단적인 결과가 우연히 나올 확률이 2%이다',
          '실험을 다시 반복했을 때 똑같은 결론이 나올 확률이 98%이다',
        ],
        answerIndex: 2,
        explanation:
          'p-value는 항상 "H₀가 참이라는 조건 하에서" 관측된 검정통계량 이상으로 극단적인 데이터가 나올 조건부 확률 P(Data ≥ obs | H₀)입니다.',
      },
      {
        question: '실제로는 신약에 효과가 있음에도(Hₐ 참) 표본 수가 너무 적어 임상시험에서 H₀(효과 없음)를 기각하지 못했다. 이때 발생한 오류와 이를 줄이기 위한 가장 정석적인 방법은?',
        options: [
          '제1종 오류(α) — 유의수준 α를 0.05에서 0.01로 낮춘다',
          '제2종 오류(β) — 표본 크기 n을 늘려 통계적 검정력(1 - β)을 높인다',
          '제1종 오류(α) — 표본 크기 n을 줄인다',
          '제2종 오류(β) — 유의수준 α를 0.05에서 0.001로 낮춘다',
        ],
        answerIndex: 1,
        explanation:
          '실제 효과가 있는데 놓치는 것은 제2종 오류(β, False Negative)입니다. α를 무작정 낮추면 β는 오히려 커지며, 표본 크기 n을 늘리는 것이 α를 악화시키지 않으면서 검정력(1 - β)을 높이는 정석입니다.',
      },
      {
        question: 'i.i.d. 관측치 x₁, ..., xₙ ~ Poisson(λ) (PMF: e⁻λ λˣ / x!) 에 대한 λ의 최대우도추정량(MLE)은?',
        options: [
          'λ̂ = 1 / x̄',
          'λ̂ = x̄ (표본평균)',
          'λ̂ = s² (표본분산)',
          'λ̂ = max(x₁, ..., xₙ)',
        ],
        answerIndex: 1,
        explanation:
          '로그-우도 ℓ(λ) = -nλ + (Σxᵢ)ln(λ) - Σln(xᵢ!) 를 λ로 미분해 0으로 놓으면 -n + (Σxᵢ)/λ = 0 ⇒ λ̂_MLE = (Σxᵢ)/n = x̄ 입니다.',
      },
      {
        question: '실제로는 아무런 효과도 없는 20개의 독립적인 A/B 테스트 변형을 각각 유의수준 α = 0.05로 검정할 때, 최소 1개 이상에서 잘못된 "통계적 유의(p < 0.05)"가 나올 확률(FWER)은 약 얼마인가?',
        options: ['약 5%', '약 20%', '약 64%', '약 95%'],
        answerIndex: 2,
        explanation:
          '20개 모두 정상적으로 통과(기각 안 됨)할 확률이 (1 - 0.05)²⁰ = 0.95²⁰ ≈ 0.3585 이므로, 최소 1개 이상에서 제1종 오류가 발생할 확률은 1 - 0.3585 ≈ 0.6415 (약 64.2%)입니다. 이것이 다중 검정 보정(Bonferroni 등)이 필수인 이유입니다.',
      },
    ],
    resources: [
      {
        label: 'StatQuest — Maximum Likelihood (MLE), p-values & t-tests 영상 강의',
        url: 'https://statquest.org/video-index/',
        type: 'video',
      },
      {
        label: 'MIT OCW 18.05 — MLE & Null Hypothesis Significance Testing (NHST)',
        url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
        type: 'doc',
      },
      {
        label: 'Khan Academy — Significance Tests (Hypothesis Testing)',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        type: 'video',
      },
    ],
  },
};
