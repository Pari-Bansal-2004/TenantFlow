/*
  Warnings:

  - You are about to drop the column `rewnewDate` on the `tenant` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `tenant` DROP COLUMN `rewnewDate`,
    ADD COLUMN `renewDate` DATETIME(3) NULL;
