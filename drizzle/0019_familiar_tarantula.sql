CREATE TABLE `bookSignups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(255) NOT NULL,
	`name` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `bookSignups_id` PRIMARY KEY(`id`),
	CONSTRAINT `bookSignups_email_unique` UNIQUE(`email`)
);
