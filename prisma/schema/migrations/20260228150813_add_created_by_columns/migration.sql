/*
  Warnings:

  - Added the required column `created_by` to the `documents` table without a default value. This is not possible if the table is not empty.
  - Added the required column `created_by` to the `folders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `documents` ADD COLUMN `created_by` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `folders` ADD COLUMN `created_by` VARCHAR(191) NOT NULL;
