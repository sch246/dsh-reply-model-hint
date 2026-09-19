/** Profile membership follows dependency, lock importer and Bundle records. */
import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

function fixture(t, { staleBundle = false, residualLink = false, brokenLink = false, browserArtifact = false } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'reply-hint-installer-'))
  let residual
  t.after(() => {
    if (residual !== undefined) unlinkSync(residual)
    rmSync(root, { recursive: true, force: true })
  })
  const checkout = path.join(root, 'host')
  const home = path.join(root, 'home')
  const pkg = path.join(root, 'packages/dsh-reply-model-hint')
  const profile = path.join(home, 'profiles/web')
  for (const directory of [path.join(root, 'scripts'), path.join(checkout, 'apps/cli/lib'), path.join(checkout, 'packages'), profile, pkg]) mkdirSync(directory, { recursive: true })
  copyFileSync(new URL('../../../scripts/profile.mjs', import.meta.url), path.join(root, 'scripts/profile.mjs'))
  writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({
    name: '@dsh-external/dsh-reply-model-hint',
    exports: { './client': { default: './lib/client.js' } },
  }))
  if (browserArtifact) {
    mkdirSync(path.join(pkg, 'lib'))
    writeFileSync(path.join(pkg, 'lib/client.js'), '')
  }
  writeFileSync(path.join(checkout, 'apps/cli/lib/bin.js'), 'console.log("fixture-cli-completed")\n')
  if (residualLink) {
    const directory = path.join(profile, 'node_modules/@dsh-external')
    mkdirSync(directory, { recursive: true })
    const link = path.join(directory, 'dsh-reply-model-hint')
    symlinkSync(brokenLink ? path.join(root, 'missing') : pkg, link, process.platform === 'win32' ? 'junction' : 'dir')
    residual = link
  }
  if (staleBundle) writeFileSync(path.join(profile, 'package.json'), JSON.stringify({ dsh: { profile: { bundles: ['@dsh-external/dsh-reply-model-hint'] } } }))
  return (operation = 'remove', flag = '--remove') => {
    const result = spawnSync(process.execPath, [path.join(root, 'scripts/profile.mjs'), operation, flag], {
      encoding: 'utf8', timeout: 30_000,
      env: { ...process.env, DSH_CHECKOUT: checkout, DSH_HOME: home, DSH_PROFILE: 'web' },
    })
    assert.ifError(result.error)
    assert.equal(result.signal, null)
    return result
  }
}

test('setup refuses a missing browser artifact before invoking the CLI', t => {
  const result = fixture(t)('setup', '--install')
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Build the plugin browser bundle/)
  assert.doesNotMatch(result.stdout, /fixture-cli-completed/)
})

test('setup rejects absent installation records after a successful CLI exit', t => {
  const result = fixture(t, { browserArtifact: true })('setup', '--install')
  assert.equal(result.status, 1)
  assert.match(result.stdout, /fixture-cli-completed/)
  assert.match(result.stderr, /Profile dependency, lockfile, resolution and Bundle do not agree/)
})

test('removal rejects a stale Bundle after a successful CLI exit', t => {
  const result = fixture(t, { staleBundle: true })()
  assert.equal(result.status, 1)
  assert.match(result.stdout, /fixture-cli-completed/)
  assert.match(result.stderr, /Removed plugin has inconsistent/)
})

test('removal accepts absent membership records', t => {
  const result = fixture(t)()
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /"status": "absent"/)
})

for (const brokenLink of [false, true]) {
  test(`removal reports an unreferenced ${brokenLink ? 'broken' : 'resolvable'} link`, t => {
    const result = fixture(t, { residualLink: true, brokenLink })()
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /"status": "absent"/)
    assert.match(result.stdout, /"residualEntry": true/)
    assert.match(result.stdout, brokenLink ? /unreferenced broken node_modules entry remains/ : /unreferenced node_modules entry remains resolvable/)
  })
}
