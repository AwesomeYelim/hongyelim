## 프로젝트명 : 개인 블로그 개발

Next.js(App Router)와 Firebase 로 만든 개인 개발 블로그. 마크다운으로 쓴 글을 태그·아카이브로 모아 보고, 로그인한 방문자는 좋아요와 댓글을 남길 수 있다.

- 참여 인원 : 1 명 🙋‍♀️
- 수행 기간 : 2023.7.20 ~ 진행중
- 주요 역할 : 웹 전체 기획, front, back 담당
- 사용 기술 : Typescript, React, Nextjs 15 (App Router), SCSS, React Query, Zustand, ReactHookform, ReactMarkdown, Nodejs, NextAuth, Nodemailer, FireBase(Firestore), githubAction

- <a href="https://hongyelim.vercel.app/" target="_blank"> https://hongyelim.vercel.app/ </a>

## 화면

홈에서 최근 글과 태그를 보고, 태그를 눌러 글 목록을 거른다.

![홈 화면과 태그로 글 거르기](docs/readme/home.gif)

글 목록에서 글을 열면 마크다운 본문(코드 하이라이트), 오른쪽 목차, 좋아요, 태그, 다음 글 버튼, 댓글 창이 나온다.

![글 목록에서 글 상세로 이동](docs/readme/post.gif)

아카이브는 글을 연·월별로 묶어 보여 준다. 위쪽 버튼으로 다크 모드를 켤 수 있다.

![아카이브와 다크 모드](docs/readme/archives-dark.gif)

## 주요 기능

- **홈** (`/`): 소개, 최근 글 6개, 많이 쓰인 태그 14개
- **글 목록** (`/posts`): 5개씩 페이지 나누기, 태그별 거르기(`/posts?tag=...`)
- **글 상세** (`/posts/[slug]`): `data/md/<slug>.md` 를 react-markdown 으로 렌더링, 코드 하이라이트, 제목으로 만든 목차, 이전/다음 글
- **좋아요·댓글**: GitHub·Google 로그인(NextAuth) 후 사용. 답글이 달리면 윗 댓글 작성자(본인 제외)에게 Nodemailer(Gmail)로 메일 알림
- **아카이브** (`/archives`): 연·월별 글 목록
- **프로필** (`/profile`): 기술 스택과 경력
- **글 등록** (`/memo`): 제목·태그·본문을 입력하면 `/api/add` 가 `data/md/` 에 마크다운 파일을 쓰고 Firestore 에 글 정보를 만든다 (같은 제목의 파일이 있으면 본문을 뒤에 덧붙인다)
- 다크 모드(쿠키에 저장), sitemap·robots 생성, Google Analytics

## 기술 스택

| 구분 | 사용 |
| --- | --- |
| 프레임워크 | Next.js 15 (App Router), React 18, TypeScript |
| 스타일 | SCSS (sass) |
| 상태·데이터 | @tanstack/react-query 5, zustand, react-hook-form |
| 마크다운 | react-markdown, remark-gfm, rehype-raw, react-syntax-highlighter |
| 인증 | next-auth 4 (GitHub, Google) |
| 데이터 | Firebase Firestore (글 정보·좋아요·댓글), `data/md/*.md` (본문) |
| 기타 | nodemailer, next-sitemap, Vercel 배포 |

## 시작하기

```bash
npm install      # .npmrc 에 legacy-peer-deps=true 가 있다
npm run dev      # http://localhost:3000
```

그 밖의 명령: `npm run build`, `npm run start`, `npm run lint`

글 목록·상세는 Firestore 에서 글 정보를 읽으므로 Firebase 프로젝트 설정이 있어야 화면이 뜬다. `.env` (예: `.env.development`)에 아래 이름의 값을 넣는다.

| 변수 | 용도 |
| --- | --- |
| `NEXT_PUBLIC_API_KEY`, `NEXT_PUBLIC_AUTH_DOMAIN`, `NEXT_PUBLIC_STORAGE_BUCKET`, `NEXT_PUBLIC_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_APP_ID`, `NEXT_PUBLIC_MEASUREMENT_ID` | Firebase 설정 (`src/app/firebase.ts`) |
| `GITHUB_ID`, `GITHUB_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | NextAuth 로그인 |
| `NEXTAUTH_URL` | 사이트 주소 (sitemap 에도 사용) |
| `NEXT_PUBLIC_NODEMAILER_USER`, `NEXT_PUBLIC_NODEMAILER_PASS` | 댓글 알림 메일 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics (없으면 넣지 않음) |

## 폴더 구조

```
data/md/                  글 본문 마크다운 (파일 이름 = 글 slug)
public/images/            글 대표 이미지 (<slug>.png), 프로필 사진
src/app/
  page.tsx                홈
  posts/                  글 목록, posts/[slug] 글 상세
  archives/  profile/  memo/
  api/                    글 목록, 글 등록(add), 좋아요(heart), 댓글(comment), NextAuth, PowerSearchEngine 용 검색 프록시(daangn, fruits, gugus)
  components/             NavBar, 태그, 목록, 마크다운 뷰어, 댓글 등
  firebase.ts             Firestore 연결
src/service/posts.ts      글 읽기 (Firestore + data/md)
src/service/marketProxy.ts  검색 프록시 공통 부분 (부를 수 있는 사이트, 검색어 검사, 실패 응답)
src/store/posts.ts        글 목록 상태 (zustand)
```

## 배포

Vercel 에 배포한다: https://hongyelim.vercel.app/
