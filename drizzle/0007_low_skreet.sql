CREATE TABLE `crmContacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320),
	`phone` varchar(32),
	`business` varchar(255),
	`industry` varchar(128),
	`city` varchar(128),
	`status` enum('New','Contacted','Interested','Closed','Not Interested') NOT NULL DEFAULT 'New',
	`source` varchar(128) DEFAULT 'manual',
	`notes` text,
	`lastContactedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `crmContacts_id` PRIMARY KEY(`id`)
);
