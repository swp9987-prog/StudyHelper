import { TopicStudyGuide } from '../../types';

export const ULCS_SYSTEMS_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 482 · Intro to Operating Systems =====================
  'um-482-1': {
    summary:
      'EECS 482는 UMich에서 가장 악명 높고 보람찬 시스템 ULCS입니다. P1(스레드 스케줄러)과 P2(커널 스레드 라이브러리)를 이해하려면 사용자/커널 모드 전환, TCB(Thread Control Block), 컨텍스트 스위칭과 타이머 인터럽트를 정확히 알아야 합니다.',
    keyPoints: [
      {
        title: '프로세스 vs 스레드 & TCB',
        detail:
          '같은 프로세스 내 스레드들은 주소 공간(Code/Data/Heap)을 공유하고 각자 독립된 Stack, PC, SP, 레지스터(TCB에 저장)만 가집니다.',
      },
      {
        title: '사용자 모드 ↔ 커널 모드 전환 (Trap / Interrupt)',
        detail:
          '시스템 콜(Trap), 예외(Page Fault), 하드웨어 인터럽트(타이머/디스크) 발생 시 CPU가 특권 모드로 전환되어 커널 핸들러를 실행하고 복귀(iret)합니다.',
      },
      {
        title: '컨텍스트 스위칭 (swapcontext) & 인터럽트 비활성화',
        detail:
          '스레드 라이브러리 내부에서 Ready Queue를 조작할 때는 타이머 인터럽트를 잠시 비활성화(또는 멀티코어에서 Spinlock)해 불변식을 지켜야 합니다.',
      },
    ],
    codeOrExample: {
      title: '스레드 상태 전이 & 컨텍스트 스위칭 핵심',
      content: `Running ──(I/O, Lock 대기, CV wait)──► Blocked (Waiting Queue)
   ▲                                         │
   │ (Dispatcher 선택)                        │ (I/O 완료, unlock, signal)
   └─────── Ready (Ready Queue) ◄────────────┘
   ▲                │
   └──(타이머 선점)──┘

컨텍스트 스위치 시 저장 대상: PC, SP, 범용 레지스터 (TCB에 보관)`,
    },
    pitfalls: [
      'EECS 482 P2에서 스레드가 종료될 때 자기 자신의 스택 위에서 delete stack을 실행하면 안 됩니다! 종료된 스레드를 finished queue에 넣고 다음 스레드가 대신 정리(Reap)해야 합니다.',
      '인터럽트를 비활성화한 채 사용자 코드로 돌아가면 시스템이 영구 프리징되므로 커널 진입/탈출 시 인터럽트 불변식을 엄격히 지켜야 합니다.',
    ],
    practiceTask:
      'OSTEP 4~6장(Processes & Limited Direct Execution)을 읽고, 시스템 콜이 일반 함수 호출과 하드웨어 레벨에서 무엇이 다른지 3가지로 정리해 보세요.',
    quizzes: [
      {
        question: '같은 프로세스 내 두 스레드가 공유하지 않고 각자 별도로 가지는 자원(TCB 연관)은?',
        options: ['Heap 메모리', '전역 변수(Data)', 'Stack과 레지스터(PC/SP)', '열린 파일 디스크립터 테이블'],
        answerIndex: 2,
        explanation:
          '각 스레드는 독립된 실행 흐름과 함수 호출을 위해 고유한 Stack과 CPU 레지스터 문맥을 가집니다.',
      },
      {
        question: '사용자 프로그램이 디스크 파일을 읽으려 할 때 커널 모드로 안전하게 진입하기 위해 사용하는 메커니즘은?',
        options: ['일반 함수 점프', '트랩(Trap / System Call) 명령어', '직접 디스크 포트 쓰기', 'malloc 호출'],
        answerIndex: 1,
        explanation:
          '사용자 모드에서는 특권 명령어가 금지되어 있으므로 Trap 명령어로 커널의 지정된 시스템 콜 핸들러에 진입합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Processes & Direct Execution (무료 교재)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'Wikipedia — 문맥 교환과 인터럽트',
        url: 'https://ko.wikipedia.org/wiki/%EB%AC%B8%EB%A7%A5_%EA%B5%90%ED%99%98',
        type: 'doc',
      },
    ],
  },

  'um-482-2': {
    summary:
      'EECS 482 동시성 프로그래밍의 절대 법칙은 "모니터 패턴(Mutex + Condition Variable) + Mesa 시맨틱"입니다. 왜 CV 대기에서 if가 아니라 반드시 while을 써야 하는지 완벽히 이해해야 합니다.',
    keyPoints: [
      {
        title: '모니터 패턴 (Mutex + Condition Variable)',
        detail:
          '공유 상태는 항상 Mutex 안에서만 읽고 씁니다. 조건이 맞지 않으면 cv.wait(lock)을 호출해 "원자적으로" 락을 풀고 잠듭니다. 깨어날 때 락을 다시 획득한 상태로 리턴합니다.',
      },
      {
        title: 'Mesa 시맨틱 vs Hoare 시맨틱 (while이 필수인 이유!)',
        detail:
          '실제 OS(POSIX, C++, EECS 482)는 모두 Mesa 시맨틱입니다. signal()을 받아 깨어난 스레드가 Ready Queue에 들어간 사이, 다른 스레드가 먼저 락을 잡고 상태를 바꿔버릴 수 있으므로 반드시 while (!condition) cv.wait(lock); 로 재검사해야 합니다!',
      },
      {
        title: 'signal() vs broadcast()',
        detail:
          '같은 조건을 기다리는 동질적 스레드 중 하나만 깨워도 되면 signal(), 스레드마다 깨어나는 조건이 다르거나(예: Reader-Writer) 여러 스레드가 진행 가능하면 broadcast()를 씁니다.',
      },
    ],
    codeOrExample: {
      title: 'EECS 482 표준 모니터 패턴 (생산자-소비자)',
      content: `mutex m;
cv not_full, not_empty;

void produce(Item x) {
    m.lock();
    while (buf.size() == MAX) {   // ❌ if 금지! 반드시 while (Mesa 시맨틱)
        not_full.wait(m);
    }
    buf.push(x);
    not_empty.signal();
    m.unlock();
}

Item consume() {
    m.lock();
    while (buf.empty()) {
        not_empty.wait(m);
    }
    Item x = buf.pop();
    not_full.signal();
    m.unlock();
    return x;
}`,
    },
    pitfalls: [
      '조건 변수 wait()를 if로 감싸면 다른 스레드가 자원을 가로채 갔을 때(또는 Spurious Wakeup 시) 빈 버퍼에서 pop하는 치명적 버그가 발생합니다.',
      '락을 잡지 않은 상태에서 공유 조건 변수를 검사하면(check-then-act) Lost Wakeup(신호를 놓치고 영원히 잠드는 버그)이 생깁니다.',
    ],
    practiceTask:
      'EECS 482 스타일로 동시 읽기(Multiple Readers)는 허용하되 쓰기(Single Writer)는 배타적으로 동작하는 Reader-Writer Lock을 Mutex + CV 2개만으로 작성해 보세요.',
    quizzes: [
      {
        question: 'Mesa 시맨틱 조건 변수(C++ std::condition_variable, EECS 482 cv)에서 cv.wait(lock)을 if 대신 반드시 while 루프 안에 넣어야 하는 이유는?',
        options: [
          '컴파일러 문법 규칙이어서',
          'signal로 깨어나 락을 다시 잡기까지의 사이에 다른 스레드가 먼저 실행되어 공유 상태 조건을 다시 거짓으로 바꿀 수 있기 때문',
          'while을 쓰면 락 없이 실행할 수 있어서',
          'Deadlock을 자동으로 해결해 주어서',
        ],
        answerIndex: 1,
        explanation:
          'Mesa 시맨틱에서는 signal이 대기 스레드를 즉시 실행하지 않고 Ready Queue로만 옮기므로, 락을 재획득한 시점에 조건이 여전히 참인지 반드시 재확인해야 합니다.',
      },
      {
        question: 'cv.wait(mutex)가 내부적으로 반드시 "원자적(Atomically)"으로 수행해야 하는 두 동작은?',
        options: [
          '파일 열기와 닫기',
          'mutex 해제(unlock)와 현재 스레드를 CV 대기 큐에 넣고 재우기(sleep)',
          '스택 할당과 해제',
          '모든 스레드 종료',
        ],
        answerIndex: 1,
        explanation:
          'unlock과 sleep이 원자적이지 않으면 그 틈에 다른 스레드가 signal을 보내고 지나가 버리는 Lost Wakeup이 발생합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Locks & Condition Variables (무료 PDF)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'cppreference — std::condition_variable 공식 문서',
        url: 'https://en.cppreference.com/w/cpp/thread/condition_variable',
        type: 'doc',
      },
    ],
  },

  'um-482-3': {
    summary:
      '교착 상태(Deadlock)의 4가지 필요조건과 Lock Ordering 예방, 그리고 CPU 스케줄링(FCFS·SJF·RR·MLFQ) 및 실시간 시스템의 우선순위 역전(Priority Inversion)을 다룹니다.',
    keyPoints: [
      {
        title: '교착 상태 4조건 & Lock Ordering',
        detail:
          '① 상호배제 ② 점유대기 ③ 비선점 ④ 순환대기. 모든 스레드가 전역 순서(예: 계좌 ID 오름차순)로만 락을 획득하면 순환대기를 깨뜨려 데드락을 원천 차단합니다.',
      },
      {
        title: '스케줄링 트레이드오프 (Turnaround vs Response)',
        detail:
          'SJF/SRTF는 평균 반환 시간 최소(단, 긴 작업 기아 위험), RR은 응답 시간 우수(q 크기 조절 중요), MLFQ는 대화형/CPU 작업을 자동 분류 + Priority Boost로 기아 방지.',
      },
      {
        title: '우선순위 역전 (Priority Inversion)과 우선순위 상속',
        detail:
          '높은 우선순위 스레드 H가 낮은 우선순위 스레드 L이 쥔 락을 기다리는데 중간 우선순위 M이 L을 선점해 H가 무한 지연되는 현상(화성 패스파인더 버그!). L에게 H의 우선순위를 임시 상속해 해결합니다.',
      },
    ],
    codeOrExample: {
      title: 'Lock Ordering으로 데드락 예방하기 (C++)',
      content: `// ❌ 두 스레드가 반대 순서로 transfer(A,B) / transfer(B,A) 호출 시 데드락!
// ✅ C++17 std::scoped_lock 또는 주소/ID 순서대로 잠그기:
void transfer(Account &from, Account &to, int amt) {
    std::scoped_lock guard(from.mtx, to.mtx);  // 내부적으로 데드락 회피 알고리즘 사용!
    from.balance -= amt;
    to.balance += amt;
}`,
    },
    pitfalls: [
      '데드락 4조건은 모두 "동시에" 성립해야 발생하므로, 실무에서는 가장 구현이 깔끔한 4번(순환 대기)을 Lock Ordering으로 깨는 것이 표준입니다.',
      '은행원 알고리즘(회피)은 각 프로세스의 최대 자원 요구량을 미리 알아야 해서 범용 OS에서는 잘 쓰이지 않습니다.',
    ],
    practiceTask:
      '우선순위 역전(H, M, L 3개 스레드) 시나리오를 타임라인으로 그려보고, Priority Inheritance가 어떻게 지연을 해결하는지 설명해 보세요.',
    quizzes: [
      {
        question: '모든 스레드가 락 A와 락 B가 모두 필요할 때 반드시 A → B 순서로만 잠그도록 강제하면 데드락 4조건 중 무엇을 제거하는 것인가요?',
        options: ['상호 배제', '점유 대기', '비선점', '순환 대기 (Circular Wait)'],
        answerIndex: 3,
        explanation: '전역 순서(A < B)대로만 요청하면 자원 대기 그래프에 사이클이 형성될 수 없습니다.',
      },
      {
        question: '화성 탐사선 패스파인더의 리셋 원인이기도 했던, 낮은 우선순위 스레드가 쥔 락 때문에 높은 우선순위 스레드가 중간 우선순위 스레드에 밀려 대기하는 현상은?',
        options: ['호위 효과', '우선순위 역전 (Priority Inversion)', '스래싱', 'Belady의 역설'],
        answerIndex: 1,
        explanation:
          '우선순위 역전은 Priority Inheritance(락을 쥔 저우선순위 스레드에 대기 중인 고우선순위 스레드의 우선순위를 상속)로 해결합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Scheduling & Deadlock 챕터',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'Wikipedia — 우선순위 역전 (Priority Inversion)',
        url: 'https://ko.wikipedia.org/wiki/%EC%9A%B0%EC%84%A0%EC%88%9C%EC%9C%84_%EC%97%AD%EC%A0%84',
        type: 'doc',
      },
    ],
  },

  'um-482-4': {
    summary:
      'EECS 482 P3(External Pager!)의 핵심 단원입니다. MMU의 보호 비트(read/write enable)를 영리하게 조작해 Page Fault를 유도하고, Copy-on-Write, Dirty/Reference 비트 추적, Clock(Second-Chance) 페이지 교체를 직접 구현합니다.',
    keyPoints: [
      {
        title: 'MMU 보호 비트로 Dirty/Reference 소프트웨어 추적 (482 P3 핵심!)',
        detail:
          '하드웨어에 dirty/ref 비트가 없어도, 처음 페이지를 올릴 때 write_enable=0으로 두면 첫 쓰기 시 Page Fault가 떠서 OS가 dirty=1로 기록하고 write_enable=1로 열어줍니다!',
      },
      {
        title: 'Copy-on-Write (fork 최적화) & Zero-Fill On Demand',
        detail:
          'fork() 시 부모/자식이 같은 물리 페이지를 read-only로 공유하다가, 어느 한쪽이 쓰기를 시도해 Page Fault가 나면 그때만 페이지를 복사합니다. 새 익명 페이지는 모두 공유 Zero Page에 매핑해 메모리를 아낍니다.',
      },
      {
        title: 'Clock (Second-Chance) 페이지 교체 알고리즘',
        detail:
          'LRU를 하드웨어 비용 없이 근사합니다. 시계 바늘이 돌며 reference=1이면 0으로 끄고(read/write=0으로 내려 다음 접근 감지) 기회 한 번 더 주고, reference=0인 첫 페이지를 쫓아냅니다.',
      },
    ],
    codeOrExample: {
      title: 'Clock 알고리즘 Eviction 의사코드 (EECS 482 P3 핵심)',
      content: `while (true) {
    Page *p = clock_queue.front();
    clock_queue.pop_front();
    if (p->referenced) {
        p->referenced = false;
        p->pte->read_enable = 0;    // 다음 읽기/쓰기 시 Fault로 ref=1 재감지!
        p->pte->write_enable = 0;
        clock_queue.push_back(p);
    } else {
        if (p->dirty) write_to_disk(p);
        evict(p);
        break;
    }
}`,
    },
    pitfalls: [
      'Clock 알고리즘에서 reference 비트를 0으로 끄면서 PTE의 read_enable/write_enable을 0으로 내리지 않으면, 이후 프로세스가 페이지를 다시 읽어도 OS가 알 방법이 없습니다!',
      'Swap-backed(익명) 페이지와 File-backed(mmap) 페이지는 Evict 시 저장 위치와 공유 방식이 다르므로 정확히 구분해야 합니다.',
    ],
    practiceTask:
      'fork() 직후 부모와 자식이 공유하는 페이지에 자식이 쓰기(store)를 수행할 때, MMU와 OS 페이지 폴트 핸들러가 순서대로 어떤 비트와 매핑을 바꾸는지 5단계로 적어 보세요.',
    quizzes: [
      {
        question: 'Copy-on-Write(COW) 기법이 fork() 직후 모든 물리 페이지를 즉시 복사하지 않고도 프로세스 간 격리를 유지하는 핵심 원리는?',
        options: [
          '자식 프로세스의 쓰기 권한을 영구히 금지한다',
          '공유 페이지의 PTE를 읽기 전용(write_enable=0)으로 표시해 두었다가, 쓰기 시도 시 발생하는 Page Fault 핸들러에서 페이지를 복사한다',
          '모든 데이터를 디스크에 복사한다',
          '스레드로 자동 변환한다',
        ],
        answerIndex: 1,
        explanation:
          '읽기만 하는 동안은 같은 물리 프레임을 공유하고, 누군가 수정하려 할 때만 보호 폴트를 트리거해 새 물리 프레임으로 복제합니다.',
      },
      {
        question: 'Clock(Second-Chance) 페이지 교체 알고리즘에서 시계 바늘이 가리킨 페이지의 Reference 비트가 1일 때 수행하는 동작은?',
        options: [
          '즉시 디스크로 내보낸다',
          'Reference 비트를 0으로 바꾸고(접근 보호 설정) 큐의 맨 뒤로 보내 한 번 더 기회를 준다',
          'Dirty 비트를 1로 강제 설정한다',
          '프로세스를 종료한다',
        ],
        answerIndex: 1,
        explanation:
          '최근에 참조된 페이지에 두 번째 기회를 주고, 한 바퀴 돌아올 때까지 다시 참조되지 않은(ref==0) 페이지를 교체 대상으로 선택합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Beyond Physical Memory: Policies (Clock & LRU)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'Wikipedia — Copy-on-Write & 페이징',
        url: 'https://ko.wikipedia.org/wiki/%EC%93%B0%EA%B8%B0_%EC%8B%9C_%EB%B3%B5%EC%82%AC',
        type: 'doc',
      },
    ],
  },

  'um-482-5': {
    summary:
      'EECS 482 P4(멀티스레드 네트워크 파일 서버)의 기반인 파일 시스템 내부 구조(Inode, 디렉터리, 비트맵)와 전원 차단 시 디스크 일관성을 지키는 저널링(WAL) 원리를 이해합니다.',
    keyPoints: [
      {
        title: '디스크 레이아웃: Superblock, Bitmap, Inode, Data Block',
        detail:
          '파일 이름은 Inode 안에 없고 "디렉터리 블록"(이름 → Inode 번호 매핑)에 저장됩니다! Inode는 파일 메타데이터(소유자, 크기, 권한)와 직접/간접 데이터 블록 포인터를 담습니다.',
      },
      {
        title: '하드 링크 vs 심볼릭 링크',
        detail:
          '하드 링크는 여러 디렉터리 엔트리가 같은 Inode 번호를 가리킴(참조 카운트 0이 되어야 실제 삭제). 심볼릭 링크는 경로 문자열을 담은 별도 파일(원본 삭제 시 깨짐).',
      },
      {
        title: '크래시 일관성: fsck vs 저널링(Journaling / WAL)',
        detail:
          '파일 생성은 Inode·Bitmap·Data Block 3군데 쓰기가 필요합니다. 중간에 정전되면 불일치가 생기므로, 변경 내역을 먼저 순차 로그(Journal)에 기록·커밋한 뒤 실제 위치에 반영(Checkpoint)합니다.',
      },
    ],
    codeOrExample: {
      title: '경로 /home/user/notes.txt 읽기 과정 (디스크 탐색)',
      content: `1. Root Inode (보통 #2) 읽기 → "/" 디렉터리 데이터 블록에서 "home"의 Inode# 찾기
2. "home" Inode 읽기 → 데이터 블록에서 "user"의 Inode# 찾기
3. "user" Inode 읽기 → 데이터 블록에서 "notes.txt"의 Inode# 찾기
4. "notes.txt" Inode 읽기 → Direct/Indirect 포인터로 실제 데이터 블록 읽기

※ EECS 482 P4 팁: 경로 탐색 시 Hand-over-Hand Locking(부모 락 → 자식 락 → 부모 언락)으로 동시성과 데드락 방지를 모두 달성!`,
    },
    pitfalls: [
      '파일 이름(filename)이 Inode 구조체 안에 들어 있다고 착각하기 쉽습니다. 파일 이름은 부모 디렉터리의 데이터 블록에 저장되며, 덕분에 하드 링크가 가능합니다.',
      '저널링(Metadata Journaling)에서 "데이터 블록을 먼저 쓰고 그다음 메타데이터 저널을 커밋"해야(Ordered Mode) 크래시 후 파일에 쓰레기 데이터가 노출되지 않습니다.',
    ],
    practiceTask:
      '블록 크기 4KB, 블록 포인터 4B인 Inode에 직접 포인터 12개와 단일 간접(Single Indirect) 포인터 1개가 있을 때 표현 가능한 최대 파일 크기를 계산해 보세요(48KB + 4MB).',
    quizzes: [
      {
        question: 'UNIX/Linux 파일 시스템에서 파일의 이름(예: "report.pdf")은 어디에 저장되나요?',
        options: [
          '해당 파일의 Inode 내부',
          'Superblock 내부',
          '상위 디렉터리(Directory)의 데이터 블록 내 (이름 → Inode 번호) 엔트리',
          '데이터 비트맵(Data Bitmap)',
        ],
        answerIndex: 2,
        explanation:
          '파일 이름은 디렉터리 데이터 블록에 매핑으로 저장되므로, 하나의 Inode가 여러 이름(하드 링크)을 가질 수 있습니다.',
      },
      {
        question: '파일 시스템에서 Write-Ahead Logging(저널링)을 사용하는 주된 목적은?',
        options: [
          '파일을 자동 압축하기 위해',
          '전원 차단·크래시 발생 시 파일 시스템 메타데이터의 불일치를 막고 빠른 복구를 가능하게 하기 위해',
          'Inode 개수를 무한대로 늘리기 위해',
          '네트워크 대역폭을 줄이기 위해',
        ],
        answerIndex: 1,
        explanation:
          '저널에 트랜잭션을 먼저 기록(WAL)하면 크래시 후 전체 디스크를 스캔(fsck)하지 않고 저널만 재실행(Replay)해 순식간에 일관성을 복구합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Files, Directories, Inodes & Crash Consistency',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'Wikipedia — 아이노드(Inode)와 저널링 파일 시스템',
        url: 'https://ko.wikipedia.org/wiki/%EC%95%84%EC%9D%B4%EB%85%B8%EB%93%9C',
        type: 'doc',
      },
    ],
  },

  // ===================== EECS 484 · Database Management Systems =====================
  'um-484-1': {
    summary:
      'EECS 484 P1(Fakebook ER 설계 및 스키마 작성)의 핵심입니다. 현실 도메인을 ER 다이어그램으로 모델링하고, 함수 종속성(FD)과 Armstrong 공리를 이용해 BCNF/3NF 무손실 정규화를 수행합니다.',
    keyPoints: [
      {
        title: 'ER 모델링 & 키 제약 (1:1, 1:N, N:M, Weak Entity)',
        detail:
          'N:M 관계는 중간 연결 테이블로 분해합니다. 약한 개체(Weak Entity)는 소유 개체의 PK를 포함한 복합 PK와 ON DELETE CASCADE로 매핑합니다.',
      },
      {
        title: '정규화 (1NF → 2NF → 3NF → BCNF)',
        detail:
          '이상 현상(삽입·삭제·갱신)을 막기 위해 테이블을 분해합니다. BCNF는 모든 비자명 FD X→Y에서 X가 슈퍼키여야 하며, 3NF는 이에 더해 Y가 후보키의 일부(Prime Attribute)인 경우를 허용합니다.',
      },
      {
        title: '무손실 조인(Lossless Join) & 종속성 보존(Dependency Preserving)',
        detail:
          'R을 R1, R2로 분해할 때 (R1 ∩ R2)가 R1 또는 R2의 슈퍼키이면 무손실 분해입니다. BCNF는 항상 무손실이지만 종속성 보존이 깨질 수 있고, 3NF는 둘 다 항상 보장됩니다!',
      },
    ],
    codeOrExample: {
      title: 'BCNF 분해 알고리즘 요약 (EECS 484 시험 단골)',
      content: `1. 현재 릴레이션 R에서 BCNF 위반 FD (X → Y, X가 슈퍼키 아님) 찾기
2. X의 폐포(Closure) X⁺ 계산
3. R을 두 테이블로 분해:
     R₁ = X ∪ Y  (또는 X⁺)
     R₂ = (R - Y) ∪ X
4. 모든 테이블이 BCNF를 만족할 때까지 반복! (항상 무손실 보장)`,
    },
    pitfalls: [
      'BCNF가 항상 3NF보다 좋은 것은 아닙니다 — BCNF 분해 과정에서 특정 함수 종속성 검사가 두 테이블에 걸쳐 쪼개져 JOIN 없이는 검사 못 하게 될 수 있습니다(종속성 미보존).',
      '속성 폐포 X⁺를 구하면 X가 슈퍼키인지(X⁺ == 전체 속성 집합) 즉시 판별할 수 있습니다.',
    ],
    practiceTask:
      'R(A, B, C, D)와 FD 집합 {A → B, B → C}가 주어졌을 때 후보키(AD)를 찾고, BCNF를 만족하도록 무손실 분해해 보세요.',
    quizzes: [
      {
        question: '릴레이션 R을 R₁과 R₂로 분해했을 때 원래 테이블로 정확히 복원되는 무손실 조인(Lossless Join) 분해의 충분조건은?',
        options: [
          'R₁ ∩ R₂ = ∅ (공집합)',
          '(R₁ ∩ R₂) → R₁ 또는 (R₁ ∩ R₂) → R₂ 가 성립한다 (교집합이 한쪽의 슈퍼키)',
          'R₁과 R₂의 컬럼 개수가 같다',
          '외래키가 없다',
        ],
        answerIndex: 1,
        explanation:
          '공통 속성이 최소 한쪽 테이블의 키 역할을 해야 자연 조인 시 가짜 튜플(Spurious Tuples)이 생기지 않습니다.',
      },
      {
        question: '항상 무손실 조인 분해와 함수 종속성 보존(Dependency Preserving)을 둘 다 보장할 수 있는 정규형은?',
        options: ['1NF만 가능', '3NF', 'BCNF', '5NF'],
        answerIndex: 1,
        explanation:
          'BCNF는 무손실 분해는 항상 가능하지만 종속성 보존이 불가능한 경우가 있습니다. 반면 3NF는 무손실과 종속성 보존을 항상 동시에 만족합니다.',
      },
    ],
    resources: [
      {
        label: 'CMU 15-445 Database Systems 강의 노트',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'video',
      },
      {
        label: 'GeeksforGeeks — BCNF & Normal Forms 정리',
        url: 'https://www.geeksforgeeks.org/normal-forms-in-dbms/',
        type: 'doc',
      },
    ],
  },

  'um-484-2': {
    summary:
      'EECS 484 P2(Fakebook JDBC SQL 쿼리)에서는 복잡한 다중 JOIN, GROUP BY/HAVING, 상관 서브쿼리, 집합 연산(UNION/EXCEPT), 그리고 윈도우 함수를 정확하고 빠르게 작성해야 합니다.',
    keyPoints: [
      {
        title: 'SQL 논리적 실행 순서',
        detail:
          'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. 집계 함수(COUNT/SUM)는 WHERE가 아닌 HAVING에서 필터링합니다.',
      },
      {
        title: 'JOIN 함정과 NULL 3치 논리',
        detail:
          'LEFT JOIN 시 오른쪽 테이블 필터를 WHERE에 적으면 NULL 행이 탈락해 INNER JOIN처럼 바뀝니다. 또한 NOT IN (서브쿼리) 결과에 NULL이 하나라도 있으면 전체 결과가 빈 집합이 되므로 NOT EXISTS가 안전합니다!',
      },
      {
        title: 'CTE(WITH)와 윈도우 함수',
        detail:
          'WITH 절로 복잡한 쿼리를 단계별 가독성 있게 나누고, RANK() / DENSE_RANK() / ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)로 그룹별 Top-K를 깔끔하게 추출합니다.',
      },
    ],
    codeOrExample: {
      title: 'NOT IN NULL 함정 vs 안전한 NOT EXISTS 패턴',
      content: `-- ❌ 위험: friends.user2_id에 NULL이 하나라도 있으면 결과 0행!
SELECT u.id FROM users u
WHERE u.id NOT IN (SELECT f.user2_id FROM friends f);

-- ✅ 안전하고 인덱스 친화적: NOT EXISTS 사용
SELECT u.id FROM users u
WHERE NOT EXISTS (
    SELECT 1 FROM friends f WHERE f.user2_id = u.id
);`,
    },
    pitfalls: [
      'SQL의 NULL 비교는 TRUE/FALSE가 아니라 UNKNOWN(3치 논리)입니다. x != NULL이 아니라 x IS NOT NULL을 쓰세요.',
      'GROUP BY를 쓸 때 SELECT 절에는 GROUP BY에 명시된 컬럼과 집계 함수만 올 수 있습니다.',
    ],
    practiceTask:
      'SQLBolt Lesson 6~12를 풀고, "친구가 한 명도 없는 사용자 찾기"를 LEFT JOIN + IS NULL 방식과 NOT EXISTS 방식 두 가지로 각각 작성해 보세요.',
    quizzes: [
      {
        question: 'SQL에서 WHERE id NOT IN (1, 2, NULL) 조건의 평가 결과는?',
        options: [
          'id가 1과 2가 아닌 모든 행이 반환된다',
          'NULL과의 비교가 UNKNOWN이 되어 어떤 행도 반환되지 않는다 (0행)',
          '문법 에러가 발생한다',
          'NULL 행만 반환된다',
        ],
        answerIndex: 1,
        explanation:
          'id != 1 AND id != 2 AND id != NULL에서 마지막 항이 UNKNOWN이므로 전체 AND 식이 절대 TRUE가 될 수 없습니다.',
      },
      {
        question: 'GROUP BY로 묶은 그룹들 중 "학생 수가 5명 이상인 학과"만 걸러내려면 어느 절에 COUNT(*) >= 5를 써야 하나요?',
        options: ['WHERE', 'HAVING', 'FROM', 'ORDER BY'],
        answerIndex: 1,
        explanation: 'WHERE는 그룹화 이전 개별 행을 필터링하고, HAVING이 GROUP BY 이후 집계 결과를 필터링합니다.',
      },
    ],
    resources: [
      {
        label: 'SQLBolt — 인터랙티브 SQL 실습',
        url: 'https://sqlbolt.com/',
        type: 'interactive',
      },
      {
        label: 'PostgreSQL 공식 문서 — Window Functions & CTE',
        url: 'https://www.postgresql.org/docs/current/tutorial-window.html',
        type: 'doc',
      },
    ],
  },

  'um-484-3': {
    summary:
      '디스크 I/O는 메모리 접근보다 수만 배 느립니다. DBMS는 페이지(보통 4~16KB) 단위로 디스크를 읽고 버퍼 풀에 캐싱하며, B+Tree 인덱스로 1억 건 데이터도 단 3~4번의 디스크 I/O로 찾아냅니다.',
    keyPoints: [
      {
        title: 'B+Tree 인덱스 구조와 팬아웃(Fan-out)',
        detail:
          '내부 노드는 키와 자식 페이지 포인터만 저장해 분기 수(Fan-out)가 수백~수천에 달합니다. 따라서 높이 3~4만으로 수억 행을 색인하며, 리프 노드들이 이중 연결 리스트로 이어져 범위 스캔이 초고속입니다.',
      },
      {
        title: '클러스터드 vs 논클러스터드 & 커버링 인덱스',
        detail:
          '클러스터드 인덱스(테이블당 1개)는 데이터 행 자체가 인덱스 순서로 정렬되어 범위 스캔 시 디스크 랜덤 I/O가 최소화됩니다. 쿼리에 필요한 컬럼이 인덱스에 다 있으면 데이터 페이지를 안 읽어도 됩니다(Index-Only / Covering Scan).',
      },
      {
        title: '복합 인덱스 Prefix 규칙',
        detail:
          'INDEX(a, b, c)는 (a), (a, b), (a, b, c) 검색에 유효하지만 선두 컬럼 a가 빠진 (b)나 (b, c) 단독 조건은 B+Tree 탐색을 탈 수 없습니다.',
      },
    ],
    codeOrExample: {
      title: 'B+Tree 높이 계산 감각 (디스크 I/O 횟수)',
      content: `페이지 크기 8KB, (키+포인터) = 16B → 노드당 팬아웃 F ≈ 500
  높이 1 (루트):         500
  높이 2:                250,000
  높이 3:                125,000,000 (1억 2천만 건!)
→ 1억 행 테이블도 루트~리프 단 3~4번 페이지 I/O면 탐색 완료!`,
    },
    pitfalls: [
      '인덱스 컬럼에 함수를 씌우면(WHERE LOWER(email) = ...) 기존 B+Tree 정렬 순서를 쓸 수 없어 Full Table Scan으로 떨어집니다.',
      '선택도(Selectivity)가 낮아 테이블의 30% 이상을 읽어야 하는 조건이라면, 논클러스터드 인덱스 랜덤 I/O보다 차라리 순차 Full Scan이 더 빠릅니다.',
    ],
    practiceTask:
      'USFCA B+Tree 시각화(최대 차수 4)에서 1~12를 순서대로 삽입하며 리프 분할(Split) 시 중간 키가 부모로 "복사"되는 것과 내부 노드 분할 시 "올라가는" 차이를 확인해 보세요.',
    quizzes: [
      {
        question: 'B+Tree가 B-Tree보다 관계형 데이터베이스 인덱스로 더 선호되는 핵심 이유는?',
        options: [
          'B+Tree는 해시 충돌이 없어서',
          '내부 노드에 실제 레코드 데이터를 넣지 않아 팬아웃이 크고(높이 감소), 리프 노드끼리 연결 리스트로 이어져 범위 스캔이 매우 빠르기 때문',
          'B+Tree는 쓰기 비용이 0이어서',
          'B+Tree는 정렬이 필요 없어서',
        ],
        answerIndex: 1,
        explanation:
          '높은 팬아웃으로 디스크 I/O 횟수를 줄이고, 리프 노드 간 포인터 연결로 BETWEEN/ORDER BY 범위 스캔을 순차적으로 처리할 수 있습니다.',
      },
      {
        question: 'SELECT email FROM users WHERE email LIKE "kim%" 쿼리가 테이블 본체 페이지를 전혀 읽지 않고 인덱스(email)만으로 결과를 반환하는 최적화 기법은?',
        options: ['Full Table Scan', 'Index-Only Scan (Covering Index)', 'Nested Loop Join', 'Two-Phase Locking'],
        answerIndex: 1,
        explanation:
          'SELECT와 WHERE에 필요한 모든 컬럼이 인덱스 안에 포함되어 있으면 데이터 페이지 Lookup을 생략하는 Covering Index 최적화가 작동합니다.',
      },
    ],
    resources: [
      {
        label: 'Use The Index, Luke! — SQL 인덱싱 정석 가이드',
        url: 'https://use-the-index-luke.com/',
        type: 'book',
      },
      {
        label: 'USFCA — B+ Tree 인터랙티브 시각화',
        url: 'https://www.cs.usfca.edu/~galles/visualization/BPlusTree.html',
        type: 'interactive',
      },
    ],
  },

  'um-484-4': {
    summary:
      'EECS 484 P4(Grace Hash Join 직접 구현!)와 쿼리 옵티마이저 단원입니다. 테이블 R(M페이지)과 S(N페이지)를 버퍼 B페이지로 조인할 때 디스크 I/O 비용을 비교하는 공식이 핵심입니다.',
    keyPoints: [
      {
        title: 'Block Nested Loop Join (BNLJ)',
        detail:
          '외부 테이블(작은 쪽!)을 (B - 2) 페이지 청크씩 메모리에 올리고 내부 테이블을 스캔합니다. I/O 비용 = M + ⌈M / (B - 2)⌉ × N. 작은 테이블을 반드시 Outer로 두어야 합니다!',
      },
      {
        title: 'Sort-Merge Join & 외부 병합 정렬',
        detail:
          '두 테이블을 조인 키로 외부 정렬한 뒤 투 포인터로 병합합니다. 이미 정렬되어 있거나 ORDER BY가 필요할 때 강력하며 비용은 약 3(M + N) I/O입니다.',
      },
      {
        title: 'Grace Hash Join (GHJ — EECS 484 P4 핵심!)',
        detail:
          '1단계(Partition): 해시 함수 h₁으로 R과 S를 (B - 1)개 디스크 파티션으로 분할 (2(M+N) I/O). 2단계(Probe): 각 파티션 쌍을 읽어 다른 해시 함수 h₂로 인메모리 해시 테이블을 만들어 조인 (M+N I/O). 총 비용 = 3(M + N)!',
      },
    ],
    codeOrExample: {
      title: '조인 알고리즘별 디스크 I/O 비용 비교 (버퍼 B페이지)',
      content: `테이블 R = M 페이지, S = N 페이지 (M ≤ N 가정)

1. Page Nested Loop:   M + M × N
2. Block Nested Loop:  M + ⌈M / (B - 2)⌉ × N
3. Grace Hash Join:    3 × (M + N)    [조건: 작은 파티션 ≤ B - 2]
4. Sort-Merge Join:    3 × (M + N)    [2-pass 외부 정렬 가능 시]

※ 옵티마이저 핵심 규칙: Selection(WHERE)과 Projection(SELECT)은 가능한 한 트리 아래(JOIN 이전)로 Push-Down!`,
    },
    pitfalls: [
      'Grace Hash Join 2단계(Probe)에서 1단계(Partition)와 똑같은 해시 함수 h₁을 쓰면 모든 키가 한 버킷에 몰려 O(N²)으로 퇴화합니다! 반드시 독립된 두 번째 해시 함수 h₂를 써야 합니다.',
      'Block Nested Loop에서 입력 버퍼 1페이지 + 출력 버퍼 1페이지를 빼야 하므로 외부 테이블 청크 크기는 B가 아니라 (B - 2) 페이지입니다!',
    ],
    practiceTask:
      'R = 1,000페이지, S = 500페이지, 버퍼 B = 52페이지일 때, S를 Outer로 둔 Block Nested Loop Join과 Grace Hash Join의 총 디스크 I/O 횟수를 각각 계산해 비교해 보세요(BNLJ: 500 + 10×1000 = 10,500 vs GHJ: 3×1500 = 4,500).',
    quizzes: [
      {
        question: 'Grace Hash Join의 1단계(Partition)와 2단계(Probe)에서 서로 다른 해시 함수 h₁, h₂를 사용해야 하는 이유는?',
        options: [
          '디스크 용량을 절반으로 줄이기 위해',
          '같은 파티션에 모인 레코드들은 이미 h₁ 값이 같으므로, h₂로 새로 해싱해야 인메모리 해시 테이블에 고르게 분산되기 때문',
          'SQL 표준 문법 요구사항이어서',
          '정렬 순서를 유지하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '동일한 h₁을 그대로 쓰면 파티션 내 모든 튜플이 같은 버킷으로 충돌해 해시 조인의 O(1) 탐색 이점이 사라집니다.',
      },
      {
        question: '버퍼가 B페이지일 때, Block Nested Loop Join에서 외부(Outer) 테이블을 한 번에 메모리에 올릴 수 있는 최대 페이지 수는?',
        options: ['B', 'B - 1', 'B - 2', 'B / 2'],
        answerIndex: 2,
        explanation:
          '내부(Inner) 테이블 스캔용 입력 버퍼 1페이지와 조인 결과 출력 버퍼 1페이지를 제외하고 (B - 2)페이지를 외부 테이블 청크로 씁니다.',
      },
    ],
    resources: [
      {
        label: 'CMU 15-445 — Join Algorithms & Query Optimization',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'video',
      },
      {
        label: 'PostgreSQL 공식 문서 — Using EXPLAIN',
        url: 'https://www.postgresql.org/docs/current/using-explain.html',
        type: 'doc',
      },
    ],
  },

  'um-484-5': {
    summary:
      '여러 트랜잭션이 동시에 DB를 수정할 때 정합성(Isolation)을 보장하는 충돌 직렬 가능성·Strict 2PL·MVCC와, 장애 시 ACID(Atomicity/Durability)를 복구하는 ARIES(WAL) 프로토콜을 정리합니다.',
    keyPoints: [
      {
        title: '충돌 직렬 가능성 (Conflict Serializability) & Strict 2PL',
        detail:
          '선행 그래프(Precedence Graph: WR/RW/WW 충돌 간선)에 사이클이 없으면 직렬 가능합니다. Strict 2PL은 모든 락을 "커밋/어보트 시점까지 유지"해 충돌 직렬 가능성과 Cascading Abort 방지를 모두 달성합니다.',
      },
      {
        title: '격리 수준 4단계 & MVCC',
        detail:
          'READ UNCOMMITTED → READ COMMITTED(Dirty Read 방지) → REPEATABLE READ(Non-Repeatable 방지) → SERIALIZABLE(Phantom 방지). MVCC는 스냅샷 버전으로 읽기-쓰기 락 경합을 제거합니다.',
      },
      {
        title: 'ARIES 크래시 복구 (WAL: Steal / No-Force)',
        detail:
          'WAL 원칙: 데이터 페이지가 디스크에 내려가기 전에 반드시 로그가 먼저 디스크에 기록되어야 합니다. 크래시 후 Analysis(상태 파악) → Redo(히스토리 재실행, Durability) → Undo(미완료 트랜잭션 롤백, Atomicity) 3단계로 복구합니다.',
      },
    ],
    codeOrExample: {
      title: 'ARIES 3단계 크래시 복구 & 2PL 요약',
      content: `Strict 2PL:
  - 읽기 전 S-Lock, 쓰기 전 X-Lock 획득
  - 모든 락은 트랜잭션 종료(COMMIT / ABORT) 시점에만 일괄 해제!

ARIES 3-Phase Recovery (WAL 기반):
  1. Analysis: 마지막 체크포인트부터 스캔 → Active TX 테이블 & Dirty Page 테이블 복원
  2. Redo:     가장 오래된 recLSN부터 모든 변경 재적용 (커밋 + 미완료 모두!)
  3. Undo:     Active(미완료) TX들을 역순으로 롤백하며 CLR 로그 기록`,
    },
    pitfalls: [
      'Strict 2PL은 충돌 직렬 가능성을 보장하지만 "데드락"은 발생할 수 있습니다! (Wait-Die / Wound-Wait 또는 Wait-For Graph 사이클 탐지로 해소)',
      'ARIES의 Redo 단계는 커밋된 트랜잭션뿐 아니라 "크래시 시점의 정확한 디스크 상태를 재현(Repeating History)"하기 위해 미완료 트랜잭션 로그까지 모두 Redo한 뒤 Undo 단계에서 롤백합니다.',
    ],
    practiceTask:
      '스케줄 S = R1(A), W2(A), R2(B), W1(B)의 충돌 선행 그래프(Precedence Graph)를 그려 T1→T2, T2→T1 사이클이 생겨 충돌 직렬 불가능함을 직접 확인해 보세요.',
    quizzes: [
      {
        question: '트랜잭션 스케줄이 충돌 직렬 가능(Conflict Serializable)할 필요충분조건은?',
        options: [
          '트랜잭션 개수가 2개 이하이다',
          '충돌 선행 그래프(Precedence / Dependency Graph)에 사이클이 없다',
          '모든 연산이 읽기(Read)이다',
          'Dirty Read가 1번만 발생한다',
        ],
        answerIndex: 1,
        explanation:
          '선행 그래프가 비순환(DAG)이면 위상 정렬 순서가 곧 동등한 직렬 스케줄(Serial Schedule)이 됩니다.',
      },
      {
        question: 'ARIES 복구 프로토콜의 3단계를 올바른 실행 순서대로 나열한 것은?',
        options: [
          'Undo → Redo → Analysis',
          'Analysis → Undo → Redo',
          'Analysis → Redo → Undo',
          'Redo → Analysis → Undo',
        ],
        answerIndex: 2,
        explanation:
          '먼저 로그를 분석해 Active TX와 Dirty Page를 파악(Analysis) → 크래시 직전까지 히스토리 재현(Redo) → 미완료 트랜잭션 취소(Undo) 순서로 진행합니다.',
      },
    ],
    resources: [
      {
        label: 'PostgreSQL 공식 문서 — Transaction Isolation & MVCC',
        url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
        type: 'doc',
      },
      {
        label: 'CMU 15-445 — 2PL & ARIES Crash Recovery',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'video',
      },
    ],
  },
};
