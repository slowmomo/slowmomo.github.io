// 글 링크를 메신저나 SNS에 공유할 때 보이는 그림(1200×630)을 글마다 만듭니다.
// 글의 제목과 분류로 사이트를 만들 때 자동으로 그리므로, 새 글을 올려도 따로 할 일이 없습니다.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../../config.js';
import { allPosts } from '../../lib/site.js';

const root = (path) => resolve(process.cwd(), path);
const fontFile = (path) => readFile(root(`node_modules/@fontsource/${path}`));
const fonts = await Promise.all(
  [
    ['Noto', 700, 'noto-sans-kr/files/noto-sans-kr-latin-700-normal.woff'],
    ['NotoKR', 700, 'noto-sans-kr/files/noto-sans-kr-korean-700-normal.woff'],
    ['Outfit', 500, 'outfit/files/outfit-latin-500-normal.woff'],
  ].map(async ([name, weight, path]) => ({ name, weight, style: 'normal', data: await fontFile(path) }))
);
const dust = `data:image/png;base64,${(await readFile(root('public/images/momo-dust.png'))).toString('base64')}`;
const sprout = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 40 40"><path d="M20 38 L20 20" stroke="#6F8F3F" stroke-width="3.2" stroke-linecap="round"/><path d="M20 22 C10 22 6 15 6 8 C15 8 20 13 20 22 Z" fill="#6F8F3F"/><path d="M20 20 C20 12 25 7 34 6 C34 14 29 20 20 20 Z" fill="#9DBB5A"/></svg>'
).toString('base64')}`;

const box = (style, ...children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const img = (src, size, style) => ({ type: 'img', props: { src, width: size, height: size, style } });

// 제목에 콜론(:)이 있으면 그 뒤에서 줄을 바꿉니다.
const draw = (title, label) =>
  box(
    { width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px 56px', background: '#f2f2ec', color: '#1c1f18', fontFamily: 'Noto, NotoKR', fontWeight: 700 },
    box(
      { flexDirection: 'column', alignItems: 'flex-start' },
      label && box({ fontSize: 30, padding: '8px 26px 11px', borderRadius: 32, background: '#e6e7dd', color: '#4e682b' }, label),
      box(
        { marginTop: label ? 30 : 10, flexDirection: 'column', fontSize: title.length > 40 ? 58 : 66, lineHeight: 1.35, letterSpacing: '-0.02em', wordBreak: 'keep-all' },
        ...title.split(/(?<=:) |\n/).map((line) => box({ textWrap: 'balance' }, line))
      )
    ),
    box(
      { alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '4px solid #1c1f18', position: 'relative' },
      box({ alignItems: 'flex-end', paddingBottom: 18 },
        box({ width: 22, height: 22, borderRadius: 11, background: '#6f8f3f', marginBottom: 14 }, ''),
        box({ width: 12, height: 12, borderRadius: 6, background: '#6f8f3f', margin: '0 22px 14px 12px' }, ''),
        box({ fontFamily: 'Outfit', fontWeight: 500, fontSize: 68, lineHeight: 1 }, site.name)
      ),
      box({ position: 'relative', width: 190, height: 190, marginRight: 12 },
        img(dust, 190, {}),
        img(sprout, 51, { position: 'absolute', left: 69, top: -22 })
      )
    )
  );

export function getStaticPaths() {
  return [
    { params: { name: 'site' }, props: { title: site.headline.join('\n'), label: '' } },
    ...allPosts.map((p) => ({ params: { name: p.slug }, props: { title: p.title, label: p.category } })),
  ];
}

export async function GET({ props }) {
  const svg = await satori(draw(props.title, props.label), { width: 1200, height: 630, fonts });
  const png = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
