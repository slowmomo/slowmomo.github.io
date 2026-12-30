// 사이트 전체에서 쓰는 기본 정보입니다.
export const site = {
  name: 'momo',
  // 첫 화면의 큰 문구. 줄을 나누고 싶은 곳에서 배열을 나눕니다.
  headline: ['먼지처럼 쌓이다 보면,', '이끼 한 줌은 자라 있겠지요.'],
  tagline: '파고들어 알게 된 것들을 쉽게 풀어서 적어 두는 곳입니다.',
  description: 'momo의 블로그. 파고들어 알게 된 것들을 쉽게 풀어서 적어 둡니다.',
  // GitHub 주소. 정해지면 'https://github.com/아이디'처럼 적습니다. 비워 두면 화면에 나오지 않습니다.
  github: 'https://github.com/slowmomo',
  // 첫 화면에 보여 줄 최근 글의 수
  recentCount: 3,
  // 소개 화면에 본문으로 보여 줄 글의 파일 이름 (src/posts 안, .md 제외)
  aboutPost: 'about-momo',
  // 포스터 메뉴의 이름
  postersMenu: '보안 포스터',
  // 사용 소식과 주제 신청을 받는 설문 주소. 비워 두면 화면에 나오지 않습니다.
  posterForm: 'https://forms.gle/SRidxCyEEZmgCKag7',
  // 내려받기 버튼을 누른 횟수를 세는 GoatCounter 이름 (이름.goatcounter.com의 앞부분). 비워 두면 세지 않습니다.
  goatcounter: 'slowmomo',
};

// 시리즈 목록입니다. 글의 머리말에 series: '아래의 slug'를 적으면 그 시리즈에 묶입니다.
export const seriesList = [
  // 예: { slug: 'my-series', title: '시리즈 제목', description: '한두 문장 소개' },
];
