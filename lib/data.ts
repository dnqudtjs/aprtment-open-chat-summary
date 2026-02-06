import fs from "fs";
import path from "path";
import type {
  Place,
  CommunityInfo,
  Notice,
  DailyChat,
  KidsEducation,
} from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");

function readJson<T>(filename: string): T[] {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T[];
}

// ===== 맛집/상가 =====

export function getPlaces(): Place[] {
  return readJson<Place>("places.json");
}

export function getPlaceById(id: string): Place | undefined {
  return getPlaces().find((p) => p.id === id);
}

// ===== 생활정보 =====

export function getCommunityInfos(): CommunityInfo[] {
  return readJson<CommunityInfo>("community.json");
}

// ===== 공지/안내 =====

export function getNotices(): Notice[] {
  return readJson<Notice>("notices.json").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getNoticeById(id: string): Notice | undefined {
  return getNotices().find((n) => n.id === id);
}

// ===== 일일 대화 요약 =====

export function getDailyChats(): DailyChat[] {
  return readJson<DailyChat>("daily-chat.json").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getDailyChatByDate(date: string): DailyChat | undefined {
  return getDailyChats().find((d) => d.date === date);
}

// ===== 어린이/교육 =====

export function getKidsEducations(): KidsEducation[] {
  return readJson<KidsEducation>("kids-education.json");
}

export function getKidsEducationById(id: string): KidsEducation | undefined {
  return getKidsEducations().find((k) => k.id === id);
}

// ===== 통합 검색 =====

export interface SearchResult {
  type: "place" | "community" | "notice" | "daily" | "kids";
  id: string;
  title: string;
  description: string;
  date?: string;
}

export function search(query: string): SearchResult[] {
  const q = query.toLowerCase();
  const results: SearchResult[] = [];

  for (const place of getPlaces()) {
    if (
      place.name.toLowerCase().includes(q) ||
      place.keywords.some((k) => k.toLowerCase().includes(q)) ||
      place.comments.some((c) => c.content.toLowerCase().includes(q))
    ) {
      results.push({
        type: "place",
        id: place.id,
        title: place.name,
        description:
          place.comments[0]?.content ?? place.description ?? "",
      });
    }
  }

  for (const info of getCommunityInfos()) {
    if (
      info.title.toLowerCase().includes(q) ||
      info.content.toLowerCase().includes(q)
    ) {
      results.push({
        type: "community",
        id: info.id,
        title: info.title,
        description: info.content.slice(0, 80),
      });
    }
  }

  for (const notice of getNotices()) {
    if (
      notice.title.toLowerCase().includes(q) ||
      notice.content.toLowerCase().includes(q)
    ) {
      results.push({
        type: "notice",
        id: notice.id,
        title: notice.title,
        description: notice.content.slice(0, 80),
        date: notice.date,
      });
    }
  }

  for (const daily of getDailyChats()) {
    if (
      daily.summary.toLowerCase().includes(q) ||
      daily.topics.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q)
      )
    ) {
      results.push({
        type: "daily",
        id: daily.date,
        title: daily.date,
        description: daily.summary,
        date: daily.date,
      });
    }
  }

  for (const kid of getKidsEducations()) {
    if (
      kid.name.toLowerCase().includes(q) ||
      kid.keywords.some((k) => k.toLowerCase().includes(q)) ||
      kid.comments.some((c) => c.content.toLowerCase().includes(q))
    ) {
      results.push({
        type: "kids",
        id: kid.id,
        title: kid.name,
        description:
          kid.comments[0]?.content ?? kid.description ?? "",
      });
    }
  }

  return results;
}
