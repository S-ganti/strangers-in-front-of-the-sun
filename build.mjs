import { build } from 'esbuild'
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: ['es2022', 'safari16'], outfile: 'docs/app.js', metafile: true, legalComments: 'linked', loader: { '.json': 'json' } })
console.log('docs/app.js', (r.metafile.outputs['docs/app.js'].bytes / 1024).toFixed(0), 'KB')
