/**
 * 公的窓口・相談先。電話番号や受付時間は変わりやすいため、ここでは掲載せず
 * 公式サイト（トップ）への案内にとどめる。URL は各機関のトップページのみ。
 */
export interface Consultation {
  name: string;
  description: string;
  url?: string;
  /** 外部サイトでない（お住まいの自治体で調べる）場合は true */
  local?: boolean;
}

export const consultations: Consultation[] = [
  {
    name: '地域包括支援センター',
    description:
      '高齢者の介護・健康・暮らしの総合相談窓口。介護保険の申請や、どこに相談すればよいか分からないときの最初の窓口になります。親が住んでいる市区町村のセンターが担当です。',
    local: true,
  },
  {
    name: '市区町村の介護保険担当窓口',
    description: '要介護認定の申請や、介護保険サービスの利用について相談できます。',
    local: true,
  },
  {
    name: 'かかりつけ医・認知症疾患医療センター',
    description:
      '物忘れなどが気になるときは、まずかかりつけ医へ。専門的な診断や相談が必要な場合は、都道府県などが指定する認知症疾患医療センターが窓口になります。',
    local: true,
  },
  {
    name: '公益社団法人 認知症の人と家族の会',
    description: '認知症の本人や家族による全国組織。電話相談や、家族同士のつどいの情報があります。',
    url: 'https://www.alzheimer.or.jp/',
  },
  {
    name: '日本年金機構',
    description: '年金の見込額や手続きについての公式情報。ねんきんネットで見込額を確認できます。',
    url: 'https://www.nenkin.go.jp/',
  },
  {
    name: '法テラス（日本司法支援センター）',
    description: '相続や成年後見など、法的なトラブル・手続きについての情報提供と相談窓口の案内。',
    url: 'https://www.houterasu.or.jp/',
  },
  {
    name: '国税庁',
    description: '相続税・贈与税の制度についての公式情報。',
    url: 'https://www.nta.go.jp/',
  },
];

export const careConsultations = consultations.filter((c) =>
  ['地域包括支援センター', '市区町村の介護保険担当窓口', 'かかりつけ医・認知症疾患医療センター', '公益社団法人 認知症の人と家族の会'].includes(c.name),
);
export const moneyConsultations = consultations.filter((c) =>
  ['地域包括支援センター', '日本年金機構', '法テラス（日本司法支援センター）', '国税庁'].includes(c.name),
);
