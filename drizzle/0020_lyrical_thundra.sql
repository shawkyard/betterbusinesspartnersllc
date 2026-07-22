CREATE TABLE `commissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`saleId` int NOT NULL,
	`commissionType` enum('setup','recurring') NOT NULL,
	`grossAmount` int NOT NULL,
	`supportCost` int NOT NULL DEFAULT 0,
	`salesCommission` int NOT NULL,
	`bbpCommission` int NOT NULL,
	`status` enum('pending','paid') NOT NULL DEFAULT 'pending',
	`paidDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `commissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sales` (
	`id` int AUTO_INCREMENT NOT NULL,
	`salespersonId` int NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`setupAmount` int NOT NULL,
	`monthlyRecurring` int NOT NULL,
	`startDate` timestamp NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sales_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `salespeople` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`active` enum('true','false') NOT NULL DEFAULT 'true',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `salespeople_id` PRIMARY KEY(`id`),
	CONSTRAINT `salespeople_email_unique` UNIQUE(`email`)
);
