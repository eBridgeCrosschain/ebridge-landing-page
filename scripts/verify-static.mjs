import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const output = resolve('out');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const content = JSON.parse(readFileSync('src/content/home.json', 'utf8'));
const requiredPages = ['index.html', '404.html'];
const allowedPages = new Set([...requiredPages, '404/index.html']);
const navigationLinks = [...content.navigation, ...content.footerGroups].flatMap(({ links }) => links);
const externalLinks = new Set(
  [...navigationLinks, ...content.openSource, ...content.socials, ...content.partners.items]
    .map(({ url }) => url)
    .filter((url) => url?.startsWith('https://')),
);
assert.deepEqual(
  [content.features.items.length, content.chains.items.length, content.partners.items.length],
  [3, 5, 8],
  'original homepage content count changed',
);
const oldServices = /(?:^|[./])(?:app|cms|testcms|form|api)\.ebridge\.exchange(?:[/:?#]|$)/i;
const bannedControls = /<(?:form|input|select|textarea|iframe|object|embed)\b|Launch App|Start Bridging|Connect Wallet/i;
const noticeText = [
  'Our hosted cross-chain service is suspended.',
  'Official hosted cross-chain service suspended',
  'Due to a security incident and ongoing security risks',
  'Do not initiate transfers through the official eBridge service.',
  'Do not rely on the former hosted backend.',
];

function checkUrl(rawUrl, file, ids, isAnchor = false) {
  const url = rawUrl.replaceAll('&amp;', '&');
  assert.doesNotMatch(url, oldServices, `${file}: old service URL ${url}`);

  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) {
    assert.ok(isAnchor && externalLinks.has(url), `${file}: unexpected external URL ${url}`);
    return;
  }
  if (url.startsWith('#')) {
    assert.ok(isAnchor && ids.has(url.slice(1)), `${file}: unknown fragment ${url}`);
    return;
  }

  const path = url.split(/[?#]/)[0];
  assert.ok(path, `${file}: empty URL target ${url}`);
  if (isAnchor) {
    assert.equal(url, `${basePath}/`, `${file}: unexpected internal link ${url}`);
    return;
  }
  assert.ok(!path.startsWith('/') || path.startsWith(`${basePath}/`), `${file}: incorrect base path ${url}`);
  const target = path.startsWith('/') ? join(output, path.slice(basePath.length)) : resolve(dirname(file), path);
  assert.ok(target.startsWith(`${output}/`) && existsSync(target), `${file}: missing local file ${url}`);
}

const files = readdirSync(output, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath ?? entry.path, entry.name));

for (const page of requiredPages) assert.ok(existsSync(join(output, page)), `missing ${page}`);
for (const file of files.filter((path) => path.endsWith('.html'))) {
  const page = relative(output, file);
  assert.ok(allowedPages.has(page), `unexpected route ${page}`);
  const markup = readFileSync(file, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (script) =>
    script.slice(0, script.indexOf('>') + 1));
  assert.match(markup, /<html lang="en">/);
  assert.doesNotMatch(markup, bannedControls);
  for (const text of noticeText) assert.ok(markup.includes(text), `${page}: missing ${text}`);
  const ids = new Set(Array.from(markup.matchAll(/\bid="([^"]+)"/g), ([, id]) => id));

  for (const tag of markup.matchAll(/<([a-z][a-z0-9-]*)\b[^>]*>/gi)) {
    if (tag[1] === 'button') {
      assert.match(tag[0], /\btype="button"/, `${page}: unexpected submit control`);
      assert.match(tag[0], /\bdata-ui-control="(?:navigation|carousel)"/, `${page}: unexpected interactive control`);
    }
    for (const [, attribute, url] of tag[0].matchAll(/\s(src|href|srcset|poster|action)="([^"]+)"/gi)) {
      const candidates = attribute.toLowerCase() === 'srcset'
        ? url.split(',').map((item) => item.trim().split(/\s+/)[0])
        : [url];
      for (const candidate of candidates) {
        checkUrl(candidate, file, ids, tag[1] === 'a' && attribute === 'href');
      }
    }
  }

  if (page === 'index.html') {
    const sectionIds = ['hero-title', 'features-title', 'chains-title', 'mechanisms-title', 'partners-title'];
    for (const id of sectionIds) assert.ok(ids.has(id), `home: missing ${id}`);
    for (const { title } of [content.mechanisms.cross, content.mechanisms.liquidity, ...content.features.items]) {
      assert.ok(markup.includes(title), `home: missing ${title}`);
    }
    for (const { name } of [...content.chains.items, ...content.partners.items]) {
      assert.ok(markup.includes(name), `home: missing ${name}`);
    }
    for (const url of externalLinks) assert.ok(markup.includes(`href="${url}"`), `home: missing ${url}`);
  } else {
    assert.match(markup, /Return to the eBridge website/);
  }
}

for (const file of files.filter((path) => /\.(?:html|js|css|txt)$/.test(path))) {
  assert.doesNotMatch(readFileSync(file, 'utf8'), oldServices, `${file}: legacy service URL in export`);
}

for (const file of files.filter((path) => path.endsWith('.css'))) {
  const css = readFileSync(file, 'utf8');
  assert.doesNotMatch(css, /@import\s+(?!url\()/i);
  for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) checkUrl(url, file, new Set());
}

assert.ok(existsSync(join(output, '.nojekyll')), 'missing .nojekyll');
assert.ok(!existsSync(join(output, 'api')), 'unexpected exported API');
console.log(`Verified English homepage, 404, restored content and ${externalLinks.size} external links (base path: ${basePath || '/'})`);
