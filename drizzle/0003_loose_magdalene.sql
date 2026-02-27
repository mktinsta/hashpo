CREATE TABLE `channelSubscribers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`channelId` int NOT NULL,
	`subscriberId` int NOT NULL,
	`subscriptionStatus` enum('active','expired','cancelled') NOT NULL DEFAULT 'active',
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `channelSubscribers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `paywallAccess` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`userId` int NOT NULL,
	`ipAddress` varchar(45) NOT NULL,
	`userAgent` text,
	`viewCount` int NOT NULL DEFAULT 3,
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `paywallAccess_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscriptionPlans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`priceUSDC` decimal(10,2) NOT NULL,
	`billingCycle` varchar(20) NOT NULL DEFAULT 'monthly',
	`description` text,
	`features` json,
	`maxUploadGB` int DEFAULT 100,
	`maxAIRequests` int DEFAULT 1000,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscriptionPlans_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userChannels` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`slug` varchar(100) NOT NULL,
	`displayName` varchar(255) NOT NULL,
	`description` text,
	`bannerImage` text,
	`avatarImage` text,
	`theme` json,
	`paywallPrice` decimal(10,2) DEFAULT '19.99',
	`paywallType` enum('free','monthly','yearly') NOT NULL DEFAULT 'monthly',
	`subscriberCount` int DEFAULT 0,
	`totalEarnings` decimal(18,6) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userChannels_id` PRIMARY KEY(`id`),
	CONSTRAINT `userChannels_userId_unique` UNIQUE(`userId`),
	CONSTRAINT `userChannels_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `userSubscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`planId` int NOT NULL,
	`status` enum('active','cancelled','expired') NOT NULL DEFAULT 'active',
	`startDate` timestamp NOT NULL DEFAULT (now()),
	`renewalDate` timestamp NOT NULL,
	`cancelledAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userSubscriptions_id` PRIMARY KEY(`id`)
);
