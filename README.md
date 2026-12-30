# momo 블로그

> [!CAUTION]
> **모모 그림의 무단 수정, 재배포, 상업적 이용을 금지합니다.**
>
> 블로그와 이 저장소에 있는 모모 그림과 영상에 모두 적용됩니다. 보안 포스터는 [포스터 이용 조건](https://slowmomo.github.io/posters/#terms)을 따릅니다.

momo의 개인 블로그 사이트 파일입니다. 글을 마크다운 파일로 쓰면 글 목록, 분류, 시리즈가 자동으로 만들어집니다.

## 화면 구성

| 화면 | 주소 | 내용 |
| --- | --- | --- |
| 첫 화면 | `/` | 캐릭터와 한 줄 소개, 최근 글 |
| 글 | `/posts/` | 전체 글 목록과 분류 단추 |
| 글 본문 | `/posts/파일이름/` | 글 한 편. 시리즈에 속하면 차례와 이전 편, 다음 편이 붙습니다 |
| 시리즈 | `/series/` | 시리즈 상자와 차례 |
| 보안 포스터 | `/posters/` | 회사에서 쓰는 보안 포스터. 목록은 `src/lib/posters.js`, 파일은 `public/files/posters`에 있습니다 |
| 행사 | `/events/` | 보안과 AI 행사 달력과 목록. 행사마다 `/events/파일이름/` 화면이 생깁니다 |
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

## 행사 캘린더

`src/events` 폴더에 행사 하나를 파일 하나로 적습니다. 파일 이름은 행사 주소이자 구독한 캘린더에서 같은 일정을 알아보는 표시라서, 한 번 올린 뒤에는 바꾸지 않습니다.

```
---
title: '행사 이름'
start: '2027-03-17'
end: '2027-03-19'
place: '도시와 장소'
region: '국내'
fields: ['보안']
host: '주최 (없어도 됨)'
url: 'https://공식-사이트'
checked: '2026-12-29'
summary: '한 줄 설명 (없어도 됨)'
---
```

- `region`은 국내, 해외 중 하나입니다. `fields`는 보안, AI 중에서 적고 둘 다 적어도 됩니다.
- `checked`는 공식 사이트에서 일정을 확인한 날짜입니다. 일정을 고치면 이 날짜도 함께 고칩니다.
- `draft: true`가 있는 행사는 사이트와 구독 캘린더에 나오지 않습니다. 확인을 마친 뒤 그 줄을 지우면 올라갑니다.
- 취소된 행사는 파일을 지우지 말고 `canceled: true`를 넣습니다.
- 구독 주소는 `https://slowmomo.github.io/events.ics`입니다.
- `npm run preview:events`로 열면 승인 전 행사도 함께 볼 수 있습니다.

## 고칠 수 있는 곳

| 고치고 싶은 것 | 파일 |
| --- | --- |
| 첫 화면 문구, GitHub 주소, 최근 글 수 | `src/config.js` |
| 사이트 주소 | `astro.config.mjs` |
| 색, 글자 크기, 간격 | `src/styles/global.css` |
| 소개 화면의 본문 | `src/posts/about-momo.md` |
| 소개 화면의 그림 사용 금지 문구 | `src/pages/about.astro` |
| 캐릭터 그림 | `public/images/momo-dust.png` |

사용법을 설명하던 예시 글 세 편과 예시 시리즈는 블로그에서 뺐습니다. 글 쓰는 방법은 이 문서에 모두 있습니다.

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
