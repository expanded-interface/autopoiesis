import * as esbuild from 'esbuild';
await esbuild.build({
  entryPoints: ['src/main.js'], bundle: true, splitting: true, format: 'esm', outdir: 'dist/js',
  minify: true, sourcemap: false, target: ['chrome110'], logLevel: 'warning',
  alias: {'@pmndrs/msdfonts/inter': './src/font-outfit.js'},
  external: ['@google/genai','openai','@mediapipe/tasks-vision','@mediapipe/tasks-audio','@sparkjsdev/spark','@sparkjsdev/radix','three-mesh-bvh','@litertjs/core','three-pathfinding','ws'],
});
console.log('built');
