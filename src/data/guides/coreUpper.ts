import { TopicStudyGuide } from '../../types';

export const CORE_UPPER_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 370 · Intro to Computer Organization =====================
  'um-370-1': {
    summary:
      'EECS 370은 UMich 고유 교육용 RISC 아키텍처인 LC-2K(32비트, 8개 레지스터, 8개 명령어)를 직접 어셈블·시뮬레이션하면서 컴퓨터 하드웨어의 작동 원리를 바닥부터 이해합니다.',
    keyPoints: [
      {
        title: '2의 보수와 IEEE 754 부동소수점',
        detail:
          'n비트 2의 보수 범위는 [-2^(n-1), 2^(n-1)-1]. 부동소수점은 [Sign(1) | Exponent(8, bias 127) | Mantissa(23)] 구조이며 0.1 같은 10진 소수는 2진 반올림 오차가 생깁니다.',
      },
      {
        title: 'LC-2K 명령어 형식 (R, I, J, O-type)',
        detail:
          '모든 명령어는 32비트 고정 길이. add/nor(R-type), lw/sw/beq(I-type, 16비트 부호 있는 offsetField), jalr(J-type), halt/noop(O-type). reg0은 항상 0입니다.',
      },
      {
        title: '비트 마스킹과 부호 확장(Sign Extension)',
        detail:
          'C로 LC-2K 어셈블러/시뮬레이터(P1)를 짤 때 <<, >>, &, | 비트 연산과 16비트 음수 offset을 32비트로 부호 확장하는 convertNum()이 핵심입니다.',
      },
    ],
    codeOrExample: {
      title: 'LC-2K I-type 기계어 인코딩 & 16비트 부호 확장 (C)',
      content: `// LC-2K I-type: [31:25 unused | 24:22 opcode | 21:19 regA | 18:16 regB | 15:0 offset]
int encode_i(int op, int regA, int regB, int offset) {
    return (op << 22) | (regA << 19) | (regB << 16) | (offset & 0xFFFF);
}

// 16비트 2의 보수 -> 32비트 int 부호 확장 (EECS 370 P1 필수 함수!)
int convertNum(int num) {
    if (num & (1 << 15)) num -= (1 << 16);
    return num;
}`,
    },
    pitfalls: [
      'LC-2K beq 분기 오프셋은 현재 PC가 아니라 "PC + 1" 기준입니다! (target = PC + 1 + offset → offset = target - (PC + 1)).',
      'offset & 0xFFFF 마스크를 빼먹고 음수 offset을 OR(|)하면 상위 비트가 전부 1로 덮여 opcode와 레지스터 비트가 망가집니다!',
    ],
    practiceTask:
      'float.exposed에서 -3.75의 IEEE 754 비트를 확인하고, LC-2K 어셈블리로 1부터 5까지 합을 구하는 간단한 루프(add, beq, lw, halt)를 손으로 작성해 보세요.',
    quizzes: [
      {
        question: 'LC-2K에서 주소 10번에 있는 beq 명령어가 주소 7번 레이블로 분기할 때, 명령어에 인코딩되는 offsetField 값은?',
        options: ['-3', '-4', '3', '-2'],
        answerIndex: 1,
        explanation:
          'LC-2K beq의 목적지 주소는 (PC + 1) + offset 이므로 7 = (10 + 1) + offset → offset = -4입니다.',
      },
      {
        question: '음수 offset(-4)을 LC-2K 32비트 I-type 명령어 하위 16비트에 OR(|)로 합칠 때 반드시 (offset & 0xFFFF)를 적용하는 이유는?',
        options: [
          '속도를 높이기 위해',
          '음수 32비트 int의 상위 16비트가 모두 1이므로 마스킹하지 않으면 opcode·레지스터 비트를 덮어쓰기 때문',
          '부동소수점 변환을 위해',
          '레지스터 0을 1로 바꾸기 위해',
        ],
        answerIndex: 1,
        explanation:
          '2의 보수에서 -4는 0xFFFFFFFC이므로 하위 16비트(0xFFFC)만 남기지 않으면 상위 비트의 1들이 opcode/regA/regB 필드를 오염시킵니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'Float Exposed — IEEE 754 인터랙티브 시각화',
        url: 'https://float.exposed/',
        type: 'interactive',
      },
    ],
  },

  'um-370-2': {
    summary:
      'EECS 370 P2(Assembler & Linker)와 함수 호출 규약(Calling Convention) 단원입니다. 여러 .c/.as 파일이 오브젝트 파일(.obj)을 거쳐 하나의 실행 파일로 링크되는 과정과, 어셈블리 레벨에서 재귀 함수 스택 프레임이 동작하는 원리를 배웁니다.',
    keyPoints: [
      {
        title: '오브젝트 파일 4영역과 Linker의 역할',
        detail:
          'Header, Text(기계어), Data(전역 변수), Symbol Table(전역 심볼 정의 위치), Relocation Table(링크 시 주소 수정이 필요한 명령어 목록). 링커는 각 파일의 Text/Data를 합치고 주소를 재배치(Relocate)합니다.',
      },
      {
        title: 'Local Label vs Global Label',
        detail:
          'EECS 370 규칙: 소문자 시작 레이블은 파일 내부 전용(Local), 대문자 시작 레이블은 다른 파일에서도 참조 가능한 전역(Global) 심볼입니다. 중복 전역 정의나 미정의 전역 심볼(Stack 제외)은 링크 에러!',
      },
      {
        title: 'Caller-saved vs Callee-saved 레지스터 & 스택 프레임',
        detail:
          '함수 호출 시 인자·복귀 주소(RA)·보존 레지스터를 스택에 push/pop합니다. Caller-saved는 호출자가 필요하면 호출 전 저장, Callee-saved는 피호출자가 쓸 때 진입 시 저장·복귀 전 복원합니다.',
      },
    ],
    codeOrExample: {
      title: '링커 주소 재배치 (Relocation) 흐름',
      content: `File0: textSize=4, dataSize=2   | File1: textSize=3, dataSize=1
합친 실행 파일 메모리 배치:
  [0..3]  File0 Text
  [4..6]  File1 Text  (+4 오프셋!)
  [7..8]  File0 Data  (+7 오프셋!)
  [9]     File1 Data  (+9 오프셋!)

→ 링커는 Relocation Table을 순회하며 lw/sw/.fill의 주소를 최종 위치로 보정!`,
    },
    pitfalls: [
      '어셈블러는 beq(PC-상대 분기)에 미정의 전역 레이블을 허용하지 않습니다(beq는 같은 파일 내 로컬/정의된 레이블로만 분기 가능).',
      '스택에 저장한 순서와 정반대(LIFO) 순서로 pop해야 레지스터와 복귀 주소가 꼬이지 않습니다.',
    ],
    practiceTask:
      '재귀 팩토리얼 함수 fact(n)을 호출 규약에 맞춰 스택에 복귀 주소(ra)와 n을 저장·복원하는 어셈블리 의사코드로 작성하고, fact(3) 실행 시 스택 변화를 그려 보세요.',
    quizzes: [
      {
        question: '링커(Linker)가 여러 오브젝트 파일(.obj)을 하나의 실행 파일로 합칠 때, 다른 파일에 정의된 전역 변수나 함수의 최종 주소를 채워 넣기 위해 참고하는 두 테이블은?',
        options: [
          '페이지 테이블과 TLB',
          '심볼 테이블(Symbol Table)과 재배치 테이블(Relocation Table)',
          '해시 테이블과 B+Tree',
          '진리표와 카르노 맵',
        ],
        answerIndex: 1,
        explanation:
          '심볼 테이블에서 전역 심볼의 최종 주소를 찾고, 재배치 테이블에 기록된 명령어/데이터 위치의 주소를 수정합니다.',
      },
      {
        question: '함수 호출 규약에서 Callee-saved(피호출자 보존) 레지스터를 피호출 함수가 내부 연산에 사용하고 싶을 때 올바른 규칙은?',
        options: [
          '아무 조치 없이 덮어써도 된다',
          '함수 시작 시 스택에 백업하고, 리턴하기 전에 원래 값으로 복원해야 한다',
          '호출자(Caller)가 매번 0으로 초기화한다',
          '전역 변수로만 사용한다',
        ],
        answerIndex: 1,
        explanation:
          'Callee-saved 레지스터는 함수 호출 전후 값이 보존되어야 하므로, 피호출 함수가 수정할 경우 반드시 스택에 저장 후 복귀 전 복원해야 합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 코스 사이트 (Linker & Calling Convention)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'Compiler Explorer (Godbolt) — 함수 호출 스택 어셈블리 확인',
        url: 'https://godbolt.org/',
        type: 'interactive',
      },
    ],
  },

  'um-370-3': {
    summary:
      '논리 게이트·멀티플렉서·플립플롭이 모여 실제로 명령어를 실행하는 프로세서 데이터패스(Datapath)를 이룹니다. 싱글사이클과 멀티사이클의 클럭 주기·CPI 차이를 정량적으로 계산할 줄 알아야 합니다.',
    keyPoints: [
      {
        title: '조합 회로 vs 순차 회로',
        detail:
          '조합 회로(ALU, MUX, Adder)는 지연 시간 후 입력이 즉시 출력에 반영됩니다. 순차 회로(PC, 레지스터 파일)는 클럭 엣지에 맞춰 상태를 갱신합니다.',
      },
      {
        title: '싱글사이클(Single-Cycle) 데이터패스',
        detail:
          '모든 명령어를 1클럭에 끝냅니다(CPI = 1). 하지만 클럭 주기를 "가장 느린 명령어(보통 lw: IF+ID+EX+MEM+WB)"에 맞춰야 해서 비효율적입니다.',
      },
      {
        title: '멀티사이클(Multi-Cycle) 데이터패스',
        detail:
          '명령어를 여러 짧은 클럭 단계로 쪼개어 beq는 3클럭, add는 4클럭, lw는 5클럭만 씁니다. 하드웨어(ALU, 메모리)를 재사용하고 FSM 제어 유닛으로 제어합니다.',
      },
    ],
    codeOrExample: {
      title: 'CPU 실행 시간 공식 (성능 비교의 절대 공식)',
      content: `실행 시간 (Execution Time)
  = 명령어 수 (IC) × 명령어당 평균 클럭 수 (CPI) × 클럭 주기 (Clock Cycle Time)

예) 싱글사이클: 클럭 주기 = 10ns, CPI = 1.0 → 명령어당 10ns
    멀티사이클: 클럭 주기 = 2.5ns, 평균 CPI = 3.8 → 명령어당 9.5ns`,
    },
    pitfalls: [
      '클럭 주파수(GHz)가 높다고 무조건 빠른 CPU가 아닙니다! 반드시 IC × CPI × Clock Cycle Time 세 요소의 곱으로 비교해야 합니다.',
      '싱글사이클에서는 한 클럭 안에 명령어 읽기와 데이터 읽기(lw)를 동시에 하므로 명령어 메모리와 데이터 메모리가 물리적으로 분리되어 있어야 합니다.',
    ],
    practiceTask:
      '명령어 비율이 add 40%(4클럭), lw 30%(5클럭), sw 20%(4클럭), beq 10%(3클럭)일 때 멀티사이클 CPU의 평균 CPI를 직접 계산해 보세요(정답: 4.2).',
    quizzes: [
      {
        question: '싱글사이클(Single-Cycle) 프로세서의 클럭 주기(Clock Cycle Time)를 결정하는 기준은 무엇인가요?',
        options: [
          '가장 빠른 명령어(noop)의 지연 시간',
          '가장 긴 임계 경로(Critical Path)를 가진 명령어(보통 lw)의 전체 실행 시간',
          '모든 명령어 지연 시간의 평균',
          'ALU 덧셈 시간만',
        ],
        answerIndex: 1,
        explanation:
          '모든 명령어가 1클럭 내에 완료되어야 하므로 가장 느린 명령어(lw)가 끝날 때까지 기다릴 수 있는 클럭 주기를 써야 합니다.',
      },
      {
        question: 'CPU의 총 프로그램 실행 시간을 나타내는 올바른 공식은?',
        options: [
          'IC + CPI + Clock Period',
          'IC × CPI × Clock Period',
          'IC / (CPI × Clock Period)',
          'CPI × Clock Frequency',
        ],
        answerIndex: 1,
        explanation: '총 시간 = 명령어 개수(IC) × 명령어당 사이클(CPI) × 사이클당 시간(Clock Period)입니다.',
      },
    ],
    resources: [
      {
        label: 'Nand2Tetris — 논리 게이트부터 CPU 데이터패스 만들기',
        url: 'https://www.nand2tetris.org/',
        type: 'interactive',
      },
      {
        label: 'UMich EECS 370 공식 사이트',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
    ],
  },

  'um-370-4': {
    summary:
      'EECS 370 P3(Pipeline Simulator)의 핵심입니다. IF-ID-EX-MEM-WB 5단계 파이프라인 레지스터가 클럭마다 상태를 전달하며, 데이터 해저드(포워딩 + Load-Use 스톨)와 제어 해저드(분기 예측 + 플러시)를 정확히 추적해야 합니다.',
    keyPoints: [
      {
        title: '파이프라인 레지스터 (IF/ID, ID/EX, EX/MEM, MEM/WB)',
        detail:
          '각 단계 사이에 파이프라인 레지스터를 두어 한 클럭에 5개 명령어가 동시에 다른 단계를 실행하게 만듭니다. 이상적 CPI ≈ 1이지만 클럭 주기는 멀티사이클처럼 짧습니다.',
      },
      {
        title: '데이터 해저드: Forwarding & Load-Use 1클럭 Stall',
        detail:
          'EX/MEM 또는 MEM/WB에서 계산된 최신 값을 레지스터 파일 대신 바로 EX 입력으로 포워딩(MUX 선택)합니다. 단, lw 직후 바로 그 레지스터를 쓰면 MEM이 끝나야 값이 나오므로 반드시 1클럭 Stall(noop 삽입)이 필요합니다.',
      },
      {
        title: '제어 해저드: 분기 예측(Predict Not-Taken / BTB) & Flush',
        detail:
          'beq의 분기 여부는 EX(또는 MEM)에서 확정됩니다. 예측이 틀리면 이미 파이프라인에 들어온 잘못된 명령어들을 noop으로 비워야(Flush) 합니다.',
      },
    ],
    codeOrExample: {
      title: '포워딩 우선순위 (가장 최신 명령어 우선!)',
      content: `add 1 2 3    # (1) 오래된 명령어 → 현재 MEM/WB에 있음
add 1 1 4    # (2) 최신 명령어   → 현재 EX/MEM에 있음!
add 5 1 6    # (3) 현재 EX 단계에서 reg1이 필요

→ reg1이 EX/MEM과 MEM/WB 둘 다에 존재할 때는
  반드시 더 최신인 EX/MEM에서 포워딩해야 함!`,
    },
    pitfalls: [
      'EECS 370 P3에서 reg1이 EX/MEM과 MEM/WB 둘 다에 쓰기 예정일 때 MEM/WB 값을 포워딩하면 구버전 값을 읽는 치명적 버그가 생깁니다. 항상 EX/MEM > MEM/WB > WB/END 우선순위!',
      '파이프라인 시뮬레이터에서 state를 in-place로 수정하면 앞 단계 변경이 뒷 단계 읽기에 섞입니다. 반드시 newState에 쓰고 클럭 끝에 state = newState로 한꺼번에 갱신하세요.',
    ],
    practiceTask:
      'lw 1 0 5 / add 2 1 3 / beq 2 0 done 순서의 3개 명령어가 포워딩이 있는 5단계 파이프라인을 통과할 때 몇 클럭이 걸리는지(스톨 위치 포함) 파이프라인 다이어그램을 그려 보세요.',
    quizzes: [
      {
        question: '5단계 파이프라인에서 포워딩(Forwarding)이 완벽히 구현되어 있어도 1클럭 스톨(Stall)이 불가피한 경우는?',
        options: [
          'add 직후 add가 같은 레지스터를 읽을 때',
          'lw 직후 바로 다음 명령어가 lw의 목적지 레지스터를 EX에서 읽을 때 (Load-Use)',
          '서로 다른 레지스터를 쓰는 두 명령어 사이',
          'noop 다음 add가 올 때',
        ],
        answerIndex: 1,
        explanation:
          'lw는 MEM 단계가 끝나야 메모리에서 데이터를 얻는데, 바로 다음 명령어는 그 시점에 이미 EX 단계에 진입해 있으므로 1클럭 지연이 필수입니다.',
      },
      {
        question: 'EX 단계에서 필요한 레지스터 값이 EX/MEM 레지스터와 MEM/WB 레지스터 둘 다의 쓰기 대상일 때, 어느 쪽에서 포워딩해야 할까요?',
        options: [
          'MEM/WB (더 먼저 실행된 명령어)',
          'EX/MEM (가장 최근에 값을 갱신한 최신 명령어)',
          '레지스터 파일에서 직접 읽는다',
          '아무 쪽이나 상관없다',
        ],
        answerIndex: 1,
        explanation:
          '프로그램 순서상 직전 명령어(EX/MEM)가 가장 최신 값을 계산했으므로 EX/MEM 포워딩이 최우선입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 사이트 (Pipelining)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'Wikipedia — 명령어 파이프라인과 해저드',
        url: 'https://ko.wikipedia.org/wiki/%EB%AA%85%EB%A0%B9%EC%96%B4_%ED%8C%8C%EC%9D%B4%ED%94%84%EB%9D%BC%EC%9D%B8',
        type: 'doc',
      },
    ],
  },

  'um-370-5': {
    summary:
      'EECS 370 P4(Cache Simulator)와 가상 메모리 기초입니다. 메모리 주소를 [Tag | Set Index | Block Offset]으로 쪼개고, Write-Back/Write-Allocate 캐시와 TLB·페이지 테이블 주소 변환을 정확히 계산할 수 있어야 합니다.',
    keyPoints: [
      {
        title: '주소 비트 분할 공식 (370 시험 절대 빈출)',
        detail:
          'Offset 비트 = log₂(블록 크기), Set Index 비트 = log₂(셋 개수 = 총 블록 수 / Associativity), Tag 비트 = 전체 주소 비트 - Index - Offset.',
      },
      {
        title: '매핑 방식 & 쓰기/교체 정책',
        detail:
          'Direct-Mapped(1-way), Set-Associative(k-way), Fully-Associative(셋 1개). EECS 370 P4는 Write-Back(Dirty Bit) + Write-Allocate(쓰기 미스 시 블록 로드) + LRU 교체 정책을 구현합니다.',
      },
      {
        title: '가상 메모리(Paging)와 TLB',
        detail:
          '가상 주소 [VPN | Page Offset] → TLB(고속 캐시) 또는 RAM의 페이지 테이블을 조회해 [PPN | Page Offset] 물리 주소로 변환합니다.',
      },
    ],
    codeOrExample: {
      title: '캐시 주소 비트 계산 연습 (32비트 주소, 바이트 주소 지정)',
      content: `조건: 캐시 총 크기 = 16KB, 블록 크기 = 64B, 4-way Set-Associative
  1) 총 블록 수  = 16KB / 64B = 256 블록
  2) 셋(Set) 수  = 256 / 4    = 64 셋
  3) Block Offset = log₂(64)  = 6 bits
  4) Set Index    = log₂(64)  = 6 bits
  5) Tag          = 32 - 6 - 6 = 20 bits`,
    },
    pitfalls: [
      'LC-2K는 바이트(1B) 단위가 아니라 "워드(Word)" 단위 주소 지정이므로 P4 구현 시 blockSize가 워드 수인지 바이트 수인지 꼭 확인하세요.',
      'Write-Back 캐시에서 블록이 쫓겨날(Evict) 때 Dirty Bit가 1이면 반드시 주 메모리에 다시 써야(Write-back) 하고, 0이면 그냥 버립니다.',
    ],
    practiceTask:
      '총 8블록, 블록당 1워드, 2-way Set-Associative(LRU) 캐시에 주소 [0, 4, 0, 8, 4, 12]가 순서대로 접근될 때 각 접근의 Hit/Miss 여부와 교체되는 블록을 손으로 추적해 보세요.',
    quizzes: [
      {
        question: '32비트 바이트 주소 체계에서 캐시 크기 8KB, 블록 크기 32B, 2-way Set-Associative일 때 Set Index 비트 수는?',
        options: ['5 bits', '7 bits', '8 bits', '19 bits'],
        answerIndex: 1,
        explanation:
          '총 블록 = 8192 / 32 = 256개, 셋 수 = 256 / 2 = 128 = 2⁷이므로 Set Index는 7비트입니다. (Offset 5비트, Tag 20비트)',
      },
      {
        question: 'Write-Back + Write-Allocate 정책을 쓰는 캐시에서 Write Miss가 발생했을 때 일어나는 동작은?',
        options: [
          '캐시를 건드리지 않고 주 메모리에만 쓴다',
          '주 메모리에서 해당 블록을 캐시로 불러온 뒤 캐시에서 수정하고 Dirty Bit를 1로 설정한다',
          '캐시 전체를 비운다',
          'Page Fault를 발생시킨다',
        ],
        answerIndex: 1,
        explanation:
          'Write-Allocate는 쓰기 미스 시 블록을 캐시로 가져오고, Write-Back은 주 메모리 반영을 나중(Evict 시점)으로 미루며 Dirty Bit를 1로 표시합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 370 공식 사이트 (Caches & Virtual Memory)',
        url: 'https://eecs370.github.io/',
        type: 'doc',
      },
      {
        label: 'MIT 6.004 — Caches & Memory Hierarchy',
        url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
        type: 'video',
      },
    ],
  },

  // ===================== EECS 376 · Foundations of Computer Science =====================
  'um-376-1': {
    summary:
      'EECS 376 초반부는 "코드 짜기"보다 "왜 이 알고리즘이 항상 최적해를 내는지 수학적으로 증명하기"에 집중합니다. 분할 정복(Karatsuba), 그리디 교환 논증, DP 정당성 귀납 증명을 다룹니다.',
    keyPoints: [
      {
        title: '분할 정복 최적화: Karatsuba 정수 곱셈',
        detail:
          'n자리 두 수 곱셈을 4번 대신 3번의 n/2자리 곱셈으로 줄여 T(n) = 3T(n/2) + O(n) → Θ(n^(log₂3)) ≈ Θ(n^1.585)로 O(n²) 장벽을 깹니다.',
      },
      {
        title: '그리디 정당성 증명: Exchange Argument & Greedy Stays Ahead',
        detail:
          '임의의 최적해 O가 그리디 해 G와 처음 달라지는 지점을 찾아, O의 선택을 G의 선택으로 교체해도 해가 여전히 유효하고 비용이 나빠지지 않음을 귀납적으로 보입니다.',
      },
      {
        title: 'DP 정당성 증명 (강한 귀납법)',
        detail:
          '부분 문제 크기 순으로 OPT(i)가 진짜 최적값임을 기저 사례와 점화식 전수 비교로 증명합니다.',
      },
    ],
    codeOrExample: {
      title: 'Karatsuba 곱셈 핵심 트릭 (4회 → 3회 재귀 호출)',
      content: `x = a·2^(n/2) + b,   y = c·2^(n/2) + d
x·y = ac·2^n + (ad + bc)·2^(n/2) + bd

핵심: ad + bc = (a + b)(c + d) - ac - bd
→ ac, bd, (a+b)(c+d) 단 3번의 곱셈만으로 해결!
  T(n) = 3T(n/2) + O(n)  →  Θ(n^1.585)`,
    },
    pitfalls: [
      '그리디 알고리즘이 예시 2~3개에서 잘 작동한다고 증명된 것이 아닙니다. EECS 376에서는 반례 1개를 찾거나, 일반적 최적해 O에 대한 교환 논증을 써야 점수를 받습니다.',
      'DP에서 부분 문제 간 의존 그래프에 사이클이 없어야(DAG) 올바른 계산 순서가 존재합니다.',
    ],
    practiceTask:
      '활동 선택 문제(종료 시간 빠른 순 선택)가 항상 최대 활동 개수를 보장함을 Exchange Argument(교환 논증) 4~5문장으로 직접 써서 증명해 보세요.',
    quizzes: [
      {
        question: 'Karatsuba 곱셈 알고리즘이 기존 초등학교 방식 O(n²)보다 빨라질 수 있는 결정적 이유는?',
        options: [
          '재귀 깊이를 log n에서 1로 줄여서',
          '크기 n/2 부분 문제 호출 횟수를 4번에서 3번으로 줄여서 (T(n) = 3T(n/2) + O(n))',
          '해시 테이블을 사용해서',
          '그리디 선택을 사용해서',
        ],
        answerIndex: 1,
        explanation:
          '마스터 정리에서 a가 4→3으로 줄면서 n^(log₂4)=n² 에서 n^(log₂3)≈n^1.585 로 차수가 내려갑니다.',
      },
      {
        question: '그리디 알고리즘의 최적성을 증명할 때, 임의의 최적해 O에서 그리디와 다른 선택을 그리디 선택으로 바꿔도 여전히 최적임을 보이는 증명 기법은?',
        options: ['대각선 논법', '교환 논증 (Exchange Argument)', '비둘기집 원리', '라이스의 정리'],
        answerIndex: 1,
        explanation:
          'Exchange Argument는 임의의 최적해를 점진적으로 그리디 해로 변형하면서 최적성이 유지됨을 보이는 대표 증명법입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 376 공식 코스 & 강의 노트',
        url: 'https://eecs376.org/',
        type: 'book',
      },
      {
        label: 'MIT 6.006 — Divide & Conquer, DP, Greedy',
        url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        type: 'video',
      },
    ],
  },

  'um-376-2': {
    summary:
      '컴퓨터로 풀 수 있는 문제와 "아무리 빠른 슈퍼컴퓨터와 무한한 시간이 있어도 절대 풀 수 없는 문제"의 경계를 가릅니다. 튜링 머신, 결정 가능성, 그리고 앨런 튜링의 정지 문제(Halting Problem) 증명은 CS에서 가장 아름다운 증명 중 하나입니다.',
    keyPoints: [
      {
        title: '튜링 머신 (TM)과 처치-튜링 명제',
        detail:
          '무한 테이프와 유한 상태로 구성된 튜링 머신은 현대의 모든 프로그래밍 언어(C++, Python)와 계산 능력이 완전히 동등합니다.',
      },
      {
        title: '결정 가능(Decidable) vs 인식 가능(Recognizable)',
        detail:
          'Decidable: 모든 입력에 대해 유한 시간 내 반드시 정지해 YES/NO를 답함. Recognizable: YES 입력에서는 정지해 수락하지만, NO 입력에서는 영원히 무한루프를 돌 수 있음.',
      },
      {
        title: '정지 문제(HALT_TM) 비결정성 증명 (귀류법 + 자기참조)',
        detail:
          '임의의 프로그램 M이 입력 x에서 정지하는지 판별하는 결정기 H(M, x)가 존재한다고 가정하고, D(M) = "H(M, M)이 YES면 무한루프, NO면 즉시 정지"를 만든 뒤 D(D)를 실행하면 모순 발생!',
      },
    ],
    codeOrExample: {
      title: '정지 문제(Halting Problem) 반증 의사코드',
      content: `// 가정: H(P, x)는 P(x)가 정지하면 True, 무한루프면 False를 항상 반환
def D(P):
    if H(P, P) == True:
        while True: pass    # 정지한다고 예측하면 일부러 무한루프!
    else:
        return              # 무한루프라고 예측하면 즉시 정지!

// 모순 도출: D(D)를 호출하면?
// - D(D)가 정지한다면 → H(D, D)==True → D(D)는 무한루프! (모순)
// - D(D)가 무한루프면 → H(D, D)==False → D(D)는 정지! (모순)
// ∴ H는 존재할 수 없다! (HALT는 Undecidable)`,
    },
    pitfalls: [
      '"정지 문제가 비결정 가능하다"는 것은 "특정 프로그램 하나가 멈추는지 알 수 없다"가 아니라, "모든 가능한 프로그램과 입력 쌍에 대해 항상 옳은 답을 내는 단일 범용 알고리즘이 존재하지 않는다"는 뜻입니다.',
      '언어 L과 여언어 L̄가 모두 Recognizable이면 L은 Decidable입니다(두 머신을 병렬 교차 실행하면 하나는 반드시 정지하므로).',
    ],
    practiceTask:
      '위 D(D) 증명에서 H(P, x)의 존재를 가정했을 때 왜 모순이 생기는지 보지 않고 백지에 5줄로 다시 써 보며 대각선 논법과의 연결을 확인해 보세요.',
    quizzes: [
      {
        question: '정지 문제(Halting Problem)가 비결정 가능(Undecidable)하다는 것의 정확한 의미는?',
        options: [
          '어떤 프로그램이 멈추는지 사람은 절대 알 수 없다',
          '모든 프로그램과 입력 쌍에 대해 정지 여부를 항상 유한 시간 내 정확히 판별하는 일반 알고리즘(튜링 머신)이 존재하지 않는다',
          '정지 문제는 O(2^n) 시간이 걸린다',
          '튜링 머신은 반복문을 실행할 수 없다',
        ],
        answerIndex: 1,
        explanation:
          '특정 단순 프로그램의 정지 여부는 알 수 있지만, "모든" 임의의 프로그램에 대해 작동하는 만능 결정기는 논리적 모순 때문에 존재할 수 없습니다.',
      },
      {
        question: '언어 L이 Recognizable이고 그 여집합 L̄도 Recognizable이라면, L에 대해 반드시 참인 명제는?',
        options: ['L은 비결정 가능하다', 'L은 결정 가능(Decidable)하다', 'L은 유한 집합이다', 'L은 NP-완전이다'],
        answerIndex: 1,
        explanation:
          'L 인식기와 L̄ 인식기를 한 스텝씩 번갈아 실행하면 입력이 L에 속하든 안 속하든 둘 중 하나는 반드시 유한 시간 내에 수락(정지)하므로 L은 결정 가능합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 376 공식 노트 — Computability & Halting Problem',
        url: 'https://eecs376.org/',
        type: 'book',
      },
      {
        label: 'Wikipedia — 정지 문제 (Halting Problem)',
        url: 'https://ko.wikipedia.org/wiki/%EC%A0%95%EC%A7%80_%EB%AC%B8%EC%A0%9C',
        type: 'doc',
      },
    ],
  },

  'um-376-3': {
    summary:
      'EECS 376 중간고사 핵심인 환원(Reduction)과 라이스의 정리(Rice’s Theorem)입니다. "이미 풀 수 없다고 증명된 HALT를 새 문제 B로 바꿔 풀 수 있다면, B도 풀 수 없다!"는 방향을 절대 반대로 쓰지 않는 것이 관건입니다.',
    keyPoints: [
      {
        title: '환원의 방향 (HALT ≤ B ⇒ B도 Undecidable!)',
        detail:
          'B가 비결정 가능함을 보이려면 "B의 결정기 D_B가 존재한다고 가정하고, D_B를 서브루틴으로 호출해 HALT를 푸는 결정기 D_HALT를 구성"합니다. 방향이 거꾸로면 0점입니다!',
      },
      {
        title: '라이스의 정리 (Rice’s Theorem)',
        detail:
          '튜링 머신이 인식하는 "언어(동작/의미)"에 관한 모든 비자명한(일부 TM은 만족, 일부 TM은 불만족) 성질은 비결정 가능합니다! 예: "이 프로그램이 빈 문자열을 출력하는가?", "두 프로그램이 같은 기능을 하는가?".',
      },
      {
        title: '라이스의 정리가 적용되지 "않는" 예외 (구문적 성질)',
        detail:
          '코드의 "구문(Syntax)"이나 "실행 스텝 수"에 관한 성질(예: "코드에 if문이 3개 이상 있는가?", "100스텝 내에 정지하는가?")은 언어의 성질이 아니므로 결정 가능합니다!',
      },
    ],
    codeOrExample: {
      title: '환원 증명 정석 구조 (HALT ≤ EMPTY_OUTPUT 예시)',
      content: `목표: B = { <M> | M이 어떤 입력에도 "UMich"를 출력하지 않음 } 가 Undecidable임을 증명

1. 가정: B를 결정하는 알고리즘 D_B가 존재한다고 가정.
2. 구성: 입력 <M, x>에 대해 아래 새 프로그램 M'의 코드를 생성(실행 X, 코드만 생성!):
     def M'(y):
         run M(x)          # M(x)가 정지해야만 다음 줄 도달!
         print("UMich")
3. 호출: D_B(<M'>)를 실행.
   - M(x)가 정지 ⇔ M'가 "UMich" 출력 ⇔ <M'> ∉ B ⇔ D_B가 False
   - M(x)가 무한루프 ⇔ M'는 아무것도 출력 안 함 ⇔ <M'> ∈ B ⇔ D_B가 True
4. 결론: !D_B(<M'>)가 HALT를 결정하므로 모순! ∴ B는 Undecidable.`,
    },
    pitfalls: [
      '가장 흔한 실수 ①: M\'의 코드를 구성할 때 M(x)를 밖에서 미리 실행해 버리는 것! M(x)는 절대 직접 실행하지 말고 M\'의 소스 코드 안에 끼워 넣어야 합니다.',
      '가장 흔한 실수 ②: 환원 방향을 반대로(B ≤ HALT) 증명하는 것. 어려운 문제를 쉬운 문제로 환원해야(HALT ≤ B) B의 불가능성이 증명됩니다.',
    ],
    practiceTask:
      '라이스의 정리를 이용해 ① "M이 유한 개의 입력만 수락하는가?" ② "M의 상태 개수가 10개 이하인가?" ③ "M이 50스텝 안에 정지하는가?" 각각이 Decidable인지 Undecidable인지 판별해 보세요.',
    quizzes: [
      {
        question: '새 문제 B가 비결정 가능(Undecidable)함을 환원(Reduction)으로 증명할 때 올바른 논리 흐름은?',
        options: [
          'HALT를 푸는 알고리즘이 있다고 가정하고 이를 이용해 B를 푼다',
          'B를 푸는 결정기가 있다고 가정하고, 이를 서브루틴으로 사용해 HALT를 푸는 결정기를 만들어 모순을 보인다',
          'B를 O(n²)에 푸는 코드를 작성한다',
          'B가 유한 집합임을 보인다',
        ],
        answerIndex: 1,
        explanation:
          'B가 풀린다면 이미 불가능하다고 알려진 HALT도 풀려버리는 모순을 보여야 하므로 HALT ≤ B 방향으로 환원해야 합니다.',
      },
      {
        question: '다음 중 라이스의 정리(Rice’s Theorem)가 적용되지 않아 결정 가능(Decidable)한 문제는?',
        options: [
          '주어진 튜링 머신 M이 입력 "hello"를 수락하는가?',
          '두 튜링 머신 M₁과 M₂가 완전히 같은 언어를 인식하는가?',
          '주어진 튜링 머신 M이 입력 x에 대해 정확히 1,000스텝 이내에 정지하는가?',
          '주어진 튜링 머신 M이 수락하는 문자열이 하나도 없는가?',
        ],
        answerIndex: 2,
        explanation:
          '1,000스텝 이내 정지 여부는 실제로 1,000스텝만 시뮬레이션해 보면 유한 시간 내에 반드시 YES/NO를 알 수 있는 결정 가능 문제입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 376 공식 노트 — Reductions & Rice’s Theorem',
        url: 'https://eecs376.org/',
        type: 'book',
      },
      {
        label: 'Wikipedia — 라이스의 정리 (Rice’s Theorem)',
        url: 'https://ko.wikipedia.org/wiki/%EB%9D%BC%EC%9D%B4%EC%8A%A4%EC%9D%98_%EC%A0%95%EB%A6%AC',
        type: 'doc',
      },
    ],
  },

  'um-376-4': {
    summary:
      '풀 수는 있지만 "현실적인 시간(다항 시간) 안에 풀 수 있는가?"를 다루는 복잡도 이론입니다. P, NP, NP-Hard, NP-Complete의 정의와 다항시간 환원(≤_p)은 CS 학부 이론의 하이라이트입니다.',
    keyPoints: [
      {
        title: 'P vs NP (해 찾기 vs 답 검증하기)',
        detail:
          'P: 다항 시간 O(n^k)에 "해결(Decide)" 가능한 판정 문제. NP: 정답 증거(Certificate/Witness)가 주어졌을 때 다항 시간에 "검증(Verify)" 가능한 판정 문제. P ⊆ NP (P = NP? 는 100만 달러 미해결 난제!).',
      },
      {
        title: 'NP-Hard & NP-Complete (NP-완전)',
        detail:
          'NP-Hard: NP 안의 모든 문제가 다항 시간에 환원될 수 있을 만큼 "최소한 NP의 모든 문제만큼 어려운" 문제. NP-Complete = (NP에 속함) ∧ (NP-Hard).',
      },
      {
        title: 'NP-완전성 증명 2단계 (3-SAT ≤_p B)',
        detail:
          '① B ∈ NP (다항 시간 검증기 제시) ② 이미 알려진 NP-완전 문제(예: 3-SAT, CLIQUE, VERTEX-COVER)를 B로 "다항 시간" 내 환원하고 YES ⇔ YES 정당성 증명!',
      },
    ],
    codeOrExample: {
      title: '대표 NP-완전 문제 환원 계보 (Cook-Levin 이후)',
      content: `SAT (Cook-Levin 정리: 최초의 NP-Complete!)
 └──≤_p──► 3-SAT
            ├──≤_p──► INDEPENDENT SET ◄──► CLIQUE ◄──► VERTEX COVER
            ├──≤_p──► 3-COLORING
            └──≤_p──► HAMILTONIAN CYCLE ──≤_p──► TSP (판정 버전)

※ 하나라도 다항 시간 알고리즘이 발견되면 P = NP가 증명됨!`,
    },
    pitfalls: [
      'NP는 "Non-Polynomial(다항 시간이 아님)"의 약자가 아닙니다! "Nondeterministic Polynomial time(비결정론적 다항 시간 = 다항 시간 검증 가능)"의 약자입니다.',
      'NP-완전 증명에서 ① "B ∈ NP" 단계와 ② "환원 함수 자체도 다항 시간에 계산됨"을 빼먹으면 감점됩니다.',
    ],
    practiceTask:
      '무방향 그래프 G에 크기 k인 Clique(서로 모두 연결된 k개 정점)가 있는지 판별하는 문제 CLIQUE가 NP에 속함을 다항 시간 검증기(Certificate + 검증 절차)로 적어 보세요.',
    quizzes: [
      {
        question: '복잡도 클래스 NP의 정확한 정의는 무엇인가요?',
        options: [
          '다항 시간에 절대 풀 수 없는 문제들의 집합 (Non-Polynomial)',
          'YES 인스턴스에 대한 증거(Certificate)가 주어졌을 때 다항 시간에 참임을 검증할 수 있는 판정 문제들의 집합',
          '지수 시간 Ω(2^n)이 반드시 필요한 문제들의 집합',
          '비결정 가능(Undecidable)한 문제들의 집합',
        ],
        answerIndex: 1,
        explanation:
          'NP는 다항 시간 검증기(Verifier)가 존재하는 판정 문제 클래스이며, P의 모든 문제도 NP에 포함됩니다(P ⊆ NP).',
      },
      {
        question: '어떤 문제 X가 NP-완전(NP-Complete)임을 증명하기 위해 반드시 보여야 하는 두 가지는?',
        options: [
          'X ∈ P 이고 X가 결정 가능함',
          '① X ∈ NP 이고 ② 알려진 NP-완전 문제 A로부터 A ≤_p X 다항 시간 환원이 존재함',
          'X ≤_p 3-SAT 이고 X가 지수 시간 알고리즘을 가짐',
          'HALT ≤ X 임을 보임',
        ],
        answerIndex: 1,
        explanation:
          'NP-완전은 NP에 속하면서(검증 가능) 동시에 NP-Hard(기존 NP-완전 문제가 다항 시간에 환원됨)인 문제입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 376 공식 노트 — P, NP & NP-Completeness',
        url: 'https://eecs376.org/',
        type: 'book',
      },
      {
        label: 'Wikipedia — P-NP 문제와 NP-완전',
        url: 'https://ko.wikipedia.org/wiki/P-NP_%EB%AC%B8%EC%A0%9C',
        type: 'doc',
      },
    ],
  },

  'um-376-5': {
    summary:
      'EECS 376 마지막 단원은 "무작위성(Randomness)"의 힘과 현대 암호학의 기초입니다. Las Vegas vs Monte Carlo 알고리즘을 구분하고, 소인수분해 난이도에 기반한 RSA 공개키 암호의 수학적 동작 원리를 이해합니다.',
    keyPoints: [
      {
        title: 'Las Vegas vs Monte Carlo 알고리즘',
        detail:
          'Las Vegas(예: Randomized QuickSort): 항상 100% 정확한 답을 내지만 실행 시간이 랜덤(기댓값 O(N log N)). Monte Carlo(예: Karger Min-Cut, Miller-Rabin 소수 판별): 실행 시간은 확정적이지만 아주 작은 확률로 오답 가능(반복 실행으로 오류 확률을 2^(-k)로 축소!).',
      },
      {
        title: '마르코프 부등식(Markov)과 확률 증폭',
        detail:
          '음이 아닌 확률변수 X에 대해 P(X ≥ a) ≤ E[X]/a. 단측 오류 Monte Carlo 알고리즘의 실패 확률이 ≤ 1/2이면 k번 독립 반복 시 모두 실패할 확률이 ≤ (1/2)^k 로 급감합니다.',
      },
      {
        title: 'RSA 공개키 암호 원리 (모듈러 거듭제곱 + 오일러 정리)',
        detail:
          '큰 소수 p, q 선택 → N = pq, φ(N) = (p-1)(q-1) → e와 φ(N) 서로소 선택 → d ≡ e⁻¹ (mod φ(N)). 암호화: c = m^e mod N, 복호화: m = c^d mod N.',
      },
    ],
    codeOrExample: {
      title: 'RSA 미니 손계산 예제 (p=3, q=11)',
      content: `1. N = 3 × 11 = 33,  φ(N) = (3-1)(11-1) = 20
2. 공개키 e = 7  (gcd(7, 20) = 1)
3. 비밀키 d: 7d ≡ 1 (mod 20) → d = 3  (7×3 = 21 ≡ 1)

평문 m = 2 암호화: c = 2^7 mod 33 = 128 mod 33 = 29
암호문 c = 29 복호화: 29^3 mod 33 = (-4)^3 mod 33 = -64 mod 33 = 2 ✓`,
    },
    pitfalls: [
      'Las Vegas(항상 정답, 시간 랜덤)와 Monte Carlo(시간 고정, 작은 오답 확률)의 차이는 EECS 376 기말 필수 개념입니다.',
      'RSA의 안전성은 공개된 N = pq로부터 p, q를 소인수분해하여 φ(N) = (p-1)(q-1)을 알아내는 것이 다항 시간에 어렵다는 가정에 의존합니다(단, 양자컴퓨터 쇼어 알고리즘에는 취약).',
    ],
    practiceTask:
      '실패 확률이 1/2인 단측 오류 Monte Carlo 알고리즘을 몇 번 독립 실행하면 오답 확률이 1/1000 미만이 되는지 계산해 보세요(2¹⁰ = 1024 → 10번).',
    quizzes: [
      {
        question: '항상 100% 정확한 정답을 반환하지만 실행 시간이 무작위(기댓값이 빠름)인 랜덤화 알고리즘(예: Randomized QuickSort)을 무엇이라 부르나요?',
        options: ['Monte Carlo 알고리즘', 'Las Vegas 알고리즘', 'Greedy 알고리즘', 'Bellman-Ford 알고리즘'],
        answerIndex: 1,
        explanation:
          'Las Vegas는 정답을 100% 보장하고 실행 시간이 랜덤이며, Monte Carlo는 시간은 고정되지만 작은 오답 확률이 존재합니다.',
      },
      {
        question: 'RSA 암호에서 공개키 (N, e)와 비밀키 d가 만족해야 하는 핵심 합동식은? (단, N = p·q)',
        options: [
          'e + d ≡ 0 (mod N)',
          'e · d ≡ 1 (mod (p-1)(q-1))',
          'e · d ≡ 1 (mod N)',
          'e^d ≡ 1 (mod p)',
        ],
        answerIndex: 1,
        explanation:
          '오일러 정리에 의해 m^(e·d) ≡ m^(1 + k·φ(N)) ≡ m (mod N)이 성립하려면 e·d ≡ 1 (mod φ(N)), 즉 mod (p-1)(q-1)이어야 합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 376 공식 노트 — Randomization & Cryptography',
        url: 'https://eecs376.org/',
        type: 'book',
      },
      {
        label: 'Wikipedia — RSA 암호 원리',
        url: 'https://ko.wikipedia.org/wiki/RSA_%EC%95%94%ED%98%B8',
        type: 'doc',
      },
    ],
  },

  // ===================== MATH 214 · Applied Linear Algebra =====================
  'um-m214-1': {
    summary:
      'MATH 214(응용 선형대수)는 EECS 445(머신러닝), EECS 442(컴퓨터 비전), 그래픽스의 필수 수학입니다. 벡터를 단순 숫자 나열이 아니라 공간의 기하학적 객체로 보고 선형 결합·독립·생성(Span) 직관을 잡습니다.',
    keyPoints: [
      {
        title: '선형 결합과 생성(Span)',
        detail:
          'c₁v₁ + ... + cₖvₖ로 만들 수 있는 모든 벡터 집합이 Span입니다. 2D에서 평행하지 않은 두 벡터는 평면 전체를 생성합니다.',
      },
      {
        title: '선형 독립 (Linear Independence)',
        detail:
          'c₁v₁ + ... + cₖvₖ = 0의 유일해가 c₁ = ... = cₖ = 0일 때 선형 독립입니다. R^n에서 n+1개 이상의 벡터는 무조건 선형 종속입니다.',
      },
      {
        title: '내적(Dot Product)과 코사인 유사도',
        detail:
          'u · v = ||u|| ||v|| cosθ. 직교하면 내적은 0이며, 검색엔진(EECS 485 TF-IDF)과 AI 임베딩 유사도 측정의 핵심 공식입니다.',
      },
    ],
    codeOrExample: {
      title: '내적과 직교 판별',
      content: `u = (1, 2, -1), v = (2, 1, 4)
u · v = 1(2) + 2(1) + (-1)(4) = 0  → 직교(90°)!

코사인 유사도: cos(θ) = (u · v) / (||u|| · ||v||) ∈ [-1, 1]`,
    },
    pitfalls: [
      '영벡터(0)가 포함된 벡터 집합은 항상 선형 종속입니다.',
      'Span{v₁, v₂}에 영벡터는 항상 포함됩니다(계수를 모두 0으로 두면 되므로).',
    ],
    practiceTask:
      '3Blue1Brown "선형대수의 본질" 1~3편을 보고, (1,2,0), (0,1,1), (1,3,1)이 선형 독립인지 종속인지 직접 판별해 보세요.',
    quizzes: [
      {
        question: '두 영이 아닌 벡터 u, v의 내적 u · v = 0일 때 기하학적 의미는?',
        options: ['평행하다', '서로 수직(직교)이다', '길이가 같다', '선형 종속이다'],
        answerIndex: 1,
        explanation: 'u · v = ||u|| ||v|| cosθ = 0이므로 사잇각 θ = 90°(직교)입니다.',
      },
      {
        question: 'R⁴ 공간에 속한 벡터 5개로 이루어진 집합에 대해 항상 참인 말은?',
        options: ['선형 독립이다', '선형 종속이다', 'R⁴의 기저이다', '서로 직교한다'],
        answerIndex: 1,
        explanation: '4차원 공간에서 선형 독립일 수 있는 벡터는 최대 4개이므로 5개는 무조건 선형 종속입니다.',
      },
    ],
    resources: [
      {
        label: '3Blue1Brown — 선형대수의 본질 재생목록',
        url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
        type: 'video',
      },
      {
        label: 'Khan Academy — Vectors and Spaces',
        url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces',
        type: 'video',
      },
    ],
  },

  'um-m214-2': {
    summary:
      '행렬 A는 선형 변환이며, Ax = b를 푸는 가우스 소거법(RREF)은 피벗·랭크·자유변수를 통해 해의 존재성과 구조를 체계적으로 밝혀냅니다.',
    keyPoints: [
      {
        title: '행렬 곱 = 선형 변환 합성 & 행렬식(det)',
        detail:
          '행렬의 각 열은 표준 기저 벡터가 이동한 위치입니다. 일반적으로 AB ≠ BA이며, det(A)는 넓이/부피 배율이고 det(A) ≠ 0 ⇔ 역행렬 A⁻¹ 존재.',
      },
      {
        title: '가우스 소거법과 RREF (기약 행사다리꼴)',
        detail:
          '기본 행 연산은 해집합을 보존합니다. RREF의 피벗 개수가 곧 rank(A)이며, 피벗이 없는 열이 자유 변수(Free Variable)가 됩니다.',
      },
      {
        title: '일반해 구조 (x = x_p + x_n)',
        detail:
          '해가 존재할 때 모든 해는 특수해 1개(x_p)와 영공간 해(Ax_n = 0)의 합으로 표현됩니다.',
      },
    ],
    codeOrExample: {
      title: 'Ax = b 해의 판별 (m×n 행렬, rank = r)',
      content: `• [0 ... 0 | c] (c≠0) 행 등장 → 해 없음 (Inconsistent)
• 해가 존재할 때:
   r = n (자유변수 0개)   → 유일해
   r < n (자유변수 n-r개) → 무수히 많은 해

역행렬/전치 성질: (AB)⁻¹ = B⁻¹A⁻¹,  (AB)^T = B^T A^T`,
    },
    pitfalls: [
      '(AB)⁻¹ = B⁻¹A⁻¹ 처럼 곱의 역행렬·전치는 순서가 뒤집힙니다.',
      '가우스 소거 시 열 연산을 섞으면 미지수 순서가 바뀌므로 반드시 행 연산만 사용하세요.',
    ],
    practiceTask:
      '2×2 행렬 [[1, 2], [3, 4]]의 역행렬을 구하고, 3×4 첨가행렬을 RREF로 소거해 피벗 변수와 자유 변수를 분리해 보세요.',
    quizzes: [
      {
        question: '정사각행렬 A에 대해 det(A) = 0과 동치가 "아닌" 명제는?',
        options: [
          'A의 역행렬이 존재하지 않는다',
          'Ax = 0이 영벡터 외의 비자명 해를 가진다',
          'A의 열벡터들이 선형 종속이다',
          'A의 모든 원소가 0이다',
        ],
        answerIndex: 3,
        explanation:
          '예를 들어 [[1, 2], [2, 4]]는 모든 원소가 0이 아니지만 det(A)=0인 특이 행렬입니다.',
      },
      {
        question: '가역 행렬 A, B에 대해 (AB)⁻¹과 같은 것은?',
        options: ['A⁻¹B⁻¹', 'B⁻¹A⁻¹', 'A^T B^T', '(BA)⁻¹'],
        answerIndex: 1,
        explanation: '(AB)(B⁻¹A⁻¹) = I 이므로 (AB)⁻¹ = B⁻¹A⁻¹입니다.',
      },
    ],
    resources: [
      {
        label: 'MIT 18.06 Linear Algebra (Gilbert Strang)',
        url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        type: 'video',
      },
      {
        label: '3Blue1Brown — 선형 변환과 행렬식',
        url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
        type: 'video',
      },
    ],
  },

  'um-m214-3': {
    summary:
      '기저(Basis)와 차원(Dimension), 그리고 행렬이 정의하는 4대 기본 부분공간과 Rank-Nullity 정리는 선형대수 이론의 중심축입니다.',
    keyPoints: [
      {
        title: '기저(Basis)와 차원(Dimension)',
        detail:
          '부분공간 V를 생성(Span)하면서 선형 독립인 최소 벡터 집합이 기저이며, 기저의 원소 수가 dim(V)입니다.',
      },
      {
        title: 'Rank-Nullity 정리',
        detail:
          'm×n 행렬 A에 대해 rank(A) + nullity(A) = n (열 개수). 즉 dim(C(A)) + dim(N(A)) = n.',
      },
      {
        title: '열공간 기저 구하기 주의점',
        detail:
          '행 연산은 열공간을 바꿉니다! 따라서 C(A)의 기저는 RREF에서 피벗 위치를 확인한 뒤 "원래 행렬 A"의 해당 열을 가져와야 합니다.',
      },
    ],
    codeOrExample: {
      title: '4대 기본 부분공간 (m×n 행렬, rank = r)',
      content: `R^n 내부: 행공간 C(A^T) [차원 r]   ⊥  영공간 N(A)     [차원 n-r]
R^m 내부: 열공간 C(A)   [차원 r]   ⊥  좌영공간 N(A^T) [차원 m-r]`,
    },
    pitfalls: [
      '열공간 기저로 RREF의 피벗 열을 그대로 적는 것은 가장 흔한 감점 실수입니다. 반드시 원본 A의 열을 적으세요.',
      '부분공간 판별 시 3가지 조건(영벡터 포함, 덧셈 닫힘, 스칼라배 닫힘) 중 하나라도 깨지면 부분공간이 아닙니다.',
    ],
    practiceTask:
      '4×6 행렬 A의 rank가 3일 때, 열공간·행공간·영공간·좌영공간의 차원과 각각이 속한 R^k 공간을 적어 보세요.',
    quizzes: [
      {
        question: '5×8 행렬 A의 영공간 차원(nullity)이 5라면, rank(A)는 얼마인가요?',
        options: ['0', '3', '5', '8'],
        answerIndex: 1,
        explanation: 'rank + nullity = 열의 개수(8)이므로 rank = 8 - 5 = 3입니다.',
      },
      {
        question: '행렬 A의 열공간 C(A)의 기저를 올바르게 고르는 방법은?',
        options: [
          'RREF의 피벗 열들을 가져온다',
          '원본 행렬 A에서 RREF의 피벗이 위치한 열들을 가져온다',
          'RREF의 0이 아닌 행들을 가져온다',
          'A의 대각 원소를 모은다',
        ],
        answerIndex: 1,
        explanation:
          '기본 행 연산은 열공간을 변화시키므로 피벗 열 인덱스만 RREF에서 읽고 벡터는 반드시 원본 A에서 가져와야 합니다.',
      },
    ],
    resources: [
      {
        label: 'MIT 18.06 — The Four Fundamental Subspaces',
        url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        type: 'video',
      },
      {
        label: 'Khan Academy — Basis & Dimension',
        url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces/null-column-space/v/dimension-of-the-column-space-or-rank',
        type: 'video',
      },
    ],
  },

  'um-m214-4': {
    summary:
      '현실의 데이터 회귀(선형 회귀)는 대부분 식이 미지수보다 많아 정확한 해가 없습니다. MATH 214에서는 직교 투영과 그람-슈미트(QR 분해)를 이용해 오차를 최소화하는 최소제곱법(Least Squares)을 유도합니다.',
    keyPoints: [
      {
        title: '직교 행렬 Q (Q^T Q = I)의 마법',
        detail:
          '열벡터들이 정규직교(Orthonormal)인 행렬 Q는 역행렬이 곧 전치행렬(Q⁻¹ = Q^T)이고, 벡터의 길이와 각도를 보존합니다(||Qx|| = ||x||).',
      },
      {
        title: '그람-슈미트 과정과 QR 분해 (A = QR)',
        detail:
          '독립 벡터들에서 이전 직교 벡터 방향으로의 투영 성분을 빼나가며 정규직교 기저 Q를 만듭니다. 수치적으로 안정적인 최소제곱 풀이에 쓰입니다.',
      },
      {
        title: '최소제곱법 (Least Squares): A^T A x̂ = A^T b',
        detail:
          'b를 열공간 C(A)에 직교 투영한 p = A x̂가 b와 가장 가까운 점입니다. 잔차 (b - Ax̂) ⊥ C(A) 조건에서 정규방정식 A^T A x̂ = A^T b가 나옵니다.',
      },
    ],
    codeOrExample: {
      title: '직교 투영 & 최소제곱 정규방정식',
      content: `1) 벡터 b를 단위 벡터 q 위로 투영:  proj_q(b) = (q · b) q
2) 최소제곱법 (Ax = b 근사해):
     A^T A x̂ = A^T b
   A가 독립 열을 가지면 A^T A는 가역 → x̂ = (A^T A)⁻¹ A^T b
   QR 분해(A = QR) 활용 시: R x̂ = Q^T b (역행렬 계산 불필요!)`,
    },
    pitfalls: [
      'A^T A가 가역이 되려면 행렬 A의 열벡터들이 서로 선형 독립(Full Column Rank)이어야 합니다.',
      '직교 행렬 Q가 정사각이 아닌 직사각(m×n, m>n)일 때는 Q^T Q = I_n이지만 Q Q^T ≠ I_m (Q Q^T는 열공간으로의 투영 행렬!)임을 주의하세요.',
    ],
    practiceTask:
      '세 점 (0, 1), (1, 2), (2, 2)를 가장 잘 근사하는 직선 y = c + dx를 정규방정식 A^T A x̂ = A^T b로 직접 구해 보세요.',
    quizzes: [
      {
        question: '정규직교 열벡터를 가진 정사각 직교 행렬 Q의 역행렬 Q⁻¹과 같은 것은?',
        options: ['-Q', 'Q^T (전치 행렬)', '2Q', 'I - Q'],
        answerIndex: 1,
        explanation: 'Q^T Q = I이므로 직교 행렬의 역행렬은 단순 전치 Q^T입니다.',
      },
      {
        question: '해가 없는 Ax = b의 최소제곱 근사해 x̂를 구하는 정규방정식(Normal Equation)은?',
        options: ['Ax̂ = 0', 'A^T A x̂ = A^T b', 'A A^T x̂ = b', 'A^T x̂ = b'],
        answerIndex: 1,
        explanation: '오차 벡터 b - Ax̂가 열공간에 직교해야 하므로 A^T(b - Ax̂) = 0 → A^T A x̂ = A^T b입니다.',
      },
    ],
    resources: [
      {
        label: 'Khan Academy — Orthogonality, Gram-Schmidt & Least Squares',
        url: 'https://www.khanacademy.org/math/linear-algebra/alternate-bases',
        type: 'video',
      },
      {
        label: 'MIT 18.06 — Projections & Least Squares',
        url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        type: 'video',
      },
    ],
  },

  'um-m214-5': {
    summary:
      '고유값·고유벡터, 대칭행렬의 스펙트럼 정리, 그리고 임의의 직사각행렬까지 분해하는 SVD(특잇값 분해)는 EECS 485 PageRank와 EECS 445 머신러닝(PCA)의 핵심 엔진입니다.',
    keyPoints: [
      {
        title: '고유값·고유벡터 (Av = λv)와 대각화 (A = PDP⁻¹)',
        detail:
          'det(A - λI) = 0으로 고유값을 구합니다. Σλ_i = Trace(A), Πλ_i = det(A). 독립 고유벡터가 n개면 A^k = P D^k P⁻¹로 마르코프 체인/PageRank 수렴을 분석합니다.',
      },
      {
        title: '스펙트럼 정리 (실대칭행렬 A = A^T)',
        detail:
          '실대칭행렬은 ① 모든 고유값이 실수이고 ② 서로 다른 고유값의 고유벡터는 직교하며 ③ 항상 직교 대각화 A = QΛQ^T 가 가능합니다!',
      },
      {
        title: 'SVD (Singular Value Decomposition: A = UΣV^T)',
        detail:
          '정사각이 아닌 m×n 행렬에도 항상 존재합니다! V의 열은 A^T A의 고유벡터, 특잇값 σ_i = √λ_i. 상위 k개 특잇값만 남기면 이미지 압축·PCA·추천시스템의 최적 저랭크 근사가 됩니다.',
      },
    ],
    codeOrExample: {
      title: '고유값 빠른 검산 & SVD 기하학적 의미',
      content: `A = [[4, 1], [2, 3]]
  det(A - λI) = λ² - 7λ + 10 = 0  → λ₁ = 5, λ₂ = 2
  검산: Trace = 4+3 = 7 == 5+2 ✓,  det = 12-2 = 10 == 5×2 ✓

SVD: A = U Σ V^T
  모든 선형 변환 = 회전(V^T) → 축 방향 스케일링(Σ) → 회전(U)!`,
    },
    pitfalls: [
      '영벡터(0)는 절대 고유벡터가 아닙니다.',
      '마르코프 행렬(각 열의 합 = 1, 예: PageRank)은 항상 고유값 λ = 1을 가지며, 이에 대응하는 고유벡터가 정상 상태(Steady State) 분포입니다!',
    ],
    practiceTask:
      '실대칭행렬 S = [[2, 1], [1, 2]]의 고유값(3, 1)과 정규직교 고유벡터를 구하고, QΛQ^T가 원래 S와 같아지는지 검산해 보세요.',
    quizzes: [
      {
        question: '실대칭행렬(A = A^T)이 항상 만족하는 성질(스펙트럼 정리)로 올바른 것은?',
        options: [
          '고유값이 항상 0이다',
          '모든 고유값이 실수이며 항상 직교 대각화(A = QΛQ^T)가 가능하다',
          '역행렬이 항상 존재한다',
          '대각 원소가 모두 1이다',
        ],
        answerIndex: 1,
        explanation:
          '스펙트럼 정리에 의해 실대칭행렬은 실수 고유값과 정규직교 고유기저를 항상 가집니다.',
      },
      {
        question: 'SVD(A = UΣV^T)에서 Σ의 대각 원소인 특잇값(Singular Value) σ_i와 A^T A의 고유값 λ_i 사이의 관계는?',
        options: ['σ_i = λ_i²', 'σ_i = √λ_i', 'σ_i = 1 / λ_i', 'σ_i = λ_i + 1'],
        answerIndex: 1,
        explanation:
          'A^T A = V (Σ^T Σ) V^T 이므로 A^T A의 고유값은 σ_i², 즉 특잇값 σ_i = √λ_i 입니다.',
      },
    ],
    resources: [
      {
        label: '3Blue1Brown — 고유벡터와 고유값 직관',
        url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
        type: 'video',
      },
      {
        label: 'MIT 18.06 — Eigenvalues, Symmetric Matrices & SVD',
        url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        type: 'video',
      },
    ],
  },
};
