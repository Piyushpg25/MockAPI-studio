-- AlterTable
ALTER TABLE "Endpoint" ADD COLUMN     "errorRate" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "errorResponseBody" JSONB,
ADD COLUMN     "errorStatusCode" INTEGER NOT NULL DEFAULT 500,
ADD COLUMN     "responseDelayMs" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "responseHeaders" JSONB NOT NULL DEFAULT '{}';
