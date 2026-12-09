// Copies tailwind.min.css into index.html, replacing the contents of <style id="tailwind">...</style>.
// Run by build.bat / build.sh after Tailwind has built the CSS. Needs Node.js (already required for Tailwind).
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('tailwind.min.css', 'utf8').trim();
const pattern = /(<style id="tailwind">)[\s\S]*?(<\/style>)/;
if (!pattern.test(html)) { console.error('Could not find <style id="tailwind"> in index.html. Nothing changed.'); process.exit(1); }
if (css.includes('</style')) { console.error('The CSS contains "</style" and cannot be inlined safely. Nothing changed.'); process.exit(1); }
fs.writeFileSync('index.html', html.replace(pattern, (m, open, close) => open + css + close));
console.log('Inlined ' + Math.round(css.length / 1024) + ' KB of CSS into index.html');
