// Empaqueta la app en docs/ (carpeta que publica GitHub Pages).
import * as esbuild from 'esbuild';
import {cpSync, rmSync} from 'node:fs';
rmSync('docs', {recursive: true, force: true});
cpSync('public', 'docs', {recursive: true});
await esbuild.build({
  entryPoints: ['src/main.js'], bundle: true, splitting: true, format: 'esm', outdir: 'docs/js',
  minify: true, target: ['chrome110'], logLevel: 'warning',
  alias: {'@pmndrs/msdfonts/inter': './src/font-outfit.js'},
  external: ['@google/genai', 'openai', '@mediapipe/tasks-vision', '@mediapipe/tasks-audio', '@sparkjsdev/spark', '@sparkjsdev/radix', 'three-mesh-bvh', '@litertjs/core', 'three-pathfinding', 'ws'],
});
console.log('docs/ listo');
