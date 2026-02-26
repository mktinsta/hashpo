CREATE TABLE `adminSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`settingKey` varchar(100) NOT NULL,
	`settingValue` text,
	`dataType` enum('string','number','boolean','json') DEFAULT 'string',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `adminSettings_id` PRIMARY KEY(`id`),
	CONSTRAINT `adminSettings_settingKey_unique` UNIQUE(`settingKey`)
);
--> statement-breakpoint
CREATE TABLE `apiKeys` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`provider` enum('openai','deepseek','claude','bunny','other') NOT NULL,
	`keyName` varchar(100),
	`encryptedKey` text NOT NULL,
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `apiKeys_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `comments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`userId` int NOT NULL,
	`content` text NOT NULL,
	`likes` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `comments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contentModeration` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`modStatus` enum('pending','approved','rejected','flagged') DEFAULT 'pending',
	`reason` text,
	`moderatorId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contentModeration_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `holdings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`videoId` int NOT NULL,
	`quantity` bigint NOT NULL,
	`averageBuyPrice` decimal(18,6) NOT NULL,
	`currentValue` decimal(18,6) DEFAULT '0',
	`unrealizedGain` decimal(18,6) DEFAULT '0',
	`gainPercentage` decimal(10,2) DEFAULT '0',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `holdings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `nftShares` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`contractAddress` varchar(42),
	`tokenId` bigint,
	`totalShares` bigint,
	`circulatingShares` bigint,
	`currentPrice` decimal(18,6) DEFAULT '0',
	`priceChange24h` decimal(10,2) DEFAULT '0',
	`fairValuation` decimal(18,6) DEFAULT '0',
	`revenue` decimal(18,6) DEFAULT '0',
	`volume24h` decimal(18,6) DEFAULT '0',
	`sevenDayChange` decimal(10,2) DEFAULT '0',
	`marketCap` decimal(18,6) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `nftShares_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`notificationType` enum('trade','price_alert','dividend','new_video','system') NOT NULL,
	`title` varchar(255),
	`message` text,
	`isRead` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`videoId` int NOT NULL,
	`orderType` enum('buy','sell') NOT NULL,
	`quantity` bigint NOT NULL,
	`pricePerShare` decimal(18,6) NOT NULL,
	`totalPrice` decimal(18,6) NOT NULL,
	`status` enum('pending','filled','cancelled','partial') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `portfolios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalBalance` decimal(18,6) DEFAULT '0',
	`totalInvested` decimal(18,6) DEFAULT '0',
	`totalReturns` decimal(18,6) DEFAULT '0',
	`returnsPercentage` decimal(10,2) DEFAULT '0',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolios_id` PRIMARY KEY(`id`),
	CONSTRAINT `portfolios_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `priceHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`price` decimal(18,6) NOT NULL,
	`volume` decimal(18,6) DEFAULT '0',
	`timestamp` datetime NOT NULL,
	CONSTRAINT `priceHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rankings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`rank` int,
	`totalReturns` decimal(18,6) DEFAULT '0',
	`returnsPercentage` decimal(10,2) DEFAULT '0',
	`portfolioValue` decimal(18,6) DEFAULT '0',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `rankings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sparklineData` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`prices` json,
	`timestamps` json,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sparklineData_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`videoId` int,
	`transactionType` enum('buy','sell','deposit','withdraw','dividend') NOT NULL,
	`amount` decimal(18,6) NOT NULL,
	`tokenAddress` varchar(42),
	`txHash` varchar(66),
	`txStatus` enum('pending','confirmed','failed') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `transactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `videoRankings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoId` int NOT NULL,
	`rank` int,
	`views` int DEFAULT 0,
	`volume24h` decimal(18,6) DEFAULT '0',
	`priceChange24h` decimal(10,2) DEFAULT '0',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `videoRankings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `videos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`creatorId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`thumbnail` text,
	`videoUrl` text,
	`duration` int,
	`views` int DEFAULT 0,
	`likes` int DEFAULT 0,
	`category` varchar(50),
	`language` varchar(10) DEFAULT 'en',
	`isPublished` boolean DEFAULT false,
	`isPaid` boolean DEFAULT false,
	`paymentType` enum('free','subscription','ppv') DEFAULT 'free',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `videos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `watchlist` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`videoId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `watchlist_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','creator','admin') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `walletAddress` varchar(42);--> statement-breakpoint
ALTER TABLE `users` ADD `profileImage` text;--> statement-breakpoint
ALTER TABLE `users` ADD `bio` text;--> statement-breakpoint
ALTER TABLE `users` ADD `isVerified` boolean DEFAULT false;