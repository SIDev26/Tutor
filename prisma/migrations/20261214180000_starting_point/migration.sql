-- Additive. Records the grade-level mastered count when a placement check finishes.
ALTER TABLE "Child" ADD COLUMN IF NOT EXISTS "startingMastered" INTEGER;
