// Saves each checkout to the Cloudflare D1 database (binding name: DB) before the customer's
// WhatsApp message is sent. The website opens WhatsApp straight away and calls this in the
// background, so a failure here never stops an order.
//
// Bot check: if the secret TURNSTILE_SECRET is set, each order is checked. Orders that fail the
// check (for example when an ad blocker stops the check from loading) are still saved, marked
// verified = 0, so no real order is lost. At most 200 unverified orders are saved per day.
//
// Totals and the delivery fee are checked against the shop settings and city rules (functions/api/_settings.js
// and _city.js, both written by the build). A mismatch is saved with a note rather than refused.

import SHOP from './_settings.js';
import { isTwinCitiesMatch } from './_city.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '');
const qty = v => (Number.isInteger(v) && v >= 0 && v <= 99 ? v : null);
const money = v => (Number.isInteger(v) && v >= 0 && v <= 10000000 ? v : null);
const MAX_UNVERIFIED_PER_DAY = 200;

function pakistanTime(d) {
    // e.g. "2026-12-13 21:05" in Pakistan time, easier to read in the dashboard than UTC
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(d).map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

async function passesTurnstile(token, secret, ip) {
    if (!token) return false;
    try {
        const form = new FormData();
        form.append('secret', secret);
        form.append('response', token);
        if (ip) form.append('remoteip', ip);
        const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
        const out = await r.json();
        return out.success === true;
    } catch (e) {
        return false;
    }
}

// Recomputes the order from the shop settings and describes any difference from what the page sent
function checkTotals(o) {
    const subtotal = o.oil * SHOP.oilPrice + o.cream * SHOP.creamPrice;
    const discount = Math.min(o.oil, o.cream) * SHOP.bundleDiscount;
    const problems = [];
    if (o.subtotal !== subtotal) problems.push(`subtotal should be ${subtotal}`);
    if (o.discount !== discount) problems.push(`discount should be ${discount}`);
    const delivery = isTwinCitiesMatch(o.city) ? SHOP.deliveryTwinCities : SHOP.deliveryNationwide;
    if (o.delivery !== delivery) problems.push(`delivery for this city should be ${delivery}`);
    if (o.total !== o.subtotal - o.discount + o.delivery) problems.push('total does not add up');
    return problems.length ? 'Totals check: ' + problems.join('; ') : '';
}

export async function onRequestPost({ request, env }) {
    if (!env.DB) return json({ ok: false, error: 'database-not-connected' }, 503);
    if (Number(request.headers.get('content-length') || 0) > 8000) return json({ ok: false, error: 'too-large' }, 413);

    let b;
    try { b = await request.json(); } catch (e) { return json({ ok: false, error: 'bad-request' }, 400); }
    if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad-request' }, 400);

    const number = text(b.number, 20);
    const oil = qty(b.oil), cream = qty(b.cream);
    const name = text(b.name, 120), phone = text(b.phone, 20), city = text(b.city, 80), address = text(b.address, 400);
    const subtotal = money(b.subtotal), discount = money(b.discount), delivery = money(b.delivery), total = money(b.total);

    const valid = /^EL-\d{4}-[2-9A-HJKMNP-Z]{3}$/.test(number)
        && oil !== null && cream !== null && oil + cream > 0
        && name && /^03\d{9}$/.test(phone) && city && address
        && subtotal !== null && discount !== null && delivery !== null && total !== null;
    if (!valid) return json({ ok: false, error: 'invalid-order' }, 400);

    // 1 = passed the bot check, 0 = failed or couldn't run, null = bot check not set up
    let verified = null;
    if (env.TURNSTILE_SECRET) {
        verified = (await passesTurnstile(text(b.token, 2048), env.TURNSTILE_SECRET, request.headers.get('CF-Connecting-IP'))) ? 1 : 0;
    }

    const note = checkTotals({ oil, cream, subtotal, discount, delivery, total, city });
    const source = text(typeof b.source === 'string' ? b.source : JSON.stringify(b.source || ''), 600);
    const fbp = text(b.fbp, 200), fbc = text(b.fbc, 300), ttp = text(b.ttp, 200);
    const now = new Date(), iso = now.toISOString(), pk = pakistanTime(now);

    // The same order sent again, or changed with "Change this order", keeps its number: update its row.
    // A changed order is found by the phone number it was first saved with, in case the customer changed it.
    const previousPhone = b.updated === true && /^03\d{9}$/.test(text(b.previousPhone, 20)) ? text(b.previousPhone, 20) : phone;
    const existing = await env.DB.prepare('SELECT id FROM orders WHERE number = ? AND phone IN (?, ?) ORDER BY id DESC')
        .bind(number, previousPhone, phone).first();
    if (existing) {
        await env.DB.prepare(
            `UPDATE orders SET updated_at = ?, oil_qty = ?, cream_qty = ?, subtotal = ?, discount = ?, delivery = ?, total = ?,
             name = ?, phone = ?, city = ?, address = ?, sent_count = sent_count + 1, check_note = ?,
             verified = CASE WHEN ? IS NULL THEN verified ELSE MAX(COALESCE(verified, 0), ?) END WHERE id = ?`
        ).bind(iso, oil, cream, subtotal, discount, delivery, total, name, phone, city, address, note, verified, verified, existing.id).run();
        return json({ ok: true, number, updated: true });
    }

    // Keep the free database quota safe if bots ever get past the page without the check
    if (verified === 0) {
        const since = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
        const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM orders WHERE verified = 0 AND created_at > ?').bind(since).first();
        if (row && row.n >= MAX_UNVERIFIED_PER_DAY) return json({ ok: false, error: 'too-many-unverified' }, 429);
    }

    await env.DB.prepare(
        `INSERT INTO orders (number, created_at, created_pk, status, oil_qty, cream_qty, subtotal, discount, delivery, total,
         name, phone, city, address, source, fbp, fbc, ttp, verified, check_note)
         VALUES (?, ?, ?, 'checkout', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(number, iso, pk, oil, cream, subtotal, discount, delivery, total, name, phone, city, address, source, fbp, fbc, ttp, verified, note).run();
    return json({ ok: true, number });
}
