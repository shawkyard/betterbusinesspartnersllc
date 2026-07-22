ALTER TABLE `hubOrders` ADD `scanSummaryJson` text;--> statement-breakpoint
ALTER TABLE `hubOrders` ADD `audienceListJson` text;--> statement-breakpoint
ALTER TABLE `hubOrders` ADD `customerUploadsJson` text;--> statement-breakpoint
ALTER TABLE `hubOrders` ADD `changeRequestsJson` text;--> statement-breakpoint
ALTER TABLE `hubOrders` ADD `progressStatus` varchar(64) DEFAULT 'paid' NOT NULL;