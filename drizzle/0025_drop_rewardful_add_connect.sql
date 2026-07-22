-- Drop Rewardful affiliate identity columns (replaced by self-hosted Stripe Connect Express flow)
ALTER TABLE `referralPartners` DROP COLUMN `rewardfulAffiliateId`;
--> statement-breakpoint
ALTER TABLE `referralPartners` DROP COLUMN `rewardfulReferralToken`;
--> statement-breakpoint
-- Add Stripe Connect Express columns
ALTER TABLE `referralPartners` ADD `stripeConnectAccountId` varchar(64);
--> statement-breakpoint
ALTER TABLE `referralPartners` ADD `stripeConnectStatus` enum('none','pending','active','restricted') DEFAULT 'none' NOT NULL;
--> statement-breakpoint
-- Commission ledger: one row per attributable Stripe charge
CREATE TABLE `partnerCommissions` (
    `id` int AUTO_INCREMENT NOT NULL,
    `partnerId` int NOT NULL,
    `partnerSlug` varchar(64) NOT NULL,
    `stripeChargeId` varchar(128) NOT NULL,
    `stripeCustomerId` varchar(128),
    `stripeInvoiceId` varchar(128),
    `chargeType` enum('setup_fee','subscription_initial','subscription_renewal','one_time') NOT NULL,
    `grossAmountCents` int NOT NULL,
    `commissionRateBps` int NOT NULL,
    `commissionAmountCents` int NOT NULL,
    `monthIndex` int NOT NULL DEFAULT 0,
    `status` enum('pending','approved','paid','voided') DEFAULT 'pending' NOT NULL,
    `paidAt` timestamp,
    `stripeTransferId` varchar(128),
    `payoutBatchId` varchar(64),
    `notes` text,
    `createdAt` timestamp DEFAULT (now()) NOT NULL,
    CONSTRAINT `partnerCommissions_id` PRIMARY KEY (`id`),
    CONSTRAINT `partnerCommissions_stripeChargeId_unique` UNIQUE (`stripeChargeId`)
);
