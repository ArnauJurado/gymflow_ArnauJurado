// Genera src/tokens.css a partir de docs/disseny/tokens.json. No editis tokens.css a mà.
import { readFileSync, writeFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('../../gymflow/docs/disseny/tokens.json', import.meta.url), 'utf8'));
const kebab = (nom) => nom.replace(/[A-Z]/g, (lletra) => '-' + lletra.toLowerCase());
const linies = Object.entries(tokens.color).map(([nom, valor]) => `  --color-${kebab(nom)}: ${valor};`);

const css = `/* Generat per scripts/tokens-css.mjs. No l'editis a mà: canvia el tokens.json. */\n@theme {\n${linies.join('\n')}\n}\n`;
writeFileSync(new URL('../src/tokens.css', import.meta.url), css);
console.log(`tokens.css generat amb ${linies.length} colors`);