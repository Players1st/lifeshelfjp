/** 介護・認知症ハブの「整理の4軸」 */
export interface Axis {
  id: string;
  number: number;
  title: string;
  lead: string;
  questions: string[];
  /** この軸に掲載するサービスの slug（掲載順） */
  services: string[];
}

export const careAxes: Axis[] = [
  {
    id: 'watch',
    number: 1,
    title: '今の様子を知る',
    lead: '気になることがあっても、まずは「いつ・どんなことがあったか」を知ることから。離れていても様子を把握できる仕組みがあります。',
    questions: ['最近、気になった出来事はいつ・どんなことだったか', '家族の誰が、どのくらいの頻度で連絡を取れているか'],
    services: ['kazokudayori', 'famstatus', 'karadabiyori'],
  },
  {
    id: 'safety',
    number: 2,
    title: '暮らしと住まいの安全',
    lead: '毎日の暮らしの中で、転びやすい場所や服薬・通院の負担を少しずつ減らしていく視点です。',
    questions: ['家の中に段差や暗い場所はないか', '薬の飲み忘れや通院の付き添いに困っていないか'],
    services: ['mimamorihomecheck', 'ukarte', 'oikatsu', 'odekake-ok'],
  },
  {
    id: 'care',
    number: 3,
    title: '介護・医療の段取り',
    lead: '介護保険の申請や入院など、手続きが必要になったときに「誰に・何を聞けばいいか」を整理します。',
    questions: ['親が住む地域の地域包括支援センターはどこか', '入院や介護が必要になったとき、家族の誰が窓口になるか'],
    services: ['kaigonosoba', 'nyuinnavi'],
  },
  {
    id: 'prep',
    number: 4,
    title: 'お金と家族の備え',
    lead: '介護費用の目安や、親の希望・大切な情報を家族で共有しておくことで、いざというときの迷いを減らせます。',
    questions: ['介護費用は親の年金・貯蓄でどのくらい賄えそうか', '親の希望や、通帳・保険などの情報を誰が把握しているか'],
    services: ['osaifu-check', 'sonae-check', 'nokosucloud', 'tetsuzukicho', 'uchi-souzokuzei', 'omoinokoe'],
  },
];
