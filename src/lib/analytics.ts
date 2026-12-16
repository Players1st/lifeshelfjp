/**
 * クライアント側の計測ユーティリティ（GA4 想定）。
 * - gtag が読み込まれていれば gtag('event', ...) で送信
 * - 併せて window.dataLayer にも push（GTM へ移行しても使えるように）
 * - いずれも無い開発環境では console.debug に出すだけ
 *
 * 推奨: GA4 管理画面で service_slug / placement / page_id をカスタムディメンション登録する。
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    lifeshelf?: { track: typeof trackEvent };
  }
}

export type EventParams = Record<string, string | number | boolean | undefined>;

/** 任意のカスタムイベントを送信する */
export function trackEvent(name: string, params: EventParams = {}): void {
  const payload = { ...params, transport_type: 'beacon' };
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
  }
  if (import.meta.env.DEV || typeof window.gtag !== 'function') {
    console.debug('[lifeshelf:track]', name, payload);
  }
}

export type ServiceClickParams = {
  service_slug: string;
  service_name: string;
  page_id: string;
  placement: string;
  position?: number;
  /** カード内のどこが押されたか（'cta' | 'image'） */
  link_part?: string;
  link_url: string;
};

/** サービス公式サイトへのクリック（Pull導線の主要KPI） */
export function trackServiceClick(p: ServiceClickParams): void {
  trackEvent('service_outbound_click', p);
}

/**
 * data-track="service-outbound"（サービス）/ "consultation-outbound"（公的窓口）を持つリンクのクリックを document で委譲して拾う。
 * 個々のリンクに onclick を書かずに済み、ページ・コンポーネントを増やしても自動で計測される。
 */
export function initOutboundTracking(root: Document | HTMLElement = document): void {
  const handle = (e: Event) => {
    if (e.type === 'auxclick' && (e as MouseEvent).button !== 1) return; // 中クリック（新規タブ）のみ
    const target = e.target as Element | null;
    const consult = target?.closest?.<HTMLAnchorElement>('a[data-track="consultation-outbound"]');
    if (consult) {
      trackEvent('consultation_outbound_click', {
        consultation_name: consult.dataset.consultationName,
        page_id: document.body.dataset.page,
        link_url: consult.href,
      });
      return;
    }
    const a = target?.closest?.<HTMLAnchorElement>('a[data-track="service-outbound"]');
    if (!a) return;
    const d = a.dataset;
    trackServiceClick({
      service_slug: d.serviceSlug ?? '',
      service_name: d.serviceName ?? '',
      page_id: d.page ?? '',
      placement: d.placement ?? '',
      position: d.position ? Number(d.position) : undefined,
      link_part: d.linkPart ?? 'cta',
      link_url: a.href,
    });
  };
  root.addEventListener('click', handle, { capture: true });
  root.addEventListener('auxclick', handle, { capture: true });
  window.lifeshelf = { track: trackEvent };
}
