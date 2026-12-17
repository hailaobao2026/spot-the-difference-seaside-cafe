// Seaside Café Spot the Difference — entrypoint.
// Running `node main.ts` writes the playable game to out/index.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(root, 'index.html'), 'utf8');

mkdirSync(join(root, 'out'), { recursive: true });
writeFileSync(join(root, 'out', 'index.html'), html);
console.log('Wrote out/index.html — open it in a browser to play Seaside Café Spot the Difference.');
