#!/usr/bin/env node
/**
 * showcase トップページ（index.html）から各サービスのアイコン（inline SVG と背景色）を、
 * 各LP（<slug>/index.html）から og:image を抽出し、src/data/service-icons.json に書き出す。
 * 掲載中のサービス（src/data/services.ts の slug）のみ対象。
 *
 * 使い方: node scripts/extract-icons.mjs <showcase の index.html のパス>
 *   例: node scripts/extract-icons.mjs ../../showcase/index.html
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2];
if (!src) {
  console.error('usage: node scripts/extract-icons.mjs <showcase/index.html>');
  process.exit(1);
}

const html = readFileSync(src, 'utf8');
const servicesTs = readFileSync(resolve(root, 'src/data/services.ts'), 'utf8');
const slugs = [...servicesTs.matchAll(/slug: '([^']+)'/g)].map((m) => m[1]);

const cardRe =
  /<a href="([^"/]+)\/">\s*<div class="service-icon" style="background:\s*([^;"]+);?">\s*(<svg[\s\S]*?<\/svg>)/g;
const found = {};
for (const [, slug, bg, svg] of html.matchAll(cardRe)) {
  if (!slugs.includes(slug) || found[slug]) continue;
  const cleaned = svg
    .replace(/\s(width|height)="\d+"/g, '') // サイズは CSS 側で制御
    .replace(/<svg /, '<svg aria-hidden="true" focusable="false" ')
    .replace(/\s+\/>/g, '/>');
  found[slug] = { bg: bg.trim(), svg: cleaned };
}

// 各LPの og:image
const showcaseDir = dirname(resolve(src));
for (const slug of Object.keys(found)) {
  const lp = resolve(showcaseDir, slug, 'index.html');
  if (!existsSync(lp)) continue;
  const m = readFileSync(lp, 'utf8').match(/<meta[^>]+property="og:image"[^>]*>/);
  const url = m?.[0].match(/content="([^"]+)"/)?.[1];
  if (url) found[slug].ogImage = url;
}

const missing = slugs.filter((s) => !found[s]);
const noOg = Object.keys(found).filter((s) => !found[s].ogImage);
const out = Object.fromEntries(slugs.filter((s) => found[s]).map((s) => [s, found[s]]));
writeFileSync(resolve(root, 'src/data/service-icons.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`extracted ${Object.keys(out).length}/${slugs.length} icons`);
if (missing.length) console.warn('missing:', missing.join(', '));
if (noOg.length) console.warn('no og:image:', noOg.join(', '));
