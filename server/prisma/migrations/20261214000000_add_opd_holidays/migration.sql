CREATE TABLE `OpdHoliday` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `organizationId` INTEGER NULL,
    `departmentId` INTEGER NULL,
    `doctorId` INTEGER NULL,
    `scope` VARCHAR(191) NOT NULL DEFAULT 'DOCTOR',
    `date` DATE NOT NULL,
    `title` VARCHAR(191) NOT NULL DEFAULT 'OPD Holiday',
    `message` VARCHAR(255) NOT NULL DEFAULT 'OPD is closed on this date. Appointments are unavailable.',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `OpdHoliday_date_idx`(`date`),
    INDEX `OpdHoliday_doctorId_date_idx`(`doctorId`, `date`),
    INDEX `OpdHoliday_departmentId_date_idx`(`departmentId`, `date`),
    INDEX `OpdHoliday_organizationId_date_idx`(`organizationId`, `date`),
    PRIMARY KEY (`id`),
    CONSTRAINT `OpdHoliday_organizationId_fkey` FOREIGN KEY (`organizationId`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `OpdHoliday_departmentId_fkey` FOREIGN KEY (`departmentId`) REFERENCES `Department`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `OpdHoliday_doctorId_fkey` FOREIGN KEY (`doctorId`) REFERENCES `Doctor`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
