-- One-time manual setup for a FRESH, empty database, for environments where
-- `prisma migrate deploy` / `npm run db:seed` can't be run (e.g. pasted
-- directly into the Neon SQL Editor). Paste this whole file and run it once.
--
-- If you already ran an earlier version of this file (before the
-- downloadUrl/purchaseUrl columns existed), don't rerun this one — use
-- manual-add-plugin-links.sql instead.
--
-- It creates the schema (identical to prisma/migrations/*) and inserts the
-- same seed data as prisma/seed.ts, then records both migrations as applied
-- so a later `prisma migrate deploy` from a normal Node environment won't
-- try to redo them.

-- ============================================================
-- Schema (prisma/migrations/20260729121954_init/migration.sql)
-- ============================================================

CREATE SCHEMA IF NOT EXISTS "public";

CREATE TYPE "Category" AS ENUM ('SYNTH', 'EFFECT', 'DRUMS', 'UTILITY');

CREATE TABLE "Plugin" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "Category" NOT NULL,
    "free" BOOLEAN NOT NULL DEFAULT false,
    "price" INTEGER NOT NULL DEFAULT 0,
    "isNew" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT NOT NULL,
    "downloadUrl" TEXT,
    "purchaseUrl" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Plugin_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "NewsPost" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "tag" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NewsPost_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Faq" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Faq_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Plugin_slug_key" ON "Plugin"("slug");
CREATE INDEX "Plugin_sortOrder_idx" ON "Plugin"("sortOrder");
CREATE INDEX "NewsPost_date_idx" ON "NewsPost"("date");
CREATE INDEX "Faq_sortOrder_idx" ON "Faq"("sortOrder");

-- ============================================================
-- Record this migration as applied, so a future `prisma migrate deploy`
-- from a normal Node environment recognizes it and doesn't try to rerun it.
-- ============================================================

CREATE TABLE "_prisma_migrations" (
    id                      VARCHAR(36) PRIMARY KEY NOT NULL,
    checksum                VARCHAR(64) NOT NULL,
    finished_at             TIMESTAMPTZ,
    migration_name          VARCHAR(255) NOT NULL,
    logs                    TEXT,
    rolled_back_at          TIMESTAMPTZ,
    started_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
    applied_steps_count     INTEGER NOT NULL DEFAULT 0
);

INSERT INTO "_prisma_migrations"
  (id, checksum, finished_at, migration_name, applied_steps_count, started_at)
VALUES
  (gen_random_uuid()::text, '05422e3b0ff420207c785cc52e5a7e1bd4f3aff3a575a36c3f413449570287ba', now(), '20260729121954_init', 4, now()),
  (gen_random_uuid()::text, '00a960035320473c0aec61f7a66aad382cc4b62c66f1e1e7b4185f69ad684d03', now(), '20260729132056_add_plugin_links', 1, now());

-- ============================================================
-- Seed data (matches prisma/seed.ts)
-- ============================================================

INSERT INTO "Plugin" (id, slug, name, category, free, price, "isNew", description, "sortOrder", "updatedAt") VALUES
  ('plg_raw-swing-fx', 'raw-swing-fx', 'Raw Swing FX', 'EFFECT', false, 39, true, 'ドラムのグルーヴを解析して、スウィングとオフビートシフトをリアルタイムに適用。', 0, now()),
  ('plg_ruga-bass', 'ruga-bass', 'Ruga Bass', 'SYNTH', false, 49, false, '808系サブベース専用シンセ。歪みとグライドを1ノブで。', 1, now()),
  ('plg_tape-ghost', 'tape-ghost', 'Tape Ghost', 'EFFECT', true, 0, false, 'ローファイなテープサチュレーション。ウォブルとヒスの質感を自在に。', 2, now()),
  ('plg_drip-delay', 'drip-delay', 'Drip Delay', 'EFFECT', false, 29, false, 'ピッチシフト付きマルチタップディレイ。跳ねる残響。', 3, now()),
  ('plg_velvet-verb', 'velvet-verb', 'Velvet Verb', 'EFFECT', false, 39, false, 'ダークで滑らかなアルゴリズミックリバーブ。ボーカル向け。', 4, now()),
  ('plg_slap-kit', 'slap-kit', 'Slap Kit', 'DRUMS', true, 0, false, '厳選120サンプルのドラムロンプラー。即戦力キット同梱。', 5, now()),
  ('plg_glitch-unit', 'glitch-unit', 'Glitch Unit', 'UTILITY', false, 35, false, 'ビートリピート/ストッター系マルチFX。MIDI割り当て対応。', 6, now());

INSERT INTO "NewsPost" (id, date, tag, title, body, "updatedAt") VALUES
  ('news_1', '2026-07-24', 'リリース', 'Raw Swing FX v1.0 を公開しました', 'ドラムグルーヴ解析エンジンを載せた新作エフェクトです。作っている曲のドラムが「固いな」と感じたら試してみてください。発売記念で7月末まで20%オフです。', now()),
  ('news_2', '2026-07-10', 'アップデート', 'Glitch Unit v1.2', 'MIDIラーンを追加しました。Apple Silicon向けの最適化でCPU負荷が3割ほど下がっています。', now()),
  ('news_3', '2026-06-28', 'アップデート', 'Tape Ghost v2.1', 'ヒスノイズの質感を作り直し、新プリセットを12個追加しました。', now()),
  ('news_4', '2026-06-02', 'お知らせ', 'VST2版の配布を終了します', '今後の新規ダウンロードはVST3 / AUのみになります。すでにインストール済みのVST2版はそのまま使えます。', now());

INSERT INTO "Faq" (id, question, answer, "sortOrder", "updatedAt") VALUES
  ('faq_1', '対応フォーマットは?', 'すべてのプラグインはVST3とAU(macOS)に対応しています。AAXは今のところ対応予定はありません。', 0, now()),
  ('faq_2', 'ライセンスは何台まで使えますか?', '1ライセンスで3台まで認証できます。マシンを入れ替えるときは、設定画面から認証を解除してください。', 1, now()),
  ('faq_3', '無料で試せますか?', '有料プラグインはすべて14日間、機能制限なしで試せます。', 2, now()),
  ('faq_4', 'DAWにプラグインが表示されません', 'DAWのプラグインマネージャーで再スキャンしてください。macOSの場合、初回起動時に「セキュリティとプライバシー」で許可が必要なことがあります。', 3, now()),
  ('faq_5', '返金はできますか?', '購入から14日以内であれば、理由を問わず全額返金します。メールでご連絡ください。', 4, now());
