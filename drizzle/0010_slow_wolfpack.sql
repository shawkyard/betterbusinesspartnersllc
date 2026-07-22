ALTER TABLE `samplePages` MODIFY COLUMN `pageHtml` text;--> statement-breakpoint
ALTER TABLE `samplePages` ADD `status` varchar(32) DEFAULT 'pending' NOT NULL;