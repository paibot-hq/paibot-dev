import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import rules from './redirect-rules.json' with { type: 'json' };

const origin = 'https://paibot.app';
const legacyHost = '(http.host eq "paibot.dev")';
const safeMethods = '(http.request.method in {"GET" "HEAD"})';
const pathField = 'http.request.uri.path';
const language = `substring(${pathField}, 0, 3)`;

function checkRule(ref, paths, target) {
  const rule = rules.find(candidate => candidate.ref === ref);
  assert.ok(rule, ref);
  const prefix = `${legacyHost} and ${safeMethods} and (${pathField} in {`;
  assert.ok(rule.expression.startsWith(prefix) && rule.expression.endsWith('})'), ref);
  const selectedPaths = rule.expression.slice(prefix.length, -2);
  const entries = Array.from(selectedPaths.matchAll(/"[^"]+"/g), match => JSON.parse(match[0]));
  assert.deepEqual(entries.sort(), [...paths].sort(), ref);
  assert.equal(rule.expression.length <= 4096, true);
  assert.equal(rule.action, 'redirect', ref);
  assert.deepEqual(rule.action_parameters.from_value, {
    target_url: target,
    status_code: 301,
    preserve_query_string: true,
  }, ref);
}

function dynamic(...argumentsForTarget) {
  return { expression: `concat("${origin}", ${argumentsForTarget.join(', ')})` };
}

function fixturePaths(sections, slashes = false) {
  return ['ja', 'en'].flatMap(locale =>
    sections.flatMap(section => (slashes ? ['', '/'] : ['']).map(slash => `/${locale}/${section}${slash}`)));
}

test('known pages have localized permanent redirects with query strings', () => {
  checkRule('legacy_root', ['/'], { value: `${origin}/articles` });
  checkRule('legacy_locale_root', ['/ja', '/ja/', '/en', '/en/'], dynamic(language, '"/articles/"'));
  checkRule('legacy_tools', fixturePaths(['tools'], true), dynamic(language, '"/tools"'));
  checkRule('legacy_search', fixturePaths(['search.json']), dynamic(language, '"/articles/search.json"'));
  const categories = ['frontend', 'backend', 'infra', 'practice', 'cs', 'ai'];
  checkRule(
    'legacy_article_sections',
    fixturePaths(['guides', 'saved', 'about', ...categories.map(id => `category/${id}`)], true),
    dynamic(language, '"/articles/"', `trim_end(substring(${pathField}, 4), "/")`, '"/"'),
  );
  checkRule('legacy_sitemaps', ['/sitemap-0.xml', '/sitemap-index.xml', '/sitemap.xml'], { value: `${origin}/sitemap.xml` });
});

test('the rules include all published article URLs and cover assets', () => {
  const articles = ['ja', 'en'].flatMap(locale => {
    const folder = new URL(`../src/content/articles/${locale}/`, import.meta.url);
    return readdirSync(folder).filter(file => file.endsWith('.md')).map(file => `/${locale}/articles/${file.slice(0, -3)}/`);
  });
  const covers = readdirSync(new URL('../public/images/articles/', import.meta.url))
    .filter(file => file.endsWith('.jpg')).map(file => `/images/articles/${file}`);
  const pages = [...articles, '/ja/articles/', '/en/articles/'];
  checkRule('legacy_article_pages_assets', [...pages, ...covers, '/ads.txt', '/icon.svg', '/robots.txt'], dynamic(pathField));
  checkRule('legacy_article_slash', pages.map(path => path.slice(0, -1)), dynamic(pathField, '"/"'));
});

test('the unmatched rule comes last and redirects without forwarding query data', () => {
  assert.equal(rules.length, 9);
  assert.deepEqual(rules.at(-1), {
    ref: 'legacy_unmatched',
    description: 'Unmatched legacy URLs',
    expression: legacyHost,
    action: 'redirect',
    action_parameters: {
      from_value: {
        target_url: { value: `${origin}/ja/404` },
        status_code: 302,
        preserve_query_string: false,
      },
    },
  });
});
