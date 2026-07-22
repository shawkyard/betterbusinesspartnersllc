CREATE TABLE `siteLeads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`siteId` int NOT NULL,
	`subdomain` varchar(64) NOT NULL,
	`name` varchar(255),
	`email` varchar(320),
	`phone` varchar(32),
	`message` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteLeads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `siteProducts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`siteId` int NOT NULL,
	`userId` int NOT NULL,
	`productKey` varchar(64) NOT NULL,
	`status` enum('trial','active','expired','cancelled') NOT NULL DEFAULT 'trial',
	`trialEndsAt` timestamp NOT NULL,
	`billedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteProducts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`subdomain` varchar(64) NOT NULL,
	`businessName` varchar(255) NOT NULL,
	`industry` varchar(128),
	`offer` text,
	`targetCustomer` text,
	`goal` varchar(64),
	`logoUrl` text,
	`phone` varchar(32),
	`leadsEmail` varchar(320),
	`city` varchar(128),
	`siteHtml` text,
	`status` enum('generating','active','suspended') NOT NULL DEFAULT 'generating',
	`planTier` enum('free','pro') NOT NULL DEFAULT 'free',
	`trialEndsAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sites_id` PRIMARY KEY(`id`),
	CONSTRAINT `sites_subdomain_unique` UNIQUE(`subdomain`)
);
