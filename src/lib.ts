// 日付の表示：2026-11-05 → 2026年11月5日（それ以外の書き方はそのまま）
export function dateLabel(d?: string): string {
  if (!d) return '';
  let m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${m[1]}年${Number(m[2])}月${Number(m[3])}日`;
  m = d.match(/^(\d{4})-(\d{2})$/);
  if (m) return `${m[1]}年${Number(m[2])}月`;
  if (/^\d{4}$/.test(d)) return `${d}年`;
  return d;
}
// 年表などで並べるための数字（わからない部分は0）
export function dateKey(d?: string): number {
  if (!d) return 0;
  const m = d.match(/(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return 0;
  return Number(m[1]) * 10000 + Number(m[2] ?? 0) * 100 + Number(m[3] ?? 0);
}
export const ALBUM_TAGS = ['コーデ', '手作り', '料理', 'パン', '庭', '旅', '音とからだ', 'やってみた', '暮らし', '近くの風景', 'サンキ'];

import { getCollection } from 'astro:content';

// アルバム用：全部の写真を、タグとリンク付きで集める
export async function albumPhotos() {
  const scenes = await getCollection('scenes');
  const cards = await getCollection('cards');
  const list: { src: string; alt: string; tags: string[]; href: string; key: number }[] = [];
  for (const s of scenes) {
    const href = `/museum/${s.id}/`;
    list.push({ src: s.data.photo, alt: s.data.alt, tags: s.data.tags, href, key: dateKey(s.data.date) });
    for (const p of s.data.extraPhotos) list.push({ ...p, tags: s.data.tags, href, key: dateKey(s.data.date) });
  }
  for (const c of cards) {
    const home = scenes.find((s) => s.data.spots.some((sp) => sp.card === c.id));
    const href = c.data.kind === 'ノート' ? `/kininaru/${c.id}/` : c.data.page ? `/stories/${c.id}/` : c.data.more ? `/stories/${c.data.more}/` : home ? `/museum/${home.id}/` : '/';
    if (c.data.photo) list.push({ src: c.data.photo, alt: c.data.alt ?? c.data.title, tags: c.data.tags, href, key: dateKey(c.data.date) });
    for (const p of c.data.photos) list.push({ ...p, tags: c.data.tags, href, key: dateKey(c.data.date) });
  }
  // 同じ写真は1回だけ
  const seen = new Set<string>();
  return list.filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true))).sort((a, b) => b.key - a.key);
}

// 博物館の入り口に並べるもの：博物館の写真＋ストーリー
export async function museumItems() {
  const scenes = await getCollection('scenes');
  const stories = await getCollection('cards', (c) => c.data.kind === 'ストーリー' && c.data.page);
  return [
    ...scenes.map((s) => ({ href: `/museum/${s.id}/`, title: s.data.title, photo: s.data.photo, alt: s.data.alt, tags: s.data.tags, date: s.data.date })),
    ...stories.map((c) => ({ href: `/stories/${c.id}/`, title: c.data.title, photo: c.data.photo!, alt: c.data.alt ?? '', tags: c.data.tags, date: c.data.date })),
  ].sort((a, b) => dateKey(b.date) - dateKey(a.date));
}

// ごはん帖：おすすめ・こだわりの名前 → URL
export const gohanHref = (kind: 'osusume' | 'kodawari' | 'zairyo', name: string) => `/gohan/${kind}/${encodeURIComponent(name)}/`;
// ごはん帖の一覧に出す短い料理名（展示のページの題は title のまま）
type Meal = { data: { title: string; dish?: string; recipeName?: string } };
export const dishName = (s: Meal) => s.data.dish ?? s.data.title;
export const recipeName = (s: Meal) => s.data.recipeName ?? dishName(s);
export const GOHAN_KIND_LABEL = { osusume: 'こんな時におすすめ', kodawari: 'こだわりポイント', zairyo: 'メインの材料' } as const;

// 一覧の出だし用：本文から囲み（aside）・タグ・リンクの記号を取りのぞいた、ふつうの文
export function plainText(md: string): string {
  return md
    .replace(/<aside[\s\S]*?<\/aside>/g, '')
    .replace(/<br\s*\/?>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#+\s.*$/gm, '')
    .replace(/\s*\n\s*/g, '')
    .trim();
}

// シェア用の説明文（OGP）：本文の出だしを、ふつうの文で n 文字まで
export function excerpt(md: string | undefined, n = 80): string {
  const s = plainText((md ?? '').replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, ''));
  return s.length > n ? `${s.slice(0, n)}…` : s;
}

// パンくず（いまどこにいるか）の部品。最初の「めぐみ博物館」は自動で付く
export type Crumb = { label: string; href?: string };
export const OTHER: Crumb = { label: 'ほかの部屋', href: '/#other-rooms' };
export const GOHAN: Crumb[] = [OTHER, { label: 'ごはん帖', href: '/gohan/' }];
export const KOTOBA: Crumb[] = [OTHER, { label: 'ことば・エッセイ', href: '/kotoba/' }];
export const KININARU: Crumb[] = [OTHER, { label: '最近気になる', href: '/kininaru/' }];
export const KOKORO: Crumb[] = [OTHER, { label: '心のヨガ', href: '/kokoro/' }];
// 展示・お話の道すじ：種類で決まるものはその部屋、ほかはいちばん最初のタグのアルバム（料理はごはん帖）
export function trail(tags: string[], kind?: string): Crumb[] {
  if (kind === 'エッセイ') return KOTOBA;
  if (kind === '道具') return GOHAN;
  if (kind === 'お話') return KOKORO;
  const tag = tags.find((t) => ALBUM_TAGS.includes(t));
  if (tag === '料理') return GOHAN;
  return tag ? [{ label: tag, href: `/album/${tag}/` }] : [];
}
