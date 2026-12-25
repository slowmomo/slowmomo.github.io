import { seriesList } from '../config.js';

// 주소 앞에 붙는 기본 경로 (astro.config.mjs의 base)
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const link = (path) => `${base}${path}`;

// 날짜를 2026.12.25 모양으로 바꿉니다.
export function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value ?? '');
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())}`;
}

// src/posts 폴더의 마크다운 글을 모두 읽습니다.
const modules = import.meta.glob('../posts/*.md', { eager: true });

export const allPosts = Object.entries(modules)
  .map(([path, mod]) => {
    const fm = mod.frontmatter ?? {};
    return {
      slug: path.split('/').pop().replace(/\.md$/, ''),
      title: fm.title ?? '(제목 없음)',
      date: fm.date,
      category: fm.category ?? '미분류',
      summary: fm.summary ?? '',
      series: fm.series ?? null,
      order: Number(fm.order ?? 0),
      draft: Boolean(fm.draft),
      Content: mod.Content,
    };
  })
  .filter((p) => !p.draft)
  .sort((a, b) => new Date(b.date) - new Date(a.date));

// 글이 하나라도 있는 분류만, 글이 많은 순서로
export const categories = [...new Set(allPosts.map((p) => p.category))].sort(
  (a, b) =>
    allPosts.filter((p) => p.category === b).length - allPosts.filter((p) => p.category === a).length ||
    a.localeCompare(b, 'ko')
);

// 시리즈마다 속한 글을 order 순서로 붙입니다.
export const series = seriesList.map((s) => ({
  ...s,
  posts: allPosts.filter((p) => p.series === s.slug).sort((a, b) => a.order - b.order),
}));

export const findSeries = (slug) => series.find((s) => s.slug === slug) ?? null;
