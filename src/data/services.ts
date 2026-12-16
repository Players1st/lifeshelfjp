import type { Service, ServiceIcon, ServiceTag } from './types';
import iconData from './service-icons.json';

/**
 * 掲載サービスの一元管理データ。
 * 出典：ローカル showcase/<slug>/index.html の title / meta description / 見出し・本文（2026-12-16 時点）。
 * 外部クローリングはしていない。料金・提供状況は変わる可能性があるため、公式サイトでの確認を促すこと。
 */
const SHOWCASE_BASE = 'https://showcase.p1st.app';
const showcaseUrl = (slug: string) => `${SHOWCASE_BASE}/${slug}/`;

const icons = iconData as Record<string, ServiceIcon>;

type ServiceInput = Omit<Service, 'id' | 'url' | 'icon' | 'ogImage'> & { url?: string };
const define = (s: ServiceInput): Service => {
  const { ogImage, ...icon } = icons[s.slug] ?? {};
  return {
    ...s,
    id: s.slug,
    url: s.url ?? showcaseUrl(s.slug),
    icon: icon.svg ? (icon as Service['icon']) : undefined,
    ogImage,
  };
};

export const services: Service[] = [
  // ── 見守り・変化に気づく ───────────────────────────
  define({
    slug: 'kazokudayori',
    name: '家族だより',
    summary: '親のLINEに家族の話題を質問し、答えの変化から受診を考えるタイミングに気づく見守りサービス。',
    target: '離れて暮らす親の物忘れや様子の変化が気になり始めた家族',
    problem: '「認知症チェック」とは言い出しにくく、変化に気づくきっかけがつかみにくい',
    bestFor: [
      '親がLINEを普段から使っている',
      '検査のような形ではなく、さりげなく様子を知りたい',
      '受診をすすめるタイミングを考える材料がほしい',
    ],
    notFor: [
      '親がLINEを使っていない場合は利用しにくい',
      '医療的な診断を行うものではない（気になる場合はかかりつけ医や専門医へ）',
    ],
    tags: ['watch', 'dementia'],
    status: 'available',
    price: '初回1か月無料、その後 月額980円',
    priority: 'core',
  }),
  define({
    slug: 'famstatus',
    name: 'FamStatus（ファムステータス）',
    summary: '家族それぞれが毎日1分のチェックインを記録し、招待した家族全員がLINEで様子を確認できる。',
    target: '離れて暮らす親や、きょうだいなど家族同士で様子を共有したい人',
    problem: '親の変化に誰も気づかないまま時間が過ぎてしまう',
    bestFor: [
      'きょうだいなど複数人で親の様子を見守りたい',
      '親本人も毎日の短い記録に参加できる',
    ],
    notFor: [
      '本人が毎日のチェックインを負担に感じる場合は続きにくい',
      '緊急時の駆けつけや通報を行うサービスではない',
    ],
    tags: ['watch'],
    status: 'available',
    price: '14日間無料トライアルあり（料金は公式サイトで確認）',
    priority: 'core',
  }),
  define({
    slug: 'karadabiyori',
    name: 'からだ日和',
    summary: 'スマートウォッチの歩数・心拍・睡眠から、親の「今日の調子」をスコア化して家族にLINEで届ける。',
    target: 'スマートウォッチ・スマートリングを使っている（使える）親と、その家族',
    problem: '離れていると、日々の体調の変化が分かりにくい',
    bestFor: [
      '親がApple Watch・Fitbit・Ouraなどを持っている、または使ってみてもよい',
      '本人の入力なしで様子を知りたい',
    ],
    notFor: [
      '対応デバイスを持っていない・身につけるのが難しい場合は使えない',
      'スコアは目安であり、医療的な判断の代わりにはならない',
    ],
    tags: ['watch', 'health'],
    status: 'available',
    price: '無料ではじめられる（詳細は公式サイトで確認）',
    priority: 'core',
  }),

  // ── 介護・医療の段取り ───────────────────────────
  define({
    slug: 'kaigonosoba',
    name: 'かいごのそば',
    summary: 'LINEで困りごとを話すと、状況に合わせて「今日やること」を提案し、翌日に声もかけてくれる介護サポート。',
    target: '親の介護が始まった・始まりそうで、何から手をつければいいか分からない家族',
    problem: '介護は突然始まることが多く、制度や手続きの情報が多すぎて自分に当てはまるものが分からない',
    bestFor: [
      '専門用語が分からず、まず何をするか知りたい',
      'ひとりで介護の段取りを抱えていて、相談相手がほしい',
    ],
    notFor: [
      '現在はβ版の事前登録段階（すぐには使えない）',
      'ケアマネジャーや地域包括支援センターなど専門職への相談の代わりではない',
    ],
    tags: ['care', 'dementia'],
    status: 'preregistration',
    price: '初月無料、以降 月額980円（予定）',
    priority: 'core',
  }),
  define({
    slug: 'nyuinnavi',
    name: '入院当日ナビ',
    summary: '入院の種類と病院の規模を選ぶと、当日の流れ・必要書類・署名前の確認項目をチェックリストにする。',
    target: '初めて入院する本人や、付き添う家族',
    problem: '入院当日に何を聞けばよいか、どの書類に何を確認して署名すべきかが分からない',
    bestFor: [
      '親の予定入院や付き添いが決まり、事前に準備しておきたい',
      '差額ベッドなどの同意書を落ち着いて確認したい',
    ],
    notFor: [
      '一般的な情報の整理であり、医療・法律の個別判断はしない',
      '事前登録段階のため、提供開始時期は公式サイトで確認が必要',
    ],
    tags: ['hospital', 'care'],
    status: 'preregistration',
    price: '買い切り1,480円（税込）',
    priority: 'core',
  }),
  define({
    slug: 'ukarte',
    name: 'Ukarte（ユーカルテ）',
    summary: '薬袋を撮るだけで服薬リマインダーを設定し、診察メモを家族と共有できるヘルスケア記録アプリ。',
    target: '通院・服薬が増えてきた親と、その管理を手伝う家族',
    problem: '飲み忘れや、診察内容が家族に共有されないことによる行き違い',
    bestFor: [
      '親の服薬管理を家族で手伝いたい',
      '通院の記録を一か所にまとめたい',
    ],
    notFor: [
      'β版の事前登録段階（すぐには使えない）',
      '薬の飲み方の判断は医師・薬剤師に確認が必要',
    ],
    tags: ['health', 'care'],
    status: 'preregistration',
    price: '家族プラン 月額980円（予定）',
    priority: 'core',
  }),

  // ── 住まいの安全 ───────────────────────────
  define({
    slug: 'mimamorihomecheck',
    name: 'みまもりホームチェック',
    summary: '実家の写真を数枚送ると、AIが段差・照明・床材をチェックし、今日からできる転倒対策をレポートにする。',
    target: '実家で暮らす親の転倒が気になる、離れて暮らす家族',
    problem: '帰省できないと、実家の段差や暗がりなどの危険に気づきにくい',
    bestFor: [
      '住まいの改善点を、まず手軽に知りたい',
      '帰省のときに何を直せばよいか目星をつけたい',
    ],
    notFor: [
      '写真から分かる範囲のチェックで、専門家の住宅改修評価の代わりではない',
      '事前登録段階のため、提供開始時期は公式サイトで確認が必要',
    ],
    tags: ['home-safety', 'care'],
    status: 'preregistration',
    price: '1回480円',
    priority: 'core',
  }),

  // ── お金の出入り ───────────────────────────
  define({
    slug: 'osaifu-check',
    name: '親の介護おサイフ診断',
    summary: '3つの質問で、在宅・施設それぞれの自己負担の目安と、貯蓄がもつ期間のめやすを1分で表示。',
    target: '親の介護費用がどのくらいかかり、貯蓄で足りるのかをざっくり知りたい人',
    problem: '介護費用の全体像がつかめず、家族で話し合う材料がない',
    bestFor: [
      'まずは登録なしで、おおまかな数字を見てみたい',
      '家族で話し合う前のたたき台がほしい',
    ],
    notFor: [
      '目安の表示であり、個別の診断・法律相談ではない',
      '実際の費用は地域・介護度・サービス内容で大きく変わる',
    ],
    tags: ['money', 'care-cost', 'care'],
    status: 'available',
    price: '無料（登録不要）',
    priority: 'core',
  }),
  define({
    slug: 'sonae-check',
    name: '備えチェック',
    summary: '3つの質問で、介護の自己負担の目安と負担割合の見当、まず決めておきたい3つを表示。',
    target: '認知症や介護が必要になる前に、お金の備えを考えておきたい人',
    problem: '判断が難しくなる前に何を決めておけばよいか分からない',
    bestFor: [
      '親や自分の将来に向けて、早めに整理を始めたい',
      'まず無料でざっくり確認し、必要なら詳しいレポートも検討したい',
    ],
    notFor: [
      '目安の表示であり、個別の診断・法律相談ではない',
      '詳細レポートは有料（1,980円）',
    ],
    tags: ['money', 'care-cost', 'dementia', 'family-prep'],
    status: 'available',
    price: 'チェック無料／詳細レポート1,980円',
    priority: 'core',
  }),
  define({
    slug: 'nenkin-kuriage',
    name: '年金、何歳から？',
    summary: '年金月額の目安と受給開始年齢を選ぶと、繰り下げ・繰上げ後の月額と損益分岐年齢を表示。',
    target: '年金の受給開始時期を考えている本人や、親の年金を一緒に考える家族',
    problem: '繰り下げ・繰上げでどのくらい差が出るのかがイメージしにくい',
    bestFor: [
      '老後の収入の見通しをざっくり立てたい',
      '登録なしで、すぐに数字を見たい',
    ],
    notFor: [
      '年金の請求・相談を行うサービスではない（正式な見込額はねんきんネット等で確認）',
      '税・社会保険料・加給年金などの個別事情は反映されない',
    ],
    tags: ['money', 'pension'],
    status: 'available',
    price: '無料（登録不要）',
    priority: 'core',
  }),
  define({
    slug: 'uchi-souzokuzei',
    name: 'うちの相続税',
    summary: '遺産の目安・相続人の人数・借金や葬儀費用の3つから、相続税がかかるかの目安を表示。',
    target: '親の相続について、相続税がかかるかどうかをまず知りたい家族',
    problem: '相続税の対象になるのか分からず、準備の優先度を決められない',
    bestFor: [
      '基礎控除との比較だけでも先に知っておきたい',
      '専門家に相談する前に、おおまかな位置を把握したい',
    ],
    notFor: [
      '税務相談ではない（具体的な申告は税理士・税務署へ）',
      '不動産評価や特例の適用などは反映されない',
    ],
    tags: ['money', 'inheritance', 'family-prep'],
    status: 'available',
    price: '無料（登録不要）',
    priority: 'core',
  }),

  // ── 家族の備え ───────────────────────────
  define({
    slug: 'nokosucloud',
    name: '遺すクラウド',
    summary: 'スマホで書けるエンディングノート。クラウドに残り、本人の承認で招待した家族にだけ共有できる。',
    target: '自分や親の希望・情報を、家族にきちんと伝えておきたい人',
    problem: '紙のエンディングノートは、なくしたり伝え忘れたりしやすい',
    bestFor: [
      '少しずつ書き足しながら、家族と共有したい',
      '共有する相手とタイミングを本人が決めたい',
    ],
    notFor: [
      '法的な効力を持つ遺言書の代わりにはならない',
      '事前登録段階のため、提供開始時期は公式サイトで確認が必要',
    ],
    tags: ['family-prep'],
    status: 'preregistration',
    price: '事前登録は無料',
    priority: 'core',
  }),
  define({
    slug: 'tetsuzukicho',
    name: 'てつづき帳',
    summary: '家族が亡くなったあとの手続きを期限が近い順にリスト化し、担当と進み具合をきょうだいで共有できる。',
    target: '家族が亡くなったあと、または今後に備えて手続きの全体像を知りたい人',
    problem: '役所・年金・銀行・携帯・サブスクなど手続きが多く、期限や分担が分からない',
    bestFor: [
      'きょうだいで手続きを分担したい',
      '期限のある手続きを見落としたくない',
    ],
    notFor: [
      '手続きの代行や、法律・税務の個別判断は行わない',
      '先行登録段階のため、提供開始時期は公式サイトで確認が必要',
    ],
    tags: ['after-death', 'family-prep'],
    status: 'preregistration',
    price: '4,980円（買い切り・税込）',
    priority: 'core',
  }),
  define({
    slug: 'omoinokoe',
    name: 'おもいのこえ',
    summary: '親の昔話を録音すると、本人の声のまま手描き風の映像と読める文章にして家族の「棚」に残す。',
    target: '親の思い出話を、声ごと家族に残しておきたい人',
    problem: '親の話を聞いておきたいと思いながら、形に残せていない',
    bestFor: [
      '帰省や電話のついでに、少しずつ記録したい',
      '残っているボイスメモを活かしたい',
    ],
    notFor: [
      '介護や手続きの実務を整理するサービスではない',
      '先行登録段階のため、提供開始時期は公式サイトで確認が必要',
    ],
    tags: ['memories', 'family-prep'],
    status: 'preregistration',
    price: '5話まで無料、家族の棚プラン 月額980円（予定）',
    priority: 'core',
  }),

  // ── 関連（補助的に掲載） ───────────────────────────
  define({
    slug: 'oikatsu',
    name: '老い活',
    summary: '散歩・服薬・食事などをボタンで記録すると、毎日の元気がスコアになるシニア向け習慣アプリ。',
    target: '日々の習慣を楽しく続けたいシニア本人と、それを見守りたい家族',
    problem: '散歩や服薬などの習慣が続きにくく、達成感が得にくい',
    bestFor: [
      '親がスマホのボタン操作に抵抗がない',
      '見守りよりも、本人の楽しみとして使ってほしい',
    ],
    notFor: [
      '事前登録段階のため、すぐには使えない',
      '体調の異変を検知するものではない',
    ],
    tags: ['senior-self', 'health', 'watch'],
    status: 'preregistration',
    price: '家族プラン 月額980円（予定）',
    priority: 'related',
  }),
  define({
    slug: 'odekake-ok',
    name: 'おでかけOK',
    summary: '気温・湿度に加えて本人の体力や持病を踏まえ、その日の外出の目安を毎朝通知する。',
    target: '暑さ寒さによる体調への影響が気になるシニア本人や家族',
    problem: '天気予報だけでは、その人にとって外出して大丈夫か判断しにくい',
    bestFor: [
      '夏場の外出のタイミングを考える目安がほしい',
      '通知を見るだけで済む手軽さを重視したい',
    ],
    notFor: [
      '開発中・事前登録段階',
      '医療的な判断の代わりではない（持病がある場合は主治医の指示を優先）',
    ],
    tags: ['senior-self', 'health'],
    status: 'preregistration',
    price: '月額480円（予定）',
    priority: 'related',
  }),
  define({
    slug: 'subscclear',
    name: 'サブスククリア',
    summary: '契約中のサブスクを登録すると、使っていない可能性が高いものを診断し、解約ガイドも示す。',
    target: '毎月の固定費を見直したい人、親のサブスク契約を整理したい家族',
    problem: '使っていないサブスクが把握できず、支払いが続いてしまう',
    bestFor: [
      '固定費の見直しから家計を整えたい',
      '親のスマホやカードの契約を一緒に棚卸ししたい',
    ],
    notFor: [
      '事前登録段階のため、すぐには使えない',
      '解約の代行は行わない',
    ],
    tags: ['money', 'household'],
    status: 'preregistration',
    price: '登録・診断は無料',
    priority: 'related',
  }),
  define({
    slug: 'pairdekakei',
    name: 'ペアで家計',
    summary: '別財布のまま、二人分の支出を自動で合算・集計する家計簿アプリ。',
    target: '夫婦・パートナーで家計の全体を把握したい人',
    problem: '二人分の支出を突き合わせる手間がかかり、毎月いくら使ったか分からない',
    bestFor: [
      '親の介護費用の負担を見据え、まず自分たちの家計を把握したい',
      '財布は分けたまま合計だけ知りたい',
    ],
    notFor: [
      '事前登録段階のため、すぐには使えない',
      '介護費用や親の家計を直接管理するものではない',
    ],
    tags: ['money', 'household'],
    status: 'preregistration',
    price: '事前登録は無料',
    priority: 'related',
  }),
];

// ── 取得ヘルパー ───────────────────────────

const bySlug = new Map(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service {
  const s = bySlug.get(slug);
  if (!s) throw new Error(`Unknown service slug: ${slug}`);
  return s;
}

/** 指定順にサービスを取得（記事内の掲載順を固定したいとき） */
export function getServices(slugs: string[]): Service[] {
  return slugs.map(getService);
}

/** いずれかのタグを持つサービス。core を先、同順位は利用可能なものを先に並べる */
export function getServicesByTags(tags: ServiceTag[], opts: { includeRelated?: boolean } = {}): Service[] {
  const { includeRelated = true } = opts;
  return services
    .filter((s) => s.tags.some((t) => tags.includes(t)))
    .filter((s) => includeRelated || s.priority === 'core')
    .sort(
      (a, b) =>
        Number(a.priority === 'related') - Number(b.priority === 'related') ||
        Number(a.status === 'preregistration') - Number(b.status === 'preregistration'),
    );
}
