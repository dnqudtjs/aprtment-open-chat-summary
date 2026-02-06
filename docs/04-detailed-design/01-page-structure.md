# 페이지 구조 및 라우팅

## Next.js App Router 구조

```
app/
├── layout.tsx                  # 공통 레이아웃 (헤더, 네비게이션, AdSense)
├── page.tsx                    # 홈 (/) — 카테고리 네비게이션 + 최근 요약
│
├── places/                     # 맛집/상가
│   ├── page.tsx                # 목록 (/places)
│   └── [id]/page.tsx           # 상세 (/places/place-001)
│
├── community/                  # 생활정보
│   └── page.tsx                # 목록 (/community)
│
├── notices/                    # 공지/안내
│   ├── page.tsx                # 목록 (/notices)
│   └── [id]/page.tsx           # 상세 (/notices/notice-001)
│
├── daily-chat/                 # 일일 대화 요약
│   ├── page.tsx                # 날짜 목록 (/daily-chat)
│   └── [date]/page.tsx         # 특정 날짜 (/daily-chat/2025-01-15)
│
├── kids-education/             # 어린이/교육
│   ├── page.tsx                # 목록 (/kids-education)
│   └── [id]/page.tsx           # 상세 (/kids-education/kids-001)
│
└── search/                     # 검색 결과
    └── page.tsx                # 검색 (/search?q=소아과&category=all)
```

## 페이지별 설명

### 홈 (/)

- 카테고리 아이콘/카드 네비게이션 (5개 카테고리)
- 최근 일일 요약 미리보기 (최근 3~5일)
- 상단 검색바
- AdSense 배너

### 맛집/상가 목록 (/places)

- 서브카테고리 탭/필터 (식당, 병원, 헬스장, 기타)
- 장소 카드 목록 (이름, 카테고리, 추천/비추천 수, 최근 코멘트 미리보기)
- 정렬: 최신순 기본

### 맛집/상가 상세 (/places/[id])

- 장소 기본 정보 (이름, 카테고리, 주소, 전화번호)
- 추천/비추천 수 표시
- 주민 의견 목록 (날짜순, 감성 표시)

### 생활정보 (/community)

- 서브카테고리 탭/필터 (분리수거, 교통, 주차, 시설, 택배, 기타)
- 정보 카드 목록 (제목, 카테고리, 요약)
- 카드 클릭 시 상세 내용 펼침 (아코디언) 또는 모달

### 공지/안내 목록 (/notices)

- 날짜순 목록 (최신순)
- 공지 출처 표시 (관리사무소, 안내방송, 엘리베이터 등)

### 공지/안내 상세 (/notices/[id])

- 공지 본문
- 관련 주민 대화 요약

### 일일 대화 요약 목록 (/daily-chat)

- 날짜별 카드 목록 (날짜, 요약 1~2줄, 주요 주제 태그)
- 최신순 정렬

### 일일 대화 요약 상세 (/daily-chat/[date])

- 하루 요약
- 주제별 섹션 (주제명 + 대화 요약)
- 이슈/토론도 여기에 포함

### 어린이/교육 (/kids-education)

- 맛집/상가와 유사한 구조
- 서브카테고리 탭/필터 (어린이집, 학원, 학교, 놀이터)

### 검색 (/search)

- 검색어 입력 필드
- 카테고리 필터 (전체, 맛집/상가, 생활정보, 공지, 일일요약, 어린이/교육)
- 결과를 카테고리별로 그룹핑하여 표시
- 각 결과 클릭 시 해당 상세 페이지로 이동

---

## SSG 빌드 전략

모든 페이지를 빌드 타임에 정적 생성한다.

```typescript
// 예: places/[id]/page.tsx
export async function generateStaticParams() {
  const places = getPlaces()  // data/places.json 읽기
  return places.map((place) => ({ id: place.id }))
}
```

- JSON 데이터가 변경되면 빌드를 다시 실행하여 페이지 갱신
- 검색 페이지만 클라이언트 컴포넌트 (검색어 입력, 필터링)
