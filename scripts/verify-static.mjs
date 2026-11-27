import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const output = resolve('out');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const pages = ['index.html', '404.html'];
const required = [
  'eBridge services suspended',
  'Due to a security incident and ongoing security risks',
  'Do not initiate any cross-chain transfers',
  'eBridge 服务已暂停',
  '因安全事件及持续安全风险',
  '请勿继续发起跨链转账',
];

function verifyUrl(url, file) {
  const path = url.split(/[?#]/)[0];
  assert.doesNotMatch(path, /^(?:[a-z]+:|\/\/)/i, `${file}: external URL ${url}`);
  if (!path) return;
  assert.ok(!path.startsWith('/') || path.startsWith(`${basePath}/`), `${file}: incorrect base path ${url}`);
  const target = path.startsWith('/') ? join(output, path.slice(basePath.length)) : resolve(dirname(file), path);
  assert.ok(target.startsWith(`${output}/`) && existsSync(target), `${file}: missing local file ${url}`);
}

const files = readdirSync(output, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath ?? entry.path, entry.name));
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const allowed = [...pages, '404/index.html'];
for (const page of pages) assert.ok(existsSync(join(output, page)), `missing ${page}`);

for (const file of htmlFiles) {
  assert.ok(allowed.includes(relative(output, file)), `unexpected exported page ${file}`);
  const html = readFileSync(file, 'utf8');
  for (const message of required) assert.ok(html.includes(message), `${file}: missing ${message}`);
  assert.doesNotMatch(html, /<(?:a|form|button|input|select|textarea)\b|Launch App|Start Bridging|app\.ebridge\.exchange|cms\.ebridge\.exchange/i);
  for (const [, url] of html.matchAll(/(?:src|href)="([^"#]+)"/g)) verifyUrl(url, file);
  for (const [, sourceSet] of html.matchAll(/srcSet="([^"]+)"/gi)) {
    for (const item of sourceSet.split(',')) verifyUrl(item.trim().split(/\s+/)[0], file);
  }
}

for (const file of files.filter((file) => file.endsWith('.css'))) {
  const css = readFileSync(file, 'utf8');
  for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) verifyUrl(url, file);
}

for (const asset of ['logo.png', 'footer-logo.png', 'hero-background.png', 'favicon.png']) {
  assert.ok(existsSync(join(output, 'brand', asset)), `missing ${asset}`);
}
for (const font of ['Poppins-Regular.ttf', 'Poppins-Medium.ttf', 'Poppins-Bold.ttf']) {
  assert.ok(existsSync(join(output, 'font', font)), `missing ${font}`);
}
assert.ok(existsSync(join(output, '.nojekyll')), 'missing .nojekyll');
assert.ok(!existsSync(join(output, 'api')), 'unexpected exported API');
console.log(`Verified home, 404, local assets, no bridge entries (base path: ${basePath || '/'})`);
