-- Orders table for Elora (Cloudflare D1 database "elora-orders", binding DB).
-- For a NEW database: run this whole file once in D1 > elora-orders > Console.
-- The live database was created on 13 Dec 2026; the two columns added later are in db/update-2026-12-13.sql.
CREATE TABLE IF NOT EXISTS orders (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    number      TEXT NOT NULL,                     -- e.g. EL-1213-K7P, also in the WhatsApp message
    created_at  TEXT NOT NULL,                     -- UTC time
    created_pk  TEXT,                              -- Pakistan time, e.g. 2026-12-13 21:05
    updated_at  TEXT,                              -- set when the same order is sent again or changed
    status      TEXT NOT NULL DEFAULT 'checkout',  -- checkout, then by hand: received, confirmed, dispatched, delivered, returned, cancelled
    oil_qty     INTEGER NOT NULL DEFAULT 0,
    cream_qty   INTEGER NOT NULL DEFAULT 0,
    subtotal    INTEGER,
    discount    INTEGER,
    delivery    INTEGER,
    total       INTEGER,                           -- cash to collect, in rupees
    name        TEXT,
    phone       TEXT,
    city        TEXT,
    address     TEXT,
    source      TEXT,                              -- which link or ad brought the visitor (if known)
    fbp         TEXT,                              -- Meta browser ID
    fbc         TEXT,                              -- Meta click ID
    ttp         TEXT,                              -- TikTok browser ID
    sent_count  INTEGER NOT NULL DEFAULT 1,        -- how many times this order was sent to WhatsApp
    notes       TEXT,
    verified    INTEGER,                           -- 1 passed the bot check, 0 failed it, empty = check not set up
    check_note  TEXT                               -- empty, or what didn't match the shop's prices
);
CREATE INDEX IF NOT EXISTS idx_orders_number  ON orders(number);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);
