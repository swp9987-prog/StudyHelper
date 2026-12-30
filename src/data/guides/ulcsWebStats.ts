import { TopicStudyGuide } from '../../types';

export const ULCS_WEB_STATS_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 485 · Web Systems =====================
  'um-485-1': {
    summary:
      'EECS 485는 UMich에서 가장 인기 많은 실전 ULCS입니다. 전반부(P1~P3)는 HTTP·REST·세션 인증과 실전 웹 보안 3대 취약점(SQL Injection, XSS, CSRF)의 공격 원리와 방어 코드를 정확히 익히는 것이 핵심입니다.',
    keyPoints: [
      {
        title: 'HTTP 메서드·상태코드 & RESTful API',
        detail:
          'GET(조회·안전·멱등), POST(생성), PUT(교체·멱등), DELETE(삭제·멱등). 상태코드 200/201/302/400/401/403/404/500. 무상태(Stateless) HTTP 위에서 HttpOnly 쿠키 + 서버 세션으로 로그인을 유지합니다.',
      },
      {
        title: '웹 보안 3대 공격과 정석 방어',
        detail:
          '① SQL Injection: 문자열 연결 금지 → Parameterized Query(Prepared Statement: ?). ② XSS(스크립트 주입): HTML 이스케이핑(Jinja2/React 자동 이스케이프) + HttpOnly 쿠키. ③ CSRF(위조 요청): 예측 불가능한 CSRF 토큰 검증 + SameSite 쿠키.',
      },
      {
        title: '비밀번호 저장 정석: Salt + 단방향 해시',
        detail:
          '평문 저장·단순 SHA256은 레인보우 테이블에 뚫립니다. 사용자마다 랜덤 Salt를 붙이고 느린 해시(bcrypt/Argon2/PBKDF2)로 저장해야 합니다.',
      },
    ],
    codeOrExample: {
      title: 'SQL Injection 취약 코드 vs 안전한 Parameterized Query (Python)',
      content: `# ❌ SQL Injection 취약! (입력: ' OR '1'='1)
cur.execute(f"SELECT * FROM users WHERE username = '{username}'")

# ✅ 안전: Parameterized Query (코드와 데이터 분리!)
cur.execute("SELECT * FROM users WHERE username = ?", (username,))`,
    },
    pitfalls: [
      'XSS(공격자가 피해자 브라우저에서 JS 실행)와 CSRF(피해자가 로그인된 쿠키가 자동 첨부되어 공격자가 의도한 요청 전송)의 차이를 명확히 구분하세요.',
      '비밀번호 암호화(복호화 가능)와 비밀번호 해싱(단방향, 복호화 불가)을 헷갈리지 마세요. 비밀번호는 반드시 "단방향 해싱 + 랜덤 Salt"입니다.',
    ],
    practiceTask:
      'EECS 485 공식 사이트의 보안 섹션을 참고해, POST /delete-account 엔드포인트가 CSRF 공격에 왜 취약하고 CSRF 토큰이 이를 어떻게 막는지 3단계로 적어 보세요.',
    quizzes: [
      {
        question: 'SQL Injection 공격을 근본적으로 방어하기 위한 가장 표준적인 방법은?',
        options: [
          'HTTPS를 사용한다',
          'Parameterized Query (Prepared Statement)로 SQL 구문과 사용자 입력 데이터를 분리한다',
          '쿠키에 HttpOnly 속성을 추가한다',
          'POST 대신 GET을 사용한다',
        ],
        answerIndex: 1,
        explanation:
          'Parameterized Query는 입력값을 SQL 명령어가 아닌 순수 리터럴 데이터로만 바인딩하므로 쿼리 구조 변조를 원천 차단합니다.',
      },
      {
        question: '피해자가 로그인한 상태에서 악성 사이트 링크를 클릭했을 때, 브라우저가 자동으로 인증 쿠키를 실어 정상 서버로 원치 않는 상태 변경 요청을 보내게 만드는 공격은?',
        options: ['XSS', 'CSRF (Cross-Site Request Forgery)', 'SQL Injection', 'DDoS'],
        answerIndex: 1,
        explanation:
          'CSRF는 브라우저의 자동 쿠키 전송 특성을 악용하며, 서버가 발급한 예측 불가 CSRF 토큰 검증과 SameSite 쿠키 속성으로 방어합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 485 공식 코스 웹사이트',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'MDN Web Docs — HTTP & 웹 보안 개요 (한국어)',
        url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Overview',
        type: 'doc',
      },
    ],
  },

  'um-485-2': {
    summary:
      'EECS 485 P1(정적 사이트 생성기) → P2(Flask 서버 사이드 동적 페이지) → P3(React 클라이언트 사이드 동적 페이지)는 현대 웹 아키텍처의 진화 과정을 그대로 구현하는 프로젝트들입니다.',
    keyPoints: [
      {
        title: 'SSG vs SSR(Server-Side Rendering) vs CSR(React SPA)',
        detail:
          'SSG(빌드 시 HTML 생성, 초고속), SSR(요청마다 Flask/Jinja2가 DB를 읽어 완성된 HTML 반환, SEO 유리), CSR(초기 빈 HTML + JS 번들 로드 후 fetch로 REST JSON을 받아 React가 브라우저에서 렌더링, 부드러운 UX).',
      },
      {
        title: 'React 핵심: 선언적 UI, State, Props, useEffect',
        detail:
          'Props는 부모→자식 읽기 전용 데이터, State(useState)는 변경 시 자동 리렌더링을 트리거하는 상태입니다. useEffect로 마운트 시 API fetch를 수행하며, stale 요청을 막는 cleanup(ignore 플래그)이 EECS 485 P3 핵심 팁입니다!',
      },
      {
        title: 'REST JSON API 설계 & 무한 스크롤 페이지네이션',
        detail:
          'GET /api/v1/posts/?size=10&page=0 같은 일관된 JSON 응답과 next URL 링크로 프론트엔드와 백엔드를 깔끔하게 분리합니다.',
      },
    ],
    codeOrExample: {
      title: 'React useEffect 비동기 fetch + Race Condition 방지 (EECS 485 P3 패턴)',
      content: `useEffect(() => {
  let ignoreStaleRequest = false;

  fetch(url, { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (!ignoreStaleRequest) setPosts(data.results);
    });

  return () => { ignoreStaleRequest = true; };   // cleanup!
}, [url]);`,
    },
    pitfalls: [
      'React state 배열/객체를 push()로 직접 수정(Mutate)하면 참조가 바뀌지 않아 리렌더링이 일어나지 않습니다. 항상 setItems([...items, newItem])처럼 새 참조를 넘기세요.',
      'useEffect 의존성 배열([])을 빼먹고 안에서 setState를 호출하면 무한 API 요청 루프에 빠집니다!',
    ],
    practiceTask:
      '같은 "좋아요 버튼 클릭" 기능이 SSR(P2: form POST → 302 redirect → 전체 새로고침)과 CSR(P3: fetch POST → setState 부분 갱신)에서 네트워크 요청 횟수와 UX가 어떻게 다른지 비교해 보세요.',
    quizzes: [
      {
        question: 'React의 useEffect 안에서 fetch()로 데이터를 받아올 때 cleanup 함수에서 ignoreStaleRequest = true를 설정하는 주된 이유는?',
        options: [
          'HTTPS 암호화를 켜기 위해',
          '컴포넌트가 언마운트되거나 url이 바뀐 뒤 늦게 도착한 이전 응답이 최신 state를 덮어쓰는 Race Condition을 막기 위해',
          '브라우저 캐시를 삭제하기 위해',
          'SQL 쿼리를 최적화하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '네트워크 응답 순서는 보장되지 않으므로, 이전 요청이 나중에 도착해도 무시(ignore)하도록 cleanup 플래그를 둡니다.',
      },
      {
        question: '서버가 요청마다 DB에서 데이터를 조회해 완성된 HTML 문서를 만들어 브라우저로 보내주는 렌더링 방식은?',
        options: ['CSR (Client-Side Rendering)', 'SSR (Server-Side Rendering)', 'DNS Caching', 'MapReduce'],
        answerIndex: 1,
        explanation:
          'SSR(예: Flask + Jinja2)은 서버에서 HTML을 완성해 내려주므로 초기 콘텐츠 표시와 검색 엔진 최적화(SEO)에 유리합니다.',
      },
    ],
    resources: [
      {
        label: 'React 공식 튜토리얼 (Learn React)',
        url: 'https://react.dev/learn',
        type: 'doc',
      },
      {
        label: 'UMich EECS 485 공식 사이트 (P1~P3 Web Architecture)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
    ],
  },

  'um-485-3': {
    summary:
      'EECS 485 P4(MapReduce)와 P5(분산 검색엔진)의 토대가 되는 TCP/UDP 소켓 통신과 멀티스레드 서버 프로그래밍입니다. TCP 바이트 스트림에서 JSON 메시지를 안전하게 주고받고 UDP 하트비트로 워커 생존을 감시합니다.',
    keyPoints: [
      {
        title: 'TCP vs UDP in Distributed Systems (485 P4 구조!)',
        detail:
          '중요한 작업 지시·완료 보고 메시지는 신뢰성이 보장되는 TCP(SOCK_STREAM)로 보내고, 주기적인 생존 신호(Heartbeat)는 가볍고 비연결형인 UDP(SOCK_DGRAM)로 보냅니다.',
      },
      {
        title: 'TCP 서버 5단계 & SO_REUSEADDR & Timeout',
        detail:
          'socket() → setsockopt(SO_REUSEADDR) → bind() → listen() → accept() → recv()/send(). 종료 시그널(shutdown)을 깔끔하게 처리하려면 sock.settimeout(1.0)으로 주기적으로 종료 플래그를 확인합니다.',
      },
      {
        title: '멀티스레드 동시성 주의점',
        detail:
          'TCP 리스너 스레드, UDP 하트비트 감시 스레드, 메인 스레드가 공유 상태(워커 목록, 작업 큐)에 접근할 때는 반드시 스레드 안전(Lock / queue.Queue)하게 설계해야 합니다.',
      },
    ],
    codeOrExample: {
      title: 'EECS 485 스타일: Timeout 있는 TCP JSON 수신 서버 (Python)',
      content: `import json, socket

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind(("localhost", 6000))
    sock.listen()
    sock.settimeout(1.0)              # shutdown 플래그를 1초마다 확인 가능!

    while not signals["shutdown"]:
        try:
            conn, addr = sock.accept()
        except socket.timeout:
            continue
        with conn:
            chunks = []
            while data := conn.recv(4096):
                chunks.append(data)
            msg = json.loads(b"".join(chunks).decode("utf-8"))`,
    },
    pitfalls: [
      'TCP는 바이트 스트림이므로 큰 JSON 메시지를 한 번의 recv(4096)로 다 받을 수 없습니다! 반드시 빈 바이트(b"")가 올 때까지 루프로 모아 합쳐야 합니다.',
      'while not shutdown: pass 같은 Busy Waiting 루프는 CPU를 100% 점유해 오토그레이더에서 감점됩니다. time.sleep(0.1)이나 socket.settimeout(), Condition Variable을 쓰세요!',
    ],
    practiceTask:
      '로컬에서 TCP로 JSON 메시지를 보내는 클라이언트와, UDP로 2초마다 {"message_type": "heartbeat"}를 전송하는 워커 스크립트를 Python으로 직접 띄워 테스트해 보세요.',
    quizzes: [
      {
        question: 'TCP 소켓에서 큰 JSON 데이터를 수신할 때 recv(4096)를 한 번만 호출하면 안 되고 while 루프로 모아야 하는 이유는?',
        options: [
          'Python socket 버그 때문에',
          'TCP는 메시지 경계가 없는 바이트 스트림이므로 패킷이 여러 조각으로 나뉘어 도착할 수 있기 때문',
          'UDP보다 속도가 느려서',
          'JSON은 4096바이트를 넘을 수 없어서',
        ],
        answerIndex: 1,
        explanation:
          'TCP는 바이트 스트림 프로토콜이라 송신자가 sendall() 한 번에 보낸 데이터도 수신 측 recv()에서 여러 번에 나눠 들어올 수 있습니다.',
      },
      {
        question: 'EECS 485 MapReduce 같은 분산 시스템에서 Worker의 주기적 생존 신호(Heartbeat) 전송에 TCP 대신 UDP가 자주 쓰이는 이유는?',
        options: [
          'UDP가 100% 패킷 도착을 보장해서',
          '연결 수립(3-Way Handshake) 오버헤드가 없고, 가끔 1개 유실돼도 다음 주기 하트비트로 자연스럽게 복구되기 때문',
          'UDP는 암호화가 기본 내장되어서',
          'TCP는 포트를 쓸 수 없어서',
        ],
        answerIndex: 1,
        explanation:
          '하트비트는 주기적으로 계속 보내는 가벼운 상태 신호이므로 연결 유지 비용이 없는 UDP가 훨씬 효율적입니다.',
      },
    ],
    resources: [
      {
        label: 'Python socket 공식 문서 & 튜토리얼',
        url: 'https://docs.python.org/ko/3/library/socket.html',
        type: 'doc',
      },
      {
        label: 'UMich EECS 485 공식 사이트 (Networking & Sockets)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
    ],
  },

  'um-485-4': {
    summary:
      'EECS 485 P4(MapReduce 프레임워크 직접 구현!)는 페타바이트급 데이터를 수백 대 컴퓨터에 분산 처리하는 구글 MapReduce 패러다임과 장애 복구(Fault Tolerance)를 다룹니다.',
    keyPoints: [
      {
        title: 'Map → Partition → Sort/Group → Reduce 4단계',
        detail:
          'Map(입력 → (key, value) 쌍 생성) → Partition(hash(key) % num_reducers로 같은 키를 같은 리듀서에 배정) → Group/Sort(외부 병합 정렬 heapq.merge로 키별 정렬!) → Reduce(키별 집계 출력).',
      },
      {
        title: 'Manager-Worker 아키텍처 & Fault Tolerance',
        detail:
          'Manager가 작업을 분배하고 Worker의 Heartbeat를 감시합니다. 특정 Worker가 일정 시간(예: 10초) 응답 없으면 죽은 것(Dead)으로 판정하고 그 Worker가 맡았던 미완료 작업을 살아있는 다른 Worker에게 재할당합니다!',
      },
      {
        title: 'Straggler(지연 노드)와 멱등성(Idempotency)',
        detail:
          'Map과 Reduce 함수가 순수·결정적(부작용 없음)이어야 실패한 작업을 안전하게 재실행하거나 느린 작업을 백업 실행(Speculative Execution)해도 최종 결과가 같습니다.',
      },
    ],
    codeOrExample: {
      title: 'WordCount MapReduce 데이터 흐름',
      content: `입력: "Go Blue Go" / "Blue Team"
1. Map:
   ("Go", 1), ("Blue", 1), ("Go", 1)  |  ("Blue", 1), ("Team", 1)
2. Partition (hash(k) % R) & Sort/Group:
   Reducer 0: ("Blue", [1, 1]), ("Team", [1])
   Reducer 1: ("Go", [1, 1])
3. Reduce:
   ("Blue", 2), ("Team", 1), ("Go", 2)

※ 메모리 절약 핵심: 전체 파일을 RAM에 올리지 말고 heapq.merge() + itertools.groupby()로 스트리밍 처리!`,
    },
    pitfalls: [
      'Reduce 단계에서 모든 Map 출력 파일을 리스트로 한꺼번에 읽으면 대용량 입력 시 메모리 초과가 납니다. 파일별 정렬 후 heapq.merge()와 itertools.groupby()로 스트리밍 그룹핑해야 합니다.',
      'Worker가 죽었을 때 진행 중이던(Busy) 작업만 재할당할 뿐 아니라, 이미 완료된 작업이 아닌지 상태 관리를 정확히 해야 중복 실행을 막습니다.',
    ],
    practiceTask:
      '수백만 개의 웹 로그 파일에서 "가장 많이 방문된 URL Top 10"을 구하는 2단계 MapReduce 파이프라인의 Map/Reduce 입출력 (key, value) 쌍을 설계해 보세요.',
    quizzes: [
      {
        question: 'MapReduce에서 Map 출력의 (key, value) 쌍을 어느 Reducer로 보낼지 결정할 때 hash(key) % num_reducers를 사용하는 이유는?',
        options: [
          '키를 암호화하기 위해',
          '서로 다른 Mapper에서 나온 "동일한 key"가 반드시 같은 Reducer로 모이도록 보장하기 위해',
          '파일 크기를 줄이기 위해',
          '네트워크 포트를 고르기 위해',
        ],
        answerIndex: 1,
        explanation:
          '같은 키에 대한 모든 값들이 하나의 Reducer에 모여야 정확한 집계(합계, 역색인 등)를 계산할 수 있습니다.',
      },
      {
        question: 'MapReduce에서 실행 중이던 Worker가 갑자기 크래시(다운)되었을 때 Manager가 시스템을 복구하는 방식은?',
        options: [
          '전체 Job을 처음부터 취소하고 에러를 반환한다',
          'Heartbeat 타임아웃으로 Worker 장애를 감지하고, 해당 Worker의 미완료 태스크를 다른 유휴 Worker에게 재할당한다',
          'Manager도 함께 종료한다',
          '해당 데이터를 결과에서 제외한다',
        ],
        answerIndex: 1,
        explanation:
          'MapReduce의 핵심 강점이 바로 장애 허용성(Fault Tolerance)이며, Manager가 죽은 Worker의 작업을 다른 살아있는 Worker에게 자동 재스케줄링합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 485 공식 사이트 (MapReduce & Distributed Systems)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'Google MapReduce 원논문 (Dean & Ghemawat, 2004)',
        url: 'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',
        type: 'doc',
      },
    ],
  },

  'um-485-5': {
    summary:
      'EECS 485 최종 프로젝트 P5(구글 스타일 분산 검색 엔진!)입니다. MapReduce로 역색인(Inverted Index)을 구축하고, TF-IDF 텍스트 관련도와 PageRank 링크 권위도를 결합해 검색 결과를 랭킹합니다.',
    keyPoints: [
      {
        title: '역색인 (Inverted Index)과 샤딩(Sharding)',
        detail:
          '문서→단어가 아니라 "단어 → 그 단어가 등장한 (문서 ID, 빈도, 정규화 가중치) 목록"으로 뒤집어 저장합니다. 대규모 인덱스는 doc_id % 3처럼 여러 Index Server에 분산(Sharding)해 병렬 검색합니다.',
      },
      {
        title: 'TF-IDF와 코사인 유사도',
        detail:
          'TF(문서 내 단어 빈도) × IDF(log(전체 문서 수 / 단어 등장 문서 수): 흔한 단어 "the"의 가중치는 낮추고 희귀 핵심어 가중치는 높임!). 질의 벡터와 문서 벡터의 코사인 유사도로 텍스트 점수를 계산합니다.',
      },
      {
        title: 'PageRank (랜덤 서퍼 모델)',
        detail:
          '중요한 페이지로부터 링크를 많이 받는 페이지가 중요합니다! PR(p) = (1-d)/N + d · Σ(PR(q)/outdeg(q)). 댐핑 팩터 d=0.85(15% 확률로 아무 페이지로 순간이동)로 막다른 페이지(Sink)와 고립 루프 문제를 해결합니다.',
      },
    ],
    codeOrExample: {
      title: 'TF-IDF & PageRank 결합 최종 검색 점수 (EECS 485 P5)',
      content: `1. IDF(t) = log10( N / n_t )   (N: 전체 문서 수, n_t: 단어 t 포함 문서 수)
2. TF-IDF 코사인 유사도 = (q · d) / (||q|| · ||d||)
3. PageRank 반복 수렴:
     PR_new(p) = (1 - d) / N + d * Σ_{q → p} ( PR_old(q) / outdegree(q) )
4. 최종 점수 = w × PageRank(d) + (1 - w) × tfidf_cosine(q, d)`,
    },
    pitfalls: [
      '나가는 링크가 0개인 Sink 페이지에 도달하면 PageRank 총합(1.0)이 새어 나갑니다. Sink의 점수를 전체 N개 페이지에 균등 분배해야 총합 1이 보존됩니다.',
      '검색 질의에서 "모든 질의 단어를 포함하는 문서(AND)"만 후보로 뽑아 교집합을 구할 때, 각 단어의 포스팅 리스트를 정렬해 두면 선형 시간 병합으로 빠르게 교집합을 구할 수 있습니다.',
    ],
    practiceTask:
      '페이지 A→B, B→C, C→A, A→C인 3노드 미니 웹 그래프에서 초기 PR=1/3, d=0.85로 1회 PageRank 업데이트를 손으로 계산해 보고 총합이 여전히 1인지 확인해 보세요.',
    quizzes: [
      {
        question: '검색 엔진의 TF-IDF에서 IDF(Inverse Document Frequency) 항이 수행하는 핵심 역할은?',
        options: [
          '문서 길이가 길수록 무조건 높은 점수를 준다',
          '거의 모든 문서에 흔하게 등장하는 단어("the", "is")의 가중치는 낮추고, 특정 주제를 구별하는 희귀 단어의 가중치를 높인다',
          '웹페이지의 하이퍼링크 개수를 센다',
          '단어를 알파벳순으로 정렬한다',
        ],
        answerIndex: 1,
        explanation:
          'IDF = log(N / n_t)이므로 모든 문서에 나오는 단어(n_t = N)는 log(1) = 0이 되어 검색 점수에 영향을 주지 못합니다.',
      },
      {
        question: 'PageRank 공식의 댐핑 팩터 d(=0.85)와 (1 - d)/N 항이 도입된 기하학적·알고리즘적 이유는?',
        options: [
          '계산 속도를 늦추기 위해',
          '웹 서퍼가 링크 루프(Spider Trap)나 막다른 길에 갇히지 않고 일정 확률로 임의 페이지로 이동해 고유한 정상 분포로 수렴하게 하기 위해',
          'TF-IDF를 대체하기 위해',
          'HTML 태그를 파싱하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '랜덤 텔레포트 항 (1-d)/N 덕분에 전이 행렬이 기약·비주기(Ergodic)가 되어 어떤 초기값에서 시작해도 유일한 PageRank 벡터로 수렴합니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 485 공식 사이트 (Search Engine, TF-IDF, PageRank)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'Wikipedia — TF-IDF와 페이지랭크',
        url: 'https://ko.wikipedia.org/wiki/TF-IDF',
        type: 'doc',
      },
    ],
  },

  // ===================== STATS 250 / 412 · Probability & Statistics =====================
  'um-stat-1': {
    summary:
      '조건부 확률과 베이즈 정리는 새로운 데이터를 관측했을 때 확률을 논리적으로 갱신하는 규칙입니다. STATS 412와 EECS 445(머신러닝)·EECS 280 P5(나이브 베이즈 분류기)에 바로 쓰입니다.',
    keyPoints: [
      {
        title: '조건부 확률과 독립성',
        detail:
          'P(A|B) = P(A ∩ B) / P(B). 독립 사건은 P(A ∩ B) = P(A)P(B)를 만족합니다.',
      },
      {
        title: '전확률 공식 & 베이즈 정리',
        detail:
          'P(H|E) = [P(E|H) · P(H)] / Σ P(E|H_i)P(H_i). 사전확률(Prior) × 가능도(Likelihood) → 사후확률(Posterior).',
      },
      {
        title: '기저율 오류 (Base Rate Fallacy)',
        detail:
          '유병률이 1%인 병에서 정확도 99% 검사가 양성이 나와도 실제 환자일 확률은 약 50% 미만입니다. 사전확률 P(H)를 무시하면 치명적 오판을 합니다.',
      },
    ],
    codeOrExample: {
      title: '베이즈 정리 진단 검사 계산',
      content: `P(병) = 0.01,  P(+|병) = 0.99,  P(+|정상) = 0.05
P(+) = 0.99×0.01 + 0.05×0.99 = 0.0594
P(병|+) = 0.0099 / 0.0594 ≈ 16.7%`,
    },
    pitfalls: [
      '배반 사건(A ∩ B = ∅)과 독립 사건을 혼동하지 마세요. 확률이 양수인 두 배반 사건은 절대 독립이 될 수 없습니다!',
      'P(A|B)와 P(B|A)를 같다고 착각하지 마세요.',
    ],
    practiceTask:
      '스팸 비율 20%, 스팸 중 "free" 등장 60%, 정상 메일 중 "free" 등장 5%일 때 P(스팸|"free")를 베이즈 정리로 계산해 보세요.',
    quizzes: [
      {
        question: '확률이 0보다 큰 두 사건 A, B가 서로 배반(A ∩ B = ∅)일 때 A와 B의 관계는?',
        options: ['항상 독립이다', '절대 독립이 될 수 없다 (강한 종속)', 'P(A|B)=P(A)', 'P(A∩B)=P(A)P(B)'],
        answerIndex: 1,
        explanation: 'P(A∩B) = 0 ≠ P(A)P(B) > 0이므로 독립이 아닙니다.',
      },
      {
        question: '베이즈 정리 P(H|E) = P(E|H)P(H) / P(E)에서 P(H)의 명칭은?',
        options: ['사후 확률 (Posterior)', '사전 확률 (Prior)', '가능도 (Likelihood)', '유의수준'],
        answerIndex: 1,
        explanation: '데이터 E를 보기 전 가설 H의 확률이 사전 확률(Prior)입니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory — 베이즈 추론 인터랙티브 시각화',
        url: 'https://seeing-theory.brown.edu/bayesian-inference/index.html',
        type: 'interactive',
      },
      {
        label: 'Khan Academy — 조건부 확률 & 베이즈 정리',
        url: 'https://www.khanacademy.org/math/statistics-probability/probability-library',
        type: 'video',
      },
    ],
  },

  'um-stat-2': {
    summary:
      '기댓값의 선형성(독립 여부 무관!)과 지시 확률변수 트릭은 EECS 376 랜덤화 알고리즘 분석(Randomized QuickSort 기댓값 O(N log N) 증명!)의 핵심 도구입니다.',
    keyPoints: [
      {
        title: '기댓값의 선형성 (Linearity of Expectation)',
        detail:
          'E[aX + bY] = aE[X] + bE[Y]는 X, Y가 종속이어도 항상 성립합니다. 복잡한 합의 기댓값을 0/1 지시 확률변수(Indicator RV)의 합으로 쪼개 쉽게 구합니다.',
      },
      {
        title: '분산 공식과 성질',
        detail:
          'Var(X) = E[X²] - (E[X])², Var(aX + b) = a²Var(X). 독립일 때만 Var(X + Y) = Var(X) + Var(Y).',
      },
      {
        title: '공분산과 상관계수',
        detail:
          'Cov(X,Y) = E[XY] - E[X]E[Y], 상관계수 ρ = Cov(X,Y)/(σ_X σ_Y) ∈ [-1, 1].',
      },
    ],
    codeOrExample: {
      title: '핵심 성질 치트시트',
      content: `E[aX + bY + c] = aE[X] + bE[Y] + c        (독립 불필요!)
Var(X)         = E[X²] - (E[X])²
Var(aX + b)    = a² Var(X)
Var(X + Y)     = Var(X) + Var(Y) + 2Cov(X, Y)`,
    },
    pitfalls: [
      'Cov(X, Y) = 0이라고 해서 두 변수가 반드시 독립인 것은 아닙니다(비선형 종속 가능).',
      'Var(X - Y) = Var(X) + Var(Y) (독립일 때)입니다! 빼기라고 해서 분산을 빼면 안 됩니다!',
    ],
    practiceTask:
      '독립인 두 확률변수 X, Y(Var(X)=4, Var(Y)=9)에 대해 Var(2X - Y + 7)을 계산해 보세요(정답: 4×4 + 9 = 25).',
    quizzes: [
      {
        question: '서로 독립인 확률변수 X, Y에 대해 Var(X) = 3, Var(Y) = 5일 때 Var(X - Y)의 값은?',
        options: ['-2', '2', '8', '15'],
        answerIndex: 2,
        explanation: 'Var(X - Y) = Var(X) + (-1)²Var(Y) = 3 + 5 = 8입니다.',
      },
      {
        question: 'E[X + Y] = E[X] + E[Y]가 성립하기 위해 필요한 조건은?',
        options: ['X와 Y가 독립이어야 한다', '기댓값이 존재하면 독립 여부와 무관하게 항상 성립한다', '정규분포여야 한다', 'Cov=0이어야 한다'],
        answerIndex: 1,
        explanation: '기댓값의 선형성은 변수 간 독립성과 상관없이 언제나 성립합니다.',
      },
    ],
    resources: [
      {
        label: 'MIT 18.05 — Expectation, Variance & Covariance',
        url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
        type: 'book',
      },
      {
        label: 'Seeing Theory — 기댓값과 분산 시각화',
        url: 'https://seeing-theory.brown.edu/basic-probability/index.html',
        type: 'interactive',
      },
    ],
  },

  'um-stat-3': {
    summary:
      '이항·푸아송·지수·정규 분포가 현실의 어떤 확률 과정을 모델링하는지 1:1로 매칭하고, 표준정규분포 Z-score 변환으로 구간 확률을 빠르게 계산합니다.',
    keyPoints: [
      {
        title: '이산 분포: Bernoulli, Binomial, Geometric, Poisson',
        detail:
          'Binomial(n,p): n회 중 성공 횟수(E=np, Var=np(1-p)). Geometric(p): 첫 성공까지 시행 횟수(E=1/p). Poisson(λ): 단위 시간당 사건 발생 횟수(E=Var=λ).',
      },
      {
        title: '연속 분포: Uniform, Exponential, Normal',
        detail:
          'Exponential(λ): 푸아송 사건 간 대기 시간(E=1/λ, 무기억성 P(T>s+t|T>s)=P(T>t)). Normal(μ, σ²): 자연 오차·표본평균의 종 모양 분포.',
      },
      {
        title: 'Z-score 표준화 & 68-95-99.7 법칙',
        detail:
          'Z = (X - μ)/σ ~ N(0,1). ±1σ에 68%, ±2σ에 95%, ±3σ에 99.7%가 분포합니다.',
      },
    ],
    codeOrExample: {
      title: '주요 분포 평균·분산 요약',
      content: `Binomial(n, p)     : E = np,    Var = np(1 - p)
Geometric(p)       : E = 1/p,   Var = (1 - p)/p²
Poisson(λ)         : E = λ,     Var = λ
Exponential(λ)     : E = 1/λ,   Var = 1/λ²  (유일한 연속 무기억 분포!)
Normal(μ, σ²)      : E = μ,     Var = σ²`,
    },
    pitfalls: [
      '연속 확률분포에서는 특정 한 점의 확률 P(X = c)가 항상 0입니다.',
      '지수분포 Exp(λ)의 평균은 λ가 아니라 1/λ입니다(비율 λ가 클수록 대기시간은 짧아짐).',
    ],
    practiceTask:
      '서버에 평균 분당 4회 요청이 도착할 때(Poisson λ=4), 1분간 요청이 0번 올 확률 e^(-4)와 다음 요청까지 평균 대기시간(0.25분)을 계산해 보세요.',
    quizzes: [
      {
        question: '웹 서버에 평균 초당 5개의 요청이 무작위로 들어올 때, "다음 요청이 올 때까지의 대기 시간"을 모델링하는 분포는?',
        options: ['이항분포', '지수분포 (Exponential)', '균등분포', '베르누이분포'],
        answerIndex: 1,
        explanation: '포아송 과정에서 단위 시간당 횟수는 푸아송분포, 사건 사이의 대기 시간은 지수분포를 따릅니다.',
      },
      {
        question: '연속 확률변수 X ~ N(10, 4)에 대해 P(X = 10)의 값은?',
        options: ['0', '0.5', '0.25', '1'],
        answerIndex: 0,
        explanation: '연속 확률분포에서 단일 점의 확률(면적)은 항상 0입니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory — Probability Distributions 데모',
        url: 'https://seeing-theory.brown.edu/probability-distributions/index.html',
        type: 'interactive',
      },
      {
        label: 'Khan Academy — Random Variables & Distributions',
        url: 'https://www.khanacademy.org/math/statistics-probability/random-variables-stats-library',
        type: 'video',
      },
    ],
  },

  'um-stat-4': {
    summary:
      '큰 수의 법칙(LLN)과 중심극한정리(CLT)는 표본 데이터로부터 모집단을 추론하는 통계학의 근간입니다. 표준오차(σ/√n)와 신뢰구간의 정확한 해석을 익힙니다.',
    keyPoints: [
      {
        title: '큰 수의 법칙 (LLN)',
        detail:
          '표본 크기 n이 커질수록 표본평균 X̄는 모평균 μ에 확률적으로 수렴합니다.',
      },
      {
        title: '중심극한정리 (CLT)',
        detail:
          '모집단 분포 모양과 무관하게 i.i.d. 표본 크기 n이 충분히 크면 X̄ ≈ N(μ, σ²/n)을 따릅니다.',
      },
      {
        title: '표준오차(SE = σ/√n)와 95% 신뢰구간',
        detail:
          '오차 한계를 절반으로 줄이려면 표본을 4배 모아야 합니다. 95% CI = X̄ ± 1.96 × (s/√n) (소표본이고 σ 모르면 t-분포 임계값 사용).',
      },
    ],
    codeOrExample: {
      title: 'CLT & 신뢰구간 핵심 공식',
      content: `표본평균 분포:   X̄ ≈ N(μ, σ² / n)
표준오차 (SE):   σ / √n
95% 신뢰구간:    X̄ ± z_{0.025} × (σ / √n)   (z_{0.025} ≈ 1.96)`,
    },
    pitfalls: [
      '95% 신뢰구간은 "모평균이 이 고정 구간 안에 있을 확률이 95%"가 아니라, "이 절차로 구간을 반복 생성할 때 95%의 구간이 참 모평균을 포함함"을 의미합니다.',
      '모표준편차 σ를 모르고 표본표준편차 s를 대신 쓰면 Z-분포 대신 자유도 n-1인 t-분포를 써야 합니다.',
    ],
    practiceTask:
      'Seeing Theory CLT 시뮬레이터에서 비대칭 분포를 선택하고 n=2 vs n=30일 때 표본평균 분포의 모양과 분산 축소(1/n)를 직접 비교해 보세요.',
    quizzes: [
      {
        question: '신뢰구간의 폭(표준오차 σ/√n)을 현재의 1/3로 줄이려면 표본 크기 n을 몇 배로 늘려야 할까요?',
        options: ['3배', '6배', '9배', '27배'],
        answerIndex: 2,
        explanation: '표준오차는 1/√n에 비례하므로 폭을 1/3로 줄이려면 표본을 3² = 9배 늘려야 합니다.',
      },
      {
        question: '중심극한정리(CLT)가 말해주는 바는?',
        options: [
          '표본이 커지면 모집단 자체가 정규분포가 된다',
          '충분히 큰 i.i.d. 표본의 표본평균 분포가 원래 분포 모양과 무관하게 정규분포에 근사한다',
          '모든 표본의 분산은 1이다',
          '평균과 중앙값은 항상 같다',
        ],
        answerIndex: 1,
        explanation: '모집단이 비대칭이어도 표본평균(또는 표본합)의 분포가 정규분포로 수렴합니다.',
      },
    ],
    resources: [
      {
        label: 'Seeing Theory — 중심극한정리(CLT) 인터랙티브',
        url: 'https://seeing-theory.brown.edu/probability-distributions/index.html#section3',
        type: 'interactive',
      },
      {
        label: 'Khan Academy — Sampling Distributions & CLT',
        url: 'https://www.khanacademy.org/math/statistics-probability/sampling-distributions-library',
        type: 'video',
      },
    ],
  },

  'um-stat-5': {
    summary:
      '최대우도추정(MLE)은 머신러닝의 Cross-Entropy·MSE 손실함수가 유도되는 수학적 뿌리이며, 가설검정(t-test, p-value)은 데이터 기반 의사결정과 A/B 테스트의 핵심입니다.',
    keyPoints: [
      {
        title: '최대우도추정 (MLE)',
        detail:
          '관측 데이터 x₁,...,xₙ이 나올 가능도 L(θ) = Π f(xᵢ|θ)를 최대화하는 θ를 찾습니다. 로그 가능도 ℓ(θ) = Σ log f(xᵢ|θ)를 미분해 0으로 두고 풉니다.',
      },
      {
        title: '가설검정 & 제1종·제2종 오류',
        detail:
          '귀무가설 H₀(차이 없음) vs 대립가설 H₁. 제1종 오류(α): H₀가 참인데 기각(거짓 양성). 제2종 오류(β): H₀가 거짓인데 기각 실패(검정력 Power = 1 - β).',
      },
      {
        title: 'p-value의 정확한 정의',
        detail:
          'p-value = P(관측 결과 이상으로 극단적 데이터 | H₀가 참). p < α(0.05)이면 H₀를 기각합니다.',
      },
    ],
    codeOrExample: {
      title: 'MLE 유도 3단계 (베르누이 시행 n번 중 k번 성공)',
      content: `1. 가능도:      L(p) = p^k (1 - p)^(n - k)
2. 로그 가능도: ℓ(p) = k ln(p) + (n - k) ln(1 - p)
3. 미분 = 0:    k/p - (n - k)/(1 - p) = 0  →  p̂_MLE = k / n`,
    },
    pitfalls: [
      'p-value는 절대 "귀무가설 H₀가 참일 확률"이 아닙니다!',
      'p-value가 0.05보다 크다고 해서 "H₀가 참임이 증명되었다"가 아니라 "H₀를 기각할 충분한 증거가 부족하다(Fail to reject H₀)"가 정확한 표현입니다.',
    ],
    practiceTask:
      '지수분포 Exp(λ)에서 i.i.d. 표본 x₁,...,xₙ을 관측했을 때 로그 가능도를 미분해 λ의 MLE가 1 / X̄임을 직접 유도해 보세요.',
    quizzes: [
      {
        question: '가설검정 결과 p-value = 0.01을 얻었을 때 올바른 해석은?',
        options: [
          '귀무가설 H₀가 참일 확률이 1%이다',
          'H₀가 참이라는 가정하에 지금처럼 극단적인 관측 결과가 우연히 나올 확률이 1%이다',
          '실험의 99%가 성공했다',
          '제2종 오류 확률이 1%이다',
        ],
        answerIndex: 1,
        explanation: 'p-value는 H₀ 가정하의 조건부 확률 P(극단적 데이터 | H₀)입니다.',
      },
      {
        question: '실제로는 신약의 효과가 없는데(H₀가 참) 효과가 있다고 잘못 결론 내려 H₀를 기각하는 오류는?',
        options: ['제1종 오류 (Type I Error, α)', '제2종 오류 (Type II Error, β)', '과적합', '표준오차'],
        answerIndex: 0,
        explanation: '참인 귀무가설을 기각하는 거짓 양성이 제1종 오류(α)입니다.',
      },
    ],
    resources: [
      {
        label: 'StatQuest — p-value, t-test, MLE 직관 영상 목록',
        url: 'https://statquest.org/video-index/',
        type: 'video',
      },
      {
        label: 'Seeing Theory — Frequentist Inference',
        url: 'https://seeing-theory.brown.edu/frequentist-inference/index.html',
        type: 'interactive',
      },
    ],
  },
};
