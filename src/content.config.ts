import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 博物館の1枚（写真の中を押して読む）
const scenes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/scenes' }),
  schema: z.object({
    title: z.string(),
    dish: z.string().optional(),        // ごはん帖の一覧に出す短い料理名（なければ title）
    recipeName: z.string().optional(),  // レシピ集に出す名前（写真の料理とレシピがちがうときだけ。なければ dish）
    date: z.string(),                 // 2026-11-05 または 1995年ごろ など
    tags: z.array(z.string()).default([]),
    series: z.union([z.string(), z.array(z.string())]).optional()
      .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])), // シリーズ名（いくつでも）。同じシリーズの展示を下に並べる
    stock: z.array(z.string()).default([]),     // 保存食・作り置きのアイディア（本人の言葉のまま）
    kufu: z.array(z.string()).default([]),      // 私の工夫・こだわり（本人の言葉のまま）
    kenko: z.array(z.string()).default([]),     // からだのこと・健康のヒント（本人の言葉のまま）
    recent: z.boolean().default(false),         // トップの「最近の展示」に出す
    notice: z.object({ text: z.string(), href: z.string(), until: z.string().optional(), title: z.string().optional(), detail: z.array(z.string()).default([]) }).optional(), // お知らせ（告知へのリンク）
    // ごはん帖（料理の展示どうしをつなぐ）
    recipe: z.string().optional(),      // レシピの場所（例：#recipe、/museum/bread-1004/#recipe）
    tools: z.array(z.string()).default([]),     // こだわりの道具（kind: 道具 のカードのファイル名）
    osusume: z.array(z.string()).default([]),   // こんな時におすすめ
    kodawari: z.array(z.string()).default([]),  // こだわりポイント
    zairyo: z.array(z.string()).default([]),    // メインの材料（豚肉・鶏肉・魚・卵・野菜）
    photo: z.string(),
    alt: z.string(),
    extraPhotos: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),   // 写真の下に出す一言（本人の言葉）
      href: z.string().optional(),      // 押したときに飛ぶ先（なければ写真を大きく開く）
    })).default([]),
    spots: z.array(z.object({
      card: z.string(),               // cards のファイル名
      x: z.number(),                  // 写真の左から何%
      y: z.number(),                  // 写真の上から何%
      popX: z.number().default(3),    // ひとことの吹き出しの位置（%）
      popY: z.number().default(10),
    })).default([]),
  }),
});

// 1つの話 ＝ 1枚のカード（品物・ストーリー・ことば・日記・本…）
const cards = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cards' }),
  schema: z.object({
    title: z.string(),
    kind: z.string().default('品物'), // 品物 / ストーリー / ことば / 日記 / 本 / 自伝 / 音楽・ダンス / 曲
    date: z.string().optional(),
    tags: z.array(z.string()).default([]),
    photo: z.string().optional(),
    alt: z.string().optional(),
    photos: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    gallery: z.boolean().default(false),
    marks: z.array(z.object({ x: z.number(), y: z.number(), to: z.string(), label: z.string() })).default([]), // ストーリーの写真の番号 → ページ内の見出しへ          // trueならページの下にphotosを並べる
    hitokoto: z.array(z.string()).default([]),   // 押したときに出る文（本文からそのまま）
    hitokotoPhoto: z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }).optional(),
    message: z.string().optional(),              // シャツなどに書かれた英語のメッセージ（サンキのまとめで使う）
    page: z.boolean().default(false),            // 「もっと読む」のページを作るか
    more: z.string().optional(),                 // 「もっと読む」で別のカードのページへ飛ばすとき（カードのファイル名）
    related: z.array(z.string()).default([]),    // つながりのあるカード
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]), // 写真の中のひとことの下に出す、よそのページへのリンク（心のヨガサイトなど）
    youtube: z.string().optional(),              // 曲（kind: 曲）のYouTubeの動画ID。オリジナル曲の部屋（/music/）に埋め込む
    audio: z.string().optional(),                // 曲の音声ファイル（MP3・M4A）。YouTubeにない曲用。public/music/ に置き、/music/ファイル名 と書く（1つ25MBまで）
    posted: z.string().optional(),               // この記事を書いた（載せた）日
    note: z.string().optional(),                 // 最近気になることノート：何があった日か（短い説明）
    refs: z.array(z.object({ label: z.string(), href: z.string().optional(), by: z.string().optional() })).default([]), // 見た動画・すすめてもらった本など
  }),
});

export const collections = { scenes, cards };
