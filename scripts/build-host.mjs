/** Build the selected ui-chat adaptation and its required declaration inputs. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'

const checkout = process.env.DSH_CHECKOUT
if (!checkout || !isAbsolute(checkout)) throw new Error('Set an absolute DSH_CHECKOUT')
const tsc = join(checkout, 'node_modules/typescript/bin/tsc')
function run(args, cwd = checkout) {
  const result = spawnSync(process.execPath, args, { cwd, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
run([tsc, '-b', 'packages/typert/generator', 'packages/api/remotes/tsconfig.host.json'])
const { WorkspaceTypertGenerator } = await import(pathToFileURL(join(checkout, 'packages/typert/generator/lib/types/index.js')))
const generator = new WorkspaceTypertGenerator(checkout)
const assembly = readFileSync(join(checkout, 'packages/api/remotes/src/client/index.ts'), 'utf8')
const names = [...new Set([...assembly.matchAll(/from ['"](@deepseek-ai\/[^'"]+)\/remote['"]/g)].map(match => match[1]))]
for (const artifact of generator.generate(names, ['host'])) {
  const output = join(checkout, artifact.packageRoot, 'lib')
  mkdirSync(output, { recursive: true })
  writeFileSync(join(output, 'typert.host.js'), artifact.js)
  writeFileSync(join(output, 'typert.host.d.ts'), artifact.dts)
  if (artifact.remote) {
    writeFileSync(join(output, 'typert.remote-client.js'), artifact.remote.js)
    writeFileSync(join(output, 'typert.remote-client.d.ts'), artifact.remote.dts)
    writeFileSync(join(output, 'typert.remote-client.d.ts.map'), artifact.remote.dtsMap)
  }
}
run([tsc, '-b', 'packages/client/ui-chat'])
run([join(checkout, 'node_modules/tsdown/dist/run.mjs')], join(checkout, 'packages/client/ui-chat'))
console.log('build-host: complete')
