CREATE TABLE `siteNotifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`type` enum('info','promo','alert','update') NOT NULL DEFAULT 'info',
	`link` varchar(512),
	`linkLabel` varchar(128),
	`active` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `siteNotifications_id` PRIMARY KEY(`id`)
);
