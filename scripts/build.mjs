/** Build this repository's plugin with local tools and explicit Host declarations. */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = fileURLToPath(new URL('../', import.meta.url))
const packageDir = path.join(root, 'packages', 'dsh-reply-model-hint')
const manifest = JSON.parse(fs.readFileSync(path.join(packageDir, 'package.json'), 'utf8'))
const check = process.argv[2] === '--check'
if (process.argv.length > 3 || (process.argv[2] !== undefined && !check)) throw new Error('Usage: node scripts/build.mjs [--check]')
const checkout = process.env.DSH_CHECKOUT
if (!checkout || !path.isAbsolute(checkout) || !fs.existsSync(path.join(checkout, 'packages'))) {
  throw new Error('Set DSH_CHECKOUT to an absolute Harness checkout with prepared Host declarations')
}
for (const file of manifest.files) {
  if (!file.startsWith('lib') && !fs.existsSync(path.join(packageDir, file))) throw new Error(`Missing package input: ${file}`)
}
if (!fs.existsSync(path.join(packageDir, 'tsconfig.json'))) {
  console.log(`${manifest.name}: Bundle and patch inputs verified; no compiled runtime`)
  process.exit(0)
}

function link(name, target, parent = path.join(root, 'node_modules')) {
  if (!fs.existsSync(target)) throw new Error(`Missing build dependency: ${target}`)
  const destination = path.join(parent, name)
  fs.mkdirSync(path.dirname(destination), { recursive: true })
  let current
  try { current = fs.lstatSync(destination) } catch (error) { if (error.code !== 'ENOENT') throw error }
  if (current) {
    if (!current.isSymbolicLink()) throw new Error(`Refusing to replace non-symlink dependency: ${destination}`)
    if (fs.existsSync(destination) && fs.realpathSync(destination) === fs.realpathSync(target)) return
    fs.unlinkSync(destination)
  }
  fs.symlinkSync(target, destination, process.platform === 'win32' ? 'junction' : 'dir')
}
const dependencies = path.join(root, 'node_modules')
if (fs.lstatSync(dependencies, { throwIfNoEntry: false })?.isSymbolicLink()) throw new Error('node_modules must be a local directory')
const inputs = {
  '@deepseek-ai/cordis': 'vendor/cordis',
  '@deepseek-ai/dsh-client-ui-chat': 'packages/client/ui-chat',
  '@deepseek-ai/dsh-client-ui-conversation': 'packages/client/ui-conversation',
  '@deepseek-ai/dsh-client-ui-renderer': 'packages/client/ui-renderer',
  '@deepseek-ai/dsh-client-ui-slots': 'packages/client/ui-slots',
  '@types/node': 'node_modules/@types/node',
  '@types/react': 'packages/client/ui-chat/node_modules/@types/react',
  react: 'packages/client/ui-chat/node_modules/react',
}
for (const [name, relative] of Object.entries(inputs)) link(name, path.join(checkout, relative))
const toolRoot = process.env.DSH_BUILD_TOOLS ?? dependencies
function tool(name, version, entry) {
  const directory = path.join(toolRoot, name)
  const actual = JSON.parse(fs.readFileSync(path.join(directory, 'package.json'), 'utf8')).version
  if (actual !== version) throw new Error(`${name}: expected ${version}, found ${actual}`)
  if (toolRoot !== dependencies) link(name, directory)
  return path.join(directory, entry)
}
const compiler = tool('typescript', '5.9.3', 'bin/tsc')
const bundler = tool('tsdown', '0.22.14', 'dist/run.mjs')
function run(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: packageDir, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
run(compiler, ['-p', 'tsconfig.json', ...(check ? ['--noEmit'] : [])])
run(compiler, ['-p', 'tsconfig.client.json', ...(check ? ['--noEmit'] : ['--emitDeclarationOnly'])])
if (!check) run(bundler, ['--config', 'tsdown.config.ts'])
console.log(`${manifest.name}: ${check ? 'typecheck' : 'build'} complete`)
