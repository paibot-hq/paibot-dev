import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from './redirect.mjs';
import paths from './redirect-paths.json' with { type: 'json' };

test('redirects old URLs to the matching canonical app URL', async () => {
  const routes = {
    '/': '/articles',
    '/ja': '/ja/articles/',
    '/en/': '/en/articles/',
    '/ja/articles': '/ja/articles/',
    '/en/guides/': '/en/articles/guides/',
    '/ja/category/ai/': '/ja/articles/category/ai/',
    '/ja/search.json': '/ja/articles/search.json',
    '/en/about/': '/en/articles/about/',
    '/en/saved/': '/en/articles/saved/',
    '/ja/tools/': '/ja/tools',
    '/sitemap-index.xml': '/sitemap.xml',
    ...Object.fromEntries(paths.map(path => [path, path])),
  };
  for (const [from, to] of Object.entries(routes)) {
    const response = await worker.fetch(new Request(`https://paibot.dev${from}?ref=%2F%26`));
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get('Location'), `https://paibot.app${to}?ref=%2F%26`, from);
  }
});

test('leaves unknown URLs unavailable and only redirects safe methods', async () => {
  for (const path of ['/ja/articles/no-such-article/', '/en/category/invalid/', '/zh/', '/ja//evil.test/']) {
    assert.equal((await worker.fetch(new Request(`https://paibot.dev${path}`))).status, 404);
  }
  assert.equal((await worker.fetch(new Request('https://paibot.dev/ja/', { method: 'HEAD' }))).status, 301);
  assert.equal((await worker.fetch(new Request('https://paibot.dev/ja/', { method: 'POST' }))).status, 405);
});
