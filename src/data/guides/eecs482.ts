import { TopicStudyGuide } from '../../types';

export const EECS482_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 482 · Intro to Operating Systems =====================
  'um-482-1': {
    summary:
      '운영체제의 본질은 단일 CPU와 물리 메모리를 추상화해 여러 실행 흐름이 안전하고 독립적으로 돌아가도록 가상화하는 것입니다. UMich EECS 482에서는 P2(커널 스레드 라이브러리 구현)에서 직접 TCB(Thread Control Block), ucontext 기반 컨텍스트 스위칭, 타이머 인터럽트 선점, 스레드 종료 수거(Reaping)를 C++로 바닥부터 작성하게 됩니다. 사용자 모드와 커널 모드의 경계, 트랩(Trap) 진입 규약, 인터럽트 불변식을 정확히 이해하지 못하면 멀티코어 환경에서 미세한 레이스 컨디션과 스택 손상에 빠지게 됩니다.',
    sections: [
      {
        heading: '1. 프로세스 주소 공간과 스레드(TCB)의 분리',
        body: [
          '프로세스(Process)는 운영체제가 자원 보호와 격리를 위해 부여하는 "실행 컨테이너"입니다. 각 프로세스는 독립된 가상 주소 공간(Code, Data, Heap, Stack), 열린 파일 디스크립터 테이블, 그리고 페이지 테이블을 소유하므로 한 프로세스의 메모리 오류가 다른 프로세스를 오염시키지 못합니다. 반면 스레드(Thread)는 프로세스 내부에서 CPU를 점유해 명령어를 실행하는 최소 스케줄링 단위입니다.',
          '같은 프로세스 안에 속한 스레드들은 Code, 전역 변수(Data/BSS), 동적 할당 영역(Heap), 열린 파일 테이블을 모두 공유합니다. 그 대신 각 스레드는 자신의 함수 호출 흐름과 지역 변수를 유지하기 위해 고유한 스택(Stack)과 CPU 레지스터 스냅샷(PC, SP, 범용 레지스터, 플래그)을 가지며, 운영체제는 이 메타데이터를 TCB(Thread Control Block) 구조체에 보관합니다.',
        ],
        bullets: [
          '프로세스 간 전환은 페이지 테이블 교체(CR3 레지스터 변경)와 TLB 플러시를 수반해 비용이 크지만, 동일 프로세스 내 스레드 전환은 주소 공간을 유지하므로 훨씬 가볍습니다.',
          'TCB 핵심 필드: thread_id, 스레드 상태(Running/Ready/Blocked/Finished), 저장된 컨텍스트(ucontext_t 또는 커널 스택 포인터), 할당된 스택 베이스 포인터.',
          '스레드 간 공유 힙/전역 데이터 접근은 빠르지만 하드웨어 격리가 없으므로 반드시 동기화 기법(Mutex/CV)이 필요합니다.',
          'EECS 482 P2에서는 각 스레드 생성 시 고정 크기(예: STACK_SIZE)의 힙 메모리를 스레드 스택으로 할당하고 TCB가 그 소유권을 관리합니다.',
        ],
      },
      {
        heading: '2. 제한적 직접 실행(Limited Direct Execution)과 트랩·인터럽트',
        body: [
          '운영체제가 모든 사용자 명령어를 소프트웨어로 인터프리팅하면 성능이 치명적으로 떨어집니다. 따라서 현대 CPU는 "제한적 직접 실행(LDE)" 전략을 사용합니다. 일반 연산은 사용자 모드(User Mode, Ring 3)에서 CPU가 직접 최고 속도로 실행하되, I/O 장치 접근이나 페이지 테이블 수정 같은 특권 명령어(Privileged Instruction)가 필요할 때만 커널 모드(Kernel Mode, Ring 0)로 전환합니다.',
          '사용자 모드에서 커널 모드로 진입하는 경로는 크게 세 가지입니다. 프로그램이 의도적으로 OS 서비스를 요청하는 시스템 콜(Trap, x86의 syscall/int 0x80), 잘못된 메모리 접근이나 0으로 나누기 등으로 발생하는 동기적 예외(Exception/Fault), 그리고 타이머나 디스크 컨트롤러 등 외부 장치가 비동기적으로 CPU에 보내는 하드웨어 인터럽트(Interrupt)입니다.',
        ],
        bullets: [
          '부팅 시 커널은 IDT(Interrupt Descriptor Table)에 각 트랩/인터럽트 번호별 핸들러 진입점 주소를 미리 등록해 두어, 사용자 코드가 임의의 커널 주소로 점프하는 것을 원천 차단합니다.',
          '트랩/인터럽트 발생 시 하드웨어가 자동으로 현재 PC, SP, EFLAGS를 커널 스택에 푸시하고 특권 비트를 커널 모드로 바꾼 뒤 IDT 핸들러로 점프합니다.',
          '핸들러 종료 시 iret(또는 sysret) 특권 명령어를 실행해 저장된 레지스터를 복원하고 사용자 모드로 원자적으로 복귀합니다.',
          '타이머 인터럽트(Timer Interrupt)는 무한 루프에 빠진 사용자 스레드로부터 OS가 CPU 제어권을 강제로 되찾아오는 선점(Preemption)의 유일한 안전장치입니다.',
        ],
      },
      {
        heading: '3. 컨텍스트 스위칭(swapcontext)과 스레드 상태 머신',
        body: [
          '스레드는 생성부터 종료까지 Ready → Running → Blocked(Waiting) → Ready의 상태 전이를 반복합니다. 현재 실행 중인 스레드가 자발적으로 cpu::yield()를 호출하거나, Mutex/CV에서 대기(Blocked)하거나, 타이머 인터럽트에 의해 선점되면 커널 스케줄러는 Ready Queue에서 다음 실행할 스레드를 꺼내 컨텍스트 스위칭을 수행합니다.',
          '컨텍스트 스위칭의 본질은 "현재 CPU 레지스터(특히 SP와 PC)를 이전 스레드의 TCB에 저장하고, 다음 스레드의 TCB에서 레지스터를 CPU로 로드하는 것"입니다. 흥미로운 점은 swapcontext(old_ctx, new_ctx)를 호출한 함수는 그 자리에서 멈춘 것처럼 보이고, 나중에 다른 스레드가 다시 이 스레드로 스위칭해 주면 바로 swapcontext 호출 직후의 명령어부터 실행을 이어간다는 점입니다.',
        ],
        bullets: [
          '자발적 전환(Cooperative Yield / Wait)과 비자발적 전환(Preemptive Timer Interrupt) 모두 결국 커널 내부의 동일한 switch_to() 경로로 합류합니다.',
          'Ready Queue가 비어 있을 때(모든 스레드가 Blocked 상태) CPU는 cpu::interrupt_enable_suspend() 같은 저전력 대기 명령(hlt)으로 다음 인터럽트를 기다립니다.',
          'EECS 482 P2의 멀티코어 확장에서는 유휴 CPU가 다른 코어의 IPI(Inter-Processor Interrupt)를 받아 깨어나 새로운 Ready 스레드를 실행할 수 있습니다.',
          '스레드 최초 실행 시에는 사용자 함수 body(arg)로 바로 점프하지 않고, 반드시 커널 래퍼(thread_stub)를 경유해 인터럽트 활성화와 종료 후 정리 작업을 보장해야 합니다.',
        ],
      },
      {
        heading: '4. 인터럽트 불변식(Interrupt Invariant)과 스레드 수거(Reaping)',
        body: [
          '단일 코어에서 Ready Queue나 TCB 상태를 조작하는 도중에 타이머 인터럽트가 터지면 자료구조가 반쯤 수정된 채 다른 스레드로 넘어가 커널이 즉시 붕괴합니다. 따라서 커널 자료구조에 진입할 때는 반드시 인터럽트를 비활성화(interrupt_disable)하고, 멀티코어 환경에서는 추가로 공유 스핀락(guard)을 획득해야 합니다.',
          'EECS 482 P2에서 학생들이 가장 많이 겪는 치명적 버그는 스레드 종료 시점의 메모리 해제입니다. 스레드가 자신의 실행을 마쳤을 때 자기 자신의 스택 위에서 delete[] stack을 호출해 버리면, 직후의 함수 복귀나 컨텍스트 스위치 코드가 이미 해제된(Use-After-Free) 스택 프레임을 참조하게 됩니다. 따라서 종료된 스레드는 스스로를 finished_queue에 넣고 다음 스레드로 스위칭한 뒤, 다른 스레드가 안전한 시점에 대신 스택과 TCB를 해제(Reap)해야 합니다.',
        ],
        bullets: [
          '핵심 불변식: 커널 스레드 라이브러리 코드 내부에서는 항상 인터럽트가 꺼져(disabled) 있어야 하며, 사용자 코드로 돌아갈 때는 항상 인터럽트가 켜져(enabled) 있어야 합니다.',
          'swapcontext() 전후 불변식: A가 스위칭 직전 guard를 쥐고 인터럽트를 끈 상태였다면, B로 깨어난 직후에도 guard는 여전히 잠겨 있고 인터럽트도 꺼져 있습니다.',
          '신규 스레드 진입 래퍼(thread_stub)는 시작하자마자 guard를 해제하고 인터럽트를 켠 뒤 사용자 함수를 실행하며, 사용자 함수 반환 후 다시 인터럽트를 끄고 종료 수거 큐에 자신을 등록합니다.',
          '스레드 종료 수거(Reap)는 새로운 스레드가 스케줄링된 직후나 스레드 생성 시점에 finished_queue를 비우며 수행하면 현재 실행 중인 스택과 겹칠 일이 전혀 없습니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '실행 흐름 전환 메커니즘 5종 정밀 비교',
      headers: ['전환 유형', '발생 원인', '모드 전환', '스택 전환', '복귀 지점', '대표 예시'],
      rows: [
        ['일반 함수 호출', '사용자 코드 call 명령', '없음 (User → User)', '동일 사용자 스택 유지', 'call 바로 다음 명령어', 'std::sort(), foo()'],
        ['시스템 콜 (Trap)', '의도적 소프트웨어 트랩', 'User → Kernel (Ring 0)', '사용자 스택 → 커널 스택', 'trap 바로 다음 명령어', 'read(), fork(), mutex::lock()'],
        ['하드웨어 인터럽트', '외부 장치 비동기 신호', '현재 모드 → Kernel', '사용자 시 커널 스택 전환', '중단되었던 명령어', '타이머 선점, 디스크 완료 I/O'],
        ['동기 예외 (Fault)', '명령어 실행 중 오류', 'User → Kernel', '사용자 스택 → 커널 스택', '오류 발생 명령어 재실행', 'Page Fault, Zero Division'],
        ['프로세스 전환', '스케줄러의 프로세스 교체', 'Kernel 내부 수행', '커널 스택 + CR3(PT) 교체', '대상 프로세스의 저장 PC', '다른 프로그램으로 CPU 이양'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 타이머 인터럽트에 의한 선점 컨텍스트 스위치 완전 추적',
        problem:
          '단일 코어 시스템에서 스레드 T1이 사용자 모드에서 while 루프의 명령어 주소 0x401200을 실행 중일 때 타이머 인터럽트가 발생했다. Ready Queue에는 T2가 대기 중이다. CPU 하드웨어와 OS 커널이 어떤 순서로 상태를 저장하고 T2로 전환하는지 단계별로 추적하시오.',
        steps: [
          '1단계 (하드웨어 트랩 진입): 타이머 인터럽트 핀이 활성화되면 CPU는 0x401200 명령어 경계에서 인터럽트를 수락하고, 자동으로 인터럽트를 비활성화한 뒤 T1의 커널 스택에 사용자 상태(SS, User SP, EFLAGS, CS, User PC=0x401200)를 푸시합니다.',
          '2단계 (핸들러 진입): CPU가 IDT의 타이머 인터럽트 엔트리를 조회해 특권 모드를 Ring 0으로 올리고 커널의 timer_handler()로 점프합니다. 핸들러는 T1의 나머지 범용 레지스터를 커널 스택(또는 TCB1.ucontext)에 저장합니다.',
          '3단계 (스케줄러 큐 갱신): 인터럽트가 꺼진 상태에서 T1의 상태를 Running → Ready로 바꾸고 Ready Queue 맨 뒤에 T1을 삽입합니다. 이어서 Ready Queue 맨 앞에서 T2를 꺼내 상태를 Ready → Running으로 바꿉니다.',
          '4단계 (컨텍스트 스위치): current_thread 포인터를 T2로 갱신한 뒤 swapcontext(&T1->ctx, &T2->ctx)를 실행합니다. CPU의 SP와 PC가 T2의 저장된 컨텍스트로 즉시 바뀝니다.',
          '5단계 (T2 복귀): T2는 이전에 swapcontext를 호출했던 커널 핸들러 직후에서 깨어나며, 저장해 두었던 범용 레지스터를 복원하고 iret 명령을 실행해 인터럽트를 다시 활성화하면서 T2의 사용자 모드 PC로 복귀합니다.',
        ],
        answer:
          'T1의 사용자 PC(0x401200)와 레지스터는 TCB1/커널 스택에 안전하게 보존된 채 Ready Queue로 이동하고, CPU는 iret을 통해 T2의 마지막 실행 지점에서 사용자 모드로 매끄럽게 재개됩니다.',
      },
      {
        title: '예제 2: 스레드 종료 시 자기 스택 삭제(Use-After-Free) 버그와 안전한 Reaping 추적',
        problem:
          '스레드 T1이 마지막 함수를 마치고 종료할 때, thread_stub() 내부에서 delete[] current->stack; 을 호출한 뒤 ready_queue에서 꺼낸 T2로 swapcontext() 하려 한다. 왜 이 코드가 크래시(또는 메모리 오염)를 유발하는지 분석하고, 안전한 해결 절차를 추적하시오.',
        steps: [
          '1단계 (현재 스택 위치 확인): thread_stub()의 지역 변수(예: next_tcb 포인터)와 swapcontext() 호출 시 쌓이는 리턴 주소는 모두 T1 자신의 스택(current->stack) 메모리 영역 위에 존재합니다.',
          '2단계 (조기 해제의 위험): delete[] current->stack을 실행하면 C++ 힙 할당자(malloc/free)는 해당 메모리 블록을 자유 리스트(free list)로 반환하며, 메타데이터를 덮어쓰거나 멀티코어 환경에서 다른 코어의 new 요청에 즉시 재할당할 수 있습니다.',
          '3단계 (스택 손상 발생): 이어지는 swapcontext() 내부 호출이나 T2로 넘어가기 전의 레지스터 푸시/팝 동작이 이미 해제된 메모리를 읽고 쓰면서 Segmentation Fault나 다른 스레드의 힙 데이터 파괴가 일어납니다.',
          '4단계 (안전한 Finished Queue 패턴): T1은 자신의 스택을 지우지 않고 current->finished = true 표시 후 finished_queue.push(T1)만 수행한 뒤 T2로 setcontext()/swapcontext()합니다.',
          '5단계 (지연 수거 실행): T2가 깨어난 직후(이제 CPU의 SP는 완전히 T2의 스택 위에 있음) reap_finished()를 호출해 finished_queue에서 T1을 꺼내 T1->stack과 T1 TCB를 안전하게 delete합니다.',
        ],
        answer:
          '현재 실행 중인 스레드의 스택은 다른 스레드로 완전히 컨텍스트 스위칭이 끝난 이후에야 다른 스레드가 대신 해제(Reaping)해야 Use-After-Free와 스택 손상을 원천 방지할 수 있습니다.',
      },
    ],
    codeExample: {
      title: 'EECS 482 P2 스타일 커널 스레드 스케줄러: 인터럽트 불변식 + 안전한 Reaping',
      language: 'cpp',
      code: `// 인터럽트가 비활성화되고 guard 스핀락을 획득한 상태에서만 호출되는 내부 함수
void reap_finished_threads() {
    while (!finished_queue.empty()) {
        TCB* dead = finished_queue.front();
        finished_queue.pop();
        delete[] dead->stack;   // 현재 CPU는 다른 스레드 스택 위에 있으므로 안전
        delete dead;
    }
}

void switch_to_next(bool is_exiting) {
    assert(cpu::interrupts_disabled());
    TCB* prev = current_thread;
    if (ready_queue.empty()) {
        cpu::interrupt_enable_suspend();  // 유휴 상태 진입
        return;
    }
    TCB* next = ready_queue.front();
    ready_queue.pop();
    current_thread = next;

    if (is_exiting) {
        finished_queue.push(prev);
        setcontext(&next->ctx);  // prev로 절대 돌아오지 않음
    } else {
        swapcontext(&prev->ctx, &next->ctx);
        reap_finished_threads(); // 깨어난 직후 종료된 스레드들 정리
    }
}

void thread_stub(thread_startfunc_t func, void* arg) {
    reap_finished_threads();     // 1. 진입 직후 이전 종료 스레드 수거
    guard.store(false);
    cpu::interrupt_enable();

    func(arg);                   // 2. 실제 사용자 함수 실행 (User Mode)

    cpu::interrupt_disable();    // 3. 종료 구간: 커널 불변식 복구 후 전환
    while (guard.exchange(true)) {}
    switch_to_next(/*is_exiting=*/true);
}`,
      walkthrough: [
        'reap_finished_threads()는 swapcontext() 복귀 직후와 thread_stub() 진입 직후 두 곳 모두에서 호출하여, 어떤 경로로 새 스레드가 시작되든 종료된 이전 스레드의 스택이 누수 없이 즉시 수거되도록 합니다.',
        'switch_to_next() 진입 시 assert(cpu::interrupts_disabled())로 커널 불변식을 검증하여, 인터럽트가 켜진 채 Ready Queue를 건드리는 치명적 실수를 개발 단계에서 즉시 잡아냅니다.',
        '종료 중인 스레드(is_exiting == true)는 자신의 TCB를 finished_queue에 넣고 돌아올 필요가 없으므로 swapcontext 대신 setcontext(&next->ctx)로 전환합니다.',
        'thread_stub()은 사용자 함수 func(arg)를 감싸는 필수 래퍼로, 스레드 최초 진입 시 guard 스핀락 해제와 interrupt_enable()을 보장하고 함수가 자연 반환되어도 안전하게 스레드를 종료시킵니다.',
        'func(arg)가 끝난 뒤 다시 interrupt_disable() → guard 획득 순서를 지키지 않으면, guard를 잡은 채 타이머 선점되어 같은 코어가 영구 데드락에 걸릴 수 있습니다.',
      ],
    },
    pitfalls: [
      '멀티코어 P2에서 guard 스핀락을 획득한 뒤에 cpu::interrupt_disable()을 호출하면, 락을 쥔 직후 타이머 인터럽트가 터져 같은 코어의 핸들러가 guard를 영원히 기다리는 Self-Deadlock에 걸립니다. 반드시 "인터럽트 비활성화 → guard 획득", 해제 시 "guard 해제 → 인터럽트 활성화" 순서를 지켜야 합니다.',
      '스레드가 종료되면서 자기 자신의 스택과 TCB를 직접 delete 하면 Use-After-Free로 인해 오토그레이더의 AddressSanitizer나 스트레스 테스트에서 무작위 세그폴트가 발생합니다.',
      'ucontext_t 구조체를 지역 변수(스택)에 선언하고 포인터를 Ready Queue에 저장하면 함수 반환과 동시에 댕글링 포인터가 되므로, 반드시 힙(TCB 내부)에 저장해야 합니다.',
      'cpu::interrupt_enable()을 누락한 채 사용자 코드로 복귀하면 타이머 인터럽트가 영구히 울리지 않아 선점 스케줄링이 완전히 멈춰 버립니다.',
    ],
    practiceTask:
      'EECS 482 P2 환경에서 스레드 A가 스레드 B의 종료를 기다리는 B.join() 함수를 설계하세요. (1) B가 아직 실행 중일 때 A가 join()을 호출한 경우와, (2) B가 이미 종료된 뒤 A가 join()을 호출한 경우 모두 안전하게 동작하도록 TCB 필드와 수거(Reaping) 조건을 설계해야 합니다.',
    practiceHint:
      'B가 종료되었더라도 B의 thread 객체가 아직 존재하거나 join()이 나중에 호출될 수 있습니다. B의 스택 메모리는 종료 직후 Reap하되, B의 "완료 상태(done)"를 나타내는 작은 공유 상태 객체(예: std::shared_ptr<ThreadImpl>)는 스레드 본체와 thread 핸들 객체 양쪽이 모두 소멸할 때까지 유지해 보세요.',
    practiceSolution:
      '1) 스레드 메타데이터를 TCB(또는 ThreadImpl)로 분리하고 std::shared_ptr로 참조 카운팅합니다. 내부에 bool finished = false와 대기 큐 queue<TCB*> join_waiters를 둡니다.\n2) A가 B.join()을 호출하면 인터럽트를 끄고 guard를 잡은 뒤, B->finished가 false인 동안 A를 B->join_waiters에 넣고 switch_to_next(false)로 잠듭니다. 이미 B->finished == true라면 대기 없이 즉시 반환합니다.\n3) B가 thread_stub()에서 종료할 때 B->finished = true로 설정하고, B->join_waiters에 대기 중인 모든 스레드를 ready_queue로 옮깁니다.\n4) B의 스택(delete[] B->stack)은 finished_queue를 통해 다음 스레드가 즉시 수거하되, B의 ThreadImpl 객체 자체는 shared_ptr 카운트가 0이 될 때(실행 종료 + 모든 thread 핸들 소멸) 해제되므로 종료 후 호출된 join()도 안전하게 finished == true를 읽을 수 있습니다.',
    quizzes: [
      {
        question: '같은 프로세스 내에 생성된 두 커널 스레드 T1과 T2가 공유하지 않고 각자 독립적으로 소유하는 자원은 무엇인가?',
        options: [
          '동적 할당된 Heap 메모리 영역',
          '전역 변수 및 정적 변수(Data/BSS 섹션)',
          '함수 호출 스택(Stack)과 CPU 레지스터 문맥(PC/SP)',
          '프로세스의 열린 파일 디스크립터 테이블',
        ],
        answerIndex: 2,
        explanation:
          '동일 프로세스 내 스레드들은 주소 공간(Code, Data, Heap)과 파일 디스크립터 테이블을 공유하지만, 독립된 실행 흐름과 지역 변수 유지를 위해 각자의 Stack과 레지스터 문맥(TCB에 저장)을 별도로 가집니다.',
      },
      {
        question: '사용자 프로그램이 디스크에서 파일을 읽기 위해 read() 시스템 콜을 호출할 때, 일반 함수 호출과 하드웨어 수준에서 가장 결정적으로 다른 점은?',
        options: [
          '인자를 레지스터가 아닌 디스크에 저장한다',
          'Trap 명령어를 통해 특권 모드를 커널 모드로 전환하고 IDT에 등록된 핸들러와 커널 스택으로 진입한다',
          '모든 다른 프로세스를 즉시 종료시킨 뒤 실행한다',
          '페이지 테이블을 삭제하고 물리 주소로만 실행한다',
        ],
        answerIndex: 1,
        explanation:
          '시스템 콜은 Trap(syscall/int) 명령을 통해 하드웨어가 특권 비트를 Kernel Mode로 올리고, 사용자 스택 대신 커널 스택으로 전환하며, OS가 미리 설정한 IDT의 지정 핸들러로만 진입하도록 강제합니다.',
      },
      {
        question: '멀티코어 커널 스레드 라이브러리(EECS 482 P2)에서 Ready Queue를 수정하기 위해 스핀락(guard)과 인터럽트 제어를 함께 사용할 때 올바른 획득/해제 순서는?',
        options: [
          'guard 획득 → interrupt_disable → 작업 → guard 해제 → interrupt_enable',
          'interrupt_disable → guard 획득 → 작업 → guard 해제 → interrupt_enable',
          'interrupt_enable → guard 획득 → 작업 → guard 해제 → interrupt_disable',
          'guard 획득 → 작업 → interrupt_disable → guard 해제',
        ],
        answerIndex: 1,
        explanation:
          'guard를 먼저 잡은 상태에서 인터럽트가 발생하면, 같은 코어에서 실행된 인터럽트 핸들러가 이미 자신이 쥐고 있는 guard를 무한 대기하는 Self-Deadlock에 빠집니다. 따라서 항상 인터럽트를 먼저 끈 뒤 guard를 획득해야 합니다.',
      },
      {
        question: '스레드가 실행을 마치고 종료될 때 자기 자신의 스택 메모리를 스스로 delete[] 하지 않고 finished_queue에 넣어 다른 스레드가 수거(Reap)하게 하는 이유는?',
        options: [
          'C++에서는 스레드가 new로 할당한 메모리를 자기 자신이 delete할 수 없기 때문이다',
          '자기 스택을 해제하는 순간 이후의 컨텍스트 스위치 및 함수 실행이 이미 해제된 메모리(Use-After-Free)를 참조해 손상되기 때문이다',
          'finished_queue를 쓰면 타이머 인터럽트가 필요 없어지기 때문이다',
          '운영체제가 힙 메모리를 1시간 뒤에 자동 가비지 컬렉션하기 때문이다',
        ],
        answerIndex: 1,
        explanation:
          '스레드가 종료 코드를 실행하고 다음 스레드로 스위칭하는 순간까지도 CPU의 SP는 해당 스레드의 스택을 가리키고 있으므로, 다른 스레드의 스택으로 완전히 전환된 뒤에야 안전하게 해제할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Processes & Limited Direct Execution (무료 OS 교재)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'cppreference — C++ Thread Support Library 공식 레퍼런스',
        url: 'https://en.cppreference.com/w/cpp/thread/condition_variable',
        type: 'doc',
      },
    ],
  },

  'um-482-2': {
    summary:
      '동시성 프로그래밍의 핵심은 여러 스레드가 임의의 시점에 선점되고 교차 실행(Interleaving)되더라도 프로그램의 공유 불변식(Invariant)이 절대 깨지지 않게 보장하는 것입니다. UMich EECS 482의 P1(멀티스레드 디스크 스케줄러)과 P2(Mutex & CV 구현)는 전적으로 "모니터(Monitor) 패턴 + Mesa 시맨틱" 위에서 설계됩니다. 락 획득과 조건 대기의 원자성, 왜 조건 변수 대기에서 if가 아니라 반드시 while을 써야 하는지, 그리고 signal()과 broadcast()의 차이를 완벽히 체득해야 합니다.',
    sections: [
      {
        heading: '1. 경쟁 상태(Race Condition), 임계 구역과 원자적 하드웨어 명령어',
        body: [
          'C++ 코드 한 줄인 counter++조차 기계어 수준에서는 (1) 메모리에서 레지스터로 로드(Load), (2) 레지스터 값 1 증가(Add), (3) 레지스터 값을 메모리에 저장(Store)의 3단계로 나뉩니다. 두 스레드가 이 세 명령어를 교차 실행하면 둘 다 0을 읽어 각자 1을 저장하는 Lost Update가 발생하며, 이처럼 실행 순서(타이밍)에 따라 결과가 달라지는 결함을 경쟁 상태(Race Condition)라고 합니다.',
          '경쟁 상태를 막기 위해 공유 상태에 접근하는 코드 영역을 임계 구역(Critical Section)으로 묶고 상호 배제(Mutual Exclusion)를 보장해야 합니다. 일반 load/store 명령만으로는 멀티코어에서 완벽한 락을 만들기 어렵기 때문에, 현대 CPU는 캐시 일관성 버스 잠금이나 LL/SC를 이용해 읽기-수정-쓰기를 단일 원자 연산으로 처리하는 Test-and-Set(atomic::exchange)이나 Compare-and-Swap(CAS) 하드웨어 명령어를 제공합니다.',
        ],
        bullets: [
          '원자적 연산(Atomic Operation)은 중단되거나 중간 상태가 다른 코어에 관측되지 않고 전부 실행되거나 전혀 실행되지 않습니다.',
          '데이터 레이스(Data Race): 두 스레드가 동기화 없이 같은 메모리 위치에 동시 접근하며 그중 하나 이상이 쓰기(Write)인 경우(C++에서는 Undefined Behavior).',
          '스핀락(Spinlock)은 while (locked.exchange(true)) {} 형태로 구현되며, 짧은 임계 구역(커널 내부 guard 등)에는 적합하지만 긴 대기 시 CPU 사이클을 100% 낭비합니다.',
          '뮤텍스(Mutex)는 이미 잠긴 락을 만나면 스핀하지 않고 스레드를 Blocked 상태로 만들어 락의 대기 큐(Waiting Queue)에 넣고 CPU를 다른 스레드에 양보합니다.',
        ],
      },
      {
        heading: '2. 모니터(Monitor) 패턴과 조건 변수(Condition Variable)의 원자적 Wait',
        body: [
          '뮤텍스만 있으면 "상호 배제"는 해결되지만, "특정 조건이 만족될 때까지 기다리기(예: 버퍼가 비어 있지 않을 때까지 대기)"를 효율적으로 표현할 수 없습니다. 락을 쥔 채 조건을 루프로 확인하면 다른 스레드가 락을 얻어 조건을 바꿀 수 없어 즉시 데드락이 발생하고, 락을 풀고 루프를 돌면 CPU를 낭비하는 Busy-Waiting이 됩니다.',
          '이 문제를 해결하는 표준 추상화가 모니터(Monitor)입니다. 모니터는 하나의 뮤텍스(공유 상태 보호)와 하나 이상의 조건 변수(Condition Variable, 조건 대기 및 알림)로 구성됩니다. cv.wait(lock)의 가장 중요한 마법은 "현재 보유한 뮤텍스를 해제(unlock)하는 동작"과 "스레드를 CV 대기 큐에 넣고 잠드는(sleep) 동작"이 단 하나의 원자적(Atomic) 단계로 실행된다는 점입니다.',
        ],
        bullets: [
          '만약 unlock()과 sleep()이 원자적이지 않다면, unlock 직후 다른 스레드가 상태를 바꾸고 signal()을 보낸 뒤에야 자신이 sleep에 빠져 영원히 깨어나지 못하는 Lost Wakeup 버그가 발생합니다.',
          'cv.wait(lock)이 깨어나 함수에서 반환될 때는 반드시 해당 뮤텍스(lock)를 다시 획득한 상태임이 보장됩니다.',
          '모니터 설계의 황금률: 공유 상태(State Variable)를 읽거나 쓰는 모든 코드는 반드시 모니터 락 내부에 있어야 하며, 조건 변수 자체는 상태를 저장하지 않는 순수한 "대기 큐"일 뿐입니다.',
          'EECS 482에서는 "락 내부에서 오래 걸리는 디스크 I/O나 네트워크 호출을 수행할 때 다른 스레드가 막히지 않는가"를 항상 점검해야 합니다.',
        ],
      },
      {
        heading: '3. Mesa 시맨틱 vs Hoare 시맨틱: 왜 반드시 while 루프를 써야 하는가',
        body: [
          '조건 변수의 동작 방식에는 Hoare 시맨틱과 Mesa 시맨틱 두 가지 이론적 모델이 있습니다. Hoare 시맨틱에서는 스레드 A가 cv.signal()을 호출하는 즉시 CPU와 락 소유권을 깨어난 스레드 B에게 넘겨주므로, B가 깨어난 시점에는 A가 만들어 둔 조건이 100% 그대로 참임이 보장됩니다. 따라서 이론상 if (!cond) cv.wait(lock)이 동작합니다.',
          '그러나 실제 OS(POSIX pthread, C++ std::condition_variable, Java, 그리고 UMich EECS 482 P2)는 모두 Mesa 시맨틱을 채택합니다. Mesa 시맨틱에서 cv.signal()은 대기 중인 스레드 B를 단순히 Ready Queue로 옮길 뿐이며, signal을 호출한 스레드 A가 계속 락을 쥐고 실행을 이어갑니다. A가 락을 푼 뒤에도 Ready Queue에 있던 제3의 스레드 C가 B보다 먼저 락을 가로채 공유 자원을 소비해 버릴 수 있으므로, B는 락을 재획득한 직후 반드시 while (!cond) 루프로 조건을 재검사해야 합니다.',
        ],
        bullets: [
          'Mesa 시맨틱의 3가지 현실적 이점: (1) signal() 시 즉각적인 컨텍스트 스위치가 불필요해 성능이 높음, (2) 스퓨리어스 웨이크업(Spurious Wakeup)에도 안전함, (3) signal 호출자가 락을 풀기 전 추가 정리 작업을 마칠 수 있음.',
          'Mesa 시맨틱에서 while 루프를 쓰지 않고 if를 쓰면, 두 명의 소비자와 한 명의 생산자 인터리빙에서 빈 버퍼로부터 pop()을 시도해 크래시가 발생합니다.',
          'EECS 482 시험과 프로젝트 코드 리뷰에서 cv.wait()를 if로 감싸는 것은 즉시 감점되는 대표적인 안티패턴입니다.',
        ],
      },
      {
        heading: '4. signal() vs broadcast()와 다중 조건 변수 설계',
        body: [
          '조건이 만족되었을 때 대기 중인 스레드 하나만 깨우는 cv.signal()과 모두 깨우는 cv.broadcast() 중 무엇을 써야 할까요? 가장 흔한 함정은 서로 다른 조건을 기다리는 스레드들이 하나의 CV를 공유할 때 signal()을 쓰는 것입니다. 예를 들어 생산자와 소비자가 같은 CV를 쓰면 소비자가 보낸 signal()이 생산자가 아니라 다른 소비자를 깨워 모두가 잠들어 버리는 교착 상태가 발생합니다.',
          '따라서 (1) 서로 다른 대기 조건마다 별도의 조건 변수(예: not_full CV와 not_empty CV)를 분리하거나, (2) 여러 스레드가 동시에 진행할 수 있는 조건(예: Writer가 끝나고 대기 중인 모든 Reader를 깨울 때) 또는 조건이 스레드별로 다를 때(예: 서로 다른 크기의 메모리를 기다리는 할당기)는 반드시 broadcast()를 사용해야 합니다.',
        ],
        bullets: [
          '단일 CV를 쓰면 broadcast()로 정확성은 맞출 수 있지만 깨어난 스레드들이 조건을 못 맞춰 다시 잠드는 Thundering Herd(불필요한 컨텍스트 스위치) 오버헤드가 커집니다.',
          'EECS 482 P1 디스크 스케줄러에서는 "큐에 자리가 비길 기다리는 요청자(queue_not_full)"와 "큐가 꽉 차거나 활성 요청자가 모두 제출하길 기다리는 서비스 스레드(servicer_cv)"로 CV를 명확히 분리하면 깔끔합니다.',
          '락을 보유한 상태에서 signal()/broadcast()를 호출하는 것이 Mesa 시맨틱에서 안전하며, 특히 EECS 482에서는 CV에 접근할 때 항상 뮤텍스 안에서 호출하는 규율을 권장합니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '조건 변수 시맨틱 및 동기화 대기 방식 비교',
      headers: ['방식', 'signal() 직후 실행 주체', '락 소유권 처리', '대기 조건 검사 구문', 'Spurious Wakeup 안전성', 'EECS 482 / 실무 채택'],
      rows: [
        ['Mesa 시맨틱 (CV)', 'Signaler가 계속 실행', 'Signaler가 유지 후 추후 unlock', '반드시 while (!cond)', '안전 (while이 재검사)', '표준 (C++, pthread, P1/P2)'],
        ['Hoare 시맨틱 (CV)', 'Waiter로 즉시 문맥 전환', 'Signaler → Waiter 즉시 이양', '이론상 if (!cond) 가능', '취약 (재검사 없음)', '이론 모델 (실무 미채택)'],
        ['Busy-Wait 스핀락', '알림 없음 (지속 폴링)', '락 반복 획득/해제', 'while (!cond) 폴링', '해당 없음', '커널 극단기 guard만 허용'],
        ['Semaphore (계수형)', 'V(up) 호출자 계속 실행', '별도 락 없음 (내부 카운터)', '카운터 0이면 블록', '안전 (내부 원자 감소)', '단순 자원 카운팅에만 제한적'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Mesa 시맨틱에서 if (!cond) 사용 시 발생하는 소비자-생산자 버그 인터리빙',
        problem:
          '크기 1짜리 버퍼에서 소비자가 if (count == 0) not_empty.wait(lock); 으로 작성했을 때, 버퍼가 비어 있는 상태에서 소비자 C1, 생산자 P1, 소비자 C2 세 스레드가 어떻게 교차 실행되면 빈 버퍼에서 pop()이 호출되어 프로그램이 망가지는지 단계별로 추적하시오.',
        steps: [
          '1단계 (C1 대기): 버퍼가 비어 있음(count == 0). 소비자 C1이 lock을 잡고 if (count == 0)이 참이므로 not_empty.wait(lock)을 호출해 lock을 원자적으로 풀고 대기 큐에 잠듭니다.',
          '2단계 (P1 생산 및 signal): 생산자 P1이 lock을 잡고 아이템 X를 버퍼에 넣습니다(count = 1). P1은 not_empty.signal()을 호출해 C1을 Ready Queue로 옮긴 뒤 lock.unlock()을 실행합니다.',
          '3단계 (C2의 새치기 — Mesa 시맨틱 핵심): C1이 Ready Queue에서 CPU를 배정받기 전에, 이미 실행 중이던 소비자 C2가 lock.lock()을 먼저 획득합니다!',
          '4단계 (C2의 소비): C2는 count == 1이므로 대기하지 않고 아이템 X를 꺼내갑니다(count = 0). 이후 C2는 lock.unlock()합니다.',
          '5단계 (C1 재개 및 붕괴): 이제 C1이 CPU를 받아 wait() 내부에서 lock을 재획득하고 리턴합니다. if문을 썼기 때문에 count를 다시 확인하지 않고 곧바로 buffer.pop()을 호출해 비어 있는 버퍼에서 언더플로 크래시가 발생합니다!',
        ],
        answer:
          'Mesa 시맨틱에서는 signal()과 깨어난 스레드의 락 재획득 사이에 제3의 스레드(C2)가 개입해 조건을 무효화할 수 있으므로, 반드시 while (count == 0) not_empty.wait(lock); 을 써서 C1이 다시 잠들도록 해야 합니다.',
      },
      {
        title: '예제 2: EECS 482 P1 디스크 스케줄러 서비스 스레드의 대기 조건 불변식 도출',
        problem:
          'EECS 482 P1 디스크 스케줄러에는 최대 큐 용량 max_disk_queue, 현재 살아 있는 요청자 수 alive_requesters, 현재 큐에 쌓인 요청 수 queue.size()가 있다. 각 요청자는 동시에 최대 1개의 미처리 요청만 큐에 넣을 수 있다. 서비스 스레드가 디스크 요청 하나를 꺼내 SSTF(최단 탐색 시간)로 처리하기 전에 기다려야 하는 정확한 while 조건식을 도출하시오.',
        steps: [
          '1단계 (진행 가능 조건 정의): 서비스 스레드는 가능한 한 많은 요청이 모였을 때 가장 가까운 트랙을 고르는 것이 목적이므로, 큐가 가득 찼을 때(queue.size() == max_disk_queue) 서비스할 수 있습니다.',
          '2단계 (경계 조건 분석 — 남은 요청자 감소): 후반부에 요청자들이 작업을 마치고 종료하여 alive_requesters < max_disk_queue가 되면, 각 요청자는 최대 1개씩만 요청을 낼 수 있으므로 큐는 절대 max_disk_queue까지 찰 수 없습니다!',
          '3단계 (통합 진행 조건): 따라서 서비스 스레드가 디스크 요청을 처리할 수 있는 시점은 큐 크기가 min(max_disk_queue, alive_requesters)에 도달하고, 동시에 처리할 요청이 최소 1개 이상 있을 때입니다.',
          '4단계 (while 대기 조건 부정): 진행 가능 조건을 부정하면 대기 조건이 됩니다. 즉, alive_requesters > 0이면서 queue.size() < min(max_disk_queue, alive_requesters)인 동안 servicer_cv.wait(lock)을 호출해야 합니다.',
          '5단계 (종료 및 깨우기 불변식 검증): 마지막 요청자가 종료해 alive_requesters가 0이 되거나 감소할 때도 min(...) 값이 줄어들어 서비스 스레드가 즉시 진행/종료할 수 있도록 반드시 servicer_cv.signal()을 호출해야 데드락이 발생하지 않습니다.',
        ],
        answer:
          '대기 조건은 while (alive_requesters > 0 && queue.size() < std::min(max_disk_queue, alive_requesters)) servicer_cv.wait(lock); 이며, 요청 제출 시뿐만 아니라 요청자 스레드 종료(alive_requesters--) 시에도 반드시 servicer_cv.signal()을 호출해야 합니다.',
      },
    ],
    codeExample: {
      title: 'C++ 모니터 패턴: Writer 기아를 방지하는 공정한 Reader-Writer Lock',
      language: 'cpp',
      code: `#include <mutex>
#include <condition_variable>

class FairRWLock {
    std::mutex mtx;
    std::condition_variable reader_cv, writer_cv;
    int active_readers = 0, active_writers = 0, waiting_writers = 0;

public:
    void lock_read() {
        std::unique_lock<std::mutex> lock(mtx);
        // 실행 중이거나 대기 중인 Writer가 있으면 신규 Reader 양보 (기아 방지)
        while (active_writers > 0 || waiting_writers > 0) {
            reader_cv.wait(lock);
        }
        ++active_readers;
    }

    void unlock_read() {
        std::unique_lock<std::mutex> lock(mtx);
        --active_readers;
        if (active_readers == 0 && waiting_writers > 0) {
            writer_cv.notify_one();     // 마지막 Reader가 대기 Writer 깨움
        }
    }

    void lock_write() {
        std::unique_lock<std::mutex> lock(mtx);
        ++waiting_writers;
        while (active_readers > 0 || active_writers > 0) {
            writer_cv.wait(lock);
        }
        --waiting_writers;
        ++active_writers;
    }

    void unlock_write() {
        std::unique_lock<std::mutex> lock(mtx);
        --active_writers;
        if (waiting_writers > 0) writer_cv.notify_one(); // 대기 Writer 우선
        else                     reader_cv.notify_all(); // 대기 Reader 전원 입장
    }
};`,
      walkthrough: [
        '모든 공유 상태 변수(active_readers, active_writers, waiting_writers)는 std::unique_lock<std::mutex> 내부에서만 읽고 수정하여 데이터 레이스를 원천 차단합니다.',
        'lock_read()와 lock_write() 모두 Mesa 시맨틱을 준수해 반드시 while 루프로 대기 조건을 재검사합니다.',
        'waiting_writers > 0 조건을 lock_read()에 포함함으로써, Reader들이 끊임없이 들어와도 Writer가 영원히 굶는 기아(Starvation) 현상을 방지합니다.',
        'reader_cv와 writer_cv를 분리해 불필요한 스레드가 깨어나는 것을 막았으며, Writer 종료 시 대기 Writer가 없으면 reader_cv.notify_all()(broadcast)로 모든 대기 Reader가 동시에 병렬 읽기하도록 깨웁니다.',
        '불변식(Invariant): 어떤 순간에도 (active_writers == 0 || active_writers == 1)이며, active_writers == 1이면 반드시 active_readers == 0이 성립합니다.',
      ],
    },
    pitfalls: [
      '조건 변수 대기 시 while 대신 if를 쓰는 것은 EECS 482에서 가장 흔한 오답입니다. Mesa 시맨틱과 Spurious Wakeup 하에서는 깨어난 직후 조건이 거짓일 수 있습니다.',
      '뮤텍스 A와 뮤텍스 B를 동시에 잡은 상태에서 cv.wait(lockA)를 호출하면, lockA는 풀리지만 lockB는 쥔 채로 잠들어 다른 스레드가 lockB를 얻지 못하는 치명적 교착 상태가 발생합니다.',
      '락을 잡지 않고 공유 변수(예: if (!done) { lock(); ... })를 먼저 읽는 Double-Checked Locking 실수는 컴파일러/CPU 명령어 재배치와 데이터 레이스로 인해 정의되지 않은 동작(UB)을 일으킵니다.',
      'P1 디스크 스케줄러에서 마지막 요청자가 종료할 때 servicer_cv.signal()을 빼먹어, 서비스 스레드가 max_disk_queue가 채워지길 영원히 기다리며 hang이 걸리는 경우가 매우 흔합니다.',
    ],
    practiceTask:
      '정수 용량 N을 갖는 Bounded Buffer(생산자-소비자 큐)를 C++ 모니터 패턴으로 작성하되, 생산자가 여러 개이고 소비자가 여러 개인 환경에서 (1) 두 개의 조건 변수(not_full, not_empty)를 사용하고, (2) 큐가 비거나 가득 찬 경계에서 Lost Wakeup이나 불필요한 broadcast가 발생하지 않도록 구현하세요.',
    practiceHint:
      'produce(item)에서는 while (buf.size() == capacity) not_full.wait(lock); 후 아이템을 넣고 not_empty.notify_one()을 호출합니다. consume()은 대칭적으로 while (buf.empty()) not_empty.wait(lock); 후 아이템을 꺼내고 not_full.notify_one()을 호출하세요.',
    practiceSolution:
      'class BoundedBuffer {\n  std::mutex mtx;\n  std::condition_variable not_full, not_empty;\n  std::queue<int> q;\n  const size_t cap;\npublic:\n  explicit BoundedBuffer(size_t c) : cap(c) {}\n  void produce(int x) {\n    std::unique_lock<std::mutex> lk(mtx);\n    while (q.size() == cap) not_full.wait(lk);\n    q.push(x);\n    not_empty.notify_one();\n  }\n  int consume() {\n    std::unique_lock<std::mutex> lk(mtx);\n    while (q.empty()) not_empty.wait(lk);\n    int x = q.front(); q.pop();\n    not_full.notify_one();\n    return x;\n  }\n};\n핵심: 생산자와 소비자가 서로 다른 CV를 쓰므로 notify_one()만으로 정확한 대상 군집의 스레드를 깨울 수 있으며, while 루프가 Mesa 시맨틱의 경쟁 인터리빙을 완벽히 방어합니다.',
    quizzes: [
      {
        question: 'Mesa 시맨틱 조건 변수에서 cv.wait(lock)을 호출할 때 if가 아니라 반드시 while 루프로 조건을 감싸야 하는 근본적인 이유는?',
        options: [
          'C++ 컴파일러가 if 문 안에서 wait() 호출을 문법 에러로 막기 때문이다',
          'signal() 직후 깨어난 스레드가 락을 재획득하기 전에 다른 스레드가 먼저 락을 얻어 조건을 다시 거짓으로 바꿀 수 있기 때문이다',
          'cv.wait(lock)이 리턴할 때 뮤텍스가 해제된 상태로 돌아오기 때문이다',
          'while을 써야만 signal()이 모든 스레드를 동시에 깨울 수 있기 때문이다',
        ],
        answerIndex: 1,
        explanation:
          'Mesa 시맨틱에서는 signal()이 대기 스레드를 Ready Queue로 옮길 뿐 즉시 락과 CPU를 넘기지 않습니다. 따라서 깨어난 스레드가 락을 다시 잡을 때까지 제3의 스레드가 조건을 무효화할 수 있어 while 재검사가 필수입니다.',
      },
      {
        question: 'cv.wait(lock) 내부에서 "락 해제(unlock)"와 "대기 큐 진입 후 수면(sleep)"이 원자적으로 결합되어 있지 않다면 어떤 버그가 발생하는가?',
        options: [
          '스택 오버플로(Stack Overflow)',
          '해제와 수면 사이에 다른 스레드가 조건을 충족하고 signal()을 보내버려 영원히 잠드는 Lost Wakeup',
          '컴파일 타임 데드락',
          'CPU 캐시 크기 축소',
        ],
        answerIndex: 1,
        explanation:
          'unlock 직후 스레드가 선점되어 다른 스레드가 상태를 바꾸고 signal()을 호출한 뒤, 원래 스레드가 뒤늦게 sleep하면 그 signal을 놓쳐 영구 대기(Lost Wakeup)에 빠집니다.',
      },
      {
        question: '단일 조건 변수(CV) 하나에 "버퍼가 비지 않기를 기다리는 소비자"와 "버퍼가 차지 않기를 기다리는 생산자"가 함께 대기 중일 때, notify_one()(signal)을 쓰면 어떤 문제가 생길 수 있는가?',
        options: [
          '항상 성능이 2배 빨라진다',
          '소비자가 아이템을 꺼낸 뒤 보낸 signal이 생산자가 아니라 다른 소비자를 깨워 모든 스레드가 잠드는 교착 상태가 발생할 수 있다',
          '뮤텍스가 자동으로 두 개로 복제된다',
          '아무 문제 없이 완벽히 동작한다',
        ],
        answerIndex: 1,
        explanation:
          '서로 다른 조건을 기다리는 스레드가 같은 CV를 공유할 때 signal()을 쓰면 잘못된 역할의 스레드가 깨어나 조건 불충족으로 다시 잠들면서 신호가 소실되어 데드락에 빠질 수 있습니다. CV를 분리하거나 broadcast()를 써야 합니다.',
      },
      {
        question: '스레드 T가 두 개의 뮤텍스 L1, L2를 모두 잠근 상태에서 cv.wait(L1)을 호출했다. 이때 가장 발생하기 쉬운 위험은?',
        options: [
          'L1과 L2가 모두 원자적으로 해제되어 안전하다',
          'L1만 해제되고 L2는 보유한 채 잠들기 때문에, L2를 필요로 하는 다른 스레드가 조건을 바꿔줄 수 없어 데드락이 발생한다',
          'L2가 자동으로 스핀락으로 변환된다',
          'T가 즉시 종료된다',
        ],
        answerIndex: 1,
        explanation:
          'cv.wait(L1)은 인자로 전달된 L1만 해제하므로 L2를 쥔 채(Hold and Wait) 잠들게 됩니다. 만약 신호를 보내줄 스레드가 L2를 필요로 한다면 영구 교착 상태에 빠집니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Concurrency: Locks & Condition Variables (무료 교재)',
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
      '멀티스레드 시스템이 커지면 두 가지 시스템 차원의 난제인 "교착 상태(Deadlock)"와 "CPU 스케줄링(공정성 vs 응답성 vs 처리량)"에 직면합니다. UMich EECS 482에서는 P2의 다중 락과 P4 파일 서버의 계층적 inode 락(Hand-over-hand locking)에서 순환 대기를 원천 봉쇄해야 하며, 시험에서는 Banker 알고리즘 안전성 판정과 FIFO·STCF·Round Robin·MLFQ의 평균 반환/응답 시간 정량 분석이 핵심으로 출제됩니다.',
    sections: [
      {
        heading: '1. 교착 상태(Deadlock)의 4가지 필요조건과 자원 할당 그래프',
        body: [
          '교착 상태란 둘 이상의 스레드가 서로 상대방이 점유한 자원이 해제되기를 영원히 기다리며 어느 누구도 앞으로 나아가지 못하는 상태를 말합니다. Coffman의 정리에 따르면 교착 상태는 다음 네 가지 조건이 "동시에 모두" 성립할 때만 발생할 수 있습니다: 상호 배제(Mutual Exclusion), 점유와 대기(Hold and Wait), 비선점(No Preemption), 그리고 순환 대기(Circular Wait).',
          '이를 시각화하는 도구가 자원 할당 그래프(Resource Allocation Graph, RAG)입니다. 스레드 T에서 자원 R로 향하는 간선(T → R)은 요청(Request)을, 자원 R에서 스레드 T로 향하는 간선(R → T)은 점유(Assignment)를 나타냅니다. 각 자원 유형의 인스턴스가 단 1개뿐이라면 RAG의 사이클(Cycle) 존재는 교착 상태의 필요충분조건이 되며, 다중 인스턴스 자원에서는 사이클이 필요조건(충분조건은 아님)이 됩니다.',
        ],
        bullets: [
          '상호 배제(Mutual Exclusion): 자원을 한 번에 한 스레드만 독점 사용할 수 있어야 합니다.',
          '점유와 대기(Hold and Wait): 이미 최소 하나의 자원을 쥔 상태에서 추가 자원을 기다려야 합니다.',
          '비선점(No Preemption): 다른 스레드가 보유한 자원을 강제로 빼앗을 수 없어야 합니다.',
          '순환 대기(Circular Wait): T1 → T2 → ... → Tn → T1 형태의 닫힌 대기 고리가 형성되어야 합니다.',
          '교착 상태 vs 라이브락(Livelock): 데드락은 스레드들이 Blocked 상태로 멈춰 있지만, 라이브락은 서로 양보(try_lock 실패 후 재시도)를 반복하며 CPU만 소모하고 진행하지 못합니다.',
        ],
      },
      {
        heading: '2. 교착 상태 대응 3대 전략: 예방, 회피(Banker), 탐지·복구',
        body: [
          '교착 상태를 다루는 가장 실용적이고 강력한 전략은 4가지 필요조건 중 하나를 구조적으로 깨뜨리는 예방(Prevention)입니다. 특히 실무와 EECS 482 프로젝트에서 가장 널리 쓰이는 기법은 모든 락에 전역적 전체 순서(Total Ordering)를 부여하고 반드시 오름차순으로만 획득하게 강제해 "순환 대기"를 원천 봉쇄하는 락 순서화(Lock Ordering)입니다.',
          '회피(Avoidance)의 대표 알고리즘인 다익스트라의 은행원 알고리즘(Banker\'s Algorithm)은 각 프로세스의 최대 자원 요구량(Max)을 미리 안다는 가정하에, 자원 할당 요청이 들어올 때마다 "이 요청을 들어준 뒤에도 모든 프로세스가 순서대로 작업을 마칠 수 있는 안전 순서(Safe Sequence)가 존재하는가?"를 시뮬레이션해 불안전 상태(Unsafe State)로의 전이를 거부합니다.',
        ],
        bullets: [
          '락 순서화(Lock Ordering): 두 계좌(또는 두 inode)의 락을 동시에 잡아야 할 때 메모리 주소나 ID가 작은 락부터 항상 먼저 잡으면 순환 대기가 수학적으로 불가능해집니다.',
          'Hold-and-Wait 제거: 필요한 모든 락을 전역 메타 락 아래에서 한꺼번에 원자적으로 잡거나, try_lock 실패 시 보유 락을 모두 풀고 백오프(Backoff)합니다.',
          'Banker 알고리즘 핵심 공식: Need[i] = Max[i] - Allocation[i]. 현재 Work >= Need[i]인 프로세스 i를 찾아 실행 완료 후 Work += Allocation[i]를 반복해 전원이 끝나면 Safe State입니다.',
          '주의: 불안전 상태(Unsafe State)라고 해서 반드시 즉시 교착 상태인 것은 아니지만, 최악의 요청 순서가 오면 교착 상태를 피할 수 없는 위험 영역입니다.',
        ],
      },
      {
        heading: '3. CPU 스케줄링 지표와 기본 정책 (FIFO, SJF, STCF, Round Robin)',
        body: [
          'CPU 스케줄러의 성능은 상호 충돌하는 두 핵심 지표로 평가됩니다. 반환 시간(Turnaround Time = 완료 시각 - 도착 시각)은 작업 전체를 끝내는 효율성 지표이고, 응답 시간(Response Time = 최초 실행 시각 - 도착 시각)은 대화형 사용자가 시스템의 반응성을 체감하는 지표입니다.',
          'FIFO(FCFS)는 단순하지만 긴 작업 하나가 뒤에 온 짧은 작업들을 전부 막아버리는 호위 효과(Convoy Effect)로 평균 반환 시간이 급격히 악화됩니다. SJF(Shortest Job First)와 선점형 버전인 STCF(Shortest Time-to-Completion First)는 평균 반환 시간을 수학적으로 최소화하지만, 실행 시간을 미리 알아야 하고 긴 작업의 기아(Starvation)와 응답 시간 저하 문제가 있습니다. 반면 Round Robin(RR)은 짧은 타임 퀀텀 q마다 작업을 순환 선점시켜 응답 시간을 극적으로 줄이지만, 반환 시간은 길어지고 q가 너무 작으면 컨텍스트 스위치 오버헤드가 폭증합니다.',
        ],
        bullets: [
          'Turnaround Time = T_completion - T_arrival (배치/처리량 중심 지표).',
          'Response Time = T_firstrun - T_arrival (대화형/지연 시간 중심 지표).',
          'STCF(선점형 SJF): 새 작업이 도착할 때마다 남은 실행 시간이 가장 짧은 작업에 CPU를 배정하여 평균 Turnaround Time의 이론적 최적치를 달성합니다.',
          'Round Robin 트레이드오프: 타임 퀀텀 q가 작을수록 응답 시간은 좋아지지만 문맥 전환 비용 비율이 커지고, q가 무한히 커지면 FIFO와 동일해집니다.',
        ],
      },
      {
        heading: '4. 다단계 피드백 큐(MLFQ)와 우선순위 역전(Priority Inversion)',
        body: [
          '실제 OS는 작업의 미래 실행 시간을 미리 알 수 없습니다. 다단계 피드백 큐(MLFQ, Multi-Level Feedback Queue)는 "과거의 행동으로 미래를 예측"하여 STCF의 짧은 반환 시간과 RR의 빠른 응답 시간을 동시에 추구합니다. 새 작업은 최상위 우선순위 큐에서 시작하며, 주어진 타임 슬라이스를 CPU 연산으로 다 소진하면 CPU-bound 작업으로 간주해 하위 큐로 강등시키고, 타임 슬라이스 전에 I/O로 CPU를 자발적으로 반납하면 대화형(I/O-bound) 작업으로 보아 높은 우선순위를 유지합니다.',
          '하지만 기본 MLFQ에는 (1) 긴 작업이 영원히 실행되지 못하는 기아(Starvation), (2) CPU 작업이 타임 슬라이스 직전에 짧은 I/O를 끼워 넣어 최상위 큐에 머무는 게이밍 공격(Gaming), (3) 작업의 성격 변화(CPU→I/O) 대응 실패라는 세 가지 약점이 있습니다. 이를 해결하기 위해 주기적 우선순위 부스트(Priority Boost)와 레벨별 누적 시간 회계(Accounting)를 도입합니다.',
        ],
        bullets: [
          'MLFQ 규칙 1~4: 높은 우선순위 큐 우선 실행, 동일 큐 내 Round Robin, 신규 작업은 최상위 큐 배치, 한 레벨에서 할당된 총 시간(allotment)을 다 쓰면 강등(게이밍 차단).',
          'MLFQ 규칙 5 (Priority Boost): 일정 주기 S마다 시스템의 모든 작업을 최상위 큐로 올려 기아를 방지하고 성격이 바뀐 작업을 구제합니다.',
          '우선순위 역전(Priority Inversion): 낮은 우선순위 스레드 L이 뮤텍스를 쥔 상태에서 중간 우선순위 스레드 M이 L을 선점하면, L의 뮤텍스를 기다리는 최고 우선순위 스레드 H가 무한정 밀리는 현상입니다.',
          '우선순위 상속(Priority Inheritance): H가 L이 보유한 락을 기다릴 때 L의 우선순위를 임시로 H 수준으로 끌어올려 M의 방해 없이 락을 빨리 반납하게 합니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '주요 CPU 스케줄링 알고리즘 정밀 비교',
      headers: ['알고리즘', '선점 여부', '평균 반환 시간', '평균 응답 시간', '기아(Starvation)', '미래 실행시간 필요', '핵심 특성 및 약점'],
      rows: [
        ['FIFO (FCFS)', '비선점', '나쁨 (Convoy Effect)', '매우 나쁨', '없음', '불필요', '긴 작업 하나가 뒤의 짧은 작업 전체를 지연'],
        ['SJF', '비선점', '동시 도착 시 최적', '나쁨', '발생 가능', '필요', '이미 실행 중인 긴 작업을 선점하지 못함'],
        ['STCF (SRTF)', '선점', '이론적 최적', '보통~좋음', '발생 가능', '필요', '남은 시간 최단 작업 선택, 긴 작업 기아 위험'],
        ['Round Robin (RR)', '선점', '나쁨 (작업이 같이 늦어짐)', '매우 좋음', '없음', '불필요', '타임 퀀텀 q 선정이 문맥 전환 오버헤드 결정'],
        ['MLFQ (Boost 포함)', '선점', '매우 좋음 (STCF 근사)', '매우 좋음', '없음 (Boost)', '불필요', '과거 I/O 패턴으로 자동 분류, 튜닝 파라미터 다수'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Banker 알고리즘 안전 상태(Safe State) 및 요청 승인 판정',
        problem:
          '시스템에 3종류의 자원 (A, B, C)이 있고 현재 가용 자원 Available = (3, 3, 2)이다. 4개 프로세스 P0~P3의 현재 Allocation과 Max가 다음과 같을 때, (1) 현재 상태가 Safe State인지 안전 순서(Safe Sequence)를 구하고, (2) P1이 (1, 0, 2)를 추가 요청하면 즉시 승인해도 안전한지 판정하시오.\n- P0: Alloc=(0,1,0), Max=(7,5,3)\n- P1: Alloc=(2,0,0), Max=(3,2,2)\n- P2: Alloc=(3,0,2), Max=(9,0,2)\n- P3: Alloc=(2,1,1), Max=(2,2,2)',
        steps: [
          '1단계 (Need 행렬 계산 — Need = Max - Alloc): P0=(7,4,3), P1=(1,2,2), P2=(6,0,0), P3=(0,1,1)입니다.',
          '2단계 (현재 상태 안전 순서 탐색 — 초기 Work = (3,3,2)): Need <= Work인 프로세스를 찾습니다. P1(1,2,2) <= (3,3,2)이므로 P1 실행 완료 → Work = (3,3,2) + (2,0,0) = (5,3,2).',
          '3단계 (나머지 프로세스 완료): P3(0,1,1) <= (5,3,2) → P3 완료 → Work = (5,3,2) + (2,1,1) = (7,4,3). 이제 P0(7,4,3) <= (7,4,3) → P0 완료 → Work = (7,5,3). 마지막으로 P2(6,0,0) <= (7,5,3) → P2 완료 → Work = (10,5,5). 안전 순서 <P1, P3, P0, P2> 존재하므로 Safe!',
          '4단계 (P1의 요청 Request=(1,0,2) 가상 할당): Request(1,0,2) <= Need[P1](1,2,2)이고 Request <= Available(3,3,2)이므로 가상 반영합니다. 새 Available=(2,3,0), P1: Alloc=(3,0,2), Need=(0,2,0).',
          '5단계 (가상 상태 안전성 재검증): Work=(2,3,0)으로 시작 → P1의 Need(0,2,0) <= (2,3,0) 완료 → Work=(5,3,2) → P3(0,1,1) 완료 → Work=(7,4,3) → P0(7,4,3) 완료 → Work=(7,5,3) → P2(6,0,0) 완료! 여전히 안전 순서 <P1, P3, P0, P2>가 존재합니다.',
        ],
        answer:
          '(1) 현재 상태는 안전 순서 <P1, P3, P0, P2>가 존재하는 Safe State입니다. (2) P1의 (1, 0, 2) 추가 요청을 반영해도 <P1, P3, P0, P2>가 성립하므로 즉시 승인할 수 있습니다.',
      },
      {
        title: '예제 2: FIFO, STCF, Round Robin(q=2) 평균 반환 시간 & 응답 시간 정량 비교',
        problem:
          '세 작업 A(도착 0, 실행 8), B(도착 1, 실행 4), C(도착 2, 실행 2)가 주어졌다. FIFO, STCF(선점형 SJF), Round Robin(타임 퀀텀 q=2, 동시 시점 시 신규 도착 작업이 선점된 작업보다 먼저 Ready Queue 진입) 각각의 평균 반환 시간(Turnaround)과 평균 응답 시간(Response)을 정확히 계산하시오.',
        steps: [
          '1단계 (FIFO 추적): A가 [0, 8], B가 [8, 12], C가 [12, 14]에 실행됩니다. Turnaround: A=8-0=8, B=12-1=11, C=14-2=12 (평균 31/3 ≈ 10.33). Response: A=0-0=0, B=8-1=7, C=12-2=10 (평균 17/3 ≈ 5.67).',
          '2단계 (STCF 추적): t=0에 A 시작(남음 8). t=1에 B(4) 도착 > A(7) 선점, B 실행. t=2에 C(2) 도착 > B(3) 선점, C가 [2, 4] 실행 후 완료. t=4에 B(3)가 [4, 7] 실행 후 완료. t=7에 A(7)가 [7, 14] 실행 후 완료.',
          '3단계 (STCF 지표 계산): Turnaround: A=14-0=14, B=7-1=6, C=4-2=2 (평균 22/3 ≈ 7.33 — 최저!). Response: A=0-0=0, B=1-1=0, C=2-2=0 (평균 0.00).',
          '4단계 (Round Robin q=2 추적): [0,2] A 실행(남음 6, 큐: B, C, A) → [2,4] B 실행(남음 2, 큐: C, A, B) → [4,6] C 실행 완료(큐: A, B) → [6,8] A 실행(남음 4, 큐: B, A) → [8,10] B 실행 완료(큐: A) → [10,14] A 실행 완료.',
          '5단계 (Round Robin 지표 계산): Turnaround: A=14-0=14, B=10-1=9, C=6-2=4 (평균 27/3 = 9.00). Response: A=0-0=0, B=2-1=1, C=4-2=2 (평균 3/3 = 1.00).',
        ],
        answer:
          'FIFO(평균 반환 10.33 / 응답 5.67), STCF(평균 반환 7.33 / 응답 0.00), Round Robin q=2(평균 반환 9.00 / 응답 1.00)입니다. STCF가 평균 반환 시간을 최소화하며, 미래 실행 시간을 모르는 현실에서는 RR이 FIFO 대비 응답 시간을 크게 단축합니다.',
      },
    ],
    codeExample: {
      title: 'C++ Lock Ordering을 통한 순환 대기 원천 차단 (메모리 주소 기반 전역 순서)',
      language: 'cpp',
      code: `#include <mutex>
#include <stdexcept>
#include <cstdint>

struct Account {
    int id;
    int balance;
    std::mutex mtx;
};

// 잘못된 구현: transfer(A, B)와 transfer(B, A)가 동시에 돌면 AB-BA Deadlock!
// 올바른 구현: 락 객체의 고유 주소(또는 id) 오름차순으로 전역 순서를 강제
void safe_transfer(Account& from, Account& to, int amount) {
    if (&from == &to) {
        return;  // 동일 락 재획득(Self-Deadlock) 방지 필수!
    }

    // 1. 전역 순서 결정: 항상 주소가 작은 뮤텍스를 first로 지정
    Account* first  = (&from < &to) ? &from : &to;
    Account* second = (&from < &to) ? &to   : &from;

    // 2. 결정된 전역 순서대로만 획득 → 순환 대기(Circular Wait) 수학적 불가
    std::unique_lock<std::mutex> lock1(first->mtx);
    std::unique_lock<std::mutex> lock2(second->mtx);

    if (from.balance < amount) {
        throw std::runtime_error("Insufficient funds");
    }
    from.balance -= amount;
    to.balance += amount;
    // 3. RAII 소멸자가 예외 발생 시에도 역순(lock2 → lock1)으로 안전 해제
}

// C++17 표준 대안: std::scoped_lock은 내부적으로 데드락 회피 알고리즘 사용
void modern_safe_transfer(Account& from, Account& to, int amount) {
    if (&from == &to) return;
    std::scoped_lock lock(from.mtx, to.mtx);
    if (from.balance >= amount) {
        from.balance -= amount;
        to.balance += amount;
    }
}`,
      walkthrough: [
        '&from == &to 검사를 빼먹으면 같은 계좌로 이체할 때 비재귀 std::mutex를 두 번 잠가 즉시 Self-Deadlock에 걸립니다.',
        '&from < &to 비교로 두 스레드가 transfer(A, B)와 transfer(B, A)를 동시에 호출하더라도 둘 다 반드시 A.mtx → B.mtx 순으로만 획득하게 됩니다.',
        '순환 대기가 성립하려면 락 순서가 증가하다가 다시 감소하는 간선이 존재해야 하는데, 모든 스레드가 오름차순만 따르므로 사이클이 수학적으로 불가능합니다.',
        'std::unique_lock(RAII)을 사용하므로 잔액 부족 예외가 던져져도 두 락이 누수 없이 자동으로 해제됩니다.',
        'EECS 482 P4 네트워크 파일 서버에서는 디렉터리 트리의 루트 → 자식 방향(Top-down)을 전역 순서로 삼아 Hand-over-hand locking을 수행함으로써 교착 상태를 원천 예방합니다.',
      ],
    },
    pitfalls: [
      '자원 할당 그래프(RAG)에 사이클이 있다고 무조건 교착 상태라고 단정하면 안 됩니다. 자원 유형당 인스턴스가 2개 이상(Multi-instance)인 경우에는 사이클이 있어도 다른 프로세스가 자원을 반납해 풀릴 수 있습니다.',
      'Banker 알고리즘에서 Unsafe State는 "이미 교착 상태에 빠진 상태"가 아니라 "향후 최악의 요청 시 교착 상태를 피할 수 없는 상태"입니다.',
      'MLFQ에서 타임 슬라이스를 다 쓰기 직전(예: 99% 시점)에 매번 짧은 I/O를 발행해 우선순위를 유지하는 게이밍 공격을 막으려면, 단일 버스트가 아니라 해당 레벨에서 사용한 "총 누적 CPU 시간"을 회계해야 합니다.',
      'Round Robin에서 응답 시간을 줄이겠다고 타임 퀀텀을 컨텍스트 스위치 비용과 비슷한 수준(예: 10μs)으로 줄이면 CPU 시간의 절반 이상을 문맥 전환에 낭비해 전체 시스템 처리량이 붕괴합니다.',
    ],
    practiceTask:
      '5명의 철학자가 원탁에 앉아 양옆의 포크 2개를 모두 집어야 식사할 수 있는 식사하는 철학자 문제(Dining Philosophers)에서, 모든 철학자가 왼쪽 포크를 먼저 집을 때 발생하는 교착 상태를 (1) Lock Ordering으로 해결하는 방법과 (2) 자원 제한(최대 4명 입장 세마포어/모니터)으로 해결하는 방법을 각각 설명하고 어떤 Coffman 조건을 깨뜨리는지 명시하세요.',
    practiceHint:
      '포크에 0~4번 번호를 붙였을 때 4번 철학자(포크 4와 0 공유)가 어느 포크를 먼저 집어야 순환이 깨지는지 생각해 보세요. 최대 4명 입장 제한은 비둘기집 원리로 최소 1명이 두 포크를 확보할 수 있게 합니다.',
    practiceSolution:
      '1) Lock Ordering (순환 대기 조건 제거): 포크에 0~4 번호를 부여하고 모든 철학자가 min(left, right) 포크를 먼저 잡게 합니다. 0~3번 철학자는 왼쪽(작은 번호)을 먼저 잡지만, 4번 철학자는 포크 4와 0 중 0번을 먼저 잡으므로 모든 락 획득 방향이 오름차순이 되어 사이클이 불가능합니다.\n2) 최대 4명 동시 착석 제한 (순환 대기/점유 대기 완화): 모니터 카운터로 최대 4명의 철학자만 포크 집기 시도를 허용하면, 포크는 5개이고 시도자는 최대 4명이므로 비둘기집 원리에 의해 최소 1명의 철학자는 반드시 양쪽 포크를 모두 확보하고 식사를 마쳐 포크를 반납할 수 있습니다.',
    quizzes: [
      {
        question: '모든 스레드가 두 개 이상의 뮤텍스를 잠글 때 반드시 뮤텍스 메모리 주소의 오름차순으로만 획득하도록 강제하면, Coffman의 교착 상태 4대 필요조건 중 어떤 조건이 깨지는가?',
        options: [
          '상호 배제 (Mutual Exclusion)',
          '비선점 (No Preemption)',
          '순환 대기 (Circular Wait)',
          '점유와 대기 (Hold and Wait)',
        ],
        answerIndex: 2,
        explanation:
          '모든 락 획득이 전역적 전체 순서(Total Order)의 오름차순으로만 일어나면 L_1 < L_2 < ... < L_k < L_1 같은 닫힌 순환 고리가 수학적으로 형성될 수 없으므로 순환 대기 조건이 깨집니다.',
      },
      {
        question: '실행 시간이 긴 작업 A(100ms)가 t=0에 도착하고, 직후 t=1에 짧은 작업 B(2ms), C(2ms)가 도착했을 때 FIFO 스케줄링에서 B와 C의 대기 시간이 비정상적으로 길어지는 현상을 무엇이라 하는가?',
        options: [
          '우선순위 역전 (Priority Inversion)',
          '호위 효과 (Convoy Effect)',
          '스래싱 (Thrashing)',
          '스퓨리어스 웨이크업 (Spurious Wakeup)',
        ],
        answerIndex: 1,
        explanation:
          '비선점 FIFO 스케줄링에서 CPU를 오래 점유하는 무거운 작업 뒤에 가벼운 작업들이 줄줄이 막혀 평균 반환/응답 시간이 급격히 악화되는 현상을 Convoy Effect라고 합니다.',
      },
      {
        question: 'MLFQ(다단계 피드백 큐)에서 주기적으로 모든 작업을 최상위 우선순위 큐로 올리는 Priority Boost(규칙 5)를 도입하는 주된 이유 두 가지는?',
        options: [
          '컨텍스트 스위치를 없애고 멀티코어를 단일 코어로 통합하기 위해',
          '하위 큐의 긴 작업이 영원히 실행되지 못하는 기아(Starvation)를 방지하고, CPU-bound에서 I/O-bound로 성격이 바뀐 작업을 구제하기 위해',
          'Round Robin을 FIFO로 전환하기 위해',
          '작업의 미래 실행 시간을 컴파일 타임에 정확히 예측하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '대화형 작업이 계속 유입되면 하위 큐 작업이 기아에 빠질 수 있고, 기존 CPU 작업이 대화형 단계로 전환되어도 하위 큐에 갇혀 있을 수 있으므로 주기적 Priority Boost가 이 두 문제를 동시에 해결합니다.',
      },
      {
        question: '낮은 우선순위 스레드 L이 뮤텍스 M을 보유 중이고, 최고 우선순위 스레드 H가 M을 기다리며 블록되어 있다. 이때 M과 무관한 중간 우선순위 스레드 Med가 계속 CPU를 선점하여 H가 실행되지 못하는 현상과 그 표준 해결책은?',
        options: [
          '라이브락 — 타임 퀀텀 확대',
          '우선순위 역전(Priority Inversion) — 우선순위 상속(Priority Inheritance)',
          '교착 상태 — Banker 알고리즘',
          '스래싱 — Working Set 확대',
        ],
        answerIndex: 1,
        explanation:
          'Mars Pathfinder 탐사선 장애로 유명한 우선순위 역전 문제입니다. H가 기다리는 락을 쥔 L에게 임시로 H의 우선순위를 상속(Priority Inheritance)해 주면 Med에 밀리지 않고 L이 빠르게 락을 반납해 H를 해제할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — CPU Scheduling, MLFQ & Deadlocks (무료 교재)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'cppreference — std::scoped_lock (다중 락 데드락 회피)',
        url: 'https://en.cppreference.com/w/cpp/thread/condition_variable',
        type: 'doc',
      },
    ],
  },

  'um-482-4': {
    summary:
      '가상 메모리(Virtual Memory)는 각 프로세스에게 물리 RAM 크기보다 훨씬 크고 독립된 연속 주소 공간의 환상을 제공합니다. UMich EECS 482의 악명 높은 하이라이트인 P3(External Pager)에서는 하드웨어 MMU를 시뮬레이션하는 인프라 위에서 vm_map, vm_fault, vm_fork(Copy-on-Write), Zero Page 핀 고정, Swap-backed vs File-backed 페이지 생명주기, 그리고 Clock 교체 알고리즘을 완벽히 구현해야 합니다. 하드웨어의 read_enable/write_enable 비트만으로 Reference와 Dirty 비트를 소프트웨어 에뮬레이션하는 원리를 꿰뚫어야 합니다.',
    sections: [
      {
        heading: '1. 다단계 페이지 테이블(Multi-Level Page Table)과 TLB',
        body: [
          '32비트 가상 주소 공간(4GB)을 4KB(2¹²B) 페이지로 나누면 총 2²⁰개(약 100만 개)의 페이지 테이블 엔트리(PTE)가 필요합니다. PTE 하나가 4바이트라면 프로세스당 4MB의 연속 물리 메모리를 페이지 테이블로만 낭비하게 되며, 64비트 시스템에서는 단일 선형 페이지 테이블이 물리적으로 아예 불가능합니다. 이를 해결하기 위해 페이지 테이블 자체를 트리 계층으로 분할해 실제로 매핑된 주소 영역의 하위 테이블만 동적으로 할당하는 다단계 페이지 테이블(예: x86 2단계 10-10-12, x86-64 4단계 9-9-9-9-12)을 사용합니다.',
          '다단계 페이지 테이블은 메모리를 크게 아끼지만, 매 메모리 참조마다 2~4번의 추가 메모리 접근이 필요하다는 치명적 성능 대가를 치릅니다. CPU 내부의 MMU는 최근 사용된 가상 페이지 번호(VPN) → 물리 프레임 번호(PPN) 매핑을 초고속 하드웨어 연관 캐시인 TLB(Translation Lookaside Buffer)에 저장하여 98% 이상의 접근을 단 1사이클에 변환합니다.',
        ],
        bullets: [
          '가상 주소 분해: VPN(페이지 번호) + Offset(페이지 내 바이트 오프셋). 물리 주소 변환 시 Offset 비트는 단 1비트도 변하지 않고 그대로 복사됩니다.',
          '유효 접근 시간(EAT) = h × (T_tlb + T_mem) + (1 - h) × (T_tlb + (L + 1) × T_mem) (L은 페이지 테이블 단계 수, 페이지 폴트 제외).',
          'TLB 미스 시 하드웨어(x86) 또는 OS(MIPS)가 페이지 테이블을 순회(Page Table Walk)해 PTE를 가져오고, 유효하지 않거나 권한이 부족하면 Page Fault 예외를 발생시킵니다.',
          '프로세스 전환 시 기존 TLB 항목이 다른 프로세스의 주소와 충돌하지 않도록 TLB를 플러시하거나 ASID(Address Space Identifier) 태그를 붙입니다.',
        ],
      },
      {
        heading: '2. 요구 페이징(Demand Paging), Copy-on-Write와 Zero Page 최적화',
        body: [
          '프로그램이 malloc이나 mmap(EECS 482 P3의 vm_map)으로 가상 페이지를 예약할 때, OS는 당장 물리 프레임을 할당하지 않고 페이지 테이블의 유효 비트(read_enable=0, write_enable=0)를 꺼둡니다. 프로그램이 실제로 그 주소에 처음 접근해 Page Fault가 터졌을 때 비로소 물리 프레임을 배정하고 데이터를 적재하는 지연 할당 전략을 요구 페이징(Demand Paging)이라 합니다.',
          '여기서 한 단계 더 나아간 최적화가 Zero Page와 Copy-on-Write(COW)입니다. 새로 할당된 익명(Swap-backed) 페이지는 처음에 모두 0으로 채워져 있어야 하므로, EECS 482 P3에서는 물리 프레임 0번(Zero Page)을 영구 핀(Pinned) 고정해 두고 모든 신규 Swap-backed 가상 페이지를 읽기 전용(read_enable=1, write_enable=0)으로 0번 프레임에 공유 매핑합니다. 프로세스가 읽기만 하면 단 1바이트의 추가 RAM도 쓰지 않으며, 누군가 쓰기(Write)를 시도해 Write Fault가 발생할 때만 새 물리 프레임을 할당해 복사(Copy-on-Write)합니다. fork() 역시 부모와 자식이 동일한 물리 프레임을 읽기 전용으로 공유하다가 쓰기 시점에만 분리합니다.',
        ],
        bullets: [
          'Eager Swap Reservation (P3 필수 규칙): Swap-backed 페이지를 vm_map으로 생성할 때(또는 vm_fork 시) 물리 프레임은 지연 할당하더라도, 디스크 스왑 블록 공간은 반드시 그 시점에 미리 예약(reserve)해 두어야 추후 Eviction 시 스왑 공간 부족으로 크래시하는 참사를 막습니다.',
          'Zero Page(PPN 0)는 절대 Eviction 대상(Clock Queue)에 넣으면 안 되며, 절대 write_enable=1로 설정해서도 안 됩니다.',
          'COW 구현 시 각 물리 페이지 메타데이터에 공유 참조 카운트(ref_count)를 두어, Write Fault 발생 시 ref_count == 1이면 복사 없이 제자리에서 write_enable=1만 켜고(최적화), ref_count > 1이면 새 프레임을 할당해 복사 후 기존 ref_count를 1 감소시킵니다.',
        ],
      },
      {
        heading: '3. Clock(Second-Chance) 교체 알고리즘과 하드웨어 비트 에뮬레이션',
        body: [
          '물리 프레임이 모두 찼을 때 새로운 페이지를 올리려면 기존 프레임 하나를 디스크로 내쫓아야(Eviction) 합니다. 이론적 최적(Belady\'s MIN)은 미래 참조를 알아야 해 구현 불가하고, 정확한 LRU는 매 메모리 접근마다 타임스탬프나 연결 리스트를 갱신해야 해 하드웨어 비용이 너무 큽니다. 따라서 현대 OS와 EECS 482 P3는 LRU를 저렴하게 근사하는 Clock(Second-Chance) 알고리즘을 사용합니다.',
          'EECS 482 P3의 인프라 MMU는 오직 read_enable과 write_enable 두 권한 비트만 제공하며, 하드웨어 Reference/Dirty 비트를 자동으로 켜주지 않습니다. 따라서 페이저가 이를 소프트웨어로 에뮬레이션해야 합니다! 예를 들어 Clean 페이지를 올릴 때는 read_enable=1, write_enable=0으로 설정해 첫 쓰기 시 반드시 Write Fault가 발생하도록 유도하고(Dirty 감지), Clock 바늘이 referenced=1인 페이지를 지나칠 때는 referenced=0으로 끄는 동시에 read_enable=0, write_enable=0으로 권한을 모두 박탈해야 다음 접근 시 Fault를 통해 재참조(referenced=1)를 감지할 수 있습니다.',
        ],
        bullets: [
          '권한 비트 불변식(EECS 482 P3 핵심): (1) referenced == 0이면 반드시 read_enable=0, write_enable=0이어야 합니다. (2) referenced == 1이고 clean(dirty == 0)이면 read_enable=1, write_enable=0입니다. (3) referenced == 1이고 dirty == 1(그리고 COW 공유 아님)이면 read_enable=1, write_enable=1입니다.',
          'Clock 탐색 규칙: 시계 바늘(hand)이 가리키는 프레임의 referenced == 1이면 0으로 내리고 권한을 (0, 0)으로 끈 뒤 바늘을 전진시킵니다. referenced == 0인 첫 프레임을 희생자(Victim)로 선정합니다.',
          '희생자(Victim)가 dirty == 1이면 새 데이터를 덮어쓰기 전에 반드시 backing store(스왑 블록 또는 파일 블록)에 Write-back 해야 하며, dirty == 0이면 디스크 쓰기 없이 즉시 덮어씁니다.',
          '주의: 여러 가상 페이지(또는 여러 프로세스)가 같은 물리 프레임을 공유할 때(File-backed 또는 COW), Clock sweep으로 권한을 끄거나 Eviction할 때 해당 물리 프레임을 가리키는 "모든" PTE를 빠짐없이 갱신해야 합니다!',
        ],
      },
      {
        heading: '4. Swap-backed vs File-backed 페이지와 스래싱(Thrashing)',
        body: [
          '가상 페이지는 데이터를 영구 보관하는 뒷단(Backing Store)에 따라 Swap-backed(익명 메모리: 힙, 스택)과 File-backed(파일 매핑: 실행 바이너리, mmap 파일)로 나뉩니다. Swap-backed 페이지는 프로세스가 종료(vm_destroy)되면 스왑 공간이 즉시 회수되지만, File-backed 페이지는 여러 프로세스가 동일한 (filename, block) 쌍을 매핑할 경우 반드시 단 하나의 물리 프레임(페이지 캐시)을 공유하여 메모리 일관성(Aliasing 방지)을 유지해야 합니다.',
          '만약 동시에 실행 중인 프로세스들의 활성 메모리 집합(Working Set)의 합이 물리 RAM 크기를 초과하면, 방금 내쫓은 페이지를 곧바로 다시 불러오는 페이지 폴트 폭풍이 일어납니다. CPU 사용률은 바닥으로 떨어지고 디스크만 100% 도는 이 파국적 상태를 스래싱(Thrashing)이라 하며, OS는 동시 실행 프로세스 수(Multiprogramming Degree)를 줄이거나 프로세스를 스왑 아웃해 Working Set을 물리 메모리에 수용해야 합니다.',
        ],
        bullets: [
          'File-backed 페이지 캐싱: 프로세스가 vm_destroy로 종료되어도 File-backed 물리 프레임은 다른 프로세스가 곧 재사용할 수 있도록(또는 Dirty 데이터 보존을 위해) 페이지 캐시/Clock 큐에 남겨두는 설계가 EECS 482 P3의 핵심 요구사항입니다.',
          'File-backed 페이지를 매핑할 때 전달되는 filename 문자열 자체도 사용자 가상 주소 공간에 있으므로, 페이저가 파일명을 읽기 전에 해당 사용자 페이지가 메모리에 적재(Fault 처리)되어 있는지 확인해야 합니다.',
          'Belady의 이상 현상(Belady\'s Anomaly): FIFO 교체 정책에서는 물리 프레임을 늘렸는데 오히려 페이지 폴트가 늘어날 수 있지만, LRU나 OPT 같은 스택 알고리즘(Stack Property)은 이를 절대 겪지 않습니다.',
        ],
      },
    ],
    comparisonTable: {
      title: 'EECS 482 P3 가상 페이지 4대 유형 비교',
      headers: ['페이지 유형', '초기 물리 프레임', 'Backing Store', '초기 권한 (R, W)', 'Eviction 시 Write-back', 'vm_fork() 시 동작'],
      rows: [
        ['Zero Page (Pinned)', '고정 PPN 0', '없음 (공유 0 블록)', '(1, 0) 읽기 전용', 'Eviction 절대 불가', '자식도 PPN 0 공유 매핑'],
        ['Swap-backed (할당 후)', '동적 할당 PPN', '예약된 Swap Block', 'Read:(1,0) / Write:(1,1)', 'dirty == 1일 때 Swap 쓰기', 'COW 공유 (양쪽 W=0)'],
        ['File-backed (캐시 공유)', '(file, block) 공유 PPN', '디스크 파일 (file, block)', '로드 후 Read:(1,0) / W:(1,1)', 'dirty == 1일 때 파일 쓰기', '동일 File-backed 객체 공유'],
        ['Non-resident (미적재)', '없음 (Invalid)', 'Swap 또는 File', '(0, 0) 접근 시 Fault', '메모리에 없어 해당 없음', '자식 PTE도 Non-resident 복사'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 2단계 페이지 테이블(10-10-12) 주소 변환 및 TLB 유효 접근 시간(EAT) 계산',
        problem:
          '32비트 가상 주소 공간, 4KB 페이지 크기, 2단계 페이지 테이블(10비트 PD 인덱스, 10비트 PT 인덱스, 12비트 오프셋) 시스템이 있다. 가상 주소 0x008053A4에 접근할 때 (1) PD 인덱스, PT 인덱스, 오프셋을 구하고, PDE[2]가 PT 프레임 0x10을, 해당 PTE가 물리 프레임 0x4B를 가리킬 때 물리 주소를 구하시오. (2) TLB 접근 1ns, 메모리 접근 100ns, TLB 히트율 98%일 때 유효 접근 시간(EAT)을 계산하시오.',
        steps: [
          '1단계 (가상 주소 이진 분해): 0x008053A4 = 0000 0000 1000 0000 0101 0011 1010 0100 (32비트)입니다.',
          '2단계 (10-10-12 비트 분할): 상위 10비트(PD 인덱스) = 0000000010₂ = 2. 중간 10비트(PT 인덱스) = 0000000101₂ = 5. 하위 12비트(오프셋) = 0011 1010 0100₂ = 0x3A4. 검증: (2 << 22) + (5 << 12) + 0x3A4 = 0x00800000 + 0x00005000 + 0x3A4 = 0x008053A4.',
          '3단계 (물리 주소 조립): PDE[2]를 통해 찾은 2단계 테이블에서 PTE[5]를 읽으면 PPN = 0x4B입니다. 오프셋은 변하지 않으므로 PA = (0x4B << 12) | 0x3A4 = 0x0004B3A4입니다.',
          '4단계 (TLB 히트 vs 미스 지연 시간): TLB 히트 시 1ns(TLB) + 100ns(데이터) = 101ns입니다. TLB 미스 시 1ns(TLB) + 100ns(1단계 PDE) + 100ns(2단계 PTE) + 100ns(데이터) = 301ns입니다.',
          '5단계 (EAT 합산): EAT = 0.98 × 101ns + 0.02 × 301ns = 98.98ns + 6.02ns = 105.0ns입니다.',
        ],
        answer:
          '(1) PD 인덱스 = 2, PT 인덱스 = 5, 오프셋 = 0x3A4, 물리 주소 = 0x0004B3A4. (2) 유효 접근 시간(EAT) = 105.0 ns (TLB 덕분에 300ns에 달할 메모리 비용이 105ns로 절감됨).',
      },
      {
        title: '예제 2: Clock 알고리즘과 하드웨어 비트(R/W) 에뮬레이션 완전 추적',
        problem:
          '물리 프레임이 3개(F0, F1, F2)뿐인 EECS 482 P3 스타일 페이저에서 초기에 모든 프레임이 비어 있고 Clock 바늘은 F0을 가리킨다. 참조열 R(A), W(B), R(C), R(A), R(D), W(E)가 순서대로 들어올 때 각 단계의 (ref, dirty, R, W) 상태, 페이지 폴트 횟수, 디스크 Write-back 횟수를 추적하시오.',
        steps: [
          '1단계 (R(A), W(B), R(C) — 초기 적재 3회 폴트): F0에 A 적재(ref=1, dirty=0, R=1, W=0), F1에 B 적재(쓰기 폴트이므로 ref=1, dirty=1, R=1, W=1), F2에 C 적재(ref=1, dirty=0, R=1, W=0). 바늘은 한 바퀴 돌아 다시 F0을 가리킵니다.',
          '2단계 (R(A) — 하드웨어 히트): A의 권한이 R=1이므로 Page Fault 없이 즉시 메모리 접근에 성공합니다. Clock 상태 변화 없음.',
          '3단계 (R(D) — 4번째 폴트 & Clock Sweep): 빈 프레임이 없으므로 F0부터 스캔합니다. F0(A): ref=1 → ref=0, R=0, W=0으로 끄고 전진. F1(B): ref=1 → ref=0, R=0, W=0으로 끄고 전진. F2(C): ref=1 → ref=0, R=0, W=0으로 끄고 전진. 다시 F0(A): ref=0이므로 희생자 선정!',
          '4단계 (A 교체 및 D 적재): A는 dirty=0이므로 디스크 쓰기 없이 즉시 축출하고 F0에 D 적재(ref=1, dirty=0, R=1, W=0). 바늘은 F1로 이동합니다. 현재 상태: [F0:D(1,0), F1:B(0,1), F2:C(0,0)].',
          '5단계 (W(E) — 5번째 폴트 & Dirty Write-back): 바늘 위치 F1(B)이 ref=0이므로 즉시 희생자 선정! B는 dirty=1이므로 먼저 디스크에 Write-back(1회)한 뒤 F1에 E 적재(ref=1, dirty=1, R=1, W=1). 바늘은 F2로 이동합니다. 최종 상태: [F0:D(1,0), F1:E(1,1), F2:C(0,0)].',
        ],
        answer:
          '총 페이지 폴트 5회(A, B, C, D, E), 디스크 Write-back 1회(B 축출 시), 최종 상주 페이지는 F0=D(ref=1,dirty=0), F1=E(ref=1,dirty=1), F2=C(ref=0,dirty=0)입니다.',
      },
    ],
    codeExample: {
      title: 'EECS 482 P3 스타일 vm_fault() 상태 머신 핵심 구현 (COW + Clock 권한 동기화)',
      language: 'cpp',
      code: `int vm_fault(const void* addr, bool write_flag) {
    uintptr_t vaddr = reinterpret_cast<uintptr_t>(addr);
    VPage* vp = current_proc->lookup_valid_vpage(vaddr);
    if (!vp) return -1;  // 매핑되지 않은 불법 주소 (Segfault)

    PhysPage* pp = vp->phys_page;

    // 1. Non-resident: 디스크(Swap/File)에서 물리 프레임으로 적재 필요
    if (!pp->resident) {
        uint32_t ppn = allocate_or_evict_clock_frame();
        if (load_from_backing_store(pp, ppn) < 0) return -1;
        pp->ppn = ppn;
        pp->resident = true;
        pp->dirty = false;
        clock_queue.push_back(pp);
    }

    // 2. Copy-on-Write 분기: Zero Page이거나 여러 VPage가 공유 중인데 쓰기 발생
    if (write_flag && (pp->is_zero_page || pp->ref_count > 1)) {
        uint32_t new_ppn = allocate_or_evict_clock_frame();
        memcpy(phys_mem + new_ppn * PAGE_SIZE,
               phys_mem + pp->ppn * PAGE_SIZE, PAGE_SIZE);

        PhysPage* new_pp = new PhysPage(new_ppn, /*swap_backed=*/true);
        new_pp->resident = true;
        new_pp->referenced = true;
        new_pp->dirty = true;

        pp->detach_vpage(vp);         // 기존 공유 프레임 ref_count 감소
        new_pp->attach_vpage(vp);     // 새 프레임을 현재 VPage에 연결
        clock_queue.push_back(new_pp);
        pp = new_pp;
    } else {
        // 3. 일반 재참조 또는 Clean → Dirty 승격
        pp->referenced = true;
        if (write_flag) {
            pp->dirty = true;
        }
    }

    // 4. 불변식에 맞춰 해당 물리 프레임을 가리키는 모든 PTE 권한 동기화
    sync_all_ptes_for_phys_page(pp);
    return 0;
}`,
      walkthrough: [
        '가장 먼저 주소가 현재 프로세스의 유효 아레나 범위인지 검증해 잘못된 주소면 즉시 -1을 반환합니다.',
        'Non-resident 페이지라면 Clock 교체로 빈 프레임(ppn)을 확보한 뒤 스왑/파일에서 읽어오고 clock_queue에 등록합니다. (Zero Page는 이미 resident이며 clock_queue에 넣지 않습니다.)',
        'write_flag가 참이고 Zero Page 또는 ref_count > 1 공유 페이지라면 새 프레임을 확보해 4KB를 복사(COW)하고 기존 물리 페이지에서 분리합니다.',
        '복사가 끝난 뒤 또는 일반 폴트(Clock sweep 후 첫 재접근, Clean 페이지에 대한 첫 쓰기) 처리 후에는 referenced와 dirty 상태를 갱신합니다.',
        '마지막으로 sync_all_ptes_for_phys_page(pp)가 (referenced, dirty, ref_count) 불변식에 따라 모든 매핑된 PTE의 read_enable과 write_enable을 일관되게 설정합니다.',
      ],
    },
    pitfalls: [
      'EECS 482 P3에서 Swap-backed 페이지를 vm_map으로 예약할 때 스왑 블록 카운터를 미리 차감(Eager Reservation)하지 않으면, 나중에 RAM이 가득 차 Swap-out할 때 디스크 공간이 없어 복구 불가능한 실패가 납니다.',
      'Clock sweep으로 referenced 비트를 0으로 내리면서 PTE의 read_enable과 write_enable을 둘 다 0으로 끄지 않으면, 이후 프로세스가 해당 페이지를 읽어도 폴트가 나지 않아 referenced가 영원히 0으로 남아 잘못 축출됩니다.',
      '여러 프로세스가 같은 (filename, block)의 File-backed 페이지를 매핑할 때 서로 다른 물리 프레임에 중복 로드하면 한 프로세스의 쓰기가 다른 프로세스에 보이지 않는 Aliasing 버그가 발생합니다.',
      'vm_fault() 내부에서 새 프레임을 할당하기 위해 Clock eviction을 돌릴 때, 하필 COW 복사 원본인 페이지 자체를 방금 내쫓아 버리는(Self-Eviction) 실수를 막으려면 복사 완료 전까지 원본 페이지를 임시 보호하거나 순서를 주의해야 합니다.',
    ],
    practiceTask:
      '어떤 물리 프레임 P에 대해 (referenced, dirty, shared_cow) 세 불리언 상태의 모든 유효한 조합별로 MMU 페이지 테이블 엔트리에 설정해야 할 (read_enable, write_enable) 진리표를 작성하고, 각 상태에서 Read/Write 명령어가 들어왔을 때 Fault 발생 여부와 다음 상태를 설명하세요.',
    practiceHint:
      'referenced == 0이면 dirty나 shared_cow 값과 무관하게 반드시 (0, 0)이어야 합니다. shared_cow == true이면 write 시 COW 복사가 필요하므로 write_enable은 절대 1이 될 수 없습니다.',
    practiceSolution:
      '1) referenced=0 (dirty/shared 무관) → (R=0, W=0): Read 시 Fault → referenced=1 승격 / Write 시 Fault → COW 여부 확인 후 referenced=1, dirty=1 승격.\n2) referenced=1, shared_cow=1 (dirty 무관) → (R=1, W=0): Read 시 하드웨어 히트 / Write 시 Fault → 새 프레임 할당 후 COW 복사.\n3) referenced=1, shared_cow=0, dirty=0 → (R=1, W=0): Read 시 하드웨어 히트 / Write 시 Fault → 복사 없이 dirty=1로 승격 및 (R=1, W=1) 설정.\n4) referenced=1, shared_cow=0, dirty=1 → (R=1, W=1): Read/Write 모두 하드웨어 히트 (최고 성능 상태).',
    quizzes: [
      {
        question: '32비트 가상 주소, 8KB(2^13B) 페이지 크기 시스템에서 가상 주소의 오프셋(Offset) 비트 수와 가상 페이지 번호(VPN) 비트 수는 각각 몇 비트인가?',
        options: [
          'Offset 12비트, VPN 20비트',
          'Offset 13비트, VPN 19비트',
          'Offset 16비트, VPN 16비트',
          'Offset 10비트, VPN 22비트',
        ],
        answerIndex: 1,
        explanation:
          '페이지 크기가 8KB = 2^13 바이트이므로 페이지 내부 주소를 표현하는 Offset은 13비트이고, 나머지 32 - 13 = 19비트가 VPN이 됩니다.',
      },
      {
        question: 'EECS 482 P3처럼 하드웨어가 Reference/Dirty 비트를 직접 갱신하지 않고 read_enable/write_enable만 제공할 때, 메모리에 상주한 Clean 페이지(referenced=1, dirty=0, 단독 소유)에 설정해야 할 올바른 권한은?',
        options: [
          'read_enable=1, write_enable=1',
          'read_enable=1, write_enable=0',
          'read_enable=0, write_enable=1',
          'read_enable=0, write_enable=0',
        ],
        answerIndex: 1,
        explanation:
          '읽기는 폴트 없이 빠르게 허용(read_enable=1)하되, 처음 쓰기가 발생하는 순간 Page Fault를 가로채 소프트웨어 dirty 비트를 1로 올려야 하므로 write_enable=0으로 설정해야 합니다.',
      },
      {
        question: 'Copy-on-Write(COW)로 부모와 자식 프로세스가 공유 중인 Swap-backed 물리 페이지(ref_count=2)에 자식 프로세스가 쓰기를 시도했다. 페이저가 수행해야 할 올바른 동작은?',
        options: [
          '기존 물리 프레임의 write_enable만 1로 켜서 부모와 자식이 변경 사항을 공유한다',
          '새 물리 프레임을 할당해 기존 페이지 내용을 복사하고, 자식의 PTE를 새 프레임(W=1)으로 교체한 뒤 기존 프레임의 ref_count를 1로 줄인다',
          '부모 프로세스를 즉시 종료한다',
          '기존 프레임을 디스크에서 삭제한다',
        ],
        answerIndex: 1,
        explanation:
          'COW의 핵심은 쓰기 시점에만 프레임을 복제해 프로세스 간 격리를 유지하는 것입니다. 새 프레임에 복사 후 자식 PTE를 가리키게 하고 기존 프레임의 참조 카운트를 줄여야 합니다.',
      },
      {
        question: '페이지 교체에서 Clock 바늘이 referenced=1인 프레임을 만났을 때 수행하는 작업으로 올바른 것은?',
        options: [
          '해당 프레임을 즉시 디스크로 축출한다',
          'referenced를 0으로 내리고, 다음 접근을 감지할 수 있도록 해당 프레임을 가리키는 모든 PTE의 read_enable과 write_enable을 0으로 끈 뒤 바늘을 다음으로 옮긴다',
          'dirty 비트를 0으로 초기화해 디스크 쓰기를 생략한다',
          'Zero Page로 덮어쓴다',
        ],
        answerIndex: 1,
        explanation:
          'Clock 알고리즘은 referenced=1인 페이지에 한 번의 기회(Second Chance)를 주며 referenced=0으로 내립니다. 이때 모든 매핑 PTE의 권한을 (0, 0)으로 꺼야 다음 접근 시 폴트가 발생해 재참조를 감지할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Virtual Memory: Paging, TLBs & Beyond Physical Memory (무료 교재)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'CMU 15-445 / Systems — Buffer & Memory Management 참고 강의',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
    ],
  },

  'um-482-5': {
    summary:
      '파일 시스템은 단순한 바이트 배열인 디스크 블록 위에 계층적 디렉터리와 영속적 파일을 구축하며, 전원이 언제라도 끊겨도 구조가 망가지지 않는 크래시 일관성(Crash Consistency)을 보장해야 합니다. UMich EECS 482 P4(멀티스레드 네트워크 파일 서버)에서는 Inode 기반 파일 시스템을 직접 다루며, Hand-over-hand locking으로 동시성을 극대화하고 정밀한 디스크 쓰기 순서(Write Ordering)로 크래시 일관성을 증명하는 능력을 시험합니다. 여기에 현대 파일 시스템(ext4/XFS)의 핵심인 저널링(WAL) 메커니즘까지 연결해 완벽히 이해해야 합니다.',
    sections: [
      {
        heading: '1. 디스크 온-디스크 레이아웃과 Inode·다단계 간접 블록 포인터',
        body: [
          'Unix 계열 파일 시스템(FFS, ext2/4)은 디스크 파티션을 고정 크기 블록(예: 4KB)으로 나누고, 슈퍼블록(Superblock: 전체 파일 시스템 메타데이터), Inode 비트맵, 데이터 비트맵, Inode 테이블, 그리고 데이터 블록 영역으로 배치합니다. 파일의 이름과 파일의 본체(메타데이터)는 의도적으로 분리되어 있습니다. 파일의 크기, 소유자, 권한, 그리고 실제 데이터 블록들의 위치 배열은 Inode에 저장되고, 디렉터리는 단순히 "(파일명 → Inode 번호)" 매핑 목록을 담고 있는 특수한 파일일 뿐입니다.',
          '실제 워크로드의 대부분 파일은 수 KB 이하로 매우 작지만 일부 동영상이나 DB 파일은 수 TB에 달합니다. 이를 모두 효율적으로 지원하기 위해 Inode는 비대칭 트리 구조인 다단계 인덱스(Multi-level Index)를 사용합니다. 소수의 직접 포인터(Direct Pointer)로 작은 파일을 단 1번의 디스크 읽기로 접근하게 하고, 단일·이중·삼중 간접 포인터(Single/Double/Triple Indirect)를 통해 초대형 파일까지 기하급수적으로 확장합니다.',
        ],
        bullets: [
          '하드 링크(Hard Link)는 두 디렉터리 엔트리가 동일한 Inode 번호를 가리키는 것이며(Inode의 link_count 증가), 심볼릭 링크(Soft Link)는 경로 문자열을 데이터로 저장하는 별도 Inode입니다.',
          '최대 파일 크기 계산 핵심: 블록 크기 B, 포인터 크기 P일 때 한 간접 블록이 담는 포인터 개수는 N = B / P입니다. 단일 간접은 N개, 이중 간접은 N^2개, 삼중 간접은 N^3개의 데이터 블록을 가리킵니다.',
          'EECS 482 P4의 간소화된 파일 시스템은 각 Inode가 하나의 디스크 블록을 차지하며, 파일/디렉터리 타입, 소유자, 크기, 그리고 블록 번호 배열(blocks[])을 직접 담고 있습니다.',
        ],
      },
      {
        heading: '2. 경로 탐색과 Hand-over-hand Locking(Lock Coupling)',
        body: [
          '파일 경로 "/a/b/c"를 열려면 루트 디렉터리(/) Inode부터 시작해 a의 Inode 번호를 찾고, a의 디렉터리 블록에서 b를 찾은 뒤, 최종적으로 c의 Inode에 도달하는 경로 탐색(Path Traversal)이 필요합니다. 만약 파일 시스템 전체에 거대한 전역 락 하나만 걸면 정확성은 쉽지만, 서로 다른 디렉터리("/user1/f1"과 "/user2/f2")에 대한 디스크 I/O가 완전히 직렬화되어 서버 처리량이 바닥으로 떨어집니다.',
          'EECS 482 P4에서 요구하는 고성능 동시성 기법이 바로 Hand-over-hand Locking(Lock Coupling)입니다. 탐색 스레드는 (1) 루트 락을 잡은 뒤, (2) 자식 "a"의 블록 번호를 읽고, (3) 자식 "a"의 락을 먼저 획득한 직후에야 비로소 부모 루트의 락을 해제합니다. 부모 락을 먼저 풀고 자식 락을 잡으면 그 짧은 틈에 다른 스레드가 "a"를 삭제하고 그 블록을 재할당해 버리는 TOCTOU(Time-of-Check to Time-of-Use) 경쟁이 터지기 때문입니다.',
        ],
        bullets: [
          '데드락 방지 보장: 모든 스레드가 항상 트리 위에서 아래로(Parent → Child)만 락을 획득하므로 순환 대기가 구조적으로 원천 불가능합니다.',
          'Reader-Writer Lock 결합: 경로 탐색 중간의 부모 디렉터리들은 구조 변경이 없으므로 공유 읽기 락(shared_lock)으로 통과하고, 최종 수정 대상(생성/삭제 시 부모 디렉터리, 쓰기 시 대상 파일)만 배타적 쓰기 락(unique_lock)을 잡아 동시성을 극대화합니다.',
          '성능 핵심: 디스크 I/O는 메모리 연산보다 수만 배 느리므로, 부모 락을 푼 뒤에는 다른 스레드들이 루트 및 상위 디렉터리를 자유롭게 통과할 수 있어야 합니다.',
        ],
      },
      {
        heading: '3. 크래시 일관성(Crash Consistency)과 순서 보장 쓰기(Write Ordering)',
        body: [
          '파일에 새 데이터 블록을 추가하거나 새 파일을 생성하는 논리적 작업은 디스크의 여러 블록(예: 새 Inode, 부모 디렉터리 데이터 블록, 비트맵)을 수정해야 합니다. 하지만 디스크는 단일 섹터 쓰기만 원자적일 뿐 여러 블록 쓰기를 한꺼번에 원자적으로 커밋하지 못합니다. 만약 쓰기 중간에 정전이나 커널 패닉이 발생하면 파일 시스템은 반쯤 갱신된 불일치 상태에 놓입니다.',
          'EECS 482 P4에서 사용하는 전략은 저널 없이도 디스크 쓰기 순서를 정교하게 배치해 모든 중간 크래시 시점이 안전하도록 보장하는 순서 보장 쓰기(Write Ordering / Soft Updates 원리)입니다. 대원칙은 간단합니다: "가리키는 포인터(부모)를 디스크에 쓰기 전에, 가리킴을 당하는 대상(자식 Inode나 새 데이터 블록)을 반드시 먼저 디스크에 기록하라." 반대로 삭제 시에는 "부모의 포인터를 먼저 지워 디스크에 기록한 뒤에야 자식 블록을 자유 블록으로 재사용하라."',
        ],
        bullets: [
          '잘못된 순서(부모 먼저 → 자식 나중): 중간 크래시 시 부모 디렉터리가 초기화되지 않은 쓰레기 블록을 가리키는 치명적 댕글링/오염 포인터가 발생합니다.',
          '올바른 순서(자식 먼저 → 부모 나중): 중간 크래시 시 새 Inode가 디스크에 쓰였지만 루트에서 도달 불가능하므로, 재부팅 시 도달 가능 블록 스캔을 통해 깨끗하게 자유 블록으로 회수됩니다.',
          '단일 원자적 커밋 포인트(Commit Point): 부모 디렉터리 블록(또는 부모 Inode의 blocks[] 배열)을 디스크에 쓰는 그 단 한 번의 블록 쓰기가 "생성 전"과 "생성 후"를 가르는 원자적 경계선이 됩니다.',
          '주의: 삭제 직후 부모를 디스크에 쓰기 전에 메모리상 free_blocks에 자식 블록을 돌려주면, 다른 스레드가 그 블록을 즉시 재할당해 덮어쓴 뒤 크래시할 때 기존 파일이 남의 데이터를 가리키게 됩니다!',
        ],
      },
      {
        heading: '4. 저널링(Write-Ahead Logging): Data vs Metadata(Ordered) Journaling',
        body: [
          '과거 파일 시스템은 크래시 후 fsck 도구로 디스크 전체를 스캔해 일관성을 복구했지만, 수 TB 디스크에서는 fsck에 수 시간이 걸립니다. 현대 파일 시스템(ext4, NTFS, XFS)은 데이터베이스의 WAL(Write-Ahead Logging) 아이디어를 차용한 저널링(Journaling)을 사용합니다. 실제 홈 위치(In-place)를 덮어쓰기 전에, 변경할 내용 전체를 디스크의 순차 로그 영역(Journal)에 하나의 트랜잭션([TxB | 수정 블록들 | TxE])으로 먼저 기록합니다.',
          'Data Journaling은 메타데이터와 실제 사용자 데이터 블록을 모두 저널에 써서 완벽한 일관성을 보장하지만, 모든 데이터를 디스크에 두 번 쓰는(저널 1회 + 홈 위치 1회) 2배 쓰기 증폭 대가를 치릅니다. 이를 절충한 실무 표준(ext4 기본값)이 Metadata Journaling(Ordered Mode)입니다. 사용자 데이터 블록은 제자리에 직접 먼저 쓰고(Write Ordering), 데이터 쓰기가 완료된 뒤에야 메타데이터(Inode, 비트맵)만 저널에 커밋하여 성능과 보안(쓰레기 데이터 노출 방지) 두 마리 토끼를 모두 잡습니다.',
        ],
        bullets: [
          '저널링 3단계 프로토콜: (1) Journal Write(트랜잭션 내용 기록) → (2) Journal Commit(TxE 커밋 블록 기록, 이 시점에 원자적 성공 확정) → (3) Checkpoint(실제 디스크 홈 위치에 반영 후 저널 공간 회수).',
          '크래시 복구(Redo Logging): 재부팅 시 저널만 스캔해 TxE까지 온전히 기록된 트랜잭션은 홈 위치에 다시 적용(Replay)하고, TxE가 없는 미완료 트랜잭션은 깔끔히 무시합니다(복구 시간 수 초 이내).',
          'Ordered Metadata Journaling 필수 순서: 데이터 블록 쓰기가 메타데이터 TxE 커밋보다 반드시 먼저 디스크에 완료되어야, 크래시 복구 후 Inode가 초기화되지 않은 이전 사용자의 쓰레기 데이터를 가리키는 보안 사고를 막습니다.',
          '체크섬(Checksum): 디스크 컨트롤러가 TxB, 데이터, TxE의 쓰기 순서를 뒤바꿔 TxE만 먼저 기록되는 사고를 막기 위해 현대 ext4는 TxB/TxE에 트랜잭션 전체 체크섬을 포함시킵니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '파일 시스템 크래시 일관성 보장 기법 5종 비교',
      headers: ['기법', '재부팅 복구 시간', '쓰기 증폭 (I/O)', '메타데이터 일관성', '데이터 일관성', '대표 적용 사례'],
      rows: [
        ['fsck (사후 전체 스캔)', 'O(디스크 크기) 매우 느림', '1배 (최소)', '복구 후 보장', '보장 약함 (부분 손실)', '초기 ext2, FFS'],
        ['Write Ordering (Soft Updates)', '매우 빠름 (블록 스캔)', '1배 (순서 제약)', '항상 보장', '쓰레기 데이터 방지', 'FreeBSD UFS, EECS 482 P4'],
        ['Metadata Journaling (Ordered)', 'O(저널 크기) 매우 빠름', '메타만 2배, 데이터 1배', '항상 보장', '쓰레기 데이터 방지', 'Linux ext4 기본값 (data=ordered)'],
        ['Full Data Journaling', 'O(저널 크기) 매우 빠름', '모든 데이터 2배 (느림)', '항상 보장', '데이터+메타 완전 원자', 'ext4 (data=journal)'],
        ['Copy-on-Write (COW / LFS)', '매우 빠름 (루트 포인터)', '1배 (단편화/GC 비용)', '항상 보장 (스냅샷)', '항상 보장', 'ZFS, Btrfs, APFS'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Unix Inode 최대 파일 크기 및 특정 오프셋 접근 디스크 I/O 횟수 계산',
        problem:
          '블록 크기 4KB, 블록 포인터 크기 4B인 Unix 파일 시스템에서 각 Inode는 직접 포인터 12개, 단일 간접 1개, 이중 간접 1개, 삼중 간접 1개를 가진다. (1) 이 Inode가 표현할 수 있는 최대 파일 크기를 구하고, (2) Inode가 이미 메모리에 캐시되어 있을 때 파일의 바이트 오프셋 5,000,000을 읽기 위해 필요한 디스크 블록 읽기 횟수를 구하시오.',
        steps: [
          '1단계 (간접 블록당 포인터 수): 한 블록(4,096B)을 4B 포인터로 나누면 N = 4096 / 4 = 1,024 (= 2^10)개의 포인터가 들어갑니다.',
          '2단계 (단계별 최대 용량): 직접 = 12 × 4KB = 48KB. 단일 간접 = 1,024 × 4KB = 4MB. 이중 간접 = 1,024^2 × 4KB = 4GB. 삼중 간접 = 1,024^3 × 4KB = 4TB. 총합 ≈ 4TB + 4GB + 4MB + 48KB (약 4.004TB).',
          '3단계 (바이트 오프셋의 논리 블록 번호 계산): 5,000,000 ÷ 4,096 = 몫 1,220 (나머지 2,880). 즉 0번부터 세어 1,220번째 데이터 블록에 해당합니다.',
          '4단계 (인덱스 계층 판별): 블록 0~11은 직접 포인터(12개), 블록 12~1,035는 단일 간접 포인터(1,024개) 범위입니다. 1,220 >= 1,036이므로 이중 간접 포인터 영역에 속합니다! (이중 간접 내 오프셋 = 1,220 - 1,036 = 184 → 1단계 엔트리 0, 2단계 엔트리 184).',
          '5단계 (필요 디스크 읽기 횟수): Inode는 메모리에 있으므로 (1) 이중 간접 블록 읽기 1회 + (2) 1단계 간접 블록 읽기 1회 + (3) 실제 데이터 블록 읽기 1회 = 총 3회의 디스크 읽기가 필요합니다.',
        ],
        answer:
          '(1) 최대 파일 크기 = 48KB + 4MB + 4GB + 4TB (약 4.004TB). (2) 바이트 오프셋 5,000,000(논리 블록 1,220)은 이중 간접 영역에 있으므로 총 3회의 디스크 읽기가 필요합니다.',
      },
      {
        title: '예제 2: EECS 482 P4 파일 생성(fs_create) 크래시 안전 쓰기 순서 증명',
        problem:
          '디렉터리 /a에 새 파일 b를 생성하려 한다. 현재 /a의 기존 디렉터리 데이터 블록들이 모두 가득 차 있어서, (A) 새 파일 b의 Inode 블록 I_b를 초기화하고, (B) b의 디렉터리 엔트리를 담을 새 디렉터리 데이터 블록 D_new를 할당해 기록하며, (C) 부모 디렉터리 /a의 Inode(I_a)에 D_new 블록 번호를 추가하고 size를 늘려야 한다. 어떤 순서로 disk_writeblock()을 호출해야 모든 크래시 시점에서 일관성이 유지되는지 증명하시오.',
        steps: [
          '1단계 (의존성 그래프 도출): 부모 Inode I_a는 새 디렉터리 블록 D_new를 가리키고, D_new의 엔트리는 새 파일 Inode I_b를 가리킵니다(I_a → D_new → I_b). 따라서 역순인 리프부터 루트 방향으로 써야 합니다.',
          '2단계 (1번째 쓰기 — I_b 기록): 먼저 새 파일 Inode I_b를 디스크에 씁니다. 직후 크래시해도 I_a와 D_new가 아직 디스크에 연결되지 않았으므로 /a에는 b가 존재하지 않으며, 재부팅 시 I_b 블록은 미참조 자유 블록으로 안전하게 회수됩니다.',
          '3단계 (2번째 쓰기 — D_new 기록): 이어서 b의 엔트리(name="b", inode_block=I_b)가 들어 있는 새 디렉터리 블록 D_new를 디스크에 씁니다. 직후 크래시해도 I_a가 아직 D_new를 가리키지 않으므로 여전히 생성 전의 완벽한 일관 상태입니다.',
          '4단계 (3번째 쓰기 — I_a 기록, 원자적 커밋 포인트): 마지막으로 부모 Inode I_a에 D_new를 추가해 디스크에 씁니다. 이 단일 블록 쓰기가 성공하는 순간 I_a → D_new → I_b 체인 전체가 이미 디스크에 유효하게 존재하므로 파일 /a/b가 원자적으로 탄생합니다.',
          '5단계 (반례 확인): 만약 I_a를 D_new보다 먼저 쓰면 크래시 시 /a가 쓰레기 디렉터리 엔트리를 읽게 되고, D_new를 I_b보다 먼저 쓰고 I_a까지 연결되면 /a/b가 초기화되지 않은 쓰레기 Inode를 가리켜 파일 시스템이 치명적으로 손상됩니다.',
        ],
        answer:
          '반드시 (1) disk_writeblock(I_b) → (2) disk_writeblock(D_new) → (3) disk_writeblock(I_a) 순서를 지켜야 합니다. 3번째 쓰기 직전 크래시는 "생성 전" 상태로, 직후 크래시는 "생성 완료" 상태로 완벽히 수렴합니다.',
      },
    ],
    codeExample: {
      title: 'EECS 482 P4 스타일 Hand-over-hand Locking 경로 탐색 & 크래시 안전 생성',
      language: 'cpp',
      code: `// 루트부터 부모 디렉터리까지 Hand-over-hand로 락을 옮겨 타며 탐색
// 성공 시 부모 디렉터리의 배타적 쓰기 락(unique_lock)을 쥔 상태로 반환
std::pair<uint32_t, std::unique_lock<std::shared_mutex>>
traverse_to_parent_for_write(const std::vector<std::string>& components,
                             const std::string& username) {
    uint32_t curr_block = ROOT_INODE_BLOCK;
    // 단일 깊이("/file")라면 루트 자체가 부모이므로 바로 쓰기 락 획득
    if (components.size() == 1) {
        std::unique_lock<std::shared_mutex> root_lk(block_locks[curr_block]);
        return {curr_block, std::move(root_lk)};
    }

    std::shared_lock<std::shared_mutex> curr_lk(block_locks[curr_block]);
    for (size_t i = 0; i < components.size() - 1; ++i) {
        fs_inode dir_inode;
        disk_readblock(curr_block, &dir_inode);
        verify_dir_and_owner(dir_inode, username);

        uint32_t next_block = find_entry_in_dir(dir_inode, components[i]);
        if (next_block == INVALID_BLOCK) throw NotFoundError();

        // 마지막 부모 디렉터리 직전이면 배타적 쓰기 락, 중간 경로면 공유 읽기 락
        if (i == components.size() - 2) {
            std::unique_lock<std::shared_mutex> next_lk(block_locks[next_block]);
            curr_lk.unlock();  // 반드시 자식 락을 잡은 뒤에 부모 락 해제!
            return {next_block, std::move(next_lk)};
        } else {
            std::shared_lock<std::shared_mutex> next_lk(block_locks[next_block]);
            curr_lk.unlock();  // Lock Coupling: 틈 없는 락 이양
            curr_lk = std::move(next_lk);
            curr_block = next_block;
        }
    }
    throw std::logic_error("unreachable");
}`,
      walkthrough: [
        '중간 디렉터리 탐색에는 std::shared_lock(읽기 락)을 사용하여 여러 클라이언트가 루트와 상위 디렉터리를 동시에 병렬 통과할 수 있도록 동시성을 극대화합니다.',
        '최종 수정 대상인 부모 디렉터리에 진입할 때만 std::unique_lock(쓰기 락)으로 전환해 같은 디렉터리 내 동시 생성/삭제 충돌을 방지합니다.',
        '항상 next_lk를 획득한 직후에 curr_lk.unlock()을 호출하는 Hand-over-hand 규율을 지켜, 탐색 도중 다른 스레드가 자식 디렉터리를 삭제하고 블록을 재할당하는 TOCTOU 경쟁을 원천 차단합니다.',
        '모든 스레드가 트리 위에서 아래(Root → Child) 방향으로만 락을 잡으므로 데드락(순환 대기)이 절대 발생하지 않습니다.',
        '이 함수가 반환한 부모 락을 보유한 상태에서 새 Inode 쓰기 → 디렉터리 블록 쓰기 순서를 수행하면 동시성과 크래시 일관성을 동시에 완벽히 달성합니다.',
      ],
    },
    pitfalls: [
      'Hand-over-hand locking에서 curr_lk.unlock()을 먼저 호출한 뒤 next_lk를 잡으면, 그 찰나에 다른 스레드가 next_block을 삭제·재할당해 완전히 엉뚱한 파일이나 디렉터리를 수정하는 치명적 레이스가 발생합니다.',
      '파일 삭제(fs_delete) 시 부모 디렉터리에서 엔트리를 지운 디스크 쓰기가 완료되기도 전에 삭제된 블록들을 메모리 free_blocks 풀에 반환하면, 다른 스레드가 그 블록을 덮어쓴 뒤 크래시할 때 기존 파일 시스템이 오염됩니다.',
      'Metadata Journaling에서 데이터 블록 쓰기 완료를 기다리지 않고 메타데이터 트랜잭션을 먼저 커밋(Writeback mode)하면, 크래시 후 파일의 새 블록이 이전 삭제된 민감 파일의 쓰레기 데이터를 노출하는 보안 취약점이 생깁니다.',
      '디렉터리 블록의 마지막 엔트리를 삭제하여 디렉터리 블록이 비게 되었을 때(EECS 482 P4), 부모 Inode의 blocks[] 배열을 압축(shift)하고 size를 줄이는 디스크 쓰기 순서를 어기면 빈 블록이 영구 누수되거나 엔트리가 유실됩니다.',
    ],
    practiceTask:
      '기존 파일 /a/b를 삭제하는 fs_delete("/a/b") 연산을 설계하세요. 파일 b가 데이터 블록 D1, D2를 가지고 있고 부모 디렉터리 /a의 기존 데이터 블록 D_a에 b의 엔트리가 들어 있을 때, (1) 필요한 락 획득 순서(Hand-over-hand)와 (2) 크래시 일관성을 보장하는 디스크 쓰기 및 자유 블록(free_blocks) 반환 순서를 단계별로 서술하세요.',
    practiceHint:
      '삭제할 파일 b도 다른 스레드가 현재 읽고/쓰고 있을 수 있으므로 부모 디렉터리 락을 쥔 상태에서 b의 배타적 락까지 함께 잡아야 합니다. 자유 블록 반환은 반드시 부모 디렉터리에서 b가 디스크상으로 완전히 끊어진 이후에 일어나야 합니다.',
    practiceSolution:
      '1) 락 획득: 루트부터 Hand-over-hand로 탐색해 부모 /a의 unique_lock을 잡고, D_a에서 b의 Inode 블록 번호 I_b를 찾은 뒤 자식 I_b의 unique_lock까지 추가로 획득합니다(부모 → 자식 순서 유지, 데드락 불가).\n2) 디스크 쓰기(원자적 분리): D_a에서 b의 엔트리를 비우고(inode_block = 0) disk_writeblock(D_a)를 수행합니다. (만약 D_a가 완전히 비어 제거해야 한다면 I_a에서 D_a를 빼고 disk_writeblock(I_a)를 수행합니다.)\n3) 크래시 안전성: disk_writeblock 직전 크래시 시 b는 온전히 존재하고, 직후 크래시 시 b는 /a에서 완전히 끊어졌으므로 재부팅 시 I_b, D1, D2가 자유 블록으로 회수됩니다.\n4) 메모리 자원 회수: 디스크 쓰기가 끝난 뒤에야 I_b, D1, D2(및 제거된 D_a)를 free_blocks에 반환하고, I_b 락과 부모 /a 락을 해제합니다.',
    quizzes: [
      {
        question: 'Unix 파일 시스템에서 블록 크기가 4KB, 블록 포인터 크기가 8B일 때, 단일 간접(Single Indirect) 포인터 1개가 가리킬 수 있는 최대 데이터 용량은?',
        options: ['512 KB', '2 MB', '4 MB', '8 MB'],
        answerIndex: 1,
        explanation:
          '한 블록(4,096B)에 들어가는 8B 포인터 개수는 4096 / 8 = 512개입니다. 각 포인터가 4KB 데이터 블록을 가리키므로 최대 용량은 512 × 4KB = 2,048KB = 2MB입니다.',
      },
      {
        question: 'EECS 482 P4 파일 서버에서 경로 탐색 시 Hand-over-hand Locking(Lock Coupling)을 구현할 때 반드시 지켜야 하는 규칙은?',
        options: [
          '자식 락을 먼저 잡은 뒤 부모 락을 잡는다',
          '부모 락을 먼저 푼 뒤 자식 락을 잡는다',
          '부모 락을 쥔 상태에서 자식 락을 먼저 획득한 뒤, 곧바로 부모 락을 해제한다',
          '파일 시스템 전체에 단 하나의 전역 뮤텍스만 잡는다',
        ],
        answerIndex: 2,
        explanation:
          '부모 락을 쥔 채 자식 락을 획득해야 그 틈에 자식이 삭제·재할당되는 TOCTOU 경쟁을 막고, 자식 락 획득 직후 부모 락을 풀어야 다른 스레드들이 상위 디렉터리를 병렬 통과할 수 있습니다.',
      },
      {
        question: 'ext4의 기본 모드인 Ordered Metadata Journaling(data=ordered)에서 새 데이터 블록을 파일에 추가할 때 반드시 지켜야 하는 디스크 기록 순서는?',
        options: [
          '저널 커밋(TxE) → 데이터 블록 쓰기 → 메타데이터 저널 기록',
          '데이터 블록을 제자리에 먼저 쓰기 완료 → 메타데이터를 저널에 기록 및 커밋(TxE) → 메타데이터 체크포인트',
          '메타데이터를 제자리에 먼저 쓰기 → 데이터 블록을 저널에 기록',
          '순서와 무관하게 디스크 스케줄러가 임의로 재배치해도 안전하다',
        ],
        answerIndex: 1,
        explanation:
          '데이터 블록이 디스크에 완전히 쓰인 뒤에야 이를 가리키는 메타데이터 트랜잭션을 저널에 커밋(TxE)해야, 크래시 복구 시 Inode가 이전 사용자의 쓰레기 데이터를 가리키는 사고를 막을 수 있습니다.',
      },
      {
        question: '파일 시스템에서 새 파일 생성 시 부모 디렉터리 블록(D_parent)을 새 파일의 Inode 블록(I_new)보다 먼저 디스크에 쓰고 직후 정전이 발생했다. 이때 발생하는 치명적 문제는?',
        options: [
          '디스크 공간 1블록이 영구적으로 미참조 누수된다',
          '부모 디렉터리가 초기화되지 않은 쓰레기 데이터를 담은 블록을 유효한 파일 Inode로 가리키게 되어 파일 시스템이 오염된다',
          '저널 크기가 2배로 줄어든다',
          '아무 문제 없이 새 파일이 정상 생성된다',
        ],
        answerIndex: 1,
        explanation:
          '포인터(부모)를 대상(자식 Inode)보다 먼저 디스크에 쓰면 크래시 후 파일 시스템이 초기화되지 않은 블록을 유효한 Inode로 오인하는 치명적 구조 손상(Dangling/Corrupt Pointer)이 발생합니다.',
      },
    ],
    resources: [
      {
        label: 'OSTEP — Files and Directories, FFS & Crash Consistency/Journaling (무료 교재)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        type: 'book',
      },
      {
        label: 'CMU 15-445 — Logging & Crash Recovery 개념 비교 참고',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
    ],
  },
};
