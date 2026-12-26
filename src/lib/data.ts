import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { showCareerMeta, showSeolMarket, introLine, introLineNoCareer, tutorOrgPriority } from '../data/home';
import { featuredBySlug } from '../data/works';

const read = (name: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', name), 'utf8'));

export const fmt = (d: Date | string) => {
  const iso = typeof d === 'string' ? d : d.toISOString().slice(0, 10);
  return iso.replaceAll('-', '.');
};

const hasNotes = (dir: string) => {
  const full = path.join(process.cwd(), 'content', dir);
  return fs.existsSync(full) && fs.readdirSync(full).some((f) => f.endsWith('.md'));
};

export async function getPosts() {
  if (!hasNotes('posts')) return [];
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}


export type Contact = { label: string; value: string; href: string; copy: boolean };
export type About = {
  name: string;
  tagline: string;
  photo: string;
  /** 이력서 PDF 주소. 없으면 단추가 안 뜬다. */
  resume: string;
  rows: { label: string; value: string }[];
  body: string;
  contacts: Contact[];
};
// 프로필 표 줄의 `{강의 횟수}`는 강의 표에서 센 지난 강의 수로 바뀐다 — 숫자를 손으로 고칠 일이 없게(정민 2026-10-27).
export const getAbout = (): About => {
  const about: About = read('about.json');
  const n = String(lectureCount());
  about.rows = about.rows.map((r) => ({ ...r, value: r.value.replaceAll('{강의 횟수}', n) }));
  return about;
};

// 표 줄 안의 `[글자](주소)`를 링크로 바꾼다(소속 페이퍼로지 → 대표님 사이트, 정민 2026-10-27). 다른 HTML은 글자로만 나온다.
const escapeHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function rowHtml(v: string) {
  return escapeHtml(v).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_, t, u) =>
    `<a href="${u}" target="_blank" rel="noopener">${t}</a>`,
  );
}
const plainRow = (v: string) => v.replace(/\[([^\]]+)\]\([^\s)]+\)/g, '$1');

// 지난 강의 수: 오늘까지 한 것만, 같은 기관에 이어진 날은 한 건으로 센다.
export function lectureBreakdown() {
  const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); // 한국 시간 기준
  const raw = readLectures();
  const rows = raw.filter((r) => r.date <= today).sort((a, b) => (a.date < b.date ? -1 : 1));
  let total = 0;
  let tutor = 0;
  let main = 0;
  let prev: LectureRow | null = null;
  for (const r of rows) {
    const next = prev && prev.org === r.org && (Date.parse(r.date) - Date.parse(prev.date)) / 86400000 === 1;
    if (!next) {
      total += 1;
      if (r.role === '메인강사') main += 1;
      else tutor += 1;
    }
    prev = r;
  }
  return { total, tutor, main };
}

export function lectureCount() {
  return lectureBreakdown().total;
}

// 지난 강의 중 튜터로 참여한 기관 이름만 추린다(예정 강의·메인강사 제외).
export function pastTutorOrgs() {
  const today = todayKST();
  const pastTutor = readLectures().filter((r) => r.date <= today && r.role === '튜터');
  const orgSet = new Set(pastTutor.map((r) => r.org));
  const picked = tutorOrgPriority.filter((org) => orgSet.has(org));
  return { names: picked, hasMore: orgSet.size > picked.length };
}

// 프로필 표: 이름이 같은 줄이 이어지면 한 칸으로 묶는다(사업 참여 셋을 선 없이 한 칸에 — 정민 2026-10-19).
export function aboutGroups(rows: About['rows']) {
  const groups: { label: string; values: string[] }[] = [];
  for (const r of rows) {
    const last = groups[groups.length - 1];
    if (last && last.label === r.label) last.values.push(r.value);
    else groups.push({ label: r.label, values: [r.value] });
  }
  return groups;
}

// 검색 결과·공유 미리보기·RSS에 쓰는 한 줄 설명.
export function siteDescription(about: About) {
  const text = about.body.replace(/\s+/g, ' ').trim();
  if (text) return text;
  return showCareerMeta ? introLine : introLineNoCareer;
}

