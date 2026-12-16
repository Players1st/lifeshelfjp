/** トップページの「状況別の入口」。href はハブ・記事内のアンカーへ */
export interface Situation {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: string;
}

export const situations: Situation[] = [
  {
    id: 'far-away',
    label: '離れて暮らす親の様子が気になる',
    description: '電話だけでは分かりにくい日々の変化を、さりげなく知る方法。',
    href: '/care-dementia/first-steps/#step-1',
    icon: '🏠',
  },
  {
    id: 'forgetful',
    label: '親の物忘れが増えてきた気がする',
    description: '慌てずに、記録と相談先の確認から始めるための整理。',
    href: '/care-dementia/first-steps/#step-2',
    icon: '🗒️',
  },
  {
    id: 'care-starting',
    label: '介護が始まりそう・始まった',
    description: '手続きや入院の段取り、何から手をつけるかの整理。',
    href: '/care-dementia/#axis-care',
    icon: '🤝',
  },
  {
    id: 'care-cost',
    label: '介護や老後のお金をざっくり知りたい',
    description: '介護費用・年金・相続の目安を、無料ツールで見える化。',
    href: '/money-life/',
    icon: '💴',
  },
  {
    id: 'family-prep',
    label: '家族の「もしも」に備えておきたい',
    description: 'エンディングノートや手続きの全体像を、家族で共有する。',
    href: '/care-dementia/#axis-prep',
    icon: '📚',
  },
];
