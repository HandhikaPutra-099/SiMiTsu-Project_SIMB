-- AlterTable
ALTER TABLE "Earthquake" ADD COLUMN     "isFelt" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "Earthquake_isFelt_occurredAt_idx" ON "Earthquake"("isFelt", "occurredAt");
