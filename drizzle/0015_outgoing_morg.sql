CREATE TABLE `investorDocuments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`category` enum('ppm','business-plan','white-paper','pitch-deck','video','other') NOT NULL,
	`description` text,
	`fileUrl` text NOT NULL,
	`fileKey` varchar(512) NOT NULL,
	`fileType` varchar(64),
	`fileName` varchar(255),
	`fileSize` int,
	`uploadedBy` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `investorDocuments_id` PRIMARY KEY(`id`)
);
