# 데이터 모델 설계

## 저장 방식

JSON 파일 기반. 카테고리별 파일 분리.

```
data/
├── places.json           # 맛집/상가
├── community.json        # 생활정보
├── notices.json          # 공지/안내
├── daily-chat.json       # 일일 대화 요약
└── kids-education.json   # 어린이/교육
```

---

## 공통 타입

```typescript
// 익명화된 주민 의견
interface Comment {
  id: string               // "c-001"
  author: string            // "주민A" (익명화)
  content: string           // 의견 내용
  date: string              // "2025-01-15"
  sentiment: "positive" | "negative" | "neutral"
}
```

---

## places.json — 맛집/상가

```typescript
interface Place {
  id: string                // "place-001"
  name: string              // "XX소아과"
  category: PlaceCategory
  description?: string      // 한줄 설명
  address?: string
  phone?: string
  keywords: string[]        // 검색용 키워드
  comments: Comment[]       // 주민 의견 목록
  rating?: {
    positive: number        // 추천 수
    negative: number        // 비추천 수
  }
  lastUpdated: string       // "2025-01-15T00:00:00Z"
}

type PlaceCategory =
  | "restaurant"      // 식당/카페
  | "hospital"        // 병원/의원
  | "fitness"         // 헬스장/운동시설
  | "etc"             // 마트, 세탁소, 미용실 등
```

## community.json — 생활정보

```typescript
interface CommunityInfo {
  id: string                    // "comm-001"
  category: CommunityCategory
  title: string                 // "분리수거 일정 및 방법"
  content: string               // 정리된 정보 본문
  details?: string[]            // 세부 항목
  relatedComments?: Comment[]
  lastUpdated: string
}

type CommunityCategory =
  | "waste-collection"    // 분리수거
  | "transportation"      // 대중교통
  | "parking"             // 주차
  | "facilities"          // 단지 내 시설
  | "delivery"            // 택배/배달
  | "etc"                 // 기타 생활 팁
```

## notices.json — 공지/안내

```typescript
interface Notice {
  id: string              // "notice-001"
  date: string            // "2025-01-15"
  title: string           // "엘리베이터 점검 안내"
  content: string         // 공지 내용
  category?: string       // 공사, 시설, 행사 등
  source?: string         // 관리사무소, 안내방송, 엘리베이터 게시물
  relatedComments?: Comment[]
  lastUpdated: string
}
```

## daily-chat.json — 일일 대화 요약

```typescript
interface DailyChat {
  id: string              // "daily-2025-01-15"
  date: string            // "2025-01-15"
  summary: string         // 하루 요약 (1~2문장)
  topics: Topic[]         // 주제별 정리
}

interface Topic {
  id: string              // "topic-001"
  title: string           // "층간소음 관련 토론"
  category?: string       // 이슈, 잡담, 질의응답 등
  summary: string         // 주제 요약
  messages: ChatMessage[]
}

interface ChatMessage {
  id: string
  author: string          // "주민A" (익명화)
  content: string
  time?: string           // "15:22"
}
```

## kids-education.json — 어린이/교육

```typescript
interface KidsEducation {
  id: string                   // "kids-001"
  name: string                 // "XX어린이집"
  category: KidsCategory
  description?: string
  address?: string
  phone?: string
  keywords: string[]
  comments: Comment[]
  rating?: {
    positive: number
    negative: number
  }
  lastUpdated: string
}

type KidsCategory =
  | "daycare"           // 어린이집/유치원
  | "academy"           // 학원/교습소
  | "school"            // 학교
  | "playground"        // 놀이터/키즈 시설
```

---

## 설계 원칙

1. **단순함 우선** — DB 대신 JSON 파일. 복잡한 관계 모델링보다 평탄한 구조
2. **검색 친화적** — keywords 필드로 검색 확장, 모든 텍스트 필드가 검색 대상
3. **증분 업데이트** — id 기반으로 기존 항목 매칭, comments 배열에 추가
4. **익명화 기본** — 모든 주민 이름은 저장 시점에 익명화

- **일 단위 익명화** — 같은 날 대화 안에서만 주민A가 일관. 날짜 간 매핑은 유지하지 않음. "누가 말했는가"보다 "무슨 정보인가"가 중요
<!-- [미결] 장소·시설 이름이 채팅에서 약간씩 다르게 언급될 때 동일 항목으로 병합하는 기준 -->
