import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { timelineData } from '../content/bitcoin-history'
import HistoryArticleLink from '../components/HistoryArticleLink'
import Markdown from '../components/Markdown'
import { normalizeSearch } from '../lib/normalize-search'

function render(children: string, withContents = true) {
  const props = { children, withContents }
  return renderToStaticMarkup(createElement(Markdown, props))
}

test('contents use article headings only, preserving linked headings and repeated titles', () => {
  const html = render(
    [
      '導入',
      '## [最初の項目](https://example.org)',
      '### 小見出し',
      '~~~text\n## コード例\n~~~',
      '## 同名の見出し',
      '## 同名の見出し',
    ].join('\n\n')
  )
  const nav = html.match(/<nav [\s\S]*?<\/nav>/)?.[0] ?? ''
  assert.deepEqual(
    [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]),
    ['#section-1', '#section-2', '#section-3']
  )
  assert.ok(nav.includes('最初の項目'))
  assert.doesNotMatch(nav, /example.org|小見出し|コード例/)
  assert.match(html, /<h2 id="section-1"[^>]*><a href="https:\/\/example.org"/)
  assert.match(html, /<h2 id="section-3"/)
})

test('short articles and non-article Markdown have no generated contents', () => {
  assert.doesNotMatch(render('## A\n\n## B'), /<details/)
  assert.doesNotMatch(render('## A\n\n## B\n\n## C', false), /<details/)
})

test('tags and glossary search accept kana variants, spacing and full-width letters', () => {
  assert.equal(normalizeSearch('ﾏｲﾆﾝｸﾞ'), normalizeSearch('まいにんぐ'))
  assert.equal(normalizeSearch('Ｓｔｒａｔｕｍ　Ｖ２'), normalizeSearch('stratum-v2'))
})

test('history and calendar links open the dedicated article at its beginning', () => {
  for (const { events } of timelineData) {
    for (const { title, relatedPostSlug: slug } of events) {
      const link = renderToStaticMarkup(createElement(HistoryArticleLink, { slug, title }))
      if (slug) {
        assert.match(slug, /^[a-z0-9-]+$/)
        assert.ok(link.includes(`href="/blog/${slug}"`), title)
      } else {
        assert.equal(link, '')
      }
    }
  }
})

test('unpublished articles have no link on the timeline or calendar', () => {
  const props = { slug: 'unpublished-history-fixture', title: '記念日' }
  assert.equal(renderToStaticMarkup(createElement(HistoryArticleLink, props)), '')
})
