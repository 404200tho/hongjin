# IT세상 생존기 - 블로그

비기술자가 운영하는 GitHub Pages 정적 블로그입니다.

---

## 로컬에서 미리보기

> **중요:** `index.html`을 파일 탐색기에서 그냥 두 번 클릭하면 포스트 목록이 나오지 않습니다.  
> 반드시 아래 방법 중 하나로 열어주세요.

**방법 1 — VS Code Live Server (권장)**
1. VS Code에서 이 폴더를 엽니다
2. 왼쪽 확장 아이콘 → `Live Server` 검색 → 설치
3. `index.html` 파일을 열고 오른쪽 하단 **Go Live** 버튼 클릭
4. 브라우저에서 자동으로 열립니다

**방법 2 — 터미널**
```
npx serve .
```
터미널에서 이 폴더 경로로 이동한 뒤 위 명령어 실행 → `http://localhost:3000` 접속

---

## 새 글 올리는 방법 (5단계)

### 1단계 — 파일 복사
`posts/template.html` 파일을 복사해서 이름을 바꿉니다.
```
posts/004-새글제목.html
```
- 번호는 순서대로 (004, 005, 006…)
- 영문 소문자와 하이픈(-)만 사용
- 예시: `004-notion-ai-review.html`

### 2단계 — 글 내용 작성
복사한 파일을 열고 아래 항목을 수정합니다.

| 위치 | 수정할 내용 |
|------|------------|
| `<meta name="description">` | 글 요약 (검색 결과에 표시) |
| `<title>` | 글 제목 \| AI생존기 |
| `<span class="post-tag">` | 카테고리 이름 |
| `<time class="post-date">` | 날짜 (YYYY.MM.DD 형식) |
| `<h1 class="post-heading">` | 글 제목 |
| `<img src=...>` | 대표 이미지 경로 |
| `<div class="post-content">` 안 | 본문 내용 |

**본문에서 쓸 수 있는 HTML 태그:**
```html
<p>문단</p>
<h2>소제목</h2>
<h3>작은 소제목</h3>
<strong>굵은 글씨</strong>
<blockquote><p>인용구</p></blockquote>
<ul><li>목록</li></ul>
<ol><li>번호 목록</li></ol>
<hr>  ← 구분선
<img src="../assets/images/파일명.jpg" alt="설명">
```

### 3단계 — 썸네일 이미지 준비
`assets/images/` 폴더에 이미지를 추가합니다.
- 파일명 예시: `post-004-thumb.jpg`
- 권장 크기: **정사각형 (600×600px 이상)** 또는 4:3 비율
- 형식: jpg 또는 png

### 4단계 — posts.json 업데이트
`data/posts.json` 파일을 열고 **배열 맨 앞**에 새 항목을 추가합니다.  
(맨 앞 = `[` 바로 다음 줄)

```json
[
  {
    "id": "004",
    "slug": "004-새글제목",
    "title": "글 제목 전체",
    "excerpt": "1~2문장 요약. 포스트 목록에 표시됩니다. 80자 이내 권장.",
    "category": "카테고리",
    "date": "2026-06-01",
    "thumbnail": "assets/images/post-004-thumb.jpg"
  },
  ... (기존 항목들)
]
```

> **JSON 문법 주의:** 항목 사이에 쉼표(,)가 있어야 합니다. 마지막 항목 뒤에는 쉼표 없음.  
> 문법 오류 확인: [jsonlint.com](https://jsonlint.com) 에 붙여넣기

### 5단계 — GitHub에 올리기
변경된 파일들을 GitHub에 push하면 약 1~2분 후 사이트에 반영됩니다.

---

## GitHub Pages 최초 설정

1. GitHub에서 **새 public 저장소** 생성 (예: `ai-saengjonji`)
2. 이 폴더의 모든 파일을 `main` 브랜치에 push
3. 저장소 **Settings → Pages → Source** 에서  
   Branch: `main` / 폴더: `/ (root)` 선택 후 Save
4. 약 1~2분 후 `https://[깃헙아이디].github.io/ai-saengjonji/` 로 접속 가능

---

## 폴더 구조

```
ai-saengjonji/
├── index.html              ← 메인 페이지 (수정 불필요)
├── css/
│   ├── style.css           ← 전체 디자인 (수정 불필요)
│   └── post.css            ← 포스트 본문 디자인 (수정 불필요)
├── js/
│   └── main.js             ← 포스트 목록 로직 (수정 불필요)
├── posts/
│   ├── template.html       ← 새 글 작성 시 이 파일을 복사
│   ├── 001-sample.html
│   ├── 002-sample.html
│   └── 003-sample.html
├── data/
│   └── posts.json          ← ★ 새 글 추가할 때마다 수정
├── assets/
│   └── images/             ← ★ 이미지 파일 여기에 추가
│       ├── hero.png        ← 메인 히어로 일러스트
│       └── post-XXX-thumb.jpg
└── README.md
```

---

## 히어로 이미지 교체

메인 페이지 상단 일러스트를 바꾸려면:
1. 새 이미지를 `assets/images/hero.png` 로 저장 (기존 파일 덮어쓰기)
2. 다른 파일명을 쓰고 싶다면 `index.html` 의 `<img src="assets/images/hero.png">` 경로 수정
