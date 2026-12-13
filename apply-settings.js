// Copies the shop settings (prices, delivery fees, WhatsApp number) from the <script id="elora-settings">
// block in index.html into the static text of every page: index.html, the policy pages, 404.html and
// Google's product data (JSON-LD). Also writes functions/api/_settings.js and functions/api/_city.js,
// which the order-saving code uses to check totals and the delivery fee. Run by build.bat / build.sh. Needs Node.js.
const fs = require('fs');
const vm = require('vm');

const index = fs.readFileSync('index.html', 'utf8');
const block = index.match(/<script id="elora-settings">([\s\S]*?)<\/script>/);
if (!block) { console.error('Could not find <script id="elora-settings"> in index.html. Nothing changed.'); process.exit(1); }

const sandbox = { window: {} };
try { vm.runInNewContext(block[1], sandbox); }
catch (e) { console.error('The shop settings have a typo and could not be read: ' + e.message + '\nNothing changed.'); process.exit(1); }
const S = sandbox.window.ELORA_SETTINGS, value = sandbox.window.eloraValue;

for (const k of ['oilPrice', 'creamPrice', 'bundleDiscount', 'deliveryTwinCities', 'deliveryNationwide']) {
    if (!Number.isFinite(S[k]) || S[k] < 0) { console.error('Setting "' + k + '" must be a number. Nothing changed.'); process.exit(1); }
}
const wa = String(S.whatsapp).replace(/\D/g, '');
if (wa.length < 10) { console.error('Setting "whatsapp" must be the full number with country code, e.g. 923332952456. Nothing changed.'); process.exit(1); }

const files = ['index.html', 'privacy.html', 'terms.html', 'returns.html', '404.html'].filter(f => fs.existsSync(f));
for (const file of files) {
    let html = fs.readFileSync(file, 'utf8');
    const before = html;

    // <tag data-elora="price:oil" ...>Rs. 1,850</tag>  ->  new text
    html = html.replace(/(<(\w+)\b[^>]*\sdata-elora="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
        (m, open, tag, key, text, close) => open + value(key) + close);

    // Every WhatsApp link
    html = html.replace(/https:\/\/wa\.me\/\d+/g, 'https://wa.me/' + wa);

    // Google product data
    const ld = { 'elora-hair-oil-200ml': 'oil', 'elora-brightening-cream-20g': 'cream', 'elora-complete-set': 'bundle' };
    for (const [sku, key] of Object.entries(ld)) {
        html = html.replace(new RegExp('("sku": "' + sku + '"[\\s\\S]*?"price": ")[^"]*(")'), (m, a, b) => a + value('value:' + key) + b);
    }

    if (html !== before) { fs.writeFileSync(file, html); console.log('Updated ' + file); }
    else console.log('No change needed in ' + file);
}

// Prices and fees for the order-saving code (functions/api/order.js), so it checks totals against the same numbers
const serverSettings = {
    oilPrice: S.oilPrice, creamPrice: S.creamPrice, bundleDiscount: S.bundleDiscount,
    deliveryTwinCities: S.deliveryTwinCities, deliveryNationwide: S.deliveryNationwide
};
const settingsFile = 'functions/api/_settings.js';
const settingsJs = '// Written by apply-settings.js from the SHOP SETTINGS block in index.html. Don\'t edit by hand:\n'
    + '// change the settings in index.html and run build.bat instead.\n'
    + 'export default ' + JSON.stringify(serverSettings) + ';\n';
fs.mkdirSync('functions/api', { recursive: true });
const oldSettings = fs.existsSync(settingsFile) ? fs.readFileSync(settingsFile, 'utf8') : '';
if (oldSettings !== settingsJs) { fs.writeFileSync(settingsFile, settingsJs); console.log('Updated ' + settingsFile); }
else console.log('No change needed in ' + settingsFile);

// The Islamabad / Rawalpindi city matching, copied from index.html so the server decides the delivery fee
// exactly the way the page does
const cityFile = 'functions/api/_city.js';
const pageCode = fs.readFileSync('index.html', 'utf8');
const cityStart = pageCode.indexOf('function editDistance(');
const cityEnd = pageCode.indexOf('function getDeliveryInfo(');
if (cityStart < 0 || cityEnd < cityStart) {
    console.log('WARNING: could not find the city matching code in index.html, so ' + cityFile + ' was left as it was');
} else {
    const cityJs = '// Written by apply-settings.js from the city matching code in index.html. Don\'t edit by hand.\n'
        + pageCode.slice(cityStart, cityEnd).trim().replace(/^ {8}/gm, '') + '\n\nexport { isTwinCitiesMatch };\n';
    const oldCity = fs.existsSync(cityFile) ? fs.readFileSync(cityFile, 'utf8') : '';
    if (oldCity !== cityJs) { fs.writeFileSync(cityFile, cityJs); console.log('Updated ' + cityFile); }
    else console.log('No change needed in ' + cityFile);
}
