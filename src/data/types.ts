/**
 * サービスデータの型定義。
 * 新しいテーマ・タグを追加するときは、まずここに語彙を足してください。
 */

/** カテゴリ・テーマタグ（語彙を固定してタイポや表記揺れを防ぐ） */
export type ServiceTag =
  | 'care' // 介護の段取り
  | 'dementia' // 認知症・物忘れ
  | 'watch' // 見守り・様子の把握
  | 'health' // 体調・服薬・通院
  | 'hospital' // 入院
  | 'home-safety' // 住まいの安全
  | 'family-prep' // 家族の備え
  | 'after-death' // 亡くなったあとの手続き
  | 'memories' // 思い出・記録を残す
  | 'money' // お金全般
  | 'care-cost' // 介護費用
  | 'pension' // 年金
  | 'inheritance' // 相続
  | 'household' // 家計・固定費
  | 'senior-self'; // シニア本人が使う

/** 提供状況。showcase には事前登録段階のものが含まれるため明示する */
export type ServiceStatus = 'available' | 'preregistration';

/** テーマとの関連度。core はハブ・記事に優先掲載、related は補助的に掲載 */
export type ServicePriority = 'core' | 'related';

/** サービスのビジュアル素材（scripts/extract-icons.mjs で生成） */
export interface ServiceIcon {
  /** アイコン背景色（showcase トップ） */
  bg: string;
  /** アイコンの inline SVG（showcase トップ） */
  svg: string;
  /** 各LPの og:image（1200×630） */
  ogImage?: string;
}

export interface Service {
  id: string;
  slug: string;
  /** サービス名 */
  name: string;
  /** 一言で何ができるか（カード見出し下に表示） */
  summary: string;
  /** 対象となる人・状況 */
  target: string;
  /** 解決する課題 */
  problem: string;
  /** 向いている人 */
  bestFor: string[];
  /** 向いていない人・注意点 */
  notFor: string[];
  /** 公式サイトURL（https://showcase.p1st.app/<slug>/） */
  url: string;
  tags: ServiceTag[];
  status: ServiceStatus;
  /** 料金の目安（公式サイト記載に基づく。最新情報は公式で確認） */
  price: string;
  priority: ServicePriority;
  icon?: Omit<ServiceIcon, 'ogImage'>;
  /** 各LPの og:image URL（1200×630） */
  ogImage?: string;
}

/** 特集記事などのメタ情報 */
export interface ArticleMeta {
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  /** 公開日・更新日（YYYY-MM-DD） */
  published: string;
  updated: string;
}