type LectureRow = { date: string; org: string; topic: string; role: string; place?: string };
// 강의 연습 삼아 한 발표는 출강이 아니라 세지도 보여 주지도 않는다(12/6 독서모임 발표가 섞여 있었다, 2026-12-24).
const readLectures = (): LectureRow[] => (read('lectures.json') as LectureRow[]).filter((r) => !/강의 연습/.test(`${r.org} ${r.topic}`));
export type Lecture = {
  from: string; to: string; org: string; topic: string; role: string; place: string; days: number;
  /** 이 강의 후기 글. 있으면 강의 창에서 기관 이름을 누르면 그 글로 간다. */
  post?: { slug: string; title: string };
};

// 대표님 사이트(paperlogy.blog/lectures)처럼 강의한 날마다 한 줄씩 둔다 — 이어진 날도 묶지 않는다(2026-10-18 정민).
export function getLectures(): { rows: Lecture[]; total: number } {
  const raw = readLectures();
  const rows: Lecture[] = [...raw]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((r) => ({ from: r.date, to: r.date, org: r.org, topic: r.topic, role: r.role, place: r.place || '', days: 1 }));
  return { rows, total: raw.length };
}

// 강의 후기 글 찾기 — 글 제목에 기관 이름과 강의 낱말(강의·튜터·출강·특강·수업·교육)이 같이 들어 있으면 그 강의 줄에 잇는다.
// 블로그에 글만 쓰면 되게 하려는 것이다. 신세계 백화점 쇼핑 후기처럼 기관 이름만 겹치는 글은 강의 낱말이 없어서 안 걸린다.
// 노트 정보칸에 `강의: 기관 이름`을 적으면 제목과 상관없이 그 기관에 잇는다.
const LECTURE_WORD = /강의|튜터|출강|특강|수업|교육/;
const squash = (t: string) => t.replace(/\s+/g, '').toLowerCase();
// 제목에 기관 이름을 줄여 쓸 때를 받아 준다: 띄어쓰기 무시, "그룹"·"주식회사" 뺀 이름, 첫 낱말, "대학교" → "대".
function orgKeys(org: string) {
  const keys = new Set<string>();
  const add = (k: string) => { const q = squash(k); if (q.length >= 2) keys.add(q); };
  add(org);
  add(org.replace(/그룹|주식회사|\(주\)/g, ''));
  add(org.split(/\s+/)[0]);
  for (const k of [...keys]) if (k.includes('대학교')) keys.add(k.replace('대학교', '대'));
  return [...keys];
}

export function linkLecturePosts(rows: Lecture[], posts: { data: { title: string; slug: string; date: Date; lecture?: string } }[]) {
  const keyed = rows.map((r) => ({ r, keys: orgKeys(r.org) }));
  // 오래된 글부터 보며, 아직 후기가 안 붙은 강의 중 글 날짜 직전(하루 뒤까지 허용)에 끝난 가장 최근 줄에 붙인다.
  const asc = [...posts].sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  for (const p of asc) {
    const manual = p.data.lecture ? squash(p.data.lecture) : '';
    if (!manual && !LECTURE_WORD.test(p.data.title)) continue;
    const hay = manual || squash(p.data.title);
    // 가장 길게 맞는 기관이 이긴다("카카오 NGO AI TECH" 후기가 "카카오" 줄에 붙지 않게).
    let best = 0;
    for (const k of keyed) for (const key of k.keys) if (hay.includes(key)) best = Math.max(best, key.length);
    if (!best) continue;
    const cands = keyed.filter((k) => k.keys.some((key) => key.length === best && hay.includes(key)));
    const postDay = p.data.date.toISOString().slice(0, 10);
    const limit = new Date(Date.parse(postDay) + 86400000).toISOString().slice(0, 10);
    const target = cands
      .map((k) => k.r)
      .filter((r) => !r.post && r.from <= limit)
      .sort((a, b) => (a.to < b.to ? 1 : -1))[0];
    if (target) target.post = { slug: p.data.slug, title: p.data.title };
  }
  return rows;
}

export async function getLecturesLinked() {
  const lectures = getLectures();
  linkLecturePosts(lectures.rows, await getPosts());
  return lectures;
}

// 강의 창을 연도별로 나눈다(최근 연도가 위).
export const lecturesByYear = (rows: Lecture[]) => {
  const years: { year: string; rows: Lecture[] }[] = [];
  for (const l of rows) {
    const y = l.from.slice(0, 4);
    if (years.at(-1)?.year !== y) years.push({ year: y, rows: [] });
    years.at(-1)!.rows.push(l);
  }
  return years;
};

