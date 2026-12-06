// 教室のサイト（shizen-megumi）のトップに「最近気になることノート」を出すためのデータ
// 新しいノート2つの表題・出だし1行・リンク
import { getCollection } from 'astro:content';
import { dateKey, dateLabel, plainText } from '../lib';
import { KININARU_WORDS } from '../kininaru';

const SITE = 'https://kurashi-museum.eigokb.workers.dev';

// 本文の最初の1行（改行か <br> まで）
function firstLine(md: string): string {
  for (const line of md.split(/\n|<br\s*\/?>/)) {
    const t = plainText(line);
    if (t) return t;
  }
  return '';
}

export async function GET() {
  const notes = (await getCollection('cards', (c) => c.data.kind === 'ノート'))
    .sort((a, b) => dateKey(b.data.date) - dateKey(a.data.date))
    .slice(0, 2)
    .map((n) => ({
      title: n.data.title,
      date: dateLabel(n.data.date),
      lead: firstLine(n.body ?? '') || n.data.note || '',
      href: `${SITE}/kininaru/${n.id}/`,
    }));
  const body = { lines: KININARU_WORDS, href: `${SITE}/kininaru/`, notes };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
