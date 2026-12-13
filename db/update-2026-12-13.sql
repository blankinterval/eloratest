-- Run once in D1 > elora-orders > Console on the live database (adds the bot-check and totals-check columns).
ALTER TABLE orders ADD COLUMN verified INTEGER;
ALTER TABLE orders ADD COLUMN check_note TEXT;
