# Portfolio

Static portfolio site — no build step. Plain HTML / CSS / JS, hosted on GitHub Pages.

- Point color `#155DFD`, text `#222222`, white background
- Type: **Inkbleed Sans** (ExBlurred · Blurred · Soft 400/500/700) in `assets/fonts/`
- Pages: `index.html` (landing) · `work.html` · `about.html` (추천사 "Working with me" 포함)

## 내용 바꾸기

대부분의 내용은 **`assets/js/config.js`** 한 파일에서 바꿉니다.

| 항목 | 위치 |
| --- | --- |
| 이름, 직함, 지역, 소개 문장 | `SITE.name`, `SITE.role`, `SITE.location`, `SITE.intro` |
| 푸터 아이콘 링크 (Twitter · LinkedIn · Email) | `SITE.twitter`, `SITE.linkedin`, `SITE.email` |
| About 사진 | `SITE.portrait = 'assets/img/me.jpg'` |
| 프로젝트 | `PROJECTS` 배열 (표지 `image`, 상세 이미지 `gallery: [...]`) |
| 추천사 | `TESTIMONIALS` 배열 |
| 클라이언트 로고 띠 | `CLIENTS` 배열 |

### GIF · 영상 넣기

`image`(표지)와 `gallery` 항목에는 jpg/png 외에 **GIF, MP4, WebM**도 그대로 넣을 수 있어요. 랜딩의 Selected work 카드, Work 그리드, 프로젝트 뷰어 모두 자동으로 무한 반복 재생됩니다.

- `.gif`: 이미지처럼 그대로 루프
- `.mp4` / `.webm`: 소리 없이 자동재생 + 루프 (GIF처럼 보이지만 용량이 훨씬 작음, 권장)
- 카드에서 잘리지 않게 전체를 보이려면 프로젝트에 `fit: 'contain'`, 여백 색은 `fitBg: '#FFFFFF'`
- 상세 갤러리를 한 줄에 하나씩 크게 보이려면 `galleryWide: true`
- GIF를 MP4로 바꾸기: `ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" out.mp4`

About 페이지의 경력/역량 문구는 `about.html`에서 직접 수정합니다.

## 인터랙션

- **랜딩**: "Portfolio"가 픽셀로 타닥타닥 타이핑된 뒤 ExBlurred → Blurred → Soft로 번지며 선명해짐. 단어 클릭 시 다시 재생, 글자 hover 시 잉크 번짐
- 커스텀 커서 (카드 위 "View", 슬라이더 위 "Drag"), 마그네틱 버튼
- 5열 블루 와이프 페이지 전환, 스크롤 리빌, 숫자 카운트업
- Work: 필터 (FLIP 애니메이션), Behance식 프로젝트 뷰어 (←/→/Esc, `work.html#slug` 딥링크), 하트 버튼
- About: 커서를 피해 흩어지는 픽셀 포트레이트 (사진을 넣으면 hover 시 픽셀 → 선명)
- 추천사(About의 Working with me): 틸트/스포트라이트 카드, 클릭 시 전문 팝업
- `prefers-reduced-motion` 지원

## 로컬에서 보기

```bash
python3 -m http.server 8000
```

→ http://localhost:8000

## 배포 (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.

### 커스텀 도메인 연결 (도메인 구매 후)

1. 이 폴더에 `CNAME` 파일을 만들고 도메인 한 줄만 적기 (예: `yourname.com`)
2. 도메인 업체 DNS 설정
   - Apex(`yourname.com`): A 레코드 4개 → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: CNAME → `<github-username>.github.io`
3. GitHub Settings → Pages → Custom domain 입력 → **Enforce HTTPS** 체크
