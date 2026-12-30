# StudyHelper — UMich CS (EECS) 복학 예습 로드맵 & 학습 가이드

미시간대학교(University of Michigan) 컴퓨터과학(CS-Eng / CS-LSA) 복학을 앞두고 체계적으로 전공 필수와 ULCS를 예습할 수 있도록 만든 로컬 퍼스트 웹 앱입니다.

🌐 **라이브 사이트**: https://swp9987-prog.github.io/StudyHelper/

## 주요 기능

- **복학 D-Day & 진행률 대시보드**: 개강일까지 남은 일수, 전체 예습 진행률, 오늘 목표 달성률, 연속 학습 스트릭(🔥) 확인
- **UMich CS (EECS) 커리큘럼 프리셋 로드맵 (10과목 / 56개 토픽)**
  - **CS Core (필수)**: `EECS 203` (Discrete Math), `EECS 280` (C++ & Intro DS), `EECS 281` (Data Structures & Algorithms), `EECS 370` (Computer Organization), `EECS 376` (Foundations of CS), `MATH 214` (초심자 친화 선형대수 10장 완전 정복)
  - **ULCS · 수학/통계**: `EECS 482` (Operating Systems), `EECS 484` (Database Systems), `EECS 485` (Web Systems), `STATS 250/412` (Probability & Statistics)
- **56개 전체 토픽 내장 학습 가이드 & 인터랙티브 퀴즈**: 토픽 클릭 시 상세 강의노트, 비교표, 단계별 풀이 예제, 실전 코드 & 라인별 해설, 실습 힌트/모범답안, 자가 점검 퀴즈(즉시 채점 + 해설), 공식 코스·무료 학습 링크 제공
- **오늘의 학습 체크리스트 & 12주 잔디(Heatmap) + 뽀모도로 타이머**: 체크리스트에서도 바로 학습 모달을 열 수 있으며 완료 시 진행률과 잔디 자동 동기화
- **자동 저장 & JSON 백업**: 브라우저 `localStorage` 자동 저장, JSON 내보내기/불러오기, 라이트/다크 모드 지원

## 실행 방법

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
```
