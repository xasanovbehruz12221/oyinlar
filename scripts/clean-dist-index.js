import { readFile, writeFile } from 'node:fs/promises'

const file = new URL('../dist/index.html', import.meta.url)
let html = await readFile(file, 'utf8')

html = html.replace(
  /\n {4}<script>\s*if \(window\.location\.protocol === 'http:' && window\.location\.port !== '5173'\) \{\s*window\.location\.replace\('\.\/dist\/index\.html'\);\s*\}\s*<\/script>\s*/,
  '\n',
)

await writeFile(file, html)
