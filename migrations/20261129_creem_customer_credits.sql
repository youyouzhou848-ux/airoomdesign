-- Incremental, idempotent migration for Creem Customer Credits + Moderation ID persistence.
-- Safe to run on existing production PostgreSQL databases (all new columns are nullable or defaulted).

ALTER TABLE "Customer"
  ADD COLUMN IF NOT EXISTS "creemCustomerId" text,
  ADD COLUMN IF NOT EXISTS "creemCreditAccountId" text;

CREATE UNIQUE INDEX IF NOT EXISTS "Customer_creemCustomerId_key"
  ON "Customer" ("creemCustomerId")
  WHERE "creemCustomerId" IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "Customer_creemCreditAccountId_key"
  ON "Customer" ("creemCreditAccountId")
  WHERE "creemCreditAccountId" IS NOT NULL;

ALTER TABLE "credit_holds"
  ADD COLUMN IF NOT EXISTS "moderation_id" text,
  ADD COLUMN IF NOT EXISTS "billing_source" text NOT NULL DEFAULT 'LOCAL',
  ADD COLUMN IF NOT EXISTS "creem_account_id" text,
  ADD COLUMN IF NOT EXISTS "creem_debit_tx_id" text,
  ADD COLUMN IF NOT EXISTS "creem_reversal_tx_id" text;

CREATE INDEX IF NOT EXISTS "credit_holds_moderation_id_idx"
  ON "credit_holds" ("moderation_id");

CREATE INDEX IF NOT EXISTS "credit_holds_creem_debit_tx_id_idx"
  ON "credit_holds" ("creem_debit_tx_id");

ALTER TABLE "videos"
  ADD COLUMN IF NOT EXISTS "moderation_id" text,
  ADD COLUMN IF NOT EXISTS "creem_debit_tx_id" text;

CREATE INDEX IF NOT EXISTS "videos_moderation_id_idx"
  ON "videos" ("moderation_id");
