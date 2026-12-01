-- CreateTable
CREATE TABLE "TsunamiEvent" (
    "id" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "mag" DOUBLE PRECISION,
    "height" DOUBLE PRECISION,
    "victims" TEXT NOT NULL,
    "cause" TEXT NOT NULL,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TsunamiEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Earthquake" (
    "id" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3),
    "magnitude" DOUBLE PRECISION NOT NULL,
    "depthKm" DOUBLE PRECISION,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "latitudeLabel" TEXT NOT NULL,
    "longitudeLabel" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "tsunamiPotential" TEXT NOT NULL,
    "felt" TEXT NOT NULL,
    "shakemap" TEXT,
    "isLatest" BOOLEAN NOT NULL DEFAULT false,
    "isM5Plus" BOOLEAN NOT NULL DEFAULT false,
    "rawData" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Earthquake_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DataSync" (
    "key" TEXT NOT NULL,
    "fetchedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DataSync_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE INDEX "TsunamiEvent_year_idx" ON "TsunamiEvent"("year");

-- CreateIndex
CREATE INDEX "TsunamiEvent_cause_idx" ON "TsunamiEvent"("cause");

-- CreateIndex
CREATE INDEX "Earthquake_occurredAt_idx" ON "Earthquake"("occurredAt");

-- CreateIndex
CREATE INDEX "Earthquake_isM5Plus_occurredAt_idx" ON "Earthquake"("isM5Plus", "occurredAt");
