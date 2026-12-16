#!/usr/bin/env node
/**
 * SNS シェア用 og:image（1200×630 PNG）を public/og/<id>.png に生成する。
 * 文言は src/data/site.ts の ogImages、ロゴは public/favicon.svg を使う。
 * ローカルの Google Chrome（ヘッドレス）で HTML テンプレートをスクリーンショットする。
 * 日本語フォントは macOS のヒラギノ角ゴシックを想定（`npm run og` は Mac で実行）。
 *
 * 使い方: npm run og            （全件）
 *        npm run og -- home     （id を指定）
 * Chrome の場所は環境変数 CHROME_PATH で上書き可。
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ogImages, ogImageSize, site } from '../src/data/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'og');
const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) {
  console.error(`Chrome not found: ${chrome}（CHROME_PATH で指定してください）`);
  process.exit(1);
}

const only = process.argv.slice(2);
const targets = only.length ? ogImages.filter((o) => only.includes(o.id)) : ogImages;
const logo = readFileSync(join(root, 'public', 'favicon.svg'), 'utf8');
const { width: W, height: H } = ogImageSize;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lines = (s) => esc(s).split('\n').join('<br>');

/** 右下に置く、温かい色の本棚イラスト */
const shelf = `
<svg class="shelf" viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="40" y="70" width="44" height="150" rx="6" fill="#e8805a"/>
  <rect x="50" y="90" width="24" height="5" rx="2" fill="#fff9f2" opacity=".7"/>
  <rect x="92" y="40" width="40" height="180" rx="6" fill="#f2b544"/>
  <rect x="100" y="62" width="24" height="5" rx="2" fill="#fff9f2" opacity=".7"/>
  <rect x="140" y="95" width="36" height="125" rx="6" fill="#8fbf9f"/>
  <rect x="184" y="60" width="46" height="160" rx="6" fill="#bd5631"/>
  <rect x="194" y="82" width="26" height="5" rx="2" fill="#fff9f2" opacity=".7"/>
  <rect x="246" y="78" width="40" height="150" rx="6" fill="#f6c9a8" transform="rotate(-10 266 153)"/>
  <rect x="20" y="220" width="320" height="14" rx="7" fill="#a8744f"/>
  <circle cx="300" cy="34" r="22" fill="#ffd58a"/>
</svg>`;

function html(o) {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  body {
    font-family: 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', sans-serif;
    color: #3b302a;
    background:
      radial-gradient(ellipse 60% 80% at 88% 0%, rgba(242,181,68,.32), transparent 70%),
      radial-gradient(ellipse 70% 90% at 0% 10%, rgba(240,160,120,.26), transparent 70%),
      #fff9f2;
    position: relative;
    padding: 64px 72px;
  }
  .frame { position: absolute; inset: 24px; border: 2px solid #f1e3d3; border-radius: 28px; }
  .brand { display: flex; align-items: center; gap: 14px; position: relative; }
  .brand svg { width: 52px; height: 52px; }
  .brand b { font-size: 34px; font-weight: 800; letter-spacing: .04em; }
  .brand span { font-size: 20px; color: #6e6058; font-weight: 600; }
  .eyebrow {
    display: inline-block; margin-top: 48px; padding: 6px 18px; border-radius: 999px;
    background: #fde9dc; color: #a84a28; font-size: 22px; font-weight: 700; letter-spacing: .08em;
    position: relative;
  }
  h1 {
    margin-top: 20px; font-size: 60px; line-height: 1.38; font-weight: 800; letter-spacing: .02em;
    max-width: 820px; position: relative;
  }
  .sub { margin-top: 18px; font-size: 26px; color: #6e6058; font-weight: 600; max-width: 760px; position: relative; }
  .url { position: absolute; left: 72px; bottom: 56px; font-size: 22px; color: #a84a28; font-weight: 700; letter-spacing: .04em; }
  .shelf { position: absolute; right: 56px; bottom: 44px; width: 300px; }
  </style></head><body>
  <div class="frame"></div>
  <div class="brand">${logo}<b>${esc(site.name)}</b><span>${esc(site.nameJa)}</span></div>
  <div class="eyebrow">${esc(o.eyebrow)}</div>
  <h1>${lines(o.title)}</h1>
  ${o.subtitle ? `<p class="sub">${esc(o.subtitle)}</p>` : ''}
  <div class="url">${esc(site.url.replace(/^https?:\/\//, ''))}</div>
  ${shelf}
  </body></html>`;
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'lifeshelf-og-'));
try {
  for (const o of targets) {
    const page = join(work, `${o.id}.html`);
    writeFileSync(page, html(o));
    const out = join(outDir, `${o.id}.png`);
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        `--window-size=${W},${H}`,
        `--screenshot=${out}`,
        pathToFileURL(page).href,
      ],
      { stdio: 'ignore' },
    );
    console.log(`generated public/og/${o.id}.png`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
