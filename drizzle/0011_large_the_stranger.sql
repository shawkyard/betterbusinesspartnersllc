CREATE TABLE `hubOrders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerName` varchar(255),
	`email` varchar(320) NOT NULL,
	`businessUrl` varchar(512) NOT NULL,
	`businessName` varchar(255),
	`businessSlug` varchar(128) NOT NULL,
	`stripePaymentId` varchar(255),
	`stripeSessionId` varchar(255),
	`status` varchar(64) NOT NULL DEFAULT 'paid',
	`brandDataJson` text,
	`scanResultJson` text,
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`page1ApprovedAt` timestamp,
	`approvedAt` timestamp,
	`deliveredAt` timestamp,
	CONSTRAINT `hubOrders_id` PRIMARY KEY(`id`),
	CONSTRAINT `hubOrders_businessSlug_unique` UNIQUE(`businessSlug`)
);
--> statement-breakpoint
CREATE TABLE `hubPages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`audienceName` varchar(255) NOT NULL,
	`audienceSlug` varchar(128) NOT NULL,
	`pageNumber` int NOT NULL DEFAULT 1,
	`pageHtml` text,
	`status` varchar(32) NOT NULL DEFAULT 'generating',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`approvedAt` timestamp,
	CONSTRAINT `hubPages_id` PRIMARY KEY(`id`)
);
