CREATE TABLE `generatedAgents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`agentSlug` varchar(128) NOT NULL,
	`businessName` varchar(255) NOT NULL,
	`businessUrl` varchar(512),
	`businessType` varchar(255),
	`agentName` varchar(255) NOT NULL,
	`agentType` varchar(64) NOT NULL,
	`systemPrompt` text NOT NULL,
	`greeting` text NOT NULL,
	`suggestedQuestions` text,
	`primaryColor` varchar(16) DEFAULT '#F97316',
	`email` varchar(320),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `generatedAgents_id` PRIMARY KEY(`id`),
	CONSTRAINT `generatedAgents_agentSlug_unique` UNIQUE(`agentSlug`)
);
