import { defineConfig } from 'astro/config';

// 사이트 주소 설정입니다. 계정을 만든 뒤 아래 두 값을 고쳐 주세요.
//
// 1) 저장소 이름이 "아이디.github.io"이거나 자체 도메인을 연결한 경우
//      site: 'https://아이디.github.io'  (또는 'https://내도메인')
//      base: '/'
//
// 2) 저장소 이름이 다른 경우 (예: blog)
//      site: 'https://아이디.github.io'
//      base: '/blog'
export default defineConfig({
  site: 'https://slowmomo.github.io',
  base: '/',
  // 글 속 코드 상자를 밝은 색으로 보여 줍니다.
  markdown: { shikiConfig: { theme: 'github-light' } },
});
