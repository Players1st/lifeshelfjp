import type { ArticleMeta } from './types';

export const site = {
  name: 'LifeShelf',
  nameJa: 'ライフシェルフ',
  url: 'https://lifeshelf.jp',
  tagline: '暮らしの「気になる」を、棚に並べて整理する。',
  description:
    '親の介護・認知症・家族の備え・お金の出入りなど、暮らしの気になることを落ち着いて整理し、状況に合うWebサービス・ツールを見つけるためのガイドです。',
  locale: 'ja_JP',
  /** 外部リンクに付与する utm_source */
  utmSource: 'lifeshelf',
} as const;

/**
 * 計測（Google タグ / GTM コンテナ）。ID は公開されるものなのでリポジトリで管理する。
 * 本番ビルド（npm run build）でのみ出力し、開発サーバーでは読み込まない（ローカルの閲覧を計測に混ぜないため）。
 * 開発中に確認したいときは PUBLIC_ANALYTICS_IN_DEV=true npm run dev。
 */
export const analytics = {
  gtmId: 'GTM-WGGDRD49',
} as const;

/** 運営会社（showcase・Tokyo Update と共通） */
export const operator = {
  name: '株式会社プレイヤーズファースト',
  url: 'https://company.p1st.app/',
} as const;

/** 法務系ページ（運営会社サイトの共通ページへリンク） */
export const legalLinks = [
  { href: 'https://company.p1st.app/terms/', label: '利用規約' },
  { href: 'https://company.p1st.app/privacy/', label: 'プライバシーポリシー' },
  { href: 'https://company.p1st.app/tokushoho/', label: '特定商取引法に基づく表記' },
] as const;

/**
 * グローバルナビ（ヘッダー）。テーマページ・主要記事を増やしたらここに追加。
 * theme: true のものはフッターの「テーマ」欄にも並ぶ。
 */
export const nav = [
  { href: '/care-dementia/', label: '介護・認知症・家族の備え', theme: true },
  { href: '/care-dementia/first-steps/', label: '気になり始めたら', theme: false },
  { href: '/money-life/', label: '介護・老後のお金', theme: true },
] as const;

/** 現在のパスに最も長く一致するナビ項目の href（入れ子のパスで親子が両方選択されるのを防ぐ） */
export function currentNavHref(pathname: string): string | undefined {
  return nav
    .filter((n) => pathname.startsWith(n.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

/** 特集記事。新しい記事はここに追加すると一覧・導線に反映される */
export const articles = {
  firstSteps: {
    path: '/care-dementia/first-steps/',
    title: '親の介護・認知症が気になり始めたら。最初に整理したいことと役立つWebサービスまとめ',
    shortTitle: '親の介護・認知症が気になり始めたら',
    description:
      '親の物忘れや体調の変化が気になり始めたときに、慌てずに整理したい4つのことと、相談先、状況別に役立つWebサービスをまとめました。',
    published: '2026-12-16',
    updated: '2026-12-16',
  },
  moneyLife: {
    path: '/money-life/',
    title: '介護・老後の「お金の出入り」を見える化するWebツール・シミュレーションまとめ',
    shortTitle: '介護・老後の「お金の出入り」を見える化',
    description:
      '介護費用・年金・相続・毎月の固定費。介護や老後のお金の「入る」「出る」をざっくり見える化できる無料ツールやシミュレーションを、使いどころと注意点つきで紹介します。',
    published: '2026-12-16',
    updated: '2026-12-16',
  },
} satisfies Record<string, ArticleMeta>;

export const articleList: ArticleMeta[] = Object.values(articles);

/**
 * SNS シェア用 og:image の定義。id はページの pageId と一致させる（BaseLayout が /og/<id>.png を参照）。
 * 画像は `npm run og` で public/og/ に生成する。ここに無い pageId は home の画像を使う。
 */
export interface OgImageDef {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export const ogImages: OgImageDef[] = [
  {
    id: 'home',
    eyebrow: '暮らし・生活のWebサービスガイド',
    title: '暮らしの「気になる」を、\n棚に並べて、ひとつずつ。',
    subtitle: '親の介護・認知症・家族の備え・お金の出入り',
  },
  {
    id: 'care-dementia',
    eyebrow: 'テーマ',
    title: '親の介護・認知症・\n家族の備え',
    subtitle: '4つの軸で落ち着いて整理する',
  },
  {
    id: 'first-steps',
    eyebrow: '特集',
    title: '親の介護・認知症が\n気になり始めたら',
    subtitle: '最初に整理したいことと役立つWebサービスまとめ',
  },
  {
    id: 'money-life',
    eyebrow: '特集',
    title: '介護・老後の\n「お金の出入り」を見える化',
    subtitle: 'Webツール・シミュレーションまとめ',
  },
];

export const ogImageSize = { width: 1200, height: 630 } as const;

/** pageId に対応する og:image のパス（未定義なら home） */
export function ogImagePath(pageId: string): string {
  const id = ogImages.some((o) => o.id === pageId) ? pageId : 'home';
  return `/og/${id}.png`;
}
