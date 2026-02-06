# 세부 태스크 목록

## M1. 프로젝트 세팅

- [ ] **T1.1** Next.js 프로젝트 생성 (App Router, TypeScript, Tailwind CSS)
- [ ] **T1.2** 디렉토리 구조 생성 (app/, lib/, types/, data/, scripts/, components/)
- [ ] **T1.3** TypeScript 타입 정의 (types/index.ts)
  - Place, CommunityInfo, Notice, DailyChat, KidsEducation, Comment 등
- [ ] **T1.4** 데이터 읽기 유틸리티 (lib/data.ts)
  - JSON 파일 로딩 및 쿼리 함수
- [ ] **T1.5** 샘플 JSON 데이터 생성
  - 각 카테고리별 2~3건의 테스트 데이터
- [ ] **T1.6** GitHub 리포지토리 연결 및 초기 커밋
- [ ] **T1.7** Vercel 연동 및 자동 배포 확인

---

## M2. 데이터 파이프라인

- [ ] **T2.1** 카카오톡 내보내기 포맷 분석
  - 실제 파일로 포맷 확인 (날짜 구분자, 메시지 형식)
- [ ] **T2.2** split-by-date.ts 구현
  - 내보내기 파일 → scripts/chats/YYYY-MM-DD.txt 분리
  - 이미 존재하는 날짜 건너뛰기 (증분)
- [ ] **T2.3** LLM 프롬프트 템플릿 작성
  - 03-llm-prompt.md 기반 실제 프롬프트 파일 생성
- [ ] **T2.4** LLM 프롬프트 테스트 (1~2일분)
  - Cursor/Codex로 실제 채팅 분석 → JSON 출력 확인
  - 프롬프트 개선
- [ ] **T2.5** merge-data.ts 구현
  - LLM 출력 JSON → data/*.json 병합
  - ID 자동 생성, 중복 방지, 백업 생성
- [ ] **T2.6** 파이프라인 E2E 테스트
  - 내보내기 → 분리 → LLM 분석 → 병합 → 웹 표시 전체 흐름 확인

---

## M3. 핵심 페이지

### 공통

- [ ] **T3.1** 공통 레이아웃 구현 (app/layout.tsx)
  - 헤더 (로고, 검색 아이콘)
  - 모바일 하단 탭 네비게이션
  - 데스크톱 상단 네비게이션
  - 반응형 브레이크포인트

### 홈

- [ ] **T3.2** 홈 페이지 (app/page.tsx)
  - 검색바
  - 카테고리 카드 네비게이션 (5개)
  - 최근 일일 요약 미리보기

### 맛집/상가

- [ ] **T3.3** 맛집/상가 목록 (app/places/page.tsx)
  - 서브카테고리 필터 탭
  - 장소 카드 목록 (이름, 카테고리, 추천/비추천, 미리보기)
- [ ] **T3.4** 맛집/상가 상세 (app/places/[id]/page.tsx)
  - 장소 정보 + 주민 의견 목록

### 생활정보

- [ ] **T3.5** 생활정보 페이지 (app/community/page.tsx)
  - 서브카테고리 필터 탭
  - 정보 카드 목록

### 공지/안내

- [ ] **T3.6** 공지 목록 (app/notices/page.tsx)
  - 날짜순 목록, 출처 표시
- [ ] **T3.7** 공지 상세 (app/notices/[id]/page.tsx)
  - 공지 본문 + 관련 대화

### 일일 대화 요약

- [ ] **T3.8** 일일 요약 목록 (app/daily-chat/page.tsx)
  - 날짜별 카드 (요약, 주제 태그)
- [ ] **T3.9** 일일 요약 상세 (app/daily-chat/[date]/page.tsx)
  - 하루 요약 + 주제별 대화 정리

### 어린이/교육

- [ ] **T3.10** 어린이/교육 목록 (app/kids-education/page.tsx)
  - 서브카테고리 필터 탭
  - 시설 카드 목록
- [ ] **T3.11** 어린이/교육 상세 (app/kids-education/[id]/page.tsx)
  - 시설 정보 + 주민 의견

### 검색

- [ ] **T3.12** 검색 페이지 (app/search/page.tsx)
  - 검색 입력 필드
  - 카테고리 필터
  - 결과 카테고리별 그룹핑

### 기타

- [ ] **T3.13** 비밀번호 진입 UI (비활성 상태)
  - 컴포넌트만 구현, 실제 비밀번호 체크 비활성화
- [ ] **T3.14** 검색 로직 구현 (lib/search.ts)
  - 전 카테고리 키워드 매칭
  - 카테고리별 필터링

---

## M4. 데이터 투입

- [ ] **T4.1** 3년치 채팅 파일 날짜별 분리
- [ ] **T4.2** Cursor/Codex로 배치 분석 (구간별 처리)
- [ ] **T4.3** 분석 결과 순차 병합
- [ ] **T4.4** 데이터 품질 확인 및 수정
  - 장소명 중복, 잘못된 분류 등 수동 정리

---

## M5. 마무리 및 배포

- [ ] **T5.1** Google AdSense 설정 및 광고 컴포넌트 배치
- [ ] **T5.2** Google Analytics 설정
- [ ] **T5.3** SEO 기본 설정
  - 메타 태그, Open Graph, sitemap.xml
- [ ] **T5.4** 최종 배포 및 동작 확인
- [ ] **T5.5** 단톡방에 서비스 URL 공유
