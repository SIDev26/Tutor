-- Additive Saige tables. Legacy Beacon tables are left in place so the
-- current production deployment keeps working until this branch is merged.
ALTER TABLE "Child" ADD COLUMN IF NOT EXISTS "practiceDays" INTEGER NOT NULL DEFAULT 31;
ALTER TABLE "Child" ADD COLUMN IF NOT EXISTS "calmEnabled" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "Child" ADD COLUMN IF NOT EXISTS "readAloud" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE IF NOT EXISTS "SaigeBenchmark" (
  "code" TEXT NOT NULL,
  "grade" INTEGER NOT NULL,
  "strand" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "childTitle" TEXT NOT NULL,
  "phase" TEXT NOT NULL,
  "family" TEXT NOT NULL,
  "prereqs" TEXT NOT NULL DEFAULT '',
  CONSTRAINT "SaigeBenchmark_pkey" PRIMARY KEY ("code")
);

CREATE TABLE IF NOT EXISTS "SaigeSession" (
  "id" TEXT NOT NULL,
  "childId" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "plannedMinutes" INTEGER NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "endedAt" TIMESTAMP(3),
  CONSTRAINT "SaigeSession_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SaigeAnswer" (
  "id" TEXT NOT NULL,
  "sessionId" TEXT NOT NULL,
  "childId" TEXT NOT NULL,
  "skillCode" TEXT NOT NULL,
  "level" TEXT NOT NULL,
  "itemType" TEXT NOT NULL DEFAULT 'multiple_choice',
  "prompt" TEXT NOT NULL,
  "choicesJson" TEXT NOT NULL DEFAULT '[]',
  "visualJson" TEXT NOT NULL DEFAULT '{}',
  "answer" TEXT NOT NULL,
  "given" TEXT,
  "correct" BOOLEAN,
  "hintsUsed" INTEGER NOT NULL DEFAULT 0,
  "themed" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SaigeAnswer_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SaigeProgress" (
  "id" TEXT NOT NULL,
  "childId" TEXT NOT NULL,
  "skillCode" TEXT NOT NULL,
  "state" TEXT NOT NULL DEFAULT 'NOT_STARTED',
  "criteriaMetAt" TIMESTAMP(3),
  "masteredAt" TIMESTAMP(3),
  "nextReviewAt" TIMESTAMP(3),
  "reviewIndex" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "SaigeProgress_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SaigeCollectible" (
  "id" TEXT NOT NULL,
  "childId" TEXT NOT NULL,
  "skillCode" TEXT NOT NULL,
  "earnedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SaigeCollectible_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SaigeStreak" (
  "childId" TEXT NOT NULL,
  "current" INTEGER NOT NULL DEFAULT 0,
  "best" INTEGER NOT NULL DEFAULT 0,
  "freezesAvailable" INTEGER NOT NULL DEFAULT 2,
  "lastCountedDate" TEXT,
  CONSTRAINT "SaigeStreak_pkey" PRIMARY KEY ("childId")
);

CREATE INDEX IF NOT EXISTS "SaigeSession_childId_status_idx" ON "SaigeSession"("childId", "status");
CREATE INDEX IF NOT EXISTS "SaigeAnswer_childId_skillCode_idx" ON "SaigeAnswer"("childId", "skillCode");
CREATE UNIQUE INDEX IF NOT EXISTS "SaigeProgress_childId_skillCode_key" ON "SaigeProgress"("childId", "skillCode");
CREATE UNIQUE INDEX IF NOT EXISTS "SaigeCollectible_childId_skillCode_key" ON "SaigeCollectible"("childId", "skillCode");

DO $$ BEGIN
  ALTER TABLE "SaigeSession" ADD CONSTRAINT "SaigeSession_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "SaigeAnswer" ADD CONSTRAINT "SaigeAnswer_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "SaigeSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "SaigeProgress" ADD CONSTRAINT "SaigeProgress_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "SaigeProgress" ADD CONSTRAINT "SaigeProgress_skillCode_fkey" FOREIGN KEY ("skillCode") REFERENCES "SaigeBenchmark"("code") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "SaigeCollectible" ADD CONSTRAINT "SaigeCollectible_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  ALTER TABLE "SaigeStreak" ADD CONSTRAINT "SaigeStreak_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
