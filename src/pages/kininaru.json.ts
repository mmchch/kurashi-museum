// 教室のサイト（shizen-megumi）のトップに「最近気になることノート」の入口の言葉を出すためのデータ
import { KININARU_WORDS } from '../kininaru';

export async function GET() {
  const body = { lines: KININARU_WORDS, href: 'https://kurashi-museum.eigokb.workers.dev/kininaru/' };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
