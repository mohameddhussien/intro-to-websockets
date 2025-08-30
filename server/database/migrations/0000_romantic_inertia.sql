CREATE TABLE `link` (
	`id` integer PRIMARY KEY NOT NULL,
	`projectId` integer,
	`type` text DEFAULT 'Live Demo',
	`url` text NOT NULL,
	FOREIGN KEY (`projectId`) REFERENCES `project`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `link_url_idx` ON `link` (`url`);--> statement-breakpoint
CREATE TABLE `project` (
	`id` integer PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`role` text,
	`technologies` text,
	`startDate` text NOT NULL,
	`endDate` text,
	`createdAt` text DEFAULT '2025-08-30T01:30:02.768Z' NOT NULL
);
--> statement-breakpoint
CREATE INDEX `title_idx` ON `project` (`title`);--> statement-breakpoint
CREATE INDEX `start_date_idx` ON `project` (`startDate`);