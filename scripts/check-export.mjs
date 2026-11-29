import { existsSync, readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const origin = 'https://copper-lamp.github.io';
const exported = (name) => new URL(`../out/${name}`, import.meta.url);
const read = (name) => readFileSync(exported(name), 'utf8');

assert.ok(existsSync(exported('.nojekyll')), 'Pages must serve _next assets');
for (const [locale, prefix, alternate] of [['en-US', '', '/zh-CN'], ['zh-CN', '/zh-CN', '']]) {
  for (const route of ['/', '/guides/', '/guides/launcher/', '/guides/bepack/']) {
    const path = `${prefix}${route}`;
    const html = read(`${path.slice(1)}index.html`);
    assert.ok(html.includes(`<html lang="${locale}"`), path);
    assert.ok(html.includes(`rel="canonical" href="${origin}${basePath}${path}"`), path);
    assert.ok(html.includes(`href="${basePath}${alternate}${route}"`), `${path}: missing visible locale link`);
    for (const match of html.matchAll(/(?:src|href)="([^" ]*\/_next\/[^" ]+)"/g)) {
      const url = match[1];
      assert.ok(url.startsWith(`${basePath}/_next/`), `${path}: unprefixed asset ${url}`);
      assert.ok(existsSync(exported(url.slice(basePath.length + 1).split('?')[0])), `${path}: missing asset ${url}`);
    }
  }
  const home = read(`${prefix.slice(1)}${prefix ? '/' : ''}index.html`);
  for (const project of ['launcher', 'bepack']) {
    assert.ok(home.includes(`href="${basePath}${prefix}/guides/${project}/"`), `${locale}: missing ${project} card`);
  }
}

function walk(directory, prefix = '') {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(new URL(entry.name + '/', directory), prefix + entry.name + '/')
      : [prefix + entry.name],
  );
}

const launcherDir = new URL('../content/docs/en-US/launcher/', import.meta.url);
const sections = readdirSync(launcherDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => ({
    name: entry.name,
    meta: JSON.parse(readFileSync(new URL(entry.name + '/meta.json', launcherDir), 'utf8')),
  }));
assert.ok(sections.length > 0, 'expected sidebar sections for the launcher');

const guideFiles = walk(launcherDir).filter((file) => file.endsWith('.mdx'));
assert.ok(guideFiles.length >= 30, 'expected the launcher guide skeleton');
assert.ok(guideFiles.every((file) => file.includes('/')), 'guide pages must live in a section directory');

const landing = read('guides/launcher/index.html');
const index = read('search-index.json');
for (const section of sections) {
  const files = guideFiles.filter((file) => file.startsWith(section.name + '/') && file.endsWith('.mdx'));
  assert.ok(landing.includes(section.meta.title), 'launcher landing misses section ' + section.meta.title);
  for (const file of files) {
    const slug = file.slice(0, -'.mdx'.length);
    const html = read('guides/launcher/' + slug + '/index.html');
    assert.ok(html.includes('href="' + basePath + '/guides/launcher/' + slug + '/"'), 'sidebar misses ' + slug);
    assert.ok(index.includes('guides/launcher/' + slug), 'search index misses ' + slug);
  }
}

const zhLanding = read('zh-CN/guides/launcher/index.html');
assert.ok(zhLanding.includes('该项目暂未发布用户指南'), 'zh-CN launcher page should show the empty state');

const notFound = read('404.html');
assert.ok(notFound.includes('Page not found') && notFound.includes(`href="${basePath}/"`));
const db = JSON.parse(read('search-index.json'));
assert.equal(db.type, 'advanced');
assert.equal(db.i18n, true);
console.log('Static export verified for both locales, including project URLs, assets, search, and 404.');
