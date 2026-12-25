# momo 블로그

momo의 개인 블로그 사이트 파일입니다. 글을 마크다운 파일로 쓰면 글 목록, 분류, 시리즈가 자동으로 만들어집니다.

## 화면 구성

| 화면 | 주소 | 내용 |
| --- | --- | --- |
| 첫 화면 | `/` | 캐릭터와 한 줄 소개, 최근 글 |
| 글 | `/posts/` | 전체 글 목록과 분류 단추 |
| 글 본문 | `/posts/파일이름/` | 글 한 편. 시리즈에 속하면 차례와 이전 편, 다음 편이 붙습니다 |
| 시리즈 | `/series/` | 시리즈 상자와 차례 |
| 소개 | `/about/` | 이름 이야기와 먼지 캐릭터 이야기 |

## 새 글 쓰기

1. `src/posts` 폴더에 파일을 하나 만듭니다. 이름은 영어 소문자, 숫자, 줄표로 짓고 끝에 `.md`를 붙입니다. 예: `my-first-post.md`
2. 맨 위에 글의 정보를 적습니다.

```
---
title: '글 제목'
date: 2026-12-25
category: '분류 이름'
summary: '목록에 보일 한 줄 요약'
---
```

3. 그 아래에 본문을 씁니다. 문단 사이에는 빈 줄을 넣고, 소제목은 줄 앞에 `##`를 붙입니다.
4. 파일을 GitHub에 올리면 몇 분 안에 사이트에 반영됩니다.

아직 공개하지 않을 글은 정보 칸에 `draft: true`를 한 줄 넣습니다.

## 분류

정보 칸의 `category`에 적은 이름이 곧 분류입니다. 같은 이름을 적은 글들이 한 분류로 묶이고, 글 화면에 분류 단추가 생깁니다.

## 시리즈

1. `src/config.js`의 `seriesList`에 시리즈를 추가합니다.

```
{
  slug: 'my-series',
  title: '시리즈 제목',
  description: '이 시리즈가 무엇을 다루는지 한두 문장',
},
```

2. 시리즈에 넣을 글의 정보 칸에 두 줄을 추가합니다.

```
series: 'my-series'
order: 1
```

`order`의 숫자가 작은 글이 앞에 옵니다.

## 고칠 수 있는 곳

| 고치고 싶은 것 | 파일 |
| --- | --- |
| 첫 화면 문구, GitHub 주소, 최근 글 수 | `src/config.js` |
| 사이트 주소 | `astro.config.mjs` |
| 색, 글자 크기, 간격 | `src/styles/global.css` |
| 소개 화면의 본문 | `src/posts/about-momo.md` |
| 캐릭터 그림 | `public/images/momo-dust.png` |

`src/posts` 안의 `guide-`로 시작하는 세 글은 사용법을 설명하는 예시 글입니다. 익숙해지면 지우고, `src/config.js`의 예시 시리즈도 함께 지우면 됩니다.

## GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만들고, 이 폴더의 파일을 모두 올립니다. `node_modules`와 `dist` 폴더는 올리지 않습니다.
2. 저장소 이름은 `slowmomo.github.io`로 만듭니다. `astro.config.mjs`의 주소는 이 이름에 맞춰져 있습니다. 다른 이름으로 만들면 파일 안의 설명대로 `base`를 고칩니다.
3. 저장소의 Settings > Pages에서 Source를 "GitHub Actions"로 고릅니다.
4. 파일을 올릴 때마다 `.github/workflows/deploy.yml`이 사이트를 다시 만들어 올립니다.

올리기 전에 Git에 기록되는 이름과 이메일이 momo용으로 설정돼 있는지 확인하세요. 기록은 공개 저장소에서 누구나 볼 수 있습니다.

## 내 컴퓨터에서 미리 보기

Node.js가 설치돼 있어야 합니다.

```
npm install
npm run dev
```

화면에 나오는 주소를 브라우저에서 열면 됩니다. `npm run build`는 올릴 파일을 `dist` 폴더에 만듭니다.
