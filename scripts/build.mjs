// Monta www/: copia web/ e junta src/native.js com os plugins do Capacitor.
import { build } from 'esbuild';
import { cp, rm, readFile, writeFile } from 'node:fs/promises';

await rm('www', { recursive: true, force: true });
await cp('web', 'www', { recursive: true });
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', target: 'safari16', outfile: 'www/native.js', logLevel: 'warning' });

// native.js precisa rodar antes do script da página
const page = await readFile('www/index.html', 'utf8');
if (!page.includes('</head>')) throw new Error('web/index.html sem </head>');
await writeFile('www/index.html', page.replace('</head>', '<script src="native.js"></script></head>'));
console.log('www/ pronto');
