import { TopicStudyGuide } from '../../types';

export const EECS484_GUIDES: Record<string, TopicStudyGuide> = {
  // ===================== EECS 484 · Database Management Systems =====================
  'um-484-1': {
    summary:
      '관계형 데이터베이스 설계의 출발점은 현실 세계의 요구사항을 ER(Entity-Relationship) 모델로 정밀하게 추상화하고, 이를 중복과 갱신 이상(Anomaly)이 없는 관계형 스키마로 변환하는 것입니다. UMich EECS 484 P1(Fakebook ER 모델링 및 스키마 설계)에서는 약한 엔티티, 다대다 관계, ISA 계층, 순환 참조 제약을 Oracle SQL DDL로 완벽히 옮겨야 하며, 중간고사에서는 함수적 종속성(FD), 후보 키 탐색, 그리고 3NF와 BCNF 분해의 무손실성/종속성 보존 트레이드오프가 핵심으로 출제됩니다.',
    sections: [
      {
        heading: '1. 관계형 모델의 무결성 제약과 ER-to-Relational 변환 규칙',
        body: [
          '관계형 모델(Relational Model)에서 릴레이션(테이블)은 튜플(행)들의 수학적 집합(Set)이며, 스키마의 신뢰성은 키 제약(Key Constraint)과 참조 무결성(Referential Integrity)으로 지탱됩니다. 슈퍼 키(Superkey)는 튜플을 유일하게 식별하는 속성 집합이고, 그중 불필요한 속성을 하나도 뺄 수 없는 최소 슈퍼 키가 후보 키(Candidate Key)이며, 설계자가 대표로 선택한 하나가 기본 키(Primary Key, NULL 불가)입니다.',
          'ER 다이어그램을 SQL 테이블로 번역할 때는 관계의 카디널리티(1:1, 1:N, M:N)와 참여 제약(Partial vs Total Participation)을 정확히 반영해야 합니다. 특히 M:N 관계는 반드시 양쪽 기본 키를 외래 키(Foreign Key)로 묶는 별도의 조인 테이블로 만들어야 하며, 1:N 관계에서는 "N(다수) 쪽" 테이블에 "1 쪽"의 기본 키를 외래 키로 병합(Total Participation이면 NOT NULL 추가)하여 테이블 수를 줄입니다.',
        ],
        bullets: [
          '약한 엔티티(Weak Entity): 독자적으로 식별 불가능하며 소유자(Owner)의 PK + 자신의 부분 키(Partial Key)를 합쳐 복합 PK로 삼고, 소유자 삭제 시 ON DELETE CASCADE로 함께 삭제됩니다.',
          '1:N 관계의 키 제약(화살표)은 N 쪽에 외래 키를 두는 것으로 정확히 표현되지만, 1 쪽의 Total Participation(굵은 선)은 단순 FK/NOT NULL만으로 강제하기 어려워 트리거나 assertion이 필요합니다.',
          'ISA(상속) 계층 번역 3가지: (1) 클래스별 테이블(부모 PK 공유), (2) 하위 클래스 테이블에 부모 속성 복제(Overlap 없을 때), (3) 단일 테이블 통합(NULL 허용, 조인 최소화).',
          'EECS 484 P1 Fakebook 함정: ALBUMS는 cover_photo를 참조하고 PHOTOS는 album_id를 참조하는 순환 외래 키가 존재하므로, Oracle에서는 INITIALLY DEFERRED 제약 조건을 사용해 트랜잭션 커밋 시점에 검증을 유예해야 합니다.',
        ],
      },
      {
        heading: '2. 함수적 종속성(FD), Armstrong 공리와 속성 폐포(Attribute Closure)',
        body: [
          '함수적 종속성(Functional Dependency, X → Y)은 릴레이션의 어떤 두 튜플이 속성 집합 X의 값이 같다면 반드시 Y의 값도 같아야 한다는 의미적 제약입니다. 이는 특정 인스턴스의 우연한 일치가 아니라 비즈니스 규칙(스키마 수준)에서 도출됩니다. 주어진 FD 집합 F로부터 논리적으로 함의되는 모든 FD 집합(폐포 F⁺)을 유도하는 건전하고 완전한 추론 규칙이 Armstrong의 3대 공리(반사성, 첨가성, 이행성)입니다.',
          '실제 시험에서 특정 속성 집합 X가 슈퍼 키인지 판별하거나 X → Y가 성립하는지 확인할 때는 F⁺ 전체(지수적 크기)를 구할 필요 없이, 선형 시간에 계산되는 속성 폐포 X⁺를 구하면 됩니다. X⁺가 릴레이션의 모든 속성을 포함하면 X는 슈퍼 키이며, 그 어떤 진부분집합도 슈퍼 키가 아닐 때 X는 후보 키가 됩니다.',
        ],
        bullets: [
          'Armstrong 공리: (1) 반사성(Reflexivity): Y ⊆ X이면 X → Y, (2) 첨가성(Augmentation): X → Y이면 XZ → YZ, (3) 이행성(Transitivity): X → Y이고 Y → Z이면 X → Z.',
          '파생 규칙: 결합(X → Y, X → Z ⇒ X → YZ), 분해(X → YZ ⇒ X → Y, X → Z), 유사 이행성(X → Y, WY → Z ⇒ XW → Z). 주의: 좌변(LHS)은 절대 임의로 분해할 수 없습니다(XY → Z ≠ X → Z)!',
          '후보 키 탐색 휴리스틱: 어떤 FD의 우변(RHS)에도 절대 등장하지 않는 속성들은 "모든 후보 키에 반드시 포함"되어야 합니다. 이 핵심 집합의 폐포부터 먼저 구하면 탐색 공간이 극적으로 줄어듭니다.',
        ],
      },
      {
        heading: '3. 정규형 체계(1NF, 2NF, 3NF, BCNF)와 이상 현상 제거',
        body: [
          '정규화(Normalization)를 하지 않고 여러 엔티티 정보를 한 테이블에 몰아넣으면 데이터 중복이 발생하고, 이로 인해 삽입 이상(독립된 정보를 넣을 수 없음), 삭제 이상(하나를 지우다 다른 유용한 정보까지 소실), 갱신 이상(중복된 여러 행 중 일부만 수정되어 모순 발생)이 생깁니다. 정규형은 허용되는 FD의 형태를 점진적으로 제한해 이 이상 현상을 제거하는 체계입니다.',
          '1NF는 모든 속성 값이 더 이상 쪼개지지 않는 원자값(Atomic)일 것을 요구합니다. 2NF는 후보 키의 진부분집합에 종속되는 부분 함수 종속을 제거하고, 3NF는 비프라임(Non-prime) 속성 간의 이행 종속까지 제거합니다. 가장 엄격한 BCNF(Boyce-Codd Normal Form)는 모든 비자명(Non-trivial) FD X → Y에 대해 좌변 X가 반드시 슈퍼 키일 것을 요구하여 FD로 인한 중복을 100% 원천 제거합니다.',
        ],
        bullets: [
          '3NF 조건: 모든 비자명 FD X → A(단일 속성)에 대해 (1) X가 슈퍼 키이거나, (2) A가 프라임 속성(어떤 후보 키의 일부)이어야 합니다.',
          'BCNF 조건: 모든 비자명 FD X → A에 대해 반드시 (1) X가 슈퍼 키여야 합니다. (프라임 속성 예외를 허용하지 않음!)',
          '포함 관계: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. 즉 모든 BCNF 릴레이션은 자동으로 3NF이지만, 3NF이면서 BCNF가 아닌 릴레이션이 존재합니다.',
          '정규화는 무료가 아닙니다: 테이블이 잘게 쪼개질수록 조회(SELECT) 시 JOIN 비용이 늘어나므로, 읽기 위주 분석 워크로드에서는 의도적인 역정규화(Denormalization)를 검토하기도 합니다.',
        ],
      },
      {
        heading: '4. 무손실 조인(Lossless-Join)과 종속성 보존(Dependency-Preserving) 분해',
        body: [
          '릴레이션 R을 R1과 R2로 분해했을 때 가장 절대적으로 지켜야 할 불변식은 무손실 조인(Lossless-Join)입니다. 즉 R1 ⋈ R2 = R이 항상 성립해 존재하지 않던 가짜 튜플(Spurious Tuple)이 생기지 않아야 합니다. 이진 분해에서 무손실 조인의 필요충분조건은 두 테이블의 공통 속성 (R1 ∩ R2)가 R1 또는 R2 중 최소 한쪽의 슈퍼 키인 것입니다(즉 (R1 ∩ R2) → R1 또는 (R1 ∩ R2) → R2).',
          '두 번째 바람직한 성질은 종속성 보존(Dependency-Preserving)으로, 원래의 모든 FD를 여러 테이블을 조인하지 않고 개별 분해 테이블 내부의 키 제약만으로 검사할 수 있음을 뜻합니다. 데이터베이스 이론의 핵심 결과는 다음과 같습니다: 모든 릴레이션은 항상 "무손실 + 종속성 보존"을 만족하는 3NF로 분해 가능하지만, BCNF는 "무손실"은 항상 보장하되 때로는 "종속성 보존"을 포기해야 하는 근본적 트레이드오프가 존재합니다.',
        ],
        bullets: [
          'BCNF 분해 알고리즘: BCNF를 위반하는 비자명 FD X → Y를 찾아 R1 = X⁺(또는 XY)와 R2 = (R - Y) ∪ X로 분할하고, 모든 조각이 BCNF가 될 때까지 재귀 반복합니다.',
          'BCNF 분해는 공통 속성 X가 R1에서 X → Y를 결정하므로 항상 무손실 조인을 자동으로 보장합니다.',
          '3NF 합성 알고리즘(3NF Synthesis): 최소 커버(Canonical Cover)의 각 FD X → Y마다 테이블 XY를 만들고, 후보 키를 포함한 테이블이 없다면 후보 키 테이블 하나를 추가하여 무손실 + 종속성 보존 3NF를 보장합니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '관계형 정규형(1NF ~ BCNF) 핵심 조건 및 분해 성질 비교',
      headers: ['정규형', '허용 조건 (비자명 X → A)', '제거되는 주요 이상', '무손실 분해 보장', '종속성 보존 보장', '실무 / EECS 484 특징'],
      rows: [
        ['1NF', '모든 속성 값이 원자적(Atomic)', '배열/중첩 반복 그룹 제거', '해당 없음', '해당 없음', '관계형 모델의 최소 전제'],
        ['2NF', '비프라임 A의 부분 함수 종속 금지', '복합 키 일부에만 의존하는 중복', '항상 가능', '항상 가능', '단일 속성 후보 키만 있으면 자동 충족'],
        ['3NF', 'X가 슈퍼 키 OR A가 프라임 속성', '비프라임 간 이행 종속 제거', '항상 가능', '항상 가능 (Synthesis)', '중복 최소화와 FD 검증 효율의 균형점'],
        ['BCNF', '반드시 X가 슈퍼 키', 'FD 기반의 모든 중복 완전 제거', '항상 가능', '보장 불가 (트레이드오프)', '최고 수준 무결성, 일부 FD는 조인/트리거 필요'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 속성 폐포(X⁺)를 이용한 모든 후보 키(Candidate Keys) 완전 탐색',
        problem:
          '릴레이션 R(A, B, C, D, E)에 함수적 종속성 집합 F = { A → BC, CD → E, B → D, E → A }가 주어졌다. R의 모든 후보 키를 체계적으로 구하시오.',
        steps: [
          '1단계 (속성 분류): 각 속성의 출현 위치를 봅니다. A(양쪽), B(양쪽), C(양쪽), D(양쪽), E(양쪽). 우변에 안 나오는 필수 속성은 없으므로 단일 속성부터 폐포를 검사합니다.',
          '2단계 (단일 속성 폐포 검사): A⁺ = {A} → {A,B,C}(A→BC) → {A,B,C,D}(B→D) → {A,B,C,D,E}(CD→E) ⇒ A는 후보 키! 마찬가지로 E⁺는 E→A를 통해 {A,B,C,D,E} ⇒ E도 후보 키!',
          '3단계 (나머지 단일 속성 확인): B⁺ = {B, D}, C⁺ = {C}, D⁺ = {D}. 모두 전체 속성을 덮지 못하므로 후보 키가 아닙니다.',
          '4단계 (2속성 조합 검사 — A, E 제외): A나 E를 포함하는 조합은 최소성 위반(슈퍼 키)이므로 {B, C, D}의 2개 조합 {BC, BD, CD}만 검사합니다. (BC)⁺: B→D로 {B,C,D}, CD→E로 {B,C,D,E}, E→A로 전체 ⇒ BC는 후보 키!',
          '5단계 (나머지 조합 검증): (CD)⁺: CD→E→A→BC로 전체 ⇒ CD는 후보 키! (BD)⁺ = {B, D} (실패). 3속성 조합 {BCD}는 이미 후보 키 BC, CD를 포함하므로 최소성 위반입니다.',
        ],
        answer:
          'R(A, B, C, D, E)의 모든 후보 키는 {A}, {E}, {B, C}, {C, D} 총 4개입니다. (따라서 모든 속성 A, B, C, D, E가 프라임 속성입니다.)',
      },
      {
        title: '예제 2: 3NF이지만 BCNF가 아닌 릴레이션의 BCNF 분해 및 종속성 상실 분석',
        problem:
          '주소 테이블 Addr(Street, City, Zip)에 F = { {Street, City} → Zip, Zip → City }가 성립한다. (1) 후보 키와 현재 정규형(3NF/BCNF 여부)을 판별하고, (2) BCNF로 분해한 뒤 무손실성과 종속성 보존 여부를 증명하시오.',
        steps: [
          '1단계 (후보 키 도출): Street은 우변에 절대 등장하지 않으므로 모든 후보 키에 필수입니다. {Street}⁺ = {Street}이므로 조합을 늘리면 {Street, City}⁺ = {Street, City, Zip}, {Street, Zip}⁺ = {Street, Zip, City}(Zip→City). 후보 키는 {Street, City}와 {Street, Zip} 2개입니다.',
          '2단계 (3NF 판정): {Street, City} → Zip은 좌변이 슈퍼 키이므로 통과. Zip → City는 좌변 Zip이 슈퍼 키가 아니지만, 우변 City가 후보 키 {Street, City}의 일부(프라임 속성)이므로 3NF를 만족합니다!',
          '3단계 (BCNF 위반 탐지): Zip → City에서 좌변 Zip이 슈퍼 키가 아니므로 BCNF를 위반합니다(같은 우편번호에 City 이름이 수천 번 중복 저장됨).',
          '4단계 (BCNF 분해 수행): 위반 FD(Zip → City)를 기준으로 R1(Zip, City)와 R2(Street, Zip)로 분해합니다. R1은 키가 Zip(Zip → City), R2는 키가 {Street, Zip}(자명 FD만 존재)이므로 두 테이블 모두 BCNF입니다.',
          '5단계 (무손실 및 종속성 보존 판정): R1 ∩ R2 = {Zip}이고 R1에서 Zip → City가 성립하므로 무손실 조인(Lossless-Join)입니다. 그러나 원래 FD인 {Street, City} → Zip은 R1이나 R2 어느 한쪽만 봐서는 검사할 수 없으므로 종속성 보존(Dependency-Preserving)은 깨집니다!',
        ],
        answer:
          '원래 Addr은 3NF이지만 BCNF는 아닙니다. R1(Zip, City)과 R2(Street, Zip)로 분해하면 무손실 BCNF를 달성하지만, {Street, City} → Zip 종속성을 보존하지 못합니다.',
      },
    ],
    codeExample: {
      title: 'EECS 484 P1 Fakebook 스타일 DDL: 복합 키, 대칭 관계 방지, 순환 FK 유예',
      language: 'sql',
      code: `-- 1. 사용자 테이블 (기본 엔티티)
CREATE TABLE Users (
    user_id     INTEGER PRIMARY KEY,
    first_name  VARCHAR(100) NOT NULL,
    last_name   VARCHAR(100) NOT NULL,
    birth_year  INTEGER CHECK (birth_year BETWEEN 1900 AND 2026)
);

-- 2. 양방향 친구 관계 (M:N 자기 참조 + (1,2)/(2,1) 중복 원천 차단)
CREATE TABLE Friends (
    user1_id    INTEGER NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    user2_id    INTEGER NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    PRIMARY KEY (user1_id, user2_id),
    CHECK (user1_id < user2_id)   -- 자기 친구(u1=u2) 및 역방향 중복 동시 방지
);

-- 3. 앨범 & 사진 (약한 엔티티 + 순환 참조를 DEFERRABLE FK로 해결)
CREATE TABLE Albums (
    album_id        INTEGER PRIMARY KEY,
    owner_id        INTEGER NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    cover_photo_id  INTEGER NOT NULL,
    album_name      VARCHAR(100) NOT NULL
);

CREATE TABLE Photos (
    photo_id    INTEGER PRIMARY KEY,
    album_id    INTEGER NOT NULL REFERENCES Albums(album_id) ON DELETE CASCADE,
    photo_link  VARCHAR(255) NOT NULL
);

-- 순환 FK: 트랜잭션 내에서 Album과 Cover Photo를 순서대로 넣은 뒤 커밋 시 검증
ALTER TABLE Albums
    ADD CONSTRAINT fk_cover_photo
    FOREIGN KEY (cover_photo_id) REFERENCES Photos(photo_id)
    DEFERRABLE INITIALLY DEFERRED;

-- 4. 사진 태그 (약한 관계 + 동일 사진에 동일 사용자 중복 태그 방지)
CREATE TABLE Tags (
    tag_photo_id   INTEGER NOT NULL REFERENCES Photos(photo_id) ON DELETE CASCADE,
    tag_subject_id INTEGER NOT NULL REFERENCES Users(user_id)   ON DELETE CASCADE,
    tag_x          NUMERIC(6, 2) NOT NULL,
    tag_y          NUMERIC(6, 2) NOT NULL,
    PRIMARY KEY (tag_photo_id, tag_subject_id)
);`,
      walkthrough: [
        'Friends 테이블의 CHECK (user1_id < user2_id) 제약은 "자기 자신과의 친구 관계"와 "(A, B), (B, A) 양방향 중복 삽입"을 테이블 스키마 차원에서 완벽히 막아 EECS 484 P1의 대표 요구사항을 해결합니다.',
        'Albums와 Photos는 서로를 NOT NULL 외래 키로 가리키는 닭과 달걀(순환 참조) 구조이므로, DEFERRABLE INITIALLY DEFERRED를 지정해 두 INSERT가 모두 끝난 COMMIT 시점에 무결성을 검증하게 합니다.',
        'ON DELETE CASCADE를 사용해 사용자가 탈퇴하거나 앨범이 삭제될 때 고아(Orphan) 친구 관계나 사진 레코드가 남지 않도록 참조 무결성을 자동화했습니다.',
        'Tags 테이블은 (tag_photo_id, tag_subject_id) 복합 기본 키로 M:N 관계를 표현하며, 같은 사진에 같은 사람을 중복 태그하는 갱신 이상을 차단합니다.',
      ],
    },
    pitfalls: [
      '함수적 종속성 X Y → Z가 주어졌을 때 좌변(LHS)을 멋대로 쪼개어 X → Z, Y → Z라고 추론하는 실수는 시험에서 가장 흔한 오답입니다(분해 규칙은 우변 RHS에만 성립합니다).',
      'BCNF 분해 시 위반 FD를 선택하는 순서에 따라 최종 분해 스키마가 달라질 수 있으며, 어떤 순서로 분해하든 무손실은 보장되지만 종속성 보존 여부는 달라질 수 있습니다.',
      '약한 엔티티(예: OrderItem)의 테이블을 만들 때 소유자(Order)의 PK를 포함하지 않고 자신의 부분 키(line_no)만으로 PK를 선언하면 서로 다른 주문의 1번 항목들이 PK 충돌을 일으킵니다.',
      'EECS 484 P1에서 도시(Cities) 정보를 Hometown과 CurrentCity 테이블에 문자열(city_name, state, country)로 중복 저장하면 갱신 이상이 생기므로, 별도의 Cities(city_id, city_name, state, country) 테이블로 정규화하고 UNIQUE (city_name, state, country) 제약을 걸어야 합니다.',
    ],
    practiceTask:
      '릴레이션 R(A, B, C, D)에 F = { AB → C, C → D, D → A }가 주어졌습니다. (1) 모든 후보 키를 찾고, (2) 3NF 및 BCNF 만족 여부를 각각 판정하며, (3) BCNF가 아니라면 무손실 BCNF 분해를 수행하고 손실된 FD가 있는지 확인하세요.',
    practiceHint:
      '우변에 절대 등장하지 않는 속성 B는 모든 후보 키에 반드시 포함되어야 합니다. {B, A}⁺, {B, C}⁺, {B, D}⁺를 각각 계산해 보세요.',
    practiceSolution:
      '1) 후보 키: B는 우변에 없으므로 필수. (BA)⁺={A,B,C,D}, (BC)⁺={B,C,D,A}, (BD)⁺={B,D,A,C}. 모두 후보 키! (후보 키: AB, BC, BD).\n2) 정규형 판정: 모든 속성 A, B, C, D가 프라임 속성이므로 모든 FD의 우변이 프라임 → 3NF는 만족합니다! 하지만 C → D와 D → A의 좌변 C, D는 슈퍼 키가 아니므로 BCNF는 위반합니다.\n3) BCNF 분해: 먼저 D → A로 분해하면 R1(D, A)(키 D, BCNF)와 R2(B, C, D)(남은 FD: C → D, 여전히 C가 슈퍼 키 아님)가 됩니다. R2를 C → D로 한 번 더 분해하면 R2a(C, D)(키 C, BCNF)와 R2b(B, C)(키 BC, BCNF)가 됩니다. 최종 분해: {R1(D,A), R2a(C,D), R2b(B,C)}. 무손실이지만 AB → C 종속성은 상실됩니다.',
    quizzes: [
      {
        question: '릴레이션 R(A, B, C, D)에서 F = { A → B, B → C }일 때, R의 유일한 후보 키는 무엇인가?',
        options: ['{A}', '{A, D}', '{A, B, D}', '{B, C, D}'],
        answerIndex: 1,
        explanation:
          'A와 D는 어떤 FD의 우변에도 등장하지 않으므로 모든 후보 키에 반드시 포함되어야 합니다. {A, D}⁺ = {A, D, B, C}로 전체 속성을 덮으므로 {A, D}가 유일한 후보 키입니다.',
      },
      {
        question: '릴레이션 R을 R1과 R2로 이진 분해했을 때 무손실 조인(Lossless-Join)이 보장되기 위한 필요충분조건은?',
        options: [
          'R1과 R2의 속성 개수가 정확히 같아야 한다',
          'R1 ∩ R2가 공집합이어야 한다',
          '(R1 ∩ R2) → R1 또는 (R1 ∩ R2) → R2 중 최소 하나가 F⁺에 속해야 한다',
          'R1과 R2가 모두 1NF이기만 하면 항상 무손실이다',
        ],
        answerIndex: 2,
        explanation:
          '두 분해 테이블의 공통 속성 집합이 최소 한쪽 테이블의 슈퍼 키가 되어야 자연 조인 시 가짜 튜플(Spurious Tuple)이 생성되지 않는 무손실 조인이 보장됩니다.',
      },
      {
        question: '3NF와 BCNF의 이론적 관계 및 분해 성질에 대한 설명 중 옳은 것은?',
        options: [
          '모든 3NF 릴레이션은 자동으로 BCNF이다',
          'BCNF 분해는 항상 무손실 조인과 종속성 보존 두 가지를 모두 보장한다',
          '3NF는 비자명 FD X → A에서 X가 슈퍼 키가 아니더라도 A가 프라임 속성이면 허용하며, 항상 무손실 + 종속성 보존 분해가 가능하다',
          'BCNF는 1NF보다 약한 제약이다',
        ],
        answerIndex: 2,
        explanation:
          'BCNF는 3NF보다 엄격하며(BCNF ⊂ 3NF), 프라임 속성 예외를 허용하지 않습니다. 이로 인해 BCNF 분해는 종속성을 보존하지 못할 수 있지만 3NF는 항상 무손실 + 종속성 보존 분해가 가능합니다.',
      },
      {
        question: 'ER 다이어그램에서 두 엔티티 Student와 Course 사이의 다대다(M:N) 관계 Enrolled(속성: grade)를 관계형 스키마로 번역하는 가장 올바른 방법은?',
        options: [
          'Student 테이블에 course_id1, course_id2, course_id3 컬럼을 추가한다',
          'Course 테이블에 student_id 외래 키 하나만 추가한다',
          '(student_id, course_id)를 복합 기본 키이자 외래 키로 갖고 grade 컬럼을 포함하는 별도의 Enrolled 테이블을 만든다',
          '두 테이블을 하나의 테이블로 합친다',
        ],
        answerIndex: 2,
        explanation:
          'M:N 관계는 어느 한쪽 테이블에 외래 키를 넣어 표현할 수 없으므로(1NF 위반 또는 1:N으로 왜곡), 반드시 양쪽 PK를 조합한 별도의 관계 테이블로 번역해야 합니다.',
      },
    ],
    resources: [
      {
        label: 'PostgreSQL 공식 문서 — Constraints & Foreign Keys',
        url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
        type: 'doc',
      },
      {
        label: 'CMU 15-445 — Relational Model & Database Design 강의 자료',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
    ],
  },

  'um-484-2': {
    summary:
      'SQL은 "어떻게(How)"가 아니라 "무엇을(What)" 가져올지 선언하는 언어이지만, 논리적 평가 순서와 3치 논리(Three-Valued Logic)를 정확히 모르면 미묘한 오답 쿼리를 작성하기 쉽습니다. UMich EECS 484 P2(Fakebook JDBC 애플리케이션)에서는 다중 SELF/OUTER JOIN, 상관 서브쿼리, 중복 쌍 제거, 상위 K개 추출을 Oracle SQL로 직접 구현해야 하며, 시험에서는 관계 대수 나눗셈(Division)의 이중 NOT EXISTS 패턴과 NULL 함정, 윈도우 함수가 빈출됩니다.',
    sections: [
      {
        heading: '1. SQL 논리적 실행 순서와 3치 논리(TRUE / FALSE / UNKNOWN)',
        body: [
          'SQL 문장은 SELECT로 시작하지만, 데이터베이스 엔진이 논리적으로 쿼리를 평가하는 순서는 전혀 다릅니다: (1) FROM / JOIN → (2) WHERE → (3) GROUP BY → (4) HAVING → (5) SELECT(및 윈도우 함수) → (6) DISTINCT → (7) ORDER BY → (8) LIMIT/FETCH. 이 순서를 머릿속에 박아 두면 "왜 WHERE 절에서 SELECT에 선언한 별칭(Alias)이나 COUNT() 집계 함수를 쓸 수 없는지", "왜 ORDER BY에서는 별칭을 쓸 수 있는지"가 단번에 설명됩니다.',
          '또한 SQL에서 NULL은 "0"이나 "빈 문자열"이 아니라 "알 수 없음(Unknown)"을 뜻합니다. 따라서 NULL = NULL이나 NULL <> 5의 결과는 FALSE가 아니라 UNKNOWN입니다. WHERE 절은 오직 TRUE인 행만 통과시키고 FALSE와 UNKNOWN은 모두 탈락시키며, 특히 NOT (UNKNOWN)도 여전히 UNKNOWN이기 때문에 부정 조건에서 치명적인 함정이 발생합니다.',
        ],
        bullets: [
          '3치 논리 진리표 핵심: TRUE AND UNKNOWN = UNKNOWN, FALSE AND UNKNOWN = FALSE, TRUE OR UNKNOWN = TRUE, FALSE OR UNKNOWN = UNKNOWN.',
          'NULL 검사는 반드시 = NULL이 아니라 IS NULL / IS NOT NULL 연산자를 사용해야 합니다.',
          '집계 함수와 NULL: COUNT(*)는 NULL 포함 전체 행 수를 세지만, COUNT(col), SUM(col), AVG(col)는 해당 컬럼이 NULL인 행을 완전히 무시합니다. (예: AVG는 분모에서도 NULL 행 제외!)',
          'WHERE는 그룹화 이전에 개별 행을 걸러내고, HAVING은 GROUP BY로 묶인 각 그룹의 집계 결과(예: HAVING COUNT(*) >= 3)를 걸러냅니다.',
        ],
      },
      {
        heading: '2. JOIN 유형과 ON 절 vs WHERE 절 필터링의 결정적 차이',
        body: [
          'INNER JOIN에서는 조인 조건과 필터 조건을 ON 절에 쓰든 WHERE 절에 쓰든 결과가 완전히 같습니다. 하지만 LEFT OUTER JOIN에서는 둘의 결과가 천지 차이로 벌어집니다. ON 절은 "오른쪽 테이블에서 매칭할 후보 행을 고르는 단계"에서 적용되므로, 조건을 만족하는 오른쪽 행이 없더라도 왼쪽 테이블의 행은 오른쪽 컬럼이 NULL로 채워진 채 결과에 온전히 살아남습니다.',
          '반면 WHERE 절은 LEFT JOIN이 이미 끝난 결과 테이블 전체에 사후 적용됩니다. 따라서 왼쪽 테이블을 살려야 하는 쿼리에서 오른쪽 테이블 컬럼에 WHERE r.status = \'ACTIVE\' 같은 조건을 걸면, 매칭 실패로 r.status가 NULL이 되었던 왼쪽 행들이 모두 UNKNOWN 판정을 받아 탈락하면서 LEFT JOIN이 사실상 INNER JOIN으로 변질되어 버립니다.',
        ],
        bullets: [
          'LEFT JOIN 보존 규칙: 오른쪽 테이블에 대한 필터 조건(예: 특정 연도의 주문만 조인하되 주문 없는 고객도 0건으로 표시)은 반드시 ON 절에 넣어야 합니다.',
          '반대로 "주문이 전혀 없는 고객만 찾기(Anti-Join)" 패턴에서는 LEFT JOIN 후 WHERE r.order_id IS NULL을 의도적으로 활용합니다.',
          'SELF JOIN: EECS 484 P2에서 "공통 친구가 가장 많은 비친구 쌍"이나 "같은 도시 출신이면서 나이 차가 2살 이하인 사용자 쌍"을 찾을 때 동일 테이블을 u1, u2로 별칭 붙여 조인하며, u1.id < u2.id 조건으로 중복 쌍과 자기 자신을 동시에 제거합니다.',
        ],
      },
      {
        heading: '3. 서브쿼리, NOT IN의 NULL 함정, 그리고 관계 대수 나눗셈(Division)',
        body: [
          '서브쿼리는 외부 쿼리의 컬럼을 참조하지 않아 한 번만 계산되는 비상관(Uncorrelated) 서브쿼리와, 외부 쿼리의 매 행마다 참조하여 평가되는 상관(Correlated) 서브쿼리로 나뉩니다. 여기서 가장 유명한 SQL 함정이 바로 NOT IN입니다. x NOT IN (a, b, NULL)은 논리적으로 (x <> a) AND (x <> b) AND (x <> NULL)과 동치이므로, 서브쿼리 결과에 단 하나의 NULL이라도 섞여 있으면 모든 행이 UNKNOWN이 되어 전체 쿼리가 0행을 반환합니다.',
          '반면 NOT EXISTS는 매칭되는 행이 존재하는지 여부(TRUE/FALSE)만 판단하므로 NULL이 섞여 있어도 안전하게 동작합니다. 이 NOT EXISTS를 이중으로 중첩하면 관계 대수의 가장 까다로운 연산인 나눗셈(Division: "모든 X를 만족하는 Y 찾기")을 완벽히 구현할 수 있습니다: "수강하지 않은 필수 과목이 하나도 존재하지 않는 학생(∀c ∈ Req, Enrolled(s, c) ≡ ¬∃c ∈ Req, ¬Enrolled(s, c))".',
        ],
        bullets: [
          '실무 안전 수칙: 부정 서브쿼리를 쓸 때는 NULL 가능성이 조금이라도 있다면 NOT IN 대신 반드시 NOT EXISTS (또는 NOT IN 내부에 WHERE col IS NOT NULL 추가)를 사용하세요.',
          'ANY / ALL 연산자: x > ALL (subquery)는 최댓값보다 큰 행을, x > ANY (subquery)는 최솟값보다 큰 행을 찾습니다(단, 빈 집합에 대해 ALL은 항상 TRUE, ANY는 항상 FALSE).',
          'Division의 두 가지 SQL 구현: (1) 이중 NOT EXISTS(전통적 논리 변환, 빈 필수 과목 집합도 포함), (2) JOIN + GROUP BY + HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM Req)(집계형, 직관적이지만 0건 경계 주의).',
        ],
      },
      {
        heading: '4. CTE(WITH 절)와 윈도우 함수(Window Functions)',
        body: [
          'GROUP BY는 여러 행을 그룹당 단 1개의 요약 행으로 축약(Collapse)시켜 버리기 때문에, 개별 행의 상세 정보와 그룹 집계/순위 정보를 동시에 보기 어렵습니다. 윈도우 함수(OVER 절)는 행들을 축약하지 않고 원래 행 수를 그대로 유지한 채, PARTITION BY로 나눈 논리적 창(Window) 안에서 순위, 누적 합계, 이동 평균, 이전/다음 행 참조(LAG/LEAD)를 한 번에 계산합니다.',
          'CTE(Common Table Expression, WITH 절)와 윈도우 함수를 조합하면 과거에 복잡한 상관 서브쿼리 여러 겹으로 짜야 했던 "부서별 연봉 상위 3명(Top-N per Group)" 같은 쿼리를 매우 읽기 쉽고 효율적으로 작성할 수 있습니다. 윈도우 함수는 SELECT 단계에서 실행되므로 결과에 필터를 걸려면 CTE로 감싼 뒤 바깥 WHERE 절에서 필터링해야 합니다.',
        ],
        bullets: [
          '순위 함수 3형제 (동점 100, 100, 90 기준): ROW_NUMBER() → 1, 2, 3 / RANK() → 1, 1, 3(건너뜀) / DENSE_RANK() → 1, 1, 2(연속).',
          '프레임 절(ROWS vs RANGE): ORDER BY가 있는 집계 윈도우의 기본 프레임은 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW이므로 동점자(Peer)가 한꺼번에 합산됩니다. 정확한 행 단위 이동 평균/누적 합계에는 반드시 ROWS BETWEEN ...을 명시하세요.',
          'LAG(col, 1) / LEAD(col, 1): 자기 조인 없이 정렬 순서상 바로 이전/다음 행의 값을 O(N log N) 단일 스캔으로 가져옵니다.',
        ],
      },
    ],
    comparisonTable: {
      title: 'SQL 필터링·집계·윈도우 절 비교',
      headers: ['SQL 구문', '논리적 실행 시점', '출력 행 수 변화', '집계 함수 허용', 'LEFT JOIN NULL 보존', '핵심 용도'],
      rows: [
        ['JOIN ... ON', '1단계 (테이블 결합)', '결합 규칙에 따름', '불가', '보존됨 (오른쪽 필터 시)', '조인 조건 및 외부 조인 대상 제한'],
        ['WHERE', '2단계 (그룹화 전)', '조건 불만족 행 제거', '불가', '주의! 오른쪽 필터 시 깨짐', '개별 행 사전 필터링'],
        ['GROUP BY', '3단계 (그룹 압축)', '그룹당 1행으로 축소', 'SELECT/HAVING에서 사용', 'NULL도 하나의 그룹 형성', '그룹별 요약 통계 산출'],
        ['HAVING', '4단계 (그룹화 후)', '조건 불만족 그룹 제거', '가능 (핵심 용도)', '그룹 단위 적용', '집계 결과 기반 그룹 필터링'],
        ['OVER (Window)', '5단계 (SELECT 중)', '행 수 100% 유지', '가능 (SUM/AVG/RANK 등)', '원본 행 그대로 유지', 'Top-N, 누적합, 이동평균, LAG/LEAD'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: NOT IN + NULL 3치 논리 함정 추적 및 NOT EXISTS 수정',
        problem:
          'Employees(eid, name)에 (1, \'Alice\'), (2, \'Bob\'), (3, \'Charlie\')가 있고, Managers(mgr_id)에 (1), (NULL)이 들어 있다. "매니저가 아닌 직원"을 찾기 위해 SELECT name FROM Employees WHERE eid NOT IN (SELECT mgr_id FROM Managers); 를 실행했을 때 왜 예상과 달리 빈 결과가 나오는지 추적하고 올바른 쿼리로 고치시오.',
        steps: [
          '1단계 (서브쿼리 확장): eid NOT IN (1, NULL)은 논리적으로 (eid <> 1) AND (eid <> NULL)로 펼쳐집니다.',
          '2단계 (Alice, eid=1 평가): (1 <> 1) AND (1 <> NULL) → FALSE AND UNKNOWN → FALSE (탈락).',
          '3단계 (Bob, eid=2 평가): (2 <> 1) AND (2 <> NULL) → TRUE AND UNKNOWN → UNKNOWN! WHERE 절은 오직 TRUE만 통과시키므로 Bob도 탈락합니다.',
          '4단계 (Charlie, eid=3 평가): (3 <> 1) AND (3 <> NULL) → TRUE AND UNKNOWN → UNKNOWN (탈락). 결국 단 한 행도 반환되지 않는 빈 결과 집합이 됩니다!',
          '5단계 (NOT EXISTS로 수정): SELECT e.name FROM Employees e WHERE NOT EXISTS (SELECT 1 FROM Managers m WHERE m.mgr_id = e.eid); 로 바꾸면, Bob(eid=2)에 대해 m.mgr_id=2인 행이 없으므로(NULL=2는 UNKNOWN이라 매칭 안 됨) EXISTS가 FALSE → NOT EXISTS가 TRUE가 되어 Bob, Charlie가 정확히 출력됩니다.',
        ],
        answer:
          '서브쿼리에 NULL이 포함되면 NOT IN의 AND 비교 중 UNKNOWN이 전파되어 모든 행이 탈락합니다. NOT EXISTS를 쓰거나 NOT IN 내부에 WHERE mgr_id IS NOT NULL을 추가해야 Bob, Charlie가 올바르게 반환됩니다.',
      },
      {
        title: '예제 2: 관계 대수 나눗셈(Division) — "모든 필수 과목을 수강한 학생 찾기"',
        problem:
          'Students(sid, name), Required(cid), Enrolled(sid, cid) 테이블이 있다. Required에 등록된 "모든" 필수 과목을 빠짐없이 수강한 학생의 sid와 name을 찾는 SQL 쿼리를 (1) 이중 NOT EXISTS 방식과 (2) GROUP BY + HAVING 방식으로 각각 작성하고, 두 방식의 경계 조건(Required가 비어 있을 때) 차이를 설명하시오.',
        steps: [
          '1단계 (논리식 변환 — 이중 부정): "모든 필수 과목 c에 대해 학생 s가 c를 수강했다(∀c ∈ Req, Enrolled(s, c))"는 드모르간 법칙으로 "학생 s가 수강하지 않은 필수 과목 c가 존재하지 않는다(¬∃c ∈ Req, ¬Enrolled(s, c))"와 정확히 동치입니다.',
          '2단계 (이중 NOT EXISTS SQL 작성): SELECT s.sid, s.name FROM Students s WHERE NOT EXISTS (SELECT 1 FROM Required r WHERE NOT EXISTS (SELECT 1 FROM Enrolled e WHERE e.sid = s.sid AND e.cid = r.cid));',
          '3단계 (집계형 SQL 논리 설계): 각 학생이 수강한 과목 중 Required에 속하는 고유 과목 개수(COUNT(DISTINCT e.cid))가 전체 필수 과목 수와 같은 학생을 고릅니다.',
          '4단계 (집계형 SQL 작성): SELECT s.sid, s.name FROM Students s JOIN Enrolled e ON s.sid = e.sid JOIN Required r ON e.cid = r.cid GROUP BY s.sid, s.name HAVING COUNT(DISTINCT r.cid) = (SELECT COUNT(*) FROM Required);',
          '5단계 (경계 조건 비교): 만약 Required 테이블이 비어 있다면(0개), 이중 NOT EXISTS는 진공 참(Vacuous Truth)으로 모든 학생을 반환하지만, INNER JOIN 기반 집계형 쿼리는 조인 결과가 0행이 되어 아무 학생도 반환하지 않습니다.',
        ],
        answer:
          '이중 NOT EXISTS는 관계 대수 나눗셈의 엄밀한 정의(빈 집합 포함)와 100% 일치하며, GROUP BY + HAVING COUNT(DISTINCT ...) 방식은 필수 과목이 1개 이상일 때 실무에서 간결하고 직관적인 대안이 됩니다.',
      },
    ],
    codeExample: {
      title: 'EECS 484 스타일 복합 SQL: CTE + LEFT JOIN + 윈도우 함수(Top-3 & 누적 비율)',
      language: 'sql',
      code: `-- 도시별로 사진 업로드 수가 가장 많은 상위 3명의 사용자와
-- 해당 도시 전체 사진 수 대비 개인 비중 및 누적 업로드 수를 산출
WITH UserPhotoStats AS (
    SELECT
        u.user_id,
        u.first_name || ' ' || u.last_name AS full_name,
        c.city_name,
        COUNT(p.photo_id) AS photo_count
    FROM Users u
    JOIN Cities c ON u.hometown_city_id = c.city_id
    LEFT JOIN Albums a ON u.user_id = a.owner_id
    LEFT JOIN Photos p
        ON a.album_id = p.album_id
        AND p.created_year = 2026       -- 중요: WHERE가 아닌 ON 절에 위치!
    GROUP BY u.user_id, u.first_name, u.last_name, c.city_name
),
RankedUsers AS (
    SELECT
        city_name,
        full_name,
        photo_count,
        DENSE_RANK() OVER (
            PARTITION BY city_name
            ORDER BY photo_count DESC, user_id ASC
        ) AS city_rank,
        SUM(photo_count) OVER (PARTITION BY city_name) AS city_total_photos,
        SUM(photo_count) OVER (
            PARTITION BY city_name
            ORDER BY photo_count DESC, user_id ASC
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS running_photos
    FROM UserPhotoStats
)
SELECT
    city_name,
    city_rank,
    full_name,
    photo_count,
    ROUND(100.0 * photo_count / NULLIF(city_total_photos, 0), 1) AS share_pct,
    running_photos
FROM RankedUsers
WHERE city_rank <= 3
ORDER BY city_name ASC, city_rank ASC;`,
      walkthrough: [
        '첫 번째 CTE(UserPhotoStats)에서 LEFT JOIN을 쓰고 p.created_year = 2026 조건을 ON 절에 배치하여, 2026년 사진이 0장인 사용자도 탈락하지 않고 photo_count = 0으로 정확히 집계됩니다.',
        'COUNT(*)가 아니라 COUNT(p.photo_id)를 사용해 LEFT JOIN으로 매칭되지 않은 NULL 행이 1장으로 잘못 세어지는 버그를 막았습니다.',
        '두 번째 CTE(RankedUsers)에서는 DENSE_RANK()로 도시별 동점자를 고려한 순위를 매기고, 동일 파티션의 전체 합계와 ROWS BETWEEN 기반 정확한 누적 합계(running_photos)를 단일 스캔으로 계산합니다.',
        '윈도우 함수 결과(city_rank)는 같은 SELECT 블록의 WHERE에서 필터링할 수 없으므로 바깥 쿼리에서 WHERE city_rank <= 3으로 깔끔하게 잘라냅니다.',
        '도시 전체 사진이 0장일 때의 0 나누기 오류를 막기 위해 NULLIF(city_total_photos, 0)을 적용했습니다.',
      ],
    },
    pitfalls: [
      'LEFT JOIN 후 오른쪽 테이블 컬럼을 WHERE 절에서 필터링(WHERE p.created_year = 2026)하면 NULL 행이 전부 제거되어 LEFT JOIN을 쓴 의미가 완전히 사라집니다.',
      'LEFT JOIN 결과에서 행 수를 셀 때 COUNT(*)를 쓰면 오른쪽이 NULL인 행도 1로 카운트됩니다. 반드시 오른쪽 테이블의 NOT NULL 컬럼(예: COUNT(p.photo_id))을 세어야 0이 나옵니다.',
      'GROUP BY 절에 포함되지 않은 비집계 컬럼을 SELECT에 적으면(예: GROUP BY dept_id 후 SELECT emp_name, MAX(salary)) 표준 SQL과 Oracle/PostgreSQL에서 문법 에러가 발생합니다. 최대 급여자 이름을 찾으려면 윈도우 함수나 튜플 비교 서브쿼리를 써야 합니다.',
      'EECS 484 P2 JDBC에서 SQL 문자열에 사용자 입력을 직접 문자열 연결("... WHERE name = \'" + input + "\'")하면 SQL Injection 취약점이 생기며 작은따옴표가 든 이름에서 크래시하므로 반드시 PreparedStatement를 써야 합니다.',
    ],
    practiceTask:
      'Orders(order_id, customer_id, order_date, amount) 테이블에서 "직전 주문보다 금액이 2배 이상 증가한 주문"의 order_id, customer_id, order_date, 직전 주문 금액(prev_amount), 현재 금액(amount)을 고객별 날짜 순으로 출력하는 SQL 쿼리를 윈도우 함수(LAG)와 CTE를 이용해 작성하세요.',
    practiceHint:
      'CTE 안에서 LAG(amount) OVER (PARTITION BY customer_id ORDER BY order_date, order_id) AS prev_amount를 계산한 뒤, 바깥 SELECT에서 WHERE prev_amount IS NOT NULL AND amount >= 2 * prev_amount 조건을 걸어 보세요.',
    practiceSolution:
      'WITH Ordered AS (\n  SELECT order_id, customer_id, order_date, amount,\n         LAG(amount) OVER (\n           PARTITION BY customer_id\n           ORDER BY order_date ASC, order_id ASC\n         ) AS prev_amount\n  FROM Orders\n)\nSELECT order_id, customer_id, order_date, prev_amount, amount\nFROM Ordered\nWHERE prev_amount IS NOT NULL\n  AND amount >= 2 * prev_amount\nORDER BY customer_id, order_date;\n핵심: 같은 날짜의 주문 순서를 결정적으로 만들기 위해 ORDER BY에 order_id를 타이브레이커로 추가하고, 첫 주문(prev_amount IS NULL)을 안전하게 제외합니다.',
    quizzes: [
      {
        question: 'Customers LEFT JOIN Orders ON c.cid = o.cid 쿼리에서 "2026년 주문이 없는 고객까지 포함해 고객별 2026년 주문 건수(없으면 0)"를 구할 때 올바른 작성법은?',
        options: [
          'WHERE o.year = 2026 을 추가하고 COUNT(*)를 사용한다',
          'ON 절에 AND o.year = 2026 을 추가하고 COUNT(o.order_id)를 사용한다',
          'WHERE o.year = 2026 을 추가하고 COUNT(o.order_id)를 사용한다',
          'ON 절에 AND o.year = 2026 을 추가하고 COUNT(*)를 사용한다',
        ],
        answerIndex: 1,
        explanation:
          '오른쪽 테이블 필터 조건(o.year = 2026)은 ON 절에 두어야 주문 없는 고객이 NULL로 보존되며, NULL 행을 0으로 세려면 COUNT(*)가 아닌 COUNT(o.order_id)를 써야 합니다.',
      },
      {
        question: '테이블 T의 컬럼 x에 값 {10, 20, NULL}이 들어 있을 때, AVG(x)와 COUNT(*)와 COUNT(x)의 결과 조합으로 올바른 것은?',
        options: [
          'AVG=10, COUNT(*)=3, COUNT(x)=3',
          'AVG=15, COUNT(*)=3, COUNT(x)=2',
          'AVG=10, COUNT(*)=2, COUNT(x)=2',
          'AVG=NULL, COUNT(*)=3, COUNT(x)=2',
        ],
        answerIndex: 1,
        explanation:
          '집계 함수 AVG(x)와 COUNT(x)는 NULL 값을 분자·분모에서 모두 제외하므로 AVG=(10+20)/2=15, COUNT(x)=2가 되며, COUNT(*)는 NULL 포함 전체 행 수인 3을 반환합니다.',
      },
      {
        question: '점수가 [100, 100, 90, 80]인 4명의 학생에게 ORDER BY score DESC로 ROW_NUMBER(), RANK(), DENSE_RANK()를 적용했을 때 90점 학생이 받는 순위 조합은?',
        options: [
          'ROW_NUMBER=3, RANK=3, DENSE_RANK=2',
          'ROW_NUMBER=2, RANK=2, DENSE_RANK=2',
          'ROW_NUMBER=3, RANK=2, DENSE_RANK=2',
          'ROW_NUMBER=3, RANK=3, DENSE_RANK=3',
        ],
        answerIndex: 0,
        explanation:
          '동점자 두 명이 1등일 때 ROW_NUMBER는 (1,2,3,4), RANK는 동점 다음 순위를 건너뛰어 (1,1,3,4), DENSE_RANK는 건너뛰지 않고 (1,1,2,3)을 부여하므로 90점은 각각 3, 3, 2입니다.',
      },
      {
        question: 'SQL의 논리적 실행 순서로 가장 올바른 것은?',
        options: [
          'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
          'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
          'FROM/JOIN → GROUP BY → WHERE → SELECT → HAVING → ORDER BY',
          'WHERE → FROM/JOIN → SELECT → GROUP BY → ORDER BY → HAVING',
        ],
        answerIndex: 1,
        explanation:
          'SQL 엔진은 논리적으로 FROM/JOIN으로 행을 모은 뒤 WHERE로 행을 거르고, GROUP BY와 HAVING으로 그룹을 집계·필터링한 다음 SELECT 표현식과 윈도우 함수를 계산하고 마지막에 ORDER BY로 정렬합니다.',
      },
    ],
    resources: [
      {
        label: 'SQLBolt — 인터랙티브 SQL 연습 튜토리얼',
        url: 'https://sqlbolt.com/',
        type: 'interactive',
      },
      {
        label: 'PostgreSQL 공식 문서 — Window Functions 튜토리얼',
        url: 'https://www.postgresql.org/docs/current/tutorial-window.html',
        type: 'doc',
      },
    ],
  },

  'um-484-3': {
    summary:
      '데이터베이스가 수백 GB 데이터를 RAM보다 훨씬 큰 디스크에 저장하면서도 밀리초(ms) 안에 응답할 수 있는 비결은 페이지 기반 스토리지 엔진, 버퍼 풀 매니저(Buffer Pool), 그리고 디스크 I/O에 최적화된 B+Tree 인덱스입니다. UMich EECS 484에서는 Slotted Page 구조, 버퍼 풀의 Pin Count와 Sequential Flooding(LRU vs MRU), B+Tree의 삽입·분할(Copy-up vs Push-up), 그리고 Clustered vs Unclustered 인덱스의 I/O 비용 역전 현상을 정량적으로 계산할 수 있어야 합니다.',
    sections: [
      {
        heading: '1. 디스크 페이지(Slotted Page)와 버퍼 풀 매니저(Buffer Pool)',
        body: [
          'DBMS는 디스크에서 튜플 1개씩 읽지 않고 고정 크기 블록인 페이지(Page, 보통 4KB~16KB) 단위로 I/O를 수행합니다. 가변 길이 튜플(VARCHAR 등)을 한 페이지 안에 효율적으로 저장하기 위해 표준으로 쓰이는 레이아웃이 Slotted Page입니다. 페이지 상단(헤더)에는 슬롯 배열(Slot Array: 각 튜플의 페이지 내 오프셋과 길이)이 아래로 자라고, 실제 튜플 데이터는 페이지 맨 끝에서 위로 거꾸로 자랍니다. 덕분에 페이지 내부를 조각 모음(Compact)해도 외부 인덱스가 가리키는 Record ID(RID = <page_id, slot_num>)는 단 하나도 깨지지 않습니다.',
          '버퍼 풀(Buffer Pool)은 DBMS가 OS 페이지 캐시에 의존하지 않고 직접 관리하는 메모리 프레임 배열입니다. 각 프레임마다 (1) 현재 몇 개의 쿼리가 이 페이지를 사용 중인지 세는 pin_count와 (2) 메모리에서 수정되었는지 표시하는 dirty_bit를 유지합니다. pin_count > 0인 페이지는 절대 교체(Eviction) 대상이 될 수 없으며, 페이지가 더 이상 필요 없을 때 호출자가 반드시 unpin()을 해주어야 프레임 고갈을 막을 수 있습니다.',
        ],
        bullets: [
          'DBMS가 OS mmap 대신 자체 버퍼 풀을 관리하는 3가지 이유: (1) 트랜잭션 WAL 순서 강제(Flush 제어), (2) 쿼리 패턴 기반 맞춤 교체 정책(MRU 등), (3) 크래시 복구 및 비동기 Prefetch 제어.',
          'Eviction 절차: 교체 대상 프레임은 반드시 pin_count == 0이어야 하며, dirty_bit == 1이라면 새 페이지를 덮어쓰기 전에 반드시 디스크에 Write-back 해야 합니다.',
          'Record ID(RID) = (page_id, slot_id)의 불변성 덕분에 Slotted Page 내부의 튜플 이동이 보조 인덱스에 전혀 영향을 주지 않습니다.',
        ],
      },
      {
        heading: '2. 버퍼 교체 정책과 순차 스캔 홍수(Sequential Flooding)',
        body: [
          '운영체제와 마찬가지로 버퍼 풀의 대표 교체 정책은 LRU(Least Recently Used)와 그 근사치인 Clock입니다. 그러나 데이터베이스에는 LRU를 완전히 무력화하는 악명 높은 워크로드가 존재합니다. 바로 버퍼 풀 크기(B 프레임)보다 페이지 수가 겨우 1개 더 많은 테이블(B + 1 페이지)을 반복적으로 처음부터 끝까지 순차 스캔(예: Nested Loop Join의 Inner 테이블 반복 스캔)하는 경우입니다.',
          '이 상황에서 LRU는 다음에 가장 먼저 다시 필요할 "가장 오래된 페이지(1번 페이지)"를 매번 희생자로 골라 내쫓기 때문에 버퍼 히트율이 정확히 0%로 추락합니다! 이 현상을 순차 스캔 홍수(Sequential Flooding)라고 하며, 이런 반복 순차 스캔 패턴에서는 오히려 가장 최근에 쓴 페이지를 내쫓는 MRU(Most Recently Used)나 최근 2번째 참조 시점을 추적하는 LRU-K(예: LRU-2)가 훨씬 높은 히트율을 달성합니다.',
        ],
        bullets: [
          'Sequential Flooding 조건: 버퍼 크기 B, 스캔 테이블 크기 N > B일 때 반복 순차 스캔 + LRU 조합 ⇒ 히트율 0% (매 페이지마다 미스!).',
          'MRU의 역전: N = B + 1인 반복 스캔에서 MRU는 첫 B-1개 페이지를 버퍼에 고정하고 마지막 프레임만 교체하므로, 두 번째 스캔부터 (B-1)/(B+1)의 높은 히트율을 기록합니다.',
          'LRU-K (예: PostgreSQL/InnoDB의 변형): 한 번만 스캔하고 버려지는 대용량 테이블이 자주 쓰이는 인덱스 루트/상위 페이지를 밀어내는 "버퍼 풀 오염(Cache Pollution)"을 방지합니다.',
        ],
      },
      {
        heading: '3. B+Tree 인덱스 구조와 삽입·분할(Copy-up vs Push-up)',
        body: [
          'B+Tree는 디스크 I/O 횟수를 최소화하기 위해 분기 계수(Fan-out)를 수백~수천으로 극대화한 자기 균형(Self-Balancing) 다진 탐색 트리입니다. 루트에서 모든 리프까지의 높이가 항상 동일하므로(보통 수억 건 데이터도 높이 3~4!), 어떤 키든 단 3~4번의 페이지 읽기로 찾을 수 있습니다. 일반 B-Tree와 달리 B+Tree는 모든 실제 데이터 포인터(RID)를 오직 리프 노드에만 저장하고, 리프 노드들을 이중 연결 리스트로 이어 두어 범위 검색(BETWEEN, >, <)을 초고속 순차 스캔으로 처리합니다.',
          '차수(Order)가 d인 B+Tree에서 루트를 제외한 모든 노드는 최소 d개, 최대 2d개의 키를 유지(최소 50% 점유율 보장)해야 합니다. 삽입 시 노드가 2d + 1개로 넘쳐 분할(Split)할 때 리프 노드와 내부 노드의 규칙이 결정적으로 다릅니다: 리프 분할에서는 가운데 키를 부모로 "복사 올려(Copy-up)" 리프에도 그 키가 남아 있게 해야 하지만, 내부 노드 분할에서는 가운데 키를 부모로 "밀어 올려(Push-up)" 하위 두 내부 노드에는 중복 남기지 않습니다.',
        ],
        bullets: [
          '높이 공식: 평균 Fan-out이 F(예: 4KB 페이지, 16B 엔트리 × 67% 점유율 ≈ 170)라면 높이 3만으로 170^3 ≈ 490만 개, 높이 4로 8억 개 이상의 리프 엔트리를 색인합니다.',
          '리프 분할(Copy-up): [10, 20, 25, 30, 40] → 왼쪽 [10, 20], 오른쪽 [25, 30, 40], 부모에 25 복사(25의 RID가 리프에 반드시 남아 있어야 함!).',
          '내부 노드 분할(Push-up): [25, 50, 60, 75, 90] → 왼쪽 [25, 50], 오른쪽 [75, 90], 부모에 60 이동(내부 노드는 길잡이 라우터 역할만 하므로 중복 불필요).',
          '대량 적재(Bulk Loading): 데이터를 하나씩 삽입하면 무작위 I/O와 50% 점유율 낭비가 생기지만, 키로 미리 정렬한 뒤 리프를 80~90% 채우며 상향식(Bottom-up) 구축하면 훨씬 빠르고 콤팩트한 B+Tree가 완성됩니다.',
        ],
      },
      {
        heading: '4. Clustered vs Unclustered 인덱스, Covering Index와 최좌측 접두사 규칙',
        body: [
          '인덱스의 키 정렬 순서와 실제 테이블 데이터 페이지의 물리적 저장 순서가 일치하는 인덱스를 Clustered Index(클러스터드 인덱스), 일치하지 않는 인덱스를 Unclustered Index(보조 인덱스)라고 합니다. 데이터 행의 물리적 순서는 하나뿐이므로 테이블당 Clustered Index는 최대 1개만 존재할 수 있습니다(MySQL InnoDB의 PK가 대표적).',
          '범위 검색에서 둘의 성능 격차는 압도적입니다. Clustered Index는 리프에서 찾은 범위의 데이터 행들이 디스크상에 연속된 소수 페이지에 모여 있어 순차 I/O로 금방 읽지만, Unclustered Index는 리프의 각 RID가 디스크 사방팔방의 서로 다른 데이터 페이지를 가리키므로 최악의 경우 "매칭 튜플 1건당 1번의 랜덤 I/O"가 터집니다. 따라서 선택도(Selectivity)가 5~10%만 넘어도 Unclustered Index는 풀 테이블 스캔(Full Table Scan)보다 오히려 수 배 느려집니다.',
        ],
        bullets: [
          'Covering Index (Index-Only Scan): 쿼리가 SELECT하는 모든 컬럼이 인덱스 리프 자체에 포함되어 있으면(예: CREATE INDEX ... INCLUDE (name)), 실제 테이블 데이터 페이지에 아예 접근하지 않아 랜덤 I/O가 0이 됩니다.',
          '복합 인덱스 최좌측 접두사 규칙(Leftmost Prefix Rule): 인덱스 (A, B, C)는 WHERE A=1, WHERE A=1 AND B=2, WHERE A=1 AND B>5에는 완벽히 활용되지만, A 없이 WHERE B=2만 조회하거나 A가 범위(WHERE A>1 AND B=2)일 때는 B 컬럼의 탐색 가속이 끊어집니다.',
          '인덱스 컬럼 가공 금지: WHERE YEAR(created_at) = 2026 또는 WHERE salary * 1.1 > 10000처럼 컬럼에 함수/연산을 씌우면 B+Tree 정렬 순서를 쓸 수 없어 인덱스가 무력화됩니다. 반드시 WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\' 형태로 재작성하세요.',
        ],
      },
    ],
    comparisonTable: {
      title: '데이터베이스 파일 조직 및 인덱스 방식 5종 비교',
      headers: ['구조', '동등 검색(Point)', '범위 검색(Range)', '삽입/삭제 비용', '테이블당 개수', '핵심 트레이드오프'],
      rows: [
        ['Heap File (무정렬)', 'O(N) 전체 스캔', 'O(N) 전체 스캔', 'O(1) 끝에 추가', '1개 (기본 저장)', '쓰기 빠름, 모든 검색이 느림'],
        ['Sorted File', 'O(log N) 이진 탐색', 'O(log N + K) 빠름', 'O(N) 페이지 시프트', '1개', '동적 삽입/삭제 유지 비용 극심'],
        ['Clustered B+Tree', 'O(log_F N) 3~4 I/O', 'O(log_F N + K/P) 최적', 'O(log_F N)', '최대 1개', '범위 검색 최강, 삽입 시 페이지 분할'],
        ['Unclustered B+Tree', 'O(log_F N) + 1 I/O', 'O(log_F N + K) 위험!', 'O(log_F N)', '무제한 생성 가능', '낮은 선택도에서만 유리, 높으면 FTS보다 느림'],
        ['Hash Index', 'O(1) (1~2 I/O) 최강', '불가능 (전체 스캔)', 'O(1)', '무제한 생성 가능', '동등(=)만 초고속, 범위/정렬/접두사 불가'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 차수 d=2 B+Tree의 리프 분할(Copy-up) vs 내부 노드 분할(Push-up) 추적',
        problem:
          '차수 d=2(루트 제외 각 노드 최소 2개, 최대 4개 키)인 B+Tree에서 (1) 리프 노드 [10, 20, 30, 40]에 키 25를 삽입할 때의 분할 결과를 구하고, (2) 내부 노드 [25, 50, 75, 90]으로 키 60이 올라와 오버플로가 발생할 때의 분할 결과를 구하시오.',
        steps: [
          '1단계 (리프 오버플로 상태): 리프 노드 [10, 20, 30, 40]에 25를 삽입하면 [10, 20, 25, 30, 40]으로 최대 키 개수(2d = 4)를 초과합니다.',
          '2단계 (리프 분할 — Copy-up): 앞 d=2개 키 [10, 20]을 왼쪽 리프에, 나머지 d+1=3개 키 [25, 30, 40]을 오른쪽 리프에 배치하고 리프 연결 리스트 포인터를 잇습니다. 오른쪽 리프의 첫 키 25를 부모 노드로 "복사(Copy-up)"합니다.',
          '3단계 (Copy-up 이유 확인): 만약 25를 리프에서 빼버리면 25에 해당하는 실제 데이터 포인터(RID)가 사라져 버리므로 리프 분할은 반드시 Copy-up이어야 합니다.',
          '4단계 (내부 노드 오버플로 상태): 내부 노드 [25, 50, 75, 90]에 하위 분할로 키 60이 올라오면 임시로 [25, 50, 60, 75, 90](키 5개, 자식 포인터 6개)이 되어 2d=4를 초과합니다.',
          '5단계 (내부 노드 분할 — Push-up): 가운데 키 60을 부모로 "밀어 올리고(Push-up)", 왼쪽 내부 노드에 [25, 50](자식 포인터 3개), 오른쪽 내부 노드에 [75, 90](자식 포인터 3개)만 남깁니다. 이제 새 루트는 [60]이 되며 트리 높이가 1 증가합니다.',
        ],
        answer:
          '(1) 리프 분할(Copy-up): 부모 [25], 왼쪽 리프 [10, 20], 오른쪽 리프 [25, 30, 40]. (2) 내부 노드 분할(Push-up): 새 루트 [60], 왼쪽 내부 [25, 50], 오른쪽 내부 [75, 90].',
      },
      {
        title: '예제 2: 5% 선택도 범위 쿼리에서 Clustered vs Unclustered vs Full Scan I/O 비용 비교',
        problem:
          '테이블 R에 총 100,000개의 튜플이 있고 페이지당 50개의 튜플이 저장되어 있다(총 2,000 데이터 페이지). B+Tree(Alternative 2: 리프에 <key, RID> 저장)의 높이는 3(루트→내부→리프)이고 리프 페이지당 200개의 엔트리가 들어간다. 전체의 5%(5,000건)를 반환하는 범위 쿼리에 대해 (1) Full Table Scan, (2) Clustered B+Tree, (3) Unclustered B+Tree(최악 가정)의 디스크 I/O 비용을 비교하시오.',
        steps: [
          '1단계 (Full Table Scan 비용): 인덱스를 무시하고 2,000개의 데이터 페이지를 순차 스캔하므로 정확히 2,000 I/Os입니다.',
          '2단계 (공통 B+Tree 인덱스 탐색 비용): 루트(1) + 내부 노드(1) = 2 I/Os로 첫 리프에 도달합니다. 매칭되는 5,000개 엔트리는 5,000 / 200 = 25개의 연속된 리프 페이지에 걸쳐 있으므로 리프 읽기 25 I/Os. 총 인덱스 탐색 비용 = 2 + 25 = 27 I/Os입니다.',
          '3단계 (Clustered B+Tree 데이터 읽기): 튜플들이 키 순서대로 물리 정렬되어 있으므로 5,000개 튜플은 5,000 / 50 = 100개의 연속 데이터 페이지에만 모여 있습니다. 총 비용 = 27 + 100 = 127 I/Os!',
          '4단계 (Unclustered B+Tree 데이터 읽기 — 최악): 5,000개 튜플이 2,000개 페이지에 무작위로 흩어져 있어 버퍼 미스 시 튜플마다 1번의 랜덤 I/O가 발생합니다. 데이터 읽기 ≈ 5,000 I/Os. 총 비용 = 27 + 5,000 = 5,027 I/Os!',
          '5단계 (옵티마이저의 결론): Unclustered 인덱스(5,027 랜덤 I/O)가 Full Table Scan(2,000 순차 I/O)보다 2.5배 이상 느립니다! 따라서 쿼리 옵티마이저는 5% 선택도에서 Unclustered 인덱스를 의도적으로 버리고 Full Table Scan을 선택합니다.',
        ],
        answer:
          'Clustered B+Tree(127 I/Os) << Full Table Scan(2,000 I/Os) << Unclustered B+Tree(5,027 I/Os). 인덱스가 있다고 무조건 빠른 것이 아니며, Unclustered 인덱스는 매우 높은 선택성(보통 1~2% 미만)에서만 유리합니다.',
      },
    ],
    codeExample: {
      title: 'SQL 복합 인덱스(Leftmost Prefix) & Covering Index 설계 및 사용 판별',
      language: 'sql',
      code: `-- 복합 인덱스(dept_id, salary) + 커버링용 INCLUDE(emp_name) 생성
CREATE INDEX idx_emp_dept_sal_cov
    ON Employees (dept_id, salary)
    INCLUDE (emp_name);

-- [패턴 1] Index-Only Scan (최고 성능: 테이블 힙 접근 0회!)
-- dept_id 동등(=) + salary 범위(>=) 모두 인덱스 정렬 활용, emp_name도 리프에 존재
SELECT emp_name, salary
FROM Employees
WHERE dept_id = 10 AND salary >= 120000;

-- [패턴 2] 인덱스 탐색 가속 성공, 단 힙 접근 발생 (Index Scan)
-- hire_date는 인덱스에 없으므로 매칭된 RID로 데이터 페이지를 추가 조회
SELECT emp_name, hire_date
FROM Employees
WHERE dept_id = 10 AND salary BETWEEN 90000 AND 110000;

-- [패턴 3] Leftmost Prefix 위반 → B+Tree 탐색 불가! (Full Table Scan 유발)
-- 선두 컬럼 dept_id 조건이 없어 salary만으로는 트리 탐색 불가
SELECT emp_name, salary
FROM Employees
WHERE salary >= 120000;

-- [패턴 4] 인덱스 컬럼 가공 실수 (SARGable 위반 → 인덱스 무력화)
-- Bad:  WHERE salary * 1.10 >= 120000
-- Good: 우변으로 상수 연산을 넘겨 인덱스 범위 탐색 유지!
SELECT emp_name, salary
FROM Employees
WHERE dept_id = 10 AND salary >= 120000 / 1.10;`,
      walkthrough: [
        'INCLUDE (emp_name) 절은 emp_name을 내부 노드의 정렬 키에는 넣지 않아 Fan-out을 유지하면서도, 리프 노드에만 함께 저장해 Index-Only Scan을 가능하게 합니다.',
        '패턴 1은 선두 컬럼(dept_id)에 동등 조건, 두 번째 컬럼(salary)에 범위 조건을 걸어 B+Tree 탐색 범위를 정확히 좁히고 테이블 힙 I/O까지 0으로 줄입니다.',
        '패턴 3처럼 복합 인덱스의 첫 번째 컬럼(dept_id)이 조건에서 빠지면 사전에서 성(Last Name) 없이 이름(First Name)만으로 찾는 것과 같아 B+Tree 탐색을 쓸 수 없습니다.',
        '패턴 4에서 컬럼 자체에 산술식이나 함수를 씌우면(salary * 1.10) 옵티마이저가 인덱스를 포기하므로, 반드시 상수 쪽으로 식을 이항(SARGable 형태)해야 합니다.',
      ],
    },
    pitfalls: [
      '버퍼 풀 크기가 B이고 테이블 크기가 B + 1 페이지인 반복 순차 스캔에서 LRU가 잘 동작할 거라 착각하기 쉽지만, 실제로는 히트율 0%인 Sequential Flooding이 발생합니다.',
      'B+Tree에서 리프 노드 분할(Copy-up)과 내부 노드 분할(Push-up)을 거꾸로 적용해, 리프에서 키를 누락시키거나 내부 노드에 불필요한 중복 키를 남기는 실수가 시험에서 매우 빈번합니다.',
      'Unclustered 인덱스를 만들어 두기만 하면 모든 WHERE 조건이 빨라진다고 오해하기 쉽지만, 매칭 비율이 몇 %만 넘어도 랜덤 I/O 폭증 때문에 옵티마이저가 인덱스를 무시하고 Seq Scan을 고릅니다.',
      '복합 인덱스 (A, B)를 만들 때 범위 조건이 자주 걸리는 컬럼(예: created_at)을 앞에 두고 동등 조건 컬럼(예: user_id)을 뒤에 두면, A가 범위인 순간 B의 정렬이 깨져 인덱스 효율이 급감합니다(항상 "동등(=) 컬럼 먼저, 범위(>/<) 컬럼 나중").',
    ],
    practiceTask:
      'E-commerce 주문 테이블 Orders(order_id, user_id, status, created_at, total_amount)에서 가장 자주 실행되는 쿼리가 `SELECT total_amount FROM Orders WHERE user_id = ? AND status = \'PAID\' AND created_at >= ? ORDER BY created_at DESC;` 입니다. 이 쿼리를 단 한 번의 Index-Only Scan과 정렬 생략(No Sort)으로 처리할 수 있는 최적의 복합 인덱스 컬럼 순서를 설계하고 그 이유를 설명하세요.',
    practiceHint:
      '동등(=) 조건 컬럼들을 선두에, 범위(>=) 및 ORDER BY 컬럼을 그 다음에 배치하고, SELECT 절의 나머지 컬럼을 리프에 포함시켜 보세요.',
    practiceSolution:
      '최적 인덱스: CREATE INDEX idx_orders_opt ON Orders (user_id, status, created_at DESC) INCLUDE (total_amount);\n이유: (1) 동등 조건인 user_id, status를 앞에 배치해 해당 사용자의 PAID 주문들만 하나의 연속 구간으로 압축합니다(선택도가 더 높은 user_id를 최선두에 둠). (2) 그다음 created_at DESC를 배치하면 >= 조건 범위 스캔과 ORDER BY created_at DESC 정렬이 추가 정렬(Sort) 연산 없이 리프 스캔만으로 완료됩니다. (3) total_amount를 INCLUDE해 테이블 힙 접근 없는 Index-Only Scan을 달성합니다.',
    quizzes: [
      {
        question: '버퍼 풀 크기가 4프레임이고 테이블 R이 5페이지로 구성되어 있다. 테이블 R을 처음부터 끝까지 반복 순차 스캔할 때 LRU 교체 정책의 버퍼 히트율은 얼마인가?',
        options: ['80%', '50%', '20%', '0%'],
        answerIndex: 3,
        explanation:
          'Sequential Flooding의 교과서적 사례입니다. 1,2,3,4 적재 후 5를 읽을 때 가장 오래된 1을 내쫓고, 다음 바퀴에서 1을 읽을 때 2를 내쫓는 식으로 매 페이지마다 미스가 발생해 히트율이 0%가 됩니다.',
      },
      {
        question: 'B+Tree에서 리프 노드 분할과 내부 노드 분할의 핵심 차이점으로 올바른 것은?',
        options: [
          '리프 분할은 가운데 키를 부모로 Push-up(제거 후 이동)하고, 내부 분할은 Copy-up(복사)한다',
          '리프 분할은 가운데 키를 부모로 Copy-up(리프에 유지하며 복사)하고, 내부 분할은 Push-up(하위에서 빼서 부모로 이동)한다',
          '둘 다 가운데 키를 완전히 삭제한다',
          '내부 노드는 절대 분할되지 않는다',
        ],
        answerIndex: 1,
        explanation:
          '리프 노드는 모든 검색 키의 실제 RID를 빠짐없이 보관해야 하므로 분할 시 가운데 키를 리프에 남겨둔 채 부모로 복사(Copy-up)하지만, 내부 노드는 분기 라우팅 역할만 하므로 가운데 키를 부모로 밀어 올립니다(Push-up).',
      },
      {
        question: '복합 B+Tree 인덱스 (A, B, C)가 생성되어 있을 때, B+Tree 탐색의 선두 키 가속을 전혀 활용하지 못하는 쿼리는?',
        options: [
          'WHERE A = 10',
          'WHERE A = 10 AND B = 20',
          'WHERE A = 10 AND B > 20',
          'WHERE B = 20 AND C = 30',
        ],
        answerIndex: 3,
        explanation:
          '복합 인덱스는 최좌측 접두사(Leftmost Prefix)인 A 기준으로 먼저 정렬되어 있으므로, A 조건이 빠진 WHERE B = 20 AND C = 30은 트리 탐색 가속을 사용할 수 없습니다.',
      },
      {
        question: 'Slotted Page 내부에서 튜플의 크기가 바뀌거나 삭제되어 페이지 내부를 압축(Compaction)할 때, 외부 B+Tree 인덱스의 RID 포인터를 수정하지 않아도 되는 이유는?',
        options: [
          '튜플이 물리적으로 절대 이동하지 않기 때문이다',
          '외부 RID는 바이트 오프셋이 아니라 (page_id, slot_num)을 가리키고, 페이지 헤더의 슬롯 배열이 실제 바이트 오프셋으로 간접 매핑하기 때문이다',
          'B+Tree는 RID 대신 테이블 전체를 복사해 저장하기 때문이다',
          '압축 시 모든 인덱스를 자동으로 삭제하기 때문이다',
        ],
        answerIndex: 1,
        explanation:
          'Slotted Page의 슬롯 배열이 간접 참조(Indirection) 계층 역할을 하므로, 페이지 안에서 튜플을 옮기고 슬롯의 오프셋 값만 갱신하면 외부 RID(<page_id, slot_num>)는 그대로 유효합니다.',
      },
    ],
    resources: [
      {
        label: 'USFCA — B+Tree 인터랙티브 삽입/분할 시각화 도구',
        url: 'https://www.cs.usfca.edu/~galles/visualization/BPlusTree.html',
        type: 'interactive',
      },
      {
        label: 'Use The Index, Luke — 실전 SQL 인덱스 완벽 가이드',
        url: 'https://use-the-index-luke.com/',
        type: 'book',
      },
      {
        label: 'CMU 15-445 — Buffer Pool & B+Tree Storage 강의',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
    ],
  },

  'um-484-4': {
    summary:
      '같은 SQL 쿼리라도 어떤 순서로 조인하고 어떤 물리적 조인 알고리즘을 선택하느냐에 따라 실행 시간이 0.01초에서 10시간으로 벌어집니다. UMich EECS 484 P4에서는 디스크와 버퍼 풀 제약 하에서 2-Pass Grace Hash Join(Partition & Probe)을 C++로 직접 구현하며, 기말고사에서는 Block Nested Loop, Sort-Merge, Grace Hash Join의 정확한 디스크 I/O 계산, System R 동적 프로그래밍 옵티마이저, 그리고 EXPLAIN 실행 계획 분석이 핵심으로 다뤄집니다.',
    sections: [
      {
        heading: '1. 논리적 최적화(Pushdown)와 System R 동적 프로그래밍 옵티마이저',
        body: [
          '선언적 SQL 쿼리가 들어오면 파서(Parser)는 이를 관계 대수 트리(Logical Plan)로 변환합니다. 첫 번째 최적화 단계는 휴리스틱 동치 변환입니다. 가장 효과적인 규칙은 Selection Pushdown(조건절을 조인 아래로 최대한 내려 중간 결과 행 수를 대폭 축소)과 Projection Pushdown(불필요한 컬럼을 일찍 버려 튜플 크기를 축소)입니다.',
          '하지만 N개 테이블을 조인할 때 가능한 조인 순서의 수는 O(N!)에 달해 모두 탐색할 수 없습니다. 현대 RDBMS 옵티마이저의 원형인 IBM System R(Selinger) 옵티마이저는 탐색 공간을 왼쪽 깊은 트리(Left-Deep Join Tree: 파이프라이닝에 유리)로 제한하고, 동적 프로그래밍(DP)으로 부분 집합 크기 1 → 2 → … → N 순으로 최적 플랜을 상향식 구축합니다. 이때 단순히 최저 비용 플랜 1개만 남기지 않고, 상위 연산(ORDER BY, GROUP BY, Sort-Merge Join)에서 정렬 비용을 아껴줄 수 있는 "흥미로운 정렬 순서(Interesting Order)"별 최저 비용 플랜도 함께 보관합니다.',
        ],
        bullets: [
          'Left-Deep Tree의 장점: 오른쪽 입력이 항상 기본 테이블(Base Relation)이므로 왼쪽 중간 결과를 디스크에 쓰지 않고 파이프라이닝(Pipelining)으로 흘려보내며 인덱스 조인을 활용하기 좋습니다.',
          'System R DP 점화식: 크기 k인 테이블 부분집합 S의 최적 플랜은 각 t ∈ S에 대해 BestPlan(S - {t}) ⋈ t 중 최소 비용(및 Interesting Order별 최소 비용)을 선택합니다.',
          '카디널리티 추정(Selectivity): 카탈로그 통계(최솟값/최댓값, 고유 값 개수 NDV, 히스토그램)를 바탕으로 조건별 선택도 RF(Reduction Factor)를 계산합니다. 균등 분포 가정 시 A = c의 RF = 1 / NDV(A), 조인 R.a = S.a의 RF = 1 / max(NDV(R.a), NDV(S.a))입니다.',
          '독립성 가정의 함정: WHERE make = \'Honda\' AND model = \'Civic\'처럼 상관관계가 강한 두 컬럼에 독립 곱셈(RF1 × RF2)을 적용하면 행 수를 극단적으로 과소 추정해 잘못된 Nested Loop 플랜을 선택하게 됩니다.',
        ],
      },
      {
        heading: '2. 외부 조인 알고리즘 정밀 분석: BNLJ vs Sort-Merge vs Grace Hash Join',
        body: [
          '두 릴레이션 R(|R| 페이지)과 S(|S| 페이지)가 버퍼 풀 B 페이지보다 훨씬 클 때 디스크 I/O를 최소화하는 3대 조인 알고리즘의 원리를 정확히 구분해야 합니다. Block Nested Loop Join(BNLJ)은 외부(Outer) 테이블을 한 번에 B - 2 페이지씩 청크로 메모리에 올려놓고(나머지 2페이지는 내부 테이블 입력 1 + 결과 출력 1), 내부(Inner) 테이블 전체를 스캔하며 매칭합니다. 비용은 |R| + ⌈|R| / (B - 2)⌉ × |S|이므로 반드시 "페이지 수가 더 작은 테이블"을 Outer로 두어야 합니다.',
          'Sort-Merge Join(SMJ)은 양쪽 테이블을 조인 키로 외부 병합 정렬(External Merge Sort)한 뒤 두 포인터로 선형 병합합니다. 만약 두 테이블의 초기 정렬 런(Run) 총합이 B - 1 이하라면 정렬의 마지막 병합 단계와 조인 병합을 하나로 합쳐 단 3(|R| + |S|) I/O로 끝낼 수 있습니다. 하지만 정렬 비용 자체가 부담스럽거나 출력 정렬이 필요 없다면, EECS 484 P4의 주인공인 Grace Hash Join(GHJ)이 최강입니다.',
        ],
        bullets: [
          'Grace Hash Join 2단계: (1) Partition 단계 — 버퍼 1페이지는 입력, B-1페이지는 출력 버퍼로 써서 해시 함수 h1으로 R과 S를 각각 B-1개 디스크 파티션으로 분할(2(|R|+|S|) I/O). (2) Probe 단계 — 대응하는 파티션 쌍 (R_i, S_i) 중 작은 쪽을 메모리에 해시 테이블(다른 해시 함수 h2 사용!)로 올리고 큰 쪽을 스캔하며 매칭(|R|+|S| I/O).',
          'Grace Hash Join 총 비용 및 메모리 조건: 총 비용은 3(|R| + |S|) I/O로 선형이며, 2-Pass로 끝나려면 작은 테이블의 파티션 평균 크기가 프로브 메모리에 들어가야 하므로 대략 B > sqrt(min(|R|, |S|)) + 2가 필요합니다.',
          '핵심 주의 (EECS 484 P4): Partition 단계의 h1과 Probe 단계의 h2는 반드시 서로 독립적인 다른 해시 함수를 써야 합니다! 같은 함수를 쓰면 파티션 i 안의 모든 키가 h1(k) mod (B-1) == i로 동일해져 Probe 해시 테이블에서 대충돌이 일어납니다.',
          '데이터 편향(Skew) 대응: 특정 파티션이 메모리를 넘치면 그 파티션만 새로운 해시 함수로 재귀 파티셔닝(Recursive Partitioning)을 수행해야 합니다.',
        ],
      },
      {
        heading: '3. Index Nested Loop Join(INLJ)과 조인 알고리즘 선택 기준',
        body: [
          '만약 내부(Inner) 테이블 S의 조인 키에 B+Tree나 Hash 인덱스가 존재하고 외부(Outer) 테이블 R의 튜플 수가 매우 적다면(예: Selection Pushdown 후 50행만 남음), 전체 테이블을 파티셔닝하거나 정렬하는 것은 낭비입니다. 이때는 R의 각 튜플마다 S의 인덱스를 조회하는 Index Nested Loop Join(INLJ)이 압도적으로 빠릅니다.',
          '반면 조인 조건이 동등(=)이 아닌 부등호(예: R.price < S.budget)라면 Hash Join과 Sort-Merge Join 모두 적용할 수 없으므로 Block Nested Loop Join(또는 인덱스 범위 조회)이 유일한 선택지입니다. 또한 결과가 이미 정렬되어 있어야 한다면(ORDER BY) Sort-Merge Join이 별도의 최종 Sort 연산을 제거해 Hash Join을 이길 수 있습니다.',
        ],
        bullets: [
          'INLJ 비용: |R| + (R의 튜플 수) × (S 인덱스 탐색 + 매칭 튜플 조회 I/O). R이 작고 S 인덱스가 Clustered일 때 최강입니다.',
          'Equi-Join(=) 대용량 두 테이블 조인: 메모리만 충분하면 보통 Grace Hash Join(3(|R|+|S|))이 CPU/캐시 효율까지 우수해 기본 선택됩니다.',
          '심한 데이터 편향(Skew)이나 출력 정렬이 필요한 Equi-Join: Sort-Merge Join이 안정적인 성능을 보장합니다.',
        ],
      },
      {
        heading: '4. PostgreSQL EXPLAIN (ANALYZE, BUFFERS) 해부 및 병목 진단',
        body: [
          '이론적 옵티마이저 비용 모델이 실제 데이터베이스에서 어떻게 작동하는지 들여다보는 X-ray가 바로 EXPLAIN입니다. 단순 EXPLAIN은 쿼리를 실행하지 않고 옵티마이저의 "예상 비용(cost=startup..total)"과 "예상 행 수(rows)"만 보여주지만, EXPLAIN (ANALYZE, BUFFERS)는 쿼리를 실제로 실행하여 각 연산자 노드의 실제 소요 시간(actual time), 실제 반환 행 수(actual rows), 반복 실행 횟수(loops), 그리고 버퍼 풀 히트/디스크 읽기 페이지 수(shared hit / read)를 정밀하게 보고합니다.',
          '실행 계획을 읽을 때는 트리 가장 안쪽(들여쓰기가 깊은 자식 노드)부터 바깥쪽으로 데이터 흐름을 따라가며 두 가지를 집중 진단합니다: (1) Estimated Rows와 Actual Rows의 10배~1000배 괴리(통계 오래됨 또는 상관 컬럼 오추정으로 잘못된 조인 전략 선택), (2) Nested Loop 노드의 loops 값이 수만 회에 달하면서 내부에 Seq Scan이 걸린 경우(인덱스 누락).',
        ],
        bullets: [
          'cost=0.43..152.10: 앞 숫자(0.43)는 첫 번째 행을 내보내기까지 드는 Startup Cost(Sort/Hash Build가 크면 높음), 뒤 숫자(152.10)는 모든 행을 끝낼 때까지의 Total Cost입니다.',
          'actual time과 rows는 "1회 loop당 평균치"이므로, 총 소요 시간은 actual time × loops로 계산해야 정확합니다!',
          'Rows Removed by Filter가 수십만 건에 달하면 인덱스가 필터 조건을 타지 못하고 테이블을 과다 스캔하고 있다는 명백한 신호입니다.',
          'Batches > 1 (Hash Join) 또는 External Merge Disk (Sort): work_mem이 부족해 메모리 안에서 못 끝내고 디스크로 스필(Spill)되었다는 뜻입니다.',
        ],
      },
    ],
    comparisonTable: {
      title: '주요 외부 조인 알고리즘 디스크 I/O 비용 및 특성 비교 (|R| ≤ |S|, 버퍼 B)',
      headers: ['조인 알고리즘', '디스크 I/O 비용 공식', '메모리 요구 조건', '비동등(<, >) 지원', '정렬된 출력', '데이터 편향(Skew) 민감도'],
      rows: [
        ['Simple NLJ (튜플 단위)', '|R| + Tuple(R) × |S|', 'B ≥ 3', '지원', '아니오', '낮음 (항상 매우 느림)'],
        ['Block NLJ (BNLJ)', '|R| + ⌈|R|/(B-2)⌉ × |S|', 'B ≥ 3 (클수록 유리)', '지원', '아니오', '낮음'],
        ['Index NLJ (INLJ)', '|R| + Tuple(R) × (Idx + Fetch)', 'B ≥ 3 + 인덱스', 'B+Tree 시 지원', '아니오', '중간 (매칭 많으면 폭증)'],
        ['Sort-Merge Join (2-Pass)', '3(|R|+|S|) (최적 병합) ~ 5(|R|+|S|)', 'B > √max(|R|, |S|)', '동등(=) 전용', '예 (조인 키 정렬)', '낮음 (편향에 강건)'],
        ['Grace Hash Join (2-Pass)', '3(|R| + |S|)', 'B > √min(|R|, |S|) + 2', '동등(=) 전용', '아니오', '높음 (재귀 파티셔닝 필요)'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: |R|=1,000, |S|=500, 버퍼 B=52에서 BNLJ, SMJ, Grace Hash Join I/O 정량 비교',
        problem:
          '두 릴레이션 R(|R| = 1,000 페이지)과 S(|S| = 500 페이지)를 버퍼 풀 B = 52 페이지로 Equi-Join 하려 한다(최종 출력 쓰기 비용 제외). (1) 최적 Outer를 선택한 BNLJ, (2) 최적 2-Pass Sort-Merge Join, (3) 2-Pass Grace Hash Join 각각의 정확한 디스크 I/O 횟수를 계산하시오.',
        steps: [
          '1단계 (BNLJ — Outer 선택 및 청크 수): 작은 테이블 S(500)를 Outer로 둡니다. 메모리 청크 크기 = B - 2 = 50 페이지(나머지 2페이지는 R 입력 1 + 결과 출력 1). S의 청크 수 = ⌈500 / 50⌉ = 10회.',
          '2단계 (BNLJ 총 I/O): |S| + 10 × |R| = 500 + 10 × 1,000 = 10,500 I/Os입니다. (참고: 큰 R을 Outer로 두면 1,000 + ⌈1000/50⌉ × 500 = 11,000 I/Os로 500 I/O 손해!)',
          '3단계 (2-Pass Sort-Merge Join 가능성 확인): Pass 0에서 R의 초기 런 수 = ⌈1,000 / 52⌉ = 20개, S의 초기 런 수 = ⌈500 / 52⌉ = 10개. 총 런 합계 = 20 + 10 = 30 ≤ B - 1 (= 51)이므로 정렬의 Pass 1과 조인 병합을 단 한 번에 결합할 수 있습니다!',
          '4단계 (SMJ 총 I/O): Pass 0(R, S 읽기 및 정렬 런 쓰기) = 2 × (1,000 + 500) = 3,000 I/Os + Pass 1(30개 런 동시 병합 조인 읽기) = 1,500 I/Os ⇒ 총 3(|R| + |S|) = 4,500 I/Os. (별도 정렬 후 병합 시 5(|R|+|S|) = 7,500 I/Os).',
          '5단계 (Grace Hash Join 가능성 및 총 I/O): Partition 단계에서 B - 1 = 51개 파티션으로 분할합니다. 작은 테이블 S의 파티션당 평균 크기 = 500 / 51 ≈ 9.8 페이지 ≤ B - 2 (50 페이지)이므로 Probe 메모리에 여유롭게 들어갑니다! 총 비용 = Partition 읽기/쓰기 2(1,500) + Probe 읽기 1(1,500) = 3(|R| + |S|) = 4,500 I/Os.',
        ],
        answer:
          'BNLJ = 10,500 I/Os, 최적 2-Pass Sort-Merge Join = 4,500 I/Os, Grace Hash Join = 4,500 I/Os. 메모리가 충분할 때 Grace Hash Join과 결합 Sort-Merge Join은 BNLJ 대비 I/O를 절반 이하로 줄입니다.',
      },
      {
        title: '예제 2: EXPLAIN ANALYZE 추정 오차 진단 — 왜 옵티마이저가 느린 Nested Loop를 골랐는가?',
        problem:
          '다음 EXPLAIN ANALYZE 결과에서 쿼리가 12초나 걸린 원인을 단계별로 진단하고 해결책을 제시하시오.\nNested Loop (cost=0.43..820.50 rows=120) (actual time=1.2..12450.3 rows=48000 loops=1)\n  -> Seq Scan on Orders o (rows=120) (actual rows=48000 loops=1)\n       Filter: (region = \'US\' AND tier = \'PRIME\')\n  -> Index Scan using idx_cust_pk on Customers c (rows=1) (actual rows=1 loops=48000)\n       Index Cond: (c.cid = o.cid)',
        steps: [
          '1단계 (추정치 vs 실제치 괴리 포착): Orders 스캔 노드의 예상 행 수는 rows=120이지만 실제 반환 행 수는 actual rows=48,000으로 무려 400배나 과소 추정되었습니다.',
          '2단계 (원인 분석 — 독립성 가정 위반 또는 통계 노후화): region=\'US\'(선택도 0.05)와 tier=\'PRIME\'(선택도 0.05)이 서로 강한 양의 상관관계(PRIME 고객 대부분이 US에 거주)를 갖는데, 옵티마이저가 독립 곱셈(0.05 × 0.05 = 0.0025)을 적용했거나 대량 적재 후 ANALYZE 통계를 갱신하지 않았습니다.',
          '3단계 (옵티마이저의 잘못된 플랜 선택 연쇄): 옵티마이저는 Outer가 고작 120행뿐이라고 믿었기 때문에, 120번만 인덱스를 타면 끝나는 Index Nested Loop Join이 Hash Join보다 싸다고 판단했습니다.',
          '4단계 (실제 성능 붕괴): 실제로는 48,000번이나 Customers 인덱스를 랜덤 탐색(loops=48000)하면서 엄청난 랜덤 I/O와 CPU 비용(12.4초)이 폭발했습니다.',
          '5단계 (해결 조치): 먼저 ANALYZE Orders; 로 카탈로그 통계를 최신화하고, 두 컬럼 간 상관관계가 지속되면 PostgreSQL 다변량 확장 통계(CREATE STATISTICS s_reg_tier (dependencies, mcv) ON region, tier FROM Orders;)를 생성해 옵티마이저가 정확한 행 수(48,000)를 추정하고 Hash Join으로 전환하게 유도합니다.',
        ],
        answer:
          'Orders 필터의 400배 카디널리티 과소 추정(120 vs 48,000) 때문에 옵티마이저가 Hash Join 대신 48,000회 루프를 도는 Nested Loop Join을 오선택했습니다. ANALYZE 및 다변량 통계(CREATE STATISTICS)로 추정치를 교정하면 Hash Join으로 전환되어 수십 밀리초로 단축됩니다.',
      },
    ],
    codeExample: {
      title: 'EECS 484 P4 스타일 Grace Hash Join: Partition(h1) & Probe(h2) 핵심 구현',
      language: 'cpp',
      code: `// EECS 484 P4 모델: 총 MEM_SIZE_IN_PAGE개의 메모리 페이지 보유
// Partition 단계: 1페이지 입력 버퍼 + (MEM_SIZE_IN_PAGE - 1)개 출력 파티션 버퍼
std::vector<Bucket> partition(Disk* disk, Mem* mem,
                              std::pair<uint, uint> left_rel,
                              std::pair<uint, uint> right_rel) {
    const uint num_partitions = MEM_SIZE_IN_PAGE - 1;
    std::vector<Bucket> buckets(num_partitions, Bucket(disk));

    auto partition_relation = [&](std::pair<uint, uint> rel, bool is_left) {
        mem->reset();
        const uint input_page_id = MEM_SIZE_IN_PAGE - 1;
        for (uint disk_page = rel.first; disk_page < rel.second; ++disk_page) {
            mem->loadFromDisk(disk, disk_page, input_page_id);
            Page* in_page = mem->mem_page(input_page_id);

            for (uint i = 0; i < in_page->size(); ++i) {
                Record rec = in_page->get_record(i);
                // 핵심: Partition 단계 전용 해시 함수 h1 사용!
                uint part_id = rec.partition_hash() % num_partitions;
                Page* out_page = mem->mem_page(part_id);
                out_page->loadRecord(rec);
                if (out_page->full()) {
                    uint new_disk_id = mem->flushToDisk(disk, part_id);
                    if (is_left) buckets[part_id].add_left_rel_page(new_disk_id);
                    else         buckets[part_id].add_right_rel_page(new_disk_id);
                }
            }
        }
        // 남은 부분적으로 채워진 출력 버퍼 모두 디스크로 플러시
        for (uint p = 0; p < num_partitions; ++p) {
            if (!mem->mem_page(p)->empty()) {
                uint new_disk_id = mem->flushToDisk(disk, p);
                if (is_left) buckets[p].add_left_rel_page(new_disk_id);
                else         buckets[p].add_right_rel_page(new_disk_id);
            }
        }
    };

    partition_relation(left_rel, true);
    partition_relation(right_rel, false);
    return buckets;
}

// Probe 단계: 각 파티션마다 작은 쪽을 h2로 (MEM_SIZE - 2)개 버킷에 적재 후 큰 쪽 스캔
// (나머지 2페이지 = 프로브 입력 버퍼 1 + 결과 출력 버퍼 1)`,
      walkthrough: [
        'Partition 단계에서는 총 B(MEM_SIZE_IN_PAGE)개의 프레임 중 1개를 입력 페이지(input_page_id)로, 나머지 B - 1개를 출력 파티션 버퍼로 할당하여 최대 분할 팬아웃을 달성합니다.',
        '각 튜플은 반드시 partition_hash()(h1)로 목적지 파티션을 결정하며, 출력 페이지가 full()이 되는 즉시 flushToDisk()하여 디스크 페이지 번호를 해당 Bucket에 기록합니다.',
        '관계 스캔이 끝난 뒤에도 메모리에 부분적으로 남아 있는 출력 버퍼를 반드시 모두 플러시해야 마지막 튜플들이 유실되지 않습니다(EECS 484 P4 빈출 버그 방지).',
        '이어지는 Probe 단계에서는 입력 버퍼 1개와 출력 버퍼 1개를 제외한 B - 2개의 프레임을 인메모리 해시 테이블로 쓰며, 반드시 partition_hash()와 독립된 probe_hash()(h2)를 사용해야 해시 충돌을 피할 수 있습니다.',
      ],
    },
    pitfalls: [
      'EECS 484 P4에서 Partition(h1)과 Probe(h2)에 동일한 해시 함수를 쓰면, 파티션 k의 모든 레코드가 h(key) % (B-1) == k이므로 Probe 테이블에서 극심한 버킷 편향과 메모리 오버플로가 터집니다.',
      'Block Nested Loop Join의 청크 크기를 B라고 계산하는 실수가 매우 잦습니다. 내부 테이블 입력 버퍼 1페이지와 출력 버퍼 1페이지를 제외해 반드시 B - 2를 사용해야 합니다.',
      'Grace Hash Join Partition 단계 마지막에 가득 차지 않은 잔여 버퍼들을 flushToDisk()하지 않거나, Probe 단계 마지막에 출력 버퍼에 남은 매칭 레코드를 flush하지 않아 결과 행이 누락되는 버그가 P4 오토그레이더 단골 감점 요인입니다.',
      'EXPLAIN ANALYZE에서 actual time을 볼 때 loops=50000을 곱하지 않고 단일 루프 시간(0.05ms)만 보고 "빠르네!"라고 오판하는 실수를 주의하세요(0.05ms × 50,000 = 2.5초!).',
    ],
    practiceTask:
      '|R| = 400 페이지, |S| = 1,200 페이지인 두 테이블을 버퍼 B = 22 페이지로 Equi-Join 하려 합니다. (1) 2-Pass Grace Hash Join이 메모리 제약(작은 테이블의 파티션 평균 크기 ≤ B - 2)을 만족하는지 판별하고, (2) 만족한다면 총 I/O 비용을 구하고, (3) 만약 B = 15 페이지로 줄어든다면 2-Pass Grace Hash Join이 가능한지 계산해 보세요.',
    practiceHint:
      'Partition 단계에서 생성되는 파티션 수는 B - 1개이고, Probe 단계에서 작은 테이블 R의 한 파티션을 담을 수 있는 메모리 공간은 B - 2 페이지입니다. ⌈|R| / (B - 1)⌉ ≤ B - 2 부등식을 확인하세요.',
    practiceSolution:
      '1) B = 22일 때: 파티션 수 = B - 1 = 21개. 작은 테이블 R(400)의 파티션당 평균 크기 = 400 / 21 ≈ 19.05 페이지. Probe 가용 메모리 = B - 2 = 20 페이지! 19.05 ≤ 20이므로 2-Pass Grace Hash Join이 가능합니다(균등 해시 가정).\n2) 총 I/O 비용 = 3(|R| + |S|) = 3 × (400 + 1,200) = 4,800 I/Os.\n3) B = 15일 때: 파티션 수 = 14개, R의 파티션 평균 크기 = 400 / 14 ≈ 28.57 페이지 > Probe 메모리(B - 2 = 13 페이지). 2-Pass로 불가능하므로 재귀 파티셔닝(3-Pass 이상)이 필요합니다.',
    quizzes: [
      {
        question: '|R| = 200 페이지, |S| = 1,000 페이지, 버퍼 B = 52 페이지일 때, 최적의 Outer를 선택한 Block Nested Loop Join(BNLJ)의 디스크 I/O 비용은? (출력 쓰기 제외)',
        options: ['1,200 I/Os', '3,600 I/Os', '4,200 I/Os', '5,000 I/Os'],
        answerIndex: 2,
        explanation:
          '작은 테이블 R(200)을 Outer로 선택하고 청크 크기 B - 2 = 50을 적용하면 청크 수 = ⌈200 / 50⌉ = 4회입니다. 총 비용 = |R| + 4 × |S| = 200 + 4 × 1,000 = 4,200 I/Os입니다.',
      },
      {
        question: 'Grace Hash Join(EECS 484 P4)에서 Partition 단계의 해시 함수 h1과 Probe 단계의 해시 함수 h2를 반드시 서로 다른 독립 해시 함수로 사용해야 하는 이유는?',
        options: [
          '디스크 블록 크기가 Probe 단계에서 절반으로 줄어들기 때문이다',
          '같은 해시 함수를 쓰면 하나의 파티션에 모인 모든 키가 h1 값이 같아 Probe 단계의 인메모리 해시 테이블에서도 전부 같은 버킷으로 충돌하기 때문이다',
          'SQL 표준이 서로 다른 해시 함수를 문법으로 강제하기 때문이다',
          'h2를 쓰면 비동등 조인(R.a < S.b)도 처리할 수 있기 때문이다',
        ],
        answerIndex: 1,
        explanation:
          '파티션 i에 속한 튜플들은 이미 h1(k) mod (B-1) == i라는 공통 성질을 가지므로, Probe 단계에서 동일한 함수를 재사용하면 해시 분산이 무너져 모든 튜플이 소수 버킷에 쏠리는 대충돌이 발생합니다.',
      },
      {
        question: 'System R 동적 프로그래밍 옵티마이저가 각 테이블 부분 집합에 대해 무조건 최저 비용 플랜 1개만 남기지 않고 "Interesting Order"별 최저 비용 플랜도 별도로 유지하는 이유는?',
        options: [
          '랜덤하게 플랜을 고르기 위해',
          '현재 단계에서는 약간 비싸더라도 이미 정렬된 결과를 유지하면 상위 단계의 Sort-Merge Join, GROUP BY, ORDER BY에서 막대한 정렬 비용을 절약할 수 있기 때문이다',
          'Left-Deep Tree를 Bushy Tree로 바꾸기 위해',
          '디스크 페이지를 2배로 압축하기 위해',
        ],
        answerIndex: 1,
        explanation:
          '부분 문제의 국소 최적(최저 비용 무정렬 플랜)이 상위 쿼리의 정렬 요구사항과 합쳐졌을 때 전역 최적이 아닐 수 있으므로, 정렬 순서(Interesting Order)를 DP 상태 차원에 포함합니다.',
      },
      {
        question: '다음 중 Hash Join과 Sort-Merge Join을 사용할 수 없고 Block Nested Loop Join(또는 인덱스 범위 탐색)을 써야 하는 조인 조건은?',
        options: [
          'R.emp_id = S.emp_id',
          'R.dept_id = S.dept_id AND R.year = S.year',
          'R.salary > S.min_salary AND R.salary < S.max_salary',
          'R.email = S.contact_email',
        ],
        answerIndex: 2,
        explanation:
          'Hash Join은 동등(=) 키를 같은 파티션으로 보내는 원리이고, 표준 Sort-Merge Join 역시 Equi-Join 매칭을 전제로 하므로 범위 부등호 조인(Non-equi Join)에는 적용할 수 없습니다.',
      },
    ],
    resources: [
      {
        label: 'PostgreSQL 공식 문서 — Using EXPLAIN 실행 계획 해부',
        url: 'https://www.postgresql.org/docs/current/using-explain.html',
        type: 'doc',
      },
      {
        label: 'CMU 15-445 — Join Algorithms & Query Optimization 강의',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
      {
        label: 'Use The Index, Luke — Join Operations & Performance',
        url: 'https://use-the-index-luke.com/',
        type: 'book',
      },
    ],
  },

  'um-484-5': {
    summary:
      '수천 명의 사용자가 동시에 계좌를 이체하고 주문하는 도중에 갑자기 서버 전원이 나가더라도 단 1원의 불일치도 허용하지 않는 것이 트랜잭션 관리(동시성 제어 + 크래시 복구)입니다. UMich EECS 484 기말고사의 꽃이자 최고 난이도 단원으로서, 충돌 직렬화 가능성(Precedence Graph), Strict 2PL과 팬텀 문제, MVCC(Snapshot Isolation과 Write Skew), 그리고 Steal/No-Force 버퍼 정책 하에서 "역사를 반복(Repeating History)"하는 ARIES 3단계 복구(Analysis → Redo → Undo)를 완벽히 마스터해야 합니다.',
    sections: [
      {
        heading: '1. ACID 속성과 충돌 직렬화 가능성(Conflict Serializability)',
        body: [
          '트랜잭션(Transaction)은 데이터베이스의 논리적 작업 단위로서 ACID 네 가지 속성을 보장합니다: 원자성(Atomicity — 전부 반영되거나 전부 취소), 일관성(Consistency — 무결성 제약 유지), 격리성(Isolation — 동시 실행해도 각자 혼자 도는 것처럼 보임), 지속성(Durability — 커밋된 결과는 크래시 후에도 영구 보존). 이 중 격리성은 동시성 제어(Concurrency Control)가, 원자성과 지속성은 복구 관리자(Recovery Manager)가 책임집니다.',
          '성능을 위해 여러 트랜잭션의 연산을 교차 실행(Interleaving)하되, 그 결과가 "어떤 직렬 실행 순서(Serial Schedule)"와 완전히 같음을 보장할 때 직렬화 가능(Serializable)하다고 합니다. 실용적인 판별 기준인 충돌 직렬화 가능성(Conflict Serializability)은 서로 다른 트랜잭션이 같은 데이터 항목에 접근하며 최소 하나가 쓰기인 충돌 쌍(RW, WR, WW)의 순서를 간선으로 그린 선행 그래프(Precedence Graph)에 사이클(Cycle)이 없으면 성립하며, 그래프의 위상 정렬 순서가 곧 동치인 직렬 실행 순서가 됩니다.',
        ],
        bullets: [
          '충돌(Conflict) 3가지 조건: (1) 서로 다른 트랜잭션(Ti ≠ Tj), (2) 동일한 데이터 객체(X), (3) 둘 중 최소 하나는 쓰기(Write) 연산 — 즉 RW, WR, WW 쌍만 충돌(RR은 충돌 아님!).',
          '선행 그래프 판정법: S에서 Ti의 연산이 Tj의 충돌 연산보다 먼저 나오면 Ti → Tj 간선을 긋습니다. 그래프가 DAG(비순환)이면 Conflict Serializable, 사이클이 있으면 불가!',
          '복구 가능성(Recoverability)과 연쇄 철회(Cascading Abort): T2가 T1의 커밋되지 않은 쓰기를 읽고(Dirty Read) T2가 먼저 커밋해 버리면 T1 롤백 시 복구 불가능(Unrecoverable)합니다. Strict 스케줄은 커밋/중단 전까지 남의 쓰기를 읽지도 덮어쓰지도 못하게 해 연쇄 철회까지 원천 차단합니다.',
        ],
      },
      {
        heading: '2. 엄격한 2단계 잠금(Strict 2PL)과 팬텀(Phantom) 문제',
        body: [
          '실행 전에 미래 스케줄 전체를 알 수 없으므로 DBMS는 동적으로 직렬화 가능성을 강제하는 잠금 프로토콜을 씁니다. 기본 2PL(Two-Phase Locking)은 락을 획득만 하는 확장 단계(Growing Phase)와 락을 해제만 하는 축소 단계(Shrinking Phase)로 나누어 충돌 직렬화 가능성을 수학적으로 보장합니다. 하지만 기본 2PL은 트랜잭션 도중 락을 조기 해제할 수 있어 Dirty Read에 의한 연쇄 철회(Cascading Abort)를 막지 못합니다.',
          '따라서 실무 RDBMS는 트랜잭션이 획득한 모든 배타적 쓰기 락(X-Lock, 엄격하게는 S-Lock까지 포함한 Rigorous 2PL)을 트랜잭션이 COMMIT 또는 ABORT할 때까지 절대 놓지 않는 Strict 2PL을 사용합니다. 단, 개별 튜플(행) 단위의 2PL만으로는 "조건을 만족하는 새 행이 INSERT되는" 팬텀 리드(Phantom Read: 같은 WHERE 범위 쿼리를 두 번 실행했더니 유령 행이 새로 나타남)를 막을 수 없으므로, 인덱스 키 범위에 락을 거는 Index-Range Locking(Next-Key Lock)이나 술어 락(Predicate Lock)이 추가로 필요합니다.',
        ],
        bullets: [
          'S-Lock(공유 읽기 락) 호환성: S-S는 호환(동시 읽기 허용), S-X 및 X-X는 충돌(대기).',
          'Strict 2PL의 2가지 보장: (1) 모든 스케줄이 Conflict Serializable, (2) 연쇄 철회 없는 Strict Schedule 보장. 단, 교착 상태(Deadlock)는 발생할 수 있으므로 Waits-For Graph 탐지나 Wound-Wait/Wait-Die로 해결합니다.',
          'Deadlock 예방 타임스탬프 기법(T_old가 더 작은 타임스탬프): Wait-Die(비선점 — 늙은이가 기다리고 젊은이는 자살 후 재시도), Wound-Wait(선점 — 늙은이가 젊은이를 죽이고(abort) 강탈, 젊은이는 기다림). 둘 다 재시도 시 원래 타임스탬프를 유지해 기아를 방지합니다.',
        ],
      },
      {
        heading: '3. SQL 격리 수준과 MVCC(Snapshot Isolation vs Write Skew)',
        body: [
          'Strict 2PL은 읽기와 쓰기가 서로를 블로킹(Reader blocks Writer, Writer blocks Reader)해 동시성이 떨어집니다. 현대 PostgreSQL, MySQL InnoDB, Oracle은 이를 돌파하기 위해 MVCC(Multi-Version Concurrency Control)를 채택합니다. 쓰기 시 기존 행을 덮어쓰지 않고 타임스탬프/트랜잭션 ID가 붙은 새 버전을 생성함으로써, 읽기 트랜잭션이 락을 전혀 잡지 않고도 자신의 시작 시점 스냅샷(Snapshot)을 일관되게 읽을 수 있게 합니다.',
          'MVCC의 자연스러운 구현인 Snapshot Isolation(PostgreSQL의 REPEATABLE READ에 해당)은 Dirty Read, Non-Repeatable Read, 심지어 일반적인 Phantom Read까지 깔끔히 막아 줍니다. 그러나 "서로 다른 행을 읽고 각자 다른 행을 수정하지만, 두 행 사이의 전역 불변식이 깨지는" 쓰기 편향(Write Skew) 이상 현상은 막지 못합니다! 예를 들어 당직 의사 Alice와 Bob이 동시에 "최소 1명은 남아 있군"을 스냅샷으로 확인한 뒤 각자 자기 행을 휴무로 바꾸면 둘 다 커밋되어 당직 의사가 0명이 됩니다. 이를 막으려면 SELECT ... FOR UPDATE로 쓰기 의도를 잠그거나 Serializable Snapshot Isolation(SSI)을 사용해야 합니다.',
        ],
        bullets: [
          '3대 고전 읽기 이상: Dirty Read(미커밋 데이터 읽기), Non-Repeatable Read(같은 행을 두 번 읽었는데 값이 바뀜), Phantom Read(같은 범위 조건을 두 번 읽었는데 행 집합이 바뀜).',
          'Snapshot Isolation의 First-Committer-Wins 규칙: 두 동시 트랜잭션이 "같은 행"을 수정하면 나중에 커밋하는 쪽이 Abort되지만, "서로 다른 행"을 수정하는 Write Skew는 충돌로 감지되지 않습니다.',
          'PostgreSQL SSI(ISOLATION LEVEL SERIALIZABLE): MVCC의 무잠금 읽기 성능을 유지하면서도 SIREAD 락으로 RW 반의존성(rw-antidependency) 사이클을 추적해 Write Skew를 감지·중단시킵니다.',
        ],
      },
      {
        heading: '4. WAL, Steal/No-Force 정책과 ARIES 3단계 크래시 복구',
        body: [
          '버퍼 풀 매니저는 성능을 극대화하기 위해 Steal(아직 커밋되지 않은 트랜잭션의 Dirty 페이지를 메모리 부족 시 디스크로 내쫓아도 됨 → Atomicity를 위해 Undo 필요)과 No-Force(트랜잭션 커밋 시 Dirty 페이지를 즉시 디스크에 쓰지 않아도 됨 → Durability를 위해 Redo 필요) 정책을 채택합니다. 이 정책 위에서 크래시 후 완벽한 복구를 보장하는 철칙이 WAL(Write-Ahead Logging)입니다: (1) 어떤 Dirty 페이지든 디스크에 쓰기 전에 해당 변경의 로그 레코드가 먼저 디스크 로그에 기록되어야 하고, (2) 트랜잭션 커밋 성공을 알리기 전에 COMMIT 로그 레코드까지 모두 디스크에 플러시되어야 합니다.',
          'IBM이 개발하고 현대 DB의 표준이 된 ARIES 복구 알고리즘은 크래시 재부팅 시 정확히 3단계를 순서대로 실행합니다. (1) Analysis(분석): 마지막 체크포인트부터 로그 끝까지 순방향 스캔해 크래시 순간의 활성 트랜잭션 테이블(ATT: Loser 목록)과 더티 페이지 테이블(DPT: 각 페이지의 최소 recLSN)을 재구성합니다. (2) Redo(재실행 — "Repeating History"): DPT의 최소 recLSN부터 끝까지 순방향 스캔하며, 디스크 페이지의 pageLSN < 로그 LSN인 모든 업데이트(커밋된 Winner뿐 아니라 미커밋 Loser 포함!)를 재적용해 크래시 직전 상태를 정확히 복원합니다. (3) Undo(취소): 모든 Loser 트랜잭션의 연산을 역순(최대 LSN부터 prevLSN을 따라감)으로 취소하며, 취소 도중 다시 크래시해도 중복 취소를 막기 위해 CLR(Compensation Log Record, undoNextLSN 포함)을 로그에 남깁니다.',
        ],
        bullets: [
          'LSN(Log Sequence Number) 3종 필수 개념: prevLSN(같은 트랜잭션의 직전 로그), pageLSN(해당 디스크 페이지에 마지막으로 반영된 로그 LSN), recLSN(DPT에서 그 페이지가 처음 더러워진 로그 LSN).',
          'Redo 건너뛰기 3조건: (1) 페이지가 DPT에 없거나, (2) 로그 LSN < DPT[P].recLSN이거나, (3) 디스크 페이지 헤더의 pageLSN ≥ 로그 LSN이면 이미 디스크에 반영된 것이므로 Redo를 건너뜁니다.',
          'CLR(Compensation Log Record)의 마법: CLR은 Undo의 결과를 기록하는 Redo-Only 레코드로, 절대 다시 Undo되지 않습니다. Undo 도중 정전이 나도 재부팅 시 Redo가 CLR까지 복원한 뒤 undoNextLSN부터 이어서 취소하므로 멱등성(Idempotency)이 보장됩니다.',
          'Fuzzy Checkpoint: 체크포인트 동안 트랜잭션을 멈추지 않고 ATT와 DPT 스냅샷만 로그에 기록해 서비스 중단(Pause) 없이 복구 시작점을 앞당깁니다.',
        ],
      },
    ],
    comparisonTable: {
      title: 'SQL 격리 수준 및 MVCC Snapshot Isolation 이상 현상 방지 비교',
      headers: ['격리 수준', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Write Skew', '대표 구현 메커니즘'],
      rows: [
        ['Read Uncommitted', '발생 가능', '발생 가능', '발생 가능', '발생 가능', '읽기 시 S-Lock 생략'],
        ['Read Committed', '방지됨', '발생 가능', '발생 가능', '발생 가능', '문장 단위 스냅샷 / 짧은 S-Lock'],
        ['Repeatable Read (표준)', '방지됨', '방지됨', '발생 가능 (2PL 시)', '발생 가능', '커밋까지 행 S-Lock 유지'],
        ['Snapshot Isolation (MVCC)', '방지됨', '방지됨', '방지됨 (PG/InnoDB)', '발생 가능!', '트랜잭션 시작 시점 스냅샷 + FCW'],
        ['Serializable', '방지됨', '방지됨', '방지됨', '방지됨', 'Strict 2PL + Range Lock 또는 SSI'],
      ],
    },
    workedExamples: [
      {
        title: '예제 1: 선행 그래프(Precedence Graph)를 이용한 충돌 직렬화 가능성 판별',
        problem:
          '세 트랜잭션 T1, T2, T3의 스케줄 S1 = R1(A), W2(A), R3(B), W1(B), W2(C), R3(C)가 충돌 직렬화 가능한지 선행 그래프로 판별하고, 마지막 두 연산을 바꾼 스케줄 S2 = R1(A), W2(A), R3(B), W1(B), R3(C), W2(C)의 충돌 직렬화 가능성과 동치인 직렬 실행 순서를 구하시오.',
        steps: [
          '1단계 (S1의 데이터 항목별 충돌 쌍 추출): 항목 A: R1(A) 이후 W2(A) (RW 충돌) ⇒ T1 → T2. 항목 B: R3(B) 이후 W1(B) (RW 충돌) ⇒ T3 → T1. 항목 C: W2(C) 이후 R3(C) (WR 충돌) ⇒ T2 → T3.',
          '2단계 (S1 선행 그래프 사이클 판정): 간선 집합이 {T1 → T2, T2 → T3, T3 → T1}로 길이 3짜리 닫힌 사이클(T1 → T2 → T3 → T1)을 형성합니다. 따라서 S1은 충돌 직렬화 가능(Conflict Serializable)하지 않습니다!',
          '3단계 (S2의 충돌 쌍 재추출): A와 B의 충돌은 동일(T1 → T2, T3 → T1). 항목 C에서는 순서가 바뀌어 R3(C) 이후 W2(C) (RW 충돌) ⇒ 간선 방향이 T3 → T2로 역전됩니다.',
          '4단계 (S2 선행 그래프 사이클 및 위상 정렬): 간선 집합은 {T3 → T1, T1 → T2, T3 → T2}입니다. 진입 차수(in-degree)가 0인 정점은 T3, 제거 후 T1, 마지막이 T2로 사이클이 없는 DAG입니다!',
          '5단계 (동치 직렬 순서 확정): 위상 정렬 결과는 유일하게 <T3 → T1 → T2>이며, S2는 T3, T1, T2를 차례로 단독 실행한 결과와 100% 동일함이 보장됩니다.',
        ],
        answer:
          'S1은 선행 그래프에 T1 → T2 → T3 → T1 사이클이 존재해 충돌 직렬화 불가능합니다. 반면 S2는 비순환(DAG)이므로 충돌 직렬화 가능하며, 동치인 직렬 순서는 T3 → T1 → T2입니다.',
      },
      {
        title: '예제 2: ARIES 3단계 크래시 복구(Analysis → Redo → Undo) 완전 추적',
        problem:
          '다음 WAL 로그 기록 직후 크래시가 발생했다. 체크포인트(LSN 20) 당시 ATT={T1(lastLSN=10, U)}, DPT={P1(recLSN=10)}였고, 크래시 시점 디스크의 pageLSN은 P1=10, P2=40이었다. ARIES의 Analysis, Redo, Undo 3단계를 정확히 추적하시오.\n- LSN 10: T1 update P1 (prev=null)\n- LSN 20: CHECKPOINT (ATT={T1:10}, DPT={P1:10})\n- LSN 30: T2 update P2 (prev=null)\n- LSN 40: T1 update P2 (prev=10)\n- LSN 50: T1 COMMIT (prev=40)\n- LSN 60: T2 update P1 (prev=30) → [CRASH!]',
        steps: [
          '1단계 (Analysis — LSN 20부터 순방향 스캔): 초기 ATT={T1(10,U)}, DPT={P1:10}. LSN 30 → ATT에 T2(30,U) 추가, DPT에 P2(recLSN=30) 추가. LSN 40 → T1 lastLSN=40 (P2는 이미 DPT에 있으므로 recLSN=30 유지!). LSN 50 → T1 상태=C(커밋 완료). LSN 60 → T2 lastLSN=60 (P1 recLSN=10 유지). 최종 결과: Loser={T2(lastLSN=60)}, DPT={P1:10, P2:30}.',
          '2단계 (Redo 시작점 결정): DPT의 모든 recLSN 중 최솟값인 min(10, 30) = LSN 10부터 로그 끝까지 순방향 스캔합니다.',
          '3단계 (Redo — Repeating History 판별): LSN 10(P1): 디스크 pageLSN(P1)=10 ≥ 10 → 건너뜀. LSN 30(P2): 디스크 pageLSN(P2)=40 ≥ 30 → 건너뜀. LSN 40(P2): 디스크 pageLSN(P2)=40 ≥ 40 → 건너뜀. LSN 50: COMMIT(비업데이트). LSN 60(P1): 디스크 pageLSN(P1)=10 < 60 → REDO 실행! (Loser인 T2의 변경이지만 역사를 반복하기 위해 P1에 재적용하고 pageLSN(P1)=60으로 갱신).',
          '4단계 (Undo — Loser T2 역순 취소 및 CLR 기록): ToUndo = {60}. 먼저 LSN 60(T2의 P1 변경)을 취소하고 CLR(LSN 70, undoNextLSN=30)을 로그에 기록하며 P1의 pageLSN=70으로 갱신, prevLSN=30을 ToUndo에 넣습니다.',
          '5단계 (Undo 완료): 다음으로 LSN 30(T2의 P2 변경)을 취소하고 CLR(LSN 80, undoNextLSN=null)을 기록하며 P2의 pageLSN=80으로 갱신합니다. prevLSN이 null이므로 T2에 대해 END 레코드(LSN 90)를 기록하고 복구를 종료합니다.',
        ],
        answer:
          'Analysis 결과 Loser={T2}, DPT={P1:10, P2:30}이며, Redo에서는 LSN 60(P1) 1건만 디스크에 재적용되고, Undo에서는 T2의 LSN 60과 LSN 30이 역순으로 취소되며 각각 CLR(LSN 70, 80)과 END(LSN 90)가 기록됩니다.',
      },
    ],
    codeExample: {
      title: 'PostgreSQL MVCC Snapshot Isolation의 Write Skew 재현 및 안전한 해결법',
      language: 'sql',
      code: `-- 불변식(Invariant): 어떤 시점에도 당직 의사(on_call = TRUE)는 최소 1명 이상!
CREATE TABLE Doctors (
    name    TEXT PRIMARY KEY,
    on_call BOOLEAN NOT NULL
);
INSERT INTO Doctors VALUES ('Alice', TRUE), ('Bob', TRUE);

-- =====================================================================
-- [문제 재현] REPEATABLE READ (MVCC Snapshot Isolation)에서 Write Skew!
-- =====================================================================
-- [Tx 1: Alice]                           | [Tx 2: Bob]
BEGIN ISOLATION LEVEL REPEATABLE READ;     -- BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT COUNT(*) FROM Doctors               -- SELECT COUNT(*) FROM Doctors
WHERE on_call = TRUE;   -- 결과: 2명        -- WHERE on_call = TRUE;   -- 결과: 2명!

UPDATE Doctors SET on_call = FALSE         -- UPDATE Doctors SET on_call = FALSE
WHERE name = 'Alice';                      -- WHERE name = 'Bob'; (서로 다른 행!)

COMMIT;  -- 성공!                          -- COMMIT;  -- 성공! (결과: 당직 0명 붕괴!)

-- =====================================================================
-- [해결책 1] 비관적 행 잠금(SELECT ... FOR UPDATE)으로 직렬화 강제
-- =====================================================================
BEGIN ISOLATION LEVEL READ COMMITTED;
-- 조건에 해당하는 당직 의사 행들에 X-Lock을 걸어 Tx 2를 대기시킴
SELECT name FROM Doctors WHERE on_call = TRUE FOR UPDATE;
-- 애플리케이션에서 조회된 행 수가 2명 이상일 때만 업데이트 진행
UPDATE Doctors SET on_call = FALSE WHERE name = 'Alice';
COMMIT;

-- =====================================================================
-- [해결책 2] PostgreSQL SSI (SERIALIZABLE) — Write Skew 자동 탐지·중단
-- =====================================================================
BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT COUNT(*) FROM Doctors WHERE on_call = TRUE;
UPDATE Doctors SET on_call = FALSE WHERE name = 'Alice';
COMMIT; -- 동시에 실행된 Tx 2는 ERROR 40001 (serialization_failure)로 자동 중단!`,
      walkthrough: [
        'REPEATABLE READ(Snapshot Isolation)에서 Tx 1과 Tx 2는 모두 시작 시점 스냅샷에서 on_call=2명을 읽고, 각각 Alice 행과 Bob 행이라는 "서로 다른 행"을 수정하므로 First-Committer-Wins 충돌이 감지되지 않아 Write Skew가 발생합니다.',
        '해결책 1의 SELECT ... FOR UPDATE는 읽은 모든 당직 의사 행에 배타적 락을 획득하므로 Tx 2가 Tx 1의 커밋을 기다린 뒤 최신 상태(1명)를 보게 만들어 불변식을 완벽히 지킵니다.',
        '해결책 2의 ISOLATION LEVEL SERIALIZABLE은 PostgreSQL의 SSI 엔진을 활성화해 두 트랜잭션 사이의 상호 RW 의존성(Tx 1이 Bob을 읽고 Alice를 씀 ↔ Tx 2가 Alice를 읽고 Bob을 씀)을 감지하고 한쪽을 40001 에러로 안전하게 중단(재시도 유도)시킵니다.',
        '실무에서 SERIALIZABLE 격리 수준을 쓸 때는 애플리케이션 레이어에 SQLSTATE 40001(Serialization Failure) 자동 재시도(Retry) 루프를 반드시 구현해야 합니다.',
      ],
    },
    pitfalls: [
      '일반 2PL(Non-Strict)이 충돌 직렬화 가능성을 보장한다고 해서 연쇄 철회(Cascading Abort)까지 막아준다고 착각하기 쉽습니다. 연쇄 철회를 막으려면 반드시 커밋/중단 시까지 X-Lock을 유지하는 Strict 2PL이 필요합니다.',
      'MVCC 기반의 Snapshot Isolation(PostgreSQL REPEATABLE READ)은 Phantom Read를 막아 주기 때문에 Serializable과 같다고 오해하는 경우가 많지만, 서로 다른 행을 수정하는 Write Skew를 허용하므로 진정한 Serializable이 아닙니다.',
      'ARIES의 Redo 단계에서 "어차피 취소할 Loser 트랜잭션의 로그 레코드는 Redo하지 않고 건너뛴다"고 오해하는 것이 EECS 484 기말고사 최다 오답입니다! ARIES는 반드시 Winner와 Loser를 가리지 않고 모두 Redo(Repeating History)한 뒤 Undo 단계에서 Loser만 되돌립니다.',
      'WAL 규칙에서 Dirty 페이지가 디스크에 쓰일 때 해당 페이지의 pageLSN까지 로그가 먼저 디스크에 내려가 있어야 하며, 로그보다 데이터 페이지가 먼저 디스크에 쓰이고 크래시하면 Undo 정보가 사라져 Atomicity가 영구 파괴됩니다.',
    ],
    practiceTask:
      '두 트랜잭션 T1, T2가 다음 스케줄 S로 실행됩니다: S = W1(X), R2(X), W2(Y), R1(Y), Commit(T2), Abort(T1). (1) S가 충돌 직렬화 가능한지 선행 그래프로 판별하고, (2) S가 복구 가능(Recoverable)한 스케줄인지 판정하며, (3) Strict 2PL 하에서 이 스케줄이 허용될 수 있는지 설명하세요.',
    practiceHint:
      'X와 Y에서의 충돌 간선 방향을 확인하고, T2가 누구의 미커밋 데이터를 읽은 상태에서 T1보다 먼저 Commit했는지 주목하세요.',
    practiceSolution:
      '1) 충돌 직렬화 가능성: X에서 W1(X) → R2(X) (WR 충돌 ⇒ T1 → T2), Y에서 W2(Y) → R1(Y) (WR 충돌 ⇒ T2 → T1). 선행 그래프에 T1 → T2 → T1 사이클이 존재하므로 충돌 직렬화 불가능합니다.\n2) 복구 가능성: T2가 T1의 미커밋 쓰기 W1(X)를 읽고(Dirty Read) T1이 끝나기 전에 먼저 Commit(T2)을 완료했습니다. 직후 T1이 Abort되므로 이미 커밋된 T2를 취소할 수 없어 복구 불가능(Unrecoverable) 스케줄입니다!\n3) Strict 2PL 허용 여부: 절대 불가합니다. T1이 W1(X) 시점에 X에 대한 X-Lock을 획득하고 종료(Abort)할 때까지 놓지 않으므로, T2의 R2(X)는 T1이 끝날 때까지 블록되어 Dirty Read 자체가 일어날 수 없습니다.',
    quizzes: [
      {
        question: '충돌 직렬화 가능성(Conflict Serializability)에서 선행 그래프의 간선(충돌 쌍)을 형성하지 "않는" 연산 조합은? (Ti ≠ Tj, 동일 데이터 X)',
        options: [
          'Ri(X) 이후 Wj(X)',
          'Wi(X) 이후 Rj(X)',
          'Wi(X) 이후 Wj(X)',
          'Ri(X) 이후 Rj(X)',
        ],
        answerIndex: 3,
        explanation:
          '두 트랜잭션이 같은 데이터 X를 읽기만 하는 Read-Read(RR) 쌍은 순서를 바꾸어도 결과에 아무 영향이 없으므로 충돌(Conflict)이 아니며 선행 그래프에 간선을 추가하지 않습니다.',
      },
      {
        question: 'MVCC 기반의 Snapshot Isolation(예: PostgreSQL REPEATABLE READ)에서도 여전히 발생할 수 있으며, 두 트랜잭션이 같은 스냅샷을 읽은 뒤 "서로 다른 행"을 수정해 전역 불변식을 깨뜨리는 이상 현상은?',
        options: [
          'Dirty Read',
          'Lost Update (동일 행 덮어쓰기)',
          'Write Skew (쓰기 편향)',
          'Cascading Abort',
        ],
        answerIndex: 2,
        explanation:
          'Snapshot Isolation은 First-Committer-Wins 규칙으로 동일 행 수정 충돌(Lost Update)과 Dirty Read는 막지만, 서로 다른 행을 갱신하며 업무 불변식을 위반하는 Write Skew는 막지 못합니다.',
      },
      {
        question: 'ARIES 크래시 복구의 2단계인 Redo(Repeating History)에 대한 설명 중 가장 정확한 것은?',
        options: [
          '커밋된(Winner) 트랜잭션의 업데이트만 선별해 Redo하고, 미커밋(Loser) 트랜잭션은 건너뛴다',
          'DPT의 최소 recLSN부터 순방향 스캔하며, 디스크 pageLSN < 로그 LSN인 업데이트는 Winner/Loser 구분 없이 모두 재적용한다',
          '로그 끝에서 체크포인트 방향으로 역순 스캔하며 수행한다',
          'Force 버퍼 정책을 쓰기 때문에 Redo 단계는 사실상 필요 없다',
        ],
        answerIndex: 1,
        explanation:
          'ARIES는 Steal/No-Force 정책 하에서 DPT의 최소 recLSN부터 순방향으로 스캔하며, 아직 디스크에 반영되지 않은(pageLSN < LSN) 모든 업데이트(Loser 포함)를 재실행해 크래시 직전 상태를 정확히 복원한 뒤 Undo 단계에서 Loser만 되돌립니다.',
      },
      {
        question: 'ARIES 복구의 Undo 단계에서 각 취소 연산마다 CLR(Compensation Log Record)을 로그에 기록하는 근본적인 이유는?',
        options: [
          'Undo 도중에 다시 크래시가 발생해 재부팅하더라도, 이미 완료한 취소 작업을 중복 실행하지 않고 undoNextLSN부터 정확히 이어서 복구하기 위해',
          '트랜잭션의 격리 수준을 Serializable로 승격시키기 위해',
          '디스크의 모든 인덱스를 삭제하기 위해',
          'Analysis 단계를 생략하기 위해',
        ],
        answerIndex: 0,
        explanation:
          'CLR은 절대 다시 Undo되지 않는 Redo-Only 로그 레코드이며 다음 취소 대상인 undoNextLSN을 가리킵니다. 덕분에 Undo 도중 반복 크래시가 나도 Redo로 CLR을 복원한 뒤 중단 지점부터 안전하게 이어서 취소할 수 있습니다.',
      },
    ],
    resources: [
      {
        label: 'PostgreSQL 공식 문서 — Transaction Isolation (MVCC & SSI 완벽 정리)',
        url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
        type: 'doc',
      },
      {
        label: 'CMU 15-445 — Concurrency Control (2PL/MVCC) & ARIES Recovery 강의',
        url: 'https://15445.courses.cs.cmu.edu/',
        type: 'doc',
      },
    ],
  },
};
