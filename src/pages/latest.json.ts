// 教室のサイト（shizen-megumi）のトップに「博物館の最新の展示」を出すためのデータ
// 「最近の展示」（recent: true）の中から、日付の新しい順に2つ
import { getCollection } from 'astro:content';
import { dateKey, dateLabel } from '../lib';

const SITE = 'https://kurashi-museum.eigokb.workers.dev';

export async function GET() {
  const list = (await getCollection('scenes', (s) => s.data.recent))
    .sort((a, b) => dateKey(b.data.date) - dateKey(a.data.date))
    .slice(0, 2)
    .map((s) => ({
      title: s.data.title,
      date: dateLabel(s.data.date),
      href: `${SITE}/museum/${s.id}/`,
      photo: s.data.photo.startsWith('http') ? s.data.photo : `${SITE}${s.data.photo}`,
      alt: s.data.alt,
    }));
  return new Response(JSON.stringify(list), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
