CREATE TABLE `activityLog` (
	`id` varchar(64) NOT NULL,
	`userId` int NOT NULL,
	`action` varchar(255) NOT NULL,
	`entityType` varchar(255),
	`entityId` varchar(64),
	`details` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activityLog_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `applications` (
	`id` varchar(64) NOT NULL,
	`jobId` varchar(64) NOT NULL,
	`candidateId` varchar(64) NOT NULL,
	`status` enum('pending','reviewing','accepted','rejected') NOT NULL DEFAULT 'pending',
	`matchScore` decimal(5,2),
	`aiAnalysis` text,
	`strengths` json,
	`weaknesses` json,
	`appliedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `candidates` (
	`id` varchar(64) NOT NULL,
	`firstName` varchar(255) NOT NULL,
	`lastName` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`location` varchar(255),
	`summary` text,
	`skills` json,
	`experience` json,
	`education` json,
	`cvUrl` varchar(512),
	`cvKey` varchar(512),
	`status` enum('new','reviewed','shortlisted','hired','rejected') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `candidates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `jobSeekerProfiles` (
	`id` varchar(64) NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255),
	`bio` text,
	`skills` json,
	`experience` varchar(255),
	`desiredJobTitle` varchar(255),
	`desiredLocation` varchar(255),
	`availability` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `jobSeekerProfiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `jobs` (
	`id` varchar(64) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`department` varchar(255) NOT NULL,
	`location` varchar(255) NOT NULL,
	`salaryMin` int,
	`salaryMax` int,
	`salaryCurrency` varchar(3) DEFAULT 'USD',
	`requiredSkills` json NOT NULL,
	`status` enum('active','draft','closed') NOT NULL DEFAULT 'active',
	`createdBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `jobs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `recruiterProfiles` (
	`id` varchar(64) NOT NULL,
	`userId` int NOT NULL,
	`companyName` varchar(255) NOT NULL,
	`companyDescription` text,
	`industry` varchar(255),
	`website` varchar(512),
	`phone` varchar(20),
	`totalJobsPosted` int DEFAULT 0,
	`totalHires` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `recruiterProfiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `savedJobs` (
	`id` varchar(64) NOT NULL,
	`userId` int NOT NULL,
	`jobId` varchar(64) NOT NULL,
	`savedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `savedJobs_id` PRIMARY KEY(`id`)
);
