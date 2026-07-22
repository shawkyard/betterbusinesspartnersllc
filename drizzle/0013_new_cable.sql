CREATE TABLE `websiteBuilds` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`buildType` varchar(64) NOT NULL,
	`companyName` varchar(255),
	`emulateUrl` varchar(512),
	`primaryColor` varchar(16),
	`logoUrl` text,
	`answersJson` text NOT NULL,
	`brandDataJson` text,
	`generatedHtml` text,
	`status` varchar(32) NOT NULL DEFAULT 'generating',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `websiteBuilds_id` PRIMARY KEY(`id`)
);
