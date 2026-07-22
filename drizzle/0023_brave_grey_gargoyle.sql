CREATE TABLE `attributionConflicts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`prospectEmail` varchar(320) NOT NULL,
	`firstTouchPartnerSlug` varchar(64) NOT NULL,
	`conflictingPartnerSlug` varchar(64) NOT NULL,
	`firstTouchAt` timestamp NOT NULL,
	`conflictAt` timestamp NOT NULL DEFAULT (now()),
	`resolution` enum('pending','first-touch','last-touch','split') NOT NULL DEFAULT 'pending',
	`resolvedBy` varchar(255),
	`resolvedAt` timestamp,
	`notes` text,
	CONSTRAINT `attributionConflicts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `referralPartners` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(64) NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`title` varchar(255),
	`company` varchar(255),
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`headshotUrl` text,
	`bio` text,
	`rewardfulAffiliateId` varchar(64),
	`rewardfulReferralToken` varchar(64),
	`status` enum('pending','active','paused','rejected') NOT NULL DEFAULT 'pending',
	`source` enum('admin','self-serve','csv-import') NOT NULL DEFAULT 'admin',
	`approvedAt` timestamp,
	`approvedByUserId` int,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `referralPartners_id` PRIMARY KEY(`id`),
	CONSTRAINT `referralPartners_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `referralPartners_email_unique` UNIQUE(`email`)
);
