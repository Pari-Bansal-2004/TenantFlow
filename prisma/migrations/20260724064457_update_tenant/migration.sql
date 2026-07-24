/*
  Warnings:

  - A unique constraint covering the columns `[username]` on the table `Tenant` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tenantName` to the `Tenant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `Tenant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tenant` ADD COLUMN `assignedUser` VARCHAR(191) NULL,
    ADD COLUMN `isMailinTenant` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `isTenantBurned` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `isTenantCancelled` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `password` VARCHAR(191) NOT NULL,
    ADD COLUMN `rewnewDate` DATETIME(3) NULL,
    ADD COLUMN `tenantBuyDate` DATETIME(3) NULL,
    ADD COLUMN `tenantDomain` VARCHAR(191) NULL,
    ADD COLUMN `tenantExpiredDate` DATETIME(3) NULL,
    ADD COLUMN `tenantName` VARCHAR(191) NOT NULL,
    ADD COLUMN `username` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Tenant_username_key` ON `Tenant`(`username`);
