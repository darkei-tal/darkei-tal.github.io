// Builds request.html (the separate equipment-request form page) from index.html.
// Run after every change to index.html:  node tools/make-request-page.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let h = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const must = (cond, msg) => { if (!cond) { console.error('make-request-page: ' + msg); process.exit(1); } };

must(h.includes('<body>'), '<body> tag not found');
h = h.replace('<body>', '<body class="reqpage">');

h = h.replace(/<title>[^<]*<\/title>/, '<title>בקשת ציוד לכיתה – דרכי טל</title>');
h = h.replace(/(<link rel="canonical" href="[^"]*?)\/?"/, '$1/request.html"');

// Nav links point back to sections on the main page.
const navStart = h.indexOf('<nav>');
const navEnd = h.indexOf('</nav>', navStart);
must(navStart > 0 && navEnd > navStart, 'nav not found');
const nav = h.slice(navStart, navEnd).replace(/href="#/g, 'href="./#');
h = h.slice(0, navStart) + nav + h.slice(navEnd);

// Footer and in-page links to other sections also go back to the main page.
for (const id of ['tal', 'mission', 'how', 'donate', 'help', 'educators', 'kit', 'generator', 'contact', 'faq', 'top']) {
  h = h.split(`href="#${id}"`).join(`href="./#${id}"`);
}

fs.writeFileSync(path.join(root, 'request.html'), h);
console.log('request.html written');