export async function getListed(name: 'files' | 'works') {
  // 비어 있는 묶음을 부르면 경고가 뜨므로 파일이 있을 때만 읽는다.
  if (!hasNotes(name)) return [];
  let items = await getCollection(name);
  if (name === 'works' && !showSeolMarket) {
    items = items.filter((w) => w.data.slug !== '설장터-복작복작');
  }
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// ── 첫 화면과 목록에서 같이 쓰는 도우미(2026-12-24) ──

/** 오늘(한국 시간) 날짜. 사이트는 매일 0시 10분에 다시 만들어지므로 지난 강의·예정 강의가 저절로 갈린다. */
export const todayKST = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

type PostEntry = Awaited<ReturnType<typeof getPosts>>[number];
type WorkEntry = Awaited<ReturnType<typeof getListed>>[number];

/** 글 갈래. 블로그 분류는 「문화생활」 하나라 영화와 맛집을 제목·본문으로 나눈다. */
export function postKind(p: PostEntry) {
  if (p.data.title.includes('맛집')) return '맛집';
  if ((p.body || '').includes('🎬')) return '영화';
  return p.data.kind || '글';
}

/** 글에 처음 나오는 그림. 목록의 작은 그림으로 쓴다. */
export const postImage = (p: PostEntry) => ((p.body || '').match(/!\[[^\]]*\]\((\/attachments\/[^)\s]+)\)/) || [, ''])[1] || '';

/** 목록에 보일 요약. 블로그 첫 인사·별점·예고편·결말 안내 줄은 빼고, 말이 중간에 끊겼으면 말줄임표를 붙인다. */
export function postSummary(p: PostEntry) {
  const text = (p.data.summary || '')
    .replace(/안녕하세요\s*밍인데요[\s,.!🥴]*/gu, '')
    .replace(/[★☆]+\s*[\d.]+\s*\/\s*5/g, '')
    .replace(/▼[^▼]*▼/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const kept = text.split(/(?<=[.!?])\s+/).filter((t) => !/※|결말|줄을/.test(t)).join(' ').trim();
  return kept && !/[.!?…]$/.test(kept) ? `${kept}…` : kept;
}

export const tagsOf = (w: WorkEntry) => w.data.tags.split(',').map((t) => t.trim()).filter(Boolean);
export const isOut = (url: string) => /^https?:\/\//.test(url);

export type Card = { kind: string; title: string; desc: string; image: string; href: string; via: string; tags: string[]; date: string; badge?: string };
const iso = (d: Date) => d.toISOString().slice(0, 10);
export const workCard = (w: WorkEntry): Card => {
  const detail = featuredBySlug.get(w.data.slug);
  if (detail) {
    return {
      kind: detail.kind,
      title: detail.title,
      desc: detail.cardDesc,
      image: detail.hero.src,
      href: `/works/${detail.slug}/`,
      via: detail.cardVia,
      tags: detail.cardTags,
      date: detail.date,
      badge: detail.status === '개장 준비' ? detail.status : undefined,
    };
  }
  return {
    kind: w.data.kind, title: w.data.title, desc: w.data.desc, image: w.data.image, href: w.data.link || '/works/',
    via: w.data.button || '보러 가기', tags: tagsOf(w), date: iso(w.data.date),
  };
};
export const postCard = (p: PostEntry): Card => ({
  kind: postKind(p), title: p.data.title, desc: postSummary(p), image: postImage(p), href: `/posts/${p.data.slug}/`,
  via: '글 읽기', tags: [], date: iso(p.data.date),
});

/** 첫 화면의 지난 강의: 같은 기관에 이어진 날은 한 줄로 묶어 여러 기관이 보이게 한다(강의 화면은 날마다 한 줄). */
export function recentLectures(rows: Lecture[], count: number) {
  const past = rows.filter((r) => r.from <= todayKST());
  const out: (Lecture & { first: string })[] = [];
  for (const r of past) {
    const last = out.at(-1);
    if (last && last.org === r.org && (Date.parse(last.first) - Date.parse(r.from)) / 86400000 === 1) {
      last.first = r.from; last.days += 1; last.post ||= r.post;
    } else out.push({ ...r, first: r.from });
    if (out.length > count) break;
  }
  return out.slice(0, count);
}
