-- Incremental update for environments where the Prisma CLI can't reach the
-- database directly (paste into the Neon SQL Editor). Adds the download/
-- purchase link columns used by the admin plugin form and the storefront
-- buttons. Safe to run once against a database that already has the
-- 20260729121954_init migration applied (i.e. you already ran
-- manual-setup.sql or `prisma migrate deploy` once before).

ALTER TABLE "Plugin" ADD COLUMN     "downloadUrl" TEXT,
ADD COLUMN     "purchaseUrl" TEXT;

INSERT INTO "_prisma_migrations"
  (id, checksum, finished_at, migration_name, applied_steps_count, started_at)
VALUES
  (gen_random_uuid()::text, '00a960035320473c0aec61f7a66aad382cc4b62c66f1e1e7b4185f69ad684d03', now(), '20260729132056_add_plugin_links', 1, now());
