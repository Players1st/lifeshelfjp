import type { Service } from '@/data/types';
import { site } from '@/data/site';

/**
 * 外部（サービス公式サイト）リンクの生成。ビルド時・クライアント双方で使える純粋関数。
 */
export interface OutboundContext {
  /** 掲載ページの識別子（例: 'home', 'care-dementia', 'first-steps', 'money-life'） */
  page: string;
  /** ページ内の掲載位置（例: 'pickup', 'axis-watch', 'article-section-2'） */
  placement: string;
}

/** 公式URLに UTM パラメータを付与する（既存クエリは保持） */
export function buildOutboundUrl(service: Pick<Service, 'url' | 'slug'>, ctx: OutboundContext): string {
  const u = new URL(service.url);
  u.searchParams.set('utm_source', site.utmSource);
  u.searchParams.set('utm_medium', 'referral');
  u.searchParams.set('utm_campaign', ctx.page);
  u.searchParams.set('utm_content', `${ctx.placement}__${service.slug}`);
  return u.toString();
}

/** クリック計測用の data 属性（analytics.ts のイベント委譲が読み取る） */
export function outboundDataAttrs(service: Pick<Service, 'slug' | 'name'>, ctx: OutboundContext, position?: number) {
  return {
    'data-track': 'service-outbound',
    'data-service-slug': service.slug,
    'data-service-name': service.name,
    'data-page': ctx.page,
    'data-placement': ctx.placement,
    ...(position !== undefined ? { 'data-position': String(position) } : {}),
  } as const;
}
