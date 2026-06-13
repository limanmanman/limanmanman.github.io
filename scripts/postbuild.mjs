import { copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const docsDir = join(process.cwd(), 'docs')

copyFileSync(join(docsDir, 'index.html'), join(docsDir, '404.html'))
writeFileSync(join(docsDir, '.nojekyll'), '')

console.log('Post-build: created docs/404.html and docs/.nojekyll for GitHub Pages')
