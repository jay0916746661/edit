const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);

if (!html.includes('id="generateBtn"')) {
  throw new Error('Missing automatic edit button.');
}

if (!html.includes('id="subtitleList"')) {
  throw new Error('Missing subtitle editor.');
}

for (const script of scripts) {
  new Function(script);
}

console.log(`Checked ${scripts.length} script block(s) in ${path.basename(htmlPath)}.`);
