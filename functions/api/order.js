// Saves each checkout to the Cloudflare D1 database (binding name: DB) before the customer's
// WhatsApp message is sent. The website opens WhatsApp straight away and calls this in the
// background, so a failure here never stops an order.
//
// Optional bot check: set the secret TURNSTILE_SECRET in Cloudflare Pages settings.
// Without it, orders are saved without the check.

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '');
const qty = v => (Number.isInteger(v) && v >= 0 && v <= 99 ? v : null);
const money = v => (Number.isInteger(v) && v >= 0 && v <= 10000000 ? v : null);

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

    if (env.TURNSTILE_SECRET) {
        const ok = await passesTurnstile(text(b.token, 2048), env.TURNSTILE_SECRET, request.headers.get('CF-Connecting-IP'));
        if (!ok) return json({ ok: false, error: 'failed-bot-check' }, 403);
    }

    const source = text(typeof b.source === 'string' ? b.source : JSON.stringify(b.source || ''), 600);
    const fbp = text(b.fbp, 200), fbc = text(b.fbc, 300), ttp = text(b.ttp, 200);
    const now = new Date(), iso = now.toISOString(), pk = pakistanTime(now);

    // The same order sent again (same number and phone, e.g. after "Change this order") updates the row instead of adding one
    const existing = await env.DB.prepare('SELECT id FROM orders WHERE number = ? AND phone = ?').bind(number, phone).first();
    if (existing) {
        await env.DB.prepare(
            `UPDATE orders SET updated_at = ?, oil_qty = ?, cream_qty = ?, subtotal = ?, discount = ?, delivery = ?, total = ?,
             name = ?, city = ?, address = ?, sent_count = sent_count + 1 WHERE id = ?`
        ).bind(iso, oil, cream, subtotal, discount, delivery, total, name, city, address, existing.id).run();
    } else {
        await env.DB.prepare(
            `INSERT INTO orders (number, created_at, created_pk, status, oil_qty, cream_qty, subtotal, discount, delivery, total,
             name, phone, city, address, source, fbp, fbc, ttp)
             VALUES (?, ?, ?, 'checkout', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(number, iso, pk, oil, cream, subtotal, discount, delivery, total, name, phone, city, address, source, fbp, fbc, ttp).run();
    }
    return json({ ok: true, number });
}
