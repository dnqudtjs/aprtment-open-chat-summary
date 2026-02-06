# 데이터 파이프라인 상세

## 운영자 작업 흐름

### 일일 업데이트 (매일 반복)

```
1. 카카오톡에서 채팅 내보내기
   └─ KakaoTalkChats.txt 다운로드

2. 전처리 스크립트 실행
   └─ npx tsx scripts/split-by-date.ts KakaoTalkChats.txt
   └─ 결과: scripts/chats/2025-01-15.txt (새 날짜만 생성)

3. Cursor/Codex에서 분석
   └─ 해당 날짜 채팅 파일 열기
   └─ 프롬프트 템플릿 + 채팅 내용 전달
   └─ JSON 결과 받기

4. 병합 스크립트 실행
   └─ npx tsx scripts/merge-data.ts result.json
   └─ 결과: data/*.json 갱신

5. 로컬 확인
   └─ npm run dev → 브라우저에서 확인

6. 배포
   └─ git add → git commit → git push
   └─ Vercel 자동 빌드·배포
```

### 초기 3년치 일괄 처리

```
1. 전체 채팅 내보내기 파일 준비
   └─ KakaoTalkChats.txt (3년치)

2. 전처리 스크립트로 날짜별 분리
   └─ npx tsx scripts/split-by-date.ts KakaoTalkChats.txt
   └─ 결과: scripts/chats/YYYY-MM-DD.txt × ~1,095개

3. Cursor/Codex에서 배치 처리
   └─ 날짜별 또는 주/월 단위로 묶어서 처리
   └─ 결과 JSON을 순차적으로 병합

4. 최종 확인 및 배포
```

---

## 전처리 스크립트 상세

### split-by-date.ts

카카오톡 내보내기 파일을 날짜별로 분리한다.

```
입력: KakaoTalkChats.txt
출력: scripts/chats/YYYY-MM-DD.txt (날짜별)

동작:
1. 텍스트 파일 읽기
2. 각 줄에서 날짜 패턴 감지 (예: "2025년 1월 15일")
3. 날짜별로 메시지 그룹핑
4. 이미 존재하는 날짜 파일은 건너뛰기 (증분)
5. 새 날짜만 파일 생성
```

카카오톡 내보내기 포맷:
```
--------------- 2025년 1월 15일 수요일 ---------------
[주민닉네임] [오후 3:22] 혹시 근처 소아과 추천해주실 수 있나요?
[주민닉네임] [오후 3:25] 정문 앞에 있는 XX소아과 좋아요
```

<!-- [미결] 실제 내보내기 포맷을 확인하여 파서 구현 필요 -->
<!-- [미결] iOS와 Android의 포맷 차이 확인 필요 -->

### merge-data.ts

LLM 분석 결과를 기존 JSON 데이터에 병합한다.

```
입력: LLM 출력 JSON + data/*.json
출력: 갱신된 data/*.json

동작:
1. LLM 출력 JSON 파싱
2. places: isNew=true → 새 id 생성 후 추가, isNew=false → 기존 항목에 comments 추가
3. communityInfo: 기존 항목 보완 또는 새 항목 추가
4. notices: 새 항목 추가
5. dailyChat: 해당 날짜 항목 추가
6. kidsEducation: places와 동일한 로직
7. lastUpdated 타임스탬프 갱신
8. 백업 생성 (data-backup/)
```

---

## ID 생성 규칙

| 데이터 | ID 형식 | 예시 |
|--------|---------|------|
| 장소 | place-{순번} | place-001 |
| 생활정보 | comm-{순번} | comm-001 |
| 공지 | notice-{순번} | notice-001 |
| 일일요약 | daily-{날짜} | daily-2025-01-15 |
| 어린이/교육 | kids-{순번} | kids-001 |
| 코멘트 | c-{순번} | c-001 |
| 주제 | topic-{순번} | topic-001 |

---

## 데이터 백업

병합 스크립트 실행 시 자동으로 백업 생성.

```
data-backup/
└── 2025-01-15T12:00:00/
    ├── places.json
    ├── community.json
    ├── notices.json
    ├── daily-chat.json
    └── kids-education.json
```
