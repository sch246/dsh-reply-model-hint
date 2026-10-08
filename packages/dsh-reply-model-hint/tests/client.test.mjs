/** Built browser contribution: recorded metadata, empty replies and disposal. */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

test('the pill uses the closing reply metadata and unregisters its browser effects', t => {
  assert.ok(isAbsolute(process.env.DSH_CHECKOUT ?? ''), 'Set DSH_CHECKOUT to the built integration checkout')
  const host = createRequire(join(process.env.DSH_CHECKOUT, 'package.json'))
  const local = createRequire(new URL('../package.json', import.meta.url))
  const { JSDOM } = host('jsdom')
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>')
  t.after(() => dom.window.close())
  const registrations = []
  runInNewContext(readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load: entry => registrations.push(entry) } },
    document: dom.window.document,
  })
  assert.equal(registrations.length, 1)
  const plugin = registrations[0].factory(local)
  const React = local('react')
  const renderer = createRequire(join(process.env.DSH_CHECKOUT, 'packages/client/ui-renderer/package.json'))
  const { renderToStaticMarkup } = renderer('react-dom/server')
  let dispose, component, removed = 0
  plugin.apply({
    effect: fn => { dispose = fn() },
    slots: {
      inject: (name, fn) => { assert.equal(name, 'conversation.chat.turn-stats'); return fn() },
      register: (options, view) => {
        assert.equal(options.id, 'reply-model')
        component = view
        return () => { removed += 1 }
      },
    },
  })
  const html = renderToStaticMarkup(React.createElement(component, {
    closing: { providerMetadata: { provider: 'reply-provider', model: 'reply-model' } },
  }))
  assert.match(html, /reply-provider · reply-model/)
  assert.match(html, />reply-model<\/span>/)
  assert.equal(renderToStaticMarkup(React.createElement(component, { closing: {} })), '')
  assert.equal(dom.window.document.querySelectorAll('style[data-plugin-css]').length, 1)
  dispose()
  assert.equal(removed, 1)
  assert.equal(dom.window.document.querySelectorAll('style[data-plugin-css]').length, 0)
})
