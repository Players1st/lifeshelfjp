import type { ServiceTag } from './types';

export const tagLabels: Record<ServiceTag, string> = {
  care: '介護の段取り',
  dementia: '認知症・物忘れ',
  watch: '見守り',
  health: '体調・服薬',
  hospital: '入院',
  'home-safety': '住まいの安全',
  'family-prep': '家族の備え',
  'after-death': '亡くなったあとの手続き',
  memories: '思い出を残す',
  money: 'お金',
  'care-cost': '介護費用',
  pension: '年金',
  inheritance: '相続',
  household: '家計・固定費',
  'senior-self': 'シニア本人向け',
};
