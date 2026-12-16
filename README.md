# LifeShelf（ライフシェルフ）

https://lifeshelf.jp/ — 暮らし・生活（親の介護・認知症・家族の備え・お金の出入り）の課題から、合うWebサービスを見つけて公式サイトへ遷移する「Pull導線」を検証する静的サイト。

- **スタック**: Astro 7 + TypeScript（`output: static`、各ルートを `/<path>/index.html` として出力）
- **ホスティング**: GitHub Pages（`public/CNAME` = `lifeshelf.jp`、`.github/workflows/deploy.yml` で main への push 時に自動デプロイ）

## コマンド

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check（型検査）→ dist/ に静的出力
npm run preview  # dist/ をローカル配信
```

## ディレクトリ

```
src/
  data/            # コンテンツの一元管理（ページはここを参照するだけ）
    types.ts       # Service / ArticleMeta / タグ語彙の型
    services.ts    # 掲載サービス（showcase 由来）＋ getService / getServices / getServicesByTags
    service-icons.json # サービスアイコン（scripts/extract-icons.mjs で生成）
    tags.ts        # タグの表示名
    site.ts        # サイト情報・ナビ・特集記事メタ
    axes.ts        # 介護ハブ「整理の4軸」と掲載サービス
    situations.ts  # トップ「状況別の入口」
    consultations.ts # 公的窓口・相談先
  lib/
    outbound.ts    # 外部URL生成（UTM付与）と計測用 data 属性
    analytics.ts   # GA4 / dataLayer へのイベント送信とクリック委譲
  components/      # ServiceCard, ServiceList, ArticleCard, Breadcrumbs, ConsultationList, Notice, Header, Footer, Analytics
  layouts/         # BaseLayout（head/OGP/計測）, ArticleLayout（記事・目次・Article JSON-LD）
  pages/
    index.astro                         → /
    care-dementia/index.astro           → /care-dementia/
    care-dementia/first-steps/index.astro → /care-dementia/first-steps/
    money-life/index.astro              → /money-life/
```

### 拡張のしかた
- **テーマページ追加**: `src/pages/<theme>/index.astro` を作り、`site.ts` の `nav` に追加。必要なら `types.ts` の `ServiceTag` に語彙を追加。
- **記事追加**: `site.ts` の `articles` にメタを追加 → `ArticleLayout` でページを作成（トップ・フッターに自動で並ぶ）。
- **個別サービスページ**: `src/pages/services/[slug].astro` で `getStaticPaths()` から `services` を返せば静的生成できます。

## SNS シェア（OGP）

全ページに `og:*` と `twitter:*`（`summary_large_image`）を出力します（`src/layouts/BaseLayout.astro`）。

- og:image は `public/og/<pageId>.png`（1200×630）。定義は `src/data/site.ts` の `ogImages`。未定義の pageId は `home.png` を使用
- 画像の生成（Mac のローカル Chrome をヘッドレスで使用。文言やデザインを変えたら再生成してコミット）:

```bash
npm run og            # 全件
npm run og -- home    # id を指定
```

- ページを追加したら `ogImages` に1件追加して `npm run og` を実行

## クリック計測

サービスへのリンクはすべて `ServiceCard` が出力し、以下を自動で付けます。

- URL: `https://showcase.p1st.app/<slug>/?utm_source=lifeshelf&utm_medium=referral&utm_campaign=<pageId>&utm_content=<placement>__<slug>`
- 属性: `data-track="service-outbound" data-service-slug data-service-name data-page data-placement data-position`

`initOutboundTracking()`（全ページで読み込み）が document でクリックを委譲して拾い、以下を送信します。

| イベント名 | パラメータ |
|---|---|
| `service_outbound_click` | `service_slug`, `service_name`, `page_id`, `placement`, `position`, `link_url` |
| `consultation_outbound_click` | `consultation_name`, `page_id`, `link_url` |

- `PUBLIC_GA_ID`（GA4 測定ID）を設定すると gtag が読み込まれ `gtag('event', …)` で送信。未設定時は `window.dataLayer` への push と `console.debug` のみ。
- 任意イベントは `window.lifeshelf.track('event_name', {...})` でも送れます。
- GA4 で `service_slug` / `placement` / `page_id` をカスタムディメンションとして登録すると、ページ×位置×サービス別のCTRを集計できます。

## 公開手順（GitHub Pages）

1. GitHub にリポジトリを作成して push（`main` ブランチ）
2. Settings → Pages → Source を **GitHub Actions** に設定
3. Settings → Pages → Custom domain に `lifeshelf.jp` を設定し、DNS に GitHub Pages の A / AAAA レコード（apex）を登録、Enforce HTTPS を有効化
4. （任意）Settings → Secrets and variables → Actions → **Variables** に `PUBLIC_GA_ID` を登録

## 掲載サービスの抽出

出典はローカルの `../../showcase/<slug>/index.html`（title / meta description / 見出し・本文）。外部クローリングはしていません。
core 14件＋related 4件＝18件（`priority` で区別）。うち10件は事前登録段階（`status: 'preregistration'`）。

### サービスアイコン
各カードのアイコンは showcase トップページ（`showcase/index.html`）の inline SVG と背景色を流用しています。
サービスを追加・変更したら、次のコマンドで `src/data/service-icons.json` を作り直してください（`services.ts` の slug のみ抽出）。

```bash
node scripts/extract-icons.mjs ../../showcase/index.html
```
