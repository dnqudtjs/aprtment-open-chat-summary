# 기술스택 결정 요약

## 최종 기술스택

| 영역 | 기술 | 비고 |
|------|------|------|
| **프레임워크** | Next.js (App Router) | SSG로 정적 사이트 생성 |
| **언어** | TypeScript | 프론트엔드 + 스크립트 공용 |
| **스타일링** | Tailwind CSS | 모바일 우선 반응형 |
| **LLM 처리** | Cursor + GPT-5.2-Codex | 기존 도구 활용, API 비용 없음 |
| **전처리 스크립트** | TypeScript + tsx | 날짜 분리, JSON 병합 등 |
| **검색** | 직접 구현 (키워드 매칭) | 필요 시 Fuse.js 도입 |
| **호스팅** | Vercel (무료 티어) | git push → 자동 배포 |
| **광고** | Google AdSense | — |
| **분석** | Google Analytics | AdSense 연동, 방문자 통계 |
| **버전 관리** | Git + GitHub | — |

## 비용 요약

| 항목 | 비용 |
|------|------|
| 호스팅 (Vercel) | 무료 |
| 도메인 | 무료 (vercel.app) 또는 ~$10~15/년 |
| LLM 처리 | 무료 (Cursor/Codex 기존 구독) |
| AdSense | 수익 (비용 아님) |
| **월간 총 비용** | **무료** |

※ 향후 LLM 자동화 스크립트 전환 시 ~$2/월 API 비용 발생 예상

## 프로젝트 의존성

```json
{
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "typescript": "latest",
    "tailwindcss": "latest",
    "@tailwindcss/postcss": "latest",
    "tsx": "latest",
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest"
  }
}
```

※ `@anthropic-ai/sdk`는 자동화 전환 시 추가
