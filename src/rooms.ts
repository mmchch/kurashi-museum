// トップページ「めぐみ博物館」の部屋わけ
// 大きな部屋（rooms）を押すと、小部屋（subs）が開く。小部屋はアルバムのタグのページへ飛ぶ。
// ・部屋や小部屋を足すときは、ここに1行足すだけ
// ・photo を書かなければ、そのタグのいちばん新しい写真が自動で出る
// ・href を書くと、アルバム以外のページへ飛ぶ（例：料理 → ごはん帖）
// ・お話がまだ0の小部屋は表示されない（お話が1つ載ると自動で出る）
export type Sub = { name: string; tag: string; photo?: string; href?: string };
export type Room = { id: string; name: string; photo: string; subs: Sub[] };

export const ROOMS: Room[] = [
  {
    id: 'matou', name: 'まとう', photo: '/images/room-matou.jpg',
    subs: [
      { name: 'コーデ', tag: 'コーデ', photo: '/images/okke-1.jpg' },
      { name: 'サンキ', tag: 'サンキ', photo: '/images/sanki-happiness.jpg' },
    ],
  },
  {
    id: 'tsukuru', name: 'つくる', photo: '/images/room-tsukuru.jpg',
    subs: [
      { name: '手作り', tag: '手作り', photo: '/images/aero-0831-1.jpg' },
      { name: '料理', tag: '料理', href: '/gohan/' },
      { name: 'パン', tag: 'パン' },
      { name: 'やってみた', tag: 'やってみた' },
    ],
  },
  {
    id: 'kurasu', name: '暮らす', photo: '/images/room.jpg',
    subs: [
      { name: '暮らし', tag: '暮らし', photo: '/images/pink-room-1102.jpg' },
      { name: '庭', tag: '庭', photo: '/images/garden-path-0624.jpg' },
      { name: '近くの風景', tag: '近くの風景', photo: '/images/asa-ike-1120.jpg' },
    ],
  },
  {
    id: 'meguru', name: 'めぐる・からだ', photo: '/images/michinoeki-1025-1.jpg',
    subs: [
      { name: '旅', tag: '旅', photo: '/images/india-shirt.jpg' },
      { name: '音とからだ', tag: '音とからだ', photo: '/images/dance-1004.jpg' },
    ],
  },
];

// 「ほかの部屋」：準備中のものは href なし（トップには出ない。href を書くと出る）
export const OTHER_ROOMS: { name: string; href?: string }[] = [
  { name: 'ことば・エッセイ', href: '/kotoba/' },
  { name: 'ごはん帖', href: '/gohan/' },
  { name: '自分を励ます言葉', href: '/selfcare/' },
  { name: '最近気になる', href: '/kininaru/' },
  { name: '心のヨガ', href: '/kokoro/' },
  { name: 'オリジナル曲', href: '/music/' },
  { name: '日記' },
  { name: '自伝の話' },
  { name: '年表' },
];
