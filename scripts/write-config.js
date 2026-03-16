const fs = require('fs');
const path = require('path');

const apiBase = process.env.VERCEL_API_BASE || process.env.API_BASE || '/api';
const configPath = path.join(__dirname, '..', 'front end', 'config.js');

const contents = `window.__APP_CONFIG__ = {\n    apiBase: ${JSON.stringify(apiBase)}\n};\n`;

fs.writeFileSync(configPath, contents, 'utf8');
console.log(`Wrote front end/config.js with apiBase=${apiBase}`);
