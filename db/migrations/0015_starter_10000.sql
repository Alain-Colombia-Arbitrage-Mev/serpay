-- 0015 · Fee de ingreso del plan Starter: US$5.000 → US$10.000.
UPDATE pricing_tiers SET fee_cents = 1000000 WHERE id = 'starter';
