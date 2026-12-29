// src/events 폴더의 행사 파일을 읽고, 캘린더 파일(.ics)을 만듭니다.
import { site } from '../config.js';

export const REGIONS = ['국내', '해외'];
export const FIELDS = ['보안', 'AI'];

const modules = import.meta.glob('../events/*.md', { eager: true });

// 'npm run preview:events'로 열 때만 승인 전 행사(draft: true)도 보여 줍니다.
const showDrafts = import.meta.env.MODE === 'drafts';

// 날짜를 2027-03-17 모양의 글자로 맞춥니다. 틀린 날짜는 사이트를 만들 때 바로 알려 줍니다.
function toDay(value, file, key) {
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '');
  const d = new Date(`${text}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== text) {
    throw new Error(`${file}: ${key}에 2027-03-17 모양의 날짜를 적어 주세요.`);
  }
  return text;
}

function read(path, fm) {
  const file = path.split('/').pop();
  const need = (ok, message) => {
    if (!ok) throw new Error(`${file}: ${message}`);
  };
  const start = toDay(fm.start, file, 'start');
  const end = toDay(fm.end ?? fm.start, file, 'end');
  const fields = [fm.fields ?? []].flat();
  need(fm.title, 'title(행사 이름)이 없습니다.');
  need(fm.place, 'place(장소)가 없습니다.');
  need(start <= end, 'end가 start보다 빠릅니다.');
  need(REGIONS.includes(fm.region), `region은 ${REGIONS.join(', ')} 중 하나로 적어 주세요.`);
  need(fields.length > 0 && fields.every((f) => FIELDS.includes(f)), `fields는 ${FIELDS.join(', ')} 중에서 적어 주세요.`);
  need(/^https?:\/\//.test(fm.url ?? ''), 'url(공식 링크)이 없습니다.');
  return {
    slug: file.replace(/\.md$/, ''),
    title: fm.title,
    start,
    end,
    place: fm.place,
    region: fm.region,
    fields,
    host: fm.host ?? '',
    url: fm.url,
    checked: toDay(fm.checked, file, 'checked'),
    summary: fm.summary ?? '',
    canceled: Boolean(fm.canceled),
    draft: Boolean(fm.draft),
  };
}

export const allEvents = Object.entries(modules)
  .map(([path, mod]) => read(path, mod.frontmatter ?? {}))
  .filter((e) => showDrafts || !e.draft)
  .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.title.localeCompare(b.title, 'ko'));

const utc = (day) => new Date(`${day}T00:00:00Z`);
const weekday = (day) => '일월화수목금토'[utc(day).getUTCDay()];

// 2027.03.17(수)~03.19(금) 모양
export function formatRange({ start, end }) {
  const full = (d) => `${d.replaceAll('-', '.')}(${weekday(d)})`;
  if (start === end) return full(start);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${full(start)}~${sameYear ? full(end).slice(5) : full(end)}`;
}

// 캘린더에서는 종일 일정의 끝을 "마지막 날의 다음 날"로 적습니다.
const compact = (day) => day.replaceAll('-', '');
const dayAfter = (day) => new Date(utc(day).getTime() + 86400000).toISOString().slice(0, 10);

export const pageUrl = (e, root) => `${root}/events/${e.slug}/`;

const details = (e, root) =>
  [e.summary, `공식 사이트: ${e.url}`, `일정 확인: ${e.checked.replaceAll('-', '.')}`, `자세히: ${pageUrl(e, root)}`]
    .filter(Boolean)
    .join('\n');

export function googleUrl(e, root) {
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    dates: `${compact(e.start)}/${compact(dayAfter(e.end))}`,
    details: details(e, root),
    location: e.place,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

const escText = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// 캘린더 파일의 한 줄은 75바이트를 넘지 않아야 해서, 긴 줄은 나눠 적습니다.
function fold(line) {
  const out = [];
  let part = '';
  let size = 0;
  for (const ch of line) {
    const n = Buffer.byteLength(ch);
    if (size + n > 74) {
      out.push(part);
      part = '';
      size = 0;
    }
    part += ch;
    size += n;
  }
  out.push(part);
  return out.join('\r\n ');
}

// UID는 파일 이름으로 만들어 바뀌지 않으므로, 날짜를 고치면 구독한 캘린더에서도 같은 일정이 고쳐집니다.
function vevent(e, root) {
  const stamp = `${compact(e.checked)}T000000Z`;
  return [
    'BEGIN:VEVENT',
    `UID:${e.slug}@${new URL(root).host}`,
    `DTSTAMP:${stamp}`,
    `LAST-MODIFIED:${stamp}`,
    `SEQUENCE:${Math.max(0, Math.round((utc(e.checked) - utc('2026-12-01')) / 86400000))}`,
    `DTSTART;VALUE=DATE:${compact(e.start)}`,
    `DTEND;VALUE=DATE:${compact(dayAfter(e.end))}`,
    `SUMMARY:${escText(e.canceled ? `[취소] ${e.title}` : e.title)}`,
    `LOCATION:${escText(e.place)}`,
    `DESCRIPTION:${escText(details(e, root))}`,
    `URL:${e.url}`,
    `CATEGORIES:${[e.region, ...e.fields].map(escText).join(',')}`,
    `STATUS:${e.canceled ? 'CANCELLED' : 'CONFIRMED'}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ];
}

export function toIcs(events, root) {
  const name = `${site.name} 행사 일정`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${site.name}//events//KO`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `NAME:${name}`,
    `X-WR-CALNAME:${name}`,
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...events.flatMap((e) => vevent(e, root)),
    'END:VCALENDAR',
  ];
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

export const icsResponse = (events, root) =>
  new Response(toIcs(events, root), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });

// 사이트의 전체 주소 (예: https://slowmomo.github.io)
export const siteRoot = (astroSite) =>
  `${astroSite.href.replace(/\/$/, '')}${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
