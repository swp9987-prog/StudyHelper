import { TopicStudyGuide } from '../../types';

export const EECS370_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 370 · Computer Organization =====================
  'um-370-1': {
    summary:
      '컴퓨터 구조(EECS 370)의 출발점은 "모든 데이터와 기계어 명령어가 결국 0과 1의 비트열"이라는 사실을 정확히 다루는 것입니다. 2의 보수 정수 표현, 부호 확장(Sign Extension), 그리고 IEEE 754 부동소수점 규격은 하드웨어 산술 연산과 미묘한 C 버그의 근원을 설명해 줍니다. 특히 UMich EECS 370 Project 1(P1A: LC-2K 어셈블러, P1S: LC-2K 명령어 시뮬레이터, P1M: 곱셈 어셈블리)에서는 Word-Addressed 32비트 ISA인 LC-2K의 8개 명령어를 비트 단위로 인코딩·디코딩하고 실행하는 역량이 필수입니다.',
    sections: [
      {
        heading: '1. 2의 보수(Two’s Complement), 부호 확장(Sign Extension)과 오버플로',
        body: [
          '현대의 거의 모든 CPU는 부호 있는 정수를 **2의 보수(Two’s Complement)**로 표현합니다. n비트 2의 보수에서 최상위 비트(MSB, 비트 n−1)는 음의 가중치 `-2^(n-1)`을 가지며, 나머지 비트는 양의 가중치 `2^i`를 가집니다. 이 표현의 결정적 장점은 0이 유일하게 하나(`000…0`)만 존재하고, 덧셈과 뺄셈을 부호 없는 정수와 완전히 동일한 단일 가산기(Adder) 회로로 처리할 수 있다는 것입니다.',
          '음수 `-x`를 구할 때는 모든 비트를 반전한 뒤 1을 더합니다(`~x + 1`). n비트 2의 보수의 표현 범위는 `[-2^(n-1), 2^(n-1) - 1]`로 비대칭적입니다(예: 16비트는 `[-32768, 32767]`, 32비트는 `[-2147483648, 2147483647]`). 따라서 가장 작은 음수(`-2^(n-1)`)에 단항 마이너스를 취하면 양수 표현 범위를 넘어 자기 자신으로 되돌아오는 특이점이 존재합니다.',
          '작은 비트 폭의 부호 있는 정수를 더 큰 비트 폭으로 옮길 때(예: LC-2K I-type의 16비트 `offsetField`를 32비트 `int`로 변환하는 `convertNum()`)는 반드시 최상위 부호 비트를 상위 비트로 복제하는 **부호 확장(Sign Extension)**을 해야 원래의 음수 값이 보존됩니다. 반대로 부호 없는 정수는 상위 비트를 0으로 채우는 Zero Extension을 합니다.',
        ],
        bullets: [
          'n비트 2의 보수 값 공식: `V = -b_{n-1} · 2^(n-1) + Σ(i=0..n-2) b_i · 2^i`',
          '표현 범위: Unsigned `[0, 2ⁿ - 1]`, 2’s Complement `[-2^(n-1), 2^(n-1) - 1]` (LC-2K 16-bit offset: `-32768 ~ 32767`)',
          '부호 있는 덧셈 오버플로 판별: **같은 부호**의 두 수를 더했는데 **반대 부호**의 결과가 나오면 오버플로 (`양+양=음` 또는 `음+음=양`); 서로 다른 부호의 덧셈은 절대 오버플로 불가',
          '하드웨어 오버플로 등가 조건: `Carry_in(MSB) ⊕ Carry_out(MSB) == 1` (Unsigned 오버플로는 단순히 `Carry_out(MSB) == 1`)',
          '부호 확장 공식(16→32비트): 비트 15가 1이면(`num & (1 << 15)`) 상위 16비트를 모두 1로 채움(`num -= (1 << 16)` 또는 `num |= 0xFFFF0000`)',
        ],
      },
      {
        heading: '2. IEEE 754 단정밀도(32-bit `float`) 부동소수점 표현',
        body: [
          '정수만으로는 아주 큰 수(우주 거리)나 아주 작은 실수(원자 크기)를 표현할 수 없어 과학적 표기법의 이진 버전인 **IEEE 754 부동소수점**을 사용합니다. 32비트 단정밀도(`float`)는 1비트 부호(S), 8비트 편향 지수(E, Bias = 127), 23비트 가수/소수부(M, Fraction)로 구성됩니다.',
          '일반적인 **정규화 수(Normalized Number, `1 ≤ E ≤ 254`)**에서는 이진 소수점 왼쪽이 항상 `1.`이 되도록 정규화하므로, 선두의 `1`을 실제 비트에 저장하지 않고 암묵적(Implicit Leading 1)으로 처리해 1비트 정밀도를 공짜로 얻습니다. 즉 값은 `(-1)^S × (1.M)₂ × 2^(E - 127)`입니다. 지수에 Bias(127)를 더해 부호 없는 정수로 저장하기 때문에, 양수 부동소수점 두 개는 정수 비교기만으로 대소를 바로 비교할 수 있습니다.',
          '지수 필드가 모두 0(`E = 0`)이거나 모두 1(`E = 255`)인 경우는 특수 값으로 예약되어 있습니다. `E = 0, M = 0`은 `±0.0`, `E = 0, M ≠ 0`은 0 근처의 급격한 언더플로를 부드럽게 메우는 **비정규화 수(Denormalized/Subnormal: `(-1)^S × 0.M × 2^(-126)`)**입니다. `E = 255, M = 0`은 `±∞`, `E = 255, M ≠ 0`은 `NaN`(Not a Number, 예: `0.0/0.0`, `sqrt(-1)`)을 나타냅니다.',
        ],
        bullets: [
          '32-bit `float` 구조: `[S: 1 bit (31)] [E: 8 bits (30..23), Bias=127] [M: 23 bits (22..0)]`',
          '64-bit `double` 구조: `[S: 1 bit] [E: 11 bits, Bias=1023] [M: 52 bits]`',
          '정규화 수(`0 < E < 255`): `(-1)^S × (1 + M / 2²³) × 2^(E - 127)`',
          '비정규화 수(`E = 0, M ≠ 0`): 암묵적 1이 **0**으로 바뀜! `(-1)^S × (0 + M / 2²³) × 2^(-126)` (지수가 -127이 아니라 **-126**임에 주의!)',
          '부동소수점 함정: `0.1`은 이진 무한 순환소수(`0.000110011…₂`)이므로 정확히 저장 불가하며, `(a + b) + c == a + (b + c)` 결합법칙도 성립하지 않음',
        ],
      },
      {
        heading: '3. LC-2K 명령어 집합 구조(ISA): Word-Addressed 메모리와 4가지 포맷',
        body: [
          'UMich EECS 370의 교육용 RISC 아키텍처인 **LC-2K(Little Computer 2000)**는 32비트 레지스터 8개(`reg0`~`reg7`)와 최대 65,536 워드의 메모리를 가집니다. x86이나 ARM과 달리 LC-2K 메모리는 **워드 주소 지정(Word-Addressed)** 방식이므로 주소 `0, 1, 2, …`가 각각 32비트(4바이트) 워드 하나를 가리키며, 다음 명령어 주소는 항상 `PC + 4`가 아닌 **`PC + 1`**입니다.',
          '레지스터 0번(`reg0`)은 하드웨어적으로 항상 값 `0`에 고정되어 있습니다(읽으면 0, 써도 무시됨). 덕분에 별도의 상수 로드 명령어 없이 `lw 0 1 label`(메모리 주소 `0 + label`에서 로드)이나 무조건 분기 `beq 0 0 target` 같은 우아한 패턴이 가능합니다.',
          '모든 LC-2K 명령어는 고정 길이 32비트이며 상위 7비트(31..25)는 항상 `0`, 비트 24..22의 3비트가 `opcode`(0~7)입니다. 피연산자 구성에 따라 R-type(`add`, `nor`), I-type(`lw`, `sw`, `beq`), J-type(`jalr`), O-type(`halt`, `noop`)의 4가지 포맷으로 깔끔하게 나뉩니다.',
        ],
        bullets: [
          'R-type (`add`=0, `nor`=1): `[31:25]=0 | [24:22]=op | [21:19]=regA | [18:16]=regB | [15:3]=0 | [2:0]=destReg`',
          'I-type (`lw`=2, `sw`=3, `beq`=4): `[31:25]=0 | [24:22]=op | [21:19]=regA | [18:16]=regB | [15:0]=offsetField (16-bit signed)`',
          'J-type (`jalr`=5): `[31:25]=0 | [24:22]=5 | [21:19]=regA | [18:16]=regB | [15:0]=0` (`regB ← PC+1; PC ← regA`)',
          'O-type (`halt`=6, `noop`=7): `[31:25]=0 | [24:22]=op | [21:0]=0`',
          '라벨 해석 규칙: `lw`/`sw`의 심볼릭 라벨은 **절대 주소(`labelAddr`)**가 들어가지만, `beq`의 심볼릭 라벨은 **PC-상대 오프셋(`labelAddr - (PC + 1)`)**이 들어감!',
        ],
      },
      {
        heading: '4. LC-2K 어셈블리 실전 기법: `nor` 비트 연산과 제어 흐름',
        body: [
          'LC-2K는 극도로 단순한 RISC ISA여서 `sub`(뺄셈), `and`, `or`, `not`, `shift`, `bne` 같은 명령어가 전혀 없습니다. 대신 `nor`(`~(A | B)`)가 논리적 완전(Functionally Complete) 게이트이므로 `add`와 `nor`만으로 모든 산술·논리 연산을 합성할 수 있습니다.',
          '예를 들어 비트 반전 `~A`는 `nor A A dest`로 1줄에 구현되며, 2의 보수 부정 `-A`는 `~A + 1`이므로 상수 `1`을 더해 2줄로 구현합니다. 왼쪽 1비트 시프트(`A << 1`)는 `add A A A`로 자기 자신을 두 번 더하면 됩니다(EECS 370 P1M 곱셈 프로그램의 핵심 트릭!).',
          '조건 분기 역시 `beq` 하나뿐이지만, 레지스터 두 개가 같지 않을 때 분기(`bne`)하려면 `beq A B skip` 바로 다음 줄에 무조건 분기 `beq 0 0 target`을 배치해 쉽게 구현합니다. 비트 마스크 검사(`if (x & mask)`)는 드모르간 법칙 `A & B = ~(~A | ~B)`을 `nor` 3번으로 계산한 뒤 `beq`로 0과 비교하면 됩니다.',
        ],
        bullets: [
          '비트 반전 (`~A`): `nor A A dest`',
          '논리 OR (`A | B`): `nor A B tmp` → `nor tmp tmp dest`',
          '논리 AND (`A & B`): `nor A A t1` → `nor B B t2` → `nor t1 t2 dest` (드모르간 법칙)',
          '뺄셈 (`A - B`): `nor B B tmp` → `add tmp one tmp` → `add A tmp dest` (`A + (~B + 1)`)',
          '왼쪽 시프트 (`A << 1`): `add A A A` (곱셈 P1M에서 비트마스크와 피승수를 매 반복마다 2배씩 키울 때 필수!)',
        ],
      },
    ],
    comparisonTable: {
      title: 'LC-2K 명령어 집합(ISA) 완전 레퍼런스 표 (EECS 370 P1~P3 필수 암기)',
      headers: ['명령어', 'Opcode (2진/10진)', '포맷', '동작 의미 (RTL)', '라벨 오프셋 해석'],
      rows: [
        ['`add A B dest`', '`000` (0)', 'R-type', '`reg[dest] = reg[A] + reg[B]`', '해당 없음'],
        ['`nor A B dest`', '`001` (1)', 'R-type', '`reg[dest] = ~(reg[A] | reg[B])`', '해당 없음'],
        ['`lw A B off`', '`010` (2)', 'I-type', '`reg[B] = mem[reg[A] + off]`', '절대 주소 (`labelAddr`)'],
        ['`sw A B off`', '`011` (3)', 'I-type', '`mem[reg[A] + off] = reg[B]`', '절대 주소 (`labelAddr`)'],
        ['`beq A B off`', '`100` (4)', 'I-type', '`if (reg[A] == reg[B]) PC = PC + 1 + off`', 'PC-상대 (`labelAddr - (PC + 1)`)'],
        ['`jalr A B`', '`101` (5)', 'J-type', '`reg[B] = PC + 1; PC = reg[A]`', '해당 없음 (레지스터 점프)'],
        ['`halt` / `noop`', '`110` (6) / `111` (7)', 'O-type', '시뮬레이터 종료(`PC+1` 후 정지) / 아무 작업 안 함', '해당 없음'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 십진수 `-13.625`를 IEEE 754 32비트 부동소수점(2진수 & 16진수)으로 변환',
        problem:
          '실수 `-13.625`를 IEEE 754 단정밀도(32비트 `float`) 형식으로 변환하고, Sign(1b), Exponent(8b), Mantissa(23b) 및 최종 16진수 표현을 구하시오.',
        steps: [
          '1단계 (부호 비트 S): 음수이므로 `S = 1`입니다.',
          '2단계 (절댓값 2진수 변환): 정수부 `13 = 8 + 4 + 1 = 1101₂`, 소수부 `0.625 = 0.5 + 0.125 = 2⁻¹ + 2⁻³ = .101₂`. 합치면 `13.625 = 1101.101₂`입니다.',
          '3단계 (정규화): 소수점을 왼쪽으로 3칸 이동해 `1.xxxxx × 2^e` 형태로 만들면 `1.101101₂ × 2³`이므로 실제 지수 `e = 3`입니다.',
          '4단계 (편향 지수 E & 가수 M): Bias = 127을 더하면 `E = 3 + 127 = 130 = 128 + 2 = 10000010₂`. 가수 M은 선두 암묵적 `1.`을 제외한 소수부 `101101` 뒤에 0을 채워 23비트로 만듭니다: `10110100000000000000000₂`.',
          '5단계 (32비트 조합 및 16진수 변환): `1 | 10000010 | 10110100000000000000000`을 4비트씩 끊으면 `1100 0001 0101 1010 0000 0000 0000 0000` = `0xC15A0000`입니다.',
        ],
        answer: 'S=1, E=10000010₂(130), M=10110100…0₂ → 최종 16진수 `0xC15A0000`.',
      },
      {
        title: '예제 2: LC-2K 어셈블리 명령어(`lw` 및 음수 오프셋 `beq`) 수동 기계어 인코딩',
        problem:
          '다음 LC-2K 프로그램에서 주소 0의 `lw 0 1 five`와 주소 3의 `beq 0 0 start`를 32비트 기계어(16진수 및 10진수)로 인코딩하시오.\n(주소 0: `lw 0 1 five`, 주소 1: `start add 1 2 1`, 주소 2: `add 1 3 1`, 주소 3: `beq 0 0 start`, 주소 4: `halt`, 주소 5: `five .fill 5`)',
        steps: [
          '1단계 (주소 0 `lw 0 1 five` 필드 분리): `lw`는 I-type(opcode=`010`=2), `regA=0`, `regB=1`. `lw`에서 심볼릭 라벨 `five`는 **절대 주소** 5를 그대로 오프셋으로 사용합니다.',
          '2단계 (주소 0 비트 조합): `(2 << 22) | (0 << 19) | (1 << 16) | (5 & 0xFFFF)` = `0x00800000 | 0x00010000 | 0x00000005` = `0x00810005` = `8,388,608 + 65,536 + 5 = 8,454,149`.',
          '3단계 (주소 3 `beq 0 0 start` PC-상대 오프셋 계산): `beq`의 라벨 `start`(주소 1)는 `offset = targetAddr - (PC + 1) = 1 - (3 + 1) = -3`입니다.',
          '4단계 (음수 -3의 16비트 2의 보수 마스킹): `-3`의 16비트 2의 보수는 `65536 - 3 = 65533 = 0xFFFD`입니다. 반드시 `(-3) & 0xFFFF`로 하위 16비트만 남겨야 상위 비트를 덮어쓰지 않습니다!',
          '5단계 (주소 3 비트 조합): `beq` opcode=`100`(4), `regA=0`, `regB=0` ⇒ `(4 << 22) | 0xFFFD` = `0x0100FFFD` = `16,777,216 + 65,533 = 16,842,749`.',
        ],
        answer: '주소 0 (`lw 0 1 five`): `0x00810005` (8454149), 주소 3 (`beq 0 0 start`): `0x0100FFFD` (16842749).',
      },
    ],
    codeExample: {
      title: 'EECS 370 P1A/P1S 핵심 C 코드: 16→32비트 부호 확장(`convertNum`) & I-Type 인코더/디코더',
      language: 'c',
      code: `#include <stdio.h>
#include <stdlib.h>

// EECS 370 P1S 필수 함수: 16비트 2의 보수를 32비트 signed int로 부호 확장
int convertNum(int num) {
    if (num & (1 << 15)) { // 비트 15(부호 비트)가 1이면 음수!
        num -= (1 << 16);  // 상위 16비트를 모두 1로 확장 (num |= 0xFFFF0000 과 동일)
    }
    return num;
}

// EECS 370 P1A: I-type 명령어 인코딩 (lw=2, sw=3, beq=4)
int encodeIType(int opcode, int regA, int regB, int offset) {
    if (offset < -32768 || offset > 32767) {
        fprintf(stderr, "Error: offset %d out of 16-bit signed range\\n", offset);
        exit(1);
    }
    // 핵심! 음수 offset은 반드시 & 0xFFFF로 마스킹해야 opcode/reg 비트가 안 깨짐
    return (opcode << 22) | (regA << 19) | (regB << 16) | (offset & 0xFFFF);
}

// EECS 370 P1S: 32비트 기계어 명령어 필드 추출
void decodeAndPrint(int instr) {
    int opcode  = (instr >> 22) & 0x7;
    int regA    = (instr >> 19) & 0x7;
    int regB    = (instr >> 16) & 0x7;
    int destReg = instr & 0x7;
    int offset  = convertNum(instr & 0xFFFF);
    printf("op=%d regA=%d regB=%d dest=%d offset=%d\\n",
           opcode, regA, regB, destReg, offset);
}

int main(void) {
    int lwInstr  = encodeIType(2, 0, 1, 5);   // lw 0 1 5  -> 0x00810005
    int beqInstr = encodeIType(4, 0, 0, -3);  // beq 0 0 -3 -> 0x0100FFFD
    printf("lw = 0x%08X (%d)\\n", lwInstr, lwInstr);
    printf("beq = 0x%08X (%d)\\n", beqInstr, beqInstr);
    decodeAndPrint(beqInstr);
    return 0;
}`,
      walkthrough: [
        '`convertNum`은 16비트 오프셋의 최상위 비트(`1 << 15 = 32768`)가 1일 때 `65536`을 빼 정확한 음수 32비트 정수로 복원합니다(예: `0xFFFD = 65533` → `65533 - 65536 = -3`).',
        '`encodeIType`에서 `-32768 <= offset <= 32767` 범위 검증은 P1A Autograder가 요구하는 에러 종료(`exit(1)`) 조건 중 하나입니다.',
        '`(offset & 0xFFFF)` 비트 마스킹을 빼먹으면 `-3` (`0xFFFFFFFD`)과 비트 OR 연산 시 상위 비트 전체가 `1`로 덮어씌워져 opcode가 `7(noop)`으로 망가집니다.',
        '디코딩 시 `(instr >> 22) & 0x7`처럼 시프트 후 반드시 `& 0x7`(3비트 마스크)를 적용해야 산술 우측 시프트(arithmetic right shift)로 인한 부호 비트 오염을 막을 수 있습니다.',
      ],
    },
    pitfalls: [
      'P1A 음수 `offset` 마스킹 누락: `(opcode << 22) | offset`처럼 `& 0xFFFF` 없이 음수를 OR하면 상위 16비트가 `0xFFFF`로 뒤덮여 완전히 엉뚱한 기계어가 생성됩니다.',
      '`lw`/`sw`와 `beq`의 라벨 해석 혼동: `lw 0 1 label`은 `label`의 **절대 주소**를 넣고, `beq 1 2 label`은 **`label - (PC + 1)`**을 넣습니다. 단, `beq 1 2 -3`처럼 라벨이 아닌 숫자 리터럴이 주어지면 `-3`을 그대로 인코딩합니다.',
      'P1S에서 `jalr A B` 실행 시 `regA == regB`인 엣지 케이스: `reg[regB] = PC + 1`을 먼저 덮어쓰면 `PC = reg[regA]`가 원래 점프 주소가 아닌 `PC + 1`로 뛰는 버그가 발생합니다! 반드시 임시 변수 `int target = reg[regA];`에 먼저 저장한 뒤 `reg[regB] = PC + 1; PC = target;` 순서로 실행하세요.',
      'IEEE 754 비정규화 수(Subnormal) 지수 실수: `E = 0`일 때 지수는 `0 - 127 = -127`이 아니라 **`-126`**입니다(`E = 1`인 최소 정규화 수 `1.0 × 2^(-126)`과 자연스럽게 이어지기 위함).',
    ],
    practiceTask:
      'LC-2K 어셈블리에서 `reg1`과 `reg2`에 임의의 32비트 정수가 들어있고, 메모리에 `one .fill 1`이 정의되어 있다고 하자. `reg3 = reg1 - reg2`와 `reg4 = reg1 & reg2`를 각각 계산하는 최소 길이의 LC-2K 어셈블리 코드를 작성하고 각 줄의 역할을 설명하시오.',
    practiceHint:
      '2의 보수 뺄셈은 `A - B = A + (~B + 1)`이며, 비트 AND는 드모르간 법칙 `A & B = ~(~A | ~B)`을 활용하세요.',
    practiceSolution:
      '1) `reg3 = reg1 - reg2` (4줄):\n```\nlw  0 5 one      # reg5 = 1\nnor 2 2 3        # reg3 = ~reg2\nadd 3 5 3        # reg3 = ~reg2 + 1 = -reg2\nadd 1 3 3        # reg3 = reg1 + (-reg2) = reg1 - reg2\n```\n2) `reg4 = reg1 & reg2` (3줄):\n```\nnor 1 1 5        # reg5 = ~reg1\nnor 2 2 6        # reg6 = ~reg2\nnor 5 6 4        # reg4 = ~(~reg1 | ~reg2) = reg1 & reg2\n```',
    quizzes: [
      {
        question: '8비트 2의 보수로 표현된 두 수 `A = 0110 0100₂ (+100)`와 `B = 0100 0000₂ (+64)`를 더했을 때의 결과 비트열과 오버플로 여부로 올바른 것은?',
        options: [
          '`1010 0100₂`, 오버플로 발생 (양수 + 양수 = 음수)',
          '`1010 0100₂`, 오버플로 없음',
          '`0010 0100₂`, 오버플로 발생',
          '`1010 0100₂`, Unsigned 오버플로 발생',
        ],
        answerIndex: 0,
        explanation:
          '`100 + 64 = 164`는 8비트 부호 있는 범위 `[-128, 127]`을 초과합니다. 이진 합은 `1010 0100₂`(= 2의 보수로 -92)이며 양수+양수=음수가 되었으므로 Signed 오버플로가 발생했습니다(Carry-out은 0이므로 Unsigned 오버플로는 아님).',
      },
      {
        question: 'IEEE 754 32비트 단정밀도 부동소수점 `0x3F000000`이 나타내는 십진수 값은?',
        options: ['0.25', '0.5', '1.0', '-0.5'],
        answerIndex: 1,
        explanation:
          '`0x3F000000 = 0 | 01111110 | 000…0₂`. `S = 0`(양수), `E = 126`이므로 지수는 `126 - 127 = -1`, `M = 0`이므로 `(+1) × 1.0 × 2⁻¹ = 0.5`입니다.',
      },
      {
        question: 'LC-2K 프로그램에서 주소 10에 위치한 `beq 1 2 loop` 명령어가 주소 6에 위치한 `loop` 라벨로 분기하려 할 때, 기계어의 16비트 `offsetField`에 들어갈 부호 있는 정수 값은?',
        options: ['-4', '-5', '6', '5'],
        answerIndex: 1,
        explanation:
          '`beq`는 PC가 이미 `PC + 1`(= 11)로 증가한 상태에서 `offset`을 더하므로 `offset = targetAddr - (PC + 1) = 6 - (10 + 1) = -5`입니다.',
      },
      {
        question: 'LC-2K에서 `jalr 1 1` 명령어 실행 직전 `PC = 5`, `reg1 = 20`이었다면, 올바른 시뮬레이터가 이 명령어를 실행한 직후의 상태는?',
        options: [
          '`PC = 6, reg1 = 6`',
          '`PC = 20, reg1 = 6`',
          '`PC = 20, reg1 = 20`',
          '`PC = 21, reg1 = 5`',
        ],
        answerIndex: 1,
        explanation:
          '`jalr`의 하드웨어 동작은 원래 `regA` 값(= 20)을 다음 PC로 저장함과 동시에 `PC + 1`(= 6)을 `regB`에 기록합니다. 따라서 `regA == regB`일 때도 점프 목적지는 변경 전 `reg1`인 20, 새 `reg1` 값은 6입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트 (LC-2K Spec & 프로젝트)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'Float Exposed — IEEE 754 부동소수점 인터랙티브 비트 탐색기',
        url: 'https://float.exposed/',
        type: 'interactive',
      },
      {
        label: 'Godbolt Compiler Explorer (C → 어셈블리 즉시 비교)',
        url: 'https://godbolt.org/',
        type: 'interactive',
      },
    ],
  },

  'um-370-2': {
    summary:
      '대규모 소프트웨어는 수십 개의 소스 파일로 나뉘어 개별 어셈블(컴파일)된 뒤, 링커(Linker)가 하나의 실행 파일로 결합합니다. 이 과정에서 어셈블러가 생성하는 오브젝트 파일(`.obj`)의 4대 섹션(Text, Data, Symbol Table, Relocation Table)과 링커의 심볼 해석·주소 재배치 원리는 EECS 370 Project 2(P2A: 어셈블러 확장 + 재귀 조합 어셈블리, P2L: LC-2K 링커 구현)의 핵심입니다. 더불어 여러 함수와 재귀 호출이 단 8개의 레지스터를 충돌 없이 공유하게 만드는 호출 규약(Calling Convention)과 스택 프레임 설계를 완벽히 마스터해야 합니다.',
    sections: [
      {
        heading: '1. 2-Pass 어셈블러와 오브젝트 파일(`.obj`) 4개 섹션',
        body: [
          '어셈블리 코드에는 명령어가 정의되기 전에 뒤에 나오는 라벨을 참조하는 전방 참조(Forward Reference, 예: 0번 줄에서 10번 줄의 `done` 라벨로 분기)가 흔합니다. 따라서 어셈블러는 소스를 두 번 읽는 **2-Pass 구조**로 동작합니다. Pass 1에서는 모든 라벨의 주소를 수집해 심볼 테이블을 만들고, Pass 2에서는 수집한 주소를 대입해 최종 기계어를 생성합니다.',
          '단일 파일 어셈블러(P1A)와 달리, 다중 파일 분할 컴파일을 지원하는 P2A 어셈블러는 외부 파일에 정의된 **글로벌 라벨(LC-2K 규칙: 대문자로 시작, 예: `Sub`, `GlobalVar`)**을 아직 알 수 없으므로 실행 파일 대신 **오브젝트 파일(`.obj`)**을 출력합니다. 반면 **로컬 라벨(소문자로 시작, 예: `loop`, `five`)**은 현재 파일 내부에서만 유효하며 다른 파일의 같은 이름 로컬 라벨과 충돌하지 않습니다.',
          'LC-2K 오브젝트 파일은 헤더(Text 크기, Data 크기, 심볼 테이블 엔트리 수, 재배치 테이블 엔트리 수)와 4개의 본문 섹션으로 이루어집니다: (1) **Text** (명령어 기계어), (2) **Data** (`.fill` 초기 데이터), (3) **Symbol Table** (외부에 공개하는 정의된 글로벌 라벨 `T`/`D`와 외부에서 가져와야 할 미정의 글로벌 라벨 `U`), (4) **Relocation Table** (링킹 시 주소가 바뀔 때 수정해야 할 `lw`/`sw`/`.fill` 명령어 위치와 대상 라벨 목록).',
        ],
        bullets: [
          'LC-2K 라벨 가시성 규칙: 대문자 시작(`A-Z`) = **Global**, 소문자 시작(`a-z`) = **Local** (단, `Stack`은 링커가 정의하므로 유저 코드에서 정의 불가!)',
          'Symbol Table 태그 3종: `T`(Text 섹션 내 정의된 글로벌), `D`(Data 섹션 내 정의된 글로벌), `U`(현재 파일에 미정의되어 외부 참조하는 글로벌)',
          'Relocation Table 기록 대상: **`lw`, `sw`, `.fill`**이 심볼릭 라벨(로컬·글로벌 무관!)을 참조할 때만 기록. 숫자를 직접 쓴 경우나 `beq`는 재배치 불필요!',
          '미정의 글로벌 라벨 임시 인코딩: Pass 2에서 `U` 라벨을 만나면 주소 대신 임시로 **`0`**을 넣고 Relocation Table에 등록해 링커에게 맡김',
        ],
      },
      {
        heading: '2. 링커(Linker)의 동작 원리: 병합, 심볼 해석 & 주소 재배치 (P2L)',
        body: [
          '링커는 여러 오브젝트 파일(`file0.obj`, `file1.obj`, …)을 입력받아 하나의 최종 실행 파일(`.mc`)로 묶습니다. 링커는 메모리 레이아웃을 **모든 파일의 Text 섹션을 앞쪽에 순서대로 이어 붙인 뒤, 그 뒤에 모든 파일의 Data 섹션을 순서대로 이어 붙이는 구조**로 배치합니다: `[T₀ | T₁ | … | D₀ | D₁ | …]`. 그리고 전체 메모리의 맨 끝 주소(`Σ textSize + Σ dataSize`)를 특수 글로벌 라벨 **`Stack`**의 주소로 자동 정의합니다.',
          '레이아웃이 확정되면 각 파일 i에 대해 `textStart[i]`와 `dataStart[i]`가 결정됩니다. 이제 **심볼 해석(Symbol Resolution)** 단계에서 모든 파일의 심볼 테이블을 합쳐 글로벌 심볼의 최종 절대 주소(`textStart[i] + offset` 또는 `dataStart[i] + offset`)를 계산합니다. 같은 글로벌 라벨이 2개 이상의 파일에서 정의되면 Duplicate Definition 에러, 어떤 파일에서도 정의되지 않은 `U` 라벨(`Stack` 제외)이 있으면 Undefined Symbol 에러로 종료합니다.',
          '마지막 **재배치(Relocation)** 단계에서는 각 파일의 Relocation Table 엔트리를 순회하며 해당 명령어(`lw`/`sw`) 또는 `.fill`의 주소 필드를 수정합니다. 핵심 공식은 **로컬 라벨과 글로벌 라벨을 구분**해 처리하는 것입니다: 로컬 라벨은 이미 파일 내부 오프셋이 들어 있으므로 해당 파일의 섹션 이동량(원래 Text에 있던 라벨이면 `+ textStart[i]`, 원래 Data에 있던 라벨이면 `+ dataStart[i] - textSize[i]`)만큼 더해 보정하고, 글로벌 라벨은 기존 임시 오프셋을 지우고 심볼 테이블에서 찾은 최종 글로벌 주소를 대입합니다!',
        ],
        bullets: [
          '최종 메모리 배치: `textStart[i] = Σ(k<i) textSize[k]`, `dataStart[i] = totalTextSize + Σ(k<i) dataSize[k]`, `Stack = totalTextSize + totalDataSize`',
          '로컬 라벨 재배치(파일 i): 원래 오프셋 `oldAddr`가 `< textSize[i]`이면 Text 라벨 ⇒ `newAddr = oldAddr + textStart[i]`; `≥ textSize[i]`이면 Data 라벨 ⇒ `newAddr = (oldAddr - textSize[i]) + dataStart[i]`',
          '글로벌 라벨 재배치: 기존 오프셋에 들어있던 파일 내 주소를 제거하고(P2A에서 정의된 글로벌도 파일 내 주소가 들어있음에 주의!) 링커 글로벌 테이블의 최종 주소 `globalAddr`로 교체 (`lw`/`sw`는 하위 16비트, `.fill`은 32비트 전체!)',
          '왜 `beq`는 재배치하지 않는가? 같은 파일 내부 Text 섹션 전체가 통째로 평행 이동하므로 PC-상대 거리 `target - (PC + 1)`은 불변이기 때문! (외부 파일 글로벌 라벨로의 `beq`는 LC-2K에서 금지)',
        ],
      },
      {
        heading: '3. 호출 규약(Calling Convention): Caller-Saved vs Callee-Saved',
        body: [
          '함수가 다른 함수(또는 재귀적으로 자기 자신)를 호출할 때 두 함수가 같은 레지스터(`reg1`~`reg7`)를 사용하면 호출자(Caller)가 보관하던 중간 계산 값이 피호출자(Callee)에 의해 덮어써집니다. 이를 방지하기 위해 모든 함수가 따르는 약속이 **호출 규약(Calling Convention)**입니다.',
          '레지스터 보존 책임을 누구에게 맡길지에 따라 두 전략이 공존합니다. **Caller-Saved** 레지스터는 호출자(Caller)가 함수 호출(`jalr`) 직전에 필요하면 스스로 스택에 백업하고 복귀 후 복원하므로, 피호출자(Callee)는 이 레지스터를 자유롭게 덮어써도 됩니다(반환값이나 인자 전달에 적합). 반대로 **Callee-Saved** 레지스터는 피호출자(Callee)가 함수 진입 시 스택에 저장하고 리턴 직전에 원래 값으로 복구할 책임이 있으므로, 호출자는 호출 전후로 값이 보존됨을 믿고 쓸 수 있습니다.',
          'UMich EECS 370 LC-2K 표준 규약(P2A 조합 함수)에서는 `reg0`(항상 0), `reg1`~`reg3`(인자 전달 및 반환값 등 Caller-Saved 성격), `reg4`(함수 주소 / 임시), `reg5`(스택 포인터 SP — Callee가 원상 복구), `reg6`(임시), `reg7`(리턴 주소 RA — `jalr 4 7`이 덮어쓰므로 중첩 호출 시 반드시 스택에 백업!) 등으로 역할을 엄격히 분담합니다.',
        ],
        bullets: [
          'Caller-Saved (휘발성): Caller가 호출 전 push / 호출 후 pop. Callee가 해당 레지스터를 안 쓰면 불필요한 저장이 생길 수 있으나, Caller가 호출 후 그 값이 필요 없으면 저장 생략 가능!',
          'Callee-Saved (비휘발성): Callee가 프롤로그에서 push / 에필로그에서 pop. 루프 안에서 여러 번 함수를 호출할 때 Caller가 매번 백업하지 않아도 되어 유리',
          '리턴 주소(`reg7`) 규칙: `jalr 4 7`은 `reg7 ← PC + 1`을 덮어쓰므로, 다른 함수를 호출하는 비단말 함수(Non-leaf Function)는 반드시 `reg7`을 스택에 저장했다가 복귀 직전 pop 후 `jalr 7 6`으로 리턴!',
          '스택 포인터(`reg5`) 불변식: 함수 진입 시점의 `reg5` 값과 함수 리턴 시점의 `reg5` 값은 반드시 정확히 일치해야 함(Stack Balance)',
        ],
      },
      {
        heading: '4. 스택 프레임(Stack Frame) 레이아웃과 재귀 호출 (`comb(n, r)`)',
        body: [
          '함수 호출이 중첩되거나 재귀 함수가 자기 자신을 여러 번 호출할 때(예: P2A의 이항 계수 `C(n, r) = C(n-1, r) + C(n-1, r-1)`), 호출마다 독립적인 지역 변수·인자·리턴 주소 공간이 필요합니다. 이를 LIFO 구조로 관리하는 메모리 영역이 **호출 스택(Call Stack)**이며, 함수 호출 1회당 할당되는 구역을 **스택 프레임(Stack Frame / Activation Record)**이라 합니다.',
          'LC-2K에서는 통상 `Stack` 라벨 주소에서 시작해 **위쪽(높은 주소 방향, `SP += 1`)**으로 스택이 자랍니다(반면 x86/ARM은 높은 주소에서 낮은 주소로 자람). `sw 5 reg 0; add 5 5 one`이 Push, `add 5 5 neg1; lw 5 reg 0`이 Pop입니다.',
          '재귀 함수 `comb(n, r)`을 실행할 때 첫 번째 재귀 호출 `comb(n-1, r)`을 다녀오면 `reg1(n)`, `reg2(r)` 및 첫 호출의 반환값 `reg3`를 두 번째 호출 `comb(n-1, r-1)` 이후까지 살려야 합니다. 따라서 호출 전 `reg7`(리턴 주소), `reg1`, `reg2`를 스택에 push해 두었다가, 첫 호출 결과(`reg3`)까지 스택에 push한 뒤 두 번째 호출을 수행하고, 돌아온 뒤 첫 결과를 pop해 합산하는 체계적인 프레임 관리를 수행합니다.',
        ],
        bullets: [
          'LC-2K Push (`regX`): `sw 5 X 0` → `add 5 5 one` (`SP`가 다음 빈 슬롯을 가리키는 Empty Ascending 스택)',
          'LC-2K Pop (`regX`): `add 5 5 neg1` → `lw 5 X 0` (Push와 정확히 역순!)',
          '프롤로그(Prologue): 함수 진입 시 리턴 주소(`reg7`)와 보존할 레지스터들을 스택에 push',
          '에필로그(Epilogue): 반환값을 약속된 레지스터(`reg3`)에 넣고, 저장했던 레지스터들과 `reg7`을 역순 pop한 뒤 `jalr 7 6`으로 복귀',
        ],
      },
    ],
    comparisonTable: {
      title: 'LC-2K 링커(P2L) 심볼 및 재배치 규칙 요약표',
      headers: ['항목 / 상황', 'Symbol Table 기록', 'Relocation Table 기록', 'P2A 임시 오프셋', 'P2L 최종 주소 계산'],
      rows: [
        ['정의된 로컬 라벨 (`lw`/`sw`/`.fill`)', '기록 안 함', '기록함', '파일 내 주소 `old`', 'Text면 `old + T_i`, Data면 `old - tSize_i + D_i`'],
        ['정의된 글로벌 라벨 (`lw`/`sw`/`.fill`)', '기록 (`T` 또는 `D`)', '기록함', '파일 내 주소 `old`', '기존 `old` 제거 후 글로벌 최종 주소 대입'],
        ['미정의 글로벌 라벨 (`lw`/`sw`/`.fill`)', '기록 (`U`)', '기록함', '`0`', '글로벌 최종 주소 대입 (`Stack` 포함)'],
        ['`beq` + 같은 파일 로컬/글로벌 라벨', '글로벌 정의면 `T`', '**기록 안 함**', '`target - (PC + 1)`', '수정 없음 (PC-상대 오프셋 불변!)'],
        ['`lw`/`sw`/`.fill` + 숫자 리터럴', '기록 안 함', '**기록 안 함**', '숫자 그대로', '수정 없음'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 두 개의 LC-2K 오브젝트 파일(`file0.obj`, `file1.obj`) 링킹 트레이스',
        problem:
          '`file0.obj`(Text=3, Data=2)와 `file1.obj`(Text=4, Data=1)를 링킹한다.\n- `file0`: Text[0]=`lw 0 1 Sub`, Text[1]=`lw 0 2 localD`, Data[0](파일내 주소 3)=`localD .fill 10`, Data[1](주소 4)=`.fill Sub`. Symbol: `(Sub, U, 0)`. Reloc: `(0, lw, Sub)`, `(1, lw, localD)`, `(1, .fill, Sub)` (Data 오프셋 1).\n- `file1`: Text[2]=`Sub add 1 2 3`, Data[0](파일내 주소 4)=`Val .fill 99`. Symbol: `(Sub, T, 2)`, `(Val, D, 0)`.\n최종 메모리 배치, `Stack` 주소, 및 `file0`의 세 재배치 항목 최종 주소를 구하시오.',
        steps: [
          '1단계 (섹션 시작 주소 계산): 전체 Text 크기 = `3 + 4 = 7`, 전체 Data 크기 = `2 + 1 = 3`입니다. 따라서 `T₀ = 0`, `T₁ = 3`, `D₀ = 7`, `D₁ = 7 + 2 = 9`, 그리고 `Stack = 7 + 3 = 10`입니다.',
          '2단계 (글로벌 심볼 테이블 확정): `Sub`는 `file1`의 Text 오프셋 2이므로 최종 주소 = `T₁ + 2 = 3 + 2 = 5`. `Val`은 `file1`의 Data 오프셋 0이므로 최종 주소 = `D₁ + 0 = 9 + 0 = 9`. `Stack = 10`.',
          '3단계 (`file0` Reloc #1 — `Text[0]: lw 0 1 Sub`): `Sub`는 미정의 글로벌 라벨이라 기존 오프셋이 `0`이었습니다. 최종 주소 `5`를 더해 오프셋을 `5`로 갱신합니다 (`lw 0 1 5`).',
          '4단계 (`file0` Reloc #2 — `Text[1]: lw 0 2 localD`): `localD`는 `file0`의 로컬 Data 라벨로 기존 오프셋이 `old = 3`(≥ `textSize[0]=3`)입니다. 새 주소 = `(3 - 3) + D₀ = 0 + 7 = 7`! 즉 이동량 `+ (D₀ - textSize[0]) = +4`를 더해 `lw 0 2 7`이 됩니다.',
          '5단계 (`file0` Reloc #3 — `Data[1]: .fill Sub`): 최종 메모리 주소 `D₀ + 1 = 8` 위치의 `.fill` 워드(기존 값 `0`)에 글로벌 `Sub`의 최종 주소 `5`를 기록합니다.',
        ],
        answer: 'T₀=0, T₁=3, D₀=7, D₁=9, Stack=10, Sub=5, Val=9. 재배치 결과: Text[0]→`lw 0 1 5`, Text[1]→`lw 0 2 7`, Mem[8]→`5`.',
      },
      {
        title: '예제 2: 재귀 함수 `sum(n) = n + sum(n-1)` 호출 시 스택 프레임 트레이스',
        problem:
          '초기 `SP(reg5) = 20`, `reg1(n) = 2`, `reg7(RA) = 100`으로 `sum(2)`를 호출했다. 각 호출이 프롤로그에서 `[reg7, reg1]` 순서로 2워드를 push하고 기저 `n == 0`에서 `reg3 = 0`을 반환할 때, 최대 스택 깊이와 메모리 `[20..25]`에 저장되는 내용을 추적하시오.',
        steps: [
          '1단계 (`sum(2)` 진입): `n = 2 ≠ 0`. 프롤로그에서 `mem[20] = 100 (RA)`, `mem[21] = 2 (n)`을 push하여 `SP = 22`. 이제 `reg1 ← 1`로 줄이고 `jalr`로 `sum(1)` 호출(복귀 주소 `RA_rec = 12`라 가정).',
          '2단계 (`sum(1)` 진입): `n = 1 ≠ 0`. 프롤로그에서 `mem[22] = 12 (RA)`, `mem[23] = 1 (n)`을 push하여 `SP = 24`. `reg1 ← 0`으로 줄이고 `sum(0)` 호출(`RA_rec = 12`).',
          '3단계 (`sum(0)` 기저 사례): `n = 0`이므로 추가 재귀 없이 `reg3 = 0` 설정 후 즉시 `jalr 7 6`으로 복귀! (또는 프롤로그에서 `mem[24]=12, mem[25]=0` push 후 바로 pop). 최대 사용 스택 주소는 23(기저 push 시 25)입니다.',
          '4단계 (`sum(1)` 복귀 & 합산): `SP`를 24→22로 pop하며 `reg1 = 1`, `reg7 = 12` 복구. `reg3 = reg3(0) + reg1(1) = 1` 계산 후 `jalr 7 6`으로 `sum(2)`로 복귀.',
          '5단계 (`sum(2)` 복귀 & 완료): `SP`를 22→20으로 pop하며 `reg1 = 2`, `reg7 = 100` 복구. `reg3 = reg3(1) + reg1(2) = 3` 계산 후 주소 100으로 복귀. 최종 `SP = 20`(원상 복구 완료!).',
        ],
        answer: '최종 반환값 `reg3 = 3`, 스택 내용 `mem[20..23] = [100, 2, 12, 1]`, 복귀 후 `SP = 20` 복원.',
      },
    ],
    codeExample: {
      title: 'EECS 370 P2A 스타일 LC-2K 재귀 함수 (`Sum(n) = n + Sum(n-1)`) 및 스택 프레임',
      language: 'asm',
      code: `        lw   0 1 nVal       # reg1 = n (첫 번째 인자)
        lw   0 5 stackAd    # reg5 = SP (Stack 시작 주소 초기화)
        lw   0 4 sumAd      # reg4 = Sum 함수 주소
        jalr 4 7            # Sum(n) 호출! reg7 = PC + 1
        halt                # 완료: reg3에 결과 저장됨

Sum     beq  1 0 base       # if (n == 0) goto base
        # --- Prologue: reg7(RA)와 reg1(현재 n)을 스택에 push ---
        lw   0 6 pos1       # reg6 = +1
        sw   5 7 0          # mem[SP] = reg7 (리턴 주소 저장)
        add  5 5 6          # SP++
        sw   5 1 0          # mem[SP] = reg1 (현재 n 저장)
        add  5 5 6          # SP++

        # --- Recursive Call: Sum(n - 1) ---
        lw   0 6 neg1       # reg6 = -1
        add  1 1 6          # reg1 = n - 1
        lw   0 4 sumAd      # reg4 = Sum 주소
        jalr 4 7            # 재귀 호출 -> 복귀 시 reg3 = Sum(n - 1)

        # --- Epilogue: 스택에서 역순 pop (reg1, reg7) 후 합산 & 리턴 ---
        lw   0 6 neg1       # reg6 = -1
        add  5 5 6          # SP--
        lw   5 1 0          # reg1 = 저장해 둔 n 복구
        add  5 5 6          # SP--
        lw   5 7 0          # reg7 = 저장해 둔 리턴 주소 복구
        add  3 3 1          # reg3 = Sum(n - 1) + n
        jalr 7 6            # Caller로 복귀! (reg6은 버리는 용도)

base    add  0 0 3          # reg3 = 0 (기저 사례 반환값)
        jalr 7 6            # Caller로 복귀

nVal    .fill 5
pos1    .fill 1
neg1    .fill -1
sumAd   .fill Sum
stackAd .fill Stack`,
      walkthrough: [
        '메인 코드에서 `lw 0 5 stackAd` (`stackAd .fill Stack`)로 링커가 자동 정의한 `Stack` 주소를 스택 포인터 `reg5`에 로드합니다.',
        '기저 사례(`n == 0`)는 다른 함수를 호출하지 않는 Leaf 경로이므로 불필요한 스택 push/pop 없이 곧바로 `reg3 = 0`을 설정하고 `jalr 7 6`으로 복귀합니다.',
        '비단말 경로에서는 `jalr 4 7`이 `reg7`을 덮어쓰고 인자 준비 시 `reg1`이 바뀌므로, 둘 다 스택에 push한 뒤 복귀 시 반드시 **역순(LIFO: `reg1` 먼저, 그다음 `reg7`)**으로 pop합니다.',
        '리턴 명령어 `jalr 7 6`은 `PC ← reg7`로 점프하면서 원치 않는 `PC + 1` 부작용을 버리기 위해 임시 레지스터 `reg6`(또는 `reg0`)에 저장합니다.',
      ],
    },
    pitfalls: [
      'P2L에서 정의된 글로벌 라벨 재배치 시 이중 덧셈 버그: `file0`에서 정의된 글로벌 라벨 `Foo`를 `file0` 자체가 `lw 0 1 Foo`로 참조할 때, P2A가 이미 `Foo`의 파일 내 오프셋(예: 5)을 기계어에 넣어 두었습니다. P2L에서 기존 오프셋을 마스킹(`& 0xFFFF0000`)으로 지우지 않고 최종 주소를 그냥 더하면 `5 + 최종주소`가 되어 오답이 납니다!',
      'P2A/P2L에서 `beq`에 글로벌 미정의 라벨 사용: `beq`는 파일 간 점프나 재배치를 지원하지 않으므로 미정의 글로벌 라벨을 `beq`에 쓰면 어셈블러가 에러(`exit(1)`)를 내야 합니다.',
      '재귀 함수에서 `reg7`(리턴 주소) 미보존: 중첩 호출 시 `jalr 4 7`이 기존 `reg7`을 덮어쓰기 때문에, 백업하지 않으면 첫 번째 `jalr 7 6` 복귀 시 자기 자신 바로 다음 줄로 무한 점프하는 무한 루프에 빠집니다.',
      'Push와 Pop 순서 불일치: `[reg7, reg1]` 순서로 push했다면 반드시 `[reg1, reg7]` 순서로 pop해야 하며, 함수 종료 시 `SP`가 진입 시와 달라지면 상위 호출자의 스택 프레임 전체가 어긋납니다.',
    ],
    practiceTask:
      '두 오브젝트 파일 `A.obj`(Text=5, Data=3)와 `B.obj`(Text=6, Data=4)를 링킹하려 한다. `B.obj`의 Data 섹션 오프셋 2에 글로벌 라벨 `Table`이 정의되어 있고, `A.obj`의 Text[2]에 `lw 0 1 Table`이, `B.obj`의 Text[4]에 `lw 0 2 localArr`(단, `localArr`는 `B.obj` 내부 주소 7에 위치한 로컬 Data 라벨)이 있다면, (1) `Stack`의 주소, (2) `Table`의 최종 주소, (3) `A.obj` Text[2]와 `B.obj` Text[4]의 재배치 후 최종 오프셋을 각각 구하시오.',
    practiceHint:
      '먼저 전체 Text 크기(`5 + 6 = 11`)를 구해 `T_A, T_B, D_A, D_B` 시작 주소를 적은 뒤, `localArr`의 파일 `B` 내 Data 오프셋(`7 - textSize_B`)을 계산하세요.',
    practiceSolution:
      '1) 섹션 시작 주소:\n- `totalText = 5 + 6 = 11`, `totalData = 3 + 4 = 7`.\n- `T_A = 0`, `T_B = 5`, `D_A = 11`, `D_B = 11 + 3 = 14`.\n- `Stack = 11 + 7 = 18`.\n2) `Table` 최종 주소: `B.obj`의 Data 오프셋 2 ⇒ `D_B + 2 = 14 + 2 = 16`.\n3) 재배치 후 오프셋:\n- `A.obj` Text[2] (`lw 0 1 Table`, 최종 주소 2): 글로벌 `Table`의 주소 **`16`** (`lw 0 1 16`).\n- `B.obj` Text[4] (`lw 0 2 localArr`, 최종 주소 `5 + 4 = 9`): `localArr`는 `B` 내부 주소 7 ≥ `textSize_B`(6)이므로 `B`의 Data 오프셋 `7 - 6 = 1`. 따라서 최종 주소 = `D_B + 1 = 14 + 1 = 15` (`lw 0 2 15`).',
    quizzes: [
      {
        question: 'LC-2K 어셈블러(P2A)가 오브젝트 파일의 Relocation Table에 반드시 기록해야 하는 명령어 조합은?',
        options: [
          '`beq`와 `jalr`만 기록한다.',
          '심볼릭 라벨을 사용하는 `lw`, `sw`, `.fill`을 기록한다(로컬·글로벌 라벨 모두 포함).',
          '글로벌 라벨을 사용하는 모든 명령어(`beq` 포함)만 기록하고 로컬 라벨은 제외한다.',
          '숫자 리터럴 오프셋을 사용하는 `lw`, `sw`만 기록한다.',
        ],
        answerIndex: 1,
        explanation:
          '로컬 라벨이라도 다른 오브젝트 파일과 합쳐지면 Text/Data 섹션의 시작 주소가 밀리므로 `lw`, `sw`, `.fill`의 절대 주소를 수정해야 합니다. 반면 `beq`는 같은 Text 섹션 내 상대 거리라 불변이고, 숫자 리터럴은 주소가 아니므로 제외됩니다.',
      },
      {
        question: '링커(P2L)가 두 파일 `f0.obj`(Text=10, Data=5)와 `f1.obj`(Text=8, Data=4)를 링킹할 때, `Stack` 라벨에 할당하는 최종 주소는?',
        options: ['15', '18', '23', '27'],
        answerIndex: 3,
        explanation:
          '최종 메모리는 `[T0(10) | T1(8) | D0(5) | D1(4)]` 총 27워드(주소 0~26)로 구성되며, `Stack`은 그 직후 빈 주소인 `10 + 8 + 5 + 4 = 27`입니다.',
      },
      {
        question: '함수 `foo()`가 내부에서 반복문으로 함수 `bar()`를 100번 호출한다. `foo()`가 루프 카운터 `i`를 저장할 레지스터로 가장 효율적인 선택은?',
        options: [
          'Caller-Saved 레지스터 — 매 반복 호출 전후로 `foo`가 스택에 백업한다.',
          'Callee-Saved 레지스터 — `foo` 진입 시 한 번만 백업하고, `bar`가 쓰더라도 복구해 줄 것을 보장받는다.',
          '`reg0` — 값이 절대 바뀌지 않는다.',
          '`reg7` — 호출 시 자동으로 보존된다.',
        ],
        answerIndex: 1,
        explanation:
          '루프 호출을 가로질러 살아있어야(live across calls) 하는 변수는 Callee-Saved 레지스터에 두면 `foo`가 루프마다 스택에 저장·복구할 필요가 없고, 만약 `bar`가 그 레지스터를 안 쓰면 아예 메모리 접근이 0회가 됩니다.',
      },
      {
        question: '왜 `beq` 명령어는 링킹 과정에서 파일의 Text 섹션이 주소 0에서 주소 100으로 이동해도 Relocation이 필요 없는가?',
        options: [
          '`beq`는 항상 절대 주소 0으로만 분기하기 때문이다.',
          '`beq`의 오프셋은 `target - (PC + 1)`인 PC-상대 주소이므로, 같은 파일의 Text 섹션이 통째로 +100 이동해도 `(target+100) - (PC+100+1)`은 변하지 않기 때문이다.',
          '어셈블러가 `beq`를 자동으로 `jalr`로 변환하기 때문이다.',
          'CPU 하드웨어가 `beq` 실행 시 자동으로 `textStart`를 더해 주기 때문이다.',
        ],
        answerIndex: 1,
        explanation:
          'PC-상대 주소 지정(PC-Relative Addressing) 덕분에 분기 명령어와 목표 라벨이 같은 양(+100)만큼 함께 평행 이동하면 두 주소의 차이는 정확히 상쇄되어 동일합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트 (P2A/P2L 명세)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'MIT 6.004 Computation Structures (스택 프레임 & 호출 규약)',
        url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
        type: 'video',
      },
      {
        label: 'Godbolt Compiler Explorer (함수 프롤로그/에필로그 스택 확인)',
        url: 'https://godbolt.org/',
        type: 'interactive',
      },
    ],
  },

  'um-370-3': {
    summary:
      '소프트웨어인 LC-2K 명령어가 실제 실리콘 칩 위에서 어떻게 전기로 실행되는지를 연결하는 단원입니다. 논리 게이트·멀티플렉서(MUX)·ALU 같은 조합 회로와, 클럭 에지에 상태를 저장하는 플립플롭(D-FF)·레지스터 같은 순차 회로의 타이밍 제약(Setup/Hold Time)을 이해한 뒤, 이를 조립해 단일 사이클(Single-Cycle) 및 멀티 사이클(Multi-Cycle) LC-2K 데이터패스와 제어 유닛을 설계합니다. 여기서 배우는 임계 경로(Critical Path)와 CPU 성능 방정식은 다음 단원 파이프라이닝의 직접적 토대가 됩니다.',
    sections: [
      {
        heading: '1. 조합 회로(Combinational Logic): 게이트, MUX, ALU와 임계 경로',
        body: [
          '**조합 회로(Combinational Logic)**는 내부 기억(상태)이 없어 현재 입력 값의 순수 함수로만 출력이 결정되는 회로입니다. AND/OR/NOT/NAND/NOR 기본 게이트를 조합해 멀티플렉서(MUX: 제어 신호로 여러 입력 중 하나 선택), 디코더(Decoder: k비트 주소를 2^k개 선택선으로 변환), 가산기(Full Adder / Ripple-Carry / Carry-Lookahead), 그리고 산술논리장치(ALU)를 구축합니다.',
          '실제 트랜지스터는 전압이 바뀌는 데 물리적 시간이 걸리므로 두 가지 핵심 지연 지표를 가집니다. **전파 지연(Propagation Delay, `t_pd`)**은 입력이 바뀐 뒤 출력이 최종 안정값에 도달할 때까지의 **최대** 지연(가장 긴 경로 = 임계 경로, Critical Path)이며, **오염 지연(Contamination Delay, `t_cd`)**은 입력 변화 후 출력이 조금이라도 흔들리기 시작할 때까지의 **최소** 지연(가장 짧은 경로)입니다.',
          '회로의 최대 동작 속도는 항상 가장 느린 경로(`t_pd`)가 결정합니다. 예를 들어 32비트 Ripple-Carry Adder는 최하위 비트(LSB)의 캐리가 최상위 비트(MSB)까지 32단계를 순차 전파해야 하므로 `t_pd`가 비트 폭에 선형 비례(`O(n)`)하는 반면, Carry-Lookahead Adder는 트리 구조로 `O(log n)`까지 단축합니다.',
        ],
        bullets: [
          '조합 회로 출력: `Y(t) = f(X(t))` (클럭 없음, 피드백 루프 없음)',
          'MUX (2^k : 1): k개의 선택(select) 비트로 2^k개 데이터 입력 중 1개를 출력 — 데이터패스에서 데이터 흐름 분기의 핵심 부품',
          '전파 지연 `t_pd` (최장 경로): 클럭 주기를 결정 (Setup Time 제약에 사용)',
          '오염 지연 `t_cd` (최단 경로): 이전 데이터 보호에 사용 (Hold Time 제약에 사용)',
        ],
      },
      {
        heading: '2. 순차 회로(Sequential Logic): D-Flip-Flop과 Setup/Hold 타이밍 제약',
        body: [
          '**순차 회로(Sequential Logic)**는 피드백 루프와 클럭 신호를 이용해 상태를 기억합니다. 현대 동기식 CPU의 기본 기억 소자는 **상승 에지 트리거 D-플립플롭(Rising-Edge-Triggered D-Flip-Flop)**으로, 클럭이 `0 → 1`로 올라가는 찰나에만 입력 `D`를 캡처해 출력 `Q`로 내보내고, 클럭 주기 나머지 시간 동안은 입력 `D`가 어떻게 흔들려도 `Q`를 단단히 고정합니다.',
          '플립플롭이 오류(Metastability) 없이 값을 안정적으로 캡처하려면 클럭 상승 에지 전후로 두 가지 타이밍 규약을 반드시 지켜야 합니다. 첫째, **Setup Time (`t_setup`)**은 클럭 에지 **직전**에 입력 `D`가 미리 안정되어 있어야 하는 최소 시간입니다. 이를 어기지 않으려면 클럭 주기 `T_clk`가 `t_clk-to-q + t_pd(comb) + t_setup` 이상이어야 합니다.',
          '둘째, **Hold Time (`t_hold`)**은 클럭 에지 **직후**에 이전 입력 `D`가 새 값으로 덮어써지지 않고 버텨야 하는 최소 시간입니다. 즉, 앞단 플립플롭에서 출발한 새 신호가 최단 조합 경로를 통과해 도착하는 시간 `t_cd(clk-to-q) + t_cd(comb)`가 `t_hold` 이상이어야 합니다. **매우 중요한 시험 포인트**: Setup 위반은 클럭 주파수를 낮추면(`T_clk` 증가) 고칠 수 있지만, Hold 위반은 `T_clk`와 무관하므로 클럭을 아무리 느리게 해도 절대 고쳐지지 않으며 최단 경로에 버퍼(지연)를 삽입해 하드웨어를 수정해야 합니다!',
        ],
        bullets: [
          'Setup Time 부등식 (최소 클럭 주기 결정): `T_clk ≥ t_clk-to-q(max) + t_pd(comb) + t_setup`',
          '최대 클럭 주파수: `f_max = 1 / T_clk(min)` (단위: `1 / 1ns = 1 GHz`, `1 / 100ps = 10 GHz`)',
          'Hold Time 부등식 (클럭 주기와 무관!): `t_clk-to-q(min) + t_cd(comb) ≥ t_hold`',
          '레지스터 파일(Register File): 2개의 읽기 포트(조합 논리처럼 주소 주면 즉시 출력) + 1개의 쓰기 포트(클럭 에지 & `RegWrite=1`일 때만 기록)',
        ],
      },
      {
        heading: '3. 단일 사이클(Single-Cycle) LC-2K 데이터패스와 제어 신호',
        body: [
          '**단일 사이클 프로세서**는 모든 명령어(`add`, `nor`, `lw`, `sw`, `beq`, `jalr`)를 단 1개의 클럭 사이클(CPI = 1) 안에 처음부터 끝까지 완수합니다. 한 사이클 안에 명령어 인출과 데이터 메모리 접근이 동시에 필요하므로 **명령어 메모리(IMEM)와 데이터 메모리(DMEM)를 물리적으로 분리**해야 하며, `PC + 1` 가산기, 분기 주소 가산기, 메인 ALU도 각각 별도로 배치해야 합니다.',
          'LC-2K 단일 사이클 실행은 5단계 논리 흐름을 거칩니다: (1) `PC`로 IMEM에서 32비트 명령어 인출, (2) 비트 `[21:19]`(`regA`)와 `[18:16]`(`regB`)로 레지스터 파일 읽기 + `[15:0]` 부호 확장, (3) 메인 ALU에서 `add`/`nor`/유효 주소(`regA + offset`)/`beq` 비교(`regA - regB == 0`?) 수행, (4) `lw`/`sw` 시 DMEM 읽기·쓰기, (5) `add`/`nor`/`lw`/`jalr` 결과를 레지스터 파일에 쓰기(Write-Back) 및 다음 `PC` 업데이트.',
          '이때 명령어의 `opcode`(3비트)를 입력받아 모든 MUX 선택선과 쓰기 인에이블(`RegWrite`, `MemWrite`, `MemRead`, `ALUSrc`, `RegDst`, `MemToReg`, `Branch`)을 생성하는 조합 회로가 **제어 유닛(Control Unit)**입니다. 단일 사이클의 치명적 단점은 클럭 주기가 **가장 느린 명령어(`lw`)의 전체 경로 지연**에 맞춰져야 하므로, 빠른 `add`나 `beq`도 똑같이 긴 1사이클을 낭비한다는 점입니다.',
        ],
        bullets: [
          '주요 제어 MUX: `RegDst`(쓰기 레지스터: `destReg[2:0]` vs `regB[18:16]`), `ALUSrc`(ALU 두 번째 입력: `regB` vs `SignExt(offset)`), `MemToReg`(쓰기 데이터: `ALU결과` vs `DMEM` vs `PC+1`)',
          '분기 결정 논리: `PCSrc = Branch & ALU_Zero` (`beq`이고 `regA == regB`일 때만 `PC + 1 + offset` 선택)',
          '단일 사이클 임계 경로(Critical Path): 항상 `lw` = `t_PC + t_IMEM + t_RegRead + t_ALU + t_DMEM + t_RegSetup`',
          'CPU 성능 방정식: `Execution Time = Instruction Count (IC) × CPI × Clock Period (T_clk)`',
        ],
      },
      {
        heading: '4. 멀티 사이클(Multi-Cycle) 데이터패스와 FSM 제어',
        body: [
          '단일 사이클의 자원 중복과 최악 명령어 병목을 해결하기 위해, **멀티 사이클 프로세서**는 명령어 실행을 3~5개의 짧은 단계(Fetch, Decode, Execute, Memory, Write-Back)로 쪼개어 각 단계를 1개의 짧은 클럭 사이클에 실행합니다. 단계 경계마다 중간 값을 보관하는 비아키텍처 레지스터(`IR`, `MDR`, `A`, `B`, `ALUOut`)를 삽입합니다.',
          '명령어마다 필요한 사이클 수만 소모합니다(예: `beq`는 3사이클, `add`/`nor`/`sw`는 4사이클, `lw`는 5사이클). 또한 한 사이클에 한 가지 작업만 하므로 명령어 메모리와 데이터 메모리를 **단일 통합 메모리**로 합치고, `PC+1`·분기 주소·연산을 **단일 ALU** 하나로 재사용해 칩 면적과 비용을 크게 줄입니다.',
          '다만 멀티 사이클 제어 유닛은 현재 `opcode`뿐 아니라 현재 단계(State)를 기억해야 하므로 **유한 상태 기계(FSM)**로 구현됩니다. 또한 실전 성능 면에서는 각 단계 사이의 레지스터 오버헤드와 불균등한 단계 지연 때문에 평균 CPI(~4.0) × 짧은 클럭 주기가 단일 사이클과 비슷하거나 오히려 약간 느릴 수도 있습니다. 진정한 속도 혁신은 이 5단계를 **중첩 실행하는 파이프라이닝**에서 나옵니다.',
        ],
        bullets: [
          '하드웨어 절감: IMEM+DMEM → 단일 Memory, 3개 가산기/ALU → 단일 ALU + 앞단 MUX 추가',
          '명령어별 사이클 수(표준 LC-2K/MIPS 멀티 사이클): `beq`=3, `add`/`nor`/`sw`=4, `lw`=5',
          '평균 CPI 공식: `CPI_avg = Σ (명령어 비율_i × 명령어 사이클 수_i)`',
          '멀티 사이클 클럭 주기: 5개 단계 중 가장 느린 **단일 단계**(+ 중간 레지스터 오버헤드)에 맞춤',
        ],
      },
    ],
    comparisonTable: {
      title: '단일 사이클 vs 멀티 사이클 vs 파이프라인 프로세서 아키텍처 비교',
      headers: ['비교 항목', '단일 사이클 (Single-Cycle)', '멀티 사이클 (Multi-Cycle)', '5단계 파이프라인 (Pipelined)'],
      rows: [
        ['클럭 주기 (`T_clk`)', '매우 김 (`lw` 전체 경로 합)', '짧음 (가장 느린 1단계)', '짧음 (가장 느린 1단계 + 파이프 레지스터)'],
        ['이상적 CPI', '`1.0` (모든 명령어 1사이클)', '`3.0 ~ 5.0` (명령어별 가변)', '`~1.0` (해저드/스톨 없을 때)'],
        ['메모리 구조', '분리 (IMEM + DMEM)', '단일 통합 메모리 가능', '분리 (또는 별도 I-Cache + D-Cache 필수)'],
        ['제어 유닛 구조', '순수 조합 논리 (`opcode` 디코더)', '유한 상태 기계 (FSM)', '분산 파이프라인 제어 (단계별 제어 비트 전달)'],
        ['처리량 (Throughput)', '낮음 (1 / `T_lw`)', '낮음~보통 (면적 절약이 주 목적)', '매우 높음 (이상적 최대 ~5× Speedup)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 순차 회로 Setup/Hold 타이밍 검증 및 최대 클럭 주파수(`f_max`) 계산',
        problem:
          '두 상승 에지 D-플립플롭 사이에 조합 회로가 연결되어 있다. DFF의 `t_clk-to-q(max) = 40ps`, `t_clk-to-q(min) = 25ps`, `t_setup = 30ps`, `t_hold = 45ps`이고, 조합 회로의 최장 경로 `t_pd = 210ps`, 최단 경로 `t_cd = 15ps`일 때, (1) 최대 클럭 주파수 `f_max`를 구하고, (2) Hold Time 위반 여부와 해결책을 판정하시오.',
        steps: [
          '1단계 (Setup Time 조건 계산): 최소 클럭 주기 `T_clk(min) = t_clk-to-q(max) + t_pd + t_setup = 40 + 210 + 30 = 280 ps`입니다.',
          '2단계 (최대 클럭 주파수 `f_max` 환산): `f_max = 1 / (280 × 10⁻¹² s) = 10¹² / 280 ≈ 3.571 × 10⁹ Hz ≈ 3.57 GHz`입니다.',
          '3단계 (Hold Time 조건 점검): 새 데이터가 수신 DFF에 도착하는 최단 시간은 `t_clk-to-q(min) + t_cd = 25 + 15 = 40 ps`입니다.',
          '4단계 (위반 판정): 도착 시간 `40 ps < t_hold (45 ps)`이므로 **5 ps만큼 Hold Time 위반(Violation)**이 발생합니다!',
          '5단계 (해결책): 클럭 주파수를 3.57 GHz에서 1 MHz로 낮춰도 Hold 위반은 절대 해결되지 않습니다! 반드시 최단 조합 경로에 최소 `5 ps` 이상의 지연 버퍼(예: 인버터 2개 직렬)를 추가해 `t_cd`를 20 ps 이상으로 늘려야 합니다.',
        ],
        answer: '(1) `T_clk(min) = 280 ps`, `f_max ≈ 3.57 GHz`. (2) Hold Time 위반 발생(40ps < 45ps) → 최단 경로에 ≥5ps 버퍼 삽입 필수.',
      },
      {
        title: '예제 2: 단일 사이클 LC-2K 데이터패스의 명령어별 지연 시간과 임계 경로 산출',
        problem:
          '단일 사이클 LC-2K 데이터패스의 부품 지연이 `IMEM = 200ps`, `RegFile Read = 100ps`, `ALU = 150ps`, `DMEM = 200ps`, `RegFile Write(Setup 포함) = 100ps`이고 MUX·PC·SignExt 지연은 무시할 수 있다. `lw`, `sw`, `add`, `beq` 각각의 실행 시간과 전체 CPU의 최대 클럭 주파수를 구하시오.',
        steps: [
          '1단계 (`lw` 경로): IMEM(200) → RegRead(100) → ALU 주소계산(150) → DMEM 읽기(200) → RegWrite(100) = **`750 ps`**.',
          '2단계 (`sw` 경로): IMEM(200) → RegRead(100) → ALU 주소계산(150) → DMEM 쓰기(200) = **`650 ps`** (레지스터에 쓰지 않으므로 RegWrite 생략).',
          '3단계 (`add`/`nor` 경로): IMEM(200) → RegRead(100) → ALU 연산(150) → RegWrite(100) = **`550 ps`** (DMEM 우회).',
          '4단계 (`beq` 경로): IMEM(200) → RegRead(100) → ALU 동등 비교(150) = **`450 ps`** (분기 타겟 `PC + 1 + offset` 가산기는 RegRead/ALU와 병렬 동작하므로 임계 경로에 추가되지 않음).',
          '5단계 (단일 사이클 클럭 결정): 모든 명령어가 1사이클에 끝나야 하므로 가장 긴 `lw` 경로 `T_clk = 750 ps`에 맞춥니다. 따라서 `f_max = 1 / 750ps ≈ 1.33 GHz`입니다.',
        ],
        answer: '`lw`=750ps, `sw`=650ps, `add`=550ps, `beq`=450ps → 임계 경로 750ps, 최대 주파수 ≈ 1.33 GHz.',
      },
    ],
    codeExample: {
      title: 'C로 모델링한 단일 사이클 LC-2K 제어 유닛(Control Unit) & 데이터패스 1사이클 실행',
      language: 'c',
      code: `#include <stdint.h>

typedef struct {
    int regDst;    // 0: regB[18:16] (lw/jalr), 1: destReg[2:0] (add/nor)
    int aluSrc;    // 0: regB 값, 1: signExt(offset)
    int memRead;   // lw일 때 1
    int memWrite;  // sw일 때 1
    int regWrite;  // add, nor, lw, jalr일 때 1
    int memToReg;  // 0: ALU 결과, 1: DMEM 읽기 값, 2: PC+1 (jalr)
    int branch;    // beq일 때 1
    int jumpReg;   // jalr일 때 1
    int aluOp;     // 0: ADD, 1: NOR, 2: EQ_CHECK
} ControlSignals;

ControlSignals decodeControl(int opcode) {
    ControlSignals c = {0};
    switch (opcode) {
        case 0: c.regDst = 1; c.regWrite = 1; c.aluOp = 0; break;            // add
        case 1: c.regDst = 1; c.regWrite = 1; c.aluOp = 1; break;            // nor
        case 2: c.aluSrc = 1; c.memRead  = 1; c.regWrite = 1; c.memToReg = 1; break; // lw
        case 3: c.aluSrc = 1; c.memWrite = 1; break;                         // sw
        case 4: c.branch = 1; c.aluOp    = 2; break;                         // beq
        case 5: c.regWrite = 1; c.memToReg = 2; c.jumpReg = 1; break;        // jalr
        default: break;                                                      // halt / noop
    }
    return c;
}

// 단일 사이클 데이터패스 1스텝: Fetch -> Decode -> ALU -> Mem -> WB + Next PC
void singleCycleStep(int* pc, int reg[8], int mem[65536]) {
    int instr = mem[*pc];
    int op = (instr >> 22) & 7, rA = (instr >> 19) & 7, rB = (instr >> 16) & 7;
    int dst = instr & 7;
    int imm = (instr & 0x8000) ? ((instr & 0xFFFF) - 65536) : (instr & 0xFFFF);
    ControlSignals ctrl = decodeControl(op);

    int valA = reg[rA], valB = reg[rB];
    int aluIn2 = ctrl.aluSrc ? imm : valB;               // ALUSrc MUX
    int aluRes = (ctrl.aluOp == 1) ? ~(valA | aluIn2) : (valA + aluIn2);
    int zero   = (valA == valB);

    int memData = ctrl.memRead ? mem[aluRes] : 0;
    if (ctrl.memWrite) mem[aluRes] = valB;

    int wbReg = ctrl.regDst ? dst : rB;                  // RegDst MUX
    int wbVal = (ctrl.memToReg == 1) ? memData : (ctrl.memToReg == 2 ? *pc + 1 : aluRes);
    if (ctrl.regWrite && wbReg != 0) reg[wbReg] = wbVal; // reg0 쓰기 하드웨어 차단!

    int nextPC = *pc + 1;
    if (ctrl.jumpReg)              *pc = valA;           // jalr: 이전 valA 사용!
    else if (ctrl.branch && zero)  *pc = nextPC + imm;   // beq Taken
    else                           *pc = nextPC;
}`,
      walkthrough: [
        '`decodeControl`은 실제 하드웨어 제어 유닛의 진리표(Truth Table)를 그대로 코드로 표현한 것으로, 오직 3비트 `opcode`만으로 모든 MUX 및 쓰기 제어선을 결정합니다.',
        '`wbReg = ctrl.regDst ? dst : rB`는 LC-2K에서 `add`/`nor`는 비트 2..0(`destReg`)에 쓰고 `lw`/`jalr`는 비트 18..16(`regB`)에 쓰는 포맷 차이를 하드웨어 MUX로 통합합니다.',
        '`if (ctrl.regWrite && wbReg != 0)` 조건은 `reg0`가 항상 0을 유지하도록 강제하는 LC-2K 하드웨어 규칙을 반영합니다.',
        '`valA`를 `reg[rA]` 갱신 전에 미리 읽어 두었기 때문에 `jalr 1 1`처럼 `rA == rB`인 명령어도 다음 `PC`가 `valA`(구 값)로 정확히 점프합니다.',
      ],
    },
    pitfalls: [
      'Hold Time 위반에 "클럭 속도를 늦추면 해결된다"고 답하는 실수: Hold 부등식(`t_clk-to-q(min) + t_cd ≥ t_hold`)에는 `T_clk` 항 자체가 없으므로 클럭 주기를 아무리 늘려도 해결되지 않습니다.',
      '단일 사이클 클럭 주기를 명령어 비율 가중 평균으로 계산하는 실수: 단일 사이클의 클럭은 모든 명령어에 고정된 하나의 주기를 쓰므로 반드시 최장 명령어(`lw`) 시간으로 설정해야 합니다.',
      '단일 사이클에서 `sw`의 데이터 입력을 `regA`로 착각: LC-2K에서 `sw regA regB offset`은 `mem[regA + offset] = regB`이므로 주소 베이스가 `regA`, 메모리에 쓸 데이터가 `regB`입니다.',
      '병렬 하드웨어 경로를 직렬로 더하는 실수: `beq`에서 `PC + 1 + offset` 가산기와 `RegRead + ALU 비교`는 동시에 병렬로 진행되므로 둘의 합이 아니라 `max(경로1, 경로2)`만 반영합니다.',
    ],
    practiceTask:
      '명령어 실행 비율이 `add/nor 45%`, `lw 25%`, `sw 15%`, `beq 15%`인 프로그램이 있다. 단일 사이클 프로세서(`T_clk = 750ps, CPI = 1`)와 멀티 사이클 프로세서(`T_clk = 200ps`, 사이클 수 `add/nor=4, lw=5, sw=4, beq=3`)의 명령어당 평균 실행 시간을 비교하고, 멀티 사이클이 단일 사이클 대비 얼마나 빠른지(Speedup) 계산하시오.',
    practiceHint:
      'CPU 성능 방정식 `Time/Inst = CPI × T_clk`를 각각 계산한 뒤 `Speedup = Time_single / Time_multi`를 구하세요. 결과가 1보다 작게 나올 수도 있습니다!',
    practiceSolution:
      '1) 단일 사이클: `Time_single = 1 × 750 ps = 750 ps/inst`.\n2) 멀티 사이클 평균 CPI: `CPI_multi = 0.45(4) + 0.25(5) + 0.15(4) + 0.15(3) = 1.80 + 1.25 + 0.60 + 0.45 = 4.10`.\n3) 멀티 사이클 평균 시간: `Time_multi = 4.10 × 200 ps = 820 ps/inst`.\n4) Speedup: `750 / 820 ≈ 0.915` (멀티 사이클이 약 8.5% 더 느림!).\n결론: 멀티 사이클의 주된 이점은 속도 향상이 아니라 하드웨어 자원 공유(면적/비용 절감)이며, 실질적인 3~4배 속도 향상은 5단계를 겹쳐 실행하는 파이프라이닝으로 달성합니다.',
    quizzes: [
      {
        question: '어떤 동기식 순차 회로에서 Hold Time 위반이 발견되었다. 이 문제를 해결할 수 있는 올바른 조치는?',
        options: [
          '클럭 주파수를 절반으로 낮춘다(클럭 주기를 2배로 늘린다).',
          '최장 조합 경로(Critical Path)의 게이트 수를 줄인다.',
          '최단 조합 경로에 지연 버퍼를 추가해 오염 지연(`t_cd`)을 늘린다.',
          '레지스터 파일의 읽기 포트를 1개로 줄인다.',
        ],
        answerIndex: 2,
        explanation:
          'Hold Time 위반은 클럭 에지 직후 새 데이터가 너무 빨리 도착해 이전 값을 덮어쓰는 문제입니다. 클럭 주기와 무관하므로 최단 경로의 지연(`t_cd`)을 늘려야 해결됩니다.',
      },
      {
        question: '단일 사이클 LC-2K 프로세서에서 `IMEM`과 `DMEM`을 하나의 단일 포트 메모리로 합칠 수 없는 근본적인 이유는?',
        options: [
          'LC-2K가 32비트 Word-Addressed이기 때문이다.',
          '`lw`나 `sw` 명령어 실행 시 동일한 1클럭 사이클 안에서 명령어 인출(Fetch)과 데이터 메모리 읽기/쓰기가 동시에 일어나야 하기 때문이다.',
          '단일 포트 메모리는 `beq` 명령어를 지원하지 않기 때문이다.',
          '레지스터가 8개밖에 없기 때문이다.',
        ],
        answerIndex: 1,
        explanation:
          '단일 사이클에서는 한 사이클 안에 Fetch와 Memory 단계가 모두 완료되어야 하므로, 단일 포트 메모리 하나만 쓰면 `lw`/`sw`에서 구조적 충돌이 발생합니다.',
      },
      {
        question: '단일 사이클 LC-2K 데이터패스에서 `add` 명령어 실행 시 제어 신호 `(RegDst, ALUSrc, MemRead, MemWrite, RegWrite, MemToReg)`의 값으로 올바른 것은? (RegDst: 1=destReg, 0=regB; ALUSrc: 0=regB, 1=imm; MemToReg: 0=ALU, 1=Mem)',
        options: [
          '`(1, 0, 0, 0, 1, 0)`',
          '`(0, 1, 1, 0, 1, 1)`',
          '`(1, 1, 0, 0, 1, 0)`',
          '`(0, 0, 0, 1, 0, 0)`',
        ],
        answerIndex: 0,
        explanation:
          '`add`는 결과를 `destReg[2:0]`에 쓰고(`RegDst=1`), 두 번째 ALU 입력은 `regB`이며(`ALUSrc=0`), 메모리는 쓰지 않고(`MemRead=0, MemWrite=0`), ALU 결과를 레지스터에 씁니다(`RegWrite=1, MemToReg=0`).',
      },
      {
        question: 'CPU 성능 방정식 `CPU Time = IC × CPI × Clock Period`에서, 컴파일러 최적화를 통해 명령어 수(IC)를 20% 줄였으나 그 대가로 평균 CPI가 10% 증가하고 클럭 주기는 동일했다면 전체 실행 시간은 어떻게 변하는가?',
        options: [
          '12% 감소한다 (약 1.136배 빨라짐)',
          '10% 감소한다',
          '10% 증가한다',
          '변화 없다',
        ],
        answerIndex: 0,
        explanation:
          '새 실행 시간 = `(0.8 × IC) × (1.1 × CPI) × T_clk = 0.88 × 기존 시간`이므로 실행 시간이 12% 감소(Speedup = `1 / 0.88 ≈ 1.136`)합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'Nand2Tetris (논리 게이트부터 CPU 데이터패스까지 직접 구축)',
        url: 'https://www.nand2tetris.org/',
        type: 'interactive',
      },
      {
        label: 'MIT 6.004 Computation Structures (디지털 회로 & 프로세서 설계)',
        url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
        type: 'video',
      },
    ],
  },

  'um-370-4': {
    summary:
      '파이프라이닝(Pipelining)은 세탁기·건조기·개기 공정을 겹쳐 돌리듯, 명령어 실행의 5단계(IF-ID-EX-MEM-WB)를 동시에 중첩 실행해 클럭당 거의 1개의 명령어를 완수(CPI → 1)하게 만드는 현대 CPU 성능의 핵심 엔진입니다. 그러나 인접 명령어들이 레지스터 값을 공유하거나(데이터 해저드) 분기 방향이 아직 결정되지 않아(제어 해저드) 잘못된 실행을 막기 위한 **데이터 포워딩(Forwarding)**, **Load-Use 스톨(Stall)**, **분기 플러시(Flush/Squash)** 메커니즘이 필수입니다. UMich EECS 370 Project 3(LC-2K 5단계 파이프라인 시뮬레이터)의 완벽한 구현과 시험 고득점을 결정짓는 단원입니다.',
    sections: [
      {
        heading: '1. 5단계 파이프라인(IF-ID-EX-MEM-WB)과 파이프라인 레지스터',
        body: [
          '5단계 파이프라인은 단일 사이클 데이터패스를 5개의 균등한 스테이지로 자르고, 각 스테이지 사이에 **파이프라인 레지스터(`IF/ID`, `ID/EX`, `EX/MEM`, `MEM/WB`, 그리고 P3의 `WB/END`)**를 배치합니다. 매 클럭 상승 에지마다 앞 단계의 결과물(명령어 자체, PC+1, 읽은 레지스터 값, ALU 결과, 메모리 데이터)이 다음 파이프라인 레지스터로 한 칸씩 전진합니다.',
          '중요한 직관: 파이프라이닝은 **개별 명령어 1개의 지연 시간(Latency)을 줄여주지 않습니다** — 오히려 파이프라인 레지스터 오버헤드 때문에 단일 명령어 지연은 약간 늘어납니다(예: 5 × 200ps = 1000ps > 750ps). 대신 매 200ps마다 새 명령어가 하나씩 완료되므로 **처리량(Throughput)**이 이상적으로 5배(단계 수 K배) 가까이 폭증합니다.',
          '이때 명령어별 제어 신호와 목적지 레지스터 번호는 **명령어와 함께 파이프라인 레지스터를 타고 끝까지 동행**해야 합니다. 예를 들어 `WB` 단계에서 레지스터에 값을 쓸 때, 현재 `ID` 단계에 있는 새 명령어의 목적지 레지스터가 아니라 `MEM/WB` 레지스터가 들고 온 과거 명령어의 목적지 레지스터를 써야 합니다.',
        ],
        bullets: [
          'IF (Instruction Fetch): `IMEM[PC]` 인출, `IF/ID.instr` 및 `IF/ID.pcPlus1 = PC + 1` 저장',
          'ID (Instruction Decode): `reg[regA]`, `reg[regB]` 읽기 및 `offset` 부호 확장 → `ID/EX` 저장',
          'EX (Execute): ALU 연산(`add`, `nor`, `lw`/`sw` 주소, `beq` 비교 `eq`) 및 분기 타겟(`pcPlus1 + offset`) 계산 → `EX/MEM` 저장',
          'MEM (Memory): `lw`/`sw` DMEM 접근, **분기(`beq`) 최종 판정(P3 기준!)** → `MEM/WB` 저장',
          'WB (Write-Back): `add`/`nor`/`lw` 결과를 레지스터 파일에 기록 (`WB/END`는 P3에서 3칸 떨어진 의존성 포워딩용으로 사용!)',
        ],
      },
      {
        heading: '2. 데이터 해저드(RAW), 포워딩(Data Forwarding)과 Load-Use Stall',
        body: [
          '뒤따라오는 명령어가 앞선 명령어가 아직 레지스터 파일에 쓰지 않은 결과를 읽으려 할 때 **RAW(Read-After-Write) 데이터 해저드**가 발생합니다. (참고: 순차 5단계 파이프라인에서는 모든 읽기가 ID, 모든 쓰기가 WB에서 일어나므로 WAR·WAW 해저드는 발생하지 않습니다.)',
          '대부분의 RAW 해저드는 레지스터 파일에 쓸 때까지 기다리지 않고, 앞선 명령어가 `EX` 단계에서 막 계산한 ALU 결과(`EX/MEM.aluResult`)나 `MEM` 단계 결과(`MEM/WB.writeData`)를 별도의 우회 전선으로 현재 `EX` 단계의 ALU 입력 MUX에 직접 꽂아주는 **데이터 포워딩(Forwarding / Bypassing)**으로 **0사이클 페널티**에 해결할 수 있습니다.',
          '그러나 포워딩으로도 절대 막을 수 없는 유일한 데이터 해저드가 바로 **Load-Use Hazard**입니다! `lw` 명령어는 `MEM` 단계가 끝나야 비로소 메모리에서 데이터를 얻는데, 바로 다음 명령어는 그 시점에 이미 `EX` 단계에 진입해 데이터를 요구합니다(시간을 거꾸로 돌릴 수 없음!). 따라서 `ID` 단계에 있는 명령어가 `ID/EX`에 있는 `lw`의 목적지 레지스터(`regB`)를 읽는다면, 하드웨어는 반드시 **1사이클 스톨(Stall)**을 걸어 `PC`와 `IF/ID`를 동결하고 `ID/EX`에 `noop`(버블)을 주입합니다. 1사이클 밀린 뒤에는 `lw`가 `MEM/WB`에 도달하므로 정상적으로 포워딩을 받아 실행됩니다.',
        ],
        bullets: [
          '포워딩 우선순위 (가장 최신 값 선택!): `EX/MEM` (1칸 앞) > `MEM/WB` (2칸 앞) > `WB/END` (3칸 앞, P3 내부 포워딩 대체) > 원래 `ID/EX.readReg`',
          'Load-Use Stall 감지 조건(ID 단계에서 검사): `ID/EX.op == LW && (ID/EX.regB == IF/ID.regA || (IF/ID가 regB를 읽음 && ID/EX.regB == IF/ID.regB))` (단, `ID/EX.regB != 0`!)',
          '주의: `lw` 직후 `lw 0 1 data`에서 두 번째 `lw`의 `regB`는 **목적지**이지 소스가 아니므로, 두 번째 명령어가 `lw`일 때는 `regA`만 비교해야 불필요한 스톨을 막음!',
          '포워딩 대상: `EX` 단계에서 `regA`와 `regB` 모두 포워딩 가능 — 특히 `sw`의 `regB`(메모리에 쓸 값)도 포워딩을 받아야 `EX/MEM.readRegB`에 최신 값이 전달됨!',
        ],
      },
      {
        heading: '3. 제어 해저드(Control Hazard): 분기 예측과 Flush(Squash) 페널티',
        body: [
          '`beq` 같은 분기 명령어는 `IF` 단계에서 인출되자마자 다음 사이클에 곧바로 `PC + 1`을 인출해야 하지만, 실제로 분기가 성립(Taken)하는지 여부는 `EX`에서 비교를 마치고 **`MEM` 단계(EECS 370 P3 기준)**에 도달해야 확정됩니다.',
          '분기 결과가 나올 때까지 매번 파이프라인을 멈추는 대신, 프로세서는 일단 **분기하지 않는다고 예측(Predict-Not-Taken)**하고 `PC + 1`, `PC + 2`, `PC + 3` 명령어를 계속 투기적으로 인출합니다. 만약 예측이 맞으면(Not Taken) **0사이클 페널티**로 최고 속도를 유지합니다.',
          '반대로 분기가 실제로 **Taken**으로 판명되면, 이미 파이프라인 앞단(`IF/ID`, `ID/EX`, `EX/MEM`)에 들어와 있던 3개의 잘못된 명령어를 즉시 `noop`으로 덮어써 무효화(**Flush / Squash**)하고 `PC`를 분기 타겟 주소(`EX/MEM.branchTarget`)로 바꿉니다. 따라서 EECS 370 P3에서 분기가 Taken일 때의 페널티는 정확히 **3사이클**입니다. (참고: `ID` 단계에 별도 비교기를 두면 1사이클 페널티로 줄일 수 있고, 현대 CPU는 2-bit Saturating Counter / Branch Target Buffer 동적 예측기로 95%+ 적중률을 달성합니다.)',
        ],
        bullets: [
          'EECS 370 P3 분기 규약: **Predict-Not-Taken**, `MEM` 단계에서 `EX/MEM.eq == 1` 확인 시 분기 실행',
          'Taken 시 Flush 대상 (3개 스테이지): `newState.IFID`, `newState.IDEX`, `newState.EXMEM`의 명령어를 모두 `NOOPINSTRUCTION (0x01C00000)`으로 교체 + `newState.pc = state.EXMEM.branchTarget`',
          'Not-Taken 시: Flush 없음 (페널티 0사이클), 이미 들어온 명령어들 정상 진행',
          '해저드 동시 발생 우선순위: `MEM` 단계에서 `beq`가 Taken되어 Flush가 일어나면, 동시에 `ID` 단계에서 감지된 Load-Use Stall보다 **Flush가 우선**함(어차피 버릴 잘못된 경로의 명령어이므로 스톨할 필요 없음!)',
        ],
      },
      {
        heading: '4. EECS 370 Project 3 시뮬레이터 설계 (`state` vs `newState`)',
        body: [
          '하드웨어 파이프라인의 모든 5개 스테이지는 동일한 클럭 사이클 동안 **동시에(병렬로)** 실행되며, 오직 클럭 상승 에지 순간에 모든 파이프라인 레지스터가 한꺼번에 갱신됩니다. 이를 순차적인 C 코드로 정확히 모사하기 위해 EECS 370 P3에서는 **이중 버퍼링(`state` → `newState`)** 패턴을 사용합니다.',
          '한 사이클 동안 각 스테이지(IF, ID, EX, MEM, WB)는 오직 **읽기 전용 `state`**에서만 값을 읽고, 결과는 오직 **`newState`**에만 씁니다. 그리고 사이클 맨 끝에 `state = newState;` 한 줄로 모든 파이프라인 레지스터를 원자적으로(atomically) 업데이트합니다.',
          '또한 레지스터 파일의 읽기(ID)와 쓰기(WB)가 같은 사이클에 일어날 때, P3는 실제 하드웨어의 "전반기 Write / 후반기 Read" 내부 포워딩 대신 **`WB/END` 파이프라인 레지스터**를 하나 더 두어 `WB`를 방금 지난 명령어(3칸 앞)의 결과를 `EX` 단계 포워딩 로직으로 전달할 수 있도록 설계되어 있습니다(단, `ID` 단계가 `state.reg`를 읽고 `WB` 단계가 `newState.reg`에 쓰므로 `state` vs `newState`를 엄격히 지키면 자연스럽게 동작합니다!).',
        ],
        bullets: [
          '절대 규칙: 사이클 내부 계산은 항상 `state`에서 읽고 `newState`에 쓰며, 절대 중간에 `state`를 직접 수정하지 않음!',
          '종료 조건: `state.MEMWB.instr`의 opcode가 `HALT`일 때 시뮬레이터 종료(`IF` 단계에서 `halt`를 보자마자 멈추면 앞에 있던 4개 명령어가 완수되지 못함!)',
          '`NOOPINSTRUCTION` 상수: `(7 << 22) = 0x01C00000` — 시뮬레이터 시작 시 모든 파이프라인 레지스터를 이 값으로 초기화',
          '성능 식: `CPI = 1 + (Load-Use Stall 비율 × 1) + (Branch 비율 × Taken 확률 × Flush 페널티)`',
        ],
      },
    ],
    comparisonTable: {
      title: '5단계 파이프라인 해저드 유형, 해결책 및 EECS 370 P3 페널티 정리',
      headers: ['해저드 유형', '발생 원인', '하드웨어 해결책', 'P3 사이클 페널티', '주의 사항'],
      rows: [
        ['구조적 (Structural)', 'IF와 MEM이 단일 메모리 동시 접근', '명령어/데이터 메모리 분리 (Harvard / I$, D$)', '0', '단일 메모리면 매 `lw`/`sw`마다 스톨'],
        ['데이터 RAW (ALU → ALU)', '1~3칸 앞 `add`/`nor` 결과 즉시 사용', 'EX/MEM, MEM/WB, WB/END → EX 포워딩', '0', '가장 최신 스테이지 우선 포워딩!'],
        ['데이터 RAW (Load-Use)', '바로 1칸 앞 `lw` 결과를 다음 명령어가 사용', '1사이클 Stall (`ID/EX`에 `noop` 삽입) + 이후 포워딩', '1 사이클', '`lw` 직후 `lw`의 `regB`는 목적지라 스톨 안 함'],
        ['데이터 RAW (`sw` 값)', '`add 1 2 3` 직후 `sw 0 3 addr`', '`EX` 단계에서 `regB`도 포워딩해 `EX/MEM.readRegB` 갱신', '0 (앞이 `lw`면 1)', '`sw` 자체는 레지스터에 안 쓰므로 포워딩 소스 불가'],
        ['제어 (Control: `beq`)', '분기 Taken 시 잘못 인출된 3개 명령어', 'Predict-Not-Taken + MEM 단계에서 3스테이지 Flush', '0 (NT) / 3 (Taken)', 'Flush가 동시 발생한 Stall보다 우선!'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Load-Use Stall + 다중 포워딩이 혼재된 LC-2K 파이프라인 사이클 추적',
        problem:
          '다음 LC-2K 코드가 EECS 370 P3 파이프라인(풀 포워딩 + Predict-Not-Taken)에서 실행될 때, 각 명령어가 어느 사이클에 어떤 단계에 있는지 추적하고 총 소요 사이클(WB 완료 기준)을 구하시오.\nI1: `lw 0 1 data` / I2: `add 1 1 2` / I3: `add 2 1 3` / I4: `sw 0 3 res`',
        steps: [
          '1단계 (Cycle 0~1): C0에 `I1(IF)`. C1에 `I1(ID)`, `I2(IF)`. 아직 해저드 없음.',
          '2단계 (Cycle 2 — Load-Use Stall 발생!): C2에 `I1(EX)`, `I2(ID)`입니다. `I1`이 `lw`(목적지 `reg1`)이고 `I2`가 `reg1`을 읽으므로 **Load-Use Hazard 감지!** C3에서 `I1`은 `MEM`으로 전진하지만, `I2`는 `ID`에 1사이클 동결(Stall)되고 `EX`에는 `noop` 버블이 주입되며 `I3`도 `IF`에 1사이클 동결됩니다.',
          '3단계 (Cycle 4 — `I2`에 MEM/WB 포워딩): C4에 `I1(WB)`, `I2(EX)`, `I3(ID)`, `I4(IF)`. `I2`는 `EX` 단계에서 `MEM/WB`(방금 메모리에서 읽은 `I1`의 `reg1` 값)로부터 `regA`와 `regB` 모두 포워딩을 받아 `reg2`를 정확히 계산합니다!',
          '4단계 (Cycle 5 — `I3`에 이중 포워딩!): C5에 `I1(END)`, `I2(MEM)`, `I3(EX)`, `I4(ID)`. `I3`은 `reg2`를 `EX/MEM`(`I2` 결과)에서 포워딩받고, `reg1`은 `WB/END`(`I1` 결과)에서 포워딩받아 `reg3`를 계산합니다.',
          '5단계 (Cycle 6~8 — `sw` 포워딩 및 완료): C6에 `I4(EX)`는 `reg3`(저장할 `regB`)를 `EX/MEM`(`I3` 결과)에서 포워딩받아 `EX/MEM.readRegB`에 싣습니다. C7에 `I4(MEM)`에서 메모리에 정확히 기록하고, C8에 `I4(WB)`로 전체 종료! (기본 `4 + 4 = 8`사이클 + 1스톨 = C0~C8 총 9사이클, 즉 0-indexed Cycle 8 완료).',
        ],
        answer: 'Load-Use Stall 1회(Cycle 3에 EX 버블) 발생. 포워딩 4건 활용으로 추가 스톨 없이 Cycle 8(총 9사이클)에 `I4`의 WB 완료.',
      },
      {
        title: '예제 2: `beq` Taken 시 3-사이클 Flush 페널티 및 평균 CPI 계산',
        problem:
          '어떤 프로그램의 명령어 분포가 `add/nor 50%`, `lw 20%`, `sw 15%`, `beq 15%`이다. `lw` 중 40%는 바로 다음 명령어가 그 결과를 즉시 사용하고(Load-Use), `beq` 중 60%가 Taken이다. EECS 370 P3 파이프라인(풀 포워딩, Predict-Not-Taken, MEM 단계 분기 결정)의 평균 CPI를 구하시오.',
        steps: [
          '1단계 (기본 CPI): 해저드가 전혀 없다면 파이프라인은 매 사이클 1명령어를 완료하므로 기본 `CPI_base = 1.0`입니다.',
          '2단계 (Load-Use Stall 페널티): 전체 명령어의 20%가 `lw`이고 그중 40%가 Load-Use를 유발해 각 1사이클 스톨 ⇒ `0.20 × 0.40 × 1 = 0.08` 사이클/명령어.',
          '3단계 (Branch Flush 페널티): 전체 명령어의 15%가 `beq`이고 그중 60%가 Taken(예측 실패)되어 3개의 잘못 인출된 명령어를 Flush(3사이클 페널티) ⇒ `0.15 × 0.60 × 3 = 0.27` 사이클/명령어.',
          '4단계 (ALU 및 `sw` 데이터 해저드): 풀 포워딩이 구현되어 있으므로 `add`/`nor`/`sw` 간의 데이터 의존성은 모두 0사이클 페널티입니다.',
          '5단계 (총 평균 CPI 합산): `CPI_avg = 1.0 + 0.08 + 0.27 = 1.35`입니다.',
        ],
        answer: '평균 CPI = `1.35` (이상적 1.0 대비 스톨 0.08 + 분기 플러시 0.27 증가).',
      },
    ],
    codeExample: {
      title: 'EECS 370 P3 핵심 C 코드: EX 단계 3단 포워딩 & ID 단계 Load-Use Stall 감지',
      language: 'c',
      code: `// 명령어가 목적지 레지스터에 값을 쓰는지 확인하고, 그 레지스터 번호(1~7) 반환 (안 쓰면 -1)
int getDestReg(int instr) {
    int op = (instr >> 22) & 7;
    if (op == 0 || op == 1) return instr & 7;          // add, nor -> destReg[2:0]
    if (op == 2)            return (instr >> 16) & 7;  // lw -> regB[18:16]
    return -1; // sw, beq, halt, noop은 레지스터에 쓰지 않음!
}

// EX 단계 포워딩: regNum에 대해 가장 최신 파이프라인 레지스터 값을 우선 선택
int forwardValue(const StateType* st, int regNum, int defaultVal) {
    if (regNum == 0) return 0; // reg0는 항상 0 (절대 포워딩 금지!)

    // 우선순위 1 (가장 최신): EX/MEM (1칸 앞 명령어 — add/nor 결과)
    if (getDestReg(st->EXMEM.instr) == regNum) {
        return st->EXMEM.aluResult;
    }
    // 우선순위 2: MEM/WB (2칸 앞 명령어 — add/nor/lw 결과)
    if (getDestReg(st->MEMWB.instr) == regNum) {
        return st->MEMWB.writeData;
    }
    // 우선순위 3: WB/END (3칸 앞 명령어 — 같은 사이클 ID/WB 충돌 보정)
    if (getDestReg(st->WBEND.instr) == regNum) {
        return st->WBEND.writeData;
    }
    return defaultVal; // 해저드 없음: ID/EX에 저장된 원래 값 사용
}

// ID 단계 Load-Use Stall 감지: ID/EX에 lw가 있고, IF/ID가 그 결과를 즉시 읽는가?
int needsLoadUseStall(const StateType* st) {
    int exOp = (st->IDEX.instr >> 22) & 7;
    if (exOp != 2) return 0; // 앞 명령어가 lw가 아니면 스톨 불필요

    int lwDest = (st->IDEX.instr >> 16) & 7; // lw의 목적지 = regB
    if (lwDest == 0) return 0;               // reg0에 로드하는 경우 스톨 불필요

    int idOp = (st->IFID.instr >> 22) & 7;
    int idRegA = (st->IFID.instr >> 19) & 7;
    int idRegB = (st->IFID.instr >> 16) & 7;

    int usesA = (idOp == 0 || idOp == 1 || idOp == 2 || idOp == 3 || idOp == 4);
    int usesB = (idOp == 0 || idOp == 1 || idOp == 3 || idOp == 4); // lw의 regB는 목적지!
    return (usesA && idRegA == lwDest) || (usesB && idRegB == lwDest);
}`,
      walkthrough: [
        '`getDestReg`는 `add`/`nor`(bits 2..0)와 `lw`(bits 18..16)의 목적지 필드 차이를 통일하고, 레지스터에 쓰지 않는 `sw`/`beq`/`noop`/`halt`에 `-1`을 반환해 거짓 포워딩을 원천 차단합니다.',
        '`forwardValue`의 `if` 순서(`EXMEM` → `MEMWB` → `WBEND`)가 결정적입니다. 예를 들어 연속된 두 `add`가 모두 `reg1`을 갱신할 때 반드시 더 최신인 `EXMEM` 값이 선택되어야 합니다.',
        '`if (regNum == 0) return 0;` 검사를 빼먹으면 `noop`이나 `add 1 2 0`처럼 `reg0`를 건드리는 명령어가 잘못된 값을 포워딩해 테스트를 망칩니다.',
        '`needsLoadUseStall`에서 `usesB`에 `idOp == 2 (lw)`를 제외한 이유는 `lw A B off`의 `B`가 입력이 아니라 출력 목적지이기 때문입니다(`lw 0 1 a` 직후 `lw 0 1 b`는 WAW/덮어쓰기일 뿐 스톨이 필요 없음!).',
      ],
    },
    pitfalls: [
      '포워딩 우선순위 뒤집기: `WBEND` → `MEMWB` → `EXMEM` 순서로 `if`를 짜고 덮어쓰지 않고 바로 `return`하면 오래된(stale) 값이 포워딩되어 치명적 오답이 발생합니다.',
      '`sw` 명령어에서 `regB` 포워딩 누락: `add 1 2 3` 직후 `sw 0 3 mem`이 올 때, `EX` 단계에서 `aluInA`만 포워딩하고 `newState.EXMEM.readRegB`에 포워딩된 `valB`를 넣지 않으면 메모리에 구 `reg3` 값이 저장됩니다.',
      '`EXMEM`에서 `lw` 값을 포워딩하려 시도: `lw`가 `EX/MEM`에 있을 때는 `aluResult`에 "메모리 데이터"가 아니라 "메모리 주소"가 들어있습니다! (Load-Use Stall이 올바르게 동작하면 `lw` 바로 뒤에는 `noop`이 오므로 `EX/MEM`에 `lw`가 있을 때 의존 명령어가 `EX`에 올 수 없습니다.)',
      '`halt` 명령어가 분기 뒤 투기적 경로에 있을 때 조기 종료: `IF`에서 `halt`를 보자마자 멈추면, 앞의 `beq`가 Taken되어 그 `halt`가 Flush되어야 할 때도 프로그램이 비정상 종료됩니다. 반드시 `halt`가 `MEM/WB`에 도달했을 때 종료하세요!',
    ],
    practiceTask:
      '포워딩이 전혀 없는(No Forwarding, 오직 Stall로만 RAW 해결 — 단, 레지스터 파일 전반기 Write/후반기 Read 내부 포워딩은 지원) 5단계 파이프라인과, 풀 포워딩을 지원하는 EECS 370 P3 파이프라인에서 다음 3개 명령어 시퀀스의 총 스톨(버블) 횟수를 각각 구하시오.\n1) `lw 0 1 a`\n2) `add 1 2 3`\n3) `add 3 4 5`',
    practiceHint:
      '포워딩이 없으면 `I1`이 `WB`를 끝내는 사이클에야 `I2`가 `ID`에서 최신 값을 읽을 수 있으므로(내부 포워딩 기준) `I1`과 `I2` 사이, 그리고 `I2`와 `I3` 사이에 각각 몇 사이클의 버블이 필요한지 파이프라인 표를 그려보세요.',
    practiceSolution:
      '1) 포워딩 없음 (레지스터 파일 내부 WB→ID 포워딩 지원):\n- `I1(lw)`이 C4에 `WB` 수행 → `I2`는 최소 C4에 `ID`를 수행해야 최신 `reg1`을 읽음. 원래 `I2`는 C2에 `ID`였으므로 **2사이클 스톨**!\n- `I2(add)`는 C4(ID)→C5(EX)→C6(MEM)→C7(WB). `I3`는 최소 C7에 `ID`를 수행해야 `reg3`를 읽음. `I2` 스톨로 밀려난 `I3`는 C5에 `ID`를 시도하므로 다시 **2사이클 스톨**!\n- 총 **4사이클 스톨**.\n2) 풀 포워딩 (EECS 370 P3):\n- `I1(lw)` → `I2(add)`: Load-Use Hazard로 **1사이클 스톨** (이후 `MEM/WB`에서 포워딩).\n- `I2(add)` → `I3(add)`: `EX/MEM`에서 즉시 포워딩 → **0사이클 스톨**!\n- 총 **1사이클 스톨** (3사이클 단축!).',
    quizzes: [
      {
        question: '다음 LC-2K 코드가 EECS 370 P3 풀 포워딩 파이프라인에서 실행될 때, 3번째 명령어 `add 1 2 3`의 `EX` 단계에서 `reg1`의 값은 어느 파이프라인 레지스터에서 포워딩받는가?\n1) `add 0 5 1`\n2) `add 0 6 1`\n3) `add 1 2 3`',
        options: [
          '`MEM/WB` (1번째 명령어의 결과)',
          '`EX/MEM` (2번째 명령어의 결과)',
          '`WB/END`',
          '포워딩 없이 `ID/EX`의 원래 레지스터 값을 사용한다.',
        ],
        answerIndex: 1,
        explanation:
          '1번째와 2번째 명령어 모두 `reg1`에 쓰므로 `EX/MEM`(2번째)과 `MEM/WB`(1번째) 둘 다 `reg1`을 가지고 있습니다. 프로그램 순서상 더 최신 값인 `EX/MEM`(2번째 명령어)을 반드시 우선 포워딩해야 합니다.',
      },
      {
        question: 'EECS 370 P3 파이프라인에서 다음 2개 명령어가 연속 실행될 때 Load-Use Stall이 발생하는가?\n1) `lw 0 1 dataA`\n2) `lw 0 1 dataB`',
        options: [
          '발생한다 — 두 명령어 모두 `reg1`을 포함하기 때문이다.',
          '발생하지 않는다 — 2번째 `lw`에서 `reg1`은 소스(읽기)가 아니라 목적지(쓰기)이고 `regA`는 `reg0`이기 때문이다.',
          '2사이클 스톨이 발생한다.',
          'Flush가 발생한다.',
        ],
        answerIndex: 1,
        explanation:
          '`lw regA regB offset`에서 입력으로 읽는 레지스터는 `regA`뿐이며 `regB`는 덮어쓰기 대상입니다. 2번째 `lw`는 `reg1`을 읽지 않으므로 RAW 데이터 의존성이 없어 스톨이 0회입니다.',
      },
      {
        question: '5단계 파이프라인에서 `beq` 분기 판정을 `MEM` 단계에서 `ID` 단계로 앞당기고(추가 비교기 배치) 여전히 Predict-Not-Taken을 쓴다면, 분기가 Taken일 때 Flush해야 하는 명령어 수는 몇 개로 줄어드는가?',
        options: ['0개', '1개 (`IF/ID`만 Flush)', '2개', '3개'],
        answerIndex: 1,
        explanation:
          '`beq`가 `ID` 단계에 있을 때 파이프라인 앞단에는 오직 `IF` 단계에 막 인출된 1개의 명령어(`PC + 1`)만 들어와 있으므로, Taken 시 단 1개만 Flush(1사이클 페널티)하면 됩니다.',
      },
      {
        question: '파이프라이닝이 단일 사이클 프로세서 대비 프로그램 전체 실행 시간을 크게 줄여주는 근본적인 원리는?',
        options: [
          '개별 명령어 1개가 처음부터 끝까지 실행되는 시간(Latency)을 1/5로 줄여주기 때문이다.',
          '프로그램의 총 명령어 수(IC)를 줄여주기 때문이다.',
          '개별 명령어 Latency는 비슷하거나 약간 늘어나지만, 여러 명령어를 겹쳐 실행해 단위 시간당 완료 명령어 수(Throughput)를 크게 높이기 때문이다.',
          '메모리 접근 속도를 5배 빠르게 만들어 주기 때문이다.',
        ],
        answerIndex: 2,
        explanation:
          '파이프라이닝은 단일 명령어 Latency를 줄이는 기술이 아니라(오히려 레지스터 오버헤드로 약간 증가), K개의 명령어를 동시에 처리해 Throughput(IPC)을 높이는 병렬화 기술입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트 (P3 파이프라인 시뮬레이터 Spec)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'MIT 6.004 Computation Structures (Pipelining & Hazards 강의)',
        url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
        type: 'video',
      },
    ],
  },

  'um-370-5': {
    summary:
      '현대 CPU는 1클럭(0.3ns)마다 명령어를 실행하지만 메인 메모리(DRAM)는 한 번 접근에 100~300클럭(60~100ns)이 걸리는 극심한 "메모리 벽(Memory Wall)"에 부딪혀 있습니다. 이를 해결하는 **캐시(Cache) 계층 구조**는 시간적·공간적 지역성을 활용해 작고 빠른 SRAM이 거대한 DRAM처럼 보이게 만들며, **가상 메모리(Virtual Memory)와 TLB**는 모든 프로세스에게 독립적이고 보호된 주소 공간을 제공합니다. EECS 370 Project 4(Cache Simulator: 가변 블록 크기·연관도·Write-Back·LRU 시뮬레이터)와 기말고사의 핵심 단원입니다.',
    sections: [
      {
        heading: '1. 메모리 계층, 지역성(Locality)과 평균 메모리 접근 시간(AMAT)',
        body: [
          '빠르고 비싼 소용량 SRAM(L1/L2/L3 캐시)을 CPU 가까이에 두고, 느리고 저렴한 대용량 DRAM(메인 메모리)과 SSD를 아래층에 배치한 피라미드 구조를 **메모리 계층 구조(Memory Hierarchy)**라 합니다. 이 구조가 95~99%의 놀라운 적중률(Hit Rate)을 달성할 수 있는 근거는 프로그램의 두 가지 **지역성(Locality)**입니다.',
          '**시간적 지역성(Temporal Locality)**은 방금 접근한 데이터나 명령어를 가까운 미래에 다시 접근할 가능성이 높다는 성질입니다(예: 루프 카운터, 자주 호출되는 함수). **공간적 지역성(Spatial Locality)**은 주소 X에 접근했다면 인접 주소 X+1, X+2에도 곧 접근할 가능성이 높다는 성질입니다(예: 순차 명령어 실행, C 배열의 행 우선(row-major) 순회). 캐시가 미스 시 단 1워드가 아니라 인접한 여러 워드를 묶은 **블록(Cache Line)** 통째로 퍼오는 이유가 바로 공간적 지역성입니다.',
          '캐시 성능의 핵심 정량 지표는 **평균 메모리 접근 시간(AMAT: Average Memory Access Time)**입니다. `AMAT = Hit Time + Miss Rate × Miss Penalty` 공식은 L1/L2 다단계 캐시에서도 재귀적으로 확장됩니다(`Miss Penalty_L1 = AMAT_L2`).',
        ],
        bullets: [
          'AMAT 공식 (1단계 캐시): `AMAT = Hit_Time + (Miss_Rate × Miss_Penalty)`',
          'AMAT 공식 (2단계 L1+L2 캐시): `AMAT = Hit_L1 + MissRate_L1 × (Hit_L2 + MissRate_L2 × MissPenalty_L2)`',
          '주의: Global Miss Rate = `MissRate_L1 × MissRate_L2` vs Local Miss Rate = `L2 미스 수 / L2 접근 수(= L1 미스 수)`',
          '행 우선 vs 열 우선 순회: C의 2D 배열 `a[i][j]`는 행(`j`)이 메모리에 연속 저장되므로 `a[i][j]` 순서 순회가 `a[j][i]`보다 캐시 히트율이 압도적으로 높음',
        ],
      },
      {
        heading: '2. 캐시 주소 분할(Tag / Index / Offset)과 3가지 매핑 방식',
        body: [
          'CPU가 메모리 주소 `A`를 요청하면 캐시 하드웨어는 주소의 비트를 세 필드로 쪼갭니다: `[ Tag | Set Index | Block Offset ]`. 하위 비트인 **Block Offset**(`log₂(blockSize)`)은 블록 안에서 정확히 몇 번째 워드(또는 바이트)인지를 가리키고, 중간 비트인 **Set Index**(`log₂(numSets)`)는 캐시의 어느 집합(Set)에 들어갈지를 결정합니다. 나머지 상위 비트 **Tag**는 같은 집합에 매핑될 수 있는 수많은 메모리 블록 중 현재 들어있는 블록이 진짜 내가 찾는 주소인지 검증하는 신분증입니다.',
          '집합당 블록 수(`blocksPerSet = k`, 즉 연관도 Associativity)에 따라 캐시는 3가지로 나뉩니다: (1) **Direct-Mapped (`k = 1`)**: 각 메모리 블록이 갈 수 있는 자리가 딱 1곳이라 비교기가 1개뿐이고 Hit Time이 가장 빠르지만, 같은 Set에 매핑되는 두 주소를 번갈아 쓰면 캐시가 텅 비어 있어도 계속 쫓겨나는 충돌 미스(Conflict Miss)에 취약합니다.',
          '(2) **k-Way Set-Associative (`1 < k < totalBlocks`)**: 한 Set에 k개의 슬롯(Way)을 두어 k개 태그를 병렬 비교합니다. 충돌 미스를 극적으로 줄이면서도 비교기 수를 억제해 현대 CPU L1/L2 캐시의 표준입니다. (3) **Fully Associative (`numSets = 1, indexBits = 0`)**: 블록이 캐시 어디든 들어갈 수 있어 충돌 미스가 0이지만, 모든 블록의 태그를 동시에 비교해야 해 면적과 전력이 커 소규모 캐시나 TLB에만 쓰입니다.',
        ],
        bullets: [
          '주소 비트 공식: `offsetBits = log₂(blockSize)`, `indexBits = log₂(numSets)`, `tagBits = addrBits − indexBits − offsetBits`',
          '용량 관계식: `Cache Data Size = numSets × blocksPerSet × blockSize`',
          'Word-Addressed(EECS 370 P4) vs Byte-Addressed(일반 시험): P4에서는 `blockSize`가 **워드 단위**이므로 4워드 블록 ⇒ `offsetBits = 2`! 반면 32비트 바이트 주소에서 16바이트 블록 ⇒ `offsetBits = 4`',
          '캐시 메타데이터 오버헤드: 각 블록(슬롯)마다 데이터 외에 `Valid(1b) + Dirty(Write-Back 시 1b) + Tag(tagBits)` 비트가 SRAM에 추가 필요',
        ],
      },
      {
        heading: '3. 쓰기 정책(Write-Back vs Write-Through), LRU 교체와 3C 미스',
        body: [
          '캐시에 쓰기(`sw`)가 발생할 때 메인 메모리와 일관성을 유지하는 정책은 두 가지입니다. **Write-Through**는 캐시에 쓸 때마다 메인 메모리에도 즉시 동시에 씁니다(구현이 단순하지만 메모리 트래픽이 매우 큼). 반면 **Write-Back**(EECS 370 P4 채택 방식!)은 캐시 블록에만 기록하고 해당 블록의 **`Dirty Bit = 1`**로 표시해 두었다가, 나중에 그 블록이 캐시에서 쫓겨날(Eviction) 때 비로소 수정된 블록 전체를 메모리에 한 번만 기록합니다.',
          '쓰기 미스(Write Miss)가 났을 때 해당 블록을 먼저 메모리에서 캐시로 불러온 뒤 덮어쓰면 **Write-Allocate**(보통 Write-Back과 짝꿍 — P4 방식!), 캐시에 불러오지 않고 메모리에만 직접 쓰면 **No-Write-Allocate**(보통 Write-Through와 짝꿍)입니다.',
          'Set이 가득 찼을 때 어떤 Way를 쫓아낼지 고르는 교체 정책 중 가장 널리 쓰이는 것이 **LRU(Least Recently Used: 가장 오래전에 접근된 블록 교체)**입니다. 캐시 미스의 원인은 **3C 모델**로 분류합니다: (1) **Compulsory(Cold) Miss** — 처음 접근하는 블록이라 무한 크기 캐시에서도 피할 수 없는 미스, (2) **Capacity Miss** — 캐시 총 용량이 작업 집합(Working Set)보다 작아서 발생, (3) **Conflict Miss** — 전체 용량은 충분한데 연관도(k) 부족으로 같은 Set에 몰려 발생.',
        ],
        bullets: [
          'EECS 370 P4 고정 정책: **Write-Back + Write-Allocate + LRU** (Write Hit/Miss 모두 캐시 블록 수정 후 `dirty = 1`, `lru` 갱신!)',
          'Eviction 규칙: 쫓겨나는 victim 블록이 `valid == 1 && dirty == 1`이면 **반드시 먼저 메모리에 Write-Back**한 뒤 새 블록을 메모리에서 읽어와 덮어씀 (`dirty == 0`이면 그냥 버림!)',
          '3C 미스 줄이기: 블록 크기 키우기 → Compulsory 감소(단, Miss Penalty/Conflict 증가); 캐시 용량 키우기 → Capacity 감소; 연관도 k 키우기 → Conflict 감소(단, Hit Time 증가)',
          'LRU 구현 주의: Hit이 나든 Miss 후 새로 채우든, **접근한 Way가 MRU(최신)**가 되며 나머지 Way들의 상대적 오래됨 순서가 유지되어야 함',
        ],
      },
      {
        heading: '4. 가상 메모리(Virtual Memory), 페이지 테이블과 TLB 기초',
        body: [
          '**가상 메모리(Virtual Memory)**는 각 프로세스에게 0번지부터 끝까지 거대하고 연속된 독립 메모리 공간(Virtual Address Space)을 제공하는 추상화입니다. 운영체제와 하드웨어(MMU)는 가상 주소 공간을 고정 크기 **페이지(Page, 보통 4KB = 2¹² 바이트)** 단위로 나누고, 실제 물리 DRAM의 **물리 프레임(Physical Frame)**에 자유롭게(Fully Associative!) 매핑합니다.',
          '가상 주소는 `[ VPN (Virtual Page Number) | Page Offset ]`으로 나뉘며, 하위 `Page Offset`은 변환 없이 그대로 유지되고 상위 `VPN`만 메모리에 저장된 **페이지 테이블(Page Table)**을 조회해 `PPN (Physical Page Number)`으로 번역됩니다. 만약 요청한 페이지가 DRAM에 없고 디스크(SSD)에 있다면(`Valid = 0`) **페이지 폴트(Page Fault)** 예외가 발생해 OS가 디스크에서 페이지를 불러옵니다(수백만 클럭 소요!).',
          '문제는 페이지 테이블 자체가 메인 메모리에 있으므로, 매 메모리 접근마다 "페이지 테이블 읽기 + 실제 데이터 읽기"로 메모리 접근이 2배로 늘어난다는 점입니다. 이를 해결하기 위해 최근 번역한 `(VPN → PPN)` 쌍을 CPU 바로 옆의 초고속 캐시에 저장해 두는 장치가 **TLB(Translation Lookaside Buffer)**입니다. TLB Hit(보통 99%+) 시 1클럭 이내에 즉시 물리 주소를 얻어 L1 캐시에 접근할 수 있습니다.',
        ],
        bullets: [
          '가상 주소 분할: `Page Offset = log₂(Page Size)` (예: 4KB 페이지 ⇒ 12비트), `VPN = VirtualAddrBits − PageOffset`',
          '단일 레벨 페이지 테이블 크기: `(2^VPN_bits) × (PTE 크기)` — 32비트 주소, 4KB 페이지, 4B PTE 기준 `2²⁰ × 4B = 4MB` (프로세스당! 그래서 64비트에서는 다단계 페이지 테이블 사용)',
          '가상 메모리 배치/쓰기 정책: 디스크 접근이 수백만 클럭이라 미스율을 극소화해야 하므로 항상 **Fully Associative + Write-Back + LRU 근사** 사용',
          '주소 변환 순서: CPU 가상 주소 → **TLB 조회** → (TLB Miss 시 Page Table Walk) → 물리 주소 완성 → **L1/L2 캐시 조회** → (Cache Miss 시 DRAM)',
        ],
      },
    ],
    comparisonTable: {
      title: '캐시 매핑 방식 및 쓰기 정책 비교 (EECS 370 시험 핵심)',
      headers: ['구분 / 정책', 'Set 수 (`numSets`)', '비교기 수 (Way)', '장점', '단점 / 주의점'],
      rows: [
        ['Direct-Mapped (1-way)', '총 블록 수 (`B`)', '1개', '가장 빠른 Hit Time, 단순한 하드웨어', 'Conflict Miss에 매우 취약'],
        ['k-Way Set-Associative', '`B / k`', 'k개 병렬 비교', 'Conflict Miss와 Hit Time의 최적 균형', 'LRU 추적 비트 및 k개 비교기 필요'],
        ['Fully Associative', '`1` (`indexBits = 0`)', '`B`개 전체 비교', 'Conflict Miss 완전 제거 (0)', '전력·면적 폭증 (소형 캐시/TLB 전용)'],
        ['Write-Through (+ No-Write-Alloc)', '-', '-', '메모리와 항상 일치, 구현 단순, Dirty bit 불필요', '모든 쓰기가 메모리 트래픽 유발 (Write Buffer 필요)'],
        ['Write-Back (+ Write-Alloc)', '-', '-', '반복 쓰기를 캐시에서 흡수해 메모리 트래픽 최소화', 'Dirty bit 필요, Eviction 시 Write-Back 지연 (P4 방식)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: EECS 370 P4 2-Way Set-Associative Write-Back 캐시 완벽 트레이스',
        problem:
          'Word-Addressed LC-2K 시스템에서 `blockSize = 4 words`, `numSets = 2`, `blocksPerSet = 2` (2-Way Set-Associative, Write-Back, Write-Allocate, LRU) 빈 캐시에 다음 메모리 접근이 순서대로 들어온다:\n`[Read 0, Read 4, Write 2, Read 8, Read 10, Read 16]`.\n각 접근의 `(Tag, Set, Offset)`, Hit/Miss, Dirty 상태, Eviction 및 메모리 블록 전송 횟수를 추적하시오.',
        steps: [
          '1단계 (비트 분할 공식): `offsetBits = log₂(4) = 2`, `indexBits = log₂(2) = 1`. 따라서 `offset = addr & 3`, `set = (addr >> 2) & 1`, `tag = addr >> 3`.',
          '2단계 (`Read 0`, `Read 4`): `0` → (tag=0, set=0, off=0) **Compulsory Miss** → 메모리에서 블록 `[0..3]` 로드(Set 0 W0: tag=0, clean, MRU). `4` → (tag=0, set=1, off=0) **Compulsory Miss** → 블록 `[4..7]` 로드(Set 1 W0: tag=0, clean, MRU).',
          '3단계 (`Write 2`): `2` → (tag=0, set=0, off=2). Set 0 W0의 tag=0과 일치 → **Write Hit (공간적 지역성!)**. Write-Back 정책이므로 메모리에 쓰지 않고 Set 0 W0에 **`dirty = 1`** 설정.',
          '4단계 (`Read 8`, `Read 10`): `8` → (tag=1, set=0, off=0) **Compulsory Miss** → Set 0 빈 슬롯 W1에 블록 `[8..11]` 로드(Set 0: W0=tag0/DIRTY/LRU, W1=tag1/clean/MRU). 다음 `10` → (tag=1, set=0, off=2) **Read Hit** on W1! W1이 MRU 유지, W0는 LRU 유지.',
          '5단계 (`Read 16` — Dirty Eviction!): `16` → (tag=2, set=0, off=0) **Miss**! Set 0이 가득 찼으므로 LRU 희생자 **W0(`tag=0`, 블록 `[0..3]`, `dirty=1`)**를 선택! Dirty이므로 (a) 먼저 `[0..3]`을 메모리에 **Write-Back**(메모리 쓰기 1회)한 뒤, (b) 새 블록 `[16..19]`를 메모리에서 읽어(메모리 읽기) W0에 배치(`tag=2, dirty=0, MRU`).',
        ],
        answer: '총 6회 접근: 2 Hit, 4 Miss (Hit Rate 33.3%). 메모리 전송: 블록 읽기 4회 + Dirty Write-Back 1회 = 총 5블록(20워드).',
      },
      {
        title: '예제 2: 32비트 가상 메모리 주소 분할, 페이지 테이블 크기 및 TLB AMAT 계산',
        problem:
          '32비트 바이트 주소 가상 메모리 시스템에서 페이지 크기는 `4 KB (2¹² B)`, 물리 메모리는 `64 MB (2²⁶ B)`, 페이지 테이블 엔트리(PTE) 크기는 `4 B`이다. (1) VPN, PPN, Page Offset 비트 수와 단일 레벨 페이지 테이블 총 크기를 구하고, (2) TLB 접근 1ns(Hit Rate 95%), 물리 메모리 접근 50ns(Page Fault 0% 가정)일 때 주소 변환 + 데이터 읽기의 평균 접근 시간(AMAT)을 구하시오.',
        steps: [
          '1단계 (Page Offset 비트 수): 페이지 크기 `4 KB = 2¹² B`이므로 `Page Offset = 12 bits`입니다.',
          '2단계 (VPN & PPN 비트 수): 가상 주소 32비트 중 오프셋을 뺀 `VPN = 32 - 12 = 20 bits`(가상 페이지 수 = `2²⁰ = 1,048,576`개). 물리 메모리 `64 MB = 2²⁶ B`이므로 물리 주소 26비트 ⇒ `PPN = 26 - 12 = 14 bits`(물리 프레임 수 = `2¹⁴ = 16,384`개).',
          '3단계 (단일 레벨 페이지 테이블 크기): `페이지 수 × PTE 크기 = 2²⁰ × 4 B = 4 MB`입니다.',
          '4단계 (TLB Hit / Miss별 접근 시간): TLB Hit 시 `TLB(1ns) + 실제 데이터 메모리(50ns) = 51ns`. TLB Miss 시 `TLB(1ns) + 페이지 테이블 메모리 읽기(50ns) + 실제 데이터 메모리(50ns) = 101ns`.',
          '5단계 (AMAT 계산): `AMAT = 1 + 0.05 × 50 + 50 = 53.5 ns` (또는 `0.95 × 51 + 0.05 × 101 = 48.45 + 5.05 = 53.5 ns`). TLB 덕분에 페이지 테이블 오버헤드를 50ns에서 3.5ns로 93% 절감했습니다!',
        ],
        answer: '(1) Offset=12b, VPN=20b, PPN=14b, 페이지 테이블 크기 = 4 MB. (2) 평균 메모리 접근 시간 = `53.5 ns`.',
      },
    ],
    codeExample: {
      title: 'EECS 370 P4 캐시 시뮬레이터 핵심 C 구현 (Tag/Set/Offset, LRU, Dirty Write-Back)',
      language: 'c',
      code: `#include <stdint.h>

#define MAX_CACHE_BLOCKS 256
#define MAX_BLOCK_WORDS  256

typedef struct {
    int data[MAX_BLOCK_WORDS];
    int valid, dirty, tag, lruLabel; // lruLabel이 클수록 오래됨(0 = MRU)
} Block;

typedef struct {
    Block blocks[MAX_CACHE_BLOCKS];
    int blockSize, numSets, blocksPerSet;
    int offsetBits, indexBits;
} Cache;

static void updateLRU(Cache* c, int setBase, int accessedWay) {
    int oldLru = c->blocks[setBase + accessedWay].lruLabel;
    for (int w = 0; w < c->blocksPerSet; ++w) {
        if (c->blocks[setBase + w].valid && c->blocks[setBase + w].lruLabel < oldLru)
            c->blocks[setBase + w].lruLabel++;
    }
    c->blocks[setBase + accessedWay].lruLabel = 0; // 방금 접근한 Way가 MRU!
}

// writeFlag=0: Read (값 반환), writeFlag=1: Write (writeData 기록)
int cacheAccess(Cache* c, int mem[], int addr, int writeFlag, int writeData) {
    int offset = addr & ((1 << c->offsetBits) - 1);
    int setIdx = (addr >> c->offsetBits) & ((1 << c->indexBits) - 1);
    int tag    = addr >> (c->offsetBits + c->indexBits);
    int base   = setIdx * c->blocksPerSet;

    // 1) Hit 검사
    for (int w = 0; w < c->blocksPerSet; ++w) {
        Block* b = &c->blocks[base + w];
        if (b->valid && b->tag == tag) {
            updateLRU(c, base, w);
            if (writeFlag) { b->data[offset] = writeData; b->dirty = 1; }
            return b->data[offset];
        }
    }

    // 2) Miss: 빈 슬롯 우선, 없으면 lruLabel 최대(가장 오래된) Victim 선택
    int victim = -1, maxLru = -1;
    for (int w = 0; w < c->blocksPerSet; ++w) {
        if (!c->blocks[base + w].valid) { victim = w; break; }
        if (c->blocks[base + w].lruLabel > maxLru) {
            maxLru = c->blocks[base + w].lruLabel; victim = w;
        }
    }
    Block* vb = &c->blocks[base + victim];

    // 3) Dirty Eviction이면 반드시 먼저 메모리에 Write-Back!
    if (vb->valid && vb->dirty) {
        int evictAddr = ((vb->tag << c->indexBits) | setIdx) << c->offsetBits;
        for (int i = 0; i < c->blockSize; ++i) mem[evictAddr + i] = vb->data[i];
    }

    // 4) 메모리에서 새 블록 Fetch (Write-Allocate 포함)
    int blockStart = addr & ~((1 << c->offsetBits) - 1);
    for (int i = 0; i < c->blockSize; ++i) vb->data[i] = mem[blockStart + i];
    vb->valid = 1; vb->dirty = writeFlag; vb->tag = tag;
    vb->lruLabel = c->blocksPerSet; // updateLRU가 모든 기존 valid 블록을 +1 하도록 유도
    updateLRU(c, base, victim);
    if (writeFlag) vb->data[offset] = writeData;
    return vb->data[offset];
}`,
      walkthrough: [
        '주소 분할 3줄(`offset`, `setIdx`, `tag`)은 Fully Associative(`indexBits == 0`)에서도 `(1 << 0) - 1 == 0`이므로 `setIdx = 0`으로 예외 분기 없이 깔끔하게 동작합니다.',
        'Dirty Eviction 시 쫓겨나는 블록의 원래 메모리 시작 주소를 복원하는 식 `((vb->tag << c->indexBits) | setIdx) << c->offsetBits`는 EECS 370 P4에서 가장 많이 틀리는 핵심 한 줄입니다.',
        '`blockStart = addr & ~((1 << c->offsetBits) - 1)`은 하위 `offsetBits`만 0으로 밀어 현재 요청 주소가 속한 블록의 정확한 시작 주소를 구합니다.',
        'Write Miss일 때도 새 블록 전체를 먼저 메모리에서 읽어온 뒤(`Write-Allocate`), 요청한 `offset`만 덮어쓰고 `dirty = 1`로 설정합니다.',
      ],
    },
    pitfalls: [
      'P4에서 Eviction 주소 복원 실수: 쫓겨나는 블록의 `tag`와 `setIdx`를 합쳐 왼쪽 시프트할 때 `offsetBits`만 시프트하고 `indexBits`를 빠뜨리거나, 반대로 새 요청 `addr` 위치에 구 블록을 덮어써 메모리를 파괴하는 치명적 버그가 자주 발생합니다.',
      'Write Hit에서 `dirty = 1` 설정 누락: 처음에 `Read`로 불러온 Clean 블록(`dirty = 0`)에 나중에 `Write Hit`이 발생했을 때 반드시 `dirty = 1`로 바꿔야 추후 Eviction 시 변경사항이 메모리에 반영됩니다.',
      'Byte-Addressed와 Word-Addressed 혼동: EECS 370 P4는 Word-Addressed(1주소 = 1워드)이지만, 기말고사 문제의 상당수는 32비트 Byte-Addressed(1주소 = 1바이트)로 출제됩니다. 문제 첫 줄의 주소 단위를 반드시 밑줄 치고 풀어야 합니다!',
      'LRU를 전역 카운터가 아닌 Set별 랭크로 구현할 때 Miss 시 신규 블록을 삽입하기 전 `lruLabel` 초기화를 잘못해 기존 블록의 랭크가 증가하지 않는 버그(위 코드처럼 `c->blocksPerSet`으로 초기화 후 `updateLRU` 호출 시 안전).',
    ],
    practiceTask:
      '32비트 바이트 주소(Byte-Addressed) CPU에 총 데이터 용량 `64 KB`, `4-Way Set-Associative`, 블록 크기 `64 Bytes`, Write-Back 정책을 사용하는 캐시가 있다. (1) Block Offset, Set Index, Tag 비트 수를 각각 구하고, (2) Valid(1b), Dirty(1b), Tag를 모두 포함한 캐시 전체 SRAM 크기(단위: 비트 및 대략적 KB, LRU 비트 제외)를 계산하시오.',
    practiceHint:
      '`총 블록 수 = 64 KB / 64 B`, `numSets = 총 블록 수 / 4` 순서로 구한 뒤, `전체 SRAM = 총 블록 수 × (데이터 비트 + 1 + 1 + tagBits)`를 계산하세요.',
    practiceSolution:
      '1) 비트 수 계산:\n- `Block Offset = log₂(64) = 6 bits`.\n- 총 블록 수 = `64 KB / 64 B = 2¹⁶ / 2⁶ = 2¹⁰ = 1024`개.\n- `numSets = 1024 / 4 = 256 = 2⁸` ⇒ `Set Index = 8 bits`.\n- `Tag = 32 - 8 - 6 = 18 bits`.\n2) 전체 SRAM 크기:\n- 블록 1개당 데이터 = `64 B × 8 = 512 bits`.\n- 블록 1개당 메타데이터 = `Valid(1) + Dirty(1) + Tag(18) = 20 bits`.\n- 총 비트 수 = `1024 × (512 + 20) = 1024 × 532 = 544,768 bits` = `68,096 Bytes` = **`66.5 KB`** (데이터 64 KB + 메타데이터 2.5 KB).',
    quizzes: [
      {
        question: '32비트 바이트 주소 시스템에서 데이터 용량 32 KB, 2-Way Set-Associative, 블록 크기 32 Bytes인 캐시의 `(Tag, Set Index, Block Offset)` 비트 분할로 올바른 것은?',
        options: [
          '(18, 9, 5)',
          '(17, 10, 5)',
          '(19, 8, 5)',
          '(18, 10, 4)',
        ],
        answerIndex: 0,
        explanation:
          '`Block Offset = log₂(32) = 5 bits`. 총 블록 수 = `32 KB / 32 B = 1024`개, 2-Way이므로 `numSets = 1024 / 2 = 512 = 2⁹` ⇒ `Set Index = 9 bits`. `Tag = 32 - 9 - 5 = 18 bits`.',
      },
      {
        question: '1단계 캐시에서 Hit Time = 1 사이클, Miss Penalty = 100 사이클이다. Miss Rate가 5%에서 2%로 개선되었다면 AMAT는 얼마에서 얼마로 줄어드는가?',
        options: [
          '6 사이클 → 3 사이클',
          '5 사이클 → 2 사이클',
          '5.95 사이클 → 2.98 사이클',
          '101 사이클 → 51 사이클',
        ],
        answerIndex: 0,
        explanation:
          '`AMAT = Hit Time + Miss Rate × Miss Penalty`이므로 기존 `1 + 0.05 × 100 = 6` 사이클에서 개선 후 `1 + 0.02 × 100 = 3` 사이클로 무려 2배 빨라집니다!',
      },
      {
        question: 'Write-Back + Write-Allocate 캐시에서 Clean 상태(`dirty = 0`)인 블록이 LRU 교체로 Eviction될 때 메인 메모리에 대해 수행되는 작업은?',
        options: [
          '쫓겨나는 블록을 메모리에 먼저 쓰고 새 블록을 읽어온다.',
          '쫓겨나는 블록은 수정되지 않았으므로 그냥 버리고, 새 블록만 메모리에서 읽어온다.',
          '아무 메모리 작업도 하지 않는다.',
          '캐시 전체를 플러시한다.',
        ],
        answerIndex: 1,
        explanation:
          '`dirty == 0`은 캐시 블록의 내용이 메인 메모리와 완전히 동일함을 뜻하므로 Write-Back이 필요 없이 즉시 덮어쓰고 새 블록만 Fetch하면 됩니다.',
      },
      {
        question: '가상 메모리 시스템에서 페이지 크기를 4 KB에서 16 KB로 4배 키웠을 때 발생하는 변화로 옳은 것은?',
        options: [
          '단일 레벨 페이지 테이블의 엔트리 수가 4배로 증가한다.',
          'Page Offset 비트 수가 2비트 줄어든다.',
          '단일 레벨 페이지 테이블의 엔트리 수가 1/4로 줄어들고, 같은 엔트리 수의 TLB가 커버할 수 있는 메모리 범위(TLB Reach)가 4배 커진다.',
          '내부 단편화(Internal Fragmentation)가 줄어든다.',
        ],
        answerIndex: 2,
        explanation:
          '페이지가 4배 커지면 Page Offset이 12→14비트로 2비트 늘고 VPN이 2비트 줄어 페이지 테이블 크기가 1/4이 되며 TLB 1엔트리가 4배 넓은 영역을 커버합니다(단, 마지막 페이지의 미사용 공간인 내부 단편화는 커질 수 있음).',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트 (P4 캐시 시뮬레이터 Spec)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'MIT 6.004 Computation Structures (Caches & Virtual Memory 강의)',
        url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
        type: 'video',
      },
    ],
  },
};
