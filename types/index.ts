// ===== 공통 =====

export interface Comment {
  id: string;
  author: string; // 익명화 (주민A, 주민B)
  content: string;
  date: string; // "2025-01-15"
  sentiment: "positive" | "negative" | "neutral";
}

// ===== 맛집/상가 =====

export type PlaceCategory =
  | "restaurant"
  | "hospital"
  | "fitness"
  | "etc";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  description?: string;
  address?: string;
  phone?: string;
  keywords: string[];
  comments: Comment[];
  rating?: {
    positive: number;
    negative: number;
  };
  lastUpdated: string;
}

// ===== 생활정보 =====

export type CommunityCategory =
  | "waste-collection"
  | "transportation"
  | "parking"
  | "facilities"
  | "delivery"
  | "etc";

export interface CommunityInfo {
  id: string;
  category: CommunityCategory;
  title: string;
  content: string;
  details?: string[];
  relatedComments?: Comment[];
  lastUpdated: string;
}

// ===== 공지/안내 =====

export interface Notice {
  id: string;
  date: string;
  title: string;
  content: string;
  category?: string;
  source?: string;
  relatedComments?: Comment[];
  lastUpdated: string;
}

// ===== 일일 대화 요약 =====

export interface ChatMessage {
  id: string;
  author: string;
  content: string;
  time?: string;
}

export interface Topic {
  id: string;
  title: string;
  category?: string;
  summary: string;
  messages: ChatMessage[];
}

export interface DailyChat {
  id: string;
  date: string;
  summary: string;
  topics: Topic[];
}

// ===== 어린이/교육 =====

export type KidsCategory =
  | "daycare"
  | "academy"
  | "school"
  | "playground";

export interface KidsEducation {
  id: string;
  name: string;
  category: KidsCategory;
  description?: string;
  address?: string;
  phone?: string;
  keywords: string[];
  comments: Comment[];
  rating?: {
    positive: number;
    negative: number;
  };
  lastUpdated: string;
}

// ===== 카테고리 라벨 매핑 =====

export const PLACE_CATEGORY_LABELS: Record<PlaceCategory, string> = {
  restaurant: "식당/카페",
  hospital: "병원",
  fitness: "헬스장",
  etc: "기타",
};

export const COMMUNITY_CATEGORY_LABELS: Record<CommunityCategory, string> = {
  "waste-collection": "분리수거",
  transportation: "교통",
  parking: "주차",
  facilities: "시설",
  delivery: "택배",
  etc: "기타",
};

export const KIDS_CATEGORY_LABELS: Record<KidsCategory, string> = {
  daycare: "어린이집",
  academy: "학원",
  school: "학교",
  playground: "놀이터",
};
