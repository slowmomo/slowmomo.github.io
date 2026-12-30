// 보안 포스터 목록입니다. 파일은 public/files/posters, 미리 보기 그림은 public/images/posters에 둡니다.
const list = [
  { id: '01-screen-lock', name: '01-화면잠금', title: '화면 잠금', summary: '자리를 비우기 전에 화면을 잠그도록 알립니다.' },
  { id: '02-suspicious-mail', name: '02-의심스러운메일', title: '의심스러운 메일', summary: '보낸 주소를 살피고, 의심되면 신고하도록 알립니다.' },
  { id: '03-password-2fa', name: '03-비밀번호와2단계인증', title: '비밀번호와 2단계 인증', summary: '계정마다 다른 비밀번호를 쓰고 2단계 인증을 켜도록 알립니다.' },
  { id: '04-ai-company-data', name: '04-AI에회사자료', title: 'AI에 회사 자료 넣기 전 확인', summary: '승인된 AI인지, 넣어도 되는 자료인지 확인하도록 알립니다.' },
];

const file = (p, size, sizeName, ext, company) => ({
  path: `/files/posters/${p.id}-${size}${company ? '-company' : ''}.${ext}`,
  // 내려받을 때 붙는 파일 이름
  saveAs: `slowmomo-보안포스터-${p.name}-${sizeName}${company ? '-회사용' : ''}.${ext}`,
  event: `poster-${p.id}-${size}-${ext}`,
});

export const posters = list.map((p) => ({
  ...p,
  image: `/images/posters/${p.id}.webp`,
  ready: [
    { label: 'A4 PDF', main: true, ...file(p, 'a4', 'A4세로', 'pdf') },
    { label: '가로 화면 그림', main: true, ...file(p, 'wide', '가로화면', 'png') },
    { label: 'A4 그림', ...file(p, 'a4', 'A4세로', 'png') },
    { label: '가로 화면 PDF', ...file(p, 'wide', '가로화면', 'pdf') },
  ],
  company: [
    { label: 'A4', ...file(p, 'a4', 'A4세로', 'pptx', true) },
    { label: '가로 화면', ...file(p, 'wide', '가로화면', 'pptx', true) },
  ],
}));
